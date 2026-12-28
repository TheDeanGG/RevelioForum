// Lecture du profil Forumactif (/uN) côté serveur.
// Le navigateur du membre ne transmet jamais de chiffre : le serveur relit la page lui-même.

export function normalise(t) {
  return String(t || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[:* ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function texte(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
    .replace(/[ \t ]+/g, ' ')
    .trim();
}

// Toutes les paires <dt>libellé</dt> <dd>valeur</dd> de la page, comme fields() dans revelio.js.
export function champsProfil(html) {
  const out = {};
  const re = /<dt\b[^>]*>([\s\S]*?)<\/dt>\s*(?:<[^d][^>]*>\s*)*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi;
  let m;
  while ((m = re.exec(html))) {
    const k = normalise(texte(m[1]));
    if (k && !(k in out)) out[k] = texte(m[2]);
  }
  return out;
}

// "1 234", "1234 Gallions", "1.234" -> 1234 ; null si aucun nombre.
export function nombre(v) {
  const m = String(v || '').replace(/[\s .]/g, '').match(/-?\d+/);
  return m ? parseInt(m[0], 10) : null;
}

// "3e année", "- 3ème année -" -> 3 ; null si pas d'année (personnage de faction).
export function annee(v) {
  const m = String(v || '').match(/([1-7])\s*(?:e|è|ème|eme|re|ère|ere)?\b/i);
  return m ? parseInt(m[1], 10) : null;
}

export class ForumIndisponible extends Error {}

// Lit le profil du membre uid. Renvoie { points, annee, champs, html }.
export async function lireProfil(env, uid, fetcher = fetch) {
  const url = `${env.FORUM_URL}/u${uid}`;
  let res;
  try {
    res = await fetcher(url, { headers: { 'User-Agent': 'RevelioFiche/1.0', 'Accept': 'text/html' }, redirect: 'follow' });
  } catch (e) {
    throw new ForumIndisponible('Le forum ne répond pas.');
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new ForumIndisponible(`Le forum a répondu ${res.status}.`);
  const html = await res.text();
  const champs = champsProfil(html);
  const lp = normalise(env.LIBELLE_POINTS || 'Gallions');
  const la = normalise(env.LIBELLE_ANNEE || 'Année scolaire');
  if (!(lp in champs)) throw new ForumIndisponible(`Ligne « ${env.LIBELLE_POINTS} » introuvable sur le profil (invisible aux invités ?).`);
  const points = nombre(champs[lp]);
  if (points === null) throw new ForumIndisponible('Nombre de gallions illisible sur le profil.');
  return { points, annee: annee(champs[la]), pseudo: pseudo(html), champs, html };
}

// Numéros des membres proposés par la recherche du forum pour ce pseudo (à vérifier sur leur profil).
export async function chercherMembres(env, nom, fetcher = fetch) {
  let res;
  try {
    res = await fetcher(`${env.FORUM_URL}/memberlist?username=${encodeURIComponent(nom)}`, { headers: { 'User-Agent': 'RevelioFiche/1.0', 'Accept': 'text/html' }, redirect: 'follow' });
  } catch (e) {
    throw new ForumIndisponible('Le forum ne répond pas.');
  }
  if (!res.ok) throw new ForumIndisponible(`Le forum a répondu ${res.status}.`);
  const vise = normalise(nom);
  const uids = new Set();
  for (const m of (await res.text()).matchAll(/<a\b[^>]*href="\/u(\d+)"[^>]*>([\s\S]*?)<\/a>/gi)) if (normalise(texte(m[2])) === vise) uids.add(+m[1]);
  return [...uids];
}

// Le code de liaison doit apparaître dans un champ du profil (que seul le membre ou le staff peut écrire),
// pas n'importe où dans la page (signature, derniers messages…).
export function contientCode(profil, code, libelle) {
  if (!profil || !code) return false;
  const vals = libelle ? [profil.champs[normalise(libelle)] || ''] : Object.values(profil.champs);
  return vals.some((v) => v.includes(code));
}

// Pseudo du membre, d'après le titre de la page de profil (« Tout à propos de X »), comme revelio.js.
export function pseudo(html) {
  const m = String(html).match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (!m) return null;
  const t = texte(m[1]).replace(/^(tout|toutes?) (à|a) propos d[e']\s*/i, '').trim();
  return t || null;
}
