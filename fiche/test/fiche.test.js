import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
import { _reinitialiser } from '../src/db.js';
import { champsProfil, annee, nombre, pseudo } from '../src/forum.js';
import { d1 } from './d1-local.js';
import { tirerPatronus } from '../src/fiches.js';

const ORIGIN = 'https://reveliorpg.forumactif.com';
let env, profils, t, forumEnPanne;

// Profil Forumactif simulé (dt/dd comme sur /uN).
function page(p) {
  return `<html><body><h1>Tout à propos de ${p.pseudo}</h1><div id="profile-advanced-details">
    <dl><dt><span>Gallions :</span></dt><dd><div class="field_uneditable">${p.points}</div></dd></dl>
    <dl><dt><span>Année scolaire :</span></dt><dd><div class="field_uneditable">${p.annee || '-'}</div></dd></dl>
    <dl><dt><span>Discord :</span></dt><dd><div class="field_uneditable">${p.discord || ''}</div></dd></dl>
  </div><div class="signature">${p.signature || ''}</div></body></html>`;
}
const fauxForum = async (url) => {
  if (forumEnPanne) throw new Error('ERR_CERT_DATE_INVALID');
  const cherche = url.match(/\/memberlist\?username=(.+)$/);
  if (cherche) {
    const nom = decodeURIComponent(cherche[1]).toLowerCase();
    return new Response(Object.entries(profils).filter(([, p]) => p.pseudo.toLowerCase().startsWith(nom)).map(([u, p]) => `<a href="/u${u}"><span><strong>${p.pseudo}</strong></span></a>`).join(''), { status: 200 });
  }
  const uid = +url.match(/\/u(\d+)$/)[1];
  if (!profils[uid]) return new Response('introuvable', { status: 404 });
  return new Response(page(profils[uid]), { status: 200 });
};

async function appel(methode, chemin, corps, jeton, origin = ORIGIN) {
  const h = { 'Content-Type': 'application/json' };
  if (origin) h.Origin = origin;
  if (jeton) h.Authorization = `Bearer ${jeton}`;
  const req = new Request(`https://fiche.test${chemin}`, { method: methode, headers: h, body: corps ? JSON.stringify(corps) : undefined });
  const r = await worker.fetch(req, env, {}, { fetch: fauxForum, maintenant: () => t, debug: true });
  return { statut: r.status, ...(await r.json()) };
}

async function lier(uid, mdp = 'motdepasse-1') {
  const { code } = await appel('POST', '/liaison/code', { uid });
  profils[uid].discord = `pseudo ${code}`;
  const r = await appel('POST', '/liaison/valider', { uid, mot_de_passe: mdp });
  assert.equal(r.statut, 200, r.erreur);
  return r.jeton;
}

beforeEach(() => {
  _reinitialiser();
  forumEnPanne = false;
  env = { DB: d1(), ALLOWED_ORIGIN: ORIGIN, FORUM_URL: ORIGIN, LIBELLE_POINTS: 'Gallions', LIBELLE_ANNEE: 'Année scolaire', LIBELLE_CODE: '', ANNEE_SANS_CURSUS: '7', STAFF_UIDS: '1' };
  profils = {
    1: { pseudo: 'Gellert Grindelwald', points: 0 },
    2: { pseudo: 'Hermione Granger', points: 500, annee: '3e année' },
    3: { pseudo: 'Neville', points: 100, annee: '1re année' },
    4: { pseudo: 'Kingsley', points: 9999 },
  };
  t = Date.parse('2026-12-25T10:00:00Z');
});

/* ---------- Lecture du forum ---------- */
test('lecture du profil Forumactif', () => {
  const html = page({ pseudo: 'Hermione Granger', points: '1 234', annee: '- 3ème année -' });
  const c = champsProfil(html);
  assert.equal(nombre(c['gallions']), 1234);
  assert.equal(annee(c['annee scolaire']), 3);
  assert.equal(annee('Diplômée'), null);
  assert.equal(pseudo(html), 'Hermione Granger');
});

/* ---------- Comptes ---------- */
test('liaison par code : crée la fiche, reprend l’année du profil, connexion par pseudo', async () => {
  await lier(2);
  const c = await appel('POST', '/connexion', { pseudo: 'hermione granger', mot_de_passe: 'motdepasse-1' });
  assert.equal(c.statut, 200); assert.equal(c.temporaire, false);
  const f = await appel('GET', '/fiche?uid=2', null, c.jeton);
  assert.equal(f.annee, 3); assert.equal(f.acces, 'proprietaire');
  assert.deepEqual(f.bourse, { points: 500, depense: 0, solde: 500 });
});

