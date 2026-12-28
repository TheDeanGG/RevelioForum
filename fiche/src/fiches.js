// Règles de la fiche technique, portées du banc d'essai (revelio-api) et adaptées :
// gallions = points Forumactif, pas d'atouts/faiblesses, une fiche par compte du forum.

import CATALOGUE from './catalogue.json' with { type: 'json' };
import PATRONUS from './patronus.json' with { type: 'json' };
import PATRONUS_V53 from './patronus-v53.json' with { type: 'json' };
import OBJETS_V53 from './objets-v53.json' with { type: 'json' };
import { mouvements } from './db.js';

// Patronus : tirage au sort pondéré par rareté (hypothèse : 70 % commun, 25 % inhabituel, 5 % très rare).
export const PATRONUS_ID = 'sort-spero-patronum-patronus';
const POIDS_PATRONUS = { commun: 70, inhabituel: 25, 'très rare': 5 };
export function tirerPatronus(rng = Math.random, v53 = false) {
  const poids = v53 ? POIDS_V53 : POIDS_PATRONUS;
  const tot = Object.values(poids).reduce((a, b) => a + b, 0);
  let r = rng() * tot, rar = 'commun';
  for (const [k, w] of Object.entries(poids)) { if (r < w) { rar = k; break; } r -= w; }
  const l = (v53 ? PATRONUS_V53 : PATRONUS).filter((a) => a.rarete === rar);
  return l[Math.min(l.length - 1, Math.floor(rng() * l.length))];
}
export const patronusV53 = (nom) => PATRONUS_V53.find((a) => a.fr === nom) || null;
export const infoPatronus = (nom) => PATRONUS.find((a) => a.fr === nom) || PATRONUS_V53.find((a) => a.fr === nom) || null;

// Nouvelle fiche (V53) : 150 animaux distincts, mêmes chances que celles affichées sur la page.
const POIDS_V53 = { commun: 75, inhabituel: 20, 'très rare': 4, exceptionnel: 1 };

export const SORTS = new Map(CATALOGUE.sorts.map((s) => [s.id, s]));
// Objets de la nouvelle fiche : « vente: false » tant que Rhodes n'a pas fixé leur prix (le staff peut les donner, et les acheter pour tester).
export const OBJETS = new Map([...CATALOGUE.objets, ...OBJETS_V53].map((o) => [o.id, o]));
export { OBJETS_V53 };

export const SANG = ['Sang-pur', 'Sang-mêlé', 'Né-moldu', 'Cracmol'];
export const FONCTIONS = ['eleve', 'prefet', 'prefete', 'prefet_en_chef', 'prefete_en_chef', 'directeur', 'directrice', 'aucun'];
export const HORS_CURSUS = ['directeur', 'directrice', 'aucun'];
export const KARMA = ['heroique', 'bon', 'neutre', 'mauvais', 'chaotique'];
export const GROUPES = ['Gryffondor', 'Serpentard', 'Serdaigle', 'Poufsouffle', 'Corps enseignant', 'Ministère', 'Sorciers', 'Serpentcendres', 'Sans pouvoirs magiques'];

export class Refus extends Error {
  constructor(message, statut = 400, extra = {}) { super(message); this.statut = statut; this.extra = extra; }
}

const iso = (ms) => new Date(ms).toISOString();

export async function noter(db, acteur, action, cible, details = null) {
  await db.prepare('INSERT INTO journal (acteur, action, cible, details, le) VALUES (?, ?, ?, ?, ?)')
    .bind(acteur, action, cible, details === null ? null : JSON.stringify(details), iso(Date.now())).run();
}
const noteStmt = (db, acteur, action, cible, details, le) =>
  db.prepare('INSERT INTO journal (acteur, action, cible, details, le) VALUES (?, ?, ?, ?, ?)')
    .bind(acteur, action, cible, details === null ? null : JSON.stringify(details), le);

