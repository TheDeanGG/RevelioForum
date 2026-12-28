// Base D1. Les gallions GAGNÉS ne sont jamais stockés ici : ce sont les points Forumactif, relus sur /uN.
// Le registre ne contient que les mouvements faits par la fiche : achats (négatifs) et corrections du staff (±).
// Bourse = points du profil + somme du registre.

export const SCHEMA = [
  // Fiche d'un personnage = un compte du forum (uid Forumactif).
  `CREATE TABLE IF NOT EXISTS fiches (
     uid INTEGER PRIMARY KEY,
     prenom TEXT, nom TEXT, alias TEXT, age INTEGER,
     groupe TEXT, sang TEXT, fonction TEXT NOT NULL DEFAULT 'eleve', annee INTEGER NOT NULL DEFAULT 1,
     karma TEXT, allegeance TEXT, origine TEXT, motivation TEXT, resume TEXT, citation TEXT,
     patronus TEXT, presentation INTEGER, baguette_bois TEXT, baguette_coeur TEXT, baguette_longueur REAL, baguette_style TEXT, baguette_variante TEXT, baguette_souplesse TEXT, baguette_choisie INTEGER NOT NULL DEFAULT 0, patronus_choisi INTEGER NOT NULL DEFAULT 0, avatar_url TEXT,
     archivee INTEGER NOT NULL DEFAULT 0,
     supprimee_le TEXT, supprimee_par INTEGER,
     cree_le TEXT NOT NULL, maj_le TEXT NOT NULL, maj_par INTEGER
   )`,
  `CREATE TABLE IF NOT EXISTS fiche_sorts (
     uid INTEGER NOT NULL, sort TEXT NOT NULL, origine TEXT NOT NULL, force INTEGER NOT NULL DEFAULT 0,
     par INTEGER, le TEXT NOT NULL,
     PRIMARY KEY (uid, sort)
   )`,
  `CREATE TABLE IF NOT EXISTS inventaire (
     uid INTEGER NOT NULL, objet TEXT NOT NULL, qte INTEGER NOT NULL CHECK (qte > 0), source TEXT,
     PRIMARY KEY (uid, objet)
   )`,
  `CREATE TABLE IF NOT EXISTS evenements (uid INTEGER NOT NULL, nom TEXT NOT NULL, PRIMARY KEY (uid, nom))`,
  `CREATE TABLE IF NOT EXISTS allies (uid INTEGER NOT NULL, allie INTEGER NOT NULL, PRIMARY KEY (uid, allie))`,
  `CREATE TABLE IF NOT EXISTS registre (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     uid INTEGER NOT NULL, montant INTEGER NOT NULL, type TEXT NOT NULL, motif TEXT,
     ref TEXT UNIQUE, par INTEGER, le TEXT NOT NULL
   )`,
  `CREATE INDEX IF NOT EXISTS registre_uid ON registre (uid)`,
  `CREATE TABLE IF NOT EXISTS journal (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     acteur INTEGER, action TEXT NOT NULL, cible INTEGER, details TEXT, le TEXT NOT NULL
   )`,
  `CREATE INDEX IF NOT EXISTS journal_cible ON journal (cible)`,
  // Accès : mot de passe de la fiche, sessions, codes de liaison, compteurs d'essais.
  `CREATE TABLE IF NOT EXISTS membres (uid INTEGER PRIMARY KEY, pseudo TEXT UNIQUE COLLATE NOCASE, sel TEXT NOT NULL, empreinte TEXT NOT NULL, temporaire INTEGER NOT NULL DEFAULT 0, cree_le TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (jeton TEXT PRIMARY KEY, uid INTEGER NOT NULL, expire_le INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS codes (uid INTEGER PRIMARY KEY, code TEXT NOT NULL, expire_le INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS essais (cle TEXT PRIMARY KEY, n INTEGER NOT NULL)`,
];

let pret = false;
export async function preparer(db) {
  if (pret) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  // Bases créées avant l'ajout de la colonne « presentation » (n° du sujet de présentation).
  try { await db.prepare('ALTER TABLE fiches ADD COLUMN presentation INTEGER').run(); } catch (e) { /* colonne déjà présente */ }
  // Bases créées avant le choix de baguette (style, variante, souplesse, verrou « déjà choisie »).
  for (const c of ['baguette_style TEXT', 'baguette_variante TEXT', 'baguette_souplesse TEXT', 'baguette_choisie INTEGER NOT NULL DEFAULT 0', 'patronus_choisi INTEGER NOT NULL DEFAULT 0', 'avatar_cadre TEXT']) {
    try { await db.prepare(`ALTER TABLE fiches ADD COLUMN ${c}`).run(); } catch (e) { /* colonne déjà présente */ }
  }
  // Patronus préparé en secret par le staff, et mouvements que le staff garde hors de la Pensine ; fonction écrite librement (Auror…).
  for (const c of ['fiches ADD COLUMN patronus_prevu TEXT', 'registre ADD COLUMN discret INTEGER NOT NULL DEFAULT 0', 'fiches ADD COLUMN poste TEXT']) {
    try { await db.prepare(`ALTER TABLE ${c}`).run(); } catch (e) { /* colonne déjà présente */ }
  }
  pret = true;
}
export function _reinitialiser() { pret = false; }

// Compteur par jour. Renvoie false si la limite est atteinte.
export async function compter(db, cle, max) {
  const k = `${cle}:${new Date().toISOString().slice(0, 10)}`;
  const r = await db.prepare(
    `INSERT INTO essais (cle, n) VALUES (?1, 1) ON CONFLICT (cle) DO UPDATE SET n = n + 1 WHERE n < ?2`
  ).bind(k, max).run();
  return (r.meta && r.meta.changes) === 1;
}

export async function mouvements(db, uid) {
  const r = await db.prepare(
    `SELECT COALESCE(SUM(montant), 0) AS total,
            COALESCE(SUM(CASE WHEN montant < 0 AND type = 'achat' THEN -montant ELSE 0 END), 0) AS depense
     FROM registre WHERE uid = ?`).bind(uid).first();
  return { total: Number(r.total), depense: Number(r.depense) };
}
