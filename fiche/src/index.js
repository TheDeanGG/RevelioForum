// Fiche technique de Revelio : Cloudflare Worker + base D1.
// Portage de l'API « revelio-api » du banc d'essai, avec les gallions lus sur Forumactif.
// Liste des routes : README.md.

import CATALOGUE from './catalogue.json' with { type: 'json' };
import { lireProfil, chercherMembres, contientCode, ForumIndisponible } from './forum.js';
import { preparer, compter, mouvements } from './db.js';
import { aleatoire, empreinte, sha256, egal, codeLiaison, motDePasseTemporaire } from './securite.js';
import { Refus, V, baguetteLongueur, tirerPatronus, patronusV53, PATRONUS_ID, SORTS, OBJETS, OBJETS_V53, champs, CHAMPS_JOUEUR, verifierCursus, trouver, acces, fiche, acheter, creer, etatSort, noter, _noteStmt as noteStmt, _iso as iso } from './fiches.js';

const JOUR = 24 * 3600 * 1000;
const MDP_MIN = 10;

const lireBaguette = (b) => ({
  bois: V.str(b, 'bois', 1, 60), coeur: V.str(b, 'coeur', 1, 60), style: V.str(b, 'style', 1, 40), variante: V.str(b, 'variante', 1, 40),
  souplesse: V.str(b, 'souplesse', 1, 40), longueur: baguetteLongueur(b.longueur),
});

