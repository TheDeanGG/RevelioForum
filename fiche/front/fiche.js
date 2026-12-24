/* Fiche technique de Revelio : pages Identité et Grimoire.
 *
 * Se monte dans <div id="rv-fiche"></div> sur une page du forum.
 * Réglages (facultatifs), à poser avant le script :
 *   window.RV_FICHE = { api: 'https://…workers.dev', demo: false, uid: 12 };
 * Mode démo : ?demo=1 dans l'adresse (ou RV_FICHE.demo = true). Aucune requête vers le serveur.
 * Aucune donnée n'est écrite par ce fichier : tout passe par l'API (voir fiche/README.md).
 */
(function () {
  'use strict';
  var CFG = window.RV_FICHE || {};
  var SCRIPT = document.currentScript && document.currentScript.src ? document.currentScript.src : '';
  var BASE = SCRIPT ? SCRIPT.replace(/[^/]*$/, '') : '';
  var API = (CFG.api || 'https://revelio-fiche.w58v9gr74s.workers.dev').replace(/\/+$/, '');
  var DEMO = !!CFG.demo || /[?&]demo=1/.test(location.search);
  var CRESTS = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/img/ecussons/';
  var TOKEN_KEY = 'rv_fiche_jeton';

  /* ---------- Données de référence ---------- */
  var GROUPES = {
    'Gryffondor': { c: '#d65a6b', crest: 'Gryffondor.png', maison: true },
    'Serpentard': { c: '#5fc4a0', crest: 'Serpentard.png', maison: true },
    'Serdaigle': { c: '#6fb0cf', crest: 'Serdaigle.png', maison: true },
    'Poufsouffle': { c: '#d9b650', crest: 'Poufsouffle.png', maison: true },
    'Corps enseignant': { c: '#c98a52', crest: 'Poudlard-4-maisons.png' },
    'Ministère': { c: '#8f94e0', crest: 'Ministere-de-la-Magie.png' },
    'Sorciers': { c: '#8fb0d8', crest: 'sor.png' },
    'Serpentcendres': { c: '#aeb6c2', crest: 'mag.png' },
    'Sans pouvoirs magiques': { c: '#c9a24f', crest: 'mol.png' }
  };
  var FAMILLES = { 'Mouvement': '#6fb0cf', 'Ouverture et destruction': '#e8a27a', 'Eau, feu, lumière': '#d9b36a', 'Détection et sons': '#b79bdc', 'Entretien et réparation': '#5fc4a0', 'Esprit': '#b79bdc', 'Maléfices': '#d65a6b', 'Malédictions': '#d65a6b', 'Boucliers et défense': '#5fc4a0', 'Contre-sorts': '#6fb0cf', 'Protections durables': '#5fc4a0', 'Soins': '#a7d8b8', 'Métamorphose': '#e8a27a', 'Nature, balais, créatures': '#a7d8b8' };
  var KARMA = { heroique: ['Héroïque', 0, '#f0d28f'], bon: ['Bon', 25, '#5fc4a0'], neutre: ['Neutre', 50, '#a39d8e'], mauvais: ['Mauvais', 75, '#e0905a'], chaotique: ['Chaotique', 100, '#e8788a'] };
  var FONCTIONS = { eleve: 'Élève', prefet: 'Préfet', prefete: 'Préfète', prefet_en_chef: 'Préfet en chef', prefete_en_chef: 'Préfète en chef', directeur: 'Directeur', directrice: 'Directrice', aucun: '—' };
  var ANNEES = ['1re', '2e', '3e', '4e', '5e', '6e', '7e'];
  function anLab(s) { return s.annee_min ? ANNEES[s.annee_min - 1].toUpperCase() + ' ANNÉE' : 'ÉVÉNEMENT'; }
  var PAGES = [['identite', 'Identité'], ['grimoire', 'Grimoire'], ['inventaire', 'Inventaire'], ['baguette', 'Baguette'], ['patronus', 'Patronus'], ['boutique', 'Boutique'], ['historique', 'Historique']];
  var ANNEE_SANS_CURSUS = 7; // même hypothèse que le serveur (wrangler.toml)

  /* ---------- Outils ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fr(n) { return Math.round(n).toLocaleString('fr-FR'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function upper(s) { return String(s || '').toLocaleUpperCase('fr-FR'); }

  /* ---------- API (ou démo) ---------- */
  var demoDb = null;
  function jeton() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function setJeton(j) { try { if (j) localStorage.setItem(TOKEN_KEY, j); else localStorage.removeItem(TOKEN_KEY); } catch (e) { /* stockage refusé */ } }

  function appel(methode, chemin, corps) {
    if (DEMO) return demoAppel(methode, chemin, corps);
    var h = { 'Content-Type': 'application/json' };
    if (jeton()) h.Authorization = 'Bearer ' + jeton();
    return fetch(API + chemin, { method: methode, headers: h, body: corps ? JSON.stringify(corps) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error(j.erreur || j.error || j.message || ('Erreur ' + r.status)); e.statut = r.status; e.data = j; throw e; }
          return j;
        });
      });
  }

  /* Mini-serveur de démonstration : mêmes formes de réponse que l'API, sans réseau. */
  function demoCharger() {
    if (demoDb) return Promise.resolve(demoDb);
    return fetch(BASE + 'demo/catalogue.json').then(function (r) { return r.json(); }).then(function (cat) {
      demoDb = {
        cat: cat, points: 640, depense: 0, annee: 3,
        possedes: { 'sort-lumos': 1, 'sort-wingardium-leviosa': 1, 'sort-expelliarmus': 1, 'sort-protego': 1 }
      };
      return demoDb;
    });
  }
  function etat(s, d) {
    if (d.possedes[s.id]) return { etat: 'maitrise', manques: [] };
    var m = [];
    if (s.interdit) m.push('Jamais accessible');
    else if (s.evenement) m.push('Seulement par événement du staff');
    else if (d.annee < s.annee_min) m.push('Année ' + s.annee_min);
    return { etat: m.length ? 'verrouille' : 'eligible', manques: m };
  }
  function demoFiche(d) {
    return {
      uid: 3, prenom: 'Hermione', nom: 'Granger', alias: 'Hermione Granger', age: 21, groupe: 'Gryffondor', sang: 'Né-moldu', fonction: 'eleve', annee: d.annee,
      karma: 'bon', allegeance: 'Réformiste', origine: 'Londres', patronus: d.pat ? d.pat.patronus : '', patronus_info: d.pat ? { choisi: true, rarete: d.pat.rarete, en: d.pat.en, le: d.pat.le } : { choisi: false },
      motivation: 'Changer les choses de l’intérieur.',
      resume: 'Née de parents moldus, entrée à Poudlard à dix-huit ans après son Année de Service. Elle passe ses soirées à la bibliothèque et ne laisse aucune règle sans l’avoir lue. Son plan : entrer au Ministère et y faire bouger les lignes, un dossier à la fois.',
      citation: 'Maintenant, je vais me coucher ! Avant que l’un de vous ait une brillante idée pour nous faire tuer…',
      traits: ['Studieuse', 'Loyale', 'Têtue', 'Perfectionniste', 'Courageuse'], faceclaim: 'Emma Watson', avatar_url: '',
      baguette: d.bag ? { bois: d.bag.bois, coeur: d.bag.coeur, longueur: d.bag.longueur, style: d.bag.style, variante: d.bag.variante, souplesse: d.bag.souplesse, choisie: true } : { bois: 'Vigne', coeur: 'Fibre de cœur de dragon', longueur: '10 3/4 pouces', choisie: !/[?&]choix=1/.test(location.search) },
      grimoire: d.cat.sorts.map(function (s) { return Object.assign({}, s, etat(s, d)); }),
      bourse: { points: d.points, depense: d.depense, solde: Math.max(0, d.points - d.depense) }, inventaire: [{ objet: 'plume-a-papote', qte: 1, nom: 'Plume à Papote' }, { objet: 'boursouflet', qte: 1, nom: 'Boursouflet' }, { objet: 'potion-de-sommeil-sans-reve', qte: 2, nom: 'Potion de sommeil sans rêve' }, { objet: 'polynectar', qte: 1, nom: 'Polynectar' }, { objet: 'felix-felicis', qte: 1, nom: 'Félix Felicis' }, { objet: 'veritaserum', qte: 1, nom: 'Véritaserum' }, { objet: 'amortentia', qte: 1, nom: 'Amortentia' }, { objet: 'pousse-os', qte: 3, nom: 'Pousse-Os' }, { objet: 'changement-pseudo', qte: 1, nom: 'Changement de pseudo' }], acces: 'proprietaire',
      jalons: [{ type: 'baguette', le: '2026-12-12T10:00:00Z', details: { bois: 'Houx', coeur: 'Plume de phénix', longueur: 28, souplesse: 'souple' } }].concat(d.pat ? [{ type: 'patronus', le: d.pat.le || '2026-12-15T09:00:00Z', details: { patronus: d.pat.patronus, rarete: d.pat.rarete } }] : []),
      registre: (d.reg || []).concat([{ id: 3, montant: -120, type: 'achat', motif: 'Achat : Protego', le: '2026-12-08T18:40:00Z' }, { id: 2, montant: 100, type: 'correction', motif: 'Récompense d’intrigue : la bibliothèque interdite', le: '2026-12-05T10:12:00Z' }, { id: 1, montant: 500, type: 'correction', motif: 'Dotation de départ', le: '2026-12-01T09:00:00Z' }])
    };
  }
  function demoAppel(methode, chemin, corps) {
    return demoCharger().then(function (d) {
      if (chemin === '/connexion') { if (corps.mot_de_passe === 'provisoire123') return { jeton: 'demo', temporaire: true }; if (!corps.mot_de_passe) throw Object.assign(new Error('Identifiant ou mot de passe incorrect.'), { statut: 401 }); return { jeton: 'demo', temporaire: false }; }
      if (methode === 'PUT' && /^\/admin\/fiches\/\d+$/.test(chemin)) return { ok: true };
      if (chemin === '/admin/fiches') return { fiches: [{ uid: 3, prenom: 'Hermione', nom: 'Granger', pseudo: 'Hermione Granger', acces: 'actif', derniere_connexion: '2026-12-14T20:10:00Z' }, { uid: 4, prenom: 'Neville', nom: 'Londubat', pseudo: 'Neville', acces: 'provisoire' }, { uid: 5, prenom: 'Luna', nom: 'Lovegood', pseudo: 'Luna', acces: 'aucun' }] };
      if (/^\/admin\/fiches\/\d+\/sorts/.test(chemin)) {
        if (methode === 'POST') {
          var sa = d.cat.sorts.filter(function (x) { return x.id === corps.sort; })[0];
          if (!sa) throw Object.assign(new Error('Sort introuvable.'), { statut: 404 });
          if (d.possedes[sa.id]) throw Object.assign(new Error('Sort déjà maîtrisé.'), { statut: 409 });
          var ea = etat(sa, d); if (ea.etat === 'verrouille' && !corps.forcer) throw Object.assign(new Error('Conditions non remplies : ' + ea.manques.join(', ') + '.'), { statut: 409 });
          d.possedes[sa.id] = 1; return { ok: true };
        }
        delete d.possedes[chemin.split('/').pop()]; return { ok: true };
      }
      if (/^\/admin\/fiches\/\d+\/mot-de-passe$/.test(chemin)) return { mot_de_passe_temporaire: (corps && corps.mot_de_passe) || 'Vif-Hibou-4821-Plume', pseudo: 'Neville', fiche_creee: false };
      if (chemin === '/liaison/code') return { code: 'RVL-7K4P-2QX9', champ: null, expire_dans_minutes: 30 };
      if (chemin === '/liaison/valider') return { jeton: 'demo' };
      if (chemin === '/mot-de-passe') return { ok: true };
      if (chemin === '/moi/baguette') { if (d.bag) throw Object.assign(new Error('Ta baguette est déjà choisie. Demande au staff de la modifier.'), { statut: 409 }); d.bag = corps; return { ok: true }; }
      if (chemin === '/moi/patronus') {
        if (d.pat) throw Object.assign(new Error('Ton Patronus est déjà révélé. Demande au staff de rouvrir le tirage.'), { statut: 409 });
        var x = tirageDemo(Math.random);
        d.pat = { patronus:x.fr, en:x.en, rarete:x.rarete, le:new Date().toISOString() };
        return {ok:true, patronus:x.fr, en:x.en, rarete:x.rarete};
      }
      if (chemin === '/moi') return { uid: 3, pseudo: 'Hermione', staff: false, temporaire: false };
      if (chemin.indexOf('/fiche') === 0) return demoFiche(d);
      if (chemin === '/achat') {
        var s = d.cat.sorts.filter(function (x) { return x.id === corps.id; })[0];
        if (!s) throw Object.assign(new Error('Sort inconnu.'), { statut: 404 });
        var e = etat(s, d);
        if (e.etat === 'maitrise') throw Object.assign(new Error('Sort déjà maîtrisé.'), { statut: 409 });
        if (e.etat === 'verrouille') throw Object.assign(new Error('Sort verrouillé : ' + e.manques.join(', ') + '.'), { statut: 403 });
        if (d.points - d.depense < s.prix) throw Object.assign(new Error('Pas assez de gallions.'), { statut: 402 });
        d.depense += s.prix; d.possedes[s.id] = 1; (d.reg = d.reg || []).unshift({ id: 10 + (d.reg || []).length, montant: -s.prix, type: 'achat', motif: 'Achat : ' + s.nom, le: new Date().toISOString() });
        return { ok: true, article: { type: 'sort', id: s.id, nom: s.nom, qte: 1 }, prix: s.prix, solde: d.points - d.depense };
      }
      throw new Error('Route inconnue en démo : ' + chemin);
    });
  }

  /* ---------- État ---------- */
  var root, stage, S = {
    mode: 'connexion', lia: {}, pseudo: '',
    page: 'identite', fiche: null, moi: null, erreur: '', charge: true, login: false,
    yearPop: 0, anime: {},
    h: { f: 'all', pg: 0 },
    iv: { f: 'all', q: '', sort: 'nom', pg: 0, sel: null, use: false, copied: false },
    g: { f: 'all', yr: 0, q: '', sort: 'famille', pg: 0, sel: {}, dt: null, use: false, copied: false, rv: null, err: '' }
  };

  /* ---------- Calculs d'affichage ---------- */
  function annee(f) { return f.annee > 0 ? f.annee : ANNEE_SANS_CURSUS; }
  function grp(f) { return GROUPES[f.groupe] || { c: '#d9b36a', crest: 'Poudlard-4-maisons.png' }; }
  function nomComplet(f) { return ((f.prenom || '') + ' ' + (f.nom || '')).trim() || f.alias || 'Sans nom'; }
  function sortsPossibles(f) { return f.grimoire.filter(function (s) { return !s.interdit && !s.evenement; }); }
  function prochainSort(f) {
    var el = f.grimoire.filter(function (s) { return s.etat === 'eligible' && s.prix != null; }).sort(function (a, b) { return a.prix - b.prix; })[0];
    if (el) return el;
    var an = annee(f) + 1;
    return f.grimoire.filter(function (s) { return s.etat === 'verrouille' && !s.interdit && !s.evenement && s.annee_min === an && s.prix != null; }).sort(function (a, b) { return a.prix - b.prix; })[0] || null;
  }
  function bourse(f) { return f.bourse && f.bourse.solde != null ? f.bourse.solde : null; }
  function bourseTxt(f) { var b = bourse(f); return b == null ? '—' : fr(b); }

  /* ---------- Morceaux communs ---------- */
  function entete(f) {
    var g = grp(f), staff = S.moi && S.moi.staff;
    var avatar = f.avatar_url
      ? '<img src="' + esc(f.avatar_url) + '" alt="' + esc(nomComplet(f)) + '" style="width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 18%;box-shadow:0 0 0 2px #0b0a08,0 0 0 3px #d9b36a,0 0 18px rgba(217,179,106,.28),0 6px 16px rgba(0,0,0,.55)">'
      : '<span style="display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#1a160f;font:500 20px Cinzel,serif;color:#f0d28f;box-shadow:0 0 0 2px #0b0a08,0 0 0 3px #d9b36a">' + esc((f.prenom || '?')[0]) + '</span>';
    return '<header style="position:absolute;left:64px;right:64px;top:10px;display:flex;align-items:center;justify-content:space-between;z-index:5">' +
      '<div style="display:flex;align-items:center;gap:18px"><span class="ci" style="font-size:22px;font-weight:600;letter-spacing:.22em;color:#f4efe0">REVELIO</span><span style="width:1px;height:20px;background:rgba(217,179,106,.4)"></span><span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.24em;color:#d9b36a">FICHE TECHNIQUE</span></div>' +
      '<div style="position:relative;top:6px;display:flex;align-items:center;gap:18px">' +
      (staff ? '<span class="mo" style="padding:5px 12px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:.16em;color:#e8a27a;box-shadow:inset 0 0 0 1px rgba(232,162,122,.5)">VUE MODÉRATION</span>' : '') +
      '<div style="text-align:right"><div class="ci" style="font-size:16px;letter-spacing:.1em;color:#f0d28f">' + esc(nomComplet(f)) + '</div><div class="mo" style="margin-top:4px;font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:' + g.c + '">' + esc(g.maison ? f.groupe + ' · ' + ANNEES[annee(f) - 1] + ' année' : (f.groupe || '') + ' · Faction') + '</div></div>' +
      '<div style="position:relative;width:48px;height:48px;flex:none">' + avatar +
      '<span style="position:absolute;right:-9px;bottom:-5px;width:24px;height:24px;border-radius:50%;background:#0b0a08;box-shadow:0 0 0 1px rgba(217,179,106,.7);display:flex;align-items:center;justify-content:center"><img src="' + CRESTS + g.crest + '" alt="" style="width:18px;height:18px;object-fit:contain"></span></div></div></header>';
  }
  function estStaffUi() { return !!(S.moi && S.moi.staff) || (DEMO && /[?&]staff=1/.test(location.search)); }
  var PAT_ID = 'sort-spero-patronum-patronus';
  function patSort(f) { return (f.grimoire || []).filter(function (s) { return s.id === PAT_ID; })[0] || null; }
  function patBloque(f) { var s = patSort(f); return !(DEMO && /[?&]patronus=1/.test(location.search)) && !(s && s.etat === 'maitrise'); }
  function menu(f) {
    var compte = { patronus: patBloque(f) ? 'Verrouillé' : '', grimoire: f.grimoire.filter(function (s) { return s.etat === 'maitrise'; }).length + ' sorts', inventaire: (f.inventaire ? f.inventaire.reduce(function (a, o) { return a + o.qte; }, 0) : 0) + ' objets' };
    return '<nav aria-label="Pages de la fiche technique" style="position:absolute;left:64px;right:64px;top:68px;display:flex;gap:6px;border-bottom:1px solid rgba(217,179,106,.18);z-index:5">' +
      PAGES.concat(estStaffUi() ? [['edit', 'Modifier la fiche'], ['sorts', 'Sorts des membres'], ['staff', 'Accès staff']] : []).map(function (p) {
        var on = S.page === p[0], c = compte[p[0]] || '', st = p[0] === 'edit' || p[0] === 'staff' || p[0] === 'sorts';
        return '<a href="#" data-a="page" data-v="' + p[0] + '" style="display:flex;align-items:center;padding:12px 16px;margin-bottom:-1px;' + (p[0] === 'edit' ? 'margin-left:auto;' : '') + 'border-bottom:2px solid ' + (on ? (st ? '#e8a27a' : '#d9b36a') : 'transparent') + ';color:' + (on ? '#f4efe0' : st ? '#c28b6a' : '#a39d8e') + '"><span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase">' + p[1] + '</span>' +
          (c ? '<span style="margin-left:8px;padding:2px 8px;border-radius:999px;font-size:10.5px;background:rgba(255,255,255,.07);color:#b4ad9c">' + c + '</span>' : '') + '</a>';
      }).join('') + '</nav>';
  }
  function bourseBloc(f, taille) {
    return '<div style="display:flex;align-items:center;gap:12px"><img src="' + BASE + 'img/gallions.png" alt="" style="height:' + (taille ? 56 : 50) + 'px;width:auto;display:block;filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))"><div style="text-align:' + (taille ? 'left' : 'right') + '"><div class="lb">Bourse</div><div class="ci" style="margin-top:' + (taille ? 6 : 3) + 'px;font-size:' + (taille ? 28 : 24) + 'px;color:#f4efe0">' + bourseTxt(f) + '<span style="margin-left:5px;font-size:' + (taille ? 14 : 13) + 'px;color:#f0d28f">G</span></div></div></div>';
  }

  /* ---------- Page Identité ---------- */
  function identite(f) {
    var g = grp(f), k = KARMA[f.karma] || KARMA.neutre, an = annee(f), faction = !g.maison;
    var champs = [['Sang', f.sang], ['Âge', f.age ? f.age + ' ans' : ''], ['Fonction', FONCTIONS[f.fonction] || f.fonction], ['Allégeance', f.allegeance], ['Origine', f.origine], ['Patronus', f.patronus]].filter(function (c) { return c[1]; });
    var traits = (f.traits || []).map(function (t) { return '<span style="padding:6px 14px;border-radius:999px;font:600 12px Montserrat,sans-serif;letter-spacing:.06em;color:#f0d28f;box-shadow:inset 0 0 0 1px rgba(217,179,106,.5);background:rgba(217,179,106,.07)">' + esc(t) + '</span>'; }).join('');
    var portrait = f.avatar_url ? '<img src="' + esc(f.avatar_url) + '" alt="Portrait de ' + esc(nomComplet(f)) + '" style="width:100%;height:100%;object-fit:cover;object-position:50% 0%;display:block">' : '<div style="width:100%;height:100%;background:#15110b"></div>';
    var h = '';
    h += '<div class="rise" style="animation-delay:.2s;position:absolute;left:64px;top:140px;width:236px;height:361px;padding:14px;background:rgba(255,255,255,.045);box-shadow:0 30px 70px rgba(0,0,0,.7)">' +
      '<span aria-hidden="true" style="position:absolute;left:-7px;top:-7px;width:26px;height:26px;border-left:2px solid #d9b36a;border-top:2px solid #d9b36a"></span>' +
      '<span aria-hidden="true" style="position:absolute;right:-7px;bottom:-7px;width:26px;height:26px;border-right:2px solid #d9b36a;border-bottom:2px solid #d9b36a"></span>' +
      '<div style="position:relative;width:100%;height:100%;overflow:hidden">' + portrait + '</div></div>';

    if (f.citation) h += '<p class="rise" style="animation-delay:.3s;position:absolute;left:1106px;top:135px;width:432px;margin:0;font-family:Poppins,sans-serif;font-style:italic;font-weight:300;font-size:17px;line-height:1.5;color:#f4efe0">' + esc(f.citation) + '</p>';
    var colG = '', colG2 = '';
    if (traits) colG += '<div class="rise" style="animation-delay:.35s;display:flex;flex-wrap:wrap;gap:8px" aria-label="Traits de caractère">' + traits + '</div>';
    if (f.resume) {
      var long = f.resume.length > 520, ouvert = long && S.resOpen;
      colG += '<section class="rise" style="animation-delay:.4s"><div class="lb">Résumé</div><p style="text-align:justify;margin:8px 0 0;font-family:Poppins,sans-serif;font-weight:400;font-size:14.5px;line-height:1.6;color:#e2dccd;' + (ouvert ? 'max-height:250px;overflow-y:auto;padding-right:10px' : long ? 'display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden' : '') + '">' + esc(f.resume) + '</p>' +
        (long ? '<a href="#" data-a="res" style="display:inline-block;margin-top:6px;font:700 11px Montserrat,sans-serif;letter-spacing:.16em;color:#d9b36a">' + (ouvert ? 'RÉDUIRE ↑' : 'LIRE LA SUITE ↓') + '</a>' : '') + '</section>';
    }
    if (estStaffUi()) {
      if (!f.resume) colG += '<a href="#" data-a="page" data-v="edit" class="rise" style="animation-delay:.4s;font:italic 400 14px Poppins,sans-serif;color:#6f6a5d;text-decoration:none;border-bottom:1px dashed rgba(217,179,106,.3)">Résumé à renseigner →</a>';
      if (!f.citation) h += '<a href="#" data-a="page" data-v="edit" class="rise" style="animation-delay:.4s;position:absolute;left:1100px;top:150px;font:italic 400 14px Poppins,sans-serif;color:#6f6a5d;text-decoration:none;border-bottom:1px dashed rgba(217,179,106,.3)">Citation à renseigner →</a>';
      if (!f.motivation) colG2 += '<a href="#" data-a="page" data-v="edit" class="rise" style="animation-delay:.4s;font:italic 400 14px Poppins,sans-serif;color:#6f6a5d;text-decoration:none;border-bottom:1px dashed rgba(217,179,106,.3)">Motivation à renseigner →</a>';
    }
    colG += '<div class="rise" style="animation-delay:.6s;width:420px"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="lb">Karma</div><span class="ci" style="font-size:20px;color:' + k[2] + '">' + k[0] + '</span></div>' +
      '<div style="position:relative;height:5px;margin-top:14px;border-radius:3px;background:linear-gradient(90deg,#f0d28f 0%,#5fc4a0 25%,#8a8577 50%,#e0905a 75%,#e8788a 100%)"><span class="mk" style="position:absolute;left:' + k[1] + '%;top:-6px;width:17px;height:17px;margin-left:-8px;transform:rotate(45deg);background:#0b0a08;border:2px solid #f4efe0"></span></div>' +
      '<div class="mo" style="display:flex;justify-content:space-between;margin-top:16px;font-size:11px;font-weight:600;letter-spacing:.08em;color:#c4bdac"><span>HÉROÏQUE</span><span>BON</span><span>NEUTRE</span><span>MAUVAIS</span><span>CHAOTIQUE</span></div></div>';
    if (f.motivation) {
      var lm = f.motivation.length, tm = lm <= 40 ? 20 : lm <= 90 ? 18 : lm <= 150 ? 16 : 14;
      colG += '<div class="rise" style="animation-delay:.7s;position:relative;max-height:128px;overflow-y:auto;box-sizing:border-box;padding-top:20px;border-top:1px solid rgba(217,179,106,.3)"><div class="lb">Motivation</div><p class="gr" style="margin:10px 0 0;font-family:\'Cormorant Garamond\',\'EB Garamond\',serif;font-size:' + tm + 'px;font-style:normal;font-weight:600;letter-spacing:.1em;text-transform:uppercase;line-height:1.3;color:#f0d28f">' + esc(f.motivation) + '</p></div>';
    }
    colG += colG2;
    h += '<div style="position:absolute;left:340px;top:156px;width:690px;display:flex;flex-direction:column;gap:22px">' + colG + '</div>';
    h += '<section style="position:absolute;left:1100px;right:68px;top:264px"><dl class="rise" style="animation-delay:.5s;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 26px">' +
      champs.map(function (c) { return '<div style="padding-top:10px;border-top:1px solid rgba(217,179,106,.28)"><dt class="mo" style="font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">' + upper(c[0]) + '</dt><dd class="ci" style="margin:5px 0 0;font-size:' + (String(c[1]).length > 16 ? 15 : 21) + 'px;line-height:1.35;font-weight:500;letter-spacing:.02em;color:#fff">' + esc(c[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="rise" style="animation-delay:.65s;display:flex;align-items:center;gap:16px;margin-top:' + (faction ? 60 : 24) + 'px;' + (faction ? 'justify-content:flex-end;text-align:right' : '') + '">' +
      (faction ? '' : '<img src="' + CRESTS + g.crest + '" alt="Blason de ' + esc(f.groupe) + '" style="height:44px;width:auto">') +
      '<div><div class="mo" style="font-size:12px;font-weight:700;letter-spacing:.18em;color:' + g.c + '">' + esc(upper(g.maison ? 'Maison ' + f.groupe : f.groupe)) + '</div>' + (f.faceclaim ? '<div style="margin-top:4px;font-family:\'Cormorant Garamond\',\'EB Garamond\',serif;font-size:17px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#e2dccd">Faceclaim : ' + esc(f.faceclaim) + '</div>' : '') + '</div>' +
      (faction ? '<img src="' + CRESTS + g.crest + '" alt="Écusson de ' + esc(f.groupe) + '" style="height:44px;width:auto">' : '') + '</div></section>';
    /* le parcours, en bas */
    var next = prochainSort(f), pop = '';
    if (S.yearPop && !faction) {
      var ys = f.grimoire.filter(function (s) { return !s.interdit && !s.evenement && s.annee_min === S.yearPop; });
      pop = '<div class="rise" style="position:absolute;left:64px;bottom:128px;width:580px;padding:20px 24px;border-radius:16px;background:rgba(10,9,7,.95);box-shadow:inset 0 0 1px 1px rgba(217,179,106,.3),0 24px 60px rgba(0,0,0,.6);z-index:6"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="ci" style="font-size:20px;color:#f4efe0">' + ANNEES[S.yearPop - 1] + ' année</span><button type="button" data-a="year" data-v="0" style="background:none;border:0;border-bottom:1px solid #d9b36a;padding:0 0 2px;font:600 10px Montserrat,sans-serif;letter-spacing:.14em;color:#f0d28f">FERMER</button></div><div class="mo" style="margin-top:6px;font-size:10px;font-weight:700;letter-spacing:.2em;color:#d9b36a">+' + ys.length + ' SORTS S’OUVRENT</div><p class="gr" style="text-align:justify;margin:10px 0 0;font-size:17px;line-height:1.45;color:#ddd7c8">' + esc(ys.slice(0, 8).map(function (s) { return s.nom; }).join(', ')) + (ys.length > 8 ? '…' : '') + '</p></div>';
    }
    var frise = '';
    if (faction) {
      frise = '<div style="flex:1;min-width:0"><div class="lb">Statut</div><p style="text-align:justify;margin:8px 0 0;font-size:13.5px;line-height:1.5;color:#cfc9ba">Personnage hors cursus : tous les sorts du grimoire sont accessibles.</p></div>';
    } else {
      var nodes = '';
      for (var y = 1; y <= 7; y++) {
        var past = y < an, now = y === an, nxt = y === an + 1, on = S.yearPop === y;
        nodes += '<div style="flex:0 0 auto;width:46px;display:flex;flex-direction:column;align-items:center;gap:7px"><button type="button" class="yn" data-a="year" data-v="' + (on ? 0 : y) + '" aria-label="Voir ce que débloque la ' + ANNEES[y - 1] + ' année" style="display:flex;flex-direction:column;align-items:center;gap:7px;width:46px;padding:0;border:0;background:none"><span class="yd' + (nxt ? ' pulse' : '') + '" style="display:block;width:' + (now ? 16 : 12) + 'px;height:' + (now ? 16 : 12) + 'px;transform:rotate(45deg);border:1px solid #d9b36a;background:' + (past || now || on ? '#f0d28f' : '#0b0a08') + ';' + (now ? 'box-shadow:0 0 16px rgba(240,210,143,.8)' : '') + '"></span><span class="mo" style="font-size:11.5px;font-weight:700;letter-spacing:.08em;color:' + (now || on ? '#f4efe0' : nxt ? '#f0d28f' : '#b4ad9c') + '">' + ANNEES[y - 1] + '</span></button></div>';
        if (y < 7) nodes += '<div style="flex:1;min-width:0;align-self:flex-start;margin-top:7px"><span style="display:block;height:2px;background:rgba(255,255,255,.14)"><span class="gf" style="display:block;height:2px;background:linear-gradient(90deg,#d9b36a,#f0d28f);width:' + (y < an ? 100 : 0) + '%"></span></span></div>';
      }
      frise = '<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="lb">Parcours universitaire</span><span style="font-size:13px;color:#cfc9ba">' + (bourse(f) == null ? '' : '<b class="ci" style="font-weight:500;color:#f4efe0">' + fr(f.bourse.points) + '</b> gallions gagnés') + '</span></div><div style="display:flex;align-items:center;margin-top:16px">' + nodes + '</div></div>';
    }
    h += pop + '<section class="rise" style="animation-delay:.8s;position:absolute;left:64px;right:64px;bottom:28px;height:92px;display:flex;align-items:center;gap:34px;padding:0 30px;border-radius:16px;background:rgba(10,9,7,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' + frise +
      '<span style="width:1px;height:50px;background:rgba(255,255,255,.12)"></span>' + bourseBloc(f, true) +
      '<div><div class="lb">Prochain sort</div>' + (next ? '<div class="gr" style="margin-top:4px;font-size:22px;color:#f4efe0">' + esc(next.nom) + '</div><div style="font-size:13px;color:#cfc9ba">' + next.prix + ' G · ' + ANNEES[next.annee_min - 1] + ' année</div>' : '<div class="gr" style="margin-top:4px;font-size:22px;color:#f4efe0">—</div>') + '</div>' +
      '<a href="#" class="bt" data-a="page" data-v="grimoire">Aller au grimoire</a></section>';
    return h;
  }

  /* ---------- Page Grimoire ---------- */
  function lignes(f) {
    return f.grimoire.map(function (s) {
      return Object.assign({}, s, { st: s.etat === 'maitrise' ? 'own' : s.etat === 'eligible' && s.prix != null ? 'avail' : 'lock' });
    });
  }
  function bbcode(s) { return '[sort=' + s.nom + '|' + s.famille + '|' + (s.annee_min ? ANNEES[s.annee_min - 1] + ' année' : 'Événement') + ']' + (s.court || '') + '[/sort]'; }
  function grimoire(f) {
    var G = S.g, an = annee(f), all = lignes(f), q = G.q.trim().toLocaleLowerCase('fr-FR');
    var nOwn = all.filter(function (s) { return s.st === 'own'; }).length;
    var acces = sortsPossibles(f).filter(function (s) { return s.annee_min <= an; }).length;
    var test = { all: function () { return true; }, own: function (s) { return s.st === 'own'; }, avail: function (s) { return s.st === 'avail'; }, lock: function (s) { return s.st === 'lock'; } }[G.f];
    var list = all.filter(test).filter(function (s) { return !G.yr || s.annee_min === G.yr; }).filter(function (s) { return !q || (s.nom + ' ' + (s.court || '') + ' ' + s.famille).toLocaleLowerCase('fr-FR').indexOf(q) >= 0; });
    list.sort(function (a, b) { return G.sort === 'famille' ? a.famille.localeCompare(b.famille, 'fr') || (a.annee_min || 9) - (b.annee_min || 9) || a.nom.localeCompare(b.nom, 'fr') : G.sort === 'nom' ? a.nom.localeCompare(b.nom, 'fr') : G.sort === 'prix' ? (a.prix || 0) - (b.prix || 0) : a.annee_min - b.annee_min || a.nom.localeCompare(b.nom, 'fr'); });
    var nPg = Math.max(1, Math.ceil(list.length / 12)), pg = Math.min(G.pg, nPg - 1);
    var selIds = Object.keys(G.sel).filter(function (k) { return G.sel[k]; }), total = 0;
    selIds.forEach(function (id) { var s = all.filter(function (x) { return x.id === id; })[0]; if (s) total += s.prix; });
    var solde = bourse(f), ok = selIds.length > 0 && solde != null && total <= solde;
    var h = '';
    /* compteurs + filtres */
    h += '<section class="rise" style="animation-delay:.2s;position:absolute;left:64px;right:64px;top:140px;display:flex;align-items:flex-end;justify-content:space-between;gap:30px"><div style="display:flex;gap:34px">' +
      '<div><div class="ci" style="font-size:44px;line-height:1;color:#f0d28f">' + nOwn + '</div><div class="lb" style="margin-top:8px;color:#c4bdac">Sorts appris</div><div style="margin-top:9px;height:3px;border-radius:2px;background:rgba(255,255,255,.1)"><div style="height:3px;border-radius:2px;background:linear-gradient(90deg,#b98a3a,#f0d28f);width:' + Math.min(100, Math.round(nOwn / Math.max(1, acces) * 100)) + '%;transition:width .8s"></div></div></div>' +
      '<div><div class="ci" style="font-size:44px;line-height:1;color:#f4efe0">' + acces + '</div><div class="lb" style="margin-top:8px;color:#c4bdac">Accessibles en ' + ANNEES[an - 1] + ' année</div></div>' +
      '<div><div class="ci" style="font-size:44px;line-height:1;color:#8f897b">' + all.length + '</div><div class="lb" style="margin-top:8px;color:#c4bdac">Au total</div></div></div>' +
      '<div role="tablist" aria-label="Filtrer les sorts" style="position:relative;top:-22px;display:flex;gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(217,179,106,.25)">' +
      [['all', 'Tous'], ['own', 'Appris'], ['avail', 'Disponibles'], ['lock', 'Verrouillés']].map(function (x) { var on = G.f === x[0]; return '<button type="button" role="tab" class="ch" data-a="gf" data-v="' + x[0] + '" style="padding:9px 17px;border:0;border-radius:999px;font:700 11px Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;' + (on ? 'background:rgba(217,179,106,.2);color:#f0d28f;box-shadow:inset 0 0 0 1px rgba(217,179,106,.7)' : 'background:transparent;color:#a39d8e') + '">' + x[1] + '</button>'; }).join('') + '</div></section>';
    /* barre d'outils : années, recherche, tri, pages */
    h += '<section class="rise" style="animation-delay:.3s;position:absolute;left:64px;right:64px;top:222px;height:40px;display:flex;align-items:center;gap:0;z-index:3">';
    for (var k = 0; k <= 7; k++) {
      var on = G.yr === k, reach = k <= an, line = reach ? 'rgba(217,179,106,.55)' : 'rgba(255,255,255,.14)';
      var dm = k ? '<span style="display:inline-block;flex:none;width:' + (on ? 10 : 8) + 'px;height:' + (on ? 10 : 8) + 'px;margin-right:9px;transform:rotate(45deg);background:' + (reach ? (on ? '#f0d28f' : '#d9b36a') : 'transparent') + ';box-shadow:' + (reach ? (on ? '0 0 0 3px rgba(240,210,143,.28),0 0 14px rgba(240,210,143,.7)' : k === an ? '0 0 0 3px rgba(217,179,106,.22)' : 'none') : 'inset 0 0 0 1px rgba(255,255,255,.3)') + '"></span>' : '';
      h += '<button type="button" class="ch" data-a="gy" data-v="' + k + '" style="display:flex;align-items:center;height:' + (k ? 34 : 30) + 'px;padding:0 ' + (k ? '14px 0 30px' : '18px') + ';margin-right:' + (k ? 0 : 6) + 'px;border:0;border-radius:' + (k ? 0 : 999) + 'px;background:' + (k ? 'linear-gradient(' + line + ',' + line + ') 0 50%/22px 1px no-repeat' : on ? 'rgba(217,179,106,.18)' : 'transparent') + ';font:700 11px Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:' + (on ? '#f0d28f' : reach ? '#c4bdac' : '#6f6a5f') + (k ? '' : ';box-shadow:inset 0 0 0 1px ' + (on ? 'rgba(217,179,106,.8)' : 'rgba(217,179,106,.3)')) + '">' + dm + (k ? ANNEES[k - 1] : 'Toutes') + '</button>';
    }
    var arrow = function (en) { return 'width:34px;height:34px;border:0;border-radius:50%;font:400 20px/1 Poppins,sans-serif;background:rgba(255,255,255,.07);color:#e2dccd;' + (en ? '' : 'opacity:.3;cursor:not-allowed'); };
    h += '<span style="flex:1"></span><label style="position:relative;top:-18px;margin-left:8px;display:flex;align-items:center;gap:8px;height:36px;padding:0 16px;border-radius:999px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"><span style="color:#d9b36a;font-size:14px">⌕</span><input type="text" id="rvf-q" value="' + esc(G.q) + '" placeholder="Rechercher un sort" aria-label="Rechercher un sort" style="width:190px;border:0;outline:0;background:transparent;color:#f4efe0;font:400 13px Poppins,sans-serif"></label>' +
      '<button type="button" class="ch" data-a="gs" style="position:relative;top:-18px;margin-left:8px;height:36px;padding:0 16px;border:0;border-radius:999px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font:600 11.5px Montserrat,sans-serif;letter-spacing:.08em;color:#e2dccd">Tri : ' + { famille: 'famille', annee: 'année', nom: 'nom', prix: 'prix' }[G.sort] + '</button>' +
      '<div style="position:relative;top:-18px;display:flex;align-items:center;gap:4px;margin-left:6px"><button type="button" data-a="gp" data-v="-1" aria-label="Page précédente" style="' + arrow(pg > 0) + '">‹</button><span class="mo" style="min-width:54px;text-align:center;font-size:11.5px;font-weight:700;letter-spacing:.1em;color:#c4bdac">' + (pg + 1) + ' / ' + nPg + '</span><button type="button" data-a="gp" data-v="1" aria-label="Page suivante" style="' + arrow(pg < nPg - 1) + '">›</button></div></section>';
    /* grille */
    h += '<section aria-label="Sorts" style="position:absolute;left:64px;right:64px;top:278px;height:372px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:116px;gap:12px;align-content:start;overflow:hidden">';
    list.slice(pg * 12, pg * 12 + 12).forEach(function (s, i) {
      var col = FAMILLES[s.famille] || '#d9b36a', sel = !!G.sel[s.id];
      var lab = { own: 'APPRIS', avail: sel ? '✓ SÉLECTIONNÉ · ' + s.prix + ' G' : s.prix + ' G', lock: '🔒 ' + (s.interdit ? 'INTERDIT' : s.evenement ? 'ÉVÉNEMENT' : anLab(s)) }[s.st];
      var badge = 'font:700 11px Montserrat,sans-serif;letter-spacing:.1em;padding:4px 10px;border-radius:999px;' + (sel ? 'background:#f0d28f;color:#1a1409' : s.st === 'own' ? 'background:#d9b36a;color:#1a1409' : s.st === 'avail' ? 'color:#f0d28f;box-shadow:inset 0 0 0 1px #d9b36a' : 'color:#b4ad9c;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)');
      h += '<article class="rise sc" data-a="gd" data-v="' + esc(s.id) + '" style="animation-delay:' + (0.3 + i * 0.03) + 's;display:flex;flex-direction:column;padding:12px 18px;border-radius:12px;cursor:pointer;background:' + (sel ? 'rgba(217,179,106,.16)' : s.st === 'own' ? 'rgba(217,179,106,.08)' : 'rgba(255,255,255,.035)') + ';box-shadow:inset 0 0 0 ' + (sel ? '2px #f0d28f' : '1px ' + (s.st === 'own' ? 'rgba(217,179,106,.45)' : 'rgba(255,255,255,.09)')) + ';' + (s.st === 'lock' ? 'opacity:.78;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 2px,transparent 2px 10px)' : '') + '">' +
        '<span aria-hidden="true" style="position:absolute;left:0;top:0;right:0;height:2px;background:linear-gradient(90deg,' + col + ',transparent 75%);opacity:' + (s.st === 'lock' ? '.35' : '.9') + '"></span>' +
        '<div style="position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:12px"><span class="ci" style="font-size:19px;color:' + (s.st === 'lock' ? '#8f897b' : s.st === 'own' ? '#f0d28f' : '#f4efe0') + '">' + esc(s.nom) + '</span><span class="mo" style="font-size:11px;font-weight:700;letter-spacing:.14em;color:#c4bdac;white-space:nowrap">' + anLab(s) + '</span></div>' +
        '<div style="position:relative;margin-top:4px;font-family:Poppins,sans-serif;font-weight:300;font-size:13px;font-style:italic;line-height:1.35;color:#d8d2c3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">' + esc(s.court || 'Description à venir.') + '</div>' +
        '<div style="position:relative;margin-top:auto;display:flex;justify-content:space-between;align-items:center"><span style="display:flex;align-items:center"><span style="margin-right:8px;font-size:8px;color:' + col + '">◆</span><span class="mo" style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;font-weight:700;letter-spacing:.1em;color:#c4bdac">' + esc(upper(s.famille)) + '</span></span><span style="' + badge + '">' + lab + '</span></div></article>';
    });
    if (!list.length) h += '<div style="grid-column:1/-1;padding:60px 0;text-align:center;font-size:15px;color:#a39d8e">Aucun sort ne correspond à ta recherche.</div>';
    h += '</section>';
    /* barre du bas */
    var reste = !selIds.length ? 'Choisis des sorts disponibles' : solde == null ? 'Bourse indisponible pour le moment' : total <= solde ? 'Il te restera ' + fr(solde - total) + ' G' : 'Bourse insuffisante : il manque ' + fr(total - solde) + ' G';
    h += '<section class="rise" style="animation-delay:.8s;position:absolute;left:64px;right:64px;bottom:28px;height:72px;display:flex;align-items:center;gap:30px;padding:0 30px;border-radius:16px;background:rgba(10,9,7,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' +
      '<div style="flex:1"><div class="lb">Sélection</div><div style="margin-top:4px;font-size:15px;color:#f4efe0"><span class="ci" style="font-size:22px">' + selIds.length + '</span> ' + (selIds.length > 1 ? 'sorts sélectionnés' : 'sort sélectionné') + ' <span style="color:#a39d8e">·</span> total <span class="ci" style="font-size:22px;color:#f0d28f">' + fr(total) + '</span><span style="margin-left:4px;font-size:13px;color:#f0d28f">G</span><span style="margin-left:14px;font-size:13px;color:' + (selIds.length && solde != null && total > solde ? '#e8788a' : '#a39d8e') + '">' + reste + '</span>' + (G.err ? '<span style="margin-left:14px;font-size:13px;color:#e8788a">' + esc(G.err) + '</span>' : '') + '</div></div>' +
      bourseBloc(f) + '<button type="button" class="bt" data-a="gb"' + (ok ? '' : ' disabled') + '>Acheter la sélection</button></section>';
    /* révélation d'achat */
    if (G.rv) {
      h += '<div data-a="grv" class="vq" style="position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(24,18,8,.96),rgba(5,4,3,.985));cursor:pointer"><div class="pop" style="position:relative;width:900px;text-align:center"><span class="ring"></span><span class="ring" style="animation-delay:.25s"></span>' +
        '<div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.28em;color:#d9b36a">' + (G.rv.noms.length > 1 ? 'SORTS AJOUTÉS À TON GRIMOIRE' : 'SORT AJOUTÉ À TON GRIMOIRE') + '</div><div class="ci" style="margin-top:10px;font-size:34px;font-weight:500;letter-spacing:.05em;color:#f4efe0">' + G.rv.noms.length + (G.rv.noms.length > 1 ? ' nouveaux sorts' : ' nouveau sort') + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:30px">' + G.rv.cartes.map(function (c, i) { return '<div class="cd" style="width:260px;padding:18px 20px;border-radius:14px;text-align:left;background:rgba(217,179,106,.1);box-shadow:inset 0 0 0 1px rgba(240,210,143,.55),0 0 34px rgba(240,210,143,.18);animation-delay:' + (0.35 + i * 0.18) + 's"><div class="ci" style="font-size:20px;color:#f0d28f">' + esc(c.nom) + '</div><div style="margin-top:6px;font-weight:300;font-style:italic;font-size:13.5px;line-height:1.4;color:#d8d2c3">' + esc(c.court || '') + '</div><div class="mo" style="margin-top:12px;font-size:10.5px;font-weight:700;letter-spacing:.14em;color:#a7d8b8">✓ AJOUTÉ AU GRIMOIRE</div></div>'; }).join('') + '</div>' +
        '<div style="margin-top:26px;font-size:14px;color:#cfc9ba">−' + fr(G.rv.prix) + ' G <span style="color:#a39d8e">·</span> bourse : <b style="font-weight:600;color:#f0d28f">' + (solde == null ? '—' : fr(solde)) + ' G</b></div><div class="mo" style="margin-top:22px;font-size:10px;letter-spacing:.2em;color:#8f897b">CLIQUE POUR FERMER</div></div></div>';
    }
    /* détail d'un sort */
    var d = G.dt ? all.filter(function (s) { return s.id === G.dt; })[0] : null;
    if (d) {
      var dsel = !!G.sel[d.id];
      h += '<div class="vq" style="position:absolute;inset:0;z-index:55;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(24,18,8,.94),rgba(5,4,3,.975))"><div class="pop" style="position:relative;width:760px;padding:34px 48px 30px;border-radius:20px;background:rgba(14,13,10,.92);box-shadow:inset 0 0 0 1px rgba(217,179,106,.4),0 40px 100px rgba(0,0,0,.7)">' +
        '<div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:#d9b36a">' + esc(d.famille) + ' · ' + (d.annee_min ? ANNEES[d.annee_min - 1] + ' année' : 'Événement') + '</div>' +
        '<div class="ci" style="margin-top:12px;font-size:44px;font-weight:500;letter-spacing:.05em;color:#f4efe0">' + esc(d.nom) + '</div>' +
        '<p style="text-align:justify;margin:18px 0 0;font-weight:300;font-size:16.5px;line-height:1.7;color:#e2dccd">' + esc(d.long || d.court || 'Description à venir.') + '</p>' +
        (d.remarque ? '<p style="margin:10px 0 0;font-size:13.5px;color:#a39d8e">' + esc(d.remarque) + '</p>' : '') +
        '<div style="display:flex;gap:44px;margin-top:28px;padding-top:20px;border-top:1px solid rgba(217,179,106,.28)">' +
        '<div><div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">ÉTAT</div><div class="ci" style="margin-top:6px;font-size:20px;color:#f4efe0">' + (d.st === 'own' ? 'Appris' : d.st === 'avail' ? (dsel ? 'Dans ta sélection' : 'Disponible') : 'Verrouillé') + '</div></div>' +
        '<div><div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">PRIX</div><div class="ci" style="margin-top:6px;font-size:20px;color:#f0d28f">' + (d.st === 'own' ? 'Déjà dans ton grimoire' : d.prix == null ? 'Non vendu' : d.prix + ' gallions') + '</div></div>' +
        '<div><div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">ANNÉE REQUISE</div><div class="ci" style="margin-top:6px;font-size:20px;color:#f4efe0">' + (d.annee_min ? ANNEES[d.annee_min - 1] + ' année' : 'Événement') + '</div></div></div>' +
        (d.st === 'lock' && d.manques && d.manques.length ? '<p style="margin:16px 0 0;font-size:13.5px;color:#e8a27a">' + esc(d.manques.join(' · ')) + '.</p>' : '') +
        (G.use && d.st === 'own' ? '<div style="margin-top:22px"><div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">BALISE À COLLER DANS TON RP</div><pre style="margin:10px 0 0;padding:14px 16px;border-radius:10px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(217,179,106,.3);font:400 13px/1.55 Menlo,Consolas,monospace;color:#e2dccd;white-space:pre-wrap;word-break:break-word;user-select:all">' + esc(bbcode(d)) + '</pre><div class="mo" style="margin-top:16px;font-size:11px;font-weight:700;letter-spacing:.16em;color:#c4bdac">APERÇU DANS TON RP</div>' +
          '<div style="margin-top:10px;padding:20px 24px 18px;border-left:2px solid #d9b36a;background:linear-gradient(90deg,rgba(217,179,106,.08),rgba(217,179,106,0) 85%)"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:16px"><div style="font:500 22px/1.1 Cinzel,serif;letter-spacing:.14em;color:#f0d28f">' + esc(upper(d.nom)) + '</div><div style="font:500 10px Montserrat,sans-serif;letter-spacing:.2em;color:#a39d8e;white-space:nowrap">' + esc(upper(d.famille)) + ' · ' + anLab(d) + '</div></div><div style="margin-top:12px;font:italic 400 14px/1.6 Poppins,sans-serif;color:#e2dccd">' + esc(d.court || '') + '</div><div style="margin-top:14px;font:500 9.5px Montserrat,sans-serif;letter-spacing:.18em;color:#7d776a">' + esc(upper(nomComplet(f))) + '</div></div></div>' : '') +
        '<div style="display:flex;justify-content:flex-end;gap:12px;margin-top:30px"><button type="button" class="ch" data-a="gdc" style="padding:13px 26px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28);font:700 11px Montserrat,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#e8e4d8">Fermer</button>' +
        (d.st === 'own' ? '<button type="button" class="bt" data-a="gu">' + (G.copied ? '✓ Balise copiée' : G.use ? 'Copier la balise' : 'Utiliser dans un RP') + '</button>' : '') +
        (d.st === 'avail' ? '<button type="button" class="bt" data-a="gt" data-v="' + esc(d.id) + '">' + (dsel ? 'Retirer de la sélection' : 'Ajouter à la sélection · ' + d.prix + ' G') + '</button>' : '') + '</div></div></div>';
    }
    return h;
  }

  /* ---------- Page Historique : mouvements de la bourse (achats et corrections du staff) ---------- */
  function dateFr(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Paris' }) + ' · ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });
  }
  /* ---------- Page Inventaire ---------- */
  var ECH = { weasley: ['Weasley Farces', '#e8a27a', '✦'], menagerie: ['La Ménagerie', '#5fc4a0', '❖'], apothicaire: ['L’Apothicaire', '#b79bdc', '⚗'], comptoir: ['Le Comptoir', '#6fb0cf', '✎'], noel: ['Vitrine de Noël', '#d65a6b', '❄'], autre: ['Divers', '#d9b36a', '◆'] };
  var OBJ = {"amortentia":{"e":"apothicaire","n":"Amortentia","d":"Le plus puissant des philtres d’amour.","l":"Elle sent, pour chacun, ce qui l’attire le plus. Elle ne crée pas l’amour, seulement une obsession.","img":"amortentia"},"antidote-aux-poisons-communs":{"e":"apothicaire","n":"Antidote aux poisons communs","d":"Neutralise la plupart des poisons courants.","l":"Efficace contre les poisons ordinaires, inutile contre les plus rares.","img":"antidote-aux-poisons-communs"},"brassetonnerre":{"e":"apothicaire","n":"Brassetonnerre","d":"Une potion orageuse qui fait jaillir des éclairs.","l":"Un breuvage instable : des éclairs crépitent autour de qui le renverse. À manier avec prudence.","img":"brassetonnerre"},"elixir-de-longue-vie":{"e":"apothicaire","n":"Élixir de longue vie","d":"Repousse la mort, au prix de sa dépendance.","l":"Prolonge la vie de celui qui en boit régulièrement. Très rare, très surveillé.","img":"elixir-de-longue-vie"},"essence-de-dictame":{"e":"apothicaire","n":"Essence de dictame","d":"Soigne les blessures légères, quelques gouttes suffisent.","l":"Quelques gouttes sur une coupure ou une brûlure légère. Ne soigne pas les blessures graves.","img":"essence-de-dictame"},"felix-felicis":{"e":"apothicaire","n":"Félix Felicis","d":"La chance liquide : tout réussit, le temps d’une journée.","l":"Philtre de chance. Pendant quelques heures, les entreprises de celui qui en boit tournent bien.","img":"felix-felicis"},"goutte-du-mort-vivant":{"e":"apothicaire","n":"Goutte du mort vivant","d":"Un sommeil si profond qu’il ressemble à la mort.","l":"Une des potions de sommeil les plus puissantes. À n’utiliser que dans un RP convenu avec les autres joueurs.","img":"goutte-du-mort-vivant"},"philtre-de-paix":{"e":"apothicaire","n":"Philtre de paix","d":"Apaise l’angoisse et l’agitation.","l":"Calme les nerfs de celui qui en boit. Mal dosé, il plonge dans un sommeil profond.","img":"philtre-de-paix"},"pimentine":{"e":"apothicaire","n":"Pimentine","d":"Réchauffe et redonne de l’énergie, de la fumée par les oreilles.","l":"Potion contre le rhume : elle réchauffe aussitôt, mais fait sortir de la fumée des oreilles.","img":"pimentine"},"polynectar":{"e":"apothicaire","n":"Polynectar","d":"Donne l’apparence d’une autre personne pendant une heure.","l":"Il faut un cheveu de la personne imitée. L’effet dure environ une heure.","img":"polynectar"},"potion-d-invisibilite":{"e":"apothicaire","n":"Potion d’invisibilité","d":"Rend invisible, le temps d’un instant.","l":"Rend invisible celui qui en boit, pour une durée limitée. Les traces et les bruits restent.","img":"potion-d-invisibilite"},"potion-de-concentration":{"e":"apothicaire","n":"Potion de concentration","d":"Aiguise l’attention pour travailler ou apprendre.","l":"Améliore la concentration et la mémoire pendant quelques heures.","img":"potion-de-concentration"},"potion-de-mandragore":{"e":"apothicaire","n":"Potion de mandragore","d":"Rend à la normale ceux qui ont été pétrifiés.","l":"Faite de mandragores adultes : sa préparation est longue.","img":"potion-de-mandragore"},"potion-de-sommeil":{"e":"apothicaire","n":"Potion de sommeil","d":"Un sommeil rapide et profond, mais pas toujours reposant.","l":"Fait dormir plusieurs heures. Moins sûre que la version sans rêve.","img":"potion-de-sommeil"},"potion-de-sommeil-sans-reve":{"e":"apothicaire","n":"Potion de sommeil sans rêve","d":"Plonge dans un sommeil profond, sans rêve, jusqu’au matin.","l":"Celui qui la boit s’endort aussitôt et dort d’une traite.","img":"potion-de-sommeil-sans-reve"},"potion-de-vieillissement":{"e":"apothicaire","n":"Potion de vieillissement","d":"Vieillit celui qui la boit de quelques années.","l":"Effet temporaire : le buveur prend quelques années. Réservée aux majeurs.","img":"potion-de-vieillissement"},"potion-edurus":{"e":"apothicaire","n":"Potion Edurus","d":"Rend la peau ou une surface dure comme la pierre.","l":"Durcit ce qu’elle touche. Utile contre les coups, gênante pour bouger.","img":"potion-edurus"},"potion-maxima":{"e":"apothicaire","n":"Potion Maxima","d":"Rend plus fort et plus grand, un instant.","l":"Décuple la force un court moment, puis l’effet retombe brutalement.","img":"potion-maxima"},"potion-wiggenweld":{"e":"apothicaire","n":"Potion Wiggenweld","d":"Ranime et soigne celui qui est blessé ou endormi.","l":"Potion de soin qui ranime une personne inconsciente ou affaiblie.","img":"potion-wiggenweld"},"pousse-os":{"e":"apothicaire","n":"Pousse-Os","d":"Fait repousser les os, au prix d’une nuit douloureuse.","l":"Remet en place des os brisés ou disparus. L’opération est longue et très désagréable.","img":"pousse-os"},"tue-loup":{"e":"apothicaire","n":"Tue-loup","d":"Atténue les effets de la lycanthropie.","l":"Permet à un loup-garou de garder sa lucidité pendant la transformation. Goût abominable.","img":"tue-loup"},"veritaserum":{"e":"apothicaire","n":"Véritaserum","d":"Force celui qui en boit à dire la vérité.","l":"Quelques gouttes suffisent à rendre incapable de mentir. Son usage est réglementé.","img":"veritaserum"},"plume-a-papote":{"e":"weasley","n":"Plume à Papote","d":"Une plume qui écrit toute seule ce que tu lui dictes.","l":"Une plume ensorcelée : dicte-lui une phrase et elle la couche sur le parchemin. Pratique en classe, un peu bavarde."},"boursouflet":{"e":"menagerie","n":"Boursouflet","d":"Ton compagnon : une boule de poils qui ronronne.","l":"Petit compagnon doux et sans souci, qui ronronne quand on l’approche. Un compagnon par personnage."},"changement-pseudo":{"e":"comptoir","n":"Changement de pseudo","d":"Service HRP : ton pseudo est changé par le staff.","l":"Service hors-RP : le staff change ton pseudo à la main."}};
  function objet(o) {
    var d = OBJ[o.objet] || {}, e = ECH[d.e] ? d.e : 'autre';
    return { id: o.objet, n: d.n || o.nom || o.objet, e: e, d: d.d || '', l: d.l || d.d || '', img: d.img ? BASE + 'img/potions/' + d.img + '.png' : '', q: o.qte, source: o.source };
  }
  function inventaire(f) {
    var V = S.iv, tout = (f.inventaire || []).map(objet), q = V.q.trim().toLocaleLowerCase('fr-FR');
    var cats = [['all', 'Tout']].concat(Object.keys(ECH).filter(function (k) { return tout.some(function (o) { return o.e === k; }); }).map(function (k) { return [k, ECH[k][0]]; }));
    var ci = Math.max(0, cats.map(function (c) { return c[0]; }).indexOf(V.f)); V.f = cats[ci][0];
    var list = tout.filter(function (o) { return (V.f === 'all' || o.e === V.f) && (!q || (o.n + ' ' + o.d).toLocaleLowerCase('fr-FR').indexOf(q) >= 0); });
    list.sort(function (a, b) { return V.sort === 'qte' ? b.q - a.q || a.n.localeCompare(b.n, 'fr') : a.n.localeCompare(b.n, 'fr'); });
    var nPg = Math.max(1, Math.ceil(list.length / 18)); V.pg = Math.min(V.pg, nPg - 1);
    var page = list.slice(V.pg * 18, V.pg * 18 + 18), cur = page.filter(function (o) { return o.id === V.sel; })[0] || page[0];
    var nTot = tout.reduce(function (a, o) { return a + o.q; }, 0), nList = list.reduce(function (a, o) { return a + o.q; }, 0);
    var arrow = function (a, v, t, off) { return '<button type="button" class="ch" data-a="' + a + '" data-v="' + v + '" aria-label="' + t + '" style="width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.07);font-size:16px;color:' + (off ? '#6f6a5d' : '#f0d28f') + ';' + (off ? 'pointer-events:none' : '') + '">' + (v < 0 ? '‹' : '›') + '</button>'; };
    var h = '<section class="rise" style="animation-delay:.2s;position:absolute;left:64px;top:140px;width:790px;height:40px;display:flex;align-items:center;justify-content:space-between;border-radius:999px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(217,179,106,.28)">' +
      '<button type="button" class="ch" data-a="ivc" data-v="-1" aria-label="Catégorie précédente" style="width:40px;height:40px;border:0;border-radius:999px;background:none;font-size:20px;color:#f0d28f">‹</button>' +
      '<div style="display:flex;align-items:center;gap:14px"><span style="width:7px;height:7px;transform:rotate(45deg);background:#d9b36a"></span><span class="ci" style="font-size:17px;letter-spacing:.14em;color:#f4efe0">' + esc(cats[ci][1]) + '</span><span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.14em;color:#a39d8e">' + nList + ' OBJET' + (nList > 1 ? 'S' : '') + '</span><span style="width:7px;height:7px;transform:rotate(45deg);background:#d9b36a"></span></div>' +
      '<button type="button" class="ch" data-a="ivc" data-v="1" aria-label="Catégorie suivante" style="width:40px;height:40px;border:0;border-radius:999px;background:none;font-size:20px;color:#f0d28f">›</button></section>' +
      '<section class="rise" style="animation-delay:.25s;position:absolute;left:64px;top:192px;width:790px;height:36px;display:flex;align-items:center;gap:8px">' +
      '<label style="flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"><span style="color:#d9b36a;font-size:14px">⌕</span><input id="rvf-q" type="text" value="' + esc(V.q) + '" placeholder="Rechercher un objet" aria-label="Rechercher un objet" style="width:100%;min-width:0;border:0;outline:0;background:transparent;color:#f4efe0;font:400 13px Poppins,sans-serif"></label>' +
      '<button type="button" class="ch" data-a="ivs" style="flex:none;height:36px;padding:0 16px;border:0;border-radius:999px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font:600 11px Montserrat,sans-serif;letter-spacing:.08em;color:#e2dccd">⇅ ' + (V.sort === 'qte' ? 'Quantité' : 'Nom') + '</button>' +
      '<div style="flex:none;display:flex;align-items:center;gap:2px">' + arrow('ivp', -1, 'Page précédente', V.pg === 0) + '<span class="mo" style="min-width:44px;text-align:center;font-size:11px;font-weight:700;letter-spacing:.1em;color:#c4bdac">' + (V.pg + 1) + ' / ' + nPg + '</span>' + arrow('ivp', 1, 'Page suivante', V.pg >= nPg - 1) + '</div></section>';
    if (!tout.length) {
      h += '<div class="rise" style="position:absolute;left:64px;top:300px;width:790px;text-align:center"><div class="ci" style="font-size:30px;color:#f4efe0">Ton sac est vide</div><p style="margin:14px 0 0;font-size:15.5px;line-height:1.6;color:#a39d8e">Les objets, compagnons et services que tu achètes en boutique apparaîtront ici.</p></div>';
    } else {
      h += '<section aria-label="Objets" style="position:absolute;left:64px;top:240px;width:790px;display:grid;grid-template-columns:repeat(6,84px);grid-auto-rows:84px;gap:12px 36px;justify-content:center">';
      for (var i = 0; i < 18; i++) {
        var o = page[i];
        if (!o) { h += '<span style="width:84px;height:84px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)"></span>'; continue; }
        var on = cur && o.id === cur.id, col = ECH[o.e][1];
        h += '<button type="button" class="rise md" data-a="ivk" data-v="' + esc(o.id) + '" aria-label="' + esc(o.n) + '" style="animation-delay:' + (0.2 + i * 0.025) + 's;position:relative;width:84px;height:84px;padding:0;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;background:' + (on ? 'radial-gradient(circle,rgba(240,210,143,.3),rgba(217,179,106,.1))' : 'rgba(255,255,255,.06)') + ';box-shadow:' + (on ? '0 0 0 3px #f0d28f,0 0 26px rgba(240,210,143,.45)' : 'inset 0 0 0 1px ' + col + '55') + ';transform:' + (on ? 'scale(1.1)' : 'none') + ';transition:transform .2s,box-shadow .2s">' +
          (o.img ? '<img src="' + esc(o.img) + '" alt="" style="width:62px;height:66px;object-fit:contain">' : '<span style="font-size:32px;color:' + (on ? '#fff4d6' : col) + '">' + ECH[o.e][2] + '</span>') +
          (o.q > 1 ? '<span class="mo" style="position:absolute;right:-2px;bottom:-2px;min-width:24px;height:24px;padding:0 6px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border-radius:999px;background:#0b0a08;box-shadow:0 0 0 1px #d9b36a;font-size:11px;font-weight:700;color:#f0d28f">× ' + o.q + '</span>' : '') + '</button>';
      }
      h += '</section>';
      if (cur) {
        var c = ECH[cur.e][1], tag = '[objet=' + cur.n + '|' + ECH[cur.e][0] + ']' + cur.l + '[/objet]';
        h += '<section style="position:absolute;left:64px;top:520px;width:790px"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:20px;padding-bottom:10px;border-bottom:1px solid rgba(217,179,106,.3)"><span class="ci" style="font-size:22px;color:#f4efe0">' + esc(cur.n) + '</span><span class="mo" style="font-size:12px;font-weight:700;letter-spacing:.14em;color:#c4bdac">' + (cur.q > 1 ? '× ' + cur.q : '1 exemplaire') + '</span></div>' +
          '<div style="margin-top:12px;max-width:740px;font-size:15px;line-height:1.55;text-align:justify;color:#e2dccd">' + esc(cur.d) + '</div></section>' +
          '<section class="rise" style="animation-delay:.35s;position:absolute;left:890px;right:64px;top:140px;height:522px;box-sizing:border-box;padding:26px 34px;border-radius:16px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' +
          '<div class="lb" style="text-align:center;color:#f0d28f">Détail de l’objet</div><div style="margin-top:6px;height:1px;background:linear-gradient(90deg,transparent,rgba(217,179,106,.5),transparent)"></div>' +
          '<div style="margin-top:16px;display:flex;align-items:center;gap:26px"><div style="position:relative;flex:none;width:170px;height:170px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(circle at 50% 42%,' + c + '2e,rgba(255,255,255,.03) 70%);box-shadow:inset 0 0 0 1px ' + c + '66">' +
          (cur.img ? '<img src="' + esc(cur.img) + '" alt="' + esc(cur.n) + '" style="width:118px;height:126px;object-fit:contain;filter:drop-shadow(0 0 22px ' + c + '55)">' : '<span style="font-size:76px;line-height:1;color:' + c + '">' + ECH[cur.e][2] + '</span>') + '</div>' +
          '<div><div class="ci" style="font-size:24px;color:#f4efe0">' + esc(cur.n) + '</div><div class="mo" style="margin-top:8px;font-size:11px;font-weight:700;letter-spacing:.16em;color:' + c + '">◆ ' + esc(ECH[cur.e][0]) + '</div><div class="mo" style="margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.14em;color:#c4bdac">' + (cur.q > 1 ? '× ' + cur.q : '1 exemplaire') + '</div></div></div>' +
          '<div style="margin-top:18px;font-size:15px;line-height:1.6;text-align:justify;color:#d8d2c3">' + esc(cur.l) + '</div>' +
          '<div style="position:absolute;left:34px;right:34px;bottom:26px;display:flex;justify-content:flex-end"><button type="button" class="bt" data-a="ivu" style="border:0">Utiliser dans un RP</button></div></section>';
        if (V.use) {
          h += '<div class="vq" style="position:absolute;left:890px;right:64px;top:140px;height:522px;z-index:40;box-sizing:border-box;padding:26px 34px;border-radius:16px;background:#0d0c09;box-shadow:inset 0 0 0 1px rgba(217,179,106,.45),0 20px 60px rgba(0,0,0,.6)">' +
            '<div class="lb" style="text-align:center;color:#f0d28f">Utiliser dans un RP</div><div style="margin-top:6px;height:1px;background:linear-gradient(90deg,transparent,rgba(217,179,106,.5),transparent)"></div>' +
            '<div style="margin-top:22px;font-size:14.5px;line-height:1.55;color:#d8d2c3">Copie cette balise dans ton message : elle affichera une carte avec ton objet.</div>' +
            '<div style="margin-top:16px;padding:16px 18px;border-radius:10px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);font:400 13px/1.6 \'Courier New\',monospace;color:#f0d28f;word-break:break-word">' + esc(tag) + '</div>' +
            '<div style="position:absolute;left:34px;right:34px;bottom:26px;display:flex;justify-content:space-between;align-items:center"><button type="button" class="ch" data-a="ivx" style="border:0;background:none;font:700 11px Montserrat,sans-serif;letter-spacing:.16em;color:#c4bdac">FERMER</button><button type="button" class="bt" data-a="ivu" style="border:0">' + (V.copied ? '✓ Copié' : 'Copier la balise') + '</button></div></div>';
        }
      }
    }
    var dern = (f.registre || []).filter(function (m) { return m.type === 'achat'; })[0];
    h += '<section class="rise" style="animation-delay:.8s;position:absolute;left:64px;right:64px;bottom:28px;height:72px;display:flex;align-items:center;gap:30px;padding:0 30px;border-radius:16px;background:rgba(10,9,7,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' +
      '<div style="flex:1;min-width:0"><div class="lb">' + (dern ? 'Dernier achat' : 'Objets possédés') + '</div><div style="margin-top:4px;font-size:15px;color:#f4efe0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' +
      (dern ? '<span class="ci" style="font-size:20px">' + esc(dern.motif || 'Achat') + '</span> <span style="color:#a39d8e">·</span> ' + dateFr(dern.le) + ' <span style="color:#a39d8e">·</span> <span style="color:#f0d28f">' + fr(Math.abs(dern.montant)) + ' G</span>' : '<span class="ci" style="font-size:20px">' + nTot + '</span> objet' + (nTot > 1 ? 's' : '')) + '</div></div>' +
      bourseBloc(f, 0) + '<a href="#" class="bt" data-a="page" data-v="boutique">Aller à la boutique</a></section>';
    return h;
  }

  /* ---------- Données de la page Baguette (bois, cœurs, souplesses : wikis Harry Potter / Hogwarts Legacy) ---------- */
  var BDAY = { Bouleau: '24 déc. – 20 janv.', Sorbier: '21 janv. – 17 fév.', Frêne: '18 fév. – 17 mars', Aulne: '18 mars – 14 avril', Saule: '15 avril – 12 mai', Aubépine: '13 mai – 9 juin', Chêne: '10 juin – 7 juillet', Houx: '8 juil. – 4 août', Noisetier: '5 août – 1er sept.', Vigne: '2 sept. – 29 sept.', Lierre: '30 sept. – 27 oct.', Roseau: '28 oct. – 24 nov.', Sureau: '25 nov. – 23 déc.' };
  var WU = { Acacia: 'Salazar Serpentard', Aulne: 'Quirinus Quirrell', Frêne: 'Charlie Weasley, Ron Weasley', Cèdre: 'Horace Slughorn', Cerisier: 'Neville Londubat, Gilderoy Lockhart', Châtaignier: 'Ron Weasley, Peter Pettigrow', Cyprès: 'Remus Lupin', 'Chêne anglais': 'Rubeus Hagrid', Sureau: 'Albus Dumbledore, Gellert Grindelwald, Harry Potter, Voldemort', Orme: 'Abraxas et Lucius Malefoy', Sapin: 'Minerva McGonagall', Aubépine: 'Drago Malefoy', Noisetier: 'Sybill Trelawney', Houx: 'Harry Potter', Charme: 'Garrick Ollivander, Viktor Krum', Mélèze: 'Celestina Warbeck', Acajou: 'James Potter', Peuplier: 'Eldritch Diggory, Evangeline Orpington', Palissandre: 'Fleur Delacour', Vigne: 'Hermione Granger', Noyer: 'Bellatrix Lestrange', Saule: 'Lily Evans, Ron Weasley', If: 'Voldemort' };
  var WT = { Acacia: 'Capricieuse : elle ne répond souvent qu’à son propriétaire et convient aux caractères subtils. Puissante quand l’accord est juste.', Aulne: 'Va aux porteurs serviables et attentionnés, souvent très différents de la baguette elle-même. Excellente pour la magie non verbale.', Pommier: 'Puissante, elle convient aux personnes aux idéaux élevés et s’accorde mal avec la magie noire. Ses porteurs ont souvent du charme et le don de parler aux êtres magiques.', Frêne: 'Fidèle à un seul maître et affaiblie si on la transmet. Elle aime les porteurs fermes et courageux, pas les arrogants.', Tremble: 'Au grain blanc et fin, très prisée. Elle convient aux duellistes et aux esprits révolutionnaires, et se prête à la magie martiale.', Hêtre: 'Va aux personnes sages et expérimentées ; décevante entre des mains étroites d’esprit. Subtile et artistique quand l’accord est bon.', Prunellier: 'La baguette du guerrier : elle se lie à son porteur par l’épreuve. On la trouve chez les Aurors comme chez les prisonniers d’Azkaban.', 'Noyer noir': 'Perd de sa force si son porteur se ment à lui-même. Loyale et impressionnante avec un porteur sincère.', Cèdre: 'Pour les caractères forts et perspicaces. Ses porteurs sont redoutables quand on les provoque.', Cerisier: 'Très rare et prestigieuse au Japon. Elle peut être mortelle ; avec un cœur de dragon, elle exige une parfaite maîtrise de soi.', Châtaignier: 'Varie selon son cœur et son porteur. Elle convient aux dresseurs de bêtes, aux herboristes et aux voltigeurs ; avec un crin de licorne, à ceux que la justice préoccupe.', Cyprès: 'Associée à la noblesse. Elle va aux personnes courageuses, prêtes à se sacrifier.', Cornouiller: 'Joueuse et espiègle : il lui faut de l’action. Elle refuse les sorts non verbaux et fait souvent du bruit.', Ébène: 'Taillée pour le combat et la Métamorphose. Elle va aux non-conformistes qui tiennent fermement à leurs convictions.', 'Chêne anglais': 'Loyale, pour des porteurs forts et courageux. Liée à la nature, elle se récolte à une saison précise.', Sureau: 'La plus rare, réputée porter malheur (une réputation sans fondement, selon Ollivander). Difficile à maîtriser : elle va à un porteur exceptionnel, promis à un grand destin.', Orme: 'Va aux porteurs dignes, qui ont de la prestance. Peu d’accidents, des sorts élégants ; elle séduit ceux qui défendent la pureté du sang.', Sapin: 'La baguette du survivant. Résistante, elle convient aux esprits concentrés et résolus, et excelle en Métamorphose.', Aubépine: 'Paradoxale : bonne pour soigner comme pour maudire. Elle convient aux personnalités tourmentées, et ses sorts peuvent se retourner contre le porteur.', Noisetier: 'Elle reflète les émotions de son porteur et absorbe sa colère. Elle se flétrit à la mort de celui-ci et détecte l’eau souterraine.', Houx: 'Protectrice : elle aide à vaincre la colère. Faite pour les quêtes dangereuses, mais difficile à associer à une plume de phénix.', Charme: 'La baguette d’Ollivander lui-même. Pour un visionnaire à la passion unique ; elle se personnalise vite et refuse tout acte contraire aux principes de son porteur.', Mélèze: 'Inspire courage et confiance, et révèle les talents cachés. Difficile à contenter, délicate à manier.', Laurier: 'Elle refuse les actes déshonorants et n’aime pas la paresse. Si on la vole, elle foudroie le voleur.', Érable: 'Pour les voyageurs et les ambitieux. Coûteuse, elle est un signe de statut.', Poirier: 'Va aux personnes chaleureuses, généreuses et sages. Aucun porteur connu parmi les mages noirs ; très résistante.', Pin: 'Pour les indépendants et les solitaires ; elle s’adapte bien aux usages créatifs. Sensible à la magie non verbale.', Peuplier: 'Régulière et fiable : elle convient aux personnes intègres. Deux ministres de la Magie en ont porté une.', 'Chêne rouge': 'Sans rapport avec le caractère colérique. Pour les réflexes rapides : très bonne baguette de duel.', Séquoia: 'Rare et recherchée. Elle attire ceux qui retournent les revers en avantage ; la baguette elle-même n’apporte pas la chance.', Palissandre: '', Sorbier: 'Protectrice, elle renforce les charmes de défense. Pour les esprits lucides et purs, et très bonne en duel.', 'Tilleul argenté': 'À la mode au XIXe siècle, d’où de nombreuses contrefaçons. Associée aux Voyants et à la Légilimencie.', Épicéa: 'Difficile à manier, elle veut une main ferme. Pour les sorciers audacieux et pleins d’humour ; ses effets sont flamboyants.', Sycomore: 'Agitée : elle peut s’enflammer si elle s’ennuie. Pour les porteurs curieux et aventureux.', Vigne: 'D’une tradition druidique. Pour ceux qui cherchent un but plus grand ; très sensible à ses porteurs potentiels.', Noyer: 'Polyvalente, pour les innovateurs intelligents. Dangereuse entre les mains d’un sorcier sans scrupules.', Saule: 'Pouvoir de guérison. Elle convient aux porteurs un peu en proie au doute, et choisit ceux qui ont le plus de potentiel.', If: 'Rare, à la sombre réputation, injuste selon Ollivander. Elle va aux protecteurs comme aux méchants, et ne choisit jamais un porteur médiocre ou timoré.' };
  var CT = { 'Cheveu de sirène d’Afrique': 'Électrise quiconque la ramasse sans en être le propriétaire légitime.', 'Corne de basilic': 'Affinité probable avec la magie noire.', 'Corne de serpent de rivière': 'Exceptionnellement puissante ; réagit au fourchelang et peut avertir d’un danger.', 'Cheveu de rougarou': 'Affinité supposée avec la magie noire.', 'Crin de sombral': 'Instable et difficile à maîtriser ; seul celui qui accepte la mort en vient à bout.', 'Plume d’oiseau-tonnerre': 'Extrêmement puissante mais difficile à dompter ; sent le danger et peut lancer des maléfices par anticipation.', 'Moustache de troll': 'Jugée inférieure aux trois cœurs suprêmes.', 'Cheveu de vélane': 'Ollivander les évitait : des baguettes « capricieuses ».', 'Épine dorsale du monstre de la rivière blanche': 'Des sorts à la fois puissants et élégants.', 'Crin de kelpie': 'Jugé inférieur.', 'Moustache de fléreur': 'Jugée de qualité médiocre.', 'Tige de dictame': 'Démodée et jugée inférieure.' };
  var NAMES = ['Acacia', 'Aulne', 'Pommier', 'Frêne', 'Tremble', 'Hêtre', 'Prunellier', 'Noyer noir', 'Cèdre', 'Cerisier', 'Châtaignier', 'Cyprès', 'Cornouiller', 'Ébène', 'Chêne anglais', 'Sureau', 'Orme', 'Sapin', 'Aubépine', 'Noisetier', 'Houx', 'Charme', 'Mélèze', 'Laurier', 'Acajou', 'Érable', 'Olivier', 'Poirier', 'Pin', 'Peuplier', 'Chêne rouge', 'Séquoia', 'Palissandre', 'Sorbier', 'Tilleul argenté', 'Épicéa', 'Sycomore', 'Vigne', 'Noyer', 'Saule', 'If', 'Bouleau', 'Lierre', 'Roseau', 'Chêne'];
  var TONES = ['#d8c9a8', '#b4673c', '#c9a678', '#a8603a', '#cdbb8a', '#b88a5c', '#8a6038', '#e0d2b0', '#b98e58', '#8b5a3a', '#6f5a3a', '#b0925a', '#5a4430'];
  var WOODS = NAMES.map((n, i) => [n, BDAY[n] || '', TONES[(i * 5) % TONES.length], WU[n] || '', WT[n] || '']).sort((a, b) => (b[1] ? 1 : 0) - (a[1] ? 1 : 0) || a[0].localeCompare(b[0], 'fr'));
  var C3 = { 'Ventricule de dragon': ['#d65a6b', 'Puissant : une baguette de caractère, capable d’une magie très forte.', 'Bellatrix Lestrange, Dolores Ombrage, Garrick Ollivander, Gilderoy Lockhart, Hermione Granger, Horace Slughorn, Lucius et Narcissa Malefoy, Minerva McGonagall, Peter Pettigrow, Viktor Krum'], 'Crin de licorne': ['#a9c8e8', 'Le plus constant des cœurs : une magie régulière, facile à maîtriser.', 'Cedric Diggory, Charlie Weasley, Drago Malefoy, Neville Londubat, Quirinus Quirrell, Remus Lupin, Ron Weasley, Sybill Trelawney'], 'Plume de phénix': ['#e8a27a', 'La plus rare : la plus grande variété de sorts, mais la plus capricieuse.', 'Celestina Warbeck, Harry Potter, Voldemort, Silvanus Kettleburn'] };
  var OTH = [['Cheveu de sirène d’Afrique', 'Eulalie Hicks'], ['Corne de basilic', 'Salazar Serpentard'], ['Coquille d’os', ''], ['Tige de dictame', ''], ['Bois de jackalope', ''], ['Crin de kelpie', ''], ['Moustache de fléreur', ''], ['Corne de serpent de rivière', ''], ['Cheveu de rougarou', 'Seraphina Picquery'], ['Ventricule de snallygaster', ''], ['Crin de sombral', 'La Baguette de Sureau'], ['Plume d’oiseau-tonnerre', ''], ['Moustache de troll', 'Cadogan'], ['Cheveu de vélane', 'Fleur Delacour'], ['Poil de wampus', ''], ['Épine dorsale du monstre de la rivière blanche', '']];
  var CORES = Object.keys(C3).map((n) => [n, C3[n][0], C3[n][1], C3[n][2], true]).concat(OTH.map(([n, u]) => [n, '#9a937f', (CT[n] || ''), u, false]));
  var FLEX = ['Très flexible', 'Assez flexible', 'Étonnamment ondoyante', 'Ondoyante', 'Plutôt malléable', 'Assez malléable', 'Fouettante', 'Pliante', 'Souple', 'Assez souple', 'Légèrement élastique', 'Légèrement cédante', 'Solide', 'Raide', 'Dure', 'Rigide', 'Inflexible', 'Inébranlable', 'Cassante'];
  var FTXT = ['Les baguettes les plus souples sont associées aux personnes très ouvertes d’esprit, qui s’adaptent à tout.', 'Un porteur curieux, ouvert et conciliant : une baguette qui plie sans rompre.', 'Un juste milieu : un porteur qui sait s’adapter sans renoncer à ce qu’il croit.', 'Une baguette qui ne cède pas facilement : un porteur de conviction, attaché à ses principes.', 'Les baguettes les plus dures sont associées à la droiture et à la conviction, sans compromis.'];
  var STY = [['Flèche', ['Brun', 'Rose tourbillon', 'Noir']], ['Aviaire', ['Beige', 'Brun', 'Gris']], ['Vannerie', ['Noir', 'Bleu', 'Rouge']], ['Botanique', ['Feuille de bronze', 'Feuille d’or', 'Feuille d’argent']], ['Céleste', ['Bleu', 'Gris foncé', 'Gris clair']], ['Damier', ['Bleu', 'Sarcelle', 'Brun']], ['Colonne', ['Brun foncé', 'Sarcelle et brun', 'Beige']], ['Tire-bouchon', ['Brun', 'Brun clair et foncé', 'Bleu sarcelle']], ['Impérial', ['Gris et argent', 'Gris et bronze', 'Brun et or']], ['Orbiculaire', ['Brun', 'Or', 'Violet']], ['Royal', ['Noir', 'Bleu', 'Rose']], ['Sabre', ['Brun cendré', 'Brun', 'Gris']], ['Coquille', ['Gris', 'Brun miel', 'Métallique']], ['Spirale', ['Brun', 'Gris foncé', 'Lilas']]];
  var HCOL = ['#8a5a30', '#c9a24f', '#6f7a90'];
  var TABS = [['Style de baguette', '✧'], ['Type de bois', '❦'], ['Cœur de la baguette', '❖'], ['Souplesse', '≈'], ['Taille', '↔']];
  var HINTS = [
      ['Le style', 'La poignée de ta baguette : une affaire de goût. Quatorze styles, chacun en trois variantes.'],
      ['Le bois', 'Dans le lore, le bois associé à ta date d’anniversaire rend ta baguette plus forte. Les treize bois marqués d’une date te permettent de réduire le choix ; les autres restent libres. Rien ne t’y oblige.'],
      ['Le cœur', 'Le cœur influence en théorie la facilité d’utilisation, la puissance et la variété des sorts. Ici, il n’impacte ni les combats ni les sorts que tu apprends : choisis l’animal qui te parle le plus, ou celui d’un personnage que tu apprécies.'],
      ['La souplesse', 'La souplesse fait écho au caractère de son porteur en matière d’adaptation : les plus souples vont aux personnes ouvertes d’esprit, les plus dures à la droiture et à la conviction.'],
      ['La taille', 'Une baguette standard mesure généralement entre 22 et 35 cm. Dans le lore, les baguettes longues vont aux personnalités amples et théâtrales, les courtes à une magie plus fine et soignée ; Ollivander jugeait pourtant cette règle « grossière ». Tu es libre de choisir comme bon te semble.']];

  /* ---------- Page Baguette (aperçu : les choix ne sont pas encore enregistrés) ---------- */
  var HIMG = function (s, v) { return s < 4 ? BASE + 'img/baguette/poignee-' + s + '-' + v + '.png' : ''; };
  var CIMG = { 'Plume de phénix': 'phenix', 'Ventricule de dragon': 'dragon', 'Crin de licorne': 'licorne', 'Cheveu de vélane': 'velane', 'Crin de sombral': 'sombral', 'Moustache de troll': 'troll' };
  var cimg = function (n) { return CIMG[n] ? BASE + 'img/baguette/coeur-' + CIMG[n] + '.png' : ''; };
  var BGI = function (d, z) { return '<svg viewBox="0 0 24 24" width="' + (z || 24) + '" height="' + (z || 24) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var BG_ICONS = [BGI('<path d="M12 2.5 14 10l7.5 2-7.5 2-2 7.5-2-7.5L2.5 12 10 10z"/>'), BGI('<path d="M5 19C5 10 11 4.5 20 4.5 20 13 15 19 5 19z"/><path d="M5 19 14 10"/>'), BGI('<path d="M12 3c0 5 5 7 5 12a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 0 3-5z"/>'), BGI('<path d="M2.5 12c3-6 6-6 9.500 0s6.500 6 9.500 0"/>'), BGI('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>')];
  var BG_L = BGI('<path d="M14.500 6 8.500 12l6 6"/>', 20), BG_R = BGI('<path d="M9.500 6l6 6-6 6"/>', 20);
  function bgInit(f) {
    var b = (f && f.baguette) || {}, B = S.bg = { tab: 1, style: 0, variant: 0, wood: 0, core: 0, flex: 12, len: 27 };
    STY.forEach(function (x, i) { if (x[0] === b.style) { B.style = i; x[1].forEach(function (v, k) { if (v === b.variante) B.variant = k; }); } });
    FLEX.forEach(function (x, i) { if (x === b.souplesse) B.flex = i; });
    var n = String(b.bois || '').toLocaleLowerCase('fr-FR');
    for (var i = 0; i < WOODS.length; i++) if (WOODS[i][0].toLocaleLowerCase('fr-FR') === n) B.wood = i;
    var c = String(b.coeur || '').toLocaleLowerCase('fr-FR');
    CORES.forEach(function (k, i) { var m = k[0].toLocaleLowerCase('fr-FR'); if (c && (c.indexOf(m) >= 0 || (/dragon/.test(c) && /dragon/.test(m)) || (/licorne/.test(c) && /licorne/.test(m)) || (/ph[ée]nix/.test(c) && /ph[ée]nix/.test(m)))) B.core = i; });
    var m = String(b.longueur || '').replace(',', '.').match(/(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?/), pouces = m ? +m[1] + (m[2] ? m[2] / m[3] : 0) : 0;
    if (pouces) B.len = Math.max(22, Math.min(38, Math.round(pouces * 2.54)));
  }
  function bgOuvert(f) { return !!(f && S.moi && f.uid === S.moi.uid && f.baguette && !f.baguette.choisie); }
  function baguette(f) {
    if (!S.bg) bgInit(f);
    var ouvert = bgOuvert(f), B = S.bg, w = WOODS[B.wood], c = CORES[B.core], fxn = FLEX[B.flex], fxt = FTXT[Math.min(4, Math.floor(B.flex / 3.8))], sty = STY[B.style], hc = HCOL[B.variant];
    var card = function (on) { return 'display:flex;border:0;border-radius:12px;background:' + (on ? 'rgba(217,179,106,.18)' : 'rgba(255,255,255,.05)') + ';box-shadow:' + (on ? '0 0 0 2px #f0d28f' : 'inset 0 0 0 1px rgba(255,255,255,.1)'); };
    var btn = function (a, v, st, inner, lab) { return '<button type="button" class="ch" data-a="' + a + '" data-v="' + v + '"' + (lab ? ' aria-label="' + esc(lab) + '"' : '') + ' style="' + st + '">' + inner + '</button>'; };
    var dot = function (on) { return 'position:absolute;top:11px;width:18px;height:18px;margin-left:-9px;padding:0;border:0;border-radius:50%;background:' + (on ? '#f0d28f' : '#0b0a08') + ';box-shadow:0 0 0 2px ' + (on ? '#f0d28f' : '#8a6a3a') + (on ? ',0 0 16px rgba(240,210,143,.7)' : ''); };
    var arrowSt = 'display:flex;align-items:center;justify-content:center;padding:0;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.07);color:#f0d28f';
    var h = '<section class="rise" style="animation-delay:.2s;position:absolute;left:64px;top:134px;width:790px;text-align:center"><div class="ci" style="font-size:21px;letter-spacing:.16em;color:#f0d28f">' + esc(TABS[B.tab][0].toUpperCase()) + '</div><div style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:14px">' +
      btn('bgt', (B.tab + 4) % 5, 'display:flex;align-items:center;justify-content:center;padding:0;width:34px;height:34px;border:0;border-radius:8px;background:rgba(255,255,255,.07);font:700 11px Montserrat,sans-serif;color:#c4bdac', 'Q', 'Onglet précédent') +
      TABS.map(function (t, i) { var on = B.tab === i, z = on ? 64 : 54; return btn('bgt', i, 'display:flex;align-items:center;justify-content:center;padding:0;width:' + z + 'px;height:' + z + 'px;border:0;border-radius:50%;color:' + (on ? '#f0d28f' : '#8aa8c8') + ';background:' + (on ? 'radial-gradient(circle,rgba(240,210,143,.25),rgba(255,255,255,.04))' : 'rgba(255,255,255,.05)') + ';box-shadow:' + (on ? '0 0 0 2px #f0d28f' : 'inset 0 0 0 1px rgba(255,255,255,.12)'), BG_ICONS[i], t[0]); }).join('') +
      btn('bgt', (B.tab + 1) % 5, 'display:flex;align-items:center;justify-content:center;padding:0;width:34px;height:34px;border:0;border-radius:8px;background:rgba(255,255,255,.07);font:700 11px Montserrat,sans-serif;color:#c4bdac', 'E', 'Onglet suivant') + '</div></section>';
    h += '<section style="position:absolute;left:64px;top:252px;width:790px;height:272px">';
    var grid = 'id="rvf-bg-grid" style="display:grid;gap:8px;overflow-y:auto;padding-right:4px;';
    if (B.tab === 0) {
      h += '<div ' + grid + 'grid-template-columns:repeat(5,1fr);max-height:200px">' + STY.map(function (s, i) {
        var im = HIMG(i, B.style === i ? B.variant : 0);
        return btn('bgs', i, card(B.style === i) + ';align-items:center;justify-content:center;padding:14px 6px', '<span style="display:flex;flex-direction:column;align-items:center;gap:4px">' + (im ? '<img src="' + im + '" alt="" style="width:64px;height:64px;object-fit:contain">' : '') + '<span class="ci" style="font-size:15px;color:#f4efe0">' + esc(s[0]) + '</span></span>');
      }).join('') + '</div><div style="margin-top:18px;display:flex;align-items:center;gap:14px"><span class="lb" style="color:#c4bdac">Variante</span>' +
        HCOL.map(function (col, i) { return '<button type="button" data-a="bgv" data-v="' + i + '" aria-label="' + esc(sty[1][i]) + '" style="width:30px;height:30px;padding:0;border:0;border-radius:50%;cursor:pointer;background:' + col + ';box-shadow:' + (B.variant === i ? '0 0 0 3px #f0d28f' : '0 0 0 1px rgba(255,255,255,.2)') + '"></button>'; }).join('') + '<span style="font-size:13.5px;color:#d8d2c3">' + esc(sty[1][B.variant]) + '</span></div>';
    } else if (B.tab === 1) {
      h += '<div ' + grid + 'grid-template-columns:repeat(6,1fr);max-height:272px">' + WOODS.map(function (x, i) {
        return btn('bgw', i, card(B.wood === i) + ';flex-direction:column;align-items:center;gap:4px;padding:9px 4px' + (x[1] ? '' : ';opacity:.85'), '<span style="width:24px;height:24px;border-radius:50%;background:' + x[2] + ';box-shadow:0 0 0 1px rgba(0,0,0,.4)"></span><span class="ci" style="font-size:14px;color:#f4efe0">' + esc(x[0]) + '</span><span class="mo" style="font-size:9px;font-weight:700;letter-spacing:.05em;color:#a39d8e">' + esc(x[1] || 'LIBRE') + '</span>');
      }).join('') + '</div>';
    } else if (B.tab === 2) {
      h += '<div ' + grid + 'grid-template-columns:repeat(3,1fr);max-height:272px">' + CORES.map(function (k, i) {
        var im = cimg(k[0]);
        return btn('bgc', i, card(B.core === i) + ';align-items:center;gap:10px;padding:10px 12px', (im ? '<span style="flex:none;display:flex;align-items:center;justify-content:center;width:58px;height:50px;border-radius:8px;background:#e9e7dc"><img src="' + im + '" alt="" style="max-width:52px;max-height:44px;object-fit:contain"></span>' : '<span style="flex:none;width:26px;height:26px;border-radius:50%;background:' + k[1] + ';box-shadow:0 0 0 1px rgba(0,0,0,.4)"></span>') +
          '<span style="flex:1;text-align:left"><span class="ci" style="display:block;font-size:14.5px;color:#f4efe0">' + esc(k[0]) + '</span><span class="mo" style="display:block;margin-top:3px;font-size:9px;font-weight:700;letter-spacing:.08em;color:' + (k[4] ? '#d9b36a' : '#8f897b') + '">' + (k[4] ? 'PROPOSÉ EN JEU' : 'LORE') + '</span></span>');
      }).join('') + '</div>';
    } else {
      var isF = B.tab === 3, n = isF ? 19 : 17, cur = isF ? B.flex : B.len - 22, key = isF ? 'bgf' : 'bgl';
      h += '<div style="padding-top:14px"><div style="display:flex;justify-content:space-between;align-items:center">' + btn(key, Math.max(0, cur - 1), arrowSt, BG_L, isF ? 'Plus souple' : 'Plus courte') + '<div style="flex:1;margin:0 18px;position:relative;height:40px"><div style="position:absolute;left:0;right:0;top:19px;height:2px;background:linear-gradient(90deg,#8a6a3a,#d9b36a)"></div>';
      for (var i = 0; i < n; i++) h += '<button type="button" data-a="' + key + '" data-v="' + i + '" aria-label="' + esc(isF ? FLEX[i] : (22 + i) + ' cm') + '" style="cursor:pointer;' + dot(cur === i) + ';left:' + (i * 100 / (n - 1)) + '%"></button>';
      h += '</div>' + btn(key, Math.min(n - 1, cur + 1), arrowSt, BG_R, isF ? 'Plus rigide' : 'Plus longue') + '</div>';
      if (isF) h += '<div style="margin-top:14px;display:flex;justify-content:space-between" class="mo"><span style="font-size:10.5px;font-weight:700;letter-spacing:.14em;color:#a39d8e">SOUPLE</span><span style="font-size:10.5px;font-weight:700;letter-spacing:.14em;color:#a39d8e">RIGIDE</span></div><div class="ci" style="margin-top:22px;text-align:center;font-size:26px;color:#f4efe0">' + esc(fxn) + '</div><div style="margin:12px auto 0;max-width:600px;text-align:center;font-size:15px;line-height:1.6;color:#d8d2c3">' + esc(fxt) + '</div></div>';
      else h += '<div class="ci" style="margin-top:22px;text-align:center;font-size:44px;line-height:1;color:#f0d28f">' + B.len + '<span style="margin-left:8px;font-size:18px;color:#c4bdac">cm</span></div><div style="margin:16px auto 0;max-width:620px;text-align:center;font-size:15px;line-height:1.6;color:#d8d2c3">La taille est en théorie proportionnelle à celle de son porteur, mais tu es libre de la fixer comme bon te semble. Repère : une baguette standard mesure généralement entre 22 et 35 cm.</div></div>';
    }
    h += '</section>';
    var hint = [{ t: sty[0], tag: sty[1][B.variant].toUpperCase(), d: HINTS[0][1] },
      { t: w[0], tag: w[1] ? 'BOIS DE NAISSANCE · ' + w[1].toUpperCase() : 'BOIS LIBRE', p: w[3], d: (w[4] ? w[4] + ' ' : '') + HINTS[1][1] },
      { t: c[0], tag: c[4] ? 'PROPOSÉ EN JEU' : 'CŒUR DU LORE', p: c[3], d: c[2] + (c[4] ? ' ' + HINTS[2][1] : '') },
      { t: fxn, tag: 'SOUPLESSE', d: fxt }, { t: 'La taille', tag: B.len + ' CM', d: HINTS[4][1] }][B.tab];
    h += '<section style="position:absolute;left:64px;top:536px;width:790px"><div class="ci" style="padding-bottom:8px;border-bottom:1px solid rgba(217,179,106,.3);display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:19px;color:#f4efe0">' + esc(hint.t) + '</span><span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.12em;color:#d9b36a">' + esc(hint.tag) + '</span></div>' + (hint.p ? '<div style="margin-top:10px;font-size:13.5px;line-height:1.4;color:#d8d2c3"><span class="mo" style="margin-right:10px;font-size:10px;font-weight:700;letter-spacing:.14em;color:#d9b36a">PORTEUR' + (/[,]| et /.test(hint.p) ? 'S' : '') + ' CONNU' + (/[,]| et /.test(hint.p) ? 'S' : '') + '</span>' + esc(hint.p) + '</div>' : '') + '<div style="margin-top:8px;font-size:14px;line-height:1.5;text-align:justify;color:#e2dccd;max-width:760px">' + esc(hint.d) + '</div></section>';
    var Lg = 170 + (B.len - 22) * 15, x0 = 250 - Lg / 2, x1 = 250 + Lg / 2, g2 = c[1];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 200"><defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + w[2] + '"/><stop offset="1" stop-color="#2a1c10"/></linearGradient><radialGradient id="wg"><stop offset="0" stop-color="' + g2 + '" stop-opacity=".9"/><stop offset="1" stop-color="' + g2 + '" stop-opacity="0"/></radialGradient></defs>' +
      '<g transform="rotate(0 250 100)"><circle cx="' + x1 + '" cy="100" r="30" fill="url(#wg)"/><path d="M' + x0 + ' 86 Q' + (x0 + Lg * 0.3) + ' 90 ' + (x0 + Lg * 0.55) + ' 94 T' + x1 + ' 97 L' + x1 + ' 103 Q' + (x0 + Lg * 0.7) + ' 110 ' + (x0 + Lg * 0.45) + ' 112 T' + x0 + ' 116 Z" fill="url(#wd)" stroke="rgba(0,0,0,.5)" stroke-width="1"/><rect x="' + (x0 + 2) + '" y="84" width="' + (Lg * 0.22) + '" height="34" rx="6" fill="' + hc + '" stroke="rgba(0,0,0,.55)"/><circle cx="' + (x0 + 8) + '" cy="101" r="15" fill="' + hc + '" stroke="rgba(0,0,0,.5)"/></g></svg>';
    var hi = HIMG(B.style, B.variant), summary = [['Style', sty[0] + ' · ' + sty[1][B.variant]], ['Bois', w[0]], ['Cœur', c[0]], ['Souplesse', fxn], ['Taille', B.len + ' cm']];
    h += '<section class="rise" style="animation-delay:.35s;position:absolute;left:890px;right:64px;top:140px;height:522px;box-sizing:border-box;padding:26px 34px;border-radius:16px;background:radial-gradient(ellipse at 50% 35%,' + g2 + '22,rgba(255,255,255,.03) 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' +
      '<div class="lb" style="text-align:center;color:#f0d28f">Ta baguette</div><div style="margin-top:6px;height:1px;background:linear-gradient(90deg,transparent,rgba(217,179,106,.5),transparent)"></div>' +
      '<div style="position:relative;margin-top:26px;height:200px"><img src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '" alt="Ta baguette" style="width:100%;height:200px">' + '' + '</div>' +
      '<div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px">' + summary.map(function (r) { return '<div style="padding:11px 16px;border-radius:10px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)"><div class="lb" style="font-size:10px;color:#a39d8e">' + r[0] + '</div><div class="ci" style="margin-top:4px;font-size:17px;color:#f4efe0">' + esc(r[1]) + '</div></div>'; }).join('') + '</div>' +
      '<div style="position:absolute;left:34px;right:34px;bottom:4px;font-size:12px;text-align:center;color:' + (B.err ? '#e8788a' : '#8f897b') + '">' + esc(B.err || (ouvert ? 'Ce choix est définitif : seul le staff pourra le modifier.' : (f.baguette && f.baguette.choisie ? 'Ta baguette est enregistrée. Seul le staff peut la modifier.' : 'Baguette pas encore choisie.'))) + '</div></section>';
    h += '<section class="rise" style="animation-delay:.8s;position:absolute;left:64px;right:64px;bottom:28px;height:72px;display:flex;align-items:center;gap:30px;padding:0 30px;border-radius:16px;background:rgba(10,9,7,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' +
      '<div style="flex:1"></div>' +
      bourseBloc(f, 0) + (ouvert ? '<a href="#" class="bt" data-a="bgok">' + (B.envoi ? 'Enregistrement…' : 'Valider ma baguette') + '</a>' : '<a href="#" class="bt" data-a="page" data-v="boutique">Aller à la boutique</a>') + '</section>';
    return h;
  }

  var RAR = { 'commun': ['COMMUN', '#a39d8e', 'Un Patronus que l’on rencontre souvent : fidèle, discret, il veille sans bruit.'], 'inhabituel': ['INHABITUEL', '#5fc4a0', 'Un Patronus que peu de sorciers voient apparaître au bout de leur baguette.'], 'très rare': ['TRÈS RARE', '#f0d28f', 'Un Patronus d’une grande rareté : on n’en croise qu’une poignée au cours d’une vie.'] };
  RAR.exceptionnel = ['EXCEPTIONNEL', '#dab4ff', 'Une présence exceptionnelle.'];
  var PN = {commun:75, inhabituel:20, 'très rare':4, exceptionnel:1};
  // Copie autonome pour le mode démo. Le test vérifie la parité avec src/patronus.json.
  var FORMES = [
  {
    "id": "eagle",
    "fr": "Aigle",
    "en": "Eagle",
    "rarete": "commun",
    "image": "eagle.webp",
    "description": "De là-haut, l’aigle voit les deux rives du précipice. Il incline une aile et tu aperçois enfin le pont."
  },
  {
    "id": "goshawk",
    "fr": "Autour des palombes",
    "en": "Goshawk",
    "rarete": "commun",
    "image": "goshawk.webp",
    "description": "Entre les troncs serrés, l’autour replie une aile au dernier instant. Tu te souviens du jour où tu as osé changer de voie en pleine course."
  },
  {
    "id": "osprey",
    "fr": "Balbuzard pêcheur",
    "en": "Osprey",
    "rarete": "commun",
    "image": "balbuzard.webp",
    "description": "Ses serres plongent dans l’eau noire. Quand il remonte, le reflet du soleil frémit entre ses serres."
  },
  {
    "id": "borzoi",
    "fr": "Barzoï",
    "en": "Borzoi",
    "rarete": "commun",
    "image": "borzoi.webp",
    "description": "Le barzoï court à longues foulées, puis revient poser son museau dans ta paume. De toutes les directions possibles, il a choisi le chemin du retour."
  },
  {
    "id": "bassett-hound",
    "fr": "Basset hound",
    "en": "Bassett Hound",
    "rarete": "commun",
    "image": "basset-hound.webp",
    "description": "Ses oreilles balaient la poussière du couloir. À force de suivre une piste que tous croyaient froide, il retrouve le seuil de ta première maison."
  },
  {
    "id": "beagle",
    "fr": "Beagle",
    "en": "Beagle",
    "rarete": "commun",
    "image": "beagle.webp",
    "description": "Un aboiement en appelle un autre au fond de ta mémoire. Tu avais oublié comme il était bon de courir en bande."
  },
  {
    "id": "weasel",
    "fr": "Belette",
    "en": "Weasel",
    "rarete": "commun",
    "image": "belette.webp",
    "description": "La belette se glisse sous la porte condamnée. Un instant plus tard, une clé d’argent tourne de l’autre côté."
  },
  {
    "id": "badger",
    "fr": "Blaireau",
    "en": "Badger",
    "rarete": "commun",
    "image": "badger.webp",
    "description": "Un blaireau campe devant l’entrée du terrier. Derrière son dos massif, les petits peuvent dormir encore un peu."
  },
  {
    "id": "marsh-harrier",
    "fr": "Busard des roseaux",
    "en": "Marsh Harrier",
    "rarete": "commun",
    "image": "marsh-harrier.webp",
    "description": "Au ras des roseaux, ses ailes dessinent un V pâle. Il connaît le chemin de terre ferme à travers les marais de ton enfance."
  },
  {
    "id": "buzzard",
    "fr": "Buse",
    "en": "Buzzard",
    "rarete": "commun",
    "image": "buzzard.webp",
    "description": "La buse ouvre les ailes et se laisse porter. Le vent qui te coupait le souffle vous soulève tous les deux."
  },
  {
    "id": "vole",
    "fr": "Campagnol",
    "en": "Vole",
    "rarete": "commun",
    "image": "vole.webp",
    "description": "Une galerie de lumière court sous la neige. Au bout, le campagnol a gardé assez de graines pour deux."
  },
  {
    "id": "russian-blue-cat",
    "fr": "Chat bleu russe",
    "en": "Russian Blue Cat",
    "rarete": "commun",
    "image": "chat-bleu-russe.webp",
    "description": "Il cligne lentement des yeux depuis le rebord de la fenêtre. Tu lui réponds de la même façon, dans cette langue que vous aviez inventée pour les jours difficiles."
  },
  {
    "id": "calico-cat",
    "fr": "Chat calico",
    "en": "Calico Cat",
    "rarete": "commun",
    "image": "chat-calico.webp",
    "description": "Trois nuances d’argent dansent sur son pelage. Chacune te rappelle une maison différente où quelqu’un t’a gardé une place."
  },
  {
    "id": "manx-cat",
    "fr": "Chat de l'île de Man",
    "en": "Manx Cat",
    "rarete": "commun",
    "image": "manx-cat.webp",
    "description": "D’un bond, le chat de Man rejoint le muret battu par les embruns. Tu retrouves le goût du sel sur tes lèvres et l’envie de prendre le large."
  },
  {
    "id": "tortoiseshell-cat",
    "fr": "Chat écaille de tortue",
    "en": "Tortoiseshell Cat",
    "rarete": "commun",
    "image": "chat-tortue.webp",
    "description": "Les éclats de sa robe semblent cousus de lumière. Tu reconnais le motif de cette couverture rapiécée sous laquelle rien ne pouvait t’atteindre."
  },
  {
    "id": "nebelung-cat",
    "fr": "Chat nebelung",
    "en": "Nebelung Cat",
    "rarete": "commun",
    "image": "nebelung-cat.webp",
    "description": "Ses longs poils se confondent avec la brume. Un ronronnement contre ta cheville te révèle à quel point il était proche."
  },
  {
    "id": "black-and-white-cat",
    "fr": "Chat noir et blanc",
    "en": "Black and White Cat",
    "rarete": "commun",
    "image": "black-and-white-cat.webp",
    "description": "Une patte blanche s’avance sur le carrelage noir. À ta grande surprise, tu te rappelles les règles du jeu et la voix qui comptait les cases."
  },
  {
    "id": "ragdoll-cat",
    "fr": "Chat ragdoll",
    "en": "Ragdoll Cat",
    "rarete": "commun",
    "image": "ragdoll-cat.webp",
    "description": "Il s’abandonne dans le creux de tes bras. Pour la première fois depuis longtemps, tes épaules se détendent aussi."
  },
  {
    "id": "ginger-cat",
    "fr": "Chat roux",
    "en": "Ginger Cat",
    "rarete": "commun",
    "image": "ginger-cat.webp",
    "description": "Une queue en point d’interrogation dépasse du fauteuil interdit. Le chat te regarde et tu éclates de rire avant même de pouvoir le gronder."
  },
  {
    "id": "wildcat",
    "fr": "Chat sauvage",
    "en": "Wildcat",
    "rarete": "commun",
    "image": "chat-sauvage.webp",
    "description": "Deux yeux brillent entre les fougères. Tu attends sans tendre la main et, de son plein gré, le chat sauvage vient s’asseoir près de toi."
  },
  {
    "id": "siberian-cat",
    "fr": "Chat sibérien",
    "en": "Siberian Cat",
    "rarete": "commun",
    "image": "chat-siberien.webp",
    "description": "Sa queue touffue effleure ta joue. Tu sens la chaleur du premier feu que tu aies allumé sans baguette."
  },
  {
    "id": "sphynx-cat",
    "fr": "Chat sphynx",
    "en": "Sphynx Cat",
    "rarete": "commun",
    "image": "sphynx.webp",
    "description": "Chaque pli de sa peau capte la lumière. Il se blottit contre ton cœur, là où tu avais pris l’habitude de croiser les bras."
  },
  {
    "id": "tonkinese-cat",
    "fr": "Chat tonkinois",
    "en": "Tonkinese Cat",
    "rarete": "commun",
    "image": "tonkinese-cat.webp",
    "description": "Il pousse un petit cri interrogateur, attend ta réponse et recommence. Tu finis par lui raconter ce que tu n’osais dire à personne."
  },
  {
    "id": "mongrel-dog",
    "fr": "Chien bâtard",
    "en": "Mongrel Dog",
    "rarete": "commun",
    "image": "mongrel-dog.webp",
    "description": "Une oreille dressée, l’autre rabattue, il te rapporte un vieux bout de bois. De votre première rencontre, il a gardé ce qui comptait."
  },
  {
    "id": "bloodhound",
    "fr": "Chien de Saint-Hubert",
    "en": "Bloodhound",
    "rarete": "commun",
    "image": "bloodhound.webp",
    "description": "Le museau au sol, il traverse des années de silence. Sa piste s’achève sur une écharpe qui sent encore le savon et la fumée de cheminée."
  },
  {
    "id": "chow-dog",
    "fr": "Chow-chow",
    "en": "Chow Dog",
    "rarete": "commun",
    "image": "chow-dog.webp",
    "description": "Immobile au pied de l’escalier, il monte la garde avec la gravité d’un roi. Pour toi seul, sa queue se met à battre."
  },
  {
    "id": "hummingbird",
    "fr": "Colibri",
    "en": "Hummingbird",
    "rarete": "commun",
    "image": "hummingbird.webp",
    "description": "Le colibri suspend son vol au-dessus de ta baguette. Dans cet instant minuscule tient tout un après-midi de soleil."
  },
  {
    "id": "crow",
    "fr": "Corneille",
    "en": "Crow",
    "rarete": "commun",
    "image": "crow.webp",
    "description": "Elle imite à la perfection le grincement du vieux portail. Tu attends presque le bruit familier des pas sur le gravier."
  },
  {
    "id": "grass-snake",
    "fr": "Couleuvre",
    "en": "Grass Snake",
    "rarete": "commun",
    "image": "grass-snake.webp",
    "description": "Une couleuvre glisse hors d’une peau de verre. Tu regardes cette ancienne enveloppe se dissoudre et tu respires plus librement."
  },
  {
    "id": "white-swan",
    "fr": "Cygne blanc",
    "en": "White Swan",
    "rarete": "commun",
    "image": "cygne-blanc.webp",
    "description": "Il fend le lac sans troubler les étoiles. Dans son sillage, l’eau reprend doucement la couleur de l’aube."
  },
  {
    "id": "black-swan",
    "fr": "Cygne noir",
    "en": "Black Swan",
    "rarete": "commun",
    "image": "black-swan.webp",
    "description": "Ses ailes s’ouvrent sur le lac gelé. Une à une, les fissures s’illuminent sous ses pieds comme les lignes d’une partition."
  },
  {
    "id": "dolphin",
    "fr": "Dauphin",
    "en": "Dolphin",
    "rarete": "commun",
    "image": "dolphin.webp",
    "description": "Un sifflement traverse l’eau et le dauphin te pousse vers la surface. Tu retrouves en même temps l’air et le rire."
  },
  {
    "id": "grey-squirrel",
    "fr": "Écureuil gris",
    "en": "Grey Squirrel",
    "rarete": "commun",
    "image": "grey-squirrel.webp",
    "description": "Il déterre une noisette au pied du vieux chêne. Quelque part en toi, une précaution prise autrefois vient de porter ses fruits."
  },
  {
    "id": "red-squirrel",
    "fr": "Écureuil roux",
    "en": "Red Squirrel",
    "rarete": "commun",
    "image": "ecureuil-roux.webp",
    "description": "Une branche plie sous ses pattes, puis le propulse jusqu’à la suivante. Tu connais cette seconde d’hésitation juste avant le saut."
  },
  {
    "id": "nightjar",
    "fr": "Engoulevent",
    "en": "Nightjar",
    "rarete": "commun",
    "image": "engoulevent.webp",
    "description": "Au crépuscule, un roulement doux monte des ajoncs. L’engoulevent chante à l’heure où, autrefois, on te racontait des histoires."
  },
  {
    "id": "sparrowhawk",
    "fr": "Épervier",
    "en": "Sparrowhawk",
    "rarete": "commun",
    "image": "epervier.webp",
    "description": "L’épervier traverse la haie dans un éclair. Il a saisi au vol la seconde précise où ta peur a desserré les griffes."
  },
  {
    "id": "chestnut-stallion",
    "fr": "Étalon alezan",
    "en": "Chestnut Stallion",
    "rarete": "commun",
    "image": "chestnut-stallion.webp",
    "description": "Ses sabots frappent la terre à la cadence de ton cœur. Pour une fois, tu lui laisses prendre toute la vitesse qu’il réclame."
  },
  {
    "id": "bay-stallion",
    "fr": "Étalon bai",
    "en": "Bay Stallion",
    "rarete": "commun",
    "image": "bay-stallion.webp",
    "description": "Il ralentit de lui-même au passage du gué. Tu reconnais la patience de celui qui t’a appris à tenir les rênes."
  },
  {
    "id": "white-stallion",
    "fr": "Étalon blanc",
    "en": "White Stallion",
    "rarete": "commun",
    "image": "white-stallion.webp",
    "description": "Un cheval blanc sort du brouillard, la crinière pleine d’étoiles. Tu montes à cru comme dans ce rêve que tu faisais à dix ans."
  },
  {
    "id": "dapple-grey-stallion",
    "fr": "Étalon gris pommelé",
    "en": "Dapple Grey Stallion",
    "rarete": "commun",
    "image": "dapple-grey-stallion.webp",
    "description": "Chaque pommelure s’allume au rythme du galop. Tu y retrouves les constellations apprises un soir sur la tour d’astronomie."
  },
  {
    "id": "dun-stallion",
    "fr": "Étalon isabelle",
    "en": "Dun Stallion",
    "rarete": "commun",
    "image": "dun-stallion.webp",
    "description": "Le vent rabat sa crinière sombre sur tes doigts. Devant vous, la lande s’étend jusqu’à la mer et personne ne vous attend pour dîner."
  },
  {
    "id": "black-stallion",
    "fr": "Étalon noir",
    "en": "Black Stallion",
    "rarete": "commun",
    "image": "black-stallion.webp",
    "description": "Il se cabre au bord du ravin. Tu comprends enfin pourquoi, cette nuit-là, il fallait savoir dire non."
  },
  {
    "id": "piebald-stallion",
    "fr": "Étalon pie",
    "en": "Piebald Stallion",
    "rarete": "commun",
    "image": "piebald-stallion.webp",
    "description": "Il franchit la clôture dans un éclat de lumière tachetée. De l’autre côté commence le champ où vous avez passé l’été à refaire le monde."
  },
  {
    "id": "pheasant",
    "fr": "Faisan",
    "en": "Pheasant",
    "rarete": "commun",
    "image": "faisan.webp",
    "description": "Un fracas d’ailes éclate dans les herbes. La peur sursaute elle aussi, et le faisan t’ouvre un passage."
  },
  {
    "id": "falcon",
    "fr": "Faucon",
    "en": "Falcon",
    "rarete": "commun",
    "image": "falcon.webp",
    "description": "Très haut, le faucon s’immobilise avant de piquer. Tout le vacarme du monde se réduit à un seul point clair."
  },
  {
    "id": "fox-terrier",
    "fr": "Fox-terrier",
    "en": "Fox Terrier",
    "rarete": "commun",
    "image": "fox-terrier.webp",
    "description": "Il gratte avec acharnement une dalle du château. Dessous résonnent encore les rires de votre cachette secrète."
  },
  {
    "id": "hedgehog",
    "fr": "Hérisson",
    "en": "Hedgehog",
    "rarete": "commun",
    "image": "hedgehog.webp",
    "description": "Au creux de tes mains, les piquants se déplient un à un. Un petit museau curieux vient vérifier si le danger est passé."
  },
  {
    "id": "stoat",
    "fr": "Hermine",
    "en": "Stoat",
    "rarete": "commun",
    "image": "hermine.webp",
    "description": "Sur la neige, seul le bout sombre de sa queue trahit sa course. Tu la suis jusqu’à la fenêtre éclairée du dortoir."
  },
  {
    "id": "heron",
    "fr": "Héron",
    "en": "Heron",
    "rarete": "commun",
    "image": "heron.webp",
    "description": "Le héron attend, une patte levée. L’eau finit par s’apaiser assez pour que tu voies le fond."
  },
  {
    "id": "swallow",
    "fr": "Hirondelle",
    "en": "Swallow",
    "rarete": "commun",
    "image": "swallow.webp",
    "description": "Elle revient sous la même corniche après un voyage immense. Quelques brins de paille dépassent encore du nid que tu croyais perdu."
  },
  {
    "id": "husky",
    "fr": "Husky",
    "en": "Husky",
    "rarete": "commun",
    "image": "husky.webp",
    "description": "Le husky lève la tête et chante. Très loin dans la neige, une voix lui répond, puis dix autres prennent le relais."
  },
  {
    "id": "chestnut-mare",
    "fr": "Jument alezane",
    "en": "Chestnut Mare",
    "rarete": "commun",
    "image": "chestnut-mare.webp",
    "description": "Sa crinière a la couleur du feu dans ton souvenir. Quand tu y enfouis le visage, l’écurie sent de nouveau le foin coupé."
  },
  {
    "id": "bay-mare",
    "fr": "Jument baie",
    "en": "Bay Mare",
    "rarete": "commun",
    "image": "bay-mare.webp",
    "description": "Tu sens son souffle chaud dans ta nuque. Elle attend que tu poses le pied à l’étrier, aussi longtemps qu’il le faudra."
  },
  {
    "id": "white-mare",
    "fr": "Jument blanche",
    "en": "White Mare",
    "rarete": "commun",
    "image": "cheval-blanc.webp",
    "description": "La jument traverse la cour déserte, une fleur pâle prise dans sa bride. Tu te rappelles qui l’y avait glissée le matin du départ."
  },
  {
    "id": "dapple-grey-mare",
    "fr": "Jument grise pommelée",
    "en": "Dapple Grey Mare",
    "rarete": "commun",
    "image": "dapple-grey-mare.webp",
    "description": "Des gouttes de lune roulent sur sa croupe. Vous reprenez ensemble la route que la pluie avait effacée."
  },
  {
    "id": "dun-mare",
    "fr": "Jument isabelle",
    "en": "Dun Mare",
    "rarete": "commun",
    "image": "dun-mare.webp",
    "description": "D’un coup de tête, elle ouvre la barrière du pré. Tu avais oublié ce petit tour qu’elle réservait aux jours de fête."
  },
  {
    "id": "black-mare",
    "fr": "Jument noire",
    "en": "Black Mare",
    "rarete": "commun",
    "image": "black-mare.webp",
    "description": "Dans le tunnel, tu ne vois d’abord que la buée de ses naseaux. Puis son front vient doucement se poser contre le tien."
  },
  {
    "id": "piebald-mare",
    "fr": "Jument pie",
    "en": "Piebald Mare",
    "rarete": "commun",
    "image": "cheval-pie.webp",
    "description": "Elle contourne l’obstacle et t’emmène droit dans la rivière. Une éclaboussure plus tard, ton plus beau fou rire revient tout entier."
  },
  {
    "id": "wild-rabbit",
    "fr": "Lapin de garenne",
    "en": "Wild Rabbit",
    "rarete": "commun",
    "image": "wild-rabbit.webp",
    "description": "Un lapin frappe le sol du pied. Sous la colline, toute une famille vient de recevoir l’avertissement à temps."
  },
  {
    "id": "greyhound",
    "fr": "Lévrier",
    "en": "Greyhound",
    "rarete": "commun",
    "image": "greyhound.webp",
    "description": "Il file à travers la plaine en longues courbes d’argent. À chacun de ses bonds, le sol te semble un peu moins lourd."
  },
  {
    "id": "deerhound",
    "fr": "Lévrier écossais",
    "en": "Deerhound",
    "rarete": "commun",
    "image": "deerhound.webp",
    "description": "Le vent des Highlands ébouriffe son poil rêche. Du haut de la crête, il te montre la première cheminée qui fume dans la vallée."
  },
  {
    "id": "irish-wolfhound",
    "fr": "Lévrier irlandais",
    "en": "Irish Wolfhound",
    "rarete": "commun",
    "image": "irish-wolfhound.webp",
    "description": "Sa tête immense vient se glisser sous ta main. Tu retrouves la sensation étrange et douce de pouvoir consoler plus grand que toi."
  },
  {
    "id": "dragonfly",
    "fr": "Libellule",
    "en": "Dragonfly",
    "rarete": "commun",
    "image": "dragonfly.webp",
    "description": "Quatre ailes vibrent au-dessus de l’étang. Le temps d’un battement, tu revois vos pieds nus au bout du ponton."
  },
  {
    "id": "brown-hare",
    "fr": "Lièvre brun",
    "en": "Brown Hare",
    "rarete": "commun",
    "image": "brown-hare.webp",
    "description": "Le lièvre vire brusquement entre deux sillons. Ce détour imprévisible vous fait gagner la lisière avant que l’ombre ne vous rattrape."
  },
  {
    "id": "mountain-hare",
    "fr": "Lièvre variable",
    "en": "Mountain Hare",
    "rarete": "commun",
    "image": "lievre-variable.webp",
    "description": "L’hiver lui a donné un manteau de neige. Sous la première éclaircie, tu distingues déjà la ligne brune du printemps."
  },
  {
    "id": "wolf",
    "fr": "Loup",
    "en": "Wolf",
    "rarete": "commun",
    "image": "wolf.webp",
    "description": "Son hurlement traverse la forêt. Tu reconnais dans le chœur qui lui répond toutes les voix qui t’ont un jour appelé par ton prénom."
  },
  {
    "id": "otter",
    "fr": "Loutre",
    "en": "Otter",
    "rarete": "commun",
    "image": "loutre.webp",
    "description": "Elle remonte à la surface, un galet au creux des pattes. C’est celui que tu avais lancé en faisant un vœu."
  },
  {
    "id": "black-mamba",
    "fr": "Mamba noir",
    "en": "Black Mamba",
    "rarete": "commun",
    "image": "black-mamba.webp",
    "description": "Le mamba relève la tête et entrouvre sa gueule d’encre. L’ombre qui avançait vers toi s’arrête net."
  },
  {
    "id": "kingfisher",
    "fr": "Martin-pêcheur",
    "en": "Kingfisher",
    "rarete": "commun",
    "image": "kingfisher.webp",
    "description": "Un trait de lumière plonge sous la rivière. À son retour, le martin-pêcheur emporte au bec une étincelle de ce matin de juillet."
  },
  {
    "id": "swift",
    "fr": "Martinet",
    "en": "Swift",
    "rarete": "commun",
    "image": "swift.webp",
    "description": "Il dort peut-être là-haut, porté par le vent. À le voir tourner dans le soir, tu t’accordes enfin un peu de repos."
  },
  {
    "id": "pine-marten",
    "fr": "Martre",
    "en": "Pine Marten",
    "rarete": "commun",
    "image": "martre.webp",
    "description": "La martre traverse les cimes à pas de velours. Sous elle, le chemin du retour se dessine de branche en branche."
  },
  {
    "id": "mastiff",
    "fr": "Mastiff",
    "en": "Mastiff",
    "rarete": "commun",
    "image": "mastiff.webp",
    "description": "Il s’étend en travers du seuil, le menton posé sur ses pattes. Tu peux fermer les yeux, il a pris le premier tour de garde."
  },
  {
    "id": "blackbird",
    "fr": "Merle",
    "en": "Blackbird",
    "rarete": "commun",
    "image": "blackbird.webp",
    "description": "Le merle siffle les trois premières notes d’un air familier. À ta surprise, tu sais encore chanter la suite."
  },
  {
    "id": "sparrow",
    "fr": "Moineau",
    "en": "Sparrow",
    "rarete": "commun",
    "image": "moineau.webp",
    "description": "Il se pose au milieu des miettes. En un instant, la grande table vide se remplit du bruit joyeux d’un petit déjeuner partagé."
  },
  {
    "id": "field-mouse",
    "fr": "Mulot",
    "en": "Field Mouse",
    "rarete": "commun",
    "image": "mulot.webp",
    "description": "Un mulot tire sur le lacet de ta chaussure. À ses pieds brille le bouton perdu du manteau que tu aimais tant."
  },
  {
    "id": "wood-mouse",
    "fr": "Mulot sylvestre",
    "en": "Wood Mouse",
    "rarete": "commun",
    "image": "wood-mouse.webp",
    "description": "Deux oreilles dépassent d’une coque de noix. Le mulot sylvestre t’invite à regarder de plus près les merveilles du sous-bois."
  },
  {
    "id": "shrew",
    "fr": "Musaraigne",
    "en": "Shrew",
    "rarete": "commun",
    "image": "musaraigne.webp",
    "description": "Un cœur minuscule bat à toute allure au creux de ta manche. Malgré le froid, il tient bon, et le tien prend le relais."
  },
  {
    "id": "ocicat",
    "fr": "Ocicat",
    "en": "Ocicat",
    "rarete": "commun",
    "image": "ocicat.webp",
    "description": "Il bondit sur la tache de lumière que dessine ta baguette. Depuis quand n’avais-tu pas joué sans te soucier de gagner ?"
  },
  {
    "id": "orangutan",
    "fr": "Orang-outan",
    "en": "Orangutan",
    "rarete": "commun",
    "image": "orang-outan.webp",
    "description": "Une longue main plie une feuille au-dessus de ta tête. Sous ce toit de fortune, vous écoutez tomber la pluie."
  },
  {
    "id": "aardvark",
    "fr": "Oryctérope",
    "en": "Aardvark",
    "rarete": "commun",
    "image": "aardvark.webp",
    "description": "Ses griffes ouvrent la terre sèche. Dans la fraîcheur du refuge qu’il creuse, il restera de la place pour ceux qui viendront après toi."
  },
  {
    "id": "brown-bear",
    "fr": "Ours brun",
    "en": "Brown Bear",
    "rarete": "commun",
    "image": "brown-bear.webp",
    "description": "L’ours brun émerge du sommeil et secoue la neige de ses épaules. Tu sens la terre dégeler sous tes semelles."
  },
  {
    "id": "magpie",
    "fr": "Pie",
    "en": "Magpie",
    "rarete": "commun",
    "image": "magpie.webp",
    "description": "Elle dépose dans ta paume un éclat de miroir. Le visage qui s’y reflète est celui que tu avais le jour de ta plus grande fierté."
  },
  {
    "id": "ibizan-hound",
    "fr": "Podenco d'Ibiza",
    "en": "Ibizan Hound",
    "rarete": "commun",
    "image": "ibizan-hound.webp",
    "description": "Ses oreilles pivotent vers un bruit imperceptible. Un instant plus tard, tu entends à ton tour la barque heurter doucement le quai."
  },
  {
    "id": "polecat",
    "fr": "Putois",
    "en": "Polecat",
    "rarete": "commun",
    "image": "putois.webp",
    "description": "Le putois dresse la queue et l’ombre recule de trois pas. Tu souris en imaginant la tête de ton professeur de défense."
  },
  {
    "id": "rat",
    "fr": "Rat",
    "en": "Rat",
    "rarete": "commun",
    "image": "rat.webp",
    "description": "Ses incisives entament la corde qui te retient. Brin après brin, une liberté que tu croyais hors de portée devient possible."
  },
  {
    "id": "fox",
    "fr": "Renard",
    "en": "Fox",
    "rarete": "commun",
    "image": "fox.webp",
    "description": "Le renard regarde derrière lui avant de disparaître dans la haie. À l’endroit exact où sa queue s’efface, tu découvres un passage."
  },
  {
    "id": "rottweiler",
    "fr": "Rottweiler",
    "en": "Rottweiler",
    "rarete": "commun",
    "image": "rottweiler.webp",
    "description": "Il se place entre toi et la porte, les pattes bien ancrées. À ton premier mot, il recule juste assez pour te laisser décider qui peut entrer."
  },
  {
    "id": "robin",
    "fr": "Rouge-gorge",
    "en": "Robin",
    "rarete": "commun",
    "image": "rouge-gorge.webp",
    "description": "Il se pose sur le manche de la bêche en plein hiver. Tu te souviens des mains qui plantaient déjà les fleurs du printemps."
  },
  {
    "id": "st-bernard",
    "fr": "Saint-bernard",
    "en": "St. Bernard",
    "rarete": "commun",
    "image": "saint-bernard.webp",
    "description": "Dans la neige épaisse, un museau humide vient toucher ta joue. Quelqu’un a continué à te chercher après la tombée du jour."
  },
  {
    "id": "wild-boar",
    "fr": "Sanglier",
    "en": "Wild Boar",
    "rarete": "commun",
    "image": "sanglier.webp",
    "description": "Il charge le mur de ronces qui barrait la route. Sur ses soies argentées brillent quelques mûres intactes."
  },
  {
    "id": "salmon",
    "fr": "Saumon",
    "en": "Salmon",
    "rarete": "commun",
    "image": "saumon.webp",
    "description": "Il bondit au-dessus de la cascade. Dans le fracas de l’eau, tu reconnais le ruisseau où tout a commencé."
  },
  {
    "id": "rattlesnake",
    "fr": "Serpent à sonnette",
    "en": "Rattlesnake",
    "rarete": "commun",
    "image": "serpent-sonnette.webp",
    "description": "Sa queue vibre et trace un cercle dans la poussière. Pour la première fois, la limite que tu as posée devient visible."
  },
  {
    "id": "capuchin-monkey",
    "fr": "Singe capucin",
    "en": "Capuchin Monkey",
    "rarete": "commun",
    "image": "capuchin-monkey.webp",
    "description": "De ses doigts agiles, il défait le nœud du vieux paquet. Un parfum de papier et de sucre s’en échappe."
  },
  {
    "id": "mole",
    "fr": "Taupe",
    "en": "Mole",
    "rarete": "commun",
    "image": "mole.webp",
    "description": "La taupe pousse une motte de terre à tes pieds. Dans le noir, elle a retrouvé son chemin au simple toucher des racines."
  },
  {
    "id": "newfoundland",
    "fr": "Terre-neuve",
    "en": "Newfoundland",
    "rarete": "commun",
    "image": "terre-neuve.webp",
    "description": "Une gueule puissante saisit ta manche avec une infinie douceur. Le courant peut tirer aussi fort qu’il veut, la rive se rapproche."
  },
  {
    "id": "adder",
    "fr": "Vipère",
    "en": "Adder",
    "rarete": "commun",
    "image": "adder.webp",
    "description": "Lovée sur une pierre, la vipère recueille les derniers rayons du soir. Elle en a gardé assez pour réchauffer ta main."
  },
  {
    "id": "mink",
    "fr": "Vison",
    "en": "Mink",
    "rarete": "commun",
    "image": "mink.webp",
    "description": "Le vison disparaît sous la glace. Tu retiens ton souffle jusqu’à ce qu’un museau luisant surgisse sur la rive opposée."
  },
  {
    "id": "west-highland-terrier",
    "fr": "West Highland terrier",
    "en": "West Highland Terrier",
    "rarete": "commun",
    "image": "westie.webp",
    "description": "Il aboie au pied de la plus haute armure du château. Le heaume bascule, et la chose qui s’y cachait prend la fuite."
  },
  {
    "id": "doe",
    "fr": "Biche",
    "en": "Doe",
    "rarete": "inhabituel",
    "image": "biche.webp",
    "description": "La biche s’arrête au bord du sentier et se retourne. Elle attend que tu la reconnaisses avant de faire un pas de plus."
  },
  {
    "id": "buffalo",
    "fr": "Buffle",
    "en": "Buffalo",
    "rarete": "inhabituel",
    "image": "buffalo.webp",
    "description": "Le buffle baisse ses cornes. Autour de lui, la poussière dessine les silhouettes serrées de tous ceux qui ont un jour fait bloc avec toi."
  },
  {
    "id": "stag",
    "fr": "Cerf",
    "en": "Stag",
    "rarete": "inhabituel",
    "image": "cerf.webp",
    "description": "Le cerf se dresse entre le lac et toi. Dans les branches de sa ramure, la lune se partage en cent éclats d’argent."
  },
  {
    "id": "bat",
    "fr": "Chauve-souris",
    "en": "Bat",
    "rarete": "inhabituel",
    "image": "bat.webp",
    "description": "Elle lance un cri que tu ne peux entendre. En retour, les voûtes du souterrain se dessinent dans les airs, jusqu’à la sortie."
  },
  {
    "id": "little-owl",
    "fr": "Chevêche",
    "en": "Little Owl",
    "rarete": "inhabituel",
    "image": "little-owl.webp",
    "description": "Depuis son muret, la chevêche te dévisage avec un sérieux désarmant. Tu songes à votre premier secret, confié sous serment à un oiseau."
  },
  {
    "id": "brown-owl",
    "fr": "Chouette hulotte",
    "en": "Brown Owl",
    "rarete": "inhabituel",
    "image": "brown-owl.webp",
    "description": "Un appel descend du clocher et une réponse monte du parc. Tu te rappelles les nuits où vous communiquiez ainsi après le couvre-feu."
  },
  {
    "id": "great-grey-owl",
    "fr": "Chouette lapone",
    "en": "Great Grey Owl",
    "rarete": "inhabituel",
    "image": "great-grey-owl.webp",
    "description": "Son grand visage rond s’incline vers la neige. Sous l’épaisseur du silence, elle a entendu la vie remuer."
  },
  {
    "id": "king-cobra",
    "fr": "Cobra royal",
    "en": "King Cobra",
    "rarete": "inhabituel",
    "image": "king-cobra.webp",
    "description": "Le cobra déploie son capuchon, lentement, à hauteur de tes yeux. Ta voix retrouve la fermeté nécessaire pour prononcer un seul mot. Assez."
  },
  {
    "id": "elephant",
    "fr": "Éléphant",
    "en": "Elephant",
    "rarete": "inhabituel",
    "image": "elephant.webp",
    "description": "Sa trompe explore doucement les lignes de ta paume. Tu as grandi, changé de voix, changé de visage. Il t’a reconnu au premier souffle."
  },
  {
    "id": "raven",
    "fr": "Grand corbeau",
    "en": "Raven",
    "rarete": "inhabituel",
    "image": "raven.webp",
    "description": "Dans le bec du grand corbeau, un morceau de parchemin plié en quatre. Tu reconnais ton écriture avant même de lire la promesse."
  },
  {
    "id": "eagle-owl",
    "fr": "Grand-duc",
    "en": "Eagle Owl",
    "rarete": "inhabituel",
    "image": "eagle-owl.webp",
    "description": "Deux aigrettes se découpent sur la lune. Du haut de la tour, le grand-duc ouvre les yeux et toutes les ombres de la cour se font petites."
  },
  {
    "id": "cheetah",
    "fr": "Guépard",
    "en": "Cheetah",
    "rarete": "inhabituel",
    "image": "cheetah.webp",
    "description": "Le guépard s’élance. Entre le moment où tu prononces ton vœu et celui où tu te décides à le suivre, il a déjà traversé la plaine."
  },
  {
    "id": "snowy-owl",
    "fr": "Harfang des neiges",
    "en": "Snowy Owl",
    "rarete": "inhabituel",
    "image": "snowy-owl.webp",
    "description": "À travers la bourrasque, le harfang arrive les serres vides. Cette fois, la seule nouvelle que tu attendais était son retour."
  },
  {
    "id": "hyena",
    "fr": "Hyène",
    "en": "Hyena",
    "rarete": "inhabituel",
    "image": "hyena.webp",
    "description": "Un rire rauque fend le silence solennel. C’est exactement ce qu’il te fallait pour briser la terreur qui te tenait immobile."
  },
  {
    "id": "impala",
    "fr": "Impala",
    "en": "Impala",
    "rarete": "inhabituel",
    "image": "impala.webp",
    "description": "L’impala s’élève au-dessus des hautes herbes. Tout là-haut, l’espace d’un bond, tu vois combien l’horizon est vaste."
  },
  {
    "id": "leopard",
    "fr": "Léopard",
    "en": "Leopard",
    "rarete": "inhabituel",
    "image": "leopard.webp",
    "description": "Une patte pend au-dessus de ta tête. Sur la branche où personne n’avait pensé à regarder, le léopard veillait depuis le début."
  },
  {
    "id": "lion",
    "fr": "Lion",
    "en": "Lion",
    "rarete": "inhabituel",
    "image": "lion.webp",
    "description": "Le lion inspire et tu sens la vibration dans tes côtes avant d’entendre son rugissement. Ta propre voix s’y mêle sans trembler."
  },
  {
    "id": "lioness",
    "fr": "Lionne",
    "en": "Lioness",
    "rarete": "inhabituel",
    "image": "lioness.webp",
    "description": "D’un mouvement d’épaule, la lionne ramène les plus jeunes derrière elle. Tu reconnais ce geste pour l’avoir reçu, puis appris."
  },
  {
    "id": "lynx",
    "fr": "Lynx",
    "en": "Lynx",
    "rarete": "inhabituel",
    "image": "lynx.webp",
    "description": "Le lynx tourne une oreille vers le bois. Entre deux arbres, tu distingues enfin la silhouette de la personne qui n’osait pas vous rejoindre."
  },
  {
    "id": "orca",
    "fr": "Orque",
    "en": "Orca",
    "rarete": "inhabituel",
    "image": "orca.webp",
    "description": "Une nageoire fend la mer sombre. L’orque reprend le court appel que vous êtes seuls à connaître et les profondeurs te répondent."
  },
  {
    "id": "oryx",
    "fr": "Oryx",
    "en": "Oryx",
    "rarete": "inhabituel",
    "image": "oryx.webp",
    "description": "Ses longues cornes tracent deux lignes parallèles dans l’air brûlant. Tu les suis jusqu’à l’endroit où la pierre garde encore un peu de fraîcheur."
  },
  {
    "id": "black-bear",
    "fr": "Ours noir",
    "en": "Black Bear",
    "rarete": "inhabituel",
    "image": "black-bear.webp",
    "description": "L’ours noir grimpe à l’arbre avec une facilité surprenante. Sur la plus grosse branche, il te réserve la place d’où l’on voit le mieux les étoiles."
  },
  {
    "id": "polar-bear",
    "fr": "Ours polaire",
    "en": "Polar Bear",
    "rarete": "inhabituel",
    "image": "polar-bear.webp",
    "description": "La glace cède sous ses pattes. Sans perdre son élan, l’ours polaire se met à nager et t’apprend une autre façon d’avancer."
  },
  {
    "id": "peacock",
    "fr": "Paon",
    "en": "Peacock",
    "rarete": "inhabituel",
    "image": "paon.webp",
    "description": "Il ouvre sa roue et cent yeux de lumière s’allument. Tu fais un pas au centre de la pièce et, pour une fois, tu apprécies qu’on te regarde."
  },
  {
    "id": "scops-owl",
    "fr": "Petit-duc",
    "en": "Scops Owl",
    "rarete": "inhabituel",
    "image": "scops-owl.webp",
    "description": "Un sifflement bref revient à intervalles réguliers. Dans le noir, tu règles tes pas sur ce petit appel qui ne t’abandonne jamais."
  },
  {
    "id": "seal",
    "fr": "Phoque",
    "en": "Seal",
    "rarete": "inhabituel",
    "image": "seal.webp",
    "description": "Une tête ronde émerge entre les vagues. Le phoque roule sur le dos et tu te souviens du jour où tu as appris à faire la planche."
  },
  {
    "id": "python",
    "fr": "Python",
    "en": "Python",
    "rarete": "inhabituel",
    "image": "python.webp",
    "description": "Le python enroule ses anneaux autour d’une poutre qui menace de céder. Chacun a le temps de passer avant qu’il ne desserre son étreinte."
  },
  {
    "id": "shark",
    "fr": "Requin",
    "en": "Shark",
    "rarete": "inhabituel",
    "image": "shark.webp",
    "description": "Sous la surface calme, le requin change brusquement de cap. Il a perçu le frémissement de ta peur et vient se placer entre elle et toi."
  },
  {
    "id": "rhinoceros",
    "fr": "Rhinocéros",
    "en": "Rhinoceros",
    "rarete": "inhabituel",
    "image": "rhinoceros.webp",
    "description": "Sa corne fend la brume tandis qu’un petit oiseau accompagne sa marche. Tu te souviens de la première fois où quelqu’un de bien plus fort a ralenti pour toi."
  },
  {
    "id": "tiger",
    "fr": "Tigre",
    "en": "Tiger",
    "rarete": "inhabituel",
    "image": "tiger.webp",
    "description": "Les rayures du tigre se détachent une à une des barreaux de l’ombre. Quand il avance, la cage disparaît."
  },
  {
    "id": "tigress",
    "fr": "Tigresse",
    "en": "Tigress",
    "rarete": "inhabituel",
    "image": "tigress.webp",
    "description": "La tigresse traverse la rivière sans quitter des yeux la rive où tu l’attends. À peine sortie de l’eau, elle te couvre d’une pluie d’étincelles."
  },
  {
    "id": "vulture",
    "fr": "Vautour",
    "en": "Vulture",
    "rarete": "inhabituel",
    "image": "vulture.webp",
    "description": "Il tourne longuement au-dessus des ruines avant de gagner les hauteurs. De là, tu aperçois les premières pousses entre les pierres."
  },
  {
    "id": "augurey",
    "fr": "Augurey",
    "en": "Augurey",
    "rarete": "très rare",
    "image": "augurey.webp",
    "description": "L’Augurey pousse une plainte grave. Tu lèves le visage et les premières gouttes tombent enfin sur le jardin desséché."
  },
  {
    "id": "bowtruckle",
    "fr": "Botruc",
    "en": "Bowtruckle",
    "rarete": "très rare",
    "image": "bowtruckle.webp",
    "description": "Le Botruc enlace ta baguette de ses longs doigts. Contre ta paume, le bois taillé depuis des années frémit comme une branche au printemps."
  },
  {
    "id": "abraxan-winged-horse",
    "fr": "Cheval ailé abraxan",
    "en": "Abraxan Winged Horse",
    "rarete": "très rare",
    "image": "cheval-aile.webp",
    "description": "L’Abraxan déploie ses ailes immenses au-dessus de la cour. Une seule plume suffit à abriter de la pluie deux enfants serrés l’un contre l’autre."
  },
  {
    "id": "granian-winged-horse",
    "fr": "Cheval ailé granian",
    "en": "Granian Winged Horse",
    "rarete": "très rare",
    "image": "granian-winged-horse.webp",
    "description": "Le Granian bat des ailes et le château disparaît sous les nuages. Tu retrouves le vertige délicieux de ton premier décollage."
  },
  {
    "id": "demiguise",
    "fr": "Demiguise",
    "en": "Demiguise",
    "rarete": "très rare",
    "image": "demiguise.webp",
    "description": "Deux mains soyeuses apparaissent dans le vide, déjà prêtes à te rattraper. La Demiguise avait vu venir ta chute avant même ton premier faux pas."
  },
  {
    "id": "dragon",
    "fr": "Dragon",
    "en": "Dragon",
    "rarete": "très rare",
    "image": "dragon.webp",
    "description": "Le dragon entrouvre ses ailes sur un trésor jalousement gardé. Au milieu des pièces d’argent repose un objet sans valeur dont toi seul connais l’histoire."
  },
  {
    "id": "erumpent",
    "fr": "Éruptif",
    "en": "Erumpent",
    "rarete": "très rare",
    "image": "eruptif.webp",
    "description": "Une étincelle court le long de sa corne. L’Éruptif baisse la tête et, avec une délicatesse invraisemblable, pousse ta baguette jusqu’à tes doigts."
  },
  {
    "id": "hippogriff",
    "fr": "Hippogriffe",
    "en": "Hippogriff",
    "rarete": "très rare",
    "image": "hippogriffe.webp",
    "description": "Tu t’inclines devant l’Hippogriffe. Le temps s’étire jusqu’à ce qu’à son tour il courbe la nuque, et tu sens ce que vaut une confiance librement accordée."
  },
  {
    "id": "kelpie",
    "fr": "Kelpy",
    "en": "Kelpie",
    "rarete": "très rare",
    "image": "kelpie.webp",
    "description": "Une crinière d’algues remonte du fond du loch. À ton appel, le Kelpy abandonne le large et vient briser le reflet qui te retenait au bord de l’eau."
  },
  {
    "id": "unicorn",
    "fr": "Licorne",
    "en": "Unicorn",
    "rarete": "très rare",
    "image": "licorne.webp",
    "description": "Sa corne effleure le givre qui gagne ta manche. Dans le silence de la clairière, tu entends distinctement le premier battement de ton cœur apaisé."
  },
  {
    "id": "niffler",
    "fr": "Niffleur",
    "en": "Niffler",
    "rarete": "très rare",
    "image": "niffler.webp",
    "description": "Le Niffleur fouille sa poche et en sort une petite pièce cabossée. Tu l’avais gardée du premier salaire avec lequel tu avais pu faire un cadeau."
  },
  {
    "id": "occamy",
    "fr": "Occamy",
    "en": "Occamy",
    "rarete": "très rare",
    "image": "occamy.webp",
    "description": "L’Occamy tient d’abord dans le creux de ta main. Quand tu ouvres les doigts, il grandit jusqu’à remplir de ses ailes la salle où tu te sentais si petit."
  },
  {
    "id": "runespoor",
    "fr": "Runespoor",
    "en": "Runespoor",
    "rarete": "très rare",
    "image": "runespoor.webp",
    "description": "Trois têtes se penchent sur ton souvenir. L’une observe ce qui s’est passé, l’autre ce qui aurait pu être. La dernière te regarde, toi, aujourd’hui."
  },
  {
    "id": "fire-dwelling-salamander",
    "fr": "Salamandre des flammes",
    "en": "Fire-dwelling Salamander",
    "rarete": "très rare",
    "image": "fire-dwelling-salamander.webp",
    "description": "Une salamandre danse parmi les braises de la cheminée éteinte. Tu souffles sur elle et le feu reprend, avec toutes les voix qui l’entouraient jadis."
  },
  {
    "id": "thestral",
    "fr": "Sombral",
    "en": "Thestral",
    "rarete": "très rare",
    "image": "sombral.webp",
    "description": "Le Sombral plie ses ailes et s’agenouille à tes côtés. Tu prononces un nom que tu évitais depuis longtemps. Cette fois, le souvenir qui vient est heureux."
  },
  {
    "id": "thunderbird",
    "fr": "Oiseau-Tonnerre",
    "en": "Thunderbird",
    "rarete": "exceptionnel",
    "image": "thunderbird.webp",
    "description": "Un éclair découpe le ciel au-dessus des tours. Dans le battement des ailes de l’Oiseau-Tonnerre, tu retrouves le bruit de vos courses sous l’orage et cette main qui refusait de lâcher la tienne."
  },
  {
    "id": "phoenix",
    "fr": "Phénix",
    "en": "Phoenix",
    "rarete": "exceptionnel",
    "image": "phoenix.webp",
    "description": "Une braise roule hors des cendres. Tu tends la main pour l’abriter du vent. Lorsque le Phénix ouvre les ailes, c’est toi qui te trouves à l’abri."
  },
  {
    "id": "qilin",
    "fr": "Qilin",
    "en": "Qilin",
    "rarete": "exceptionnel",
    "image": "qilin.webp",
    "description": "Le Qilin s’approche à petits pas. Son regard s’attarde sur un souvenir que tu jugeais insignifiant, le jour où tu as fait preuve de bonté sans que personne ne le sache."
  },
  {
    "id": "horned-serpent",
    "fr": "Serpent cornu",
    "en": "Horned Serpent",
    "rarete": "exceptionnel",
    "image": "horned-serpent.webp",
    "description": "Sous les eaux du lac, une pierre s’allume au front du Serpent cornu. Tu lui confies tout bas la question qui te hante. Dans sa lumière, tu trouves enfin le courage d’écouter la réponse."
  },
  {
    "id": "zouwu",
    "fr": "Zouwu",
    "en": "Zouwu",
    "rarete": "exceptionnel",
    "image": "zouwu.webp",
    "description": "Le Zouwu bondit et l’espace se plisse sous ses pattes. Un seul pas te sépare désormais de la cuisine où quelqu’un vient de rire. Tu avais traversé des années pour retrouver cette seconde."
  }
];
  function tirageDemo(rng) {
    var p = rng() * 100;
    var k = p < 75 ? 'commun' : p < 95 ? 'inhabituel' : p < 99 ? 'très rare' : 'exceptionnel';
    var liste = FORMES.filter(function (x) { return x.rarete === k; });
    return liste[Math.floor(rng() * liste.length)];
  }
  function PATLIST(actuel) {
    var o = FORMES.map(function (x) { return [x.fr, x.fr + ' (' + x.rarete + ')', RAR[x.rarete][1]]; });
    o.sort(function(a,b){return a[0].localeCompare(b[0], 'fr');});
    if (actuel && !o.some(function (x) { return x[0] === actuel; })) o.unshift([actuel, actuel + ' (valeur actuelle)']);
    return o;
  }
  function formeDe(f) {
    return FORMES.find(function(x){ return x.fr === f.patronus; });
  }
  function patImg(f) {
    var x = formeDe(f);
    return x ? BASE + 'img/patronus/' + x.image : '';
  }
  /* Son du Patronus (synthétisé dans le navigateur) et traînée de particules bleues. */
  var AC = null, MG = null, SCH = null, muet = false;
  try { muet = localStorage.getItem('rvf_son') === '0'; } catch (e) {}
  function aud() { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); MG = AC.createGain(); MG.gain.value = muet ? 0 : 0.55; MG.connect(AC.destination); } if (AC.state === 'suspended') AC.resume(); return AC; }
  function chargeStart() { var a = aud(); if (!a || SCH) return; var t = a.currentTime, g = a.createGain(), f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.25);
    var o1 = a.createOscillator(), o2 = a.createOscillator(), lf = a.createOscillator(), lg = a.createGain(); o1.type = 'sine'; o2.type = 'triangle'; o1.frequency.value = 110; o2.frequency.value = 165; lf.frequency.value = 5; lg.gain.value = 0.02; lf.connect(lg); lg.connect(g.gain);
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(MG); o1.start(); o2.start(); lf.start(); SCH = { o1: o1, o2: o2, lf: lf, g: g, f: f }; }
  function chargeUpdate(p) { if (!SCH) return; var t = AC.currentTime; SCH.o1.frequency.setTargetAtTime(110 + p * 330, t, 0.06); SCH.o2.frequency.setTargetAtTime(165 + p * 500, t, 0.06); SCH.f.frequency.setTargetAtTime(500 + p * 4000, t, 0.06); SCH.g.gain.setTargetAtTime(0.06 + p * 0.16, t, 0.06); SCH.lf.frequency.setTargetAtTime(5 + p * 16, t, 0.06); }
  function chargeStop() { var c = SCH; if (!c) return; SCH = null; var t = AC.currentTime; c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0.0001, t, 0.08); setTimeout(function () { try { c.o1.stop(); c.o2.stop(); c.lf.stop(); } catch (e) {} }, 600); }
  function cloche(f, t0, d, v) { var t = AC.currentTime + t0, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(MG); o.start(t); o.stop(t + d + 0.1); }
  function sonExplosion() { var a = aud(); if (!a) return; var t = a.currentTime, i;
    var o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(32, t + 1.2); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); o.connect(g); g.connect(MG); o.start(t); o.stop(t + 1.6);
    var n = a.createBuffer(1, a.sampleRate * 1.6, a.sampleRate), d = n.getChannelData(0); for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var s = a.createBufferSource(), bp = a.createBiquadFilter(), ng = a.createGain(); s.buffer = n; bp.type = 'bandpass'; bp.Q.value = 0.9; bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(6000, t + 1.3); ng.gain.setValueAtTime(0.0001, t); ng.gain.exponentialRampToValueAtTime(0.35, t + 0.15); ng.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); s.connect(bp); bp.connect(ng); ng.connect(MG); s.start(t);
    for (i = 0; i < 14; i++) cloche(1400 + Math.random() * 2800, 0.05 + Math.random() * 1.1, 0.5, 0.05); }
  function sonRevelation() { var a = aud(); if (!a) return; var t = a.currentTime;
    [392, 523.25, 659.25, 783.99].forEach(function (f, i) { var o = a.createOscillator(), g = a.createGain(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 1.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 6); o.connect(g); g.connect(MG); o.start(t); o.stop(t + 6.2); });
    [784, 987.77, 1318.5, 1568, 1975.5].forEach(function (f, i) { cloche(f, 0.2 + i * 0.28, 2.4, 0.12); }); }
  function sonBtn(f) { if (patBloque(f)) return ''; return '<button type="button" data-a="patson" aria-label="Activer ou couper le son" style="position:absolute;right:64px;top:122px;z-index:60;padding:8px 14px;border:1px solid rgba(143,211,255,.35);border-radius:999px;background:rgba(6,14,22,.6);font:600 10.5px Montserrat,sans-serif;letter-spacing:.18em;color:#bfe6ff">' + (muet ? 'SON : NON' : 'SON : OUI') + '</button>'; }
  var TR = { c: null, P: [], l: null, raf: 0 };
  function traine(e) {
    var pim = S.page === 'patronus' && document.getElementById('rvp-img');
    if (pim && root) { var rr = root.getBoundingClientRect(), dx = (e.clientX - rr.left) / rr.width, dy = (e.clientY - rr.top) / rr.height;
      if (dx > 0.49 && dx < 1 && dy > 0.1 && dy < 0.95) { var kx = Math.max(-1, Math.min(1, (dx - 0.745) / 0.26)), ky = Math.max(-1, Math.min(1, (dy - 0.5) / 0.4)); pim.style.transform = 'translate(' + (kx * 34).toFixed(1) + 'px,' + (ky * 24).toFixed(1) + 'px) rotate(' + (kx * 2.2).toFixed(2) + 'deg) scale(1.025)'; } else pim.style.transform = 'none'; }
    if (S.page !== 'patronus' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { TR.l = null; return; }
    if (!TR.c) { TR.c = document.createElement('canvas'); TR.c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:99998'; document.body.appendChild(TR.c); }
    var c = TR.c; if (c.width !== window.innerWidth || c.height !== window.innerHeight) { c.width = window.innerWidth; c.height = window.innerHeight; }
    var x = e.clientX, y = e.clientY, L = TR.l, i;
    if (L) { var d = Math.hypot(x - L[0], y - L[1]), n = Math.min(8, 1 + (d / 6 | 0)); for (i = 0; i < n; i++) { var t = Math.random(); TR.P.push({ x: L[0] + (x - L[0]) * t, y: L[1] + (y - L[1]) * t, vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.5) * 0.9 + 0.15, r: 1 + Math.random() * 2.6, l: 1, s: 0.012 + Math.random() * 0.018 }); } }
    TR.l = [x, y];
    if (!TR.raf) { var boucle = function () { var cx = c.getContext('2d'); cx.clearRect(0, 0, c.width, c.height); cx.globalCompositeOperation = 'lighter'; TR.P = TR.P.filter(function (p) { return p.l > 0; });
      TR.P.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.l -= p.s; var a = Math.max(p.l, 0), g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5); g.addColorStop(0, 'rgba(190,230,255,' + a + ')'); g.addColorStop(0.3, 'rgba(90,170,255,' + a * 0.55 + ')'); g.addColorStop(1, 'rgba(40,100,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r * 5, 0, 7); cx.fill(); });
      TR.raf = TR.P.length ? requestAnimationFrame(boucle) : 0; }; TR.raf = requestAnimationFrame(boucle); } }
  function invoquerPatronus() {
    var P = S.pat; if (P.envoi) return;
    P.envoi = true; P.err = ''; P.phase = 'anim'; P.pw = 0; sonExplosion(); render();
    var t0 = Date.now(), reel = S.fiche.patronus_info && S.fiche.patronus_info.choisi;
    var attente = new Promise(function(ok){ P.passer = ok; });
    (reel ? Promise.resolve() : appel('POST', '/moi/patronus', {})
      .then(function () { P.le = new Date().toISOString(); P.copied = false; return appel('GET', '/fiche?uid=' + S.fiche.uid).then(avecAdjectifs).then(function (nf) { S.fiche = nf; }); }))
      .then(function () { return Promise.race([attente,new Promise(function(ok){setTimeout(ok,Math.max(0,15000-(Date.now()-t0)));})]); })
      .catch(function (e) { P.err = e.message; })
      .then(function () { P.passer = null; P.envoi = false; P.phase = ''; if (!P.err) sonRevelation(); render(); });
  }
  function dateLong(iso) { if (!iso) return ''; var d = new Date(iso); if (isNaN(d)) return ''; return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }); }
  function bbPatronus(f) {
    var info = f.patronus_info || {}, d = dateLong(info.le || (S.pat && S.pat.le)), nom = ((f.prenom || '') + ' ' + (f.nom || '')).trim();
    return '[quote="✦ Patronus invoqué"][b][color=#6fb0cf]' + String(f.patronus).toUpperCase() + '[/color][/b] · ' + (info.rarete || 'commun') + (info.en ? '\n[i]' + info.en + '[/i]' : '') + (formeDe(f) ? '\n' + formeDe(f).description : '') + (d ? '\nInvoqué le ' + d : '') + '\n[size=11]Patronus de ' + nom + '[/size][/quote]';
  }
  function patronus(f) {
    if (patBloque(f)) return patronusVerrouille(f);
    var P = S.pat = S.pat || { phase: '', err: '', envoi: false };
    var info = f.patronus_info || {}, fond = 'position:absolute;inset:0;background:radial-gradient(ellipse 55% 45% at 50% 42%,rgba(111,176,207,.22),transparent 70%),radial-gradient(ellipse at 50% 100%,rgba(30,60,90,.55),transparent 60%)';
    if (P.phase === 'anim') {
      var bu = '', n = 28, i;
      for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, R = 260 + (i % 4) * 90; bu += '<span class="rvp-burst" style="--x:' + Math.round(Math.cos(a) * R) + 'px;--y:' + Math.round(Math.sin(a) * R) + 'px;animation-delay:' + ((i % 5) * 0.05).toFixed(2) + 's"></span>'; }
      return '<div style="' + fond + '"></div><div class="rvp-flash"></div><div class="rvp-shock"></div><div class="rvp-shock" style="animation-delay:.2s"></div><div class="rvp-shock" style="animation-delay:.4s"></div>' + bu +
        '<div class="ci rise" style="position:absolute;left:0;right:0;top:230px;text-align:center;font-size:24px;letter-spacing:.3em;color:#e8f6ff;text-shadow:0 0 24px #8fd3ff">EXPECTO PATRONUM</div>' +
        '<div style="position:absolute;top:420px;left:300px;right:300px;text-align:center;font:italic 30px Georgia;color:#ddf3ff">' +
        ['Sur la rive du lac, un cerf d’argent traverse la nuit.', 'Dans les bois, une biche lumineuse attend que tu la suives.', 'À Poudlard, le fauteuil est vide. Une plume rouge et or frémit.', 'Garde ce souvenir encore un instant. Quelque chose approche.'].map(function(t,i){
          return '<div style="position:absolute;width:100%;opacity:0;animation:rvp-vers 3.75s '+(i*3.75)+'s both">'+t+'</div>';
        }).join('') + '</div><button class="bt" data-a="patskip" style="position:absolute;top:635px;left:50%;transform:translateX(-50%)">Passer</button>';
    }
    if (info.choisi && f.patronus) {
      var dPat = dateLong(info.le || P.le), rk = RAR[info.rarete] ? info.rarete : 'commun', r = RAR[rk], im = patImg(f), forme = formeDe(f), DEG = PN[rk] * 3.6;
      var imgbloc = im
        ? '<div id="rvp-img" style="position:absolute;left:1190px;top:400px;width:520px;height:520px;margin:-260px 0 0 -260px;transition:transform .35s cubic-bezier(.2,.7,.2,1);will-change:transform"><div class="rvp-mat" style="position:absolute;inset:0;background:none"><img src="' + im + '" alt="Patronus : ' + esc(f.patronus) + '" style="width:100%;height:100%;object-fit:contain;filter:none"></div></div>'
        : '<div class="rvp-mat" style="position:absolute;left:1190px;top:400px;width:300px;height:300px;margin:-150px 0 0 -150px"></div>';
      return '<div style="' + fond + '"></div>' + imgbloc + '<section class="rise" style="position:absolute;left:96px;top:150px;width:720px">' +
        '<div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.24em;color:#8fd3ff"><span class="dm" style="background:#8fd3ff"></span>TU AS DÉCOUVERT TON PATRONUS</div>' +
        '<div class="ci" style="margin-top:10px;font-size:' + (f.patronus.length <= 8 ? 104 : f.patronus.length <= 12 ? 84 : f.patronus.length <= 18 ? 64 : 50) + 'px;line-height:1.02;letter-spacing:.05em;color:#f4efe0;text-shadow:0 0 40px rgba(120,200,255,.55)">' + f.patronus.toUpperCase().split('').map(function (c, i) { return '<span class="rvp-ltr" style="animation-delay:' + (0.15 + i * 0.09).toFixed(2) + 's">' + (c === ' ' ? '&nbsp;' : esc(c)) + '</span>'; }).join('') + '</div>' +
        (info.en ? '<div class="rise" style="animation-delay:1.1s;margin-top:10px;display:flex;align-items:center;gap:14px"><span class="mo" style="font-size:10px;font-weight:700;letter-spacing:.2em;color:#4f7188;padding:3px 7px;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(143,211,255,.28)">EN</span><span class="ci" style="font-size:19px;letter-spacing:.38em;color:#9fd8f6;text-transform:uppercase;text-shadow:0 0 18px rgba(120,200,255,.45)">' + esc(info.en.replace(/\//g, ' / ')) + '</span><span style="flex:0 0 90px;height:1px;background:linear-gradient(90deg,rgba(143,211,255,.55),transparent)"></span></div>' : '') +
        '<div class="rise" style="animation-delay:1.3s;margin-top:24px;display:flex;align-items:center;gap:18px"><div style="flex:0 0 auto;width:78px;height:78px;border-radius:50%;box-sizing:border-box;padding:5px;background:conic-gradient(' + r[1] + ' 0deg ' + DEG + 'deg,rgba(255,255,255,.09) ' + DEG + 'deg 360deg);box-shadow:0 0 30px ' + r[1] + '33"><div class="ci" style="width:100%;height:100%;border-radius:50%;background:#0b1520;display:flex;align-items:center;justify-content:center;font-size:25px;color:#f4efe0">' + PN[rk] + '<span style="margin-left:1px;font-size:13px;opacity:.75">%</span></div></div>' +
        '<div><div class="ci" style="font-size:26px;letter-spacing:.14em;line-height:1;color:' + r[1] + ';text-shadow:0 0 22px ' + r[1] + '66">' + r[0] + '</div><div class="mo" style="margin-top:7px;font-size:10.5px;font-weight:600;letter-spacing:.2em;color:#7f9fb4">DES TIRAGES POUR CETTE RARETÉ</div></div></div>' +
        '<p class="gr rise" style="animation-delay:1.5s;margin:24px 0 0;max-width:600px;font-size:20px;line-height:1.55;color:#e2ecf3">' + esc(forme ? forme.description : 'Cette forme ancienne est conservée. Le staff peut en préciser le nom sans relancer le tirage.') + '</p>' +
        '<div class="rise" style="animation-delay:1.7s;margin-top:26px;display:flex;gap:40px"><div><div class="lb" style="color:#6f8ea3">Sort</div><div class="ci" style="margin-top:6px;font-size:17px;color:#f4efe0">Spero Patronum</div></div>' + (dPat ? '<div><div class="lb" style="color:#6f8ea3">Invoqué le</div><div class="ci" style="margin-top:6px;font-size:17px;color:#f4efe0">' + esc(dPat) + '</div></div>' : '') + '<div><div class="lb" style="color:#6f8ea3">Statut</div><div class="ci" style="margin-top:6px;font-size:17px;color:#f4efe0">Définitif</div></div></div>' +
        '<div class="rise" style="animation-delay:1.9s;margin-top:28px;display:flex;gap:14px;flex-wrap:wrap"><button type="button" class="bt" data-a="patinv">Revoir l’invocation</button><button type="button" class="bt" data-a="patcopy">' + (P.copied ? '✓ Copié, à coller dans ton RP' : 'Copier pour un RP') + '</button><a href="#" class="bt" data-a="page" data-v="identite" style="background:transparent;color:#f4efe0;box-shadow:inset 0 0 0 1px rgba(143,211,255,.55)">Voir sur mon Identité</a></div></section>';
    }
    return '<div style="' + fond + '"></div><section class="rise" style="position:absolute;left:0;right:0;top:170px;text-align:center">' +
      '<div class="mo" style="font-size:11px;font-weight:700;letter-spacing:.24em;color:#a7c8dc">SPERO PATRONUM</div>' +
      '<div class="ci" style="margin-top:16px;font-size:56px;letter-spacing:.14em;color:#f4efe0">INVOQUE TON PATRONUS</div>' +
      '<p class="gr" style="margin:22px auto 0;max-width:640px;font-size:21px;line-height:1.6;color:#d8e6f0">Pense à ton souvenir le plus heureux, puis lève ta baguette. Le premier tirage fixe la forme de ton Patronus. Tu pourras ensuite le rappeler à volonté.</p>' +
      '<p style="margin:26px 0 0;font-size:14px;color:#8fa6b6">Clique sur l’orbe, maintiens quatre secondes, puis relâche.</p>' + '</section>' +
      '<button type="button" id="rvp-hold" data-a="patkey" aria-label="Invoquer mon Patronus (maintenir puis relâcher)" style="position:absolute;left:50%;top:560px;width:200px;height:200px;margin:-100px 0 0 -100px;padding:0;border:0;border-radius:50%;cursor:pointer;background:radial-gradient(circle,rgba(200,235,255,.32),rgba(80,170,230,.25) 45%,transparent 70%);box-shadow:0 0 30px rgba(120,200,255,.55);touch-action:none;-webkit-user-select:none;user-select:none"><span class="mo" id="rvp-lab" style="font-size:10px;font-weight:700;letter-spacing:.2em;color:#e8f6ff">MAINTIENS</span></button>' +
      [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<div class="rvp-orbit" style="--d:' + (6.5 + (i % 3) * 0.6) + 's;--r:' + (110 + i * 11) + 'px"><i></i></div>'; }).join('') +
      '<section style="position:absolute;left:0;right:0;top:700px;text-align:center">' +
      (P.err ? '<div role="alert" style="margin-top:20px;font-size:14px;color:#e8788a">' + esc(P.err) + '</div>' : '') + '</section>';
  }
  /* Orbe à maintenir : la jauge se met à jour directement dans le DOM (sans refaire l'écran). */
  var tient = null;
  function majOrbe(p) {
    var b = document.getElementById('rvp-hold'); if (!b) return;
    b.style.transform = 'scale(' + (1 + p * 0.35).toFixed(2) + ')'; b.style.boxShadow = '0 0 ' + Math.round(30 + p * 140) + 'px rgba(120,200,255,.55)';
    b.style.background = 'radial-gradient(circle,rgba(200,235,255,' + (0.32 + p * 0.55).toFixed(2) + '),rgba(80,170,230,.25) 45%,transparent 70%)';
    var l = document.getElementById('rvp-lab'); if (l) l.textContent = p >= 1 ? 'RELÂCHE' : 'MAINTIENS';
    [].forEach.call(stage.querySelectorAll('.rvp-orbit'), function (o, i) { o.style.setProperty('--d', (6.5 - p * 4.6 + (i % 3) * 0.6).toFixed(2) + 's'); o.style.opacity = p > 0.02 ? Math.min(1, 0.25 + p) : 0; });
  }
  function tenir(e) {
    var b = e.target.closest && e.target.closest('#rvp-hold'); if (!b || tient || (S.pat && S.pat.envoi)) return;
    chargeStart();
    tient = { p: 0, iv: setInterval(function () { tient.p = Math.min(1, tient.p + 0.01); chargeUpdate(tient.p); majOrbe(tient.p); }, 40) };
  }
  function lacher(e) {
    if (!tient) return;
    chargeStop(); clearInterval(tient.iv); var p = tient.p; tient = null;
    if (p >= 1 && e.type !== 'touchcancel' && e.type !== 'blur') invoquerPatronus(); else majOrbe(0);
  }
  function patronusVerrouille(f) {
    var s = patSort(f), prix = s ? fr(s.prix) : '';
    return '<section class="rise" style="animation-delay:.2s;position:absolute;left:0;right:0;top:150px;text-align:center">' +
      '<div style="margin:0 auto;width:120px;height:120px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(240,210,143,.16),rgba(255,255,255,.03) 70%);box-shadow:inset 0 0 0 1px rgba(217,179,106,.4)"><svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="#f0d28f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.2" fill="#f0d28f"/></svg></div>' +
      '<div class="ci" style="margin-top:26px;font-size:46px;letter-spacing:.14em;color:#f4efe0">PATRONUS</div><div class="mo" style="margin-top:10px;font-size:11px;font-weight:700;letter-spacing:.2em;color:#d9b36a">PAGE VERROUILLÉE</div>' +
      '<p style="margin:22px auto 0;max-width:620px;font-size:16px;line-height:1.6;color:#d8d2c3">Ton Patronus se révèle à celui qui sait l’invoquer. Cette page s’ouvrira dès que tu auras acheté le sort au Grimoire.</p></section>' +
      (s ? '<section class="rise" style="animation-delay:.4s;position:absolute;left:50%;top:508px;width:560px;margin-left:-280px;box-sizing:border-box;padding:18px 26px;border-radius:14px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(217,179,106,.3);display:flex;align-items:center;gap:20px"><div style="flex:1;min-width:0"><div class="ci" style="font-size:22px;color:#f4efe0">Spero Patronum</div><div class="mo" style="margin-top:5px;font-size:10.5px;font-weight:700;letter-spacing:.12em;color:#a39d8e">' + esc(String(s.famille || '').toUpperCase()) + (s.annee_min ? ' · ' + s.annee_min + 'E ANNÉE' : '') + '</div><div style="margin-top:8px;font-size:14px;line-height:1.5;color:#d8d2c3">' + esc(s.court || '') + '</div></div><div class="ci" style="font-size:30px;color:#f0d28f">' + prix + '<span style="margin-left:5px;font-size:14px">G</span></div></section>' : '') +
      '<section class="rise" style="animation-delay:.8s;position:absolute;left:64px;right:64px;bottom:28px;height:72px;display:flex;align-items:center;gap:30px;padding:0 30px;border-radius:16px;background:rgba(10,9,7,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)"><div style="flex:1"></div>' + bourseBloc(f, 0) + '<a href="#" class="bt" data-a="page" data-v="grimoire">Aller au Grimoire</a></section>';
  }
  function deco(nom, x, y, w, cl) { return '<img src="' + BASE + 'img/deco/' + nom + '.webp" alt="" class="' + (cl || '') + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;pointer-events:none;opacity:.92">'; }
  function historique(f) {
    var H = S.h, reg = f.registre || [], PAR = 6, MOIS = ['JANVIER', 'FÉVRIER', 'MARS', 'AVRIL', 'MAI', 'JUIN', 'JUILLET', 'AOÛT', 'SEPTEMBRE', 'OCTOBRE', 'NOVEMBRE', 'DÉCEMBRE'];
    var tout = reg.map(function (m) { return { k: m.type === 'achat' ? 'achat' : 'staff', le: m.le, titre: m.motif || (m.type === 'achat' ? 'Achat' : 'Correction du staff'), m: m.montant }; });
    (f.jalons || []).forEach(function (j) {
      var d = j.details || {};
      if (j.type === 'patronus') tout.push({ k: 'evt', ev: 'p', le: j.le, titre: 'Patronus invoqué', sub: [d.patronus, d.rarete].filter(Boolean).join(' · '), fin: 'Définitif' });
      else if (j.type === 'baguette') tout.push({ k: 'evt', ev: 'b', le: j.le, titre: 'Baguette choisie', sub: [d.bois, d.coeur, d.longueur ? d.longueur + ' cm' : '', d.souplesse].filter(Boolean).join(' · '), fin: 'Définitive' });
    });
    tout.sort(function (a, b) { return String(b.le).localeCompare(String(a.le)); });
    var achats = tout.filter(function (m) { return m.k === 'achat'; }), evts = tout.filter(function (m) { return m.k === 'evt'; });
    var depense = achats.reduce(function (a, m) { return a - m.m; }, 0), gagne = tout.filter(function (m) { return m.k !== 'evt' && m.m > 0; }).reduce(function (a, m) { return a + m.m; }, 0);
    var lst = tout.filter(function (m) { return H.f === 'all' || m.k === H.f; });
    var pages = Math.max(1, Math.ceil(lst.length / PAR)); H.pg = Math.min(H.pg, pages - 1);
    var vue = lst.slice(H.pg * PAR, H.pg * PAR + PAR);
    var chiffre = function (n, lib, col) { return '<div><div class="ci" style="font-size:40px;line-height:1;color:' + col + '">' + fr(n) + '</div><div class="lb" style="margin-top:8px;color:#c4bdac">' + lib + '</div></div>'; };
    var filtre = function (k, lib) { var on = H.f === k; return '<a href="#" data-a="hf" data-v="' + k + '" style="padding:9px 18px;border-radius:999px;font:700 11px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;background:' + (on ? 'rgba(217,179,106,.16)' : 'transparent') + ';color:' + (on ? '#f0d28f' : '#a39d8e') + '">' + lib + '</a>'; };
    var h = '<div class="rise" style="position:absolute;left:64px;top:140px;display:flex;gap:56px">' + chiffre(achats.length, 'achats', '#f4efe0') + chiffre(depense, 'gallions dépensés', '#e8788a') + chiffre(gagne, 'gallions reçus du staff', '#5fc4a0') + chiffre(evts.length, 'événements', '#6fb0cf') + '</div>' +
      '<div class="rise" style="animation-delay:.1s;position:absolute;right:64px;top:152px;display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(255,255,255,.04)">' + filtre('all', 'Tout') + filtre('achat', 'Achats') + filtre('staff', 'Staff') + filtre('evt', 'Événements') + '</div>';
    if (!vue.length) {
      h += '<div class="rise" style="position:absolute;left:64px;right:64px;top:300px;text-align:center;font-size:16px;color:#a39d8e">' + (tout.length ? 'Rien dans cette catégorie.' : 'Rien pour l’instant. Tes achats, les gallions accordés par le staff, ton Patronus et ta baguette apparaîtront ici.') + '</div>';
    }
    var mois = '';
    h += '<ul class="rise" style="animation-delay:.2s;list-style:none;margin:0;padding:0;position:absolute;left:64px;right:64px;top:240px;border-top:1px solid rgba(255,255,255,.1)">' + vue.map(function (m) {
      var d = new Date(m.le), ml = isNaN(d) ? '' : MOIS[d.getMonth()] + ' ' + d.getFullYear(), tete = ml && ml !== mois ? '<li style="padding:20px 18px 6px;font:700 11px Montserrat,sans-serif;letter-spacing:.22em;color:#c4bdac">' + ml + '</li>' : '';
      if (ml) mois = ml;
      var ev = m.k === 'evt', col = ev ? (m.ev === 'p' ? '#6fb0cf' : '#d9b36a') : (m.k === 'achat' ? '#d9b36a' : '#a39d8e');
      var bg = ev ? 'background:linear-gradient(90deg,' + (m.ev === 'p' ? 'rgba(111,176,207,.12)' : 'rgba(217,179,106,.13)') + ',rgba(0,0,0,0) 80%);box-shadow:inset 2px 0 0 ' + col : '';
      var jour = isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'Europe/Paris' });
      var droite = ev ? '<span class="ci" style="color:' + col + '">' + m.fin + '</span>' : '<span class="ci" style="color:' + (m.m < 0 ? '#e8788a' : '#5fc4a0') + '">' + (m.m < 0 ? '−' : '+') + fr(Math.abs(m.m)) + ' <small style="font-size:13px">G</small></span>';
      return tete + '<li style="display:grid;grid-template-columns:150px 28px 1fr 150px 150px;align-items:center;padding:12px 18px;min-height:40px;' + bg + '"><span style="font-size:13px;color:#a39d8e">' + esc(jour) + '</span>' +
        '<span aria-hidden="true" style="color:' + col + ';font-size:15px">' + (ev && m.ev === 'p' ? '✦' : m.k === 'staff' ? '◇' : '◆') + '</span>' +
        '<div style="min-width:0"><div class="gr" style="font-size:19px;color:#f4efe0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(m.titre) + '</div>' + (m.sub ? '<div style="margin-top:3px;font-size:13px;color:#a39d8e">' + esc(m.sub) + '</div>' : '') + '</div>' +
        '<span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.16em;color:' + col + '">' + (ev ? 'ÉVÉNEMENT' : m.k === 'achat' ? 'ACHAT' : 'STAFF') + '</span>' +
        '<span style="text-align:right;font-size:21px">' + droite + '</span></li>';
    }).join('') + '</ul>';
    if (pages > 1) {
      var btn = function (d, t, off) { return '<a href="#" data-a="hp" data-v="' + d + '" aria-label="' + t + '" style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(217,179,106,.4);color:' + (off ? '#4d493f' : '#f0d28f') + ';pointer-events:' + (off ? 'none' : 'auto') + '">' + (d < 0 ? '‹' : '›') + '</a>'; };
      h += '<div style="position:absolute;right:64px;bottom:28px;display:flex;align-items:center;gap:14px"><span class="mo" style="font-size:12px;font-weight:700;letter-spacing:.14em;color:#c4bdac">' + (H.pg + 1) + ' / ' + pages + '</span>' + btn(-1, 'Page précédente', H.pg === 0) + btn(1, 'Page suivante', H.pg >= pages - 1) + '</div>';
    }
    return h;
  }
  function bientot(titre) {
    return '<div class="rise" style="position:absolute;left:64px;right:64px;top:240px;text-align:center"><div class="ci" style="font-size:44px;color:#f4efe0">' + titre + '</div><p style="margin:16px 0 0;font-size:16px;color:#a39d8e">Cette page arrive bientôt.</p></div>';
  }

  /* ---------- Rendu ---------- */
  var SANGS = ['Sang-pur', 'Sang-mêlé', 'Né-moldu', 'Cracmol'], KARMAS = { heroique: 'Héroïque', bon: 'Bon', neutre: 'Neutre', mauvais: 'Mauvais', chaotique: 'Chaotique' };
  /* Staff : accorder ou retirer des sorts à un membre (routes /admin/fiches/:uid/sorts). */
  /* Gabarit commun des pages staff (même style que l'Historique) : chiffres clés, filtres à droite, filet, liste. */
  var STIN = 'padding:9px 16px;border:0;border-radius:999px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);color:#f4efe0;font:600 12px Montserrat,sans-serif;letter-spacing:.06em;outline:none;';
  function stChiffre(n, lib, col) { return '<div><div class="ci" style="font-size:40px;line-height:1;color:' + col + '">' + esc(String(n)) + '</div><div class="lb" style="margin-top:8px;color:#c4bdac">' + lib + '</div></div>'; }
  function stPastilles(items, cur, act) { return '<div style="display:flex;gap:4px;padding:3px;border-radius:999px;background:rgba(255,255,255,.04)">' + items.map(function (it) { var on = cur === it[0]; return '<a href="#" data-a="' + act + '" data-v="' + it[0] + '" style="padding:9px 18px;border-radius:999px;font:700 11px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;background:' + (on ? 'rgba(217,179,106,.16)' : 'transparent') + ';color:' + (on ? '#f0d28f' : '#a39d8e') + '">' + it[1] + '</a>'; }).join('') + '</div>'; }
  function stBouton(lib, data, kind) { var st = { g: 'background:#d9b36a;color:#17120a', o: 'box-shadow:inset 0 0 0 1px rgba(232,120,138,.7);color:#e8788a', n: 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);color:#e2dccd', c: 'background:#e8788a;color:#17120a' }[kind || 'g']; return '<a href="#" ' + data + ' style="display:inline-block;white-space:nowrap;padding:10px 20px;border-radius:999px;text-decoration:none;font:700 10.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;' + st + '">' + lib + '</a>'; }
  function stEntete(chiffres, droite, deco) {
    return '<div class="rise" style="position:absolute;left:64px;top:140px;display:flex;gap:56px;align-items:flex-start">' + chiffres + '</div>' + (deco || '') +
      '<div class="rise" style="animation-delay:.1s;position:absolute;right:64px;top:152px;display:flex;align-items:center;gap:14px">' + droite + '</div>';
  }
  function stPage(p, n, act) { return p > 1 ? '<div style="position:absolute;right:64px;bottom:28px;display:flex;align-items:center;gap:14px"><span class="mo" style="font-size:12px;font-weight:700;letter-spacing:.14em;color:#c4bdac">' + (n + 1) + ' / ' + p + '</span>' + [-1, 1].map(function (d) { var off = d < 0 ? n === 0 : n >= p - 1; return '<a href="#" data-a="' + (act || 'spp') + '" data-v="' + d + '" aria-label="' + (d < 0 ? 'Page précédente' : 'Page suivante') + '" style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(217,179,106,.4);color:' + (off ? '#4d493f' : '#f0d28f') + ';pointer-events:' + (off ? 'none' : 'auto') + '">' + (d < 0 ? '‹' : '›') + '</a>'; }).join('') + '</div>' : ''; }
  function sortsPage(f0) {
    var P = S.sp || (S.sp = { uid: f0.uid, q1: '', q2: '', yr: 0, conf: null, toast: '', f: null });
    var f = P.f, nomL = function (x) { return ((x.prenom || '') + ' ' + (x.nom || '')).trim() || x.pseudo || 'Sans nom'; };
    var liste = S.edList || [];
    var pick = '<select id="rvf-spk" style="' + STIN + 'max-width:330px">' + (liste.some(function (x) { return x.uid === P.uid; }) ? '' : '<option value="' + esc(P.uid) + '" selected>' + esc(f ? nomL(f) : 'Membre') + ' · n° ' + esc(P.uid) + '</option>') +
      liste.map(function (x) { return '<option value="' + esc(x.uid) + '"' + (x.uid === P.uid ? ' selected' : '') + '>' + esc(nomL(x)) + ' · n° ' + esc(x.uid) + '</option>'; }).join('') + '</select>';
    var plume = deco('plume', 660, 126, 40, 'rvf-plume');
    if (!f) return stEntete(stChiffre('…', 'SORTS MAÎTRISÉS', '#f4efe0'), pick) + '<div style="position:absolute;left:64px;right:64px;top:300px;text-align:center;color:#a39d8e">' + (P.err ? esc(P.err) : 'Chargement…') + '</div>';
    var PAR = 6, flt = P.flt || 'all', q = (P.q2 || '').toLowerCase();
    var G = f.grimoire.slice().sort(function (a, b) { return (a.etat === 'maitrise' ? 0 : 1) - (b.etat === 'maitrise' ? 0 : 1) || (a.annee_min || 9) - (b.annee_min || 9) || a.nom.localeCompare(b.nom, 'fr'); });
    var mait = G.filter(function (x) { return x.etat === 'maitrise'; }).length, acc = G.filter(function (x) { return x.etat !== 'verrouille'; }).length;
    var lst = G.filter(function (x) { return (flt === 'all' || (flt === 'own' ? x.etat === 'maitrise' : flt === 'lock' ? x.etat === 'verrouille' : x.etat !== 'maitrise' && x.etat !== 'verrouille')) && (!q || x.nom.toLowerCase().indexOf(q) >= 0) && (!P.yr || x.annee_min === P.yr); });
    var pages = Math.max(1, Math.ceil(lst.length / PAR)); P.pg = Math.min(P.pg || 0, pages - 1);
    var vue = lst.slice(P.pg * PAR, P.pg * PAR + PAR);
    var an = f.annee ? f.annee + 'e année' : 'hors cursus';
    var head = stEntete(stChiffre(mait, 'SORTS MAÎTRISÉS', '#f4efe0') + stChiffre(acc, 'ACCESSIBLES · ' + an.toUpperCase(), '#5fc4a0') + stChiffre(G.length, 'AU TOTAL', '#c4bdac'),
      stPastilles([['all', 'Tous'], ['own', 'Maîtrisés'], ['avail', 'Disponibles'], ['lock', 'Verrouillés']], flt, 'spf') + pick, plume);
    var barre = '<div style="position:absolute;left:64px;right:64px;top:240px;height:50px;border-top:1px solid rgba(255,255,255,.1);display:flex;align-items:center;gap:20px"><input id="rvf-sq2" value="' + esc(P.q2 || '') + '" placeholder="Chercher un sort…" style="' + STIN + 'width:260px;font-weight:400"><div style="display:flex;gap:6px">' +
      ['Toutes', '1re', '2e', '3e', '4e', '5e', '6e', '7e'].map(function (n, i) { return '<a href="#" data-a="spy" data-v="' + i + '" style="padding:6px 12px;border-radius:999px;text-decoration:none;font:600 12px Poppins,sans-serif;' + (P.yr === i ? 'background:rgba(217,179,106,.16);color:#f0d28f' : 'color:#a39d8e') + '">' + n + '</a>'; }).join('') + '</div></div>';
    var rows = vue.map(function (x) {
      var own = x.etat === 'maitrise', lock = x.etat === 'verrouille', tc = own ? '#d9b36a' : lock ? '#a39d8e' : '#5fc4a0', c = P.conf === x.id;
      var btn = own ? stBouton(c ? 'Confirmer le retrait' : 'Retirer', 'data-a="sprm" data-v="' + esc(x.id) + '"', c ? 'c' : 'o') : stBouton(lock ? 'Forcer' : 'Accorder', 'data-a="spadd" data-v="' + esc(x.id) + '" title="' + esc((x.manques || []).join(', ')) + '"', lock ? 'n' : 'g');
      return '<div style="display:grid;grid-template-columns:28px 1fr 190px 220px;align-items:center;padding:11px 18px;min-height:40px;' + (own ? 'background:linear-gradient(90deg,rgba(217,179,106,.1),rgba(0,0,0,0) 80%);box-shadow:inset 2px 0 0 #d9b36a' : '') + '"><span style="color:' + tc + '">' + (own ? '◆' : '◇') + '</span><div style="min-width:0"><div class="ci" style="font-size:19px;color:' + (lock ? '#a39d8e' : '#f4efe0') + '">' + esc(x.nom) + '</div><div style="margin-top:3px;font-size:13px;color:#a39d8e">' + esc(x.famille || '') + ' · ' + (x.annee_min ? x.annee_min + 'e année' : 'événement') + (x.prix != null ? ' · ' + x.prix + ' G' : '') + '</div></div>' +
        '<span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.16em;color:' + tc + '">' + (own ? 'MAÎTRISÉ' : lock ? 'VERROUILLÉ' : 'DISPONIBLE') + '</span><span style="text-align:right">' + btn + '</span></div>';
    }).join('') || '<p style="padding:30px 18px;color:#a39d8e;font-size:14px">Aucun sort ne correspond.</p>';
    return head + barre + '<div class="rise" style="animation-delay:.2s;position:absolute;left:64px;right:64px;top:296px;border-top:1px solid rgba(255,255,255,.06)">' + rows + '</div>' + stPage(pages, P.pg, 'spp') +
      (P.toast ? '<div class="rise" style="position:absolute;left:50%;bottom:40px;margin-left:-230px;width:460px;padding:14px 20px;border-radius:16px;box-sizing:border-box;background:rgba(28,23,16,.95);box-shadow:inset 0 0 0 1px rgba(217,179,106,.6),0 12px 34px rgba(0,0,0,.6);font-size:14px;color:' + (P.toastErr ? '#e8788a' : '#f0d28f') + ';text-align:center;z-index:9">' + esc(P.toast) + '</div>' : '');
  }
  function chargerSp(uid) {
    var P = S.sp; P.uid = uid; P.f = null; P.conf = null; P.err = ''; render();
    return appel('GET', '/fiche?uid=' + encodeURIComponent(uid)).then(function (nf) { if (S.sp.uid !== uid) return; P.f = nf; if (S.fiche && nf.uid === S.fiche.uid) S.fiche = nf; render(); }).catch(function (er) { P.err = er.message; render(); });
  }
  function ouvrirSorts() {
    if (!S.sp) S.sp = { uid: S.fiche.uid, q1: '', q2: '', yr: 0, conf: null, toast: '', f: null };
    if (!S.edList) appel('GET', '/admin/fiches').then(function (r) { S.edList = (r.fiches || []).sort(function (a, b) { return String((a.prenom || '') + (a.nom || '') + (a.pseudo || '')).localeCompare(String((b.prenom || '') + (b.nom || '') + (b.pseudo || '')), 'fr'); }); render(); }).catch(function () { /* liste facultative */ });
    chargerSp(S.sp.uid);
  }
  function actionSp(a, v) {
    var P = S.sp, f = P.f;
    var fin = function (msg, err) { P.toast = msg; P.toastErr = !!err; render(); clearTimeout(P.t); P.t = setTimeout(function () { P.toast = ''; render(); }, 3000); };
    var rafraichir = function () { return appel('GET', '/fiche?uid=' + encodeURIComponent(P.uid)).then(function (nf) { P.f = nf; if (S.fiche && nf.uid === S.fiche.uid) S.fiche = nf; }); };
    if (a === 'spm') { P.conf = null; chargerSp(+v); return; }
    if (a === 'spy') { P.yr = +v; P.pg = 0; render(); return; }
    if (a === 'spf') { P.flt = v; P.pg = 0; P.conf = null; render(); return; }
    if (a === 'spp') { P.pg = Math.max(0, (P.pg || 0) + (+v)); render(); return; }
    if (!f) return;
    var s = f.grimoire.filter(function (x) { return x.id === v; })[0]; if (!s) return;
    if (a === 'sprm') {
      if (P.conf !== v) { P.conf = v; render(); return; }
      P.conf = null;
      appel('DELETE', '/admin/fiches/' + P.uid + '/sorts/' + encodeURIComponent(v)).then(rafraichir).then(function () { fin(s.nom + ' retiré à ' + nomComplet(f) + '.'); }).catch(function (er) { fin(er.message, true); });
    } else if (a === 'spadd') {
      appel('POST', '/admin/fiches/' + P.uid + '/sorts', { sort: v, forcer: s.etat === 'verrouille' }).then(rafraichir).then(function () { fin(s.nom + (s.etat === 'verrouille' ? ' forcé pour ' : ' accordé à ') + nomComplet(f) + '.'); }).catch(function (er) { fin(er.message, true); });
    }
  }
  function editPage(f0) {
    var f = S.edF || f0, E = S.ed || {}, v = function (k) { var x = /^baguette_/.test(k) ? (f.baguette || {})[k.slice(9)] : f[k]; return x == null ? '' : x; };
    var liste0 = S.edList || [], nomL = function (x) { return ((x.prenom || '') + ' ' + (x.nom || '')).trim() || x.pseudo || 'Sans nom'; };
    var selecteur = '<select id="rvf-pick" style="' + STIN + 'max-width:330px">' +
      (liste0.some(function (x) { return x.uid === f.uid; }) ? '' : '<option value="' + esc(f.uid) + '" selected>' + esc(nomL(f)) + ' · n° ' + esc(f.uid) + '</option>') +
      liste0.map(function (x) { return '<option value="' + esc(x.uid) + '"' + (x.uid === f.uid ? ' selected' : '') + '>' + esc(nomL(x)) + (x.pseudo && x.pseudo !== nomL(x) ? ' (' + esc(x.pseudo) + ')' : '') + ' · n° ' + esc(x.uid) + '</option>'; }).join('') + '</select>';
    var champ = function (k, lib, w, ph) { return '<label style="grid-column:span ' + (w || 1) + '"><span class="lb" style="display:block;margin-bottom:6px;color:#c4bdac">' + lib + '</span><input name="' + k + '" value="' + esc(v(k)) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + ' style="' + CH + ';padding:10px 14px"></label>'; };
    var liste = function (k, lib, opts, vide) { return '<label><span class="lb" style="display:block;margin-bottom:6px;color:#c4bdac">' + lib + '</span><select name="' + k + '" style="' + CH + ';padding:10px 14px">' + (vide ? '<option value="">—</option>' : '') + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[2] ? ' style="color:' + o[2] + ';background:#17140e"' : '') + (String(v(k)) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; };
    var zone = function (k, lib, h) { return '<label style="grid-column:span 2"><span class="lb" style="display:block;margin-bottom:6px;color:#c4bdac">' + lib + '</span><textarea name="' + k + '" style="' + CH + ';padding:10px 14px;height:' + h + 'px;resize:none">' + esc(v(k)) + '</textarea></label>'; };
    var an = [[0, 'Hors cursus']].concat(ANNEES.map(function (a, i) { return [i + 1, a + ' année']; }));
    var fn = Object.keys(FONCTIONS).map(function (k) { return [k, k === 'aucun' ? 'Aucune' : FONCTIONS[k]]; });
    var g = grp(f), ann = f.annee ? f.annee + 'e' : 'Hors cursus';
    var crest = '<img src="' + CRESTS + g.crest + '" alt="' + esc(f.groupe || '') + '" style="height:84px;width:auto;margin:-6px 0 0 -24px">';
    var head = stEntete(stChiffre('n° ' + f.uid, 'MEMBRE', '#f4efe0') + stChiffre(ann, 'ANNÉE', '#c4bdac') + stChiffre(f.groupe || '—', 'MAISON', g.c || '#e8788a') + crest, selecteur + '<button type="submit" form="rvf-edit" class="bt">Enregistrer</button>');
    return head + '<section class="rise" style="position:absolute;left:64px;right:64px;top:236px;border-top:1px solid rgba(255,255,255,.1);padding-top:10px">' +
      '<form id="rvf-edit" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px 18px">' +
      champ('prenom', 'Prénom') + champ('nom', 'Nom') + champ('alias', 'Pseudo / nom d’usage') + champ('age', 'Âge') +
      liste('groupe', 'Maison / faction', Object.keys(GROUPES).map(function (k) { return [k, k]; }), true) + liste('sang', 'Sang', SANGS.map(function (k) { return [k, k]; }), true) + liste('fonction', 'Fonction', fn) + liste('annee', 'Année', an) +
      liste('karma', 'Karma', Object.keys(KARMAS).map(function (k) { return [k, KARMAS[k]]; }), true) + champ('allegeance', 'Allégeance') + champ('origine', 'Origine') + liste('patronus', 'Patronus', PATLIST(v('patronus')), true) +
      champ('baguette_bois', 'Baguette : bois') + champ('baguette_coeur', 'Baguette : cœur') + champ('baguette_longueur', 'Baguette : pouces') + champ('avatar_url', 'Avatar (lien)') + champ('presentation', 'Présentation (lien du sujet)') +
      '<div style="grid-column:span 3;align-self:end;min-height:38px;box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:4px 16px;border-radius:10px;background:rgba(111,176,207,.08);box-shadow:inset 0 0 0 1px rgba(111,176,207,.25)"><span style="flex:1;font-size:14px;color:#c9d6df">Tirage du Patronus : ' + ((f.patronus_info || {}).choisi ? 'déjà fait (' + esc(f.patronus || '') + ')' : 'pas encore fait') + '</span>' + ((f.patronus_info || {}).choisi ? stBouton(S.ed && S.ed.rc ? 'Confirmer : rouvrir' : 'Rouvrir le tirage', 'data-a="patrouvre"', 'o') : '') + '</div>' +
      champ('motivation', 'Motivation', 4) + zone('resume', 'Résumé', 96) + zone('citation', 'Citation', 96) +
      '<div style="grid-column:span 4;display:flex;gap:16px;align-items:center">' + (E.err ? '<span role="alert" style="font-size:13px;color:#e8788a">' + esc(E.err) + '</span>' : E.ok ? '<span style="font-size:13px;color:#5fc4a0">Fiche enregistrée.</span>' : '') + '</div></form></section>';
  }
  function staffPage() {
    var R = S.st || {}, erreur = R.err ? '<div role="alert" style="font-size:13px;color:#e8788a">' + esc(R.err) + '</div>' : '';
    var liste = S.edList || [], nomL = function (x) { return ((x.prenom || '') + ' ' + (x.nom || '')).trim() || x.pseudo || 'Sans nom'; };
    var flt = R.flt || 'all', q = (R.q || '').toLowerCase(), PAR = 5;
    var nbProv = liste.filter(function (x) { return x.acces === 'provisoire'; }).length, nbAucun = liste.filter(function (x) { return x.acces === 'aucun'; }).length;
    var lst = liste.filter(function (x) { return (flt === 'all' || (flt === 'prov' ? x.acces === 'provisoire' : x.acces === 'aucun')) && (!q || (nomL(x) + ' ' + (x.pseudo || '') + ' ' + x.uid).toLowerCase().indexOf(q) >= 0); });
    var pages = Math.max(1, Math.ceil(lst.length / PAR)); R.pg = Math.min(R.pg || 0, pages - 1);
    var ETAT = { actif: ['ACTIF', '#5fc4a0'], provisoire: ['PROVISOIRE', '#d9b36a'], aucun: ['SANS MOT DE PASSE', '#a39d8e'] };
    var rows = lst.slice(R.pg * PAR, R.pg * PAR + PAR).map(function (x) {
      var et = ETAT[x.acces] || ETAT.aucun, c = R.conf === String(x.uid), dc = x.derniere_connexion ? dateLong(x.derniere_connexion) : '';
      var sub = 'n° ' + esc(x.uid) + (x.acces === 'aucun' ? ' · jamais connecté' : dc ? ' · dernière connexion ' + esc(dc) : x.acces === 'provisoire' ? ' · jamais connecté' : '');
      var btn = c ? stBouton('Confirmer', 'data-a="stg" data-v="' + esc(x.uid) + '"', 'c') : stBouton(x.acces === 'aucun' ? 'Créer le mot de passe' : 'Nouveau mot de passe', 'data-a="stg" data-v="' + esc(x.uid) + '"', x.acces === 'aucun' ? 'g' : 'n');
      return '<div style="display:grid;grid-template-columns:28px 1fr 210px 260px;align-items:center;padding:11px 18px;min-height:40px"><span style="color:' + et[1] + '">◆</span><div style="min-width:0"><div class="ci" style="font-size:19px;color:#f4efe0">' + esc(nomL(x)) + '</div><div style="margin-top:3px;font-size:13px;color:#a39d8e">' + sub + '</div></div><span class="mo" style="font-size:10.5px;font-weight:700;letter-spacing:.16em;color:' + et[1] + '">' + et[0] + '</span><span style="text-align:right">' + btn + '</span></div>';
    }).join('') || '<p style="padding:24px 18px;color:#a39d8e;font-size:14px">' + (S.edList ? 'Aucun membre.' : 'Chargement…') + '</p>';
    var res = R.mdp ? '<div class="rise" style="position:absolute;left:64px;bottom:24px;width:620px;padding:16px 20px;border-radius:12px;box-sizing:border-box;background:rgba(28,23,16,.96);box-shadow:inset 0 0 0 1px rgba(217,179,106,.45),0 12px 34px rgba(0,0,0,.6);z-index:4"><div class="lb" style="color:#c4bdac">Mot de passe provisoire' + (R.pseudo ? ' · ' + esc(R.pseudo) : '') + '</div><div class="ci" style="margin-top:6px;font-size:24px;letter-spacing:.08em;color:#f0d28f;word-break:break-all">' + esc(R.mdp) + '</div><div style="margin-top:8px;font-size:13px;line-height:1.5;color:#cfc9ba">Donne-le au membre : il le remplace à sa première connexion, et ses sessions ouvertes sont fermées.' + (R.cree ? ' Une fiche vide a été créée : pense à vérifier son année.' : '') + '</div><div style="margin-top:12px">' + stBouton(R.copie ? 'Copié ✓' : 'Copier', 'data-a="stc"', 'g') + '</div></div>' : '';
    var autre = '<form id="rvf-staff" style="display:flex;align-items:center;gap:12px;padding:14px 18px"><span class="lb" style="color:#c4bdac;margin:0 6px 0 0">Autre membre</span><input name="uid" inputmode="numeric" placeholder="N° du membre (/uN)" value="' + esc(R.uid || '') + '" style="' + STIN + 'width:190px;font-weight:400"><input name="presentation" placeholder="Lien de la présentation (ex. /t83-nom)" autocomplete="off" style="' + STIN + 'width:300px;font-weight:400"><input type="hidden" name="mdp" value=""><button type="submit" class="bt" style="padding:11px 22px">Créer le mot de passe</button>' + erreur + '</form>';
    var head = stEntete(stChiffre(liste.length || '…', 'FICHES', '#f4efe0') + stChiffre(nbProv, 'MOTS DE PASSE PROVISOIRES', '#d9b36a') + stChiffre(nbAucun, 'SANS MOT DE PASSE', '#c4bdac'),
      '<input id="rvf-stq" value="' + esc(R.q || '') + '" placeholder="Chercher…" style="' + STIN + 'width:180px;font-weight:400">' + stPastilles([['all', 'Tous'], ['prov', 'Provisoires'], ['aucun', 'Sans mot de passe']], flt, 'stf'), deco('plume', 760, 126, 40, 'rvf-plume'));
    return head + '<div class="rise" style="animation-delay:.2s;position:absolute;left:64px;right:64px;top:240px;border-top:1px solid rgba(255,255,255,.1)">' + autre + '<div style="border-top:1px solid rgba(255,255,255,.06)">' + rows + '</div></div>' + stPage(pages, R.pg || 0, 'stp') + res;
  }
  /* ---------- Boutique : compte à rebours avant l'ouverture du 25 décembre ---------- */
  var OUVERTURE = Date.parse('2026-12-25T00:00:00+01:00');
  var ECHOPPES = [['Vitrine de Noël', 'LE 25 SEULEMENT'], ['Fleury & Bott', 'SORTILÈGES'], ['Weasley, Farces', 'FARCES'], ['La Ménagerie', 'COMPAGNONS'], ['L’Apothicaire', 'POTIONS'], ['Le Registre', 'PERSONNAGE EN PLUS'], ['Le Comptoir', 'SERVICES']];
  function reste() {
    var ms = Math.max(0, OUVERTURE - Date.now()), d = Math.floor(ms / 864e5); ms -= d * 864e5;
    var h = Math.floor(ms / 36e5); ms -= h * 36e5; var m = Math.floor(ms / 6e4), s = Math.floor((ms - m * 6e4) / 1000);
    var p = function (n) { return String(n).padStart(2, '0'); };
    return [[p(d), 'JOURS'], [p(h), 'HEURES'], [p(m), 'MINUTES'], [p(s), 'SECONDES']];
  }
  function boutiqueOuverture(f) {
    var tuiles = reste().map(function (c, i) { return '<div style="width:112px;padding:16px 0 14px;border-radius:14px;background:rgba(10,9,7,.7);box-shadow:inset 0 0 0 1px rgba(217,179,106,.3)"><div class="ci" data-cd="' + i + '" style="font-size:44px;line-height:1;color:#f4efe0">' + c[0] + '</div><div class="mo" style="margin-top:8px;font-size:10px;font-weight:700;letter-spacing:.22em;color:#d9b36a">' + c[1] + '</div></div>'; }).join('');
    var neige = ''; for (var i = 0; i < 40; i++) { var sz = 1.5 + (i * 7 % 5) * .6; neige += '<span class="rvf-fl" style="left:' + ((i * 29) % 100) + '%;width:' + sz + 'px;height:' + sz + 'px;opacity:' + (.25 + (i % 4) * .12) + ';animation-duration:' + (9 + (i * 13) % 11) + 's;animation-delay:-' + ((i * 17) % 19) + 's"></span>'; }
    var fond = '<div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse 60% 55% at 50% 38%,rgba(11,10,8,.35),rgba(11,10,8,.9) 75%),linear-gradient(0deg,#0b0a08 4%,transparent 45%),url(' + CRESTS.replace('ecussons/', 'lieux/') + 'poudlard-nuit.jpg) 50% 30%/cover"></div><div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;overflow:hidden">' + neige + '</div>';
    var shops = ECHOPPES.map(function (e, i) { return '<div style="padding:16px 12px 14px;border-radius:14px;text-align:center;background:rgba(12,11,8,.72);box-shadow:inset 0 0 0 1px ' + (i === 0 ? 'rgba(240,210,143,.45)' : 'rgba(255,255,255,.08)') + '"><div class="gr" style="font-size:15px;line-height:1.2;color:#e8e4d8">' + esc(e[0]) + '</div><div class="mo" style="margin-top:6px;font-size:9.5px;font-weight:700;letter-spacing:.16em;color:' + (i === 0 ? '#f0d28f' : '#a39d8e') + '">' + e[1] + '</div></div>'; }).join('');
    return fond + '<section class="rise" style="position:absolute;left:0;right:0;top:130px;text-align:center"><div class="mo" style="display:inline-flex;align-items:center;gap:12px;font-size:10.5px;font-weight:700;letter-spacing:.3em;color:#d9b36a"><span style="width:50px;height:1px;background:rgba(217,179,106,.5)"></span>LES VOLETS SONT ENCORE BAISSÉS<span style="width:50px;height:1px;background:rgba(217,179,106,.5)"></span></div>' +
      '<h1 class="ci" style="margin:18px 0 0;font-size:60px;font-weight:500;line-height:1.02;letter-spacing:.06em;color:#f4efe0">OUVERTURE<br><span style="color:#f0d28f">LE 25 DÉCEMBRE</span></h1>' +
      '<p class="gr" style="margin:18px auto 0;max-width:560px;font-style:italic;font-size:19px;line-height:1.5;color:#d8d2c2">La boutique de ta fiche technique ouvre le jour de Noël. D’ici là, chaque hibou que tu écris remplit ta bourse.</p>' +
      '<div style="display:flex;justify-content:center;gap:18px;margin-top:30px">' + tuiles + '</div></section>' +
      '<section style="position:absolute;left:64px;right:64px;top:512px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:12px">' + shops + '</section>' +
      '<footer style="position:absolute;left:64px;right:64px;bottom:34px;display:flex;align-items:center;gap:16px;padding:16px 24px;border-radius:14px;background:rgba(10,9,7,.82);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)">' + bourseBloc(f, 1) + '<div style="margin-left:8px"><div class="gr" style="font-size:18px;color:#f4efe0">Ta bourse d’aujourd’hui. Elle grossit à chaque hibou que tu écris.</div></div></footer>';
  }
  var minuteur = null;
  function tic() {
    var cases = root ? root.querySelectorAll('[data-cd]') : [];
    if (!cases.length) { clearInterval(minuteur); minuteur = null; return; }
    var r = reste(); for (var i = 0; i < cases.length; i++) cases[i].textContent = r[+cases[i].getAttribute('data-cd')][0];
  }
  function ecran() {
    var f = S.fiche;
    if (S.charge) return '<div class="rvf-msg" style="position:absolute;inset:0;padding-top:150px"><img src="' + BASE + 'img/deco/sablier.webp" alt="" class="rvf-sab" style="display:block;margin:0 auto 24px;width:280px;height:280px;pointer-events:none">Chargement de la fiche…</div>';
    if (S.login) return connexion();
    if (!f && estStaffUi()) return '<div class="rise" style="position:absolute;left:64px;top:30px;display:flex;align-items:center;gap:18px"><span class="ci" style="font-size:26px;letter-spacing:.3em;color:#f4efe0">REVELIO</span><span class="mo" style="font-size:11px;font-weight:700;letter-spacing:.24em;color:#d9b36a">ACCÈS STAFF</span></div>' + staffPage();
    if (!f) return '<div class="rvf-msg" style="position:absolute;inset:0;padding-top:340px">' + esc(S.erreur || 'Fiche introuvable.') + '</div>';
    var contenu = S.page === 'identite' ? identite(f) : S.page === 'grimoire' ? deco('livre', 770, 118, 230) + grimoire(f) : S.page === 'historique' ? deco('plume', 900, 126, 40, 'rvf-plume') + historique(f) : S.page === 'inventaire' ? inventaire(f) : S.page === 'baguette' ? baguette(f) : S.page === 'patronus' ? patronus(f) + sonBtn(f) : S.page === 'staff' ? staffPage() : S.page === 'sorts' ? sortsPage(f) : S.page === 'edit' ? editPage(f) : S.page === 'boutique' && Date.now() < OUVERTURE ? boutiqueOuverture(f) : bientot(PAGES.filter(function (p) { return p[0] === S.page; })[0][1]);
    if (bgOuvert(f) && !estStaffUi()) {
      if (!S.bg) bgInit(f);
      return entete(f) + '<div class="rise" style="position:absolute;left:64px;right:64px;top:62px;padding:14px 4px;border-bottom:1px solid rgba(217,179,106,.18);font-size:14px;color:#e2dccd"><span class="mo" style="margin-right:12px;font-size:10.5px;font-weight:700;letter-spacing:.16em;color:#d9b36a">PREMIÈRE CONNEXION</span>Choisis ta baguette pour ouvrir ta fiche technique. Ce choix est définitif.</div>' + baguette(f);
    }
    return entete(f) + menu(f) + contenu;
  }
  /* ---------- Page de connexion ---------- */
  var CH = 'width:100%;box-sizing:border-box;padding:14px 18px;border:0;border-radius:10px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(217,179,106,.3);color:#f4efe0;font:400 14px Poppins,sans-serif;outline:0';
  function membreForum() { try { var u = window._userdata; return u && +u.user_id > 0 ? { uid: +u.user_id, pseudo: u.username || '' } : null; } catch (e) { return null; } }
  function connexion() {
    var L = S.lia, mode = S.mode, mf = membreForum(), erreur = S.erreur ? '<div role="alert" style="font-size:13px;line-height:1.5;color:#e8788a">' + esc(S.erreur) + '</div>' : '';
    var onglet = function (m, lib) { var on = mode === m; return '<button type="button" class="ch" data-a="lm" data-v="' + m + '" style="flex:1;height:40px;border:0;border-radius:999px;font:700 11px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;' + (on ? 'background:rgba(217,179,106,.16);color:#f0d28f;box-shadow:inset 0 0 0 1px rgba(217,179,106,.5)' : 'background:transparent;color:#a39d8e') + '">' + lib + '</button>'; };
    var corps = '';
    if (mode === 'connexion') {
      corps = '<form id="rvf-login" style="display:flex;flex-direction:column;gap:14px">' +
        '<label class="lb" style="color:#c4bdac">Pseudo ou numéro de membre</label><input name="pseudo" value="' + esc(S.pseudo || (mf ? mf.pseudo : '')) + '" autocomplete="username" style="' + CH + '">' +
        '<label class="lb" style="color:#c4bdac;margin-top:4px">Mot de passe de la fiche</label><input name="mdp" type="password" autocomplete="current-password" style="' + CH + '">' +
        erreur + '<button type="submit" class="bt" style="justify-content:center;margin-top:6px">Ouvrir ma fiche</button>' +
        '<div style="font-size:12.5px;line-height:1.6;color:#8f897b">Ce mot de passe est propre à la fiche : ce n’est pas celui du forum. Pas encore de mot de passe, ou tu l’as oublié ? Passe par « Première visite ».</div></form>';
    } else if (mode === 'liaison') {
      var etape1 = '<form id="rvf-code" style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;gap:14px"><span class="ci" style="font-size:26px;color:' + (L.code ? '#8f897b' : '#f0d28f') + '">1</span><div><div class="gr" style="font-size:19px;color:#f4efe0">Demande ton code</div><div style="margin-top:4px;font-size:13px;line-height:1.55;color:#a39d8e">Il prouve que ce compte du forum est bien le tien.</div></div></div>' +
        '<input name="uid" inputmode="numeric" placeholder="Numéro de membre (le N de /uN dans ton profil)" value="' + esc(L.uid || (mf ? mf.uid : '')) + '" style="' + CH + '">' +
        (L.code ? '' : '<button type="submit" class="bt" style="justify-content:center">Obtenir mon code</button>') + '</form>';
      var etape2 = L.code ? '<div style="margin-top:22px;padding:18px 20px;border-radius:12px;background:rgba(217,179,106,.07);box-shadow:inset 0 0 0 1px rgba(217,179,106,.3)"><div class="lb" style="color:#c4bdac">Ton code · valable ' + (L.exp || 30) + ' min</div><div class="ci" style="margin-top:8px;font-size:30px;letter-spacing:.18em;color:#f0d28f">' + esc(L.code) + '</div><div style="margin-top:10px;font-size:13px;line-height:1.6;color:#cfc9ba">Colle-le dans ' + (L.champ ? 'le champ « ' + esc(L.champ) + ' »' : 'un champ libre') + ' de ton profil (Profil › Modifier), enregistre, puis reviens ici. Tu pourras l’effacer ensuite.</div></div>' +
        '<form id="rvf-lier" style="margin-top:22px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;gap:14px"><span class="ci" style="font-size:26px;color:#f0d28f">2</span><div><div class="gr" style="font-size:19px;color:#f4efe0">Choisis le mot de passe de ta fiche</div><div style="margin-top:4px;font-size:13px;color:#a39d8e">10 caractères au minimum.</div></div></div>' +
        '<input name="mdp" type="password" autocomplete="new-password" placeholder="Nouveau mot de passe" style="' + CH + '"><input name="mdp2" type="password" autocomplete="new-password" placeholder="Répète-le" style="' + CH + '">' + erreur + '<button type="submit" class="bt" style="justify-content:center">Lier ma fiche</button></form>' : '';
      corps = L.code ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:start"><div>' + etape1 + '<div style="margin-top:22px">' + etape2.split('<form id="rvf-lier"')[0] + '</div></div><form id="rvf-lier"' + etape2.split('<form id="rvf-lier"')[1].replace('margin-top:22px;','') + '</div>' : etape1 + erreur;
    } else {
      corps = '<form id="rvf-nouveau" style="display:flex;flex-direction:column;gap:14px"><div class="gr" style="font-size:20px;color:#f4efe0">Choisis ton mot de passe</div><div style="font-size:13px;line-height:1.6;color:#a39d8e">Le staff t’a donné un mot de passe provisoire. Remplace-le par le tien pour continuer.</div>' +
        '<input name="actuel" type="password" autocomplete="current-password" placeholder="Mot de passe provisoire" style="' + CH + '"><input name="mdp" type="password" autocomplete="new-password" placeholder="Nouveau mot de passe (10 caractères min.)" style="' + CH + '"><input name="mdp2" type="password" autocomplete="new-password" placeholder="Répète-le" style="' + CH + '">' + erreur + '<button type="submit" class="bt" style="justify-content:center">Enregistrer</button></form>';
    }
    return '<div class="rise" style="position:absolute;left:0;right:0;top:70px;text-align:center"><div class="ci" style="font-size:34px;letter-spacing:.3em;color:#f4efe0">REVELIO</div><div class="mo" style="margin-top:10px;font-size:11px;font-weight:700;letter-spacing:.28em;color:#d9b36a">FICHE TECHNIQUE</div></div>' +
      '<div class="rise" style="animation-delay:.15s;position:absolute;left:50%;top:170px;width:' + (mode === 'liaison' && L.code ? 920 : 480) + 'px;margin-left:-' + (mode === 'liaison' && L.code ? 460 : 240) + 'px;padding:26px 32px 30px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015));box-shadow:inset 0 0 0 1px rgba(217,179,106,.22)">' +
      (mode === 'nouveau' ? '' : '<div style="display:flex;gap:4px;padding:3px;margin-bottom:24px;border-radius:999px;background:rgba(255,255,255,.04)">' + onglet('connexion', 'Se connecter') + onglet('liaison', 'Première visite') + '</div>') + corps + '</div>' +
      '<div style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:12.5px;color:#7d776a">Seuls toi, tes alliés et le staff pouvez voir ta fiche.</div>';
  }
  function echelle() {
    var w = root.clientWidth || 1600, k = Math.min(w / 1600, 1), large = Math.max(1600, w);
    stage.style.width = large + 'px';
    stage.style.left = '0px';
    stage.style.transform = k < 1 ? 'scale(' + k + ')' : 'none';
    /* grand écran : la scène prend toute la hauteur visible, la barre du bas reste en bas de page */
    var haut = k < 1 ? 780 : Math.max(780, Math.round(window.innerHeight - Math.max(0, root.getBoundingClientRect().top)));
    stage.style.height = haut + 'px';
    root.style.height = Math.round(haut * k) + 'px';
    etaler(large - 1600);
  }
  /* Grand écran : les éléments gardent leur taille, la mise en page s'étale sur toute la largeur.
     Colonne de droite (left >= 1000) : suit le bord droit ; colonne centrale : suit le milieu. */
  function etaler(extra) {
    [].forEach.call(stage.children, function (n) {
      var st = n.style, l = st.left;
      if (!/px$/.test(l || '') && n.dataset.l0 == null) return;
      if (n.dataset.l0 == null) n.dataset.l0 = parseFloat(l);
      var l0 = +n.dataset.l0;
      st.left = (l0 + (l0 >= 1000 ? extra : l0 >= 300 && !st.right ? extra / 2 : 0)) + 'px';
    });
  }
  function render() {
    var champ = document.activeElement && /^rvf-(q|sq1|sq2)$/.test(document.activeElement.id) ? document.activeElement : null, cid = champ ? champ.id : '', pos = champ ? champ.selectionStart : 0;
    var cle = S.page + (S.login ? ':login' : '');
    root.classList.toggle('rvf-still', !!S.anime[cle]);
    var gr = $('#rvf-bg-grid', stage), gtop = gr ? gr.scrollTop : 0;
    stage.innerHTML = ecran();
    gr = $('#rvf-bg-grid', stage); if (gr && gtop) gr.scrollTop = gtop;
    S.anime[cle] = true;
    if (champ) { var n = $('#' + cid, stage); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* champ sans sélection */ } } }
    if (S.page === 'boutique' && !minuteur) minuteur = setInterval(tic, 1000);
    echelle();
    root.dispatchEvent(new CustomEvent('rvf:rendu'));
  }

  /* ---------- Actions ---------- */
  /* Adjectifs : repris de la fiche de présentation du membre (section « EN CINQ ADJECTIFS »).
     La page est sur le domaine du forum : on lit les listes de présentations (f8 à f11), puis le 1er message du sujet du membre. */
  var PRES_FORUMS = [8, 9, 10, 11];
  function estUid(a, uid) { return new RegExp('^(?:https?://[^/]+)?/u' + uid + '(?:\\D|$)').test(a.getAttribute('href') || ''); }
  function doc(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); }).catch(function () { return null; });
  }
  function adjDuSujet(href, uid) {
    return doc(href).then(function (d) {
      var p = d && d.querySelector('.post'); if (!p || ![].some.call(p.querySelectorAll('a'), function (a) { return estUid(a, uid); })) return null;
      var t = (p.querySelector('.content') || p).textContent.replace(/\s+/g, ' ');
      var m = /EN CINQ ADJECTIFS\s*(.+?)\s*(?:CARACT[ÈE]RE|PHYSIQUE|[ÉE]POUVANTARD|MIROIR DU RIS[ÉE]D|MOTIVATION|ILLUSTRATION|DERRI[ÈE]RE LE PERSONNAGE|$)/i.exec(t);
      var a = m ? m[1].split(/\s*[·,]\s*/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 5) : [];
      return a.length ? a : null;
    });
  }
  function lireAdjectifs(uid, sujet) {
    var cle = 'rvf_adj:' + uid + ':' + (sujet || ''), c = null;
    try { c = JSON.parse(localStorage.getItem(cle) || 'null'); } catch (e) { /* cache illisible */ }
    if (c && Date.now() - c.t < 600000) return Promise.resolve(c.a);
    var liens = [], suite = Promise.resolve();
    if (sujet) { /* lien enregistré à la création de la fiche : pas besoin de chercher */
      return adjDuSujet('/t' + sujet + '-', uid).then(function (a) { try { localStorage.setItem(cle, JSON.stringify({ t: Date.now(), a: a })); } catch (e) { /* stockage plein */ } return a; }).catch(function () { return null; });
    }
    PRES_FORUMS.forEach(function (n) {
      suite = suite.then(function () { return doc('/f' + n + '-'); }).then(function (d) {
        if (!d) return;
        [].forEach.call(d.querySelectorAll('a.topictitle'), function (a) {
          var r = a.closest('li,tr,dl,.row') || a.parentElement;
          if ([].some.call(r.querySelectorAll('a'), function (x) { return estUid(x, uid); })) liens.push(a.getAttribute('href'));
        });
      });
    });
    return suite.then(function () {
      var i = 0;
      function suivant() {
        if (i >= liens.length) return null;
        return adjDuSujet(liens[i++], uid).then(function (a) { return a || suivant(); });
      }
      return suivant();
    }).then(function (a) { try { localStorage.setItem(cle, JSON.stringify({ t: Date.now(), a: a })); } catch (e) { /* stockage plein */ } return a; }).catch(function () { return null; });
  }
  function avecAdjectifs(f) {
    if (DEMO || !f || !f.uid) return Promise.resolve(f);
    return lireAdjectifs(f.uid, f.presentation).then(function (a) { if (a && a.length) f.traits = a; return f; });
  }
  function charger() {
    S.charge = true; render();
    var uid = CFG.uid || (/[?&]uid=(\d+)/.exec(location.search) || [])[1];
    var etape = (DEMO && !/[?&]login=1/.test(location.search)) || jeton() ? appel('GET', '/moi').then(function (m) { S.moi = m; if (m.temporaire) { S.mode = 'nouveau'; return null; } return uid || m.uid; }) : Promise.resolve(uid || null);
    return etape.then(function (id) {
      if (!id) { S.charge = false; S.login = true; S.erreur = ''; return null; }
      return appel('GET', '/fiche?uid=' + encodeURIComponent(id)).then(avecAdjectifs).then(function (f) { S.fiche = f; S.login = false; S.charge = false; });
    }).catch(function (e) {
      S.charge = false;
      if (e.statut === 401 || e.statut === 403) { setJeton(''); S.moi = null; S.login = true; S.erreur = e.statut === 401 ? '' : e.message; } else { S.erreur = e.message; }
    }).then(render);
  }
  function acheter() {
    var G = S.g, f = S.fiche, ids = Object.keys(G.sel).filter(function (k) { return G.sel[k]; }), faits = [], prix = 0;
    G.err = '';
    var suite = Promise.resolve();
    ids.forEach(function (id) { suite = suite.then(function () { return appel('POST', '/achat', { type: 'sort', id: id, qte: 1 }).then(function (r) { faits.push(id); prix += r.prix; }); }); });
    suite.catch(function (e) { G.err = e.message; }).then(function () {
      var cartes = f.grimoire.filter(function (s) { return faits.indexOf(s.id) >= 0; });
      return appel('GET', '/fiche?uid=' + f.uid).then(avecAdjectifs).then(function (nf) { S.fiche = nf; }).catch(function () { /* on garde l'ancienne fiche */ }).then(function () {
        faits.forEach(function (id) { delete G.sel[id]; });
        if (faits.length) { G.rv = { noms: cartes.map(function (c) { return c.nom; }), cartes: cartes, prix: prix }; clearTimeout(G.t); G.t = setTimeout(function () { G.rv = null; render(); }, 4800); }
        render();
      });
    });
  }
  function validerBaguette() {
    var B = S.bg, f = S.fiche; if (!bgOuvert(f) || B.envoi) return;
    B.envoi = true; B.err = ''; render();
    appel('POST', '/moi/baguette', { bois: WOODS[B.wood][0], coeur: CORES[B.core][0], style: STY[B.style][0], variante: STY[B.style][1][B.variant], souplesse: FLEX[B.flex], longueur: Math.round(B.len / 2.54 * 10) / 10 })
      .then(function () { return appel('GET', '/fiche?uid=' + f.uid).then(avecAdjectifs).then(function (nf) { S.fiche = nf; S.bg = null; S.page = 'identite'; }); })
      .catch(function (e) { B.err = e.message; })
      .then(function () { if (S.bg) B.envoi = false; render(); });
  }
  function copier(texte) {
    try { if (navigator.clipboard) return navigator.clipboard.writeText(texte); } catch (e) { /* repli ci-dessous */ }
    var t = document.createElement('textarea'); t.value = texte; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) { /* refusé */ } document.body.removeChild(t);
  }
  function clic(e) {
    var el = e.target.closest && e.target.closest('[data-a]'); if (!el || !stage.contains(el)) return;
    var a = el.getAttribute('data-a'), v = el.getAttribute('data-v'), G = S.g;
    if (a === 'page') { e.preventDefault(); S.page = v; S.yearPop = 0; G.dt = null; if (v === 'edit') ouvrirEdit(); if (v === 'sorts') ouvrirSorts(); if (v === 'staff') ouvrirListe(); }
    else if (a === 'spm' || a === 'spy' || a === 'spf' || a === 'spp' || a === 'sprm' || a === 'spadd') { e.preventDefault(); actionSp(a, v); }
    else if (a === 'stf') { e.preventDefault(); S.st = S.st || {}; S.st.flt = v; S.st.pg = 0; S.st.conf = null; }
    else if (a === 'stg') {
      e.preventDefault(); S.st = S.st || {};
      if (S.st.conf !== String(v)) { S.st.conf = String(v); S.st.mdp = ''; }
      else { var u0 = S.st.conf, k0 = { q: S.st.q, pg: S.st.pg, flt: S.st.flt }; S.st = { uid: u0, q: k0.q, pg: k0.pg, flt: k0.flt }; appel('POST', '/admin/fiches/' + u0 + '/mot-de-passe', {}).then(function (r) { S.st = { q: k0.q, pg: k0.pg, flt: k0.flt, mdp: r.mot_de_passe_temporaire, pseudo: r.pseudo, cree: r.fiche_creee }; S.edList = null; ouvrirListe(); render(); }).catch(function (er) { S.st.err = er.message; render(); }); }
    }
    else if (a === 'stm') { e.preventDefault(); S.st = { uid: v, q: (S.st || {}).q, pg: (S.st || {}).pg }; }
    else if (a === 'stc') { e.preventDefault(); copier(S.st.mdp); S.st.copie = true; }
    else if (a === 'stp') { e.preventDefault(); S.st = S.st || {}; S.st.pg = Math.max(0, (S.st.pg || 0) + (+v)); }
    else if (a === 'lm') { S.mode = v; S.erreur = ''; }
    else if (a === 'year') S.yearPop = +v;
    else if (a === 'res') { e.preventDefault(); S.resOpen = !S.resOpen; }
    else if (a === 'hf') { S.h.f = v; S.h.pg = 0; }
    else if (a === 'hp') { S.h.pg = Math.max(0, S.h.pg + (+v)); }
    else if (a === 'bgt') S.bg.tab = +v;
    else if (/^bg[svwcfl]$/.test(a)) {
      if (bgOuvert(S.fiche)) {
        if (a === 'bgs') { S.bg.style = +v; S.bg.variant = 0; }
        else if (a === 'bgv') S.bg.variant = +v;
        else if (a === 'bgw') S.bg.wood = +v;
        else if (a === 'bgc') S.bg.core = +v;
        else if (a === 'bgf') S.bg.flex = +v;
        else S.bg.len = 22 + +v;
        S.bg.err = '';
      }
    }
    else if (a === 'patrouvre') {
      e.preventDefault(); var fe = S.edF || S.fiche;
      if (!(S.ed && S.ed.rc)) { S.ed = { rc: true }; }
      else { S.ed = {}; appel('PUT', '/admin/fiches/' + fe.uid, { patronus_choisi: 0 }).then(function () { return appel('GET', '/fiche?uid=' + fe.uid); }).then(function (nf) { S.edF = nf; if (nf.uid === S.fiche.uid) S.fiche = nf; S.ed = { ok: true }; render(); }).catch(function (er) { S.ed = { err: er.message }; render(); }); }
    }
    else if (a === 'patson') { e.preventDefault(); muet = !muet; try { localStorage.setItem('rvf_son', muet ? '0' : '1'); } catch (x) {} if (MG) MG.gain.value = muet ? 0 : 0.55; else if (!muet) aud(); }
    else if (a === 'patcopy') { e.preventDefault(); copier(bbPatronus(S.fiche)); (S.pat = S.pat || {}).copied = true; }
    else if (a === 'patskip') { e.preventDefault(); if(S.pat && S.pat.passer) S.pat.passer(); }
    else if (a === 'patinv') { e.preventDefault(); invoquerPatronus(); }
    else if (a === 'patkey') { if (e.detail === 0) invoquerPatronus(); }
    else if (a === 'bgok') { e.preventDefault(); validerBaguette(); }
    else if (a === 'ivc') { var V = S.iv, cs = ['all'].concat(Object.keys(ECH).filter(function (k) { return (S.fiche.inventaire || []).some(function (o) { return objet(o).e === k; }); })), i0 = Math.max(0, cs.indexOf(V.f)); V.f = cs[(i0 + (+v) + cs.length) % cs.length]; V.pg = 0; V.sel = null; }
    else if (a === 'ivs') { S.iv.sort = S.iv.sort === 'nom' ? 'qte' : 'nom'; S.iv.pg = 0; }
    else if (a === 'ivp') { S.iv.pg = Math.max(0, S.iv.pg + (+v)); }
    else if (a === 'ivk') { S.iv.sel = v; S.iv.use = false; S.iv.copied = false; }
    else if (a === 'ivx') { S.iv.use = false; S.iv.copied = false; }
    else if (a === 'ivu') {
      var oc = (S.fiche.inventaire || []).map(objet).filter(function (o) { return o.id === S.iv.sel; })[0] || (S.fiche.inventaire || []).map(objet)[0];
      if (!S.iv.use) S.iv.use = true; else if (oc) { copier('[objet=' + oc.n + '|' + ECH[oc.e][0] + ']' + oc.l + '[/objet]'); S.iv.copied = true; }
    }
    else if (a === 'gf') { G.f = v; G.pg = 0; }
    else if (a === 'gy') { G.yr = +v; G.pg = 0; }
    else if (a === 'gs') { G.sort = { famille: 'annee', annee: 'nom', nom: 'prix', prix: 'famille' }[G.sort]; G.pg = 0; }
    else if (a === 'gp') { G.pg = Math.max(0, G.pg + (+v)); }
    else if (a === 'gd') { G.dt = v; G.use = false; G.copied = false; }
    else if (a === 'gdc') { G.dt = null; G.use = false; G.copied = false; }
    else if (a === 'gt') { G.sel[v] = !G.sel[v]; G.dt = null; }
    else if (a === 'gu') {
      var d = S.fiche.grimoire.filter(function (s) { return s.id === G.dt; })[0];
      if (!G.use) G.use = true; else { if (d) copier(bbcode(d)); G.copied = true; }
    }
    else if (a === 'grv') { G.rv = null; clearTimeout(G.t); }
    else if (a === 'gb') { if (!el.disabled) { acheter(); return; } }
    render();
  }
  function ouvrirListe() {
    if (S.edList) return;
    appel('GET', '/admin/fiches').then(function (r) { S.edList = (r.fiches || []).sort(function (a, b) { return String((a.prenom || '') + (a.nom || '') + (a.pseudo || '')).localeCompare(String((b.prenom || '') + (b.nom || '') + (b.pseudo || '')), 'fr'); }); render(); }).catch(function () { /* liste facultative */ });
  }
  function ouvrirEdit() {
    S.ed = {}; if (!S.edF) S.edF = S.fiche;
    if (S.edList) return;
    appel('GET', '/admin/fiches').then(function (r) { S.edList = (r.fiches || []).sort(function (a, b) { return String((a.prenom || '') + (a.nom || '') + (a.pseudo || '')).localeCompare(String((b.prenom || '') + (b.nom || '') + (b.pseudo || '')), 'fr'); }); render(); }).catch(function (er) { S.ed = { err: er.message }; render(); });
  }
  function choisir(e) {
    if (e.target.id === 'rvf-spk') { S.sp.conf = null; S.sp.pg = 0; chargerSp(+e.target.value); return; }
    if (e.target.id !== 'rvf-pick') return;
    var u = e.target.value; S.ed = {};
    appel('GET', '/fiche?uid=' + encodeURIComponent(u)).then(function (nf) { S.edF = nf; render(); }).catch(function (er) { S.ed = { err: er.message }; render(); });
  }
  function saisie(e) { if (e.target.id === 'rvf-sq1' || e.target.id === 'rvf-sq2') { S.sp[e.target.id === 'rvf-sq1' ? 'q1' : 'q2'] = e.target.value; S.sp.pg = 0; render(); var q = root.querySelector('#rvf-sq2'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } return; } if (e.target.id === 'rvf-stq') { S.st = S.st || {}; S.st.q = e.target.value; S.st.pg = 0; render(); var z = root.querySelector('#rvf-stq'); if (z) { z.focus(); z.setSelectionRange(z.value.length, z.value.length); } return; } if (e.target.id === 'rvf-q') { if (S.page === 'inventaire') { S.iv.q = e.target.value; S.iv.pg = 0; } else { S.g.q = e.target.value; S.g.pg = 0; } render(); } }
  function echec(er) { S.erreur = er.message; render(); }
  function envoi(e) {
    var id = e.target.id;
    if (id !== 'rvf-staff' && id !== 'rvf-edit' && id !== 'rvf-login' && id !== 'rvf-code' && id !== 'rvf-lier' && id !== 'rvf-nouveau') return;
    e.preventDefault();
    var f = e.target;
    if (id === 'rvf-edit') {
      var cor = {}; ['prenom','nom','alias','age','groupe','sang','fonction','annee','karma','allegeance','origine','patronus','baguette_bois','baguette_coeur','baguette_longueur','avatar_url','presentation','motivation','resume','citation'].forEach(function (k) { cor[k] = f.elements[k].value.trim(); });
      cor.annee = +cor.annee;
      var cible = (S.edF || S.fiche).uid; appel('PUT', '/admin/fiches/' + cible, cor).then(function () { return appel('GET', '/fiche?uid=' + cible); }).then(function (nf) { S.edF = nf; if (nf.uid === S.fiche.uid) S.fiche = nf; if (S.edList) S.edList.forEach(function (x) { if (x.uid === nf.uid) { x.prenom = nf.prenom; x.nom = nf.nom; } }); S.ed = { ok: true }; render(); }).catch(function (er) { S.ed = { err: er.message }; render(); });
    } else if (id === 'rvf-staff') {
      var u = f.uid.value.trim(), mp = f.mdp.value.trim(); S.st = { uid: u };
      if (!/^\d+$/.test(u)) { S.st.err = 'Entre le numéro du membre (des chiffres).'; render(); return; }
      if (mp && [].concat(mp).join('').length < 10) { S.st.err = 'Le mot de passe doit faire au moins 10 caractères.'; render(); return; }
      var pres = f.presentation.value.trim();
      appel('POST', '/admin/fiches/' + u + '/mot-de-passe', mp ? { mot_de_passe: mp } : {}).then(function (r) {
        return (pres ? appel('PUT', '/admin/fiches/' + u, { presentation: pres }) : Promise.resolve()).then(function () { S.st = { uid: u, mdp: r.mot_de_passe_temporaire, pseudo: r.pseudo, cree: r.fiche_creee, pres: !!pres }; render(); });
      }).catch(function (er) { S.st.err = er.message; render(); });
    } else if (id === 'rvf-login') {
      var pseudo = f.pseudo.value.trim(), mdp = f.mdp.value; S.pseudo = pseudo;
      var corps = /^\d+$/.test(pseudo) ? { uid: +pseudo, mot_de_passe: mdp } : { pseudo: pseudo, mot_de_passe: mdp };
      appel('POST', '/connexion', corps).then(function (r) {
        setJeton(r.jeton); S.erreur = '';
        if (r.temporaire) { S.mode = 'nouveau'; S.login = true; S.mdpProvisoire = mdp; render(); return; }
        return charger();
      }).catch(echec);
    } else if (id === 'rvf-code') {
      var uid = f.uid.value.trim();
      if (!/^\d+$/.test(uid)) { S.erreur = 'Entre ton numéro de membre (des chiffres).'; render(); return; }
      S.lia.uid = uid;
      appel('POST', '/liaison/code', { uid: +uid }).then(function (r) { S.lia.code = r.code; S.lia.champ = r.champ; S.lia.exp = r.expire_dans_minutes; S.erreur = ''; render(); }).catch(echec);
    } else if (id === 'rvf-lier') {
      if (f.mdp.value !== f.mdp2.value) { S.erreur = 'Les deux mots de passe ne sont pas identiques.'; render(); return; }
      if ([].concat(f.mdp.value).join('').length < 10) { S.erreur = 'Le mot de passe doit faire au moins 10 caractères.'; render(); return; }
      appel('POST', '/liaison/valider', { uid: +S.lia.uid, mot_de_passe: f.mdp.value }).then(function (r) { setJeton(r.jeton); S.erreur = ''; S.lia = {}; return charger(); }).catch(echec);
    } else {
      if (f.mdp.value !== f.mdp2.value) { S.erreur = 'Les deux mots de passe ne sont pas identiques.'; render(); return; }
      appel('POST', '/mot-de-passe', { actuel: f.actuel.value, nouveau: f.mdp.value }).then(function () { S.erreur = ''; S.mode = 'connexion'; return charger(); }).catch(echec);
    }
  }

  function monter() {
    root = document.getElementById('rv-fiche');
    if (!root) return;
    root.className += ' rvf';
    if (!document.getElementById('rvf-fell')) { var lk = document.createElement('link'); lk.id = 'rvf-fell'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&display=swap'; document.head.appendChild(lk); }
    root.innerHTML = '<div class="rvf-stage"></div>';
    stage = root.firstChild;
    root.addEventListener('click', clic);
    root.addEventListener('mousedown', tenir); root.addEventListener('touchstart', tenir, { passive: true });
    document.addEventListener('mouseup', lacher); document.addEventListener('touchend', lacher); document.addEventListener('touchcancel', lacher); window.addEventListener('blur', lacher);
    document.addEventListener('mousemove', traine);
    root.addEventListener('input', saisie);
    root.addEventListener('change', choisir);
    root.addEventListener('submit', envoi);
    window.addEventListener('resize', echelle);
    echelle(); charger().then(echelle);
  }
  window.RV_FICHE_ETAT = S; // pour les essais dans la console
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monter); else monter();
})();
