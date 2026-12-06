// Fiche technique de Revelio : Cloudflare Worker + base D1.
//
// Principe : les gallions GAGNÉS sont les points natifs de Forumactif, relus par le serveur sur /uN.
// La base ne garde que les DÉPENSES. Bourse = points du profil − total des achats.
// Le navigateur du membre n'envoie jamais de montant : il demande un article, le serveur décide.
//
//   GET  /catalogue                      articles en vente
//   GET  /bourse?uid=N                   { points, depense, bourse, annee }
//   GET  /inventaire?uid=N               achats du membre
//   POST /liaison/code      { uid }      code à coller dans un champ du profil
//   POST /liaison/valider   { uid, mot_de_passe }   vérifie le code sur /uN, fixe le mot de passe de la fiche
//   POST /connexion         { uid, mot_de_passe }   ouvre une session
//   POST /deconnexion                    (Authorization: Bearer <jeton>)
//   POST /achat             { article }  (Authorization: Bearer <jeton>) débit immédiat

import CATALOGUE from './catalogue.json' with { type: 'json' };
import { lireProfil, contientCode, ForumIndisponible } from './forum.js';
import { preparer, depense, inventaire, acheter, possede, compter } from './db.js';
import { aleatoire, empreinte, sha256, egal, codeLiaison } from './securite.js';

const ARTICLES = new Map(CATALOGUE.articles.map((a) => [a.id, a]));
const JOUR = 24 * 3600 * 1000;

class Refus extends Error {
  constructor(message, statut = 400, extra = {}) { super(message); this.statut = statut; this.extra = extra; }
}