export default {
  async fetch(request, env, ctx, deps = {}) {
    const fetcher = deps.fetch || fetch;
    const maintenant = deps.maintenant || (() => Date.now());
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Vary': 'Origin',
    };
    const json = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    // Écritures : depuis le forum, ou depuis la nouvelle fiche servie par ce même serveur (/nouvelle/).
    if (request.method !== 'GET' && origin !== env.ALLOWED_ORIGIN && origin !== new URL(request.url).origin) return json({ erreur: 'origine refusée' }, 403);

    const url = new URL(request.url);
    const chemin = '/' + url.pathname.replace(/^\/+|\/+$/g, '');
    const q = url.searchParams;
    const M = request.method;

    try {
      await preparer(env.DB);
      const db = env.DB;
      const ctxt = { env, db, fetcher, maintenant, request };
      const lire = (uid) => lireProfil(env, uid, fetcher);
      const points = async (uid) => { const p = await lire(uid); if (!p) throw new Refus('Profil introuvable.', 404); await suivreNom(db, lire, uid, p.pseudo); return p.points; };

      /* ----- Public ----- */
      if (M === 'GET' && chemin === '/catalogue') return json({ ...CATALOGUE, objets_v53: OBJETS_V53 });

      if (M === 'GET' && chemin === '/bourse') {
        const uid = idMembre(q.get('uid'));
        const p = await lire(uid);
        if (!p) throw new Refus('Membre introuvable.', 404);
        const m = await mouvements(db, uid);
        return json({ uid, points: p.points, depense: m.depense, solde: Math.max(0, p.points + m.total) });
      }

      if (M === 'GET' && chemin === '/fiche') {
        const uid = idMembre(q.get('uid'));
        const viewer = await session(ctxt, { optionnelle: true });
        const niveau = await acces(db, viewer, uid, env);
        const f = await trouver(db, uid);
        if (f.archivee && niveau !== 'admin' && niveau !== 'proprietaire') throw new Refus('Fiche introuvable.', 404);
        let pts = null;
        if (niveau === 'proprietaire' || niveau === 'admin') { try { pts = await points(uid); } catch (e) { if (!(e instanceof ForumIndisponible)) throw e; } }
        return json(await fiche(db, env, uid, niveau, pts));
      }

      /* ----- Accès ----- */
      if (M === 'POST' && chemin === '/liaison/code') {
        const id = idMembre((await corps(request)).uid);
        if (!(await compter(db, `code:${id}`, 5))) throw new Refus('Trop de codes demandés aujourd’hui. Réessaie demain.', 429);
        const code = codeLiaison();
        await db.prepare('INSERT INTO codes (uid, code, expire_le) VALUES (?1, ?2, ?3) ON CONFLICT (uid) DO UPDATE SET code = ?2, expire_le = ?3')
          .bind(id, code, maintenant() + 30 * 60 * 1000).run();
        return json({ code, champ: env.LIBELLE_CODE || null, expire_dans_minutes: 30 });
      }

      if (M === 'POST' && chemin === '/liaison/valider') {
        const b = await corps(request);
        const id = idMembre(b.uid);
        const mdp = String(b.mot_de_passe || '');
        if ([...mdp].length < MDP_MIN) throw new Refus(`Le mot de passe doit faire au moins ${MDP_MIN} caractères.`, 422);
        const c = await db.prepare('SELECT code, expire_le FROM codes WHERE uid = ?').bind(id).first();
        if (!c || c.expire_le < maintenant()) throw new Refus('Code expiré : demande un nouveau code.', 410);
        const p = await lire(id);
        if (!contientCode(p, c.code, env.LIBELLE_CODE)) throw new Refus(`Code introuvable sur ton profil. Colle-le dans le champ « ${env.LIBELLE_CODE || 'de ton choix'} », enregistre, puis réessaie.`, 409);
        await libererNom(db, lire, id, p.pseudo);
        await definirMotDePasse(db, id, mdp, { pseudo: p.pseudo, temporaire: 0, maintenant: maintenant() });
        await db.batch([db.prepare('DELETE FROM codes WHERE uid = ?').bind(id), db.prepare('DELETE FROM sessions WHERE uid = ?').bind(id)]);
        // Première liaison : la fiche est créée vide, l'année reprise du profil (le staff la corrige au besoin).
        if (!(await db.prepare('SELECT 1 AS x FROM fiches WHERE uid = ?').bind(id).first())) {
          const an = p.annee || 0;
          await creer(db, id, { annee: an, fonction: an ? 'eleve' : 'aucun' }, id, maintenant());
        }
        await noter(db, id, 'compte.liaison', id);
        return json({ ...(await ouvrirSession(db, id, maintenant())), message: 'Fiche liée. Tu peux retirer le code de ton profil.' });
      }

      if (M === 'POST' && chemin === '/connexion') {
        const b = await corps(request);
        const nom = b.uid == null ? V.str(b, 'pseudo', 1, 60) : null;
        const m = nom === null
          ? await db.prepare('SELECT * FROM membres WHERE uid = ?').bind(idMembre(b.uid)).first()
          : (await db.prepare('SELECT * FROM membres WHERE pseudo = ?').bind(nom).first()) || (await parNomDuForum(ctxt, lire, nom));
        const cle = `echec:${b.uid ?? String(b.pseudo).toLowerCase()}`;
        const ok = m && egal(await empreinte(String(b.mot_de_passe || ''), m.sel), m.empreinte);
        if (!ok) {
          if (!(await compter(db, cle, 10))) throw new Refus('Trop de tentatives aujourd’hui. Réessaie demain ou refais la liaison.', 429);
          throw new Refus('Identifiant ou mot de passe incorrect.', 401);
        }
        return json({ ...(await ouvrirSession(db, m.uid, maintenant())), temporaire: !!m.temporaire, staff: estStaff(env, m.uid) });
      }

      if (M === 'POST' && chemin === '/deconnexion') {
        const j = jeton(request);
        if (j) await db.prepare('DELETE FROM sessions WHERE jeton = ?').bind(await sha256(j)).run();
        return json({ ok: true });
      }

      const moi = await session(ctxt, { optionnelle: false, temporaireOk: chemin === '/mot-de-passe' || chemin === '/moi' });

      if (M === 'GET' && chemin === '/moi') return json(moi);

      if (M === 'POST' && chemin === '/mot-de-passe') {
        const b = await corps(request);
        const m = await db.prepare('SELECT * FROM membres WHERE uid = ?').bind(moi.uid).first();
        if (!egal(await empreinte(String(b.actuel || ''), m.sel), m.empreinte)) throw new Refus('Mot de passe actuel incorrect.', 403);
        const nv = String(b.nouveau || '');
        if ([...nv].length < MDP_MIN) throw new Refus(`Le mot de passe doit faire au moins ${MDP_MIN} caractères.`, 422);
        await definirMotDePasse(db, moi.uid, nv, { temporaire: 0, maintenant: maintenant() });
        await noter(db, moi.uid, 'compte.mot_de_passe', moi.uid);
        return json({ ok: true });
      }

      /* ----- Joueur ----- */
      if (M === 'POST' && chemin === '/achat') {
        const b = await corps(request);
        const pts = await points(moi.uid); // relu sur le forum juste avant le débit, jamais en cache
        return json(await acheter(db, env, { uid: moi.uid, type: b.type || 'sort', id: String(b.id || ''), qte: b.qte == null ? 1 : b.qte, points: pts, maintenant: maintenant(), staff: moi.staff }));
      }

      /* Le joueur raconte son personnage lui-même ; tout le reste de l'identité passe par le staff. */
      if (M === 'PUT' && chemin === '/moi/fiche') {
        const i = await corps(request);
        const interdit = Object.keys(i).find((k) => !CHAMPS_JOUEUR.includes(k));
        if (interdit) throw new Refus(`Champ « ${interdit} » : seul le staff peut le modifier.`, 403);
        const avant = await trouver(db, moi.uid);
        const f = champs(i, true), ch = {};
        for (const [k, v] of Object.entries(f)) if (String(avant[k] ?? '') !== String(v ?? '')) ch[k] = [avant[k] ?? null, v ?? null];
        const cols = Object.keys(ch);
        if (cols.length) {
          await db.prepare(`UPDATE fiches SET ${cols.map((k) => `${k} = ?`).join(', ')}, maj_le = ?, maj_par = ? WHERE uid = ?`).bind(...cols.map((k) => f[k]), iso(maintenant()), moi.uid, moi.uid).run();
          await noter(db, moi.uid, 'fiche.joueur', moi.uid, { changements: ch });
        }
        return json({ ok: true, changements: ch });
      }

      /* Choix de baguette : une seule fois (à la première connexion). Le staff peut ensuite la modifier ou rouvrir le choix. */
      if (M === 'POST' && chemin === '/moi/baguette') {
        const b = await corps(request);
        const c = lireBaguette(b);
        await trouver(db, moi.uid);
        const r = await db.prepare(
          `UPDATE fiches SET baguette_bois = ?, baguette_coeur = ?, baguette_style = ?, baguette_variante = ?, baguette_souplesse = ?, baguette_longueur = ?,
             baguette_choisie = 1, maj_le = ?, maj_par = ? WHERE uid = ? AND baguette_choisie = 0 AND supprimee_le IS NULL`)
          .bind(c.bois, c.coeur, c.style, c.variante, c.souplesse, c.longueur, iso(maintenant()), moi.uid, moi.uid).run();
        if ((r.meta && r.meta.changes) !== 1) throw new Refus('Ta baguette est déjà choisie. Demande au staff de la modifier.', 409);
        await noter(db, moi.uid, 'fiche.baguette', moi.uid, c);
        return json({ ok: true, baguette: { ...c, choisie: true } });
      }

      /* Patronus : tiré au sort une seule fois, une fois le sort Spero Patronum maîtrisé. Le staff peut rouvrir (patronus_choisi: 0). */
      if (M === 'POST' && chemin === '/moi/patronus') {
        const f = await trouver(db, moi.uid);
        const possede = await db.prepare('SELECT 1 AS x FROM fiche_sorts WHERE uid = ? AND sort = ?').bind(moi.uid, PATRONUS_ID).first();
        if (!possede) throw new Refus('Maîtrise d\'abord le sort Spero Patronum.', 403);
        const v53 = (await corps(request).catch(() => ({}))).v53 === true;
        const a = patronusV53(f.patronus_prevu) || tirerPatronus(Math.random, v53); // le staff a pu préparer l'animal en secret
        const r = await db.prepare(
          `UPDATE fiches SET patronus = ?, patronus_choisi = 1, patronus_prevu = NULL, maj_le = ?, maj_par = ? WHERE uid = ? AND patronus_choisi = 0 AND supprimee_le IS NULL`)
          .bind(a.fr, iso(maintenant()), moi.uid, moi.uid).run();
        if ((r.meta && r.meta.changes) !== 1) throw new Refus('Ton Patronus est déjà révélé. Demande au staff de rouvrir le tirage.', 409);
        await noter(db, moi.uid, 'fiche.patronus', moi.uid, { patronus: a.fr, rarete: a.rarete });
        return json({ ok: true, patronus: a.fr, en: a.en || null, rarete: a.rarete });
      }

      /* ----- Staff ----- */
      if (chemin.startsWith('/admin')) {
        if (!moi.staff) throw new Refus('Accès réservé au staff.', 403);
        return json(...(await admin(M, chemin.slice(6), q, request, moi, ctxt, points, lire)));
      }

      return json({ erreur: 'introuvable' }, 404);
    } catch (e) {
      if (e instanceof Refus) return json({ erreur: e.message, ...e.extra }, e.statut);
      if (e instanceof ForumIndisponible) return json({ erreur: e.message, forum: true }, 503);
      if (deps.debug) throw e;
      return json({ erreur: 'erreur interne' }, 500);
    }
  },
};

