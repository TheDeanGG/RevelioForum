// Choixpeau de Revelio : Cloudflare Worker qui garde la clé Anthropic et appelle Claude.
//   POST /repartition  (membres)  { user_id, username, profil: 'etudiant'|'autre', reponses: [{q, a}], texte }
//   POST /fiche        (staff)    { texte }   + en-tête X-Staff-Code
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_MEMBRE, SYSTEM_STAFF, SCHEMA_MEMBRE, SCHEMA_STAFF } from './prompts.js';

const MAX_TEXTE_MEMBRE = 3000;
const MAX_FICHE = 40000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Staff-Code',
      'Vary': 'Origin',
    };
    const json = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (origin !== env.ALLOWED_ORIGIN) return json({ erreur: 'origine refusée' }, 403);
    if (request.method !== 'POST') return json({ erreur: 'méthode refusée' }, 405);

    let body;
    try { body = await request.json(); } catch { return json({ erreur: 'requête illisible' }, 400); }

    const path = new URL(request.url).pathname;
    const ip = request.headers.get('CF-Connecting-IP') || 'inconnue';

    try {
      if (path === '/repartition') return json(await repartition(body, ip, env));
      if (path === '/fiche') {
        if (!env.STAFF_CODE || request.headers.get('X-Staff-Code') !== env.STAFF_CODE) return json({ erreur: 'réservé au staff' }, 401);
        return json(await fiche(body, env));
      }
      return json({ erreur: 'introuvable' }, 404);
    } catch (e) {
      if (e instanceof Limite) return json({ erreur: e.message, limite: true }, 429);
      if (e instanceof Anthropic.RateLimitError) return json({ erreur: 'Le Choixpeau est très demandé, réessaie dans un instant.' }, 503);
      if (e instanceof Anthropic.APIError) return json({ erreur: 'Le Choixpeau est muet pour le moment.', statut: e.status }, 502);
      return json({ erreur: e.message || 'erreur' }, 500);
    }
  },
};

class Limite extends Error {}

function jour() { return new Date().toISOString().slice(0, 10); }

async function compter(env, cle, max) {
  const k = `${cle}:${jour()}`;
  const n = parseInt((await env.KV.get(k)) || '0', 10);
  if (n >= max) return false;
  await env.KV.put(k, String(n + 1), { expirationTtl: 60 * 60 * 26 });
  return true;
}

function nettoie(s, max) { return String(s || '').replace(/\s+\n/g, '\n').trim().slice(0, max); }

async function repartition(body, ip, env) {
  const uid = parseInt(body.user_id, 10);
  if (!(uid > 0)) throw new Limite('Connecte-toi pour consulter le Choixpeau.');
  const reponses = Array.isArray(body.reponses) ? body.reponses.slice(0, 12) : [];
  const texte = nettoie(body.texte, MAX_TEXTE_MEMBRE);
  if (!reponses.length && !texte) throw new Error('Rien à lire.');

  if (!(await compter(env, `ip:${ip}`, +env.LIMIT_IP))) throw new Limite('Le Choixpeau a assez parlé pour aujourd’hui. Reviens demain.');
  if (!(await compter(env, `m:${uid}`, +env.LIMIT_MEMBER))) throw new Limite('Tu as déjà consulté le Choixpeau trois fois aujourd’hui. Reviens demain.');

  const lignes = reponses.map((r, i) => `${i + 1}. ${nettoie(r.q, 300)}\n   Réponse : ${nettoie(r.a, 300)}`).join('\n');
  const contenu =
    `<joueur nom="${nettoie(body.username, 60).replace(/"/g, '')}" profil="${body.profil === 'autre' ? 'pas étudiant (professeur, Ministère, sorcier, etc.)' : 'étudiant'}">\n` +
    (lignes ? `<questionnaire>\n${lignes}\n</questionnaire>\n` : '') +
    (texte ? `<texte_libre>\n${texte}\n</texte_libre>\n` : '') +
    `</joueur>`;
  return appeler(env, SYSTEM_MEMBRE, SCHEMA_MEMBRE, contenu);
}

async function fiche(body, env) {
  const texte = nettoie(body.texte, MAX_FICHE);
  if (texte.length < 200) throw new Error('Fiche trop courte.');
  if (!(await compter(env, 'staff', +env.LIMIT_STAFF))) throw new Limite('Limite quotidienne du staff atteinte.');
  return appeler(env, SYSTEM_STAFF, SCHEMA_STAFF, `<fiche>\n${texte}\n</fiche>`);
}

async function appeler(env, system, schema, contenu) {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const model = env.MODEL || 'claude-opus-5-5';
  const req = {
    model,
    max_tokens: 6000,
    system,
    output_config: { effort: 'low', format: { type: 'json_schema', schema } },
    messages: [{ role: 'user', content: contenu }],
  };
  // Opus et Sonnet : si un filtre de sécurité refuse, l'API relance sur un modèle de secours.
  if (!model.includes('haiku')) {
    req.betas = ['server-side-fallback-2026-07-01'];
    req.fallbacks = 'default';
  }
  const res = await client.beta.messages.create(req);
  if (res.stop_reason === 'refusal') throw new Error('Le Choixpeau refuse de lire ce texte.');
  if (res.stop_reason === 'max_tokens') throw new Error('Le Choixpeau s’est perdu dans ses pensées. Réessaie.');
  const txt = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  return JSON.parse(txt);
}
