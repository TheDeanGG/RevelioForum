import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
import { _reinitialiser } from '../src/db.js';
import { champsProfil, annee, nombre } from '../src/forum.js';
import { d1 } from './d1-local.js';

const ORIGIN = 'https://reveliorpg.forumactif.com';
let env, profils, t;

// Profil Forumactif simulé (mise en page dt/dd comme sur /uN).
function page(p) {
  return `<html><body><div id="profile-advanced-details">
    <dl><dt><span>Gallions :</span></dt><dd><div class="field_uneditable">${p.points}</div></dd></dl>
    <dl><dt><span>Année scolaire :</span></dt><dd><div class="field_uneditable">${p.annee || '-'}</div></dd></dl>
    <dl><dt><span>Discord :</span></dt><dd><div class="field_uneditable">${p.discord || ''}</div></dd></dl>
  </div><div class="signature">${p.signature || ''}</div></body></html>`;
}
const fauxForum = async (url) => {
  const uid = +url.match(/\/u(\d+)$/)[1];
  if (!profils[uid]) return new Response('introuvable', { status: 404 });
  return new Response(page(profils[uid]), { status: 200 });
};

function appel(methode, chemin, corps, jeton) {
  const h = { 'Origin': ORIGIN, 'Content-Type': 'application/json' };
  if (jeton) h.Authorization = `Bearer ${jeton}`;
  const req = new Request(`https://fiche.test${chemin}`, { method: methode, headers: h, body: corps ? JSON.stringify(corps) : undefined });
  return worker.fetch(req, env, {}, { fetch: fauxForum, maintenant: () => t }).then(async (r) => ({ statut: r.status, ...(await r.json()) }));
}

async function lier(uid, mdp = 'motdepasse1') {
  const { code } = await appel('POST', '/liaison/code', { uid });
  profils[uid].discord = `pseudo ${code}`;
  const r = await appel('POST', '/liaison/valider', { uid, mot_de_passe: mdp });
  assert.equal(r.statut, 200, r.erreur);
  return r.jeton;
}

beforeEach(() => {
  _reinitialiser();
  env = { DB: d1(), ALLOWED_ORIGIN: ORIGIN, FORUM_URL: ORIGIN, LIBELLE_POINTS: 'Gallions', LIBELLE_ANNEE: 'Année scolaire', LIBELLE_CODE: '', ANNEE_SANS_CURSUS: '7' };
  profils = { 2: { points: 500, annee: '3e année' }, 3: { points: 100, annee: '1re année' }, 4: { points: 9999 } };
  t = Date.parse('2026-12-25T10:00:00Z');
});

test('lecture du profil', () => {
  const c = champsProfil(page({ points: '1 234', annee: '- 3ème année -' }));
  assert.equal(nombre(c['gallions']), 1234);
  assert.equal(annee(c['annee scolaire']), 3);
  assert.equal(annee('Diplômée'), null);
});

test('bourse = points du profil − achats', async () => {
  const r = await appel('GET', '/bourse?uid=2');
  assert.deepEqual([r.points, r.depense, r.bourse, r.annee], [500, 0, 500, 3]);
});

test('achat : débit immédiat, puis refus si pas assez', async () => {
  const j = await lier(2);
  let r = await appel('POST', '/achat', { article: 'sort-accio' }, j); // 2e année, 100 G
  assert.equal(r.statut, 200); assert.equal(r.bourse, 400);
  r = await appel('POST', '/achat', { article: 'sort-glisseo' }, j); // 3e, 140
  r = await appel('POST', '/achat', { article: 'sort-waddiwasi' }, j); // 3e, 140
  assert.equal(r.bourse, 120);
  r = await appel('POST', '/achat', { article: 'sort-ascendio' }, j); // 140 > 120
  assert.equal(r.statut, 402); assert.equal(r.bourse, 120);
  const b = await appel('GET', '/bourse?uid=2');
  assert.equal(b.depense, 380);
  assert.equal(b.points, 500, 'les points du profil (et donc l’année) ne baissent pas');
});

test('un sort ne s’achète qu’une fois, un objet plusieurs fois', async () => {
  const j = await lier(2);
  assert.equal((await appel('POST', '/achat', { article: 'sort-accio' }, j)).statut, 200);
  assert.equal((await appel('POST', '/achat', { article: 'sort-accio' }, j)).statut, 409);
  assert.equal((await appel('POST', '/achat', { article: 'objet-plume-a-papote' }, j)).statut, 200);
  assert.equal((await appel('POST', '/achat', { article: 'objet-plume-a-papote' }, j)).statut, 200);
});

