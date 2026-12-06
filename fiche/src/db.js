// Base D1 : achats (registre des dépenses), membres (mot de passe de la fiche), sessions, codes de liaison.
// Les gallions GAGNÉS ne sont jamais stockés ici : ils sont relus sur le profil Forumactif.

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS achats (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     uid INTEGER NOT NULL,
     article TEXT NOT NULL,
     prix INTEGER NOT NULL CHECK (prix >= 0),
     cree_le TEXT NOT NULL
   )`,
  `CREATE INDEX IF NOT EXISTS achats_uid ON achats (uid)`,
  `CREATE TABLE IF NOT EXISTS membres (
     uid INTEGER PRIMARY KEY,
     sel TEXT NOT NULL,
     empreinte TEXT NOT NULL,
     cree_le TEXT NOT NULL
   )`,
  `CREATE TABLE IF NOT EXISTS sessions (
     jeton TEXT PRIMARY KEY,
     uid INTEGER NOT NULL,
     expire_le INTEGER NOT NULL
   )`,
  `CREATE TABLE IF NOT EXISTS codes (
     uid INTEGER PRIMARY KEY,
     code TEXT NOT NULL,
     expire_le INTEGER NOT NULL
   )`,
  `CREATE TABLE IF NOT EXISTS essais (
     cle TEXT PRIMARY KEY,
     n INTEGER NOT NULL
   )`,
];

// Compteur d'essais par jour (connexions ratées, demandes de code). Renvoie false si la limite est atteinte.
export async function compter(db, cle, max) {
  const k = `${cle}:${new Date().toISOString().slice(0, 10)}`;
  const r = await db.prepare(
    `INSERT INTO essais (cle, n) VALUES (?1, 1)
     ON CONFLICT (cle) DO UPDATE SET n = n + 1 WHERE n < ?2`
  ).bind(k, max).run();
  return (r.meta && r.meta.changes) === 1;
}

let pret = false;
export async function preparer(db) {
  if (pret) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  pret = true;
}
export function _reinitialiser() { pret = false; }

export async function depense(db, uid) {
  const r = await db.prepare('SELECT COALESCE(SUM(prix), 0) AS total FROM achats WHERE uid = ?').bind(uid).first();
  return r ? Number(r.total) : 0;
}

export async function inventaire(db, uid) {
  const r = await db.prepare('SELECT article, prix, cree_le FROM achats WHERE uid = ? ORDER BY id').bind(uid).all();
  return r.results || [];
}

// Débit atomique : une seule requête SQL, qui n'insère l'achat que si
//  - la bourse (points − dépenses déjà enregistrées) couvre le prix ;
//  - l'article unique n'est pas déjà possédé.
// SQLite exécute chaque requête d'un bloc : deux clics simultanés ne peuvent pas dépenser deux fois.
export async function acheter(db, { uid, article, prix, unique, points, maintenant }) {
  const sql =
    `INSERT INTO achats (uid, article, prix, cree_le)
     SELECT ?1, ?2, ?3, ?4
     WHERE (SELECT COALESCE(SUM(prix), 0) FROM achats WHERE uid = ?1) + ?3 <= ?5
       AND (?6 = 0 OR NOT EXISTS (SELECT 1 FROM achats WHERE uid = ?1 AND article = ?2))`;
  const r = await db.prepare(sql).bind(uid, article, prix, maintenant, points, unique ? 1 : 0).run();
  return (r.meta && r.meta.changes) === 1;
}

export async function possede(db, uid, article) {
  return !!(await db.prepare('SELECT 1 AS x FROM achats WHERE uid = ? AND article = ? LIMIT 1').bind(uid, article).first());
}