/* ---------- Validation (comme V.* du banc d'essai) ---------- */
const V = {
  str(i, k, min, max, req = true) {
    let v = i[k];
    if (v == null || v === '') { if (req) throw new Refus(`Champ « ${k} » requis.`, 422); return null; }
    if (typeof v !== 'string') throw new Refus(`Champ « ${k} » invalide.`, 422);
    v = v.trim(); const n = [...v].length;
    if (n < min || n > max) throw new Refus(`Champ « ${k} » : entre ${min} et ${max} caractères.`, 422);
    return v;
  },
  int(i, k, min, max, req = true, def = null) {
    let v = i[k];
    if (v == null || v === '') { if (req) throw new Refus(`Champ « ${k} » requis.`, 422); return def; }
    if (typeof v === 'string' && /^-?\d+$/.test(v)) v = parseInt(v, 10);
    if (!Number.isInteger(v) || v < min || v > max) throw new Refus(`Champ « ${k} » : entier entre ${min} et ${max}.`, 422);
    return v;
  },
  enumv(i, k, permis, req = true, def = null) {
    const v = i[k];
    if (v == null || v === '') { if (req) throw new Refus(`Champ « ${k} » requis.`, 422); return def; }
    if (!permis.includes(v)) throw new Refus(`Champ « ${k} » : valeur non autorisée.`, 422);
    return v;
  },
  url(i, k) {
    const v = V.str(i, k, 1, 500, false); if (v === null) return null;
    let ok = false; try { const u = new URL(v); ok = u.protocol === 'http:' || u.protocol === 'https:'; } catch { }
    if (!ok) throw new Refus(`Champ « ${k} » : lien http(s) invalide.`, 422);
    return v;
  },
};
export { V };

// Longueur de baguette en pouces (obligatoire pour le choix du membre).
export function baguetteLongueur(v) {
  const n = Number(v);
  if (v == null || v === '' || isNaN(n) || n < 1 || n > 30) throw new Refus('Champ « longueur » : entre 1 et 30 pouces.', 422);
  return Math.round(n * 10) / 10;
}

// Cadrage du portrait : « x,y,zoom » (x et y en %, zoom de 1 à 3).
function cadre(v) {
  if (v == null || v === '') return null;
  const n = String(v).split(',').map(Number);
  if (n.length !== 3 || n.some((x) => !Number.isFinite(x)) || n[0] < 0 || n[0] > 100 || n[1] < 0 || n[1] > 100 || n[2] < 1 || n[2] > 3) throw new Refus('Champ « avatar_cadre » invalide.', 422);
  return n.map((x) => Math.round(x * 100) / 100).join(',');
}

const CHAMPS = {
  prenom: (i) => V.str(i, 'prenom', 1, 60), nom: (i) => V.str(i, 'nom', 1, 60),
  alias: (i) => V.str(i, 'alias', 1, 60, false), age: (i) => V.int(i, 'age', 1, 250, false),
  groupe: (i) => V.enumv(i, 'groupe', GROUPES, false), sang: (i) => V.enumv(i, 'sang', SANG, false),
  fonction: (i) => V.enumv(i, 'fonction', FONCTIONS, false, 'eleve'), annee: (i) => V.int(i, 'annee', 0, 7, false, 1),
  poste: (i) => V.str(i, 'poste', 1, 60, false),
  karma: (i) => V.enumv(i, 'karma', KARMA, false), allegeance: (i) => V.str(i, 'allegeance', 1, 120, false),
  origine: (i) => V.str(i, 'origine', 1, 120, false), motivation: (i) => V.str(i, 'motivation', 1, 255, false),
  resume: (i) => V.str(i, 'resume', 1, 6000, false), citation: (i) => V.str(i, 'citation', 1, 800, false),
  patronus: (i) => V.str(i, 'patronus', 1, 60, false), baguette_bois: (i) => V.str(i, 'baguette_bois', 1, 60, false),
  baguette_coeur: (i) => V.str(i, 'baguette_coeur', 1, 60, false), avatar_url: (i) => V.url(i, 'avatar_url'), avatar_cadre: (i) => cadre(i.avatar_cadre),
  baguette_style: (i) => V.str(i, 'baguette_style', 1, 40, false), baguette_variante: (i) => V.str(i, 'baguette_variante', 1, 40, false),
  baguette_souplesse: (i) => V.str(i, 'baguette_souplesse', 1, 40, false), baguette_choisie: (i) => V.int(i, 'baguette_choisie', 0, 1, false, 0), patronus_choisi: (i) => V.int(i, 'patronus_choisi', 0, 1, false, 0),
  presentation: (i) => {
    const v = i.presentation; if (v == null || String(v).trim() === '') return null;
    const m = /^\s*(?:https?:\/\/[^\s/]+)?\/?(?:t)?(\d{1,9})(?:-[^\s]*)?\s*$/.exec(String(v));
    if (!m) throw new Refus('Champ « presentation » : lien du sujet de présentation (ex. /t83-…) ou son numéro.', 422);
    return parseInt(m[1], 10);
  },
  baguette_longueur: (i) => {
    const v = i.baguette_longueur; if (v == null || v === '') return null;
    const n = Number(v); if (isNaN(n) || n < 1 || n > 30) throw new Refus('Champ « baguette_longueur » : entre 1 et 30 pouces.', 422);
    return Math.round(n * 10) / 10;
  },
};