test('sort verrouillé par l’année', async () => {
  const j = await lier(3);
  const r = await appel('POST', '/achat', { article: 'sort-accio' }, j);
  assert.equal(r.statut, 403);
});

test('personnage sans année (faction) : ANNEE_SANS_CURSUS', async () => {
  const j = await lier(4);
  assert.equal((await appel('POST', '/achat', { article: 'sort-piertotum-locomotor' }, j)).statut, 200);
});

test('achats simultanés : jamais de dépense au-delà de la bourse', async () => {
  profils[2].points = 150;
  const j = await lier(2);
  const rs = await Promise.all(['objet-plume-a-papote', 'objet-plume-a-papote', 'objet-plume-a-papote', 'objet-plume-a-papote', 'objet-plume-a-papote'].map((a) => appel('POST', '/achat', { article: a }, j)));
  assert.equal(rs.filter((r) => r.statut === 200).length, 3); // 3 × 40 = 120 ≤ 150
  assert.equal((await appel('GET', '/bourse?uid=2')).bourse, 30);
});

test('le navigateur ne peut pas imposer un prix ni un autre membre', async () => {
  const j = await lier(3);
  const r = await appel('POST', '/achat', { article: 'sort-alohomora', prix: 0, uid: 2 }, j);
  assert.equal(r.statut, 200); assert.equal(r.prix, 60);
  assert.equal((await appel('GET', '/bourse?uid=3')).bourse, 40);
  assert.equal((await appel('GET', '/bourse?uid=2')).depense, 0);
});

test('achat sans session ou avec un faux jeton', async () => {
  assert.equal((await appel('POST', '/achat', { article: 'sort-accio' })).statut, 401);
  assert.equal((await appel('POST', '/achat', { article: 'sort-accio' }, 'a'.repeat(64))).statut, 401);
});

test('liaison : le code doit être dans un champ du profil, pas dans la signature', async () => {
  const { code } = await appel('POST', '/liaison/code', { uid: 2 });
  profils[2].signature = code;
  let r = await appel('POST', '/liaison/valider', { uid: 2, mot_de_passe: 'motdepasse1' });
  assert.equal(r.statut, 409);
  profils[2].discord = code;
  r = await appel('POST', '/liaison/valider', { uid: 2, mot_de_passe: 'motdepasse1' });
  assert.equal(r.statut, 200);
});

test('liaison : code expiré après 30 min', async () => {
  await appel('POST', '/liaison/code', { uid: 2 });
  t += 31 * 60 * 1000;
  const r = await appel('POST', '/liaison/valider', { uid: 2, mot_de_passe: 'motdepasse1' });
  assert.equal(r.statut, 410);
});

test('connexion par mot de passe, limite des essais ratés', async () => {
  await lier(2, 'bonmotdepasse');
  assert.equal((await appel('POST', '/connexion', { uid: 2, mot_de_passe: 'bonmotdepasse' })).statut, 200);
  for (let i = 0; i < 10; i++) assert.equal((await appel('POST', '/connexion', { uid: 2, mot_de_passe: 'faux' })).statut, 401);
  assert.equal((await appel('POST', '/connexion', { uid: 2, mot_de_passe: 'faux' })).statut, 429);
});

test('origine étrangère refusée', async () => {
  const req = new Request('https://fiche.test/connexion', { method: 'POST', headers: { Origin: 'https://pirate.example' }, body: '{}' });
  assert.equal((await worker.fetch(req, env, {}, { fetch: fauxForum })).status, 403);
});

test('forum injoignable : achat refusé (503), rien débité', async () => {
  const j = await lier(2);
  const req = new Request('https://fiche.test/achat', { method: 'POST', headers: { Origin: ORIGIN, Authorization: `Bearer ${j}` }, body: JSON.stringify({ article: 'sort-accio' }) });
  const r = await worker.fetch(req, env, {}, { fetch: async () => { throw new Error('ERR_CERT_DATE_INVALID'); }, maintenant: () => t });
  assert.equal(r.status, 503);
  assert.equal((await appel('GET', '/bourse?uid=2')).depense, 0);
});