/* ---------- Modération ---------- */
async function admin(M, chemin, q, request, moi, { env, db, maintenant }, points, lire) {
  let m;
  const a = moi.uid;
  const le = () => iso(maintenant());

  if (M === 'GET' && chemin === '/fiches') {
    const t = (q.get('q') || '').trim().toLowerCase();
    const filtre = q.get('filtre') || 'toutes';
    const where = filtre === 'supprimees' ? 'f.supprimee_le IS NOT NULL'
      : filtre === 'archivees' ? 'f.supprimee_le IS NULL AND f.archivee = 1'
      : filtre === 'actives' ? 'f.supprimee_le IS NULL AND f.archivee = 0' : 'f.supprimee_le IS NULL';
    const r = await db.prepare(
      `SELECT f.uid, f.prenom, f.nom, f.groupe, f.annee, f.fonction, f.poste, f.avatar_url, f.avatar_cadre, f.presentation, f.cree_le, f.archivee, f.supprimee_le, f.supprimee_par, mb.pseudo, mb.uid AS a_mdp, mb.temporaire, (SELECT max(expire_le) FROM sessions s WHERE s.uid = f.uid) AS derniere_session
       FROM fiches f LEFT JOIN membres mb ON mb.uid = f.uid
       WHERE ${where} AND (?1 = '' OR lower(coalesce(f.prenom,'')) LIKE ?2 OR lower(coalesce(f.nom,'')) LIKE ?2 OR lower(coalesce(mb.pseudo,'')) LIKE ?2)
       ORDER BY f.uid DESC LIMIT 200`).bind(t, `%${t}%`).all();
    // Accès de chaque fiche : aucun mot de passe, provisoire (à changer) ou actif ; dernière connexion déduite de la session la plus récente (30 jours de validité).
    return [{ fiches: r.results.map((x) => ({ ...x, a_mdp: undefined, temporaire: undefined, derniere_session: undefined,
      acces: x.a_mdp == null ? 'aucun' : x.temporaire ? 'provisoire' : 'actif',
      derniere_connexion: x.derniere_session ? iso(x.derniere_session - 30 * JOUR) : null })) }];
  }

  if (M === 'POST' && chemin === '/fiches') {
    const i = await corps(request);
    const uid = idMembre(i.uid);
    const f = champs(i, false); verifierCursus(f, null);
    const deja = await db.prepare('SELECT supprimee_le FROM fiches WHERE uid = ?').bind(uid).first();
    if (deja) throw new Refus(deja.supprimee_le ? 'Ce membre a une fiche supprimée : récupère-la, puis modifie-la.' : 'Ce membre a déjà une fiche.', 409);
    const out = { uid };
    if (i.verifier === true) { // la nouvelle fiche refuse un numéro qui ne correspond à aucun membre
      const p = await lire(uid);
      if (!p) throw new Refus('Aucun membre du forum ne porte ce numéro.', 404);
      i.pseudo = i.pseudo || p.pseudo; out.pseudo = p.pseudo;
      if (i.pseudo === p.pseudo) await libererNom(db, lire, uid, p.pseudo);
    }
    await creer(db, uid, f, a, maintenant());
    if (!(await db.prepare('SELECT 1 AS x FROM membres WHERE uid = ?').bind(uid).first())) {
      const tmp = motDePasseTemporaire();
      await definirMotDePasse(db, uid, tmp, { pseudo: V.str(i, 'pseudo', 2, 60, false), temporaire: 1, maintenant: maintenant() });
      out.mot_de_passe_temporaire = tmp;
    }
    if (i.gallions_depart != null) {
      const g = V.int(i, 'gallions_depart', 0, 10000000);
      if (g > 0) await db.prepare("INSERT INTO registre (uid, montant, type, motif, par, le) VALUES (?, ?, 'correction', 'Dotation de départ', ?, ?)").bind(uid, g, a, le()).run();
    }
    await syncAllies(db, uid, i);
    return [out, 201];
  }

  if ((m = chemin.match(/^\/fiches\/(\d+)$/))) {
    const uid = +m[1];
    if (M === 'GET') {
      const f = await trouver(db, uid, { supprimees: true });
      let pts = null; try { pts = await points(uid); } catch (e) { if (!(e instanceof ForumIndisponible) && !(e instanceof Refus)) throw e; }
      return [await fiche(db, env, uid, 'admin', pts, { supprimees: !!f.supprimee_le })];
    }
    if (M === 'PUT') {
      const i = await corps(request);
      const avant = await trouver(db, uid);
      const f = champs(i, true); verifierCursus(f, avant);
      // Une nouvelle fonction choisie dans la liste remplace celle qui avait été écrite librement.
      if ('fonction' in f && f.fonction !== avant.fonction && !('poste' in f)) f.poste = null;
      const ch = {};
      for (const [k, v] of Object.entries(f)) if (String(avant[k] ?? '') !== String(v ?? '')) ch[k] = [avant[k] ?? null, v ?? null];
      const alliesAvant = (await db.prepare('SELECT allie FROM allies WHERE uid = ? ORDER BY allie').bind(uid).all()).results.map((x) => x.allie);
      const cols = Object.keys(f);
      if (cols.length) await db.prepare(`UPDATE fiches SET ${cols.map((k) => `${k} = ?`).join(', ')}, maj_le = ?, maj_par = ? WHERE uid = ?`).bind(...cols.map((k) => f[k]), le(), a, uid).run();
      if (await syncAllies(db, uid, i)) {
        const apres = (await db.prepare('SELECT allie FROM allies WHERE uid = ? ORDER BY allie').bind(uid).all()).results.map((x) => x.allie);
        if (JSON.stringify(apres) !== JSON.stringify(alliesAvant)) ch.allies = [alliesAvant, apres];
      }
      await noter(db, a, 'fiche.modification', uid, { changements: ch, ...motifDe(i.motif), ...discretDe(i.discret) });
      return [{ ok: true, changements: ch }];
    }
    if (M === 'DELETE') {
      await trouver(db, uid);
      await db.batch([
        db.prepare('UPDATE fiches SET supprimee_le = ?, supprimee_par = ? WHERE uid = ?').bind(le(), a, uid),
        db.prepare('DELETE FROM sessions WHERE uid = ?').bind(uid),
        noteStmt(db, a, 'fiche.suppression', uid, null, le()),
      ]);
      return [{ ok: true }];
    }
  }

  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/(archiver|restaurer|recuperer)$/))) {
    const uid = +m[1];
    if (m[2] === 'recuperer') {
      const f = await trouver(db, uid, { supprimees: true });
      if (!f.supprimee_le) throw new Refus('Cette fiche n’est pas supprimée.', 409);
      await db.batch([db.prepare('UPDATE fiches SET supprimee_le = NULL, supprimee_par = NULL WHERE uid = ?').bind(uid), noteStmt(db, a, 'fiche.recuperation', uid, null, le())]);
    } else {
      await trouver(db, uid);
      const v = m[2] === 'archiver' ? 1 : 0;
      await db.batch([db.prepare('UPDATE fiches SET archivee = ?, maj_le = ?, maj_par = ? WHERE uid = ?').bind(v, le(), a, uid), noteStmt(db, a, v ? 'fiche.archivage' : 'fiche.restauration', uid, null, le())]);
    }
    return [{ ok: true }];
  }

  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/registre$/))) {
    const uid = +m[1]; await trouver(db, uid);
    const i = await corps(request);
    const type = V.enumv(i, 'type', ['gain', 'depense', 'correction']);
    let montant = V.int(i, 'montant', -10000000, 10000000);
    if (montant === 0) throw new Refus('Le montant ne peut pas être nul.', 422);
    const motif = V.str(i, 'motif', 2, 200);
    if (type === 'gain') montant = Math.abs(montant);
    if (type === 'depense') montant = -Math.abs(montant);
    const pts = await points(uid);
    const r = await db.prepare(
      `INSERT INTO registre (uid, montant, type, motif, par, le, discret)
       SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?8 WHERE ?7 + (SELECT COALESCE(SUM(montant), 0) FROM registre WHERE uid = ?1) + ?2 >= 0`
    ).bind(uid, montant, type, motif, a, le(), pts, i.discret === true ? 1 : 0).run();
    if (r.meta.changes !== 1) throw new Refus('Solde insuffisant : la bourse ne peut pas devenir négative.', 422);
    await noter(db, a, 'bourse.mouvement', uid, { montant, type, motif, ...discretDe(i.discret) });
    const mv = await mouvements(db, uid);
    return [{ points: pts, depense: mv.depense, solde: Math.max(0, pts + mv.total) }, 201];
  }

  /* Attribuer une baguette ou un Patronus précis : la fiche est scellée aussitôt, sans rituel ni tirage. */
  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/(baguette|patronus)$/))) {
    const uid = +m[1]; await trouver(db, uid);
    const i = await corps(request), motif = { ...motifDe(i.motif), ...discretDe(i.discret) };
    if (m[2] === 'baguette') {
      const c = lireBaguette(i);
      await db.batch([
        db.prepare(`UPDATE fiches SET baguette_bois = ?, baguette_coeur = ?, baguette_style = ?, baguette_variante = ?, baguette_souplesse = ?, baguette_longueur = ?,
          baguette_choisie = 1, maj_le = ?, maj_par = ? WHERE uid = ?`).bind(c.bois, c.coeur, c.style, c.variante, c.souplesse, c.longueur, le(), a, uid),
        noteStmt(db, a, 'fiche.baguette', uid, { ...c, attribue: true, ...motif }, le()),
      ]);
      return [{ ok: true, baguette: { ...c, choisie: true } }];
    }
    // En secret : l'animal attend le rituel du joueur, qui croira au tirage. Sans animal, le hasard reprend ses droits.
    if (i.secret === true) {
      const f = await trouver(db, uid), prevu = i.patronus == null ? null : patronusV53(V.str(i, 'patronus', 1, 60));
      if (i.patronus != null && !prevu) throw new Refus('Ce Patronus n’existe pas.', 422);
      const rouvert = !!(prevu && f.patronus_choisi);
      await db.batch([
        db.prepare(`UPDATE fiches SET patronus_prevu = ?, ${rouvert ? 'patronus = NULL, patronus_choisi = 0, ' : ''}maj_le = ?, maj_par = ? WHERE uid = ?`).bind(prevu && prevu.fr, le(), a, uid),
        noteStmt(db, a, 'fiche.patronus_prevu', uid, { patronus: prevu && prevu.fr, ...(rouvert ? { rouvert } : {}), ...motif }, le()),
      ]);
      return [{ ok: true, prevu: prevu && prevu.fr }];
    }
    const p = patronusV53(V.str(i, 'patronus', 1, 60));
    if (!p) throw new Refus('Ce Patronus n’existe pas.', 422);
    await db.batch([
      db.prepare('UPDATE fiches SET patronus = ?, patronus_choisi = 1, patronus_prevu = NULL, maj_le = ?, maj_par = ? WHERE uid = ?').bind(p.fr, le(), a, uid),
      noteStmt(db, a, 'fiche.patronus', uid, { patronus: p.fr, rarete: p.rarete, attribue: true, ...motif }, le()),
    ]);
    return [{ ok: true, patronus: p.fr, rarete: p.rarete }];
  }

  if ((m = chemin.match(/^\/fiches\/(\d+)\/sorts(?:\/([a-z0-9-]+))?$/))) {
    const uid = +m[1];
    const f = await trouver(db, uid);
    if (M === 'POST' && !m[2]) {
      const i = await corps(request);
      const s = SORTS.get(String(i.sort || ''));
      if (!s) throw new Refus('Sort introuvable.', 404);
      if (await db.prepare('SELECT 1 AS x FROM fiche_sorts WHERE uid = ? AND sort = ?').bind(uid, s.id).first()) throw new Refus('Sort déjà maîtrisé.', 409);
      const evts = (await db.prepare('SELECT nom FROM evenements WHERE uid = ?').bind(uid).all()).results.map((e) => e.nom);
      const e = etatSort(f, s, new Set(), evts, env);
      const forcer = !!i.forcer;
      if (e.etat === 'verrouille' && !forcer) throw new Refus(`Conditions non remplies : ${e.manques.join(', ')}. Utilise « forcer » pour passer outre.`, 409, { manques: e.manques });
      const force = e.etat === 'verrouille' ? 1 : 0;
      await db.batch([
        db.prepare("INSERT INTO fiche_sorts (uid, sort, origine, force, par, le) VALUES (?, ?, 'staff', ?, ?, ?)").bind(uid, s.id, force, a, le()),
        noteStmt(db, a, force ? 'sort.force' : 'sort.accorde', uid, { sort: s.id, nom: s.nom, ...motifDe(i.motif) }, le()),
      ]);
      return [{ ok: true }, 201];
    }
    if (M === 'DELETE' && m[2]) {
      const r = await db.prepare('DELETE FROM fiche_sorts WHERE uid = ? AND sort = ?').bind(uid, m[2]).run();
      if (r.meta.changes !== 1) throw new Refus('Ce sort n’est pas maîtrisé par cette fiche.', 404);
      await noter(db, a, 'sort.retire', uid, { sort: m[2], ...motifDe(q.get('motif')) });
      return [{ ok: true }];
    }
  }

  if ((m = chemin.match(/^\/fiches\/(\d+)\/objets(?:\/([a-z0-9-]+))?$/))) {
    const uid = +m[1]; await trouver(db, uid);
    if (M === 'POST' && !m[2]) {
      const i = await corps(request);
      const o = OBJETS.get(String(i.objet || ''));
      if (!o) throw new Refus('Objet introuvable.', 404);
      const qte = V.int(i, 'qte', 1, 999, false, 1);
      const source = V.str(i, 'source', 1, 60, false) ?? 'Offert';
      await db.batch([
        db.prepare('INSERT INTO inventaire (uid, objet, qte, source) VALUES (?, ?, ?, ?) ON CONFLICT (uid, objet) DO UPDATE SET qte = qte + excluded.qte').bind(uid, o.id, qte, source),
        noteStmt(db, a, 'objet.ajout', uid, { objet: o.id, qte, ...motifDe(i.motif) }, le()),
      ]);
      return [{ ok: true }, 201];
    }
    if (M === 'DELETE' && m[2]) {
      const r = await db.prepare('SELECT qte FROM inventaire WHERE uid = ? AND objet = ?').bind(uid, m[2]).first();
      if (!r) throw new Refus('Objet absent de l’inventaire.', 404);
      const qte = q.has('qte') ? Math.max(1, parseInt(q.get('qte'), 10) || 1) : null;
      await db.batch([
        qte === null || qte >= r.qte
          ? db.prepare('DELETE FROM inventaire WHERE uid = ? AND objet = ?').bind(uid, m[2])
          : db.prepare('UPDATE inventaire SET qte = qte - ? WHERE uid = ? AND objet = ?').bind(qte, uid, m[2]),
        noteStmt(db, a, 'objet.retrait', uid, { objet: m[2], qte, ...motifDe(q.get('motif')) }, le()),
      ]);
      return [{ ok: true }];
    }
  }

  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/evenements$/))) {
    const uid = +m[1]; await trouver(db, uid);
    const nom = V.str(await corps(request), 'nom', 1, 80);
    await db.batch([
      db.prepare('INSERT OR IGNORE INTO evenements (uid, nom) VALUES (?, ?)').bind(uid, nom),
      noteStmt(db, a, 'evenement.ajout', uid, { nom }, le()),
    ]);
    return [{ ok: true }, 201];
  }

  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/mot-de-passe$/))) {
    const uid = +m[1];
    const b = (await request.clone().text()).trim() ? await corps(request) : {};
    const choisi = b.mot_de_passe == null || b.mot_de_passe === '' ? null : String(b.mot_de_passe);
    if (choisi && [...choisi].length < MDP_MIN) throw new Refus(`Le mot de passe doit faire au moins ${MDP_MIN} caractères.`, 422);
    const p = await lire(uid); // le membre doit exister sur le forum
    if (!p) throw new Refus('Membre introuvable sur le forum.', 404);
    const tmp = choisi || motDePasseTemporaire();
    await libererNom(db, lire, uid, p.pseudo);
    await definirMotDePasse(db, uid, tmp, { pseudo: p.pseudo, temporaire: 1, maintenant: maintenant() });
    await db.prepare('DELETE FROM sessions WHERE uid = ?').bind(uid).run();
    // Pas de fiche encore : une fiche vide est créée, l'année reprise du profil (comme à la liaison).
    let fiche_creee = false;
    if (!(await db.prepare('SELECT 1 AS x FROM fiches WHERE uid = ?').bind(uid).first())) {
      const an = p.annee || 0;
      await creer(db, uid, { annee: an, fonction: an ? 'eleve' : 'aucun' }, a, maintenant());
      fiche_creee = true;
    }
    await noter(db, a, 'compte.mot_de_passe_temporaire', uid);
    return [{ mot_de_passe_temporaire: tmp, pseudo: p.pseudo, fiche_creee }];
  }

  /* Retirer une intervention passée de la Pensine, ou l'y remettre. Le journal du staff la garde toujours. */
  if (M === 'POST' && (m = chemin.match(/^\/fiches\/(\d+)\/pensine$/))) {
    const uid = +m[1]; await trouver(db, uid);
    const i = await corps(request);
    const j = await db.prepare('SELECT * FROM journal WHERE id = ? AND cible = ?').bind(V.int(i, 'journal', 1, 1e12), uid).first();
    const d = j && j.details ? JSON.parse(j.details) : null;
    if (!d || !(j.action === 'bourse.mouvement' || (['fiche.baguette', 'fiche.patronus'].includes(j.action) && d.attribue))) throw new Refus('Cette ligne n’est pas dans la Pensine.', 422);
    if (i.visible === false) d.discret = true; else delete d.discret;
    const lot = [db.prepare('UPDATE journal SET details = ? WHERE id = ?').bind(JSON.stringify(d), j.id)];
    if (j.action === 'bourse.mouvement') lot.push(db.prepare(`UPDATE registre SET discret = ?1 WHERE id = (SELECT id FROM registre WHERE uid = ?2 AND montant = ?3 AND motif = ?4 AND type != 'achat' ORDER BY ABS(julianday(le) - julianday(?5)) LIMIT 1)`).bind(d.discret ? 1 : 0, uid, d.montant, d.motif, j.le));
    await db.batch(lot);
    return [{ ok: true }];
  }

  if (M === 'GET' && (m = chemin.match(/^\/fiches\/(\d+)\/historique$/))) {
    const r = await db.prepare('SELECT j.id, j.action, j.details, j.le, j.acteur, mb.pseudo FROM journal j LEFT JOIN membres mb ON mb.uid = j.acteur WHERE j.cible = ? ORDER BY j.id DESC LIMIT 500').bind(+m[1]).all();
    return [{ historique: r.results.map((h) => ({ ...h, details: h.details ? JSON.parse(h.details) : null })) }];
  }

  if (M === 'GET' && chemin === '/journal') {
    const r = await db.prepare('SELECT j.id, j.action, j.cible, j.details, j.le, j.acteur, mb.pseudo FROM journal j LEFT JOIN membres mb ON mb.uid = j.acteur ORDER BY j.id DESC LIMIT 200').all();
    return [{ journal: r.results.map((h) => ({ ...h, details: h.details ? JSON.parse(h.details) : null })) }];
  }

  throw new Refus('Route inconnue.', 404);
}