export function champs(i, partiel) {
  const f = {};
  for (const [k, fn] of Object.entries(CHAMPS)) { if (partiel && !(k in i)) continue; f[k] = fn(i); }
  return f;
}

// Ce que le joueur change lui-même : son histoire et son portrait, rien qui donne un avantage en jeu.
export const CHAMPS_JOUEUR = ['alias', 'citation', 'resume', 'motivation', 'origine', 'presentation', 'avatar_url', 'avatar_cadre'];

export function verifierCursus(f, cur) {
  if (!('fonction' in f) && !('annee' in f)) return;
  const fonction = f.fonction ?? (cur ? cur.fonction : 'eleve');
  const annee = f.annee ?? (cur ? cur.annee : 1);
  if (HORS_CURSUS.includes(fonction)) { if (annee !== 0) throw new Refus('Cette fonction est hors cursus : l’année doit être 0.', 422); }
  else if (annee < 1 || annee > 7) throw new Refus('Un élève ou un préfet est en année 1 à 7.', 422);
}

/* ---------- Lecture ---------- */
export async function trouver(db, uid, { supprimees = false } = {}) {
  const f = await db.prepare('SELECT * FROM fiches WHERE uid = ?').bind(uid).first();
  if (!f || (f.supprimee_le && !supprimees)) throw new Refus('Fiche introuvable.', 404);
  return f;
}

// Année retenue pour les sorts : 0 (hors cursus, factions) -> ANNEE_SANS_CURSUS.
export const anneeSorts = (f, env) => (f.annee > 0 ? f.annee : parseInt(env.ANNEE_SANS_CURSUS || '0', 10) || 0);

export function etatSort(f, s, possedes, evts, env) {
  if (possedes.has(s.id)) return { etat: 'maitrise', manques: [] };
  const m = [];
  if (s.interdit) m.push('Jamais accessible');
  else if (s.evenement) { if (!evts.includes(s.nom)) m.push('Seulement par événement du staff'); }
  else if (anneeSorts(f, env) < s.annee_min) m.push(`Année ${s.annee_min}`);
  if (s.lignee && f.sang !== 'Sang-pur') m.push('Sang-pur requis');
  return { etat: m.length ? 'verrouille' : 'eligible', manques: m };
}

export async function acces(db, viewer, uid, env) {
  if (viewer && viewer.staff) return 'admin';
  if (viewer && viewer.uid === uid) return 'proprietaire';
  if (viewer) {
    const a = await db.prepare('SELECT 1 AS x FROM allies WHERE (uid = ?1 AND allie = ?2) OR (uid = ?2 AND allie = ?1) LIMIT 1').bind(viewer.uid, uid).first();
    if (a) return 'allie';
  }
  if (env.FICHE_PUBLIQUE === '1') return 'public';
  throw new Refus('Tu ne peux pas consulter cette fiche.', 403);
}

/* Jalons de la fiche (Patronus invoqué, baguette scellée) lus dans le journal, du plus récent au plus ancien.
   Une intervention discrète ne laisse pas de trace : elle corrige le souvenir en place, ou n'en crée aucun. */
async function jalons(db, uid) {
  const js = await db.prepare("SELECT action, details, le FROM journal WHERE cible = ? AND action IN ('fiche.patronus', 'fiche.baguette', 'fiche.patronus_prevu', 'fiche.modification') ORDER BY id").bind(uid).all();
  const out = [], place = (type) => out.findIndex((x) => x.type === type);
  for (const j of js.results) {
    let d = null; try { d = j.details ? JSON.parse(j.details) : null; } catch (e) { d = null; }
    const discret = !!(d && d.discret), ch = (d && d.changements) || {};
    if (j.action === 'fiche.modification' || j.action === 'fiche.patronus_prevu') {
      if (!discret) continue;
      if (ch.baguette_choisie && place('baguette') >= 0) out.splice(place('baguette'), 1);
      if ((ch.patronus_choisi || d.rouvert) && place('patronus') >= 0) out.splice(place('patronus'), 1);
      continue;
    }
    const type = j.action === 'fiche.patronus' ? 'patronus' : 'baguette';
    if (d) for (const k of ['motif', 'attribue', 'discret']) delete d[k]; // réservé au staff
    if (!discret) out.unshift({ type, le: j.le, details: d });
    else if (place(type) >= 0) out[place(type)].details = d;
  }
  return out;
}