test('liaison : le code doit être dans un champ du profil (pas la signature) et expire', async () => {
  const { code } = await appel('POST', '/liaison/code', { uid: 2 });
  profils[2].signature = code;
  assert.equal((await appel('POST', '/liaison/valider', { uid: 2, mot_de_passe: 'motdepasse-1' })).statut, 409);
  t += 31 * 60 * 1000;
  profils[2].discord = code;
  assert.equal((await appel('POST', '/liaison/valider', { uid: 2, mot_de_passe: 'motdepasse-1' })).statut, 410);
});

test('mot de passe temporaire donné par le staff, à changer à la première connexion', async () => {
  const adm = await lier(1);
  const r = await appel('POST', '/admin/fiches', { uid: 3, pseudo: 'Neville', prenom: 'Neville', nom: 'Londubat', annee: 1, gallions_depart: 50 }, adm);
  assert.equal(r.statut, 201); assert.ok(r.mot_de_passe_temporaire);
  const c = await appel('POST', '/connexion', { pseudo: 'Neville', mot_de_passe: r.mot_de_passe_temporaire });
  assert.equal(c.temporaire, true);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-alohomora' }, c.jeton)).statut, 403);
  assert.equal((await appel('POST', '/mot-de-passe', { actuel: r.mot_de_passe_temporaire, nouveau: 'court' }, c.jeton)).statut, 422);
  assert.equal((await appel('POST', '/mot-de-passe', { actuel: r.mot_de_passe_temporaire, nouveau: 'nouveau-mdp-1' }, c.jeton)).statut, 200);
  const a = await appel('POST', '/achat', { type: 'sort', id: 'sort-alohomora' }, c.jeton);
  assert.equal(a.statut, 200); assert.equal(a.solde, 90); // 100 points + 50 dotation − 60
});

test('membre renommé sur le forum : entre avec son nouveau nom, mot de passe et fiche gardés', async () => {
  await lier(2);
  profils[2].pseudo = 'Isolde Selwyn';
  const entrer = (pseudo, mot_de_passe = 'motdepasse-1') => appel('POST', '/connexion', { pseudo, mot_de_passe });
  assert.equal((await entrer('Isolde Selwyn', 'mauvais-mot')).statut, 401);
  const c = await entrer('isolde selwyn');
  assert.equal(c.statut, 200);
  assert.equal((await appel('GET', '/moi', null, c.jeton)).pseudo, 'Isolde Selwyn');
  assert.equal((await appel('GET', '/fiche?uid=2', null, c.jeton)).acces, 'proprietaire');
  assert.equal((await entrer('Hermione Granger')).statut, 401);
});

test('ancien nom repris par un nouveau membre : chacun retrouve sa propre fiche', async () => {
  await lier(2);
  profils[2].pseudo = 'Isolde Selwyn';
  profils[12] = { pseudo: 'Hermione Granger', points: 5 };
  await lier(12, 'motdepasse-2');
  const uid = async (pseudo, mot_de_passe) => { const c = await appel('POST', '/connexion', { pseudo, mot_de_passe }); return c.statut === 200 ? (await appel('GET', '/moi', null, c.jeton)).uid : c.statut; };
  assert.equal(await uid('Hermione Granger', 'motdepasse-2'), 12);
  assert.equal(await uid('Isolde Selwyn', 'motdepasse-1'), 2);
  assert.equal(await uid('Hermione Granger', 'motdepasse-1'), 401);
});

test('nom échangé entre deux membres, ou forum injoignable', async () => {
  await lier(2); const j3 = await lier(3, 'motdepasse-3');
  profils[2].pseudo = 'Neville'; profils[3].pseudo = 'Hermione Granger';
  await appel('GET', '/fiche?uid=3', null, j3); // la visite suffit à remettre les deux noms à jour
  assert.equal((await appel('POST', '/connexion', { pseudo: 'Neville', mot_de_passe: 'motdepasse-1' })).statut, 200);
  assert.equal((await appel('POST', '/connexion', { pseudo: 'Hermione Granger', mot_de_passe: 'motdepasse-3' })).statut, 200);
  forumEnPanne = true;
  assert.equal((await appel('POST', '/connexion', { pseudo: 'Inconnu', mot_de_passe: 'motdepasse-1' })).statut, 401);
  assert.equal((await appel('POST', '/connexion', { pseudo: 'Neville', mot_de_passe: 'motdepasse-1' })).statut, 200);
});