/* ---------- Utilitaires ---------- */
// Motif facultatif d'une intervention du staff, gardé dans le journal.
const discretDe = (v) => (v === true ? { discret: true } : {}); // le changement reste hors de la Pensine
function motifDe(v) { const t = String(v ?? '').trim(); return t ? { motif: [...t].slice(0, 200).join('') } : {}; }

function estStaff(env, uid) { return String(env.STAFF_UIDS || '').split(/[\s,]+/).filter(Boolean).map(Number).includes(uid); }

function idMembre(v) {
  const n = parseInt(v, 10);
  if (!(n > 0) || String(n) !== String(v).trim()) throw new Refus('Membre invalide.', 422);
  return n;
}

async function corps(request) {
  try { const b = await request.clone().json(); if (b === null || typeof b !== 'object') throw 0; return b; }
  catch { throw new Refus('Corps JSON invalide.', 400); }
}

function jeton(request) {
  const m = (request.headers.get('Authorization') || '').match(/^Bearer ([a-f0-9]{64})$/);
  return m ? m[1] : null;
}

/* Le nom de connexion suit celui du forum : un membre renommé entre avec son nouveau nom, et l'ancien redevient libre. */
async function suivreNom(db, lire, uid, nom) {
  if (!nom) return;
  const m = await db.prepare('SELECT pseudo FROM membres WHERE uid = ?').bind(uid).first();
  if (!m || m.pseudo === nom) return;
  await libererNom(db, lire, uid, nom);
  await db.prepare('UPDATE membres SET pseudo = ? WHERE uid = ?').bind(nom, uid).run();
}