export default {
  async fetch(request, env, ctx, deps = {}) {
    const fetcher = deps.fetch || fetch;
    const maintenant = deps.maintenant || (() => Date.now());
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Vary': 'Origin',
    };
    const json = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method === 'POST' && origin !== env.ALLOWED_ORIGIN) return json({ erreur: 'origine refusée' }, 403);

    const url = new URL(request.url);
    const route = `${request.method} ${url.pathname}`;

    try {
      await preparer(env.DB);
      const db = env.DB;
      const lire = (uid) => lireProfil(env, uid, fetcher);

      if (route === 'GET /catalogue') return json({ articles: CATALOGUE.articles });

      if (route === 'GET /bourse') {
        const uid = idMembre(url.searchParams.get('uid'));
        const p = await lire(uid);
        if (!p) throw new Refus('Membre introuvable.', 404);
        const d = await depense(db, uid);
        return json({ uid, points: p.points, depense: d, bourse: Math.max(0, p.points - d), annee: p.annee });
      }

      if (route === 'GET /inventaire') {
        const uid = idMembre(url.searchParams.get('uid'));
        const liste = (await inventaire(db, uid)).map((a) => ({ ...a, nom: (ARTICLES.get(a.article) || {}).nom || a.article }));
        return json({ uid, articles: liste });
      }

      if (route === 'POST /liaison/code') {
        const { uid } = await corps(request);
        const id = idMembre(uid);
        if (!(await compter(db, `code:${id}`, 5))) throw new Refus('Trop de codes demandés aujourd’hui. Réessaie demain.', 429);
        const code = codeLiaison();
        await db.prepare('INSERT INTO codes (uid, code, expire_le) VALUES (?1, ?2, ?3) ON CONFLICT (uid) DO UPDATE SET code = ?2, expire_le = ?3')
          .bind(id, code, maintenant() + 30 * 60 * 1000).run();
        return json({ code, champ: env.LIBELLE_CODE || null, expire_dans_minutes: 30 });
      }

      if (route === 'POST /liaison/valider') {
        const b = await corps(request);
        const id = idMembre(b.uid);
        const mdp = String(b.mot_de_passe || '');
        if (mdp.length < 8) throw new Refus('Le mot de passe de la fiche doit faire au moins 8 caractères.');
        const c = await db.prepare('SELECT code, expire_le FROM codes WHERE uid = ?').bind(id).first();
        if (!c || c.expire_le < maintenant()) throw new Refus('Code expiré : demande un nouveau code.', 410);
        const p = await lire(id);
        if (!contientCode(p, c.code, env.LIBELLE_CODE)) throw new Refus(`Code introuvable sur ton profil. Colle-le dans le champ « ${env.LIBELLE_CODE || 'de ton choix'} », enregistre, puis réessaie.`, 409);
        const sel = aleatoire(16);
        await db.batch([
          db.prepare('INSERT INTO membres (uid, sel, empreinte, cree_le) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (uid) DO UPDATE SET sel = ?2, empreinte = ?3')
            .bind(id, sel, await empreinte(mdp, sel), new Date(maintenant()).toISOString()),
          db.prepare('DELETE FROM codes WHERE uid = ?').bind(id),
          db.prepare('DELETE FROM sessions WHERE uid = ?').bind(id),
        ]);
        return json({ ...(await ouvrirSession(db, id, maintenant())), message: 'Fiche liée. Tu peux retirer le code de ton profil.' });
      }

      if (route === 'POST /connexion') {
        const b = await corps(request);
        const id = idMembre(b.uid);
        const m = await db.prepare('SELECT sel, empreinte FROM membres WHERE uid = ?').bind(id).first();
        if (!m) throw new Refus('Fiche pas encore liée : demande un code de liaison.', 404);
        if (!egal(await empreinte(String(b.mot_de_passe || ''), m.sel), m.empreinte)) {
          if (!(await compter(db, `echec:${id}`, 10))) throw new Refus('Trop d’essais aujourd’hui. Réessaie demain ou refais la liaison.', 429);
          throw new Refus('Mot de passe incorrect.', 401);
        }
        return json(await ouvrirSession(db, id, maintenant()));
      }

      if (route === 'POST /deconnexion') {
        const jeton = lireJeton(request);
        if (jeton) await db.prepare('DELETE FROM sessions WHERE jeton = ?').bind(await sha256(jeton)).run();
        return json({ ok: true });
      }

      if (route === 'POST /achat') {
        const uid = await membreConnecte(db, request, maintenant());
        const { article } = await corps(request);
        const a = ARTICLES.get(String(article || ''));
        if (!a) throw new Refus('Article inconnu.', 404);
        if (a.unique && (await possede(db, uid, a.id))) throw new Refus('Tu possèdes déjà cet article.', 409);
        const p = await lire(uid); // toujours relu, jamais en cache, juste avant le débit
        if (!p) throw new Refus('Profil introuvable.', 404);
        if (a.annee_min) {
          const an = p.annee || parseInt(env.ANNEE_SANS_CURSUS || '0', 10) || 0;
          if (an < a.annee_min) throw new Refus(`Ce sort s’ouvre en ${a.annee_min}e année.`, 403);
        }
        const ok = await acheter(db, { uid, article: a.id, prix: a.prix, unique: !!a.unique, points: p.points, maintenant: new Date(maintenant()).toISOString() });
        const d = await depense(db, uid);
        const bourse = Math.max(0, p.points - d);
        if (!ok) {
          if (a.unique && (await possede(db, uid, a.id))) throw new Refus('Tu possèdes déjà cet article.', 409);
          throw new Refus('Pas assez de gallions.', 402, { bourse, prix: a.prix });
        }
        return json({ ok: true, article: { id: a.id, nom: a.nom }, prix: a.prix, bourse });
      }

      return json({ erreur: 'introuvable' }, 404);
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message, ...e.extra }, e.statut);
      if (e instanceof ForumIndisponible) return json({ erreur: e.message, forum: true }, 503);
      return json({ erreur: 'erreur interne' }, 500);
    }
  },
};

function idMembre(v) {
  const n = parseInt(v, 10);
  if (!(n > 0) || String(n) !== String(v).trim()) throw new Refus('Membre invalide.');
  return n;
}

async function corps(request) {
  try { return (await request.json()) || {}; } catch { throw new Refus('Requête illisible.'); }
}

function lireJeton(request) {
  const h = request.headers.get('Authorization') || '';
  const m = h.match(/^Bearer ([a-f0-9]{64})$/);
  return m ? m[1] : null;
}

async function ouvrirSession(db, uid, maintenant) {
  const jeton = aleatoire(32);
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expire_le < ?').bind(maintenant),
    db.prepare('INSERT INTO sessions (jeton, uid, expire_le) VALUES (?, ?, ?)').bind(await sha256(jeton), uid, maintenant + 30 * JOUR),
  ]);
  return { jeton, uid, expire_dans_jours: 30 };
}

async function membreConnecte(db, request, maintenant) {
  const jeton = lireJeton(request);
  if (!jeton) throw new Refus('Connecte-toi à ta fiche.', 401);
  const s = await db.prepare('SELECT uid, expire_le FROM sessions WHERE jeton = ?').bind(await sha256(jeton)).first();
  if (!s || s.expire_le < maintenant) throw new Refus('Session expirée : reconnecte-toi.', 401);
  return s.uid;
}