test('connexion : 10 échecs par jour au plus', async () => {
  await lier(2);
  for (let i = 0; i < 10; i++) assert.equal((await appel('POST', '/connexion', { uid: 2, mot_de_passe: 'faux' })).statut, 401);
  assert.equal((await appel('POST', '/connexion', { uid: 2, mot_de_passe: 'faux' })).statut, 429);
});

test('origine étrangère refusée, route staff interdite aux joueurs', async () => {
  assert.equal((await appel('POST', '/connexion', {}, null, 'https://pirate.example')).statut, 403);
  const j = await lier(2);
  assert.equal((await appel('GET', '/admin/fiches', null, j)).statut, 403);
});

/* ---------- Achats ---------- */
test('achat de sort : débit immédiat, refus si pas assez, points du profil intacts', async () => {
  const j = await lier(2);
  let r = await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j); // 2e année, 100
  assert.equal(r.statut, 200); assert.equal(r.solde, 400);
  await appel('POST', '/achat', { type: 'sort', id: 'sort-glisseo' }, j); // 140
  r = await appel('POST', '/achat', { type: 'sort', id: 'sort-waddiwasi' }, j); // 140
  assert.equal(r.solde, 120);
  r = await appel('POST', '/achat', { type: 'sort', id: 'sort-ascendio' }, j);
  assert.equal(r.statut, 402); assert.equal(r.solde, 120);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.deepEqual(f.bourse, { points: 500, depense: 380, solde: 120 });
  assert.equal(f.grimoire.find((s) => s.id === 'sort-accio').etat, 'maitrise');
});

test('sort : une seule fois, verrou d’année, sorts d’événement et interdits non achetables', async () => {
  const j = await lier(3); // 1re année
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j)).statut, 403);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-alohomora' }, j)).statut, 200);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-alohomora' }, j)).statut, 409);
  const j4 = await lier(4);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-trace' }, j4)).statut, 403);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-avada-kedavra' }, j4)).statut, 403);
});

test('personnage sans année (faction) : ANNEE_SANS_CURSUS', async () => {
  const j = await lier(4);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-piertotum-locomotor' }, j)).statut, 200);
});

test('objets : quantités qui s’ajoutent', async () => {
  const j = await lier(2);
  assert.equal((await appel('POST', '/achat', { type: 'objet', id: 'plume-a-papote', qte: 2 }, j)).solde, 420);
  await appel('POST', '/achat', { type: 'objet', id: 'plume-a-papote' }, j);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.equal(f.inventaire[0].qte, 3);
});

test('achats simultanés : jamais au-delà de la bourse', async () => {
  profils[2].points = 150;
  const j = await lier(2);
  const rs = await Promise.all(Array.from({ length: 6 }, () => appel('POST', '/achat', { type: 'objet', id: 'plume-a-papote' }, j)));
  assert.equal(rs.filter((r) => r.statut === 200).length, 3);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.equal(f.bourse.solde, 30); assert.equal(f.inventaire[0].qte, 3);
});

test('le navigateur ne peut imposer ni prix ni membre', async () => {
  const j = await lier(3);
  const r = await appel('POST', '/achat', { type: 'sort', id: 'sort-alohomora', prix: 0, uid: 2 }, j);
  assert.equal(r.prix, 60);
  assert.equal((await appel('GET', '/bourse?uid=3')).solde, 40);
  assert.equal((await appel('GET', '/bourse?uid=2')).depense, 0);
});

test('forum injoignable : achat refusé (503), rien débité', async () => {
  const j = await lier(2);
  forumEnPanne = true;
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j)).statut, 503);
  forumEnPanne = false;
  assert.equal((await appel('GET', '/bourse?uid=2')).depense, 0);
});

/* ---------- Consultation ---------- */
test('accès : allié voit les sorts maîtrisés sans bourse, inconnu refusé', async () => {
  const adm = await lier(1);
  const j2 = await lier(2), j3 = await lier(3);
  await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j2);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j3)).statut, 403);
  assert.equal((await appel('PUT', '/admin/fiches/3', { allies: [2] }, adm)).statut, 200);
  const f = await appel('GET', '/fiche?uid=2', null, j3);
  assert.equal(f.acces, 'allie'); assert.equal(f.bourse, undefined);
  assert.deepEqual(f.grimoire.map((s) => s.id), ['sort-accio']);
});