// `nom` vient d'être lu sur le profil de `uid` : si une autre fiche le porte encore, c'est elle qui a changé de nom.
async function libererNom(db, lire, uid, nom) {
  if (!nom) return;
  const autre = await db.prepare('SELECT uid FROM membres WHERE pseudo = ? AND uid <> ?').bind(nom, uid).first();
  if (!autre) return;
  await db.prepare('UPDATE membres SET pseudo = NULL WHERE uid = ?').bind(autre.uid).run();
  let p = null;
  try { p = await lire(autre.uid); } catch (e) { if (!(e instanceof ForumIndisponible)) throw e; }
  if (p && p.pseudo !== nom) await suivreNom(db, lire, autre.uid, p.pseudo);
}

// Nom inconnu ici : le forum dit quel membre le porte aujourd'hui.
async function parNomDuForum({ env, db, fetcher }, lire, nom) {
  try {
    for (const uid of (await chercherMembres(env, nom, fetcher)).slice(0, 3)) {
      if (!(await db.prepare('SELECT 1 AS x FROM membres WHERE uid = ?').bind(uid).first())) continue;
      const p = await lire(uid);
      if (!p || !p.pseudo || p.pseudo.toLowerCase() !== nom.toLowerCase()) continue;
      await suivreNom(db, lire, uid, p.pseudo);
      return await db.prepare('SELECT * FROM membres WHERE uid = ?').bind(uid).first();
    }
  } catch (e) { if (!(e instanceof ForumIndisponible)) throw e; }
  return null;
}