export async function fiche(db, env, uid, niveau, points, { supprimees = false } = {}) {
  const f = await trouver(db, uid, { supprimees });
  const [sorts, evts, allies] = await Promise.all([
    db.prepare('SELECT sort, origine, force FROM fiche_sorts WHERE uid = ?').bind(uid).all(),
    db.prepare('SELECT nom FROM evenements WHERE uid = ?').bind(uid).all(),
    db.prepare('SELECT f.uid, f.prenom, f.nom, f.avatar_url FROM allies a JOIN fiches f ON f.uid = a.allie WHERE a.uid = ? AND f.supprimee_le IS NULL AND f.archivee = 0').bind(uid).all(),
  ]);
  const possedes = new Set(sorts.results.map((x) => x.sort));
  const noms = evts.results.map((e) => e.nom);
  const grimoire = [];
  for (const s of CATALOGUE.sorts) {
    const e = etatSort(f, s, possedes, noms, env);
    if ((niveau === 'allie' || niveau === 'public') && e.etat !== 'maitrise') continue;
    grimoire.push({ ...s, ...e });
  }
  const souvenirs = await jalons(db, uid);
  const dernier = (type) => (souvenirs.find((x) => x.type === type) || {}).le || null;
  const out = {
    uid: f.uid, prenom: f.prenom, nom: f.nom, alias: f.alias, age: f.age, groupe: f.groupe, sang: f.sang,
    fonction: f.fonction, poste: f.poste, annee: f.annee, karma: f.karma, allegeance: f.allegeance, origine: f.origine,
    motivation: f.motivation, resume: f.resume, citation: f.citation, patronus: f.patronus, patronus_info: { choisi: !!f.patronus_choisi, rarete: (infoPatronus(f.patronus) || {}).rarete || null, en: (infoPatronus(f.patronus) || {}).en || null, le: f.patronus_choisi ? dernier('patronus') : null }, avatar_url: f.avatar_url, avatar_cadre: f.avatar_cadre, cree_le: f.cree_le, baguette_le: f.baguette_choisie ? dernier('baguette') : null, presentation: f.presentation,
    baguette: { bois: f.baguette_bois, coeur: f.baguette_coeur, longueur: f.baguette_longueur, style: f.baguette_style, variante: f.baguette_variante, souplesse: f.baguette_souplesse, choisie: !!f.baguette_choisie },
    grimoire, allies: allies.results, acces: niveau,
  };
  if (niveau === 'proprietaire' || niveau === 'admin') {
    const m = await mouvements(db, uid);
    out.bourse = points === null ? null : { points, depense: m.depense, solde: Math.max(0, points + m.total) };
    out.inventaire = (await db.prepare('SELECT objet, qte, source FROM inventaire WHERE uid = ? ORDER BY objet').bind(uid).all())
      .results.map((r) => ({ ...r, nom: (OBJETS.get(r.objet) || {}).nom || r.objet }));
  }
  if (niveau === 'proprietaire' || niveau === 'admin') {
    out.jalons = souvenirs;
  }
  if (niveau === 'proprietaire') {
    // Historique de la bourse (achats + corrections du staff), sans l'auteur du mouvement.
    out.registre = (await db.prepare('SELECT id, montant, type, motif, le, discret FROM registre WHERE uid = ? ORDER BY id DESC').bind(uid).all()).results;
  }
  if (niveau === 'admin') {
    out.registre = (await db.prepare('SELECT id, montant, type, motif, par, le, discret FROM registre WHERE uid = ? ORDER BY id DESC').bind(uid).all()).results;
    out.patronus_prevu = f.patronus_prevu || null; // jamais envoyé au joueur
    out.evenements = noms; out.archivee = !!f.archivee; out.supprimee_le = f.supprimee_le; out.maj_le = f.maj_le;
  }
  return out;
}