/* ---------- Modération ---------- */
test('staff : modifier la fiche (diff dans l’historique), refus d’un directeur en année 5', async () => {
  const adm = await lier(1); await lier(2);
  assert.equal((await appel('PUT', '/admin/fiches/2', { fonction: 'directeur', annee: 5 }, adm)).statut, 422);
  const r = await appel('PUT', '/admin/fiches/2', { prenom: 'Hermione', karma: 'bon', groupe: 'Gryffondor' }, adm);
  assert.deepEqual(r.changements.karma, [null, 'bon']);
  const h = await appel('GET', '/admin/fiches/2/historique', null, adm);
  assert.equal(h.historique[0].action, 'fiche.modification');
  assert.equal(h.historique[0].pseudo, 'Gellert Grindelwald');
});

test('staff : accorder, forcer, retirer un sort ; événement qui débloque', async () => {
  const adm = await lier(1); await lier(3);
  assert.equal((await appel('POST', '/admin/fiches/3/sorts', { sort: 'sort-accio' }, adm)).statut, 409);
  assert.equal((await appel('POST', '/admin/fiches/3/sorts', { sort: 'sort-accio', forcer: true }, adm)).statut, 201);
  assert.equal((await appel('DELETE', '/admin/fiches/3/sorts/sort-accio', null, adm)).statut, 200);
  await appel('POST', '/admin/fiches/3/evenements', { nom: 'Trace' }, adm);
  assert.equal((await appel('POST', '/admin/fiches/3/sorts', { sort: 'sort-trace' }, adm)).statut, 201);
  const h = await appel('GET', '/admin/fiches/3/historique', null, adm);
  assert.deepEqual(h.historique.slice(0, 4).map((x) => x.action), ['sort.accorde', 'evenement.ajout', 'sort.retire', 'sort.force']);
});

test('staff : objets offerts et retirés, correction de bourse sans solde négatif', async () => {
  const adm = await lier(1); await lier(3);
  await appel('POST', '/admin/fiches/3/objets', { objet: 'boursouflet', qte: 2 }, adm);
  await appel('DELETE', '/admin/fiches/3/objets/boursouflet?qte=1', null, adm);
  let f = await appel('GET', '/admin/fiches/3', null, adm);
  assert.equal(f.inventaire[0].qte, 1);
  assert.equal((await appel('POST', '/admin/fiches/3/registre', { type: 'depense', montant: 500, motif: 'Amende' }, adm)).statut, 422);
  const r = await appel('POST', '/admin/fiches/3/registre', { type: 'gain', montant: 25, motif: 'Récompense de quête' }, adm);
  assert.equal(r.solde, 125);
});