async function definirMotDePasse(db, uid, mdp, { pseudo = null, temporaire = 0, maintenant }) {
  const sel = aleatoire(16);
  const h = await empreinte(mdp, sel);
  try {
    await db.prepare(
      `INSERT INTO membres (uid, pseudo, sel, empreinte, temporaire, cree_le) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
       ON CONFLICT (uid) DO UPDATE SET sel = ?3, empreinte = ?4, temporaire = ?5, pseudo = coalesce(?2, pseudo)`
    ).bind(uid, pseudo, sel, h, temporaire, iso(maintenant)).run();
  } catch (e) {
    if (/UNIQUE/i.test(String(e && e.message))) throw new Refus('Ce pseudo est déjà lié à une autre fiche.', 409);
    throw e;
  }
}

async function ouvrirSession(db, uid, maintenant) {
  const j = aleatoire(32);
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expire_le < ?').bind(maintenant),
    db.prepare('INSERT INTO sessions (jeton, uid, expire_le) VALUES (?, ?, ?)').bind(await sha256(j), uid, maintenant + 30 * JOUR),
  ]);
  return { jeton: j, uid, expire_dans_jours: 30 };
}

async function session({ env, db, maintenant, request }, { optionnelle, temporaireOk = false }) {
  const j = jeton(request);
  if (!j) { if (optionnelle) return null; throw new Refus('Connecte-toi à ta fiche.', 401); }
  const s = await db.prepare('SELECT s.uid, s.expire_le, m.pseudo, m.temporaire FROM sessions s JOIN membres m ON m.uid = s.uid WHERE s.jeton = ?').bind(await sha256(j)).first();
  if (!s || s.expire_le < maintenant()) { if (optionnelle) return null; throw new Refus('Session expirée : reconnecte-toi.', 401); }
  const moi = { uid: s.uid, pseudo: s.pseudo, staff: estStaff(env, s.uid), temporaire: !!s.temporaire };
  if (moi.temporaire && !temporaireOk && !optionnelle) throw new Refus('Tu dois d’abord choisir un nouveau mot de passe.', 403, { temporaire: true });
  return moi;
}

async function syncAllies(db, uid, i) {
  if (!('allies' in i)) return false;
  if (!Array.isArray(i.allies) || i.allies.length > 20) throw new Refus('Champ « allies » : 20 alliés maximum.', 422);
  for (const x of i.allies) {
    if (!Number.isInteger(x) || x === uid || !(await db.prepare('SELECT 1 AS x FROM fiches WHERE uid = ?').bind(x).first())) throw new Refus('Champ « allies » : fiche invalide.', 422);
  }
  await db.batch([db.prepare('DELETE FROM allies WHERE uid = ?').bind(uid), ...i.allies.map((x) => db.prepare('INSERT OR IGNORE INTO allies (uid, allie) VALUES (?, ?)').bind(uid, x))]);
  return true;
}