/* ---------- Achat (débit immédiat, atomique) ---------- */
// Deux requêtes dans une transaction D1 :
//  1. le registre n'inscrit la dépense que si (points + registre) couvre le prix et que le sort n'est pas déjà possédé ;
//  2. le sort / l'objet n'est ajouté que si la ligne 1 existe (même « ref »).
// Si la 1 n'inscrit rien, la 2 n'ajoute rien. Deux achats simultanés ne peuvent pas dépenser deux fois.
export async function acheter(db, env, { uid, type, id, qte = 1, points, maintenant, staff = false }) {
  const f = await trouver(db, uid);
  if (f.archivee) throw new Refus('Fiche archivée.', 409);
  const ref = crypto.randomUUID();
  const le = iso(maintenant);
  let article, prix, ajout, deja = '';
  if (type === 'sort') {
    article = SORTS.get(id);
    if (!article) throw new Refus('Sort inconnu.', 404);
    const possedes = new Set((await db.prepare('SELECT sort FROM fiche_sorts WHERE uid = ?').bind(uid).all()).results.map((x) => x.sort));
    const evts = (await db.prepare('SELECT nom FROM evenements WHERE uid = ?').bind(uid).all()).results.map((e) => e.nom);
    const e = etatSort(f, article, possedes, evts, env);
    if (e.etat === 'maitrise') throw new Refus('Sort déjà maîtrisé.', 409);
    if (article.prix == null) throw new Refus('Ce sort ne s’achète pas.', 403);
    if (e.etat === 'verrouille') throw new Refus(`Sort verrouillé : ${e.manques.join(', ')}.`, 403, { manques: e.manques });
    prix = article.prix; qte = 1;
    deja = 'AND NOT EXISTS (SELECT 1 FROM fiche_sorts WHERE uid = ?1 AND sort = ?6)';
    ajout = db.prepare(`INSERT INTO fiche_sorts (uid, sort, origine, force, par, le)
                        SELECT ?1, ?2, 'achat', 0, ?1, ?3 WHERE EXISTS (SELECT 1 FROM registre WHERE ref = ?4)`).bind(uid, id, le, ref);
  } else if (type === 'objet') {
    article = OBJETS.get(id);
    if (!article || article.prix == null) throw new Refus('Objet indisponible en boutique.', 404);
    if (article.vente === false && !staff) throw new Refus('Cet objet n’est pas encore en vente.', 403);
    if (!Number.isInteger(qte) || qte < 1 || qte > 99) throw new Refus('Quantité entre 1 et 99.', 422);
    prix = article.prix * qte;
    ajout = db.prepare(`INSERT INTO inventaire (uid, objet, qte, source)
                        SELECT ?1, ?2, ?3, 'Boutique' WHERE EXISTS (SELECT 1 FROM registre WHERE ref = ?4)
                        ON CONFLICT (uid, objet) DO UPDATE SET qte = qte + excluded.qte`).bind(uid, id, qte, ref);
  } else throw new Refus('Type d’article inconnu.', 422);

  const motif = `Achat : ${article.nom}${qte > 1 ? ' x' + qte : ''}`;
  const debit = db.prepare(
    `INSERT INTO registre (uid, montant, type, motif, ref, par, le)
     SELECT ?1, -?2, 'achat', ?3, ?4, ?1, ?5
     WHERE ?7 + (SELECT COALESCE(SUM(montant), 0) FROM registre WHERE uid = ?1) >= ?2 ${deja}`
  ).bind(uid, prix, motif, ref, le, id, points);
  const trace = db.prepare(
    `INSERT INTO journal (acteur, action, cible, details, le)
     SELECT ?1, 'achat', ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM registre WHERE ref = ?4)`
  ).bind(uid, JSON.stringify({ type, id, qte, prix }), le, ref);
  const [r] = await db.batch([debit, ajout, trace]);
  const m = await mouvements(db, uid);
  const solde = Math.max(0, points + m.total);
  if (!(r.meta && r.meta.changes === 1)) {
    if (type === 'sort' && (await db.prepare('SELECT 1 AS x FROM fiche_sorts WHERE uid = ? AND sort = ?').bind(uid, id).first())) throw new Refus('Sort déjà maîtrisé.', 409);
    throw new Refus('Pas assez de gallions.', 402, { solde, prix });
  }
  return { ok: true, article: { type, id, nom: article.nom, qte }, prix, solde };
}

/* ---------- Création (à la liaison ou par le staff) ---------- */
export async function creer(db, uid, f, acteur, maintenant) {
  const le = iso(maintenant);
  const cols = Object.keys(f);
  await db.batch([
    db.prepare(`INSERT INTO fiches (uid, ${cols.join(', ')}, cree_le, maj_le, maj_par) VALUES (?, ${cols.map(() => '?').join(', ')}, ?, ?, ?)`)
      .bind(uid, ...cols.map((k) => f[k]), le, le, acteur),
    ...CATALOGUE.sorts.filter((s) => s.par_defaut).map((s) =>
      db.prepare(`INSERT OR IGNORE INTO fiche_sorts (uid, sort, origine, force, par, le) VALUES (?, ?, 'defaut', 0, ?, ?)`).bind(uid, s.id, acteur, le)),
    noteStmt(db, acteur, 'fiche.creation', uid, null, le),
  ]);
}

export const _noteStmt = noteStmt;
export const _iso = iso;