test('staff : archiver, supprimer (récupérable), récupérer', async () => {
  const adm = await lier(1); const j = await lier(2);
  await appel('POST', '/admin/fiches/2/archiver', null, adm);
  assert.equal((await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j)).statut, 409);
  await appel('POST', '/admin/fiches/2/restaurer', null, adm);
  assert.equal((await appel('DELETE', '/admin/fiches/2', null, adm)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=2', null, adm)).statut, 404);
  const l = await appel('GET', '/admin/fiches?filtre=supprimees', null, adm);
  assert.deepEqual(l.fiches.map((x) => x.uid), [2]);
  assert.equal((await appel('GET', '/admin/fiches/2', null, adm)).supprimee_le !== null, true);
  await appel('POST', '/admin/fiches/2/recuperer', null, adm);
  assert.equal((await appel('GET', '/admin/fiches?filtre=actives', null, adm)).fiches.length, 2);
  const h = await appel('GET', '/admin/fiches/2/historique', null, adm);
  assert.deepEqual(h.historique.slice(0, 4).map((x) => x.action), ['fiche.recuperation', 'fiche.suppression', 'fiche.restauration', 'fiche.archivage']);
});

test('staff : nouveau mot de passe temporaire coupe les sessions', async () => {
  const adm = await lier(1); const j = await lier(2);
  const r = await appel('POST', '/admin/fiches/2/mot-de-passe', null, adm);
  assert.ok(r.mot_de_passe_temporaire);
  assert.equal((await appel('GET', '/moi', null, j)).statut, 401);
});

test('staff : mot de passe choisi, refusé s\'il est trop court, membre inconnu refusé, fiche vide créée', async () => {
  const adm = await lier(1);
  assert.equal((await appel('POST', '/admin/fiches/3/mot-de-passe', { mot_de_passe: 'court' }, adm)).statut, 422);
  assert.equal((await appel('POST', '/admin/fiches/99/mot-de-passe', null, adm)).statut, 404);
  const r = await appel('POST', '/admin/fiches/3/mot-de-passe', { mot_de_passe: 'choisi-par-le-staff' }, adm);
  assert.equal(r.statut, 200); assert.equal(r.mot_de_passe_temporaire, 'choisi-par-le-staff'); assert.equal(r.fiche_creee, true);
  const c = await appel('POST', '/connexion', { pseudo: 'Neville', mot_de_passe: 'choisi-par-le-staff' });
  assert.equal(c.statut, 200); assert.equal(c.temporaire, true);
  const r2 = await appel('POST', '/admin/fiches/3/mot-de-passe', null, adm);
  assert.equal(r2.fiche_creee, false); assert.ok(r2.mot_de_passe_temporaire.length >= 10);
});

test('staff : lien de la présentation enregistré (lien ou numéro), refusé si invalide', async () => {
  const adm = await lier(1);
  assert.equal((await appel('PUT', '/admin/fiches/1', { presentation: '/t83-moxxie-greengrave-cara' }, adm)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=1', null, adm)).presentation, 83);
  assert.equal((await appel('PUT', '/admin/fiches/1', { presentation: 'https://exemple.test/t57-gene' }, adm)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=1', null, adm)).presentation, 57);
  assert.equal((await appel('PUT', '/admin/fiches/1', { presentation: 'n importe quoi' }, adm)).statut, 422);
  assert.equal((await appel('PUT', '/admin/fiches/1', { presentation: '' }, adm)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=1', null, adm)).presentation, null);
});

test('historique : le propriétaire voit ses achats (sans l\'auteur), pas les autres', async () => {
  const j = await lier(2);
  await appel('POST', '/achat', { type: 'sort', id: 'sort-accio' }, j);
  const m = await appel('GET', '/fiche?uid=2', null, j);
  assert.equal(m.statut, 200);
  assert.equal(m.registre.length >= 1, true);
  assert.equal(m.registre[0].type, 'achat'); assert.equal(m.registre[0].montant, -100);
  assert.equal('par' in m.registre[0], false);
  const adm = await lier(1);
  assert.equal(Array.isArray((await appel('GET', '/fiche?uid=2', null, adm)).registre), true);
});

test('baguette : choix du membre une seule fois, valeurs obligatoires, le staff peut modifier et rouvrir', async () => {
  const j = await lier(2);
  const ok = { bois: 'Vigne', coeur: 'Plume de phénix', style: 'Flèche', variante: 'Brun', souplesse: 'Solide', longueur: 10.8 };
  assert.equal((await appel('POST', '/moi/baguette', { ...ok, bois: '' }, j)).statut, 422);
  assert.equal((await appel('POST', '/moi/baguette', { ...ok, longueur: 99 }, j)).statut, 422);
  assert.equal((await appel('POST', '/moi/baguette', ok)).statut, 401);
  const r = await appel('POST', '/moi/baguette', ok, j);
  assert.equal(r.statut, 200); assert.equal(r.baguette.choisie, true);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.deepEqual(f.baguette, { bois: 'Vigne', coeur: 'Plume de phénix', longueur: 10.8, style: 'Flèche', variante: 'Brun', souplesse: 'Solide', choisie: true });
  assert.equal((await appel('POST', '/moi/baguette', { ...ok, bois: 'Houx' }, j)).statut, 409);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j)).baguette.bois, 'Vigne');
  const adm = await lier(1);
  assert.equal((await appel('PUT', '/admin/fiches/2', { baguette_bois: 'Houx' }, adm)).statut, 200);
  assert.equal((await appel('PUT', '/admin/fiches/2', { baguette_choisie: 0 }, adm)).statut, 200);
  assert.equal((await appel('POST', '/moi/baguette', { ...ok, bois: 'Sureau' }, j)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j)).baguette.bois, 'Sureau');
});

test('patronus : tirage unique, réservé à qui maîtrise Spero Patronum, le staff peut rouvrir', async () => {
  profils[2].points = 1000;
  const j = await lier(2);
  const adm = await lier(1);
  assert.equal((await appel('PUT', '/admin/fiches/2', { annee: 7 }, adm)).statut, 200);
  assert.equal((await appel('POST', '/moi/patronus', null, j)).statut, 403); // sort pas encore acheté
  assert.equal((await appel('POST', '/moi/patronus', null)).statut, 401);
  const a = await appel('POST', '/achat', { type: 'sort', id: 'sort-spero-patronum-patronus' }, j);
  assert.equal(a.statut, 200, a.erreur);
  const r = await appel('POST', '/moi/patronus', null, j);
  assert.equal(r.statut, 200); assert.ok(r.patronus && ['commun', 'inhabituel', 'très rare'].includes(r.rarete));
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.equal(f.patronus, r.patronus); assert.equal(f.patronus_info.choisi, true); assert.equal(f.patronus_info.rarete, r.rarete);
  assert.equal((await appel('POST', '/moi/patronus', null, j)).statut, 409);
  assert.equal((await appel('PUT', '/admin/fiches/2', { patronus_choisi: 0 }, adm)).statut, 200);
  assert.equal((await appel('POST', '/moi/patronus', null, j)).statut, 200);
});

/* ---------- Nouvelle fiche (V53) ---------- */
test('V53 : portrait, cadrage et motif enregistrés ; cadrage invalide refusé', async () => {
  const s = await lier(1); await lier(2);
  const u = 'https://img.exemple/a.jpg';
  const r = await appel('PUT', '/admin/fiches/2', { avatar_url: u, avatar_cadre: '40,18,1.25', motif: 'Avatar choisi' }, s);
  assert.equal(r.statut, 200, r.erreur);
  const f = await appel('GET', '/fiche?uid=2', null, s);
  assert.equal(f.avatar_url, u); assert.equal(f.avatar_cadre, '40,18,1.25');
  for (const c of ['1,2', '0,0,9', 'a,b,c', '-1,0,1']) assert.equal((await appel('PUT', '/admin/fiches/2', { avatar_cadre: c }, s)).statut, 422);
  assert.equal((await appel('PUT', '/admin/fiches/2', { avatar_url: 'javascript:alert(1)' }, s)).statut, 422);
  const h = await appel('GET', '/admin/fiches/2/historique', null, s);
  assert.equal(h.historique[0].details.motif, 'Avatar choisi');
});

test('V53 : objet sans prix fixé, refusé au joueur, donné ou acheté par le staff', async () => {
  profils[1].points = 500;
  const s = await lier(1), j = await lier(2);
  assert.equal((await appel('POST', '/achat', { type: 'objet', id: 'amortentia' }, j)).statut, 403);
  assert.equal((await appel('POST', '/achat', { type: 'objet', id: 'amortentia' }, s)).statut, 200);
  assert.equal((await appel('POST', '/admin/fiches/2/objets', { objet: 'balai-nimbus', qte: 2, motif: 'Tournoi' }, s)).statut, 201);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j)).inventaire[0].nom, 'Nimbus 2026');
});

test('V53 : tirage du Patronus dans la nouvelle liste, l’ancienne fiche garde la sienne', async () => {
  const nouveaux = new Set(['commun', 'inhabituel', 'très rare', 'exceptionnel'].map((x, i) => tirerPatronus(() => [0, .8, .96, .995][i], true).rarete));
  assert.equal(nouveaux.size, 4);
  for (let i = 0; i < 200; i++) assert.notEqual(tirerPatronus().rarete, 'exceptionnel');
  const s = await lier(1), j = await lier(2);
  await appel('POST', '/admin/fiches/2/sorts', { sort: 'sort-spero-patronum-patronus', forcer: true }, s);
  const p = await appel('POST', '/moi/patronus', { v53: true }, j);
  assert.equal(p.statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j)).patronus_info.rarete, p.rarete);
  assert.equal((await appel('POST', '/moi/patronus', { v53: true }, j)).statut, 409);
  assert.equal((await appel('PUT', '/admin/fiches/2', { patronus_choisi: 0, patronus: null, motif: 'Nouveau tirage' }, s)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=2', null, j)).patronus, null);
});

test('V53 : création vérifiée, le numéro doit exister et le pseudo vient du forum', async () => {
  const s = await lier(1);
  const base = { prenom: 'Kingsley', nom: 'Shacklebolt', groupe: 'Ministère', fonction: 'aucun', annee: 0, verifier: true };
  assert.equal((await appel('POST', '/admin/fiches', { ...base, uid: 99 }, s)).statut, 404);
  const r = await appel('POST', '/admin/fiches', { ...base, uid: 4 }, s);
  assert.equal(r.statut, 201, r.erreur); assert.equal(r.pseudo, 'Kingsley');
  assert.equal((await appel('POST', '/connexion', { pseudo: 'kingsley', mot_de_passe: r.mot_de_passe_temporaire })).temporaire, true);
});

test('V53 : écriture acceptée depuis le serveur lui-même, toujours refusée ailleurs', async () => {
  assert.equal((await appel('POST', '/liaison/code', { uid: 2 }, null, 'https://fiche.test')).statut, 200);
  assert.equal((await appel('POST', '/liaison/code', { uid: 2 }, null, 'https://ailleurs.test')).statut, 403);
});

test('V53 : le staff attribue une baguette et un Patronus précis, sans rituel', async () => {
  const s = await lier(1), j = await lier(2);
  const b = { bois: 'Ébène', coeur: 'Crin de licorne', style: 'Souveraine', variante: 'Naturelle', souplesse: 'Solide', longueur: 11.8, motif: 'Héritage familial' };
  assert.equal((await appel('POST', '/admin/fiches/2/baguette', b, j)).statut, 403);
  assert.equal((await appel('POST', '/admin/fiches/2/baguette', { ...b, bois: '' }, s)).statut, 422);
  assert.equal((await appel('POST', '/admin/fiches/2/baguette', b, s)).statut, 200);
  assert.equal((await appel('POST', '/admin/fiches/2/baguette', { ...b, bois: 'Houx' }, s)).statut, 200);
  assert.equal((await appel('POST', '/moi/baguette', b, j)).statut, 409);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Phénix' }, j)).statut, 403);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Licorne en plastique' }, s)).statut, 422);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Aigle', motif: 'Intrigue' }, s)).statut, 200);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.equal(f.baguette.bois, 'Houx'); assert.equal(f.patronus, 'Aigle'); assert.ok(f.patronus_info.choisi && f.patronus_info.le && f.baguette_le);
  assert.ok(f.jalons.length === 3 && f.jalons.every((x) => !x.details.motif && !x.details.attribue));
  const h = await appel('GET', '/admin/fiches/2/historique', null, s);
  assert.equal(h.historique[0].details.motif, 'Intrigue'); assert.equal(h.historique[0].action, 'fiche.patronus');
});

test('V53 : changement discret, absent de la Pensine mais gardé au journal ; réversible', async () => {
  profils[2].points = 100;
  const s = await lier(1), j = await lier(2), vue = async () => (await appel('GET', '/fiche?uid=2', null, j));
  const b = { bois: 'Ébène', coeur: 'Crin de licorne', style: 'Souveraine', variante: 'Naturelle', souplesse: 'Solide', longueur: 11.8, motif: 'Correction' };
  await appel('POST', '/admin/fiches/2/baguette', { ...b, discret: true }, s);
  let f = await vue(); assert.equal(f.jalons.length, 0); assert.equal(f.baguette.bois, 'Ébène'); assert.equal(f.baguette_le, null);
  await appel('POST', '/admin/fiches/2/baguette', { ...b, bois: 'If' }, s);
  await appel('POST', '/admin/fiches/2/baguette', { ...b, bois: 'Houx', discret: true }, s);
  f = await vue(); assert.equal(f.jalons.length, 1); assert.equal(f.jalons[0].details.bois, 'Houx');
  await appel('POST', '/admin/fiches/2/registre', { type: 'gain', montant: 50, motif: 'Erreur réparée', discret: true }, s);
  assert.equal((await vue()).registre[0].discret, 1);
  const h = (await appel('GET', '/admin/fiches/2/historique', null, s)).historique;
  assert.equal(h[0].details.discret, true);
  assert.equal((await appel('POST', '/admin/fiches/2/pensine', { journal: h[0].id, visible: true }, s)).statut, 200);
  assert.equal((await vue()).registre[0].discret, 0);
  assert.equal((await appel('POST', '/admin/fiches/2/pensine', { journal: h[1].id, visible: true }, s)).statut, 200);
  assert.equal((await vue()).jalons.length, 2);
  assert.equal((await appel('POST', '/admin/fiches/2/pensine', { journal: h[1].id, visible: false }, j)).statut, 403);
  await appel('PUT', '/admin/fiches/2', { baguette_choisie: 0, discret: true, motif: 'Reprise' }, s);
  assert.equal((await vue()).jalons.length, 1);
});

test('V53 : Patronus préparé en secret, invisible du joueur, révélé par son rituel', async () => {
  const s = await lier(1), j = await lier(2);
  await appel('POST', '/admin/fiches/2/sorts', { sort: 'sort-spero-patronum-patronus', forcer: true }, s);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Aigle', secret: true }, j)).statut, 403);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Phénix', secret: true, motif: 'Canon' }, s)).statut, 200);
  const f = await appel('GET', '/fiche?uid=2', null, j);
  assert.ok(!JSON.stringify(f).includes('Phénix')); assert.equal(f.patronus_info.choisi, false); assert.equal(f.jalons.length, 0);
  assert.equal((await appel('GET', '/fiche?uid=2', null, s)).patronus_prevu, 'Phénix');
  const r = await appel('POST', '/moi/patronus', { v53: true }, j);
  assert.equal(r.patronus, 'Phénix'); assert.equal((await appel('GET', '/fiche?uid=2', null, s)).patronus_prevu, null);
  await appel('POST', '/admin/fiches/2/patronus', { patronus: 'Aigle', secret: true, discret: true }, s);
  const g = await appel('GET', '/fiche?uid=2', null, j); assert.equal(g.patronus, null); assert.equal(g.jalons.length, 0);
  assert.equal((await appel('POST', '/admin/fiches/2/patronus', { patronus: null, secret: true }, s)).statut, 200);
  assert.equal((await appel('GET', '/fiche?uid=2', null, s)).patronus_prevu, null);
});

test('Fonction écrite librement par le staff', async () => {
  const s = await lier(1), j = await lier(2);
  const lire = () => appel('GET', '/fiche?uid=2', null, j);
  assert.equal((await appel('PUT', '/admin/fiches/2', { fonction: 'aucun', annee: 0, poste: 'Auror' }, s)).statut, 200);
  assert.equal((await lire()).poste, 'Auror');
  assert.equal((await appel('GET', '/admin/fiches', null, s)).fiches.find((x) => x.uid === 2).poste, 'Auror');
  assert.equal((await appel('PUT', '/admin/fiches/2', { poste: 'x'.repeat(61) }, s)).statut, 422);
  assert.equal((await appel('PUT', '/admin/fiches/2', { fonction: 'directeur' }, s)).statut, 200);
  assert.equal((await lire()).poste, null);
});

test('Le joueur modifie son histoire et son portrait, jamais le reste', async () => {
  const s = await lier(1), j = await lier(2);
  const lire = () => appel('GET', '/fiche?uid=2', null, j), avant = await lire();
  assert.equal((await appel('PUT', '/moi/fiche', { resume: 'Une enfance à Pré-au-Lard.' })).statut, 401);
  assert.equal((await appel('PUT', '/moi/fiche', { resume: 'Une enfance à Pré-au-Lard.', alias: 'La Chouette', presentation: '/t84-x', avatar_url: 'https://exemple.com/a.jpg', avatar_cadre: '50,18,1.2' }, j)).statut, 200);
  let f = await lire();
  assert.deepEqual([f.resume, f.alias, f.presentation, f.avatar_cadre], ['Une enfance à Pré-au-Lard.', 'La Chouette', 84, '50,18,1.2']);
  for (const x of [{ annee: 7 }, { groupe: 'Serpentard' }, { karma: 'bon' }, { patronus: 'Phénix' }, { poste: 'Ministre' }, { baguette_choisie: 0 }, { nom: 'X' }, { alias: 'Ok', fonction: 'directeur' }])
    assert.equal((await appel('PUT', '/moi/fiche', x, j)).statut, 403, Object.keys(x).join());
  assert.equal((await appel('PUT', '/moi/fiche', { avatar_url: 'javascript:alert(1)' }, j)).statut, 422);
  assert.equal((await appel('PUT', '/moi/fiche', { resume: null }, j)).statut, 200);
  f = await lire();
  assert.deepEqual([f.resume, f.alias, f.annee, f.groupe], [null, 'La Chouette', avant.annee, avant.groupe]);
  const h = (await appel('GET', '/admin/fiches/2/historique', null, s)).historique.filter((x) => x.action === 'fiche.joueur');
  assert.equal(h.length, 2);
});
