/* ===== REVELIO : pages catégorie (/cN) : marque <html> pour masquer le carrousel d'accueil ===== */
if (/^\/c\d+/.test(location.pathname)) { document.documentElement.className += ' rv-cat'; }

/* REVELIO — date « Dim 25 Oct 2026 - 19:55 » → horodatage (utilisé pour trouver le dernier hibou) */
(function () {
	var MO = { jan: 0, fev: 1, mar: 2, avr: 3, mai: 4, jun: 5, jui: 5, juil: 6, aou: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
	window.__rvTs = function (t) {
		var s = String(t || '').toLowerCase(); if (s.normalize) { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
		var m = /(\d{1,2})\s+([a-z]+)\.?\s+(\d{4})\s*[-–]?\s*(\d{1,2}):(\d{2})/.exec(s);
		if (m) { var k = m[2].indexOf('juil') === 0 ? 'juil' : m[2].slice(0, 3); return new Date(+m[3], MO[k] === undefined ? 0 : MO[k], +m[1], +m[4], +m[5]).getTime(); }
		var tm = /(\d{1,2}):(\d{2})/.exec(s), d = new Date();
		if (tm && /aujourd/.test(s)) { d.setHours(+tm[1], +tm[2], 0, 0); return d.getTime(); }
		if (tm && /hier/.test(s)) { d.setDate(d.getDate() - 1); d.setHours(+tm[1], +tm[2], 0, 0); return d.getTime(); }
		return 0;
	};
})();
/* REVELIO — citations et spoilers */
(function () {
  if (window.__rvSp) { return; } window.__rvSp = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t, c, x) { var e = document.createElement(t); if (c) { e.className = c; } if (x) { e.textContent = x; } return e; }
  function prep(root) {
    var i, r = root || document, L = r.querySelectorAll('dl.codebox.spoiler:not([data-rv])');
    for (i = 0; i < L.length; i++) {
      var dl = L[i], dt = dl.querySelector('dt.spoiler_title'), dd = dl.querySelector('dd'); dl.setAttribute('data-rv', '1'); if (!dt) { continue; }
      var t = (dt.textContent || '').replace(/\s*:\s*$/, '').replace(/^\s+|\s+$/g, '');
      var c = dl.querySelector('.spoiler_content'), words = c ? (c.textContent || '').replace(/^\s+|\s+$/g, '').split(/\s+/).filter(Boolean).length : 0;
      dt.textContent = '';
      dt.appendChild(el('span', 'rv-d'));
      var box = el('span', 'rv-t'); box.appendChild(el('b', '', 'Spoiler'));
      if (t && t.toLowerCase() !== 'spoiler') { box.appendChild(el('em', '', t)); }
      dt.appendChild(box);
      if (words) { dt.appendChild(el('span', 'rv-n', words + (words > 1 ? ' mots' : ' mot'))); }
      var p = el('div', 'rv-p'); p.appendChild(el('i')); p.appendChild(el('i')); p.appendChild(el('i'));
      dl.insertBefore(p, dd);
      var cl = el('button', 'rv-cl'); cl.type = 'button'; cl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>Fermer le spoiler'; dd.appendChild(cl);
    }
    var Q = r.querySelectorAll('blockquote:not([data-rv])');
    for (i = 0; i < Q.length; i++) {
      var q = Q[i]; q.setAttribute('data-rv', '1');
      var inner = q.querySelector(':scope > div') || q, ci = q.querySelector(':scope > div > cite') || q.querySelector(':scope > cite');
      var who = ci ? (ci.textContent || '').replace(/\s*(a écrit|wrote)\s*:?\s*$/i, '').replace(/^\s+|\s+$/g, '') : '';
      if (!ci) { encadre(q); continue; }
      q.insertBefore(el('i', 'rv-bar'), q.firstChild);
      q.insertBefore(el('span', 'rv-rb', 'Citation'), q.firstChild);
      q.insertBefore(el('span', 'rv-qg', '”'), q.firstChild);
      if (who) { var sg = el('div', 'rv-sig', who + ' '); sg.appendChild(el('span', '', 'a écrit')); inner.appendChild(sg); }
    }
  }
  var CO = {
    info: ['Info', '#7fa8d8', 'rgba(80,120,190,.12)', 'rgba(127,168,216,.35)', '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'],
    astuce: ['Astuce', '#8cc7a0', 'rgba(80,160,110,.12)', 'rgba(140,199,160,.35)', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'],
    attention: ['Attention', '#e3b95f', 'rgba(217,179,106,.12)', 'rgba(227,185,95,.4)', '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'],
    interdit: ['Interdit', '#e08a8a', 'rgba(190,70,70,.13)', 'rgba(224,138,138,.38)', '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>'],
    magie: ['Magie', '#b79be0', 'rgba(130,95,200,.13)', 'rgba(183,155,224,.38)', '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z"/>'],
    note: ['Note', '#d9b36a', 'rgba(255,255,255,.04)', 'rgba(217,179,106,.3)', '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>']
  };
  function encadre(q) {
    var key = 'note', w = document.createTreeWalker(q, 4, null, false), n, m;
    while ((n = w.nextNode())) {
      if (!/\S/.test(n.nodeValue)) { continue; }
      m = /^\s*(info|astuce|attention|interdit|magie|note)\s*:\s*/i.exec(n.nodeValue);
      if (m) { key = m[1].toLowerCase(); n.nodeValue = n.nodeValue.slice(m[0].length); }
      break;
    }
    var d = CO[key];
    q.className += ' rv-co';
    q.setAttribute('data-co', key);
    q.style.setProperty('--c', d[1]); q.style.setProperty('--bg', d[2]); q.style.setProperty('--bd', d[3]);
    var ic = document.createElement('span'); ic.className = 'rv-ci';
    ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + d[4] + '</svg>';
    q.insertBefore(ic, q.firstChild);
  }
  function toggle(dl) {
    var b = dl.querySelector('.spoiler_content'); if (!b) { return; }
    var open = dl.className.indexOf('rv-open') > -1;
    var old = b.querySelector('.rv-rv'); if (old) { b.removeChild(old); }
    var inn = b.querySelector('.rv-in'); if (inn) { while (inn.firstChild) { b.insertBefore(inn.firstChild, inn); } b.removeChild(inn); }
    if (open) { dl.className = dl.className.replace(/\s*rv-open/, ''); b.style.setProperty('display', 'none', 'important'); return; }
    b.removeAttribute('hidden'); b.className = b.className.replace(/\s*\bhidden\b/g, '');
    b.style.setProperty('display', 'block', 'important'); b.style.setProperty('visibility', 'visible', 'important'); b.style.setProperty('height', 'auto', 'important'); b.style.setProperty('opacity', '1', 'important'); b.style.setProperty('content-visibility', 'visible', 'important');
    dl.className += ' rv-open';
    if (reduce) { return; }
    var d = el('div', 'rv-in');
    while (b.firstChild) { d.appendChild(b.firstChild); } b.appendChild(d);
    var r = el('div', 'rv-rv'); r.setAttribute('aria-hidden', 'true'); var sp = [];
    'Revelio'.split('').forEach(function (ch) { var s = el('span', '', ch); r.appendChild(s); sp.push(s); });
    b.appendChild(r);
    sp.forEach(function (s, k) { setTimeout(function () { s.className = 'on'; }, 60 + k * 110); });
    setTimeout(function () { d.className = 'rv-in rv-show'; r.className = 'rv-rv rv-off'; }, 1150);
    setTimeout(function () { d.className = 'rv-in rv-show'; d.style.opacity = '1'; d.style.transform = 'none'; if (r.parentNode) { r.parentNode.removeChild(r); } }, 2200);
  }
  document.addEventListener('click', function (e) {
    var cb = e.target.closest ? e.target.closest('dl.codebox.spoiler .rv-cl') : null;
    var t = cb || (e.target.closest ? e.target.closest('dl.codebox.spoiler dt.spoiler_title') : null); if (!t) { return; }
    e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
    var dlx = t.closest('dl.codebox.spoiler'); toggle(dlx);
    if (cb && dlx.getBoundingClientRect().top < 0) { dlx.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }, true);
  function go() { prep(document); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
  if (window.MutationObserver) { new MutationObserver(function () { prep(document); }).observe(document.documentElement, { childList: true, subtree: true }); }
})();

/* Comptes liés (Switcheroo) : page d'accueil uniquement */
(function () {
  try {
    if (!/^\/(forum|index)?\/?$/.test(location.pathname) || document.getElementById('switcheroo')) { return; }
    var BASE = 'https://cdn.jsdelivr.net/gh/caezd/switcheroo@master/';
    function load(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; document.body.appendChild(s); }
    function boot() {
      var nav = document.createElement('nav');
      nav.id = 'switcheroo'; nav.className = 'switcheroo';
      nav.setAttribute('direction', 'vertical'); nav.setAttribute('position', 'top');
      var hero = document.querySelector('.rv-hero'); if (!hero) { return; }
      hero.appendChild(nav);
      load(BASE + 'monomer.js', function () {
        load(BASE + 'switcheroo.js', function () {
          try { new Switcheroo('#switcheroo', { enableReorder: true, updateAvatar: true, confirm: true, deleteIcon: '×', addIcon: '+' }); } catch (e) { }
        });
      });
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
  } catch (e) { }
})();

/* Connexion rapide : retire les « : » de « Connexion automatique: » */
(function () {
  function fix() {
    var L = document.querySelectorAll('form[name="form_login"] label'), i, n;
    for (i = 0; i < L.length; i++) {
      for (n = L[i].firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3 && /:\s*$/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/\s*:\s*$/, ''); }
      }
    }
  }
  try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fix); } else { fix(); } } catch (e) { }
})();

/* Page de connexion : serment, carte du Maraudeur */
(function () {
  function el(t, c, h) { var e = document.createElement(t); if (c) { e.className = c; } if (h) { e.innerHTML = h; } return e; }
  function run() {
    var lg = document.querySelector('#main-content .login-tabbed');
    if (!lg || lg.getAttribute('data-rv')) { return; }
    lg.setAttribute('data-rv', '1');
    var host = lg.parentNode;
    /* en-tête */
    var head = el('div', 'rv-lg-head');
    head.appendChild(el('img', 'rv-lg-crest'));
    head.firstChild.src = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@01c027f16067ad6fdf2c6ad1a46335cf2d039134/img/ecussons/Poudlard-4-maisons.png'; head.firstChild.alt = 'Écusson de Poudlard';
    head.appendChild(el('div', 'rv-lg-kick', 'Poudlard · Entrée des sorciers'));
    head.appendChild(el('div', 'rv-lg-oath', 'Je jure solennellement que mes <em>intentions sont mauvaises</em>'));
    head.appendChild(el('p', 'rv-lg-sub', 'Prononce le serment, la carte s’ouvrira.'));
    host.insertBefore(head, lg);
    /* carte connexion */
    var h3 = lg.querySelector('.h3');
    if (h3) { h3.parentNode.insertBefore(el('p', 'rv-lg-card-sub', 'Retrouve ton personnage, tes hiboux et tes prophéties.'), h3.nextSibling); }
    var fp = el('span', 'rv-lg-fp', '<svg viewBox="0 0 120 40" aria-hidden="true"><g fill="currentColor"><ellipse cx="14" cy="26" rx="5" ry="8" transform="rotate(-12 14 26)"/><ellipse cx="9" cy="12" rx="1.6" ry="2"/><ellipse cx="14" cy="10" rx="1.6" ry="2"/><ellipse cx="19" cy="11" rx="1.6" ry="2"/><ellipse cx="23" cy="14" rx="1.5" ry="1.9"/><ellipse cx="52" cy="14" rx="5" ry="8" transform="rotate(10 52 14)"/><ellipse cx="46" cy="29" rx="1.6" ry="2"/><ellipse cx="51" cy="31" rx="1.6" ry="2"/><ellipse cx="56" cy="30" rx="1.6" ry="2"/><ellipse cx="60" cy="27" rx="1.5" ry="1.9"/><ellipse cx="94" cy="26" rx="5" ry="8" transform="rotate(-12 94 26)"/><ellipse cx="89" cy="12" rx="1.6" ry="2"/><ellipse cx="94" cy="10" rx="1.6" ry="2"/><ellipse cx="99" cy="11" rx="1.6" ry="2"/><ellipse cx="103" cy="14" rx="1.5" ry="1.9"/></g></svg>');
    lg.querySelector('.content').appendChild(fp);
    var f = lg.querySelector('#panel-password');
    if (f) {
      var go = f.querySelector('input[type="submit"]'); if (go) { go.value = 'Ouvrir la carte'; }
      var lk = f.querySelector('a[href*="sendpassword"]');
      var ck = f.querySelector('#autologin'), ckdl = ck ? ck.closest('dl') : null;
      if (lk && ckdl) { lk.textContent = 'Mot de passe oublié ?'; lk.className = (lk.className + ' rv-lg-lk').replace(/^\s+/, ''); var dd = el('dd', 'rv-lg-lkdd'); dd.appendChild(lk); ckdl.appendChild(dd); ckdl.className += ' rv-lg-row'; }
    }
    /* force la largeur : neutralise marges/paddings/largeurs des conteneurs entre les champs et la carte */
    if (f) {
      var fix = function (n) {
        var st = [['width', '100%'], ['max-width', 'none'], ['min-width', '0'], ['margin-left', '0'], ['margin-right', '0'], ['padding-left', '0'], ['padding-right', '0'], ['float', 'none'], ['box-sizing', 'border-box']];
        for (var i = 0; i < st.length; i++) n.style.setProperty(st[i][0], st[i][1], 'important');
      };
      var ins = f.querySelectorAll('input.inputbox, .password-container');
      for (var k = 0; k < ins.length; k++) { var n = ins[k]; while (n && n !== lg.querySelector('.content')) { if (n.tagName !== 'LABEL') { fix(n); if (n.tagName === 'INPUT') { n.style.setProperty('padding-left', '16px', 'important'); n.style.setProperty('padding-right', '44px', 'important'); } } n = n.parentNode; } }
      var lb = lg.querySelector('.login-body'); if (lb) { lb.style.setProperty('text-align', 'center', 'important'); }
      var sb = f.querySelector('input[type="submit"]');
      if (sb) { sb.style.setProperty('display', 'block', 'important'); sb.style.setProperty('margin', '0 auto', 'important'); sb.style.setProperty('float', 'none', 'important'); var p = sb.parentNode; if (p) { p.style.setProperty('text-align', 'center', 'important'); p.style.setProperty('display', 'block', 'important'); } }
    }
    /* onglets : affichage explicite du bon formulaire */
    var tabs = lg.querySelectorAll('.login-tab'), pw = lg.querySelector('#panel-password'), mg = lg.querySelector('#panel-magic');
    if (tabs.length > 1 && pw && mg) {
      var show = function (i) {
        pw.style.setProperty('display', i === 0 ? 'block' : 'none', 'important');
        mg.style.setProperty('display', i === 1 ? 'block' : 'none', 'important');
      };
      show(0);
      for (var t = 0; t < tabs.length; t++) (function (i) { tabs[i].addEventListener('click', function () { show(i); }); })(t);
    }
    /* carte inscription */
    var reg = lg.nextElementSibling;
    if (reg && /panel/.test(reg.className)) {
      var link = reg.querySelector('a[href*="register"]'), href = link ? link.getAttribute('href') : '/register';
      reg.className += ' rv-lg-reg';
      var c = reg.querySelector('.content');
      if (c) {
        c.innerHTML = '';
        var c1 = el('div', 'rv-lg-c1'); c1.appendChild(el('div', 'rv-lg-eye', 'Pas encore de compte ?')); c1.appendChild(el('div', 'rv-lg-big', 'Revelio')); c.appendChild(c1);
        var c2 = el('div', 'rv-lg-c2'); c2.appendChild(el('div', 'rv-lg-names', 'Messieurs Lunard, Queudver, Patmol et Cornedrue')); c2.appendChild(el('div', 'rv-lg-pres', 'fournisseurs d’accessoires pour sorciers facétieux, sont fiers de vous présenter')); c.appendChild(c2);
        var a = el('a', 'rv-lg-join', 'Rejoindre Poudlard'); a.href = href; c.appendChild(a);
      }
    }
  }
  try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); } } catch (e) { }
})();
/* Mon compte : en-tête (fil d'Ariane, titre, accroche) au-dessus des onglets */
(function () {
  function run() {
    var tabs = document.getElementById('tabs');
    if (!tabs || document.querySelector('.rv-uh') || !tabs.querySelector('a[href*="page_profil="]')) { return; }
    var act = tabs.querySelector('li.activetab span'); if (!act) { return; }
    var name = act.textContent.replace(/^\s+|\s+$/g, '');
    var M = {
      'Informations': ['Mon profil', 'Ce que les autres sorciers lisent sur toi, à côté de chacun de tes hiboux.'],
      'Préférences': ['Mes préférences', 'Comment le forum se comporte avec toi : contacts, courrier, affichage.'],
      'Avatar': ['Mon avatar', 'La grande image qui accompagne chacun de tes hiboux.'],
      'Amis et ignorés': ['Mes amis', 'Les sorciers que tu fréquentes, et ceux que tu préfères ne plus entendre.'],
      'Membres suivis': ['Membres suivis', 'Les membres dont tu veux suivre chaque nouveau message.'],
      'Notifications': ['Mes notifications', 'Choisis comment le forum te prévient, et retrouve tes dernières alertes.'],
      'Sujets surveillés': ['Sujets surveillés', 'Les sujets dont tu veux être prévenu des nouvelles réponses.'],
      'Favoris': ['Mes favoris', 'Les sujets que tu gardes sous la main.']
    };
    if (name !== 'Informations') { document.documentElement.className += ' rv-nohero'; }
    var m = M[name] || [name, ''];
    var h = document.createElement('div'); h.className = 'rv-uh';
    h.innerHTML = '<nav class="rv-uh-crumb"><span>Revelio</span>›<span>Mon compte</span>›<b></b></nav><h1 class="rv-uh-h1"></h1>' + (m[1] ? '<p class="rv-uh-tag"></p>' : '');
    h.querySelector('b').textContent = name; h.querySelector('h1').textContent = m[0]; if (m[1]) { h.querySelector('p').textContent = m[1]; }
    tabs.parentNode.insertBefore(h, tabs);
  }
  try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); } } catch (e) { }
})();
/* Mon compte : liste des sujets surveillés / favoris */
(function () {
  var RV_CUT_DATE = true; /* true : retire la date et la suite du titre (« Titre | 19/09/1996 | … » devient « Titre ») ; false : titre complet */
  function run() {
    var cp = document.getElementById('cp-main'), tb = cp && cp.querySelector('table#memberlist, table.table1');
    if (!tb || cp.querySelector('.rv-wt')) { return; }
    var ths = tb.querySelectorAll('thead th'), ok = false;
    for (var i = 0; i < ths.length; i++) { if (/^\s*Sujets?\s*$/.test(ths[i].textContent)) { ok = true; } }
    if (!ok) { return; }
    var form = tb.closest('form'), h1 = cp.querySelector('h1.page-title'), panel = tb.closest('.panel');
    var rows = tb.querySelectorAll('tbody tr'), list = document.createElement('div'); list.className = 'rv-wt';
    list.innerHTML = '<div class="rv-wt-h"><span></span><span></span><span>Prophétie</span><span>Hiboux</span><span>Vues</span><span>Dernier hibou</span></div>';
    for (var r = 0; r < rows.length; r++) {
      var td = rows[r].children; if (td.length < 8) { continue; }
      var a = td[1].querySelector('a.topictitle'), fo = td[2].querySelector('a'), au = td[4].querySelector('a'), cb = td[7].querySelector('input');
      var lp = td[6], date = '', lu = lp.querySelector('strong a'), ln = lu ? lu.textContent.replace(/^\s+|\s+$/g, '') : '';
      for (var n = lp.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3 && n.textContent.replace(/\s/g, '')) { date = n.textContent.replace(/^\s+|\s+$/g, ''); break; } }
      var col = '', sp = lu ? lu.querySelector('span') : null; if (sp && sp.style.color) { col = sp.style.color; }
      var row = document.createElement('div'); row.className = 'rv-wt-r';
      var c0 = document.createElement('label'); c0.className = 'rv-wt-ck'; if (cb) { c0.appendChild(cb); }
      var c1 = document.createElement('span'); c1.className = 'rv-wt-ic'; c1.innerHTML = '<i></i>';
      var c2 = document.createElement('div'); c2.className = 'rv-wt-t';
      var t = document.createElement('a'); t.className = 'rv-wt-tt'; t.href = a ? a.getAttribute('href') : '#'; var full = a ? a.textContent.replace(/^\s+|\s+$/g, '') : ''; t.textContent = RV_CUT_DATE ? full.replace(/\s*\|\s*(\d{1,2}\/\d{1,2}\/\d{2,4}|\d{1,2}(er)?\s+[A-Za-zÀ-ÿ]+\.?\s+\d{4}).*$/, '') : full; t.title = full;
      var s = document.createElement('div'); s.className = 'rv-wt-s'; s.appendChild(document.createTextNode('dans '));
      if (fo) { var f2 = fo.cloneNode(true); f2.className = 'rv-wt-f'; s.appendChild(f2); }
      s.appendChild(document.createTextNode(' · par ')); if (au) { s.appendChild(au.cloneNode(true)); }
      c2.appendChild(t); c2.appendChild(s);
      var c3 = document.createElement('span'); c3.className = 'rv-wt-n'; c3.textContent = td[3].textContent.replace(/\s/g, '');
      var c4 = document.createElement('span'); c4.className = 'rv-wt-n'; c4.textContent = td[5].textContent.replace(/\s/g, '');
      var c5 = document.createElement('div'); c5.className = 'rv-wt-l';
      var dia = document.createElement('span'); dia.className = 'rv-wt-d'; if (col) { dia.style.setProperty('--c', col); } dia.innerHTML = '<b></b>'; dia.firstChild.textContent = ln.charAt(0).toUpperCase();
      var who = document.createElement('div'); if (lu) { who.appendChild(lu.cloneNode(true)); } var dt = document.createElement('div'); dt.className = 'rv-wt-dt'; dt.textContent = date; who.appendChild(dt);
      c5.appendChild(dia); c5.appendChild(who);
      row.appendChild(c0); row.appendChild(c1); row.appendChild(c2); row.appendChild(c3); row.appendChild(c4); row.appendChild(c5);
      list.appendChild(row);
    }
    var fav = /favouritesearch/.test(location.search + location.href), nrows = list.querySelectorAll('.rv-wt-r').length;
    if (!nrows) {
      var em = document.createElement('div'); em.className = 'rv-wt-e';
      var ec = tb.querySelector('tbody td'), et = ec ? ec.textContent.replace(/^\s+|\s+$/g, '') : '';
      em.innerHTML = '<span class="rv-wt-ei"><i>☆</i></span><div><div class="rv-wt-et"></div><div class="rv-wt-es"></div></div>';
      em.querySelector('.rv-wt-et').textContent = et || (fav ? 'Aucun favori' : 'Aucune prophétie surveillée');
      em.querySelector('.rv-wt-es').textContent = fav ? 'Ajoute une prophétie à tes favoris depuis sa page pour la retrouver ici.' : 'Surveille une prophétie depuis sa page pour être prévenu des nouvelles réponses.';
      list.appendChild(em);
    }
    /* barre d'outils */
    var bar = document.createElement('div'); bar.className = 'rv-wt-bar';
    if (!nrows) { var bar0 = true; }
    var b1 = document.createElement('a'); b1.href = 'javascript:select_switch_search(true);'; b1.className = 'rv-wt-gh'; b1.textContent = 'Tout sélectionner';
    var b2 = document.createElement('a'); b2.href = 'javascript:select_switch_search(false);'; b2.className = 'rv-wt-gh'; b2.textContent = 'Tout désélectionner';
    if (nrows) { bar.appendChild(b1); bar.appendChild(b2); }
    var sub = form ? form.querySelector('fieldset.submit-buttons') : null; if (sub) { sub.className += ' rv-wt-go'; bar.appendChild(sub); }
    var cap = document.createElement('div'); cap.className = 'rv-wt-cap';
    cap.textContent = h1 ? h1.textContent.replace(/sujets?/i, function (m) { return /s$/i.test(m) ? 'prophéties' : 'prophétie'; }).replace(/surveillés/i, 'surveillées').replace(/surveillé\b/i, 'surveillée') : '';
    if (bar.children.length) { panel.parentNode.insertBefore(bar, panel); }
     panel.parentNode.insertBefore(list, panel); panel.parentNode.insertBefore(cap, panel);
    panel.style.setProperty('display', 'none', 'important'); if (h1) { h1.style.setProperty('display', 'none', 'important'); }
    var gi = bar.querySelector('input[type="submit"]'); if (gi) { gi.value = fav ? 'Retirer la sélection des favoris' : gi.value.replace(/les sujets sélectionnés/i, 'la sélection'); }
  }
  try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); } } catch (e) { }
})();
/* Mon profil (Informations) : mise en page deux colonnes, sections en cartes, colonne d'avancement */
(function () {
  function el(t, c, h) { var e = document.createElement(t); if (c) { e.className = c; } if (h) { e.innerHTML = h; } return e; }
  function norm(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  function run() {
    var root = document.querySelector('.rv-pe'), form = root && root.querySelector('form#ucp');
    if (!form || root.classList.contains('pi-on') || !root.querySelector('.rv-hero') || !form.querySelector('h1.page-title')) { return; }
    var act = document.querySelector('#tabs li.activetab'); if (act && act.previousElementSibling) { return; }
    var DESC = { 'Compte': 'Les champs marqués d’un * sont obligatoires.', 'Ton personnage': 'Ce qui s’affiche à côté de chacun de tes hiboux.', 'Allégeance': 'Où va ta loyauté ? Tu peux en choisir plusieurs.', 'Karma': 'Ta place entre ténèbres et lumière.', 'Contacts': 'Ces informations seront visibles publiquement.', 'Tes données': '' };
    var GROUPS = [
      ['Identité', ['titre', 'statut', 'annee scolaire', 'genre', 'date de naissance', 'lieu de naissance', 'habitation']],
      ['Image', ['portrait', 'faceclaim']],
      ['Histoire', ['resume', 'citation']],
      ['Serment inviolable', ['serment inviolable', 'serment • type', 'serment • depuis', 'serment • citation', 'serment • infos', 'serment • profil']],
      ['Hors RP', ['multicomptes', 'credits', 'discord', 'absence']]
    ];
    var REN = { 'serment inviolable': 'Avec qui', 'serment • type': 'Type', 'serment • depuis': 'Depuis', 'serment • citation': 'Citation', 'serment • infos': 'Infos', 'serment • profil': 'Profil', 'changer votre mot de passe': 'Mot de passe' };
    var S3 = { 'genre': 1, 'date de naissance': 1, 'lieu de naissance': 1, 'habitation / colocation': 1 };
    var S6 = { 'resume': 1, 'citation': 1 };
    var hs = form.querySelectorAll('h1.page-title'), secs = [];
    for (var i = 0; i < hs.length; i++) {
      var h1 = hs[i], panel = h1.nextElementSibling; if (!panel || !/panel/.test(panel.className)) { continue; }
      var title = h1.textContent.replace(/^\s+|\s+$/g, ''), fs = panel.querySelector('fieldset'); if (!fs) { continue; }
      var sec = el('section', 'pi-sec'); sec.id = 'rv-s' + i;
      var head = el('div', 'pi-sh', '<span class="dm"></span><h2></h2><p></p><span class="ct"></span>');
      head.querySelector('h2').textContent = title; head.querySelector('p').textContent = DESC[title] || '';
      var body = el('div', 'pi-sb'); body.appendChild(fs); sec.appendChild(head); sec.appendChild(body);
      h1.parentNode.insertBefore(sec, h1); h1.parentNode.removeChild(h1); panel.parentNode.removeChild(panel);
      var kind = title === 'Compte' ? 'c' : title === 'Ton personnage' ? 'p' : title === 'Allégeance' ? 'a' : title === 'Karma' ? 'k' : title === 'Contacts' ? 'n' : 'd';
      var dls = [].slice.call(fs.children).filter(function (x) { return x.tagName === 'DL'; });
      var byKey = [];
      for (var d = 0; d < dls.length; d++) {
        var dl = dls[d], dt = dl.querySelector('dt'), dd = dl.querySelector('dd'); if (!dt) { continue; }
        var raw = dt.textContent.replace(/ /g, ' '), req = /\*/.test(raw), nm = raw.replace(/\*/g, '').replace(/\s*:\s*/g, ' ').replace(/\s+/g, ' ').trim(), key = norm(nm);
        byKey.push([key, dl]);
        var shown = REN[key] || nm;
        if (kind === 'a' || kind === 'k') { dt.style.display = 'none'; dl.className += ' pi-f s6'; continue; }
        if (kind === 'd') { dl.className += ' pi-f s6 pi-data'; continue; }
        dt.innerHTML = ''; var lb = el('label', 'pi-lb'); lb.appendChild(document.createTextNode(shown.charAt(0).toUpperCase() + shown.slice(1))); if (req) { lb.appendChild(el('b', '', '*')); } dt.appendChild(lb);
        dl.className += ' pi-f ' + (S6[key] ? 's6' : key === 'portrait' ? 's4' : S3[key] ? 's3' : 's2');
        if (kind === 'c' && key === 'changer votre mot de passe' && dd) { var a = dd.querySelector('a'); var href = a ? a.getAttribute('href') : '#'; dd.innerHTML = ''; var pw = el('div', 'pi-pw', '<span>••••••••••</span>'); var pa = el('a', '', 'Modifier'); pa.href = href; pa.target = '_blank'; pw.appendChild(pa); dd.appendChild(pw); }
        if (key === 'date de naissance' && dd) { var se = dd.querySelectorAll('select'), ip = dd.querySelector('input'); var g = el('div', 'pi-date'); for (var s = 0; s < se.length; s++) { g.appendChild(se[s]); } if (ip) { g.appendChild(ip); } dd.insertBefore(g, dd.firstChild); var tn = []; for (var n = dd.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3) { tn.push(n); } } for (var t = 0; t < tn.length; t++) { dd.removeChild(tn[t]); } }
        if (key === 'genre' && dd) { var ul = dd.querySelector('ul.profile_field_list'); if (ul) { ul.parentNode.removeChild(ul); } }
      }
      if (kind === 'p') {
        var used = {}, frag = [];
        for (var gI = 0; gI < GROUPS.length; gI++) {
          frag.push(el('div', 'pi-sub', GROUPS[gI][0]));
          for (var kI = 0; kI < GROUPS[gI][1].length; kI++) { for (var b = 0; b < byKey.length; b++) { if (!used[b] && byKey[b][0].indexOf(GROUPS[gI][1][kI]) === 0) { used[b] = 1; frag.push(byKey[b][1]); break; } } }
        }
        for (var b2 = 0; b2 < byKey.length; b2++) { if (!used[b2]) { frag.push(byKey[b2][1]); } }
        for (var f = 0; f < frag.length; f++) { fs.appendChild(frag[f]); }
      }
      secs.push({ el: sec, kind: kind, title: title, ct: head.querySelector('.ct') });
    }
    if (!secs.length) { return; }
    /* grille : colonne gauche + sections */
    var hero = root.querySelector('.rv-hero'); hero.style.marginLeft = '0'; hero.style.width = 'auto';
    var grid = el('div', 'pi-grid'), side = el('aside', 'pi-side'), main = el('div', 'pi-main');
    side.innerHTML = '<div class="pi-box"><h3 class="pi-bt">Ta fiche</h3><div class="pi-score"><b>0</b><span></span></div><div class="pi-prog"><i></i></div><ul class="pi-miss"></ul></div><div class="pi-box pi-navbox"><h3 class="pi-bt">Sections</h3><nav class="pi-nav"></nav></div><div class="pi-act"></div>';
    for (var m = 0; m < secs.length; m++) { main.appendChild(secs[m].el); }
    grid.appendChild(side); grid.appendChild(main);
    hero.parentNode.insertBefore(grid, hero.nextSibling);
    var sub = form.querySelector('fieldset.submit-buttons'); if (sub) { side.querySelector('.pi-act').appendChild(sub); }
    root.className += ' pi-on';
    /* calculs */
    var nav = side.querySelector('.pi-nav'), navA = [];
    for (var q = 0; q < secs.length; q++) { var na = el('a', '', ''); na.href = '#' + secs[q].el.id; na.appendChild(document.createTextNode(secs[q].title)); na.appendChild(el('em', '', '')); (function (a, s) { a.addEventListener('click', function (e) { e.preventDefault(); s.el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); })(na, secs[q]); nav.appendChild(na); navA.push(na); }
    function vis(x) { return x.offsetParent !== null; }
    function fields(sec) { return [].slice.call(sec.el.querySelectorAll('input[type=text],input[type=url],input[type=email],input[type=number],textarea,select')).filter(function (x) { return vis(x) && !/^rv-kdl$/.test(x.closest('dl').className); }); }
    function refresh() {
      var tot = 0, ok = 0, req = [], opt = [];
      for (var s = 0; s < secs.length; s++) {
        var sc = secs[s], c = sc.ct, a = navA[s], em = a.querySelector('em'), txt = '', cls = '';
        if (sc.kind === 'a') { var n = sc.el.querySelectorAll('input:checked').length; txt = n + (n > 1 ? ' choisies' : ' choisie'); cls = n ? 'ok' : ''; em.textContent = String(n); }
        else if (sc.kind === 'c' || sc.kind === 'p' || sc.kind === 'n') {
          var fl = fields(sc), o = 0;
          for (var f = 0; f < fl.length; f++) {
            var filled = (fl[f].value || '').replace(/\s/g, '') !== ''; if (filled) { o++; }
            var dl = fl[f].closest('dl'); fl[f].classList.toggle('miss', !filled && !!(dl && dl.querySelector('.pi-lb b')));
            if (!filled) { var lbl = dl && dl.querySelector('.pi-lb'); (dl && dl.querySelector('.pi-lb b') ? req : opt).push({ f: fl[f], t: lbl ? lbl.textContent.replace(/\*$/, '') : '' }); }
          }
          tot += fl.length; ok += o; txt = o + ' / ' + fl.length; cls = o === fl.length ? 'ok' : ''; em.textContent = o + '/' + fl.length;
        }
        if (c) { c.textContent = txt; c.className = 'ct ' + cls; c.style.display = txt ? '' : 'none'; }
        a.className = (cls === 'ok' ? 'ok ' : '') + (a.className.indexOf('on') > -1 ? 'on' : '');
      }
      var sb = side.querySelector('.pi-score'); sb.querySelector('b').textContent = String(ok); sb.querySelector('span').textContent = '/ ' + tot + ' champs remplis';
      side.querySelector('.pi-prog i').style.width = (tot ? Math.round(ok * 100 / tot) : 0) + '%';
      var ul = side.querySelector('.pi-miss'); ul.innerHTML = '';
      var list = req.slice(0, 4).map(function (x) { x.r = 1; return x; }).concat(opt.slice(0, 3));
      if (!req.length) { ul.appendChild(el('li', 'pi-done', 'Tous les champs obligatoires sont remplis.')); }
      list.forEach(function (x) { var li = el('li'), a = el('a', '', '<i></i>'); a.appendChild(document.createTextNode(x.t)); if (!x.r) { a.appendChild(el('em', '', 'facultatif')); } a.href = '#'; a.addEventListener('click', function (e) { e.preventDefault(); x.f.scrollIntoView({ behavior: 'smooth', block: 'center' }); try { x.f.focus({ preventScroll: true }); } catch (er) { } }); li.appendChild(a); ul.appendChild(li); });
    }
    var tm = null; function later() { clearTimeout(tm); tm = setTimeout(refresh, 60); }
    root.addEventListener('input', later); root.addEventListener('change', later); refresh();
    function spy() { var cur = 0; for (var s = 0; s < secs.length; s++) { if (secs[s].el.getBoundingClientRect().top < 160) { cur = s; } } for (var z = 0; z < navA.length; z++) { navA[z].classList.toggle('on', z === cur); } }
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }
  try { if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); } } catch (e) { if (window.console) { console.log('rv-pi', e); } }
})();
/* Switcheroo : libellé du bouton de connexion s'il est vide */
(function () {
  function fix() {
    var b = document.querySelectorAll('.switcheroo__form-button');
    for (var i = 0; i < b.length; i++) {
      var x = b[i];
      if (x.tagName === 'INPUT') { if (!x.value) { x.value = 'Connexion'; } }
      else if (!(x.textContent || '').replace(/\s/g, '')) { x.textContent = 'Connexion'; }
    }
  }
  try { new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true }); fix(); } catch (e) { }
})();

/* ===== REVELIO : pages catégorie Poudlard, Pré-au-Lard, Londres, Ministère (lieux + maisons pour Poudlard) ===== */
(function () {
	function run() {
		if (!/^\/c\d+/.test(location.pathname)) { return; }
		var main = document.getElementById('main-content');
		var card = main && main.querySelector('.forabg');
		var rvx = main && main.querySelector('.rvx');
		if (!card || !rvx) { return; }
		var title = card.querySelector('.table-title');
		function norm(s) { s = (s || '').toLowerCase(); if (s.normalize) { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } return s.replace(/[’']/g, "'").replace(/\s+/g, ' ').trim(); }
		var CATS = [
			{ m: 'poudlard', roman: 'IV', name: 'Poudlard', hero: 'img/lieux/poudlard-nuit.jpg', tag: 'L’université de sorcellerie, étage par étage.', desc: 'Le cœur de la vie universitaire, organisé par zones du château. Les lieux précis sont des sujets RP dans l’espace concerné.', lab: 'Les lieux du château' },
			{ m: 'pre-au-lard', roman: 'V', name: 'Pré-au-Lard', hero: 'img/categories/preaulard.jpg', tag: 'Le village sorcier et ses environs.', desc: 'Auberges, boutiques et ruelles : l’escapade préférée des étudiants, et un lieu de rencontre pour les adultes.', lab: 'Les lieux du village' },
			{ m: 'londres', roman: 'VI', name: 'Londres', hero: 'img/categories/londres.jpg', tag: 'Le Londres sorcier, du Chaudron Baveur à la voie 9¾.', desc: 'Le Chemin de Traverse, l’Allée des Embrumes, Sainte-Mangouste et la ville moldue : là où les deux mondes se croisent chaque jour.', lab: 'Les lieux de Londres' },
			{ m: 'ministere de la magie', roman: 'VII', name: 'Le Ministère de la Magie', hero: 'img/categories/ministere.jpg', tag: 'Le pouvoir sorcier, sous Whitehall.', desc: 'Lois, justice, permis et Aurors : là où se signe ce qui gouverne la vie des sorciers.', lab: 'Les lieux du Ministère' }
		];
		var CAT = null;
		if (title) { var tn = norm(title.textContent); CATS.forEach(function (c) { if (!CAT && tn.indexOf(c.m) > -1) { CAT = c; } }); }
		if (!CAT) { return; }
		var base = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
		var sc = document.querySelector('script[src*="revelio.js"]');
		if (sc) { base = sc.getAttribute('src').replace(/revelio\.js.*$/, ''); }
		var IMG = {
			'le grand hall': 'img/lieux/grand-hall.jpg', 'les salles de cours': 'img/lieux/salles-de-cours.jpg',
			'la bibliotheque': 'img/lieux/bibliotheque.jpg', 'la foret interdite': 'img/lieux/foret-interdite.jpg', 'le lac noir': 'img/lieux/lac-noir.jpg', 'exterieur de poudlard': 'img/lieux/foret-interdite.jpg',
			'le terrain de quidditch': 'img/lieux/terrain-quidditch.jpg', 'couloir et passage secrets': 'img/lieux/couloirs.jpg',
			"l'infirmerie": 'img/lieux/infirmerie.jpg', 'le bureau du directeur': 'img/lieux/bureau-directeur.jpg',
			'le chaudron baveur': 'img/lieux/chaudron-baveur.jpg', 'le londres moldu': 'img/lieux/londres-moldu.jpg', "l'atrium": 'img/lieux/atrium.jpg', 'le bureau de la ministre': 'img/lieux/bureau-ministre.jpg', 'le departement de la justice magique': 'img/lieux/justice-magique.jpg', "le departement de l'instruction magique": 'img/lieux/instruction-magique.jpg', 'les relations avec les personnes sans pouvoirs magiques': 'img/lieux/relations-sans-pouvoirs.jpg', 'sainte-mangouste': 'img/lieux/sainte-mangouste.jpg', 'sainte mangouste': 'img/lieux/sainte-mangouste.jpg', "king's cross, voie 9¾": 'img/lieux/kings-cross.jpg', 'le chemin de traverse': ([11,12,1,2,3].indexOf(new Date().getMonth() + 1) > -1 ? 'img/lieux/chemin-de-traverse.jpg' : 'img/lieux/chemin-de-traverse-ete.jpg'), "l'allee des embrumes": 'img/lieux/allee-des-embrumes.jpg',
			'salle commune de gryffondor': 'img/lieux/salle-commune-gryffondor.jpg', 'dortoirs de gryffondor': 'img/lieux/dortoirs-gryffondor.jpg',
			'salle commune de serdaigle': 'img/lieux/salle-commune-serdaigle.jpg',
			'dortoirs de serdaigle': 'img/lieux/dortoirs-serdaigle.jpg',
			'salle commune de poufsouffle': 'img/lieux/salle-commune-poufsouffle.jpg', 'dortoirs de poufsouffle': 'img/lieux/dortoirs-poufsouffle.jpg',
			'salle commune de serpentard': 'img/lieux/salle-commune-serpentard.jpg', 'dortoirs de serpentard': 'img/lieux/dortoirs-serpentard.jpg'
		};
		var DESC = {
			'le grand hall': 'Le cœur du château : arrivées, rencontres au détour de l’escalier, annonces du directeur.',
			'les salles de cours': 'Cours, travaux pratiques et retenues, de la métamorphose aux potions.',
			'la bibliotheque': 'Recherches, section interdite et nuits de révision.',
			'la foret interdite': 'Créatures, secrets et dangers : on n’y entre pas sans raison.',
			'le lac noir': 'Sirènes, calamar géant et rives silencieuses.',
			'exterieur de poudlard': 'Parc, forêt, lac et cabane : tout ce qui se passe hors des murs.',
			'le terrain de quidditch': 'Entraînements, matchs et rivalités entre maisons.',
			'couloir et passage secrets': 'Tours, passages dérobés et salles que l’on ne trouve qu’en cherchant.',
			"l'infirmerie": 'Soins, convalescences et visites tardives.',
			'le bureau du directeur': 'Audiences, convocations et secrets de l’université.',
			'la grand-rue': 'Boutiques, vitrines et ruelles du village.',
			'farces pour sorciers facetieux': 'La boutique des jumeaux Weasley : farces, attrapes et gadgets.',
			'les trois balais': 'L’auberge du village : bièraubeurre, rendez-vous et conversations.',
			'la tete de sanglier': 'Le bar d’Abelforth : rencontres discrètes et marchés douteux.',
			'le salon de the de madame pieddodu': 'Le salon de thé du village : rendez-vous et confidences.',
			'la poste et la consigne': 'Courrier, hiboux et consigne des téléphones.',
			'la cabane hurlante': 'Légendes, défis et nuits sans lune.',
			'la gare de pre-au-lard': 'Arrivées du Poudlard Express et départs vers Londres.',
			'le chaudron baveur': 'Le poste-frontière du Londres sorcier : contrôles, rencontres et rumeurs autour du comptoir.',
			'le chemin de traverse': 'Boutiques, banque et baguettiers : le cœur marchand du Londres sorcier.',
			"l'allee des embrumes": 'Magie noire, objets douteux et marchands qu’on ne présente pas.',
			'sainte-mangouste': 'Soins, urgences et chambres de convalescence.',
			"king's cross, voie 9¾": 'Départs et retours du Poudlard Express.',
			'le londres moldu': 'La ville des personnes sans pouvoirs magiques, au-delà des enclaves.',
			"l'atrium": 'Le hall du Ministère : fontaine, cheminées et files d’attente.',
			'le bureau de la ministre': 'Audiences, décisions et pouvoir.',
			'le departement de la justice magique': 'Aurors, tribunaux et salle d’audience du Magenmagot.',
			"le departement de l'instruction magique": 'Collèges, Registre et permis de baguette.',
			'les relations avec les personnes sans pouvoirs magiques': 'Sauf-conduits, Chambres mixtes et liaison avec les États moldus.',
			'le departement des mysteres': 'Salles closes et secrets du Ministère.',
			'le poste des veilleurs': 'Le corps armé de la Confédération : missions, rapports et dossiers de Nurmengard.'
		};
		var HOUSES = [
			{ k: 'gryffondor', c: '#d65a6b', crest: 'img/ecussons/Gryffondor.png', tag: 'Courage, audace et loyauté.' },
			{ k: 'serdaigle', c: '#6fb0cf', crest: 'img/ecussons/Serdaigle.png', tag: 'Savoir, esprit et curiosité.' },
			{ k: 'serpentard', c: '#5fc4a0', crest: 'img/ecussons/Serpentard.png', tag: 'Ambition, ruse et détermination.' },
			{ k: 'poufsouffle', c: '#d9b650', crest: 'img/ecussons/Poufsouffle.png', tag: 'Travail, patience et justice.' }
		];
		function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt !== undefined && txt !== null) { e.textContent = txt; } return e; }
		function link(cls, txt, href) { var a = h('a', cls, txt); a.href = href || '#'; return a; }
		function clean(s) { return (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
		function num(n) { if (!n) { return 0; } var t = n.firstChild ? (n.firstChild.nodeValue || '') : ''; var v = parseInt(t.replace(/\D/g, ''), 10); return isNaN(v) ? 0 : v; }

		/* lecture des forums */
		var rows = [];
		Array.prototype.forEach.call(card.querySelectorAll('li.row'), function (row) {
			var a = row.querySelector('a.forumtitle');
			if (!a) { return; }
			var subs = [];
			Array.prototype.forEach.call(row.querySelectorAll('dd.dterm a.gensmall'), function (s) { subs.push({ name: clean(s.textContent), href: s.getAttribute('href') }); });
			var lp = row.querySelector('dd.lastpost .lastpost-infos');
			var ta = lp ? lp.querySelector('a') : null;
			var who = row.querySelector('dd.lastpost a.gensmall');
			var date = '';
			if (lp) { Array.prototype.forEach.call(lp.childNodes, function (nd) { if (nd.nodeType === 3) { date += nd.nodeValue; } }); }
			date = clean(date).replace(/\s*\bpar\b\s*$/i, '');
			var whoTxt = who ? clean(who.textContent) : '';
			rows.push({
				name: clean(a.textContent), href: a.getAttribute('href'), subs: subs,
				topics: num(row.querySelector('dd.topics')), posts: num(row.querySelector('dd.posts')),
				lastTitle: ta && clean(ta.getAttribute('title') || ta.textContent) ? clean(ta.getAttribute('title') || ta.textContent) : '', lastHref: ta ? ta.getAttribute('href') : '',
				lastRest: date && whoTxt ? date + ' · ' + whoTxt : (date || whoTxt), lastBy: whoTxt
			});
		});
		if (!rows.length) { return; }
		function imgOf(name) { var p = IMG[norm(name)]; return p ? base + p : ''; }
		function foot(r) {
			var f = h('div', 'cp-cf');
			var s = h('span');
			s.appendChild(h('b', '', String(r.topics))); s.appendChild(document.createTextNode(' prophéties · '));
			s.appendChild(h('b', '', String(r.posts))); s.appendChild(document.createTextNode(' hiboux'));
			f.appendChild(s);
			f.appendChild(h('span', '', r.lastTitle || '—'));
			return f;
		}

		var places = [], houses = [], topics = 0, posts = 0, last = null;
		rows.forEach(function (r) {
			topics += r.topics; posts += r.posts;
			if (r.lastTitle && (!last || (window.__rvTs && window.__rvTs(r.lastRest) > window.__rvTs(last.lastRest)))) { last = r; }
			var n = norm(r.name), hs = null;
			HOUSES.forEach(function (x) { if (n.indexOf('maison') === 0 && n.indexOf(x.k) > -1) { hs = x; } });
			if (hs) { houses.push({ r: r, h: hs }); } else { places.push(r); }
		});

		var root = h('div', 'cpx');
		/* bandeau */
		var hero = h('section', 'cp-hero');
		hero.style.setProperty('--cp-img', 'url(' + base + CAT.hero + ')');
		var hi = h('div', 'cp-hi');
		var num1 = h('div', 'cp-num', CAT.roman); num1.appendChild(h('i')); hi.appendChild(num1);
		hi.appendChild(h('h1', '', CAT.name));
		hi.appendChild(h('p', 'cp-tag', CAT.tag));
		hi.appendChild(h('p', 'cp-desc', CAT.desc));
		hero.appendChild(hi);
		var st = h('div', 'cp-st');
		var s1 = h('div'); s1.appendChild(h('b', '', String(topics))); s1.appendChild(document.createTextNode('prophéties'));
		var s2 = h('div'); s2.appendChild(h('b', '', String(posts))); s2.appendChild(document.createTextNode('hiboux'));
		st.appendChild(s1); st.appendChild(s2); hero.appendChild(st);
		var lb = h('div', 'cp-last');
		lb.appendChild(h('span', 'dm', last && last.lastBy ? last.lastBy.charAt(0).toUpperCase() : '✦'));
		var lt = h('div'); lt.appendChild(h('small', '', 'Dernier hibou'));
		if (last) { var sa = h('strong'); var sl = link('', last.lastTitle.split('|')[0].replace(/\s+$/, ''), last.lastHref); sl.title = last.lastTitle; sa.appendChild(sl); lt.appendChild(sa); lt.appendChild(h('span', '', last.lastRest)); }
		else { lt.appendChild(h('strong', '', 'Aucun hibou')); lt.appendChild(h('span', '', 'pour le moment')); }
		lb.appendChild(lt);
		var act = h('div', 'cp-act');
		var mark = main.querySelector('ul.linklist li.rightside a[href*="mark=forums"]');
		if (mark) { act.appendChild(link('', 'Marquer comme lu', mark.getAttribute('href'))); }
		act.appendChild(link('g', 'Nouveaux hiboux', '/search?search_id=newposts'));
		lb.appendChild(act); hero.appendChild(lb);
		root.appendChild(hero);

		/* lieux */
		if (places.length) {
			var lab = h('div', 'cp-lab', CAT.lab); lab.appendChild(h('em', '', 'Choisis où se déroule ta scène')); root.appendChild(lab);
			var grid = h('div', 'cp-grid');
			places.forEach(function (r) {
				var art = h('article', 'cp-card');
				var im = imgOf(r.name), ci = h('div', 'cp-ci');
				if (im) { ci.style.backgroundImage = 'url(' + im + ')'; } else { ci.className += ' none'; }
				art.appendChild(ci);
				var cb = h('div', 'cp-cb'), h3 = h('h3'); h3.appendChild(link('', r.name, r.href)); cb.appendChild(h3);
				var d = DESC[norm(r.name)]; if (d) { cb.appendChild(h('p', '', d)); }
				if (r.subs.length) { var ch = h('div', 'cp-chips'); r.subs.forEach(function (s) { ch.appendChild(link('', s.name, s.href)); }); cb.appendChild(ch); }
				cb.appendChild(foot(r)); art.appendChild(cb); grid.appendChild(art);
			});
			root.appendChild(grid);
		}
		/* maisons */
		if (houses.length) {
			var lab2 = h('div', 'cp-lab', 'Les quatre maisons'); lab2.appendChild(h('em', '', 'Salles communes et dortoirs')); root.appendChild(lab2);
			var hg = h('div', 'cp-hg');
			houses.forEach(function (o) {
				var art = h('article', 'cp-h'); art.style.setProperty('--c', o.h.c);
				var hh = h('div', 'cp-hh'), im = h('img'); im.src = base + o.h.crest; im.alt = ''; hh.appendChild(im);
				var tx = h('div'), h3 = h('h3'); h3.appendChild(link('', o.r.name, o.r.href)); tx.appendChild(h3); tx.appendChild(h('p', '', o.h.tag)); hh.appendChild(tx); art.appendChild(hh);
				var ht = h('div', 'cp-ht');
				o.r.subs.forEach(function (s) {
					var n = norm(s.name), label = n.indexOf('dortoir') > -1 ? 'Dortoirs' : (n.indexOf('commune') > -1 ? 'Salle Commune' : s.name);
					var p = imgOf(s.name), a = link('cp-t', '', s.href);
					if (p) { a.style.backgroundImage = 'url(' + p + ')'; }
					else { a.className += ' empty'; var ci = h('img'); ci.src = base + o.h.crest; ci.alt = ''; a.appendChild(ci); }
					a.appendChild(h('span', '', label)); ht.appendChild(a);
				});
				art.appendChild(ht); art.appendChild(foot(o.r)); hg.appendChild(art);
			});
			root.appendChild(hg);
		}
		rvx.parentNode.insertBefore(root, rvx);
		document.body.className += ' rv-catp';
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : page Hauts-faits (page HTML contenant <div id="rv-hf"></div>) ===== */
(function () {
	function run() {
		var root = document.getElementById('rv-hf');
		function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt !== undefined && txt !== null) { e.textContent = txt; } return e; }
		function norm(s) { s = (s || '').toLowerCase(); if (s.normalize) { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } return s.replace(/[^a-z0-9?]+/g, ' ').replace(/^ | $/g, ''); }
		var ICON = {
			wand: 'M4 20L16 8M16 8l2-2M14 3v2M20 9h2M18 5l1-1M21 3l-1 1', flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3-4z',
			shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
			feather: 'M20.2 3.8a6 6 0 0 0-8.5 0L5 10.5V19h8.5l6.7-6.7a6 6 0 0 0 0-8.5zM16 8 3 21M17.5 15H9', moon: 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z',
			star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
			key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4',
			eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
			book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z', scroll: 'M8 21h11a2 2 0 0 0 2-2v-1H10v1a2 2 0 0 1-2 2zM8 21a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4M19 18V5a2 2 0 0 0-2-2H6',
			bag: 'M6 8h12l1.5 12h-15zM9 8V6a3 3 0 0 1 6 0v2', gem: 'M6 3h12l4 6-10 12L2 9zM2 9h20M12 21 8 9l4-6 4 6z', broom: 'M3 21l9-9M12 12l5-5 4 4-5 5zM15 9l3 3',
			lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4', heart: 'M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z',
			rings: 'M9 12m-5.5 0a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M15 12m-5.5 0a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0'
		};
		var R = { C: { label: 'Commun', c: '#a8a193', t: '#d4cfc0' }, R: { label: 'Rare', c: '#4f9fc9', t: '#8fcbea' }, E: { label: 'Épique', c: '#9a62c9', t: '#c9a2ec' }, L: { label: 'Légendaire', c: '#c9972f', t: '#f0d28f' } };
		var CATS = ['Tous', 'RP', 'IRL', 'IG', 'Monde'];
		/* [catégorie, rareté, icône, nom, description, source, règle automatique ou clé secrète] */
		var DEFS = [
			['RP', 'C', 'feather', 'Premier hibou', 'Poster son premier message.', 'auto', { posts: 1 }],
			['RP', 'C', 'scroll', 'Conteur', 'Poster dix messages.', 'auto', { posts: 10 }],
			['RP', 'R', 'feather', 'Plume d’or', 'Poster 250 messages.', 'auto', { posts: 250 }],
			['RP', 'L', 'star', 'Légende de Poudlard', 'Poster 1 000 messages.', 'auto', { posts: 1000 }],
			['RP', 'C', 'moon', 'Retourneur de temps', 'Écrire son premier flashback.', 'staff'],
			['RP', 'C', 'book', 'Élève de première classe', 'Assister à son premier cours.', 'staff'],
			['RP', 'R', 'flame', 'Duelliste', 'Remporter un duel officiel.', 'staff'],
			['RP', 'R', 'book', 'Fresque vivante', 'Participer à cinq RP de groupe.', 'staff'],
			['RP', 'R', 'heart', 'Les histoires de camarades', 'Terminer le fil RP de trois personnages du forum.', 'staff'],
			['RP', 'R', 'flame', 'Y’a pas de troll !', 'Survivre à un événement du staff à Pré-au-Lard.', 'staff'],
			['RP', 'R', 'broom', 'Un bon coup de balai', 'Battre le temps d’Imelda lors d’une course de balai.', 'staff'],
			['RP', 'E', 'rings', 'Serment tenu', 'Prononcer un serment inviolable.', 'staff'],
			['RP', 'E', 'star', 'Champion du Tournoi', 'Participer à un Event du staff.', 'staff'],
			['RP', 'E', 'eye', 'Par la barbe de Merlin !', 'Réussir une série d’épreuves lancée par le staff.', 'staff'],
			['RP', 'E', 'shield', 'Gardien des créatures', 'Sauver une créature lors d’un événement.', 'staff'],
			['RP', 'L', 'eye', '???', 'Ce haut-fait reste secret.', 'staff', { secret: 'Secret RP' }],
			['IRL', 'C', 'shield', 'Bienvenue', 'Faire valider sa fiche : rejoindre le groupe des élèves.', 'staff'],
			['IRL', 'C', 'scroll', 'Une Répartition fracassante', 'Être réparti dans une maison.', 'staff'],
			['IRL', 'R', 'bolt', 'Fidèle', 'Être inscrit depuis trente jours.', 'auto', { days: 30 }],
			['IRL', 'E', 'moon', 'Une année à Poudlard', 'Être inscrit depuis un an.', 'auto', { days: 365 }],
			['IRL', 'R', 'heart', 'Parrain', 'Parrainer un nouveau membre.', 'staff'],
			['IRL', 'R', 'star', 'Révélation du mois', 'Être choisi comme meilleur nouveau venu.', 'staff'],
			['IRL', 'E', 'feather', 'Plume du mois', 'Signer le meilleur RP du mois.', 'staff'],
			['IRL', 'E', 'shield', 'Esprit de maison', 'Faire vivre sa maison au quotidien.', 'staff'],
			['IRL', 'E', 'heart', 'Élu', 'Être choisi par le peuple du forum.', 'staff'],
			['IRL', 'E', 'moon', 'Pionnier', 'Avoir rejoint REVELIO pendant sa première année.', 'staff'],
			['IRL', 'L', 'gem', 'Coupe des maisons', 'Faire gagner sa maison en fin d’année.', 'staff'],
			['IRL', 'L', 'gem', 'Maître de Poudlard', 'Obtenir tous les autres hauts-faits.', 'staff', { plat: true }],
			['IG', 'C', 'wand', 'Premier sort', 'Lancer un sort pour la première fois.', 'staff'],
			['IG', 'R', 'flask', 'Maître des potions', 'Réussir dix potions.', 'staff'],
			['IG', 'R', 'key', 'Chasseur de trésors', 'Trouver cinq objets cachés.', 'staff'],
			['IG', 'R', 'wand', 'Sur le bout de la baguette', 'Apprendre tous les sortilèges du guidebook.', 'staff'],
			['IG', 'R', 'book', 'Main verte', 'Réussir tous les cours de botanique.', 'staff'],
			['IG', 'R', 'shield', 'Jamais deux sans trois', 'Améliorer un équipement trois fois.', 'staff'],
			['IG', 'E', 'bag', 'Millionnaire', 'Posséder 10 000 gallions.', 'staff'],
			['IG', 'E', 'flask', 'Potions à profusion', 'Préparer tous les types de potions.', 'staff'],
			['IG', 'E', 'gem', 'Collectionnite', 'Compléter toutes les collections de la fiche technique.', 'staff'],
			['IG', 'E', 'scroll', 'Une bonne âme', 'Terminer toutes les quêtes annexes.', 'staff'],
			['IG', 'L', 'star', 'Un effort exceptionnel', 'Atteindre le niveau maximum.', 'staff'],
			['IG', 'L', 'broom', 'Animagus', 'Découvrir sa forme animale.', 'staff'],
			['Monde', 'C', 'key', 'Premiers pas', 'Jouer une scène au Grand Hall.', 'staff'],
			['Monde', 'C', 'broom', 'Escapade à Pré-au-Lard', 'Jouer une scène au village.', 'staff'],
			['Monde', 'R', 'book', 'Cartographe', 'Jouer dans les six ailes du château.', 'staff'],
			['Monde', 'R', 'moon', 'Sous la surface', 'Jouer dans les sous-sols du château.', 'staff'],
			['Monde', 'R', 'flame', 'Au cœur de la forêt', 'Jouer une scène dans la Forêt interdite.', 'staff'],
			['Monde', 'R', 'key', 'Une vue imprenable', 'Jouer une scène au sommet de la tour du directeur.', 'staff'],
			['Monde', 'R', 'wand', '???', 'Ce haut-fait reste secret.', 'staff', { secret: 'Secret Monde 1' }],
			['Monde', 'E', 'eye', 'Salle sur demande', 'Trouver la salle qui apparaît à qui la cherche.', 'staff'],
			['Monde', 'E', 'key', 'Soif d’aventure', 'Découvrir tous les lieux de la carte.', 'staff'],
			['Monde', 'E', 'eye', '???', 'Ce haut-fait reste secret.', 'staff', { secret: 'Secret Monde 2' }],
			['Monde', 'L', 'gem', 'Explorateur du monde', 'Jouer dans les douze hameaux du monde.', 'staff'],
			['Monde', 'L', 'eye', '???', 'Ce haut-fait reste secret.', 'staff', { secret: 'Secret Monde 3' }]
		];

		var qs = (location.search.match(/[?&]u=(\d+)/) || [])[1];
		var ud = window._userdata || {};
		var uid = qs || (ud.user_id > 0 ? String(ud.user_id) : '');
		if (root) {
			root.className = (root.className ? root.className + ' ' : '') + 'hf-root';
			if (uid) { root.appendChild(h('div', 'hf-empty', 'Chargement des hauts-faits…')); }
		}

		function fields(doc) {
			var out = {};
			Array.prototype.forEach.call(doc.querySelectorAll('dt'), function (dt) {
				var dd = dt.nextElementSibling;
				while (dd && dd.tagName !== 'DD') { dd = dd.nextElementSibling; }
				if (!dd) { return; }
				var k = norm(dt.textContent);
				if (k && !(k in out)) { out[k] = dd.textContent.replace(/\u00a0/g, ' ').replace(/^\s+|\s+$/g, ''); out[k + '#html'] = dd; }
			});
			if (location.hash === '#debug') { try { console.log('RV champs', Object.keys(out).filter(function (x) { return x.indexOf('#') < 0; })); } catch (e) { } }
			return out;
		}
		function parseStaff(node) {
			var map = {};
			if (!node) { return map; }
			var txt = node.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
			txt.split(/\n+/).forEach(function (line) {
				var p = line.split('|').map(function (x) { return x.replace(/^\s+|\s+$/g, ''); });
				if (!p[0]) { return; }
				var e = { date: '', cur: null, max: null, reveal: '' };
				var m = (p[1] || '').match(/^(\d+)\s*\/\s*(\d+)$/);
				if (m) { e.cur = parseInt(m[1], 10); e.max = parseInt(m[2], 10); } else { e.date = p[1] || ''; }
				e.reveal = p[2] || '';
				map[norm(p[0])] = e;
			});
			return map;
		}
		function build(f, name) {
			var posts = parseInt((f['messages'] || '0').replace(/\D/g, ''), 10) || 0;
			var days = null, dm = (f['date d inscription'] || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
			if (dm) { days = Math.floor((Date.now() - new Date(+dm[3], +dm[2] - 1, +dm[1]).getTime()) / 864e5); }
			var staff = parseStaff(f['hauts faits#html'] || f['haut faits#html'] || f['haut fait#html'] || f['hauts fait#html']);
			var all = DEFS.map(function (d) {
				var x = d[6] || {}, r = R[d[1]], got = false, cur = null, max = null, date = '', nm = d[3], desc = d[4], secret = !!x.secret, ic = d[2];
				if (x.posts) { cur = Math.min(posts, x.posts); max = x.posts; got = posts >= x.posts; }
				else if (x.days) { cur = Math.min(days || 0, x.days); max = x.days; got = days !== null && days >= x.days; }
				else if (!x.plat) {
					var s = staff[norm(secret ? x.secret : nm)];
					if (s) { if (s.date) { got = true; date = /^\d/.test(s.date) ? s.date : ''; } else if (s.max) { cur = s.cur; max = s.max; got = s.cur >= s.max; } else { got = true; }
						if (got && secret) { secret = false; if (s.reveal) { nm = s.reveal; } desc = 'Haut-fait secret découvert.'; ic = d[2]; } }
				}
				return { cat: d[0], rk: d[1], r: r, icon: secret ? 'lock' : ic, name: nm, desc: desc, src: d[5], got: got, secret: secret, cur: cur, max: max, date: date, plat: !!x.plat };
			});
			var others = all.filter(function (a) { return !a.plat; });
			var plat = all.filter(function (a) { return a.plat; })[0];
			if (plat) { plat.cur = others.filter(function (a) { return a.got; }).length; plat.max = others.length; plat.got = plat.cur === plat.max; }
			return all;
		}
		/* ---- Aperçu sur le profil : <div class="rv-hfmini" data-u="ID" data-n="Nom"> ---- */
		function mini(box) {
			var u = box.getAttribute('data-u');
			if (!u) { return; }
			var x = new XMLHttpRequest();
			x.open('GET', '/u' + u, true);
			x.onload = function () {
				if (x.status !== 200) { return; }
				var f = fields(new DOMParser().parseFromString(x.responseText, 'text/html'));
				var all = build(f, '');
				var on = all.filter(function (a) { return a.got; }).length;
				var bx = box.closest ? box.closest('.pa-badgebox') : null;
				if (bx) {
					var bn = bx.querySelector('.pa-bh-n'), bb = bx.querySelector('.pa-bar b');
					if (bn) { bn.innerHTML = on + '<i> / ' + all.length + '</i>'; }
					if (bb) { bb.style.width = Math.round(on / all.length * 100) + '%'; }
				}
				box.innerHTML = '';
				var GROUPS = [['RP', 'Récompenses RP'], ['IRL', 'Récompenses IRL'], ['IG', 'Récompenses IG'], ['Monde', 'Exploration du monde']];
				GROUPS.forEach(function (g) {
					var items = all.filter(function (a) { return a.cat === g[0]; });
					var n = items.filter(function (a) { return a.got; }).length;
					var row = h('div', 'pa-brow'), tag = h('div', 'pa-btag');
					tag.appendChild(h('span', '', g[1]));
					var em = h('em'); em.appendChild(h('b', '', String(n))); em.appendChild(document.createTextNode(' / ' + items.length + ' obtenus')); tag.appendChild(em);
					row.appendChild(tag);
					var grid = h('div', 'pa-bgrid');
					items.slice().sort(function (a, b) { return (b.got ? 1 : 0) - (a.got ? 1 : 0); }).forEach(function (a) {
						var bd = h('div', 'pa-badge' + (a.got ? '' : ' pa-badge-off'));
						bd.title = a.got ? a.name + (a.date ? ' · ' + a.date : '') : (a.secret ? 'Haut-fait secret' : a.name + ' · à débloquer');
						bd.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICON[a.icon] + '"/></svg>';
						grid.appendChild(bd);
					});
					row.appendChild(grid); box.appendChild(row);
				});
			};
			x.send();
		}
		window.RVHF = { fields: fields, build: build };
		var tries = 0, iv = setInterval(function () {
			var b = document.querySelector('.rv-hfmini:not([data-done])');
			if (b) { b.setAttribute('data-done', '1'); mini(b); clearInterval(iv); }
			else if (++tries > 40) { clearInterval(iv); }
		}, 150);
		if (!root) { return; }
		if (!uid) { root.appendChild(h('div', 'hf-empty', 'Connecte-toi pour voir tes hauts-faits.')); return; }

		function render(all, name, f, S) {
			root.innerHTML = '';
			var on = all.filter(function (a) { return a.got; }).length, total = all.length;
			var who = h('div', 'hf-who'), dm = h('div', 'hf-dm'); dm.appendChild(h('span', '', (name || '?').replace(/[^A-Za-zÀ-ÿ ]/g, '').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase()));
			who.appendChild(dm);
			var wt = h('div'); wt.appendChild(h('div', 'hf-eyebrow', 'Revelio · Profil de ' + name)); wt.appendChild(h('h1', '', 'Hauts-faits'));
			var meta = [];
			var an = (f['annee scolaire'] || '').replace(/^[\s-]+|[\s-]+$/g, ''); if (an) { meta.push(an); }
			var ti = f['titre'] || ''; if (ti && !/^aucun/i.test(ti)) { meta.push(ti.length > 40 ? '' : ti); }
			meta = meta.filter(Boolean);
			if (meta.length) { var mm = h('div', 'hf-m'); meta.forEach(function (t, i) { if (i) { mm.appendChild(h('i')); } mm.appendChild(h('b', '', t)); }); wt.appendChild(mm); }
			who.appendChild(wt); root.appendChild(who);
			root.appendChild(h('p', 'hf-lead', 'Chaque haut-fait raconte un moment du personnage ou de son joueur : un sort lancé, un coin du château exploré, un titre remporté ou un cap franchi sur le forum.'));
			var top = h('div', 'hf-top');
			var sum = h('section', 'hf-sum'), sn = h('div', 'hf-sum-n', String(on)); sn.appendChild(h('i', '', '/ ' + total)); sn.appendChild(h('span', '', 'hauts-faits obtenus')); sum.appendChild(sn);
			var bar = h('div', 'hf-bar'), bb = h('b'); bb.style.width = Math.round(on / total * 100) + '%'; bar.appendChild(bb); sum.appendChild(bar);
			var rar = h('div', 'hf-rar');
			['C', 'R', 'E', 'L'].forEach(function (k) { var d = h('div'); d.style.setProperty('--c', R[k].c); d.appendChild(h('i')); d.appendChild(h('b', '', String(all.filter(function (a) { return a.got && a.rk === k; }).length))); d.appendChild(document.createTextNode(' ' + R[k].label + 's')); rar.appendChild(d); });
			sum.appendChild(rar);
			var nAuto = all.filter(function (a) { return a.src === 'auto'; }).length;
			var pts = h('div', 'hf-pts'); pts.appendChild(h('b', '', String(nAuto))); pts.appendChild(document.createTextNode(' automatiques · ')); pts.appendChild(h('b', '', String(total - nAuto))); pts.appendChild(document.createTextNode(' validés par le staff'));
			sum.appendChild(pts); top.appendChild(sum);
			var best = null;
			all.forEach(function (a) { if (!a.got && a.max && !a.secret && !a.plat && (!best || a.cur / a.max > best.cur / best.max)) { best = a; } });
			if (best) {
				var nx = h('section', 'hf-next'), hx = h('div', 'hf-hex'); hx.style.setProperty('--c', best.r.c); hx.style.setProperty('--t', best.r.t);
				hx.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICON[best.icon] + '"/></svg>'; nx.appendChild(hx);
				var nb = h('div'); nb.style.cssText = 'flex:1;min-width:0'; nb.appendChild(h('small', '', 'Presque là')); nb.appendChild(h('h3', '', best.name)); nb.appendChild(h('p', '', best.desc));
				var pw = h('div', 'hf-pgw'); pw.style.setProperty('--c', best.r.c); var pg = h('div', 'hf-pg'), pi = h('i'); pi.style.width = Math.round(best.cur / best.max * 100) + '%'; pg.appendChild(pi); pw.appendChild(pg);
				var pc = h('span', '', best.cur + ' / ' + best.max); pc.style.cssText = 'font-size:11px;color:#cfc9ba'; pw.appendChild(pc); nb.appendChild(pw); nx.appendChild(nb); top.appendChild(nx);
			}
			root.appendChild(top);
			var tools = h('div', 'hf-tools'), tabs = h('div', 'hf-tabs'), sts = h('div', 'hf-st');
			CATS.forEach(function (l, i) { var b = h('button', 'hf-tab' + (i === S.cat ? ' on' : ''), l); b.type = 'button'; b.appendChild(h('em', '', String(i === 0 ? total : all.filter(function (a) { return a.cat === l; }).length))); b.addEventListener('click', function () { S.cat = i; render(all, name, f, S); }); tabs.appendChild(b); });
			['Tous', 'Obtenus', 'À débloquer'].forEach(function (l, i) { var b = h('button', 'hf-tab' + (i === S.st ? ' on' : ''), l); b.type = 'button'; b.addEventListener('click', function () { S.st = i; render(all, name, f, S); }); sts.appendChild(b); });
			tools.appendChild(tabs); tools.appendChild(sts); root.appendChild(tools);
			var grid = h('div', 'hf-grid'), n = 0;
			all.forEach(function (a) {
				if (S.cat && a.cat !== CATS[S.cat]) { return; }
				if (S.st === 1 && !a.got) { return; } if (S.st === 2 && a.got) { return; }
				n++;
				var hasPg = !a.got && a.max && !a.secret;
				var c = h('article', 'hf-card' + (a.got ? '' : ' off') + (a.secret ? ' hf-secret' : '')); c.style.setProperty('--c', a.r.c); c.style.setProperty('--t', a.r.t);
				var hx = h('div', 'hf-hex'); hx.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICON[a.icon] + '"/></svg>'; c.appendChild(hx);
				var b = h('div', 'hf-b'); b.appendChild(h('span', 'hf-r', a.r.label + ' · ' + a.cat)); b.appendChild(h('h4', '', a.name)); b.appendChild(h('p', '', a.desc));
				var me = h('div', 'hf-meta');
				if (hasPg) { var pw = h('div', 'hf-pgw'), pg = h('div', 'hf-pg'), pi = h('i'); pi.style.width = Math.round(a.cur / a.max * 100) + '%'; pg.appendChild(pi); pw.appendChild(pg); pw.appendChild(h('span', '', a.cur + ' / ' + a.max)); me.appendChild(pw); }
				else { me.appendChild(h('span', '', a.got ? (a.date ? 'Décerné le ' + a.date : 'Débloqué') : 'À débloquer')); }
				me.appendChild(h('span', 'hf-staff', a.src === 'auto' ? 'Automatique' : 'Staff'));
				b.appendChild(me); c.appendChild(b); grid.appendChild(c);
			});
			root.appendChild(grid);
			if (!n) { root.appendChild(h('div', 'hf-empty', 'Aucun haut-fait ici pour l’instant.')); }
			root.appendChild(h('p', 'hf-note', 'Les hauts-faits secrets restent masqués jusqu’à leur obtention. Les hauts-faits « Automatique » se débloquent d’eux-mêmes grâce aux données du forum (nombre de messages, date d’inscription). Les autres sont validés par le staff, qui les inscrit sur ton profil.'));
		}
		var xhr = new XMLHttpRequest();
		xhr.open('GET', '/u' + uid, true);
		xhr.onload = function () {
			if (xhr.status !== 200) { root.innerHTML = ''; root.appendChild(h('div', 'hf-empty', 'Profil introuvable.')); return; }
			var doc = new DOMParser().parseFromString(xhr.responseText, 'text/html');
			var f = fields(doc);
			var nq = (location.search.match(/[?&]n=([^&]+)/) || [])[1], name = '';
			try { if (nq) { name = decodeURIComponent(nq.replace(/\+/g, ' ')); } } catch (e) { }
			if (!name && !qs && ud.username) { name = String(ud.username); }
			if (!name) { var hn = (doc.querySelector('h1 .usr_grp_clr') || doc.querySelector('h1 strong') || doc.querySelector('#profile-advanced-details h1')); if (hn) { name = hn.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').replace(/^(tout|toutes?) (à|a) propos de\s*/i, '').replace(/^(profil|à propos) de\s*/i, ''); } }
			if (!name) {
				var sl = doc.querySelector('a[href^="/spa/"], a[href^="/st/"], a[href^="/sta/"]');
				if (sl) { try { name = decodeURIComponent((sl.getAttribute('href') || '').replace(/^\/(spa|st|sta)\//, '').replace(/\+/g, ' ').replace(/\?.*$/, '')); } catch (e) { } }
			}
			if (!name && !qs && ud.username) { name = String(ud.username); }
			if (!name) { name = 'ce membre'; }
			render(build(f, name), name, f, { cat: 0, st: 0 });
		};
		xhr.onerror = function () { root.innerHTML = ''; root.appendChild(h('div', 'hf-empty', 'Impossible de charger le profil.')); };
		xhr.send();
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : résultats de recherche (liste de sujets) ===== */
(function () {
	function run() {
		var main = document.getElementById('main-content');
		var rows = main ? main.querySelectorAll('ul.topiclist.search li.row') : [];
		if (!rows.length) { return; }
		var forabg = rows[0].closest('.forabg');
		if (!forabg) { return; }
		function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt !== undefined && txt !== null) { e.textContent = txt; } return e; }
		function clean(s) { return (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
		function num(n) { var v = parseInt(((n && n.firstChild && n.firstChild.nodeValue) || '').replace(/\D/g, ''), 10); return isNaN(v) ? 0 : v; }
		function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
		var CHAT = 'M4 5h16v11H9l-5 4z', FLAME = 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3-4z', LOCK = 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4';
		var list = h('div', 'rs-list');
		var cols = h('div', 'rs-cols');
		['', 'Prophéties', 'Réponses', 'Vues', 'Dernier hibou'].forEach(function (t) { cols.appendChild(h('span', '', t)); });
		list.appendChild(cols);
		Array.prototype.forEach.call(rows, function (row) {
			var ta = row.querySelector('a.topictitle');
			if (!ta) { return; }
			var dl = row.querySelector('dl'), bg = dl ? (dl.style.backgroundImage || '') : '';
			var unread = /unread/i.test(bg), locked = /lock/i.test(bg);
			var au = row.querySelector('.topic-author'), auA = au ? au.querySelector('a') : null;
			var auCol = '', sp = auA ? auA.querySelector('[style*="color"]') : null;
			if (sp) { auCol = sp.style.color; }
			var inA = au ? au.querySelectorAll('a')[1] : null;
			var lp = row.querySelector('dd.lastpost'), lpA = lp ? lp.querySelector('a.gensmall') : null;
			var lpCol = '', lps = lpA ? lpA.querySelector('[style*="color"]') : null; if (lps) { lpCol = lps.style.color; }
			var date = '';
			if (lp) { var sp2 = lp.querySelector('span'); if (sp2) { Array.prototype.forEach.call(sp2.childNodes, function (n) { if (n.nodeType === 3) { date += n.nodeValue; } }); } }
			var parts = clean(ta.textContent).split('|').map(clean).filter(Boolean);
			var r = h('article', 'rs-row'); var col = auCol || '#d9b36a'; r.style.setProperty('--l', col); r.style.setProperty('--t', lpCol || col);
			var st = h('div', 'rs-st'); st.appendChild(h('i')); var sv = h('span'); sv.innerHTML = ico(locked ? LOCK : (unread ? FLAME : CHAT)); st.appendChild(sv); r.appendChild(st);
			var ti = h('div', 'rs-ti'), h2 = h('h2'), a = h('a', '', parts[0] || clean(ta.textContent)); a.href = ta.getAttribute('href'); h2.appendChild(a); ti.appendChild(h2);
			var meta = h('div', 'rs-meta');
			if (auA) { meta.appendChild(document.createTextNode('par ')); var b = h('b', '', clean(auA.textContent)); if (auCol) { b.style.color = auCol; } meta.appendChild(b); }
			if (inA) { meta.appendChild(document.createTextNode('dans ')); var fa = h('a', 'rs-in', clean(inA.textContent)); fa.href = inA.getAttribute('href'); meta.appendChild(fa); }
			parts.slice(1, 4).forEach(function (p) { meta.appendChild(h('span', 'rs-chip', p)); });
			if (unread) { meta.appendChild(h('span', 'rs-chip g', 'Nouveau')); }
			if (locked) { meta.appendChild(h('span', 'rs-chip w', 'Verrouillé')); }
			ti.appendChild(meta); r.appendChild(ti);
			var n1 = h('div', 'rs-n', String(num(row.querySelector('dd.posts')))); n1.appendChild(h('small', '', 'Réponses'));
			var n2 = h('div', 'rs-n', String(num(row.querySelector('dd.views')))); n2.appendChild(h('small', '', 'Vues'));
			r.appendChild(n1); r.appendChild(n2);
			var lw = h('div', 'rs-lp'), av = h('div', 'rs-lav'); av.appendChild(h('i')); av.appendChild(h('b', '', lpA ? clean(lpA.textContent).charAt(0).toUpperCase() : '✦')); lw.appendChild(av);
			var lt = h('div', 'rs-lt'), ls = h('strong', '', lpA ? clean(lpA.textContent) : '—'); lt.appendChild(ls); lt.appendChild(document.createTextNode(clean(date))); lw.appendChild(lt); r.appendChild(lw);
			list.appendChild(r);
		});
		forabg.parentNode.insertBefore(list, forabg);
		forabg.style.display = 'none';
		var sh = main.querySelector('.sub-header .sub-header-info');
		if (sh) { var t = sh.querySelector('.page-title'); if (t) { sh.insertBefore(h('div', 'rs-eyebrow', 'Recherche'), sh.firstChild); } }
		var sp = main.querySelector('.sub-header-path');
		if (sp) { Array.prototype.forEach.call(sp.childNodes, function (n) { if (n.nodeType === 3) { n.nodeValue = n.nodeValue.replace(/\s*::\s*/g, '  ›  '); } }); }
		main.className += ' rv-sr';
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : résultats de recherche (messages) ===== */
(function () {
	function run() {
		var main = document.getElementById('main-content');
		var posts = main ? main.querySelectorAll('.search.post') : [];
		if (!posts.length || main.querySelector('.rs-list')) { return; }
		function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt !== undefined && txt !== null) { e.textContent = txt; } return e; }
		function clean(s) { return (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
		var wrap = h('div', 'rs-msgs');
		var first = posts[0];
		Array.prototype.forEach.call(posts, function (p) {
			var pp = p.querySelector('.postprofile'), pb = p.querySelector('.postbody');
			if (!pp || !pb) { return; }
			var au = pp.querySelector('dt.author a'), col = '', cs = au ? au.querySelector('[style*="color"]') : null;
			if (cs) { col = cs.style.color; }
			var dds = pp.querySelectorAll('dd'), date = clean(dds[0] ? dds[0].textContent : '');
			var links = pp.querySelectorAll('a.postdetails'), fa = links[0], ta = links[1];
			var strongs = pp.querySelectorAll('dd strong'), rep = '', vue = '';
			Array.prototype.forEach.call(dds, function (d) { var t = clean(d.textContent); if (/^Réponses/i.test(t)) { rep = t.replace(/\D/g, ''); } if (/^Vues/i.test(t)) { vue = t.replace(/\D/g, ''); } });
			var h2 = pb.querySelector('h2'), href = h2 && h2.querySelector('a') ? h2.querySelector('a').getAttribute('href') : (ta ? ta.getAttribute('href') : '#');
			var parts = clean(ta ? ta.textContent : (h2 ? h2.textContent : '')).split('|').map(clean).filter(Boolean);
			var art = h('article', 'rs-msg'); art.style.setProperty('--l', col || '#d9b36a');
			var hd = h('header', 'rs-mh');
			var av = h('div', 'rs-lav'); av.appendChild(h('i')); av.appendChild(h('b', '', au ? clean(au.textContent).charAt(0).toUpperCase() : '✦')); hd.appendChild(av);
			var tx = h('div', 'rs-mt'), t2 = h('h2'), a = h('a', '', parts[0] || 'Message'); a.href = href; t2.appendChild(a); tx.appendChild(t2);
			var meta = h('div', 'rs-meta');
			if (au) { meta.appendChild(document.createTextNode('par ')); var b = h('b', '', clean(au.textContent)); if (col) { b.style.color = col; } meta.appendChild(b); }
			if (date) { meta.appendChild(h('span', '', date)); }
			if (fa) { meta.appendChild(document.createTextNode('dans ')); var f = h('a', 'rs-in', clean(fa.textContent)); f.href = fa.getAttribute('href'); meta.appendChild(f); }
			parts.slice(1, 4).forEach(function (x) { meta.appendChild(h('span', 'rs-chip', x)); });
			tx.appendChild(meta); hd.appendChild(tx);
			var st = h('div', 'rs-ms');
			[['Réponses', rep], ['Vues', vue]].forEach(function (x) { if (x[1] !== '') { var s = h('div', 'rs-mn'); s.appendChild(h('b', '', x[1])); s.appendChild(h('small', '', x[0])); st.appendChild(s); } });
			hd.appendChild(st);
			art.appendChild(hd);
			var body = h('div', 'postbody'), ct = h('div', 'content');
			Array.prototype.slice.call(pb.childNodes).forEach(function (n) { if (n !== h2) { ct.appendChild(n); } });
			body.appendChild(ct); art.appendChild(body);
			var ft = h('footer', 'rs-mf'), tg = h('button', 'rs-tg', 'Déplier'); tg.type = 'button';
			tg.addEventListener('click', function () { var o = art.classList.toggle('rs-open'); tg.textContent = o ? 'Replier' : 'Déplier'; });
			var go = h('a', 'rs-go', 'Voir le message'); go.href = href;
			ft.appendChild(tg); ft.appendChild(go); art.appendChild(ft);
			wrap.appendChild(art);
		});
		first.parentNode.insertBefore(wrap, first);
		Array.prototype.forEach.call(posts, function (p) { p.parentNode.removeChild(p); });
		wrap.className = 'rs-list rs-msgs';
		function chk() { Array.prototype.forEach.call(wrap.querySelectorAll('.rs-msg'), function (m) { var c = m.querySelector('.content'); if (c && c.scrollHeight > 330) { m.classList.add('rs-long'); } }); }
		chk(); setTimeout(chk, 800);
		var title = main.querySelector('h1.page-title');
		if (title) { title.parentNode.insertBefore(h('div', 'rs-eyebrow', 'Recherche'), title); }
		main.className += ' rv-sr rv-srm';
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : formulaire de recherche avancée ===== */
(function () {
	function run() {
		var main = document.getElementById('main-content');
		var f = main ? main.querySelector('form[name=searchform]') : null;
		if (!f) { return; }
		var t = main.querySelector('h1.page-title');
		if (t) { var e = document.createElement('div'); e.className = 'rs-eyebrow'; e.textContent = 'Recherche'; t.parentNode.insertBefore(e, t); }
		var MAP = { 'Sujets': 'Prophéties', 'Messages': 'Hiboux', 'Tous mes messages': 'Tous mes hiboux', 'Sujet du Message': 'Prophétie du hibou', 'Heure du Message': 'Heure du hibou', 'Titre du Sujet': 'Titre de la prophétie' };
		Array.prototype.forEach.call(f.querySelectorAll('label, option'), function (n) {
			Array.prototype.forEach.call(n.childNodes, function (c) { if (c.nodeType === 3) { var k = c.nodeValue.replace(/^\s+|\s+$/g, ''); if (MAP[k]) { c.nodeValue = c.nodeValue.replace(k, MAP[k]); } } });
		});
		Array.prototype.forEach.call(f.querySelectorAll('dt label'), function (l) { l.textContent = l.textContent.replace(/\s*:\s*$/, ''); });
		main.className += ' rv-sf';
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : formulaire de présentation (génère le code BBCode) ===== */
(function () {
	var PRES_FORUM = 8;               /* id du forum « Les Présentations » */
	var KEY = 'rv_pres_draft';
	/* brouillon du formulaire : une clé par compte, stocké dans ce navigateur seulement */
	function DKEY() { var u = window._userdata || {}; return 'rv_pres_form:' + (u.user_id > 0 ? u.user_id : 'anon'); }
	var BLOODS = ['Sang-pur', 'Sang-mêlé', 'Né-moldu', 'Cracmol'];
	var FACS = [['Élève de Poudlard', '#d9b36a'], ['Personnel de Poudlard', '#c98a52'], ['Ministère', '#8f94e0'], ['Sorcier', '#8fb0d8'], ['Mage noir', '#aeb6c2'], ['Sans pouvoirs magiques', '#FFA57D']];
	var FCREST = ['Poudlard-4-maisons.png', 'Poudlard-4-maisons.png', 'Ministere-de-la-Magie.png', 'sor.png', 'mag.png', 'mol.png'];
	var BASE = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
	(function () { var q = document.querySelector('script[src*="revelio.js"]'); if (q) { BASE = q.getAttribute('src').replace(/revelio\.js.*$/, ''); } })();
	var FTAG = ['Élève', 'Personnel', 'Ministère', 'Sorcier libre', 'Mage noir', 'Moldu ou Cracmol'], FDESC = ['Dès 18 ans · choisis ta maison, la Répartition est faite par le staff.', 'Professeur, médicomage, concierge… tu fais vivre le château.', 'Auror, Département des Mystères… tu fais respecter la loi.', 'Apothicaire, journaliste, guérisseur… sans allégeance au château.', 'Espion, recruteur, chasseur de prime… tu sers l’ombre.', 'Un regard extérieur sur un monde qu’on ne te montre pas.'];
	var ROLES = [[], ['Professeur', 'Médicomage', 'Concierge', 'Bibliothécaire', 'Directeur de maison', 'Autre'], ['Auror', 'Ministre de la Magie', 'Langue-de-Plomb', 'Département des Mystères', 'Magenmagot', 'Régulation des créatures', 'Autre'], ['Apothicaire', 'Journaliste', 'Guérisseur', 'Chasseur de reliques', 'Autre'], ['Espion', 'Recruteur', 'Chasseur de prime', 'Serpentcendres', 'Autre'], ['Libraire', 'Médecin', 'Journaliste', 'Autre']];
	var HOUSES = [['Gryffondor', '#d65a6b', 'Courage'], ['Serdaigle', '#6fb0cf', 'Sagesse'], ['Serpentard', '#5fc4a0', 'Ambition'], ['Poufsouffle', '#d9b650', 'Loyauté']];
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

	/* --- côté éditeur : pré-remplit le message depuis la fiche --- */
	function fillEditor() {
		var raw; try { raw = localStorage.getItem(KEY); } catch (e) { return; }
		if (!raw) { return; }
		var d; try { d = JSON.parse(raw); } catch (e) { return; }
		var ta = document.querySelector('textarea[name=message]'), sj = document.querySelector('input[name=subject]');
		if (!ta || !d || (Date.now() - d.t) > 3600000) { return; }
		ta.value = d.body; if (sj && !sj.value) { sj.value = d.subject; }
		try { ta.dispatchEvent(new Event('input', { bubbles: true })); localStorage.removeItem(KEY); } catch (e) { }
		/* l'envoi du message depuis l'éditeur = brouillon du formulaire à nettoyer au prochain passage */
		try { if (ta.form) { ta.form.addEventListener('submit', function () { try { localStorage.setItem(DKEY() + ':sent', String(Date.now())); } catch (e) { } }); } } catch (e) { }
	}
	if (/mode=newtopic/.test(location.search) || /\/post/.test(location.pathname)) {
		if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fillEditor); } else { fillEditor(); }
	}

	/* --- côté page « Présentation » --- */
	function run() {
		var box = document.getElementById('rv-pres');
		if (!box || box.getAttribute('data-ok')) { return; }
		box.setAttribute('data-ok', '1');
		var S = { blood: 0, fac: 0, house: -1, reg: false, role: 0 };
		function field(id, lab, ph, req, tag) { return '<div><label class="pf-lab" for="pf-' + id + '">' + lab + (req ? ' <em>*</em>' : '') + '</label><input id="pf-' + id + '" class="pf-in" type="text" placeholder="' + esc(ph) + '"></div>'; }
		function area(id, lab, ph, req, cls) { return '<label class="pf-lab' + (cls === 'gap' ? ' pf-gap' : '') + '" for="pf-' + id + '">' + lab + (req ? ' <em>*</em>' : '') + '</label><textarea id="pf-' + id + '" class="pf-in pf-ta' + (cls === 'tall' ? ' tall' : '') + '" placeholder="' + esc(ph) + '"></textarea>'; }
		function sec(n, t, sub, inner, extra) { return '<div class="pf-sec"><h2 class="pf-h"><i><b>' + n + '</b></i>' + t + (extra || '') + '</h2><p class="pf-sub">' + sub + '</p>' + inner + '</div>'; }
		var html = '<div class="pf-root"><div class="pf-head" style="background-image:linear-gradient(180deg,rgba(11,10,8,.55),rgba(11,10,8,.92)),url(' + BASE + 'img/lieux/bibliotheque.jpg)"><span class="pf-eye">Le Choixpeau magique</span><h1>Nouvelle <em>présentation</em></h1><p class="pf-tag">Raconte-nous qui franchit les portes de Poudlard.</p></div><div class="pf-main"><form class="pf-box" onsubmit="return false">' +
			sec('I', 'Quel personnage veux-tu incarner ?', 'C’est le premier choix, et il décide du reste de ta fiche. Tu pourras créer d’autres personnages plus tard.',
				'<div class="pf-types" data-g="fac" role="group" aria-label="Type de personnage">' + FACS.map(function (f, i) { return '<button type="button" class="pf-ty' + (i ? '' : ' on') + '" style="--c:' + f[1] + '" data-i="' + i + '"><span class="ck"></span><img src="' + BASE + 'img/ecussons/' + FCREST[i] + '" alt=""><strong>' + f[0] + '</strong><em>' + FTAG[i] + '</em><small>' + FDESC[i] + '</small></button>'; }).join('') + '</div>') +
			sec('II', 'Identité', 'L’essentiel de ton personnage, tel qu’il apparaîtra dans sa fiche.',
				'<div class="pf-row3">' + field('n', 'Prénom', 'Elijah', 1) + field('p', 'Nom', 'Gaunt', 1) + field('a', 'Alias', 'Le Corbeau') + '</div>' +
				'<div class="pf-row3 pf-gap">' + field('ag', 'Âge', '18 à 25 ans', 1) + field('b', 'Date et lieu de naissance', '12 mars 1978 · Londres') + field('o', 'Origine', 'Famille de sorciers') + '</div>' +
				'<div class="pf-gap pf-cit"><label class="pf-lab" for="pf-ci">Citation</label><textarea id="pf-ci" class="pf-in pf-ta" placeholder="Une phrase qui te ressemble, dite par ton personnage ou à son sujet…"></textarea><p class="pf-hint">Facultatif. Elle s’affiche en grand en tête de ta fiche.</p></div>' +
				'<div class="pf-gap"><span class="pf-lab">Statut du sang <em>*</em></span><div class="pf-pills" data-g="blood" id="pf-bloods"></div></div>') +
			sec('III', 'Rang et maison', 'Les détails qui dépendent du type de personnage choisi plus haut.',
				'<div id="pf-rwrap" style="margin-bottom:6px"><span class="pf-lab">Quel rôle ? <em>*</em></span><div class="pf-pills" data-g="role" id="pf-roles"></div></div>' +
				'<div class="pf-gap" id="pf-hwrap"><span class="pf-lab" id="pf-hlab">Maison <em>*</em></span><div class="pf-houses" data-g="house">' + HOUSES.map(function (h, i) { return '<button type="button" class="pf-house" style="--c:' + h[1] + '" data-i="' + i + '"><span class="sh"></span><b>' + h[0] + '</b>' + h[2] + '</button>'; }).join('') + '</div></div>' +
				'<div class="pf-row pf-gap"><div id="pf-ywrap">' + field('y', 'Année', 'Première année') + '</div>' + field('k', 'Karma', 'Neutre, bienveillant…') + '</div>' +
				'<div class="pf-row pf-gap" id="pf-fnwrap"><div><label class="pf-lab" for="pf-fn" id="pf-fnlab">Fonction</label><input id="pf-fn" class="pf-in" type="text" placeholder=""></div>' + field('lv', 'Lieu de vie', 'Ex : Pré-au-Lard, Londres, un manoir en Écosse') + '</div>') +
			sec('IV', 'Faceclaim', 'Le visage de ton personnage. Tu es responsable des images que tu importes.',
				'<div class="pf-row">' + field('f', 'Faceclaim', 'Nom de l’acteur ou de l’actrice', 1) + field('u', 'Lien de l’image', 'https://…') + '</div><p class="pf-hint">Un faceclaim par personnage. Il apparaît dans le Registre des sorciers.</p>') +
			sec('V', 'Ce qu’il redoute, ce qu’il désire', 'Deux épreuves que tout sorcier croise un jour : l’une lui montre sa peur, l’autre son désir le plus secret.',
				'<div class="pf-trial">' + [['ep', 'Ce qu’il redoute', 'Son Épouvantard', 'Dans l’armoire close, la peur prend la forme qu’elle veut. Que verrait-il en ouvrant la porte ?', 'Un Détraqueur penché sur sa sœur. Une salle de classe où tout le monde rit de lui…', 'Une forme, une scène, un souvenir. Deux ou trois phrases suffisent.', '#c98a8a', '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="5" width="28" height="38" rx="1.5"/><path d="M24 5v38"/><path d="M24 8l9 3v26l-9 3" fill="currentColor" fill-opacity=".12"/><circle cx="21" cy="25" r="1.1" fill="currentColor"/><path d="M13 43v3M35 43v3"/></svg>'], ['ri', 'Ce qu’il désire', 'Le Miroir du Riséd', 'Le miroir ne montre ni le présent ni le vrai : seulement ce que le cœur désire le plus. Que lui renverrait-il ?', 'Sa famille réunie autour d’une table. Son nom écrit en haut du tableau d’honneur…', 'Ce qu’il n’avouerait à personne. Deux ou trois phrases suffisent.', '#8fb0d8', '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="24" cy="20" rx="12" ry="15"/><ellipse cx="24" cy="20" rx="9" ry="12" fill="currentColor" fill-opacity=".1"/><path d="M18 15c1-2 3-3 5-3"/><path d="M24 35v6M16 44h16M19 41h10"/></svg>']].map(function (q) { return '<div class="pf-tr" style="--a:' + q[6] + '"><span class="ic">' + q[7] + '</span><small>' + q[1] + ' <em>*</em></small><label for="pf-' + q[0] + '">' + q[2] + '</label><p>' + q[3] + '</p><textarea id="pf-' + q[0] + '" class="pf-in pf-ta" placeholder="' + esc(q[4]) + '"></textarea><p class="pf-hint">' + q[5] + '</p></div>'; }).join('') + '</div>') +
			sec('VI', 'Physique et caractère', 'Quelques lignes suffisent. Ce qu’on voit, puis ce qu’on devine.',
				area('ph', 'Physique', 'Taille, silhouette, signes distinctifs…') +
				'<div class="pf-gap"><span class="pf-lab">En cinq adjectifs <em>*</em></span><div class="pf-adj">' + ['Loyal', 'Rusé', 'Curieux', 'Secret', 'Fier'].map(function (a, i) { return '<input id="pf-adj' + i + '" class="pf-in" type="text" maxlength="30" aria-label="Adjectif ' + (i + 1) + '" placeholder="' + a + '">'; }).join('') + '</div><p class="pf-hint">Les cinq mots qui le résument le mieux. Ils ouvrent la partie caractère de sa fiche.</p></div>' +
				area('c', 'Caractère', 'Qualités, défauts, peurs, manies…', 1, 'gap') +
				'<div class="pf-gap">' + field('m', 'Motivation', 'Ce qui le pousse à franchir les portes de Poudlard') + '</div>') +
			sec('VII', 'Histoire', 'Son passé, sa famille, son rapport au monde de Grindelwald. Minimum 400 mots.',
				'<div id="pf-i2wrap" style="display:none;margin-bottom:18px">' + field('i2', 'Image d’illustration', 'https://… (un lieu, un objet, une scène)') + '<p class="pf-hint">Facultatif. Cette image est affichée au-dessus de ton histoire, pour personnaliser ta fiche.</p></div>' +
				area('h', 'Histoire', 'Il était une fois…', 1, 'tall') + '<p class="pf-wc" id="pf-wc">0 / 400 mots</p>',
				'<button type="button" class="pf-ico" id="pf-i2btn" title="Ajouter une image d’illustration" aria-label="Ajouter une image d’illustration"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-5 4 4 3-3 6 6"/></svg></button>') +
			sec('VIII', 'Derrière le personnage', 'Quelques mots sur toi, pour que le staff et les joueurs te connaissent.',
				'<div class="pf-row">' + field('pr', 'Pseudo / prénom', 'Comment t’appeler') + field('fr', 'Fréquence de jeu', 'Ex : une réponse par semaine') + '</div>' +
				'<div class="pf-gap">' + field('co', 'Comment as-tu découvert Revelio ?', 'Facultatif') + '</div>' +
				'<div class="pf-gap"><span class="pf-lab">Règlement <em>*</em></span><div class="pf-pills"><button type="button" class="pf-pill" id="pf-reg"><i></i>J’ai lu et j’accepte le règlement</button></div></div>') +
			'<div class="pf-acts"><p>Le formulaire écrit ta fiche pour toi : tu récupères le code prêt à coller, ou tu l’envoies directement dans l’éditeur.</p><div><button type="button" class="pf-btn" id="pf-go">Générer ma fiche</button></div></div>' +
			'<div class="pf-out" id="pf-out" style="display:none"></div>' +
			'</form><aside class="pf-side">' +
			'<section class="pf-box pf-card"><h3>Aperçu de la fiche</h3><div class="pf-pv" id="pf-pv"></div></section>' +
			'<section class="pf-box pf-card"><h3>Avancement</h3><div class="pf-prog"><b id="pf-pb" style="width:0"></b></div><ul class="pf-ck" id="pf-ck"></ul></section>' +
			'<section class="pf-box pf-card"><h3>Avant d’envoyer</h3><p class="pf-rules"><b>Un seul personnage</b> par joueur. <b>Élèves</b> : 18 ans minimum, Poudlard étant une université. <b>Contexte</b> : Grindelwald a vaincu Dumbledore, ton histoire doit en tenir compte.</p></section>' +
			'</aside></div></div>';
		box.innerHTML = html;
		function $(id) { return document.getElementById('pf-' + id); }
		var MUG = ['Moldu', 'Cracmol'], FN = [['', ''], ['Précision', 'Ex : Botanique, infirmerie nord…'], ['Précision', 'Ex : section des enquêtes, grade…'], ['Précision', 'Ex : Gazette du Sorcier, Pré-au-Lard…'], ['Précision', 'Ex : réseau, zone d’action…'], ['Précision', 'Ex : librairie du Londres moldu…']];
		function bl() { return S.fac === 5 ? MUG : BLOODS.slice(0, 3); }
		function applyFac() {
			var stu = S.fac === 0, house = S.fac <= 1;
			$('hwrap').style.display = house ? '' : 'none'; $('ywrap').style.display = stu ? '' : 'none'; $('fnwrap').style.display = stu ? 'none' : '';
			$('hlab').innerHTML = stu ? 'Maison <em>*</em>' : 'Maison <span style="text-transform:none;letter-spacing:0;font-weight:300">(facultatif)</span>';
			$('fnlab').innerHTML = FN[S.fac][0] || 'Précision'; $('fn').placeholder = FN[S.fac][1];
			$('rwrap').style.display = stu ? 'none' : ''; if (S.role >= ROLES[S.fac].length) { S.role = 0; }
			$('roles').innerHTML = ROLES[S.fac].map(function (r, i) { return '<button type="button" class="pf-pill' + (i === S.role ? ' on' : '') + '" data-i="' + i + '"><i></i>' + r + '</button>'; }).join('');
			$('ag').placeholder = stu ? '18 à 25 ans' : 'Son âge';
			var B = bl(); if (S.blood >= B.length) { S.blood = 0; }
			$('bloods').innerHTML = B.map(function (b, i) { return '<button type="button" class="pf-pill' + (i === S.blood ? ' on' : '') + '" data-i="' + i + '">' + b + '</button>'; }).join('');
			if (!house) { S.house = -1; }
			Array.prototype.forEach.call(box.querySelectorAll('.pf-house'), function (x, i) { x.className = 'pf-house' + (i === S.house ? ' on' : ''); });
		}
		function v(id) { var e = $(id); return e ? e.value.replace(/^\s+|\s+$/g, '') : ''; }
		function words(s) { var m = s.match(/\S+/g); return m ? m.length : 0; }
		function adjs() { var a = []; for (var i = 0; i < 5; i++) { if (v('adj' + i)) { a.push(v('adj' + i)); } } return a; }
		function fullName() { return (v('n') + ' ' + v('p')).replace(/^\s+|\s+$/g, ''); }
		function missing() {
			var m = [];
			if (!v('n') || !v('p')) { m.push('prénom et nom'); }
			if (!v('ag')) { m.push('âge'); }
			if (S.fac === 0 && S.house < 0) { m.push('maison'); }
			
			if (!v('f')) { m.push('faceclaim'); }
			if (!v('c')) { m.push('caractère'); }
			if (adjs().length < 5) { m.push('cinq adjectifs'); }
			if (!v('ep')) { m.push('épouvantard'); }
			if (!v('ri')) { m.push('Miroir du Riséd'); }
			if (words(v('h')) < 400) { m.push('histoire (400 mots minimum)'); }
			if (!S.reg) { m.push('acceptation du règlement'); }
			return m;
		}
		function update() {
			var f = FACS[S.fac], h = HOUSES[S.house] || ['#d9b36a', '—'], nm = fullName() || 'Prénom Nom', al = v('a');
			var ini = ((v('n').charAt(0) || 'P') + (v('p').charAt(0) || 'N')).toUpperCase();
			$('pv').style.setProperty('--c', f[1]);
			var cr = (S.house >= 0 && S.fac <= 1) ? BASE + 'img/ecussons/' + h[1] + '.png' : BASE + 'img/ecussons/' + FCREST[S.fac];
			$('pv').innerHTML = '<img class="pf-wm2" src="' + cr + '" alt=""><div class="av"><i></i><b>' + esc(ini) + '</b></div><strong>' + esc(nm) + '</strong>' + (al ? '<small>« ' + esc(al) + ' »</small>' : '') +
				'<ul><span>Faction</span><li>' + f[0] + '</li>' + (S.house >= 0 ? '<span>Maison</span><li>' + h[0] + '</li>' : '') + (S.fac !== 0 ? '<span>Rôle</span><li>' + esc(ROLES[S.fac][S.role]) + '</li>' : '') + '<span>Sang</span><li>' + bl()[S.blood] + '</li><span>Statut</span><li>En attente de validation</li></ul>';
			var w = words(v('h')), wc = $('wc'); wc.textContent = w + ' / 400 mots'; wc.className = 'pf-wc' + (w >= 400 ? ' ok' : '');
			var ck = [[v('n') && v('p') && v('ag'), 'Identité renseignée'], [S.fac !== 0 || S.house >= 0, S.fac === 0 ? 'Faction et maison choisies' : 'Faction choisie'], [v('f'), 'Faceclaim ajouté'], [v('c'), 'Caractère décrit'], [adjs().length === 5, 'Cinq adjectifs choisis'], [v('ep') && v('ri'), 'Épouvantard et Riséd'], [w >= 400, 'Histoire de 400 mots minimum'], [S.reg, 'Règlement accepté']];
			var n = 0; $('ck').innerHTML = ck.map(function (c) { if (c[0]) { n++; } return '<li' + (c[0] ? ' class="ok"' : '') + '>' + c[1] + '</li>'; }).join('');
			$('pb').style.width = Math.round(n / ck.length * 100) + '%';
		}
		function line(k, val) { return val ? '[b]' + k + ' :[/b] ' + val + '\n' : ''; }
		function build() {
			var f = FACS[S.fac], h = HOUSES[S.house], c = f[1], t = '', sg = bl()[S.blood];
			t += '[center][size=30][b][color=' + c + ']' + fullName().toUpperCase() + '[/color][/b][/size]\n';
			if (v('a')) { t += '[i]« ' + v('a') + ' »[/i]\n'; }
			if (v('ci')) { t += '[size=15][i]“' + v('ci').replace(/\s*\n+\s*/g, ' ') + '”[/i][/size]\n'; }
			t += '[size=13][color=#a8a193]' + f[0] + (h ? ' · ' + h[0] : '') + ' · ' + sg + '[/color][/size]\n';
			if (v('u')) { t += '\n[img]' + v('u') + '[/img]\n'; }
			t += '[i]' + v('f') + '[/i][/center]\n\n';
			t += '[b][color=' + c + ']IDENTITÉ[/color][/b]\n';
			t += line('Prénom', v('n')) + line('Nom', v('p')) + line('Alias', v('a')) + line('Âge', v('ag')) + line('Naissance', v('b')) + line('Origine', v('o')) + line('Statut du sang', sg);
			t += '\n[b][color=' + c + ']ALLÉGEANCE ET RANG[/color][/b]\n';
			t += line('Faction', f[0]) + (h ? line('Maison', h[0]) : '') + (S.fac === 0 ? line('Année', v('y')) : line('Rôle', ROLES[S.fac][S.role]) + line('Précision', v('fn')) + line('Lieu de vie', v('lv'))) + line('Karma', v('k')) + line('Faceclaim', v('f'));
			if (v('ep')) { t += '\n[b][color=' + c + ']ÉPOUVANTARD[/color][/b]\n' + v('ep') + '\n'; }
			if (v('ri')) { t += '\n[b][color=' + c + ']MIROIR DU RISÉD[/color][/b]\n' + v('ri') + '\n'; }
			if (v('ph')) { t += '\n[b][color=' + c + ']PHYSIQUE[/color][/b]\n' + v('ph') + '\n'; }
			if (adjs().length) { t += '\n[b][color=' + c + ']EN CINQ ADJECTIFS[/color][/b]\n' + adjs().join(' · ') + '\n'; }
			t += '\n[b][color=' + c + ']CARACTÈRE[/color][/b]\n' + v('c') + '\n';
			if (v('m')) { t += '\n[b][color=' + c + ']MOTIVATION[/color][/b]\n' + v('m') + '\n'; }
			if (v('i2')) { t += '\n[b][color=' + c + ']ILLUSTRATION[/color][/b]\n[center][img]' + v('i2') + '[/img][/center]\n'; }
			t += '\n[spoiler="Histoire de ' + fullName() + '"]' + v('h') + '[/spoiler]\n';
			var d = (v('pr') ? line('Pseudo', v('pr')) : '') + line('Fréquence de jeu', v('fr')) + line('Découverte', v('co'));
			if (d) { t += '\n[b][color=' + c + ']DERRIÈRE LE PERSONNAGE[/color][/b]\n' + d; }
			return t.replace(/\n+$/, '') + '\n';
		}
		box.addEventListener('click', function (e) {
			var b = e.target.closest ? e.target.closest('button') : null; if (!b) { return; }
			var g = b.parentNode.getAttribute('data-g');
			if (g) {
				var iv = parseInt(b.getAttribute('data-i'), 10);
				if (g === 'house' && S.fac !== 0 && S.house === iv) { S.house = -1; } else { S[g] = iv; }
				if (g === 'fac') { S.role = 0; applyFac(); }
				{ Array.prototype.forEach.call(b.parentNode.children, function (x) { x.className = x.className.replace(/\bon\b/, '').replace(/\s+$/, ''); }); if (S[g] === iv) { b.className += ' on'; } }
				update(); return;
			}
			if (b.id === 'pf-i2btn') { var w = $('i2wrap'), op = w.style.display === 'none'; w.style.display = op ? '' : 'none'; b.className = 'pf-ico' + (op ? ' on' : ''); if (op) { $('i2').focus(); } return; }
			if (b.id === 'pf-reg') { S.reg = !S.reg; b.className = 'pf-pill' + (S.reg ? ' on' : ''); update(); return; }
			if (b.id === 'pf-go') { gen(); }
		});
		box.addEventListener('input', update);
		function gen() {
			var out = $('out'), m = missing(), code = build(), subject = fullName() + (v('f') ? ' | ' + v('f') : '') + ' | ' + FACS[S.fac][0];
			if (m.length) {
				out.style.display = 'block';
				out.innerHTML = '<div class="pf-err"><b>Il manque encore :</b> ' + m.join(', ') + '.<br>Tu peux quand même copier le code ci-dessous, mais le staff refusera une fiche incomplète.</div>';
			} else { out.style.display = 'block'; out.innerHTML = ''; }
			out.innerHTML += '<span class="pf-lab" style="margin-top:' + (m.length ? 16 : 0) + 'px">Ton code, prêt à coller</span><textarea id="pf-code" readonly></textarea>' +
				'<div class="pf-bar2"><button type="button" class="pf-btn" id="pf-copy">Copier le code</button><a class="pf-btn ghost" id="pf-open" href="/post?mode=newtopic&f=' + PRES_FORUM + '">Ouvrir l’éditeur avec ma fiche</a><span class="pf-ok" id="pf-msg"></span></div>' +
				'<p class="pf-hint">Titre conseillé : <b>' + esc(subject) + '</b></p>';
			$('code').value = code;
			$('copy').onclick = function () {
				var ta = $('code'); ta.select();
				var done = function () { $('msg').textContent = 'Code copié.'; };
				if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(code).then(done, function () { try { document.execCommand('copy'); done(); } catch (e) { } }); } else { try { document.execCommand('copy'); done(); } catch (e) { } }
			};
			$('open').onclick = function () { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), body: code, subject: subject })); } catch (e) { } };
			out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}
		applyFac(); update();

		/* --- brouillon local : sauvegarde automatique + restauration --- */
		var DK = DKEY(), tmr = 0;
		function fields() { return Array.prototype.filter.call(box.querySelectorAll('input[id^="pf-"], textarea[id^="pf-"]'), function (e) { return !e.readOnly && e.id !== 'pf-code' && e.type !== 'file' && e.type !== 'password'; }); }
		function syncUI() {
			Array.prototype.forEach.call(box.querySelectorAll('[data-g]'), function (c) {
				var g = c.getAttribute('data-g');
				Array.prototype.forEach.call(c.children, function (x, i) { x.className = x.className.replace(/\bon\b/g, '').replace(/\s+$/, '') + (S[g] === i ? ' on' : ''); });
			});
			var rg = $('reg'); if (rg) { rg.className = 'pf-pill' + (S.reg ? ' on' : ''); }
		}
		function save() {
			try {
				var f = {}, any = false;
				fields().forEach(function (e) { if (e.value) { f[e.id] = e.value; any = true; } });
				if (!any) { localStorage.removeItem(DK); return; }
				var w = $('i2wrap');
				localStorage.setItem(DK, JSON.stringify({ t: Date.now(), S: S, f: f, i2: !!(w && w.style.display !== 'none') }));
			} catch (e) { }
		}
		function later() { clearTimeout(tmr); tmr = setTimeout(save, 600); }
		function banner(msg, withBtn) {
			var old = box.querySelector('.pf-draft'); if (old) { old.parentNode.removeChild(old); }
			var d = document.createElement('div'); d.className = 'pf-draft';
			d.innerHTML = '<span>' + msg + '</span>' + (withBtn ? '<button type="button" class="pf-draft-x">Effacer et recommencer</button>' : '');
			var root = box.querySelector('.pf-root'); (root || box).insertBefore(d, (root || box).firstChild);
			var bt = d.querySelector('button');
			if (bt) { bt.onclick = function () {
				if (!bt.getAttribute('data-c')) { bt.setAttribute('data-c', '1'); bt.textContent = 'Confirmer : tout effacer'; return; }
				try { localStorage.removeItem(DK); } catch (e) { }
				fields().forEach(function (e) { e.value = ''; });
				S.blood = 0; S.fac = 0; S.house = -1; S.reg = false; S.role = 0;
				var w = $('i2wrap'); if (w) { w.style.display = 'none'; } var ib = $('i2btn'); if (ib) { ib.className = 'pf-ico'; }
				applyFac(); syncUI(); update(); banner('Brouillon effacé.', false);
			}; }
		}
		try {
			var sent = localStorage.getItem(DK + ':sent');
			if (sent) { localStorage.removeItem(DK + ':sent'); localStorage.removeItem(DK); }
			else {
				var raw = localStorage.getItem(DK), d = raw ? JSON.parse(raw) : null;
				if (d && d.f && (Date.now() - d.t) < 2592000000) {
					var ns = d.S || {}; ['blood', 'fac', 'house', 'role'].forEach(function (k) { if (typeof ns[k] === 'number') { S[k] = ns[k]; } }); S.reg = !!ns.reg;
					if (S.fac < 0 || S.fac >= FACS.length) { S.fac = 0; }
					applyFac();
					fields().forEach(function (e) { if (typeof d.f[e.id] === 'string') { e.value = d.f[e.id]; } });
					if (d.i2) { var w2 = $('i2wrap'), b2 = $('i2btn'); if (w2) { w2.style.display = ''; } if (b2) { b2.className = 'pf-ico on'; } }
					syncUI(); update();
					banner('Brouillon restauré : ton travail précédent a été retrouvé sur cet appareil.', true);
				}
			}
		} catch (e) { }
		box.addEventListener('input', later);
		box.addEventListener('change', later);
		box.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('button') && !e.target.closest('.pf-draft')) { later(); } });
		window.addEventListener('pagehide', function () { clearTimeout(tmr); if (box.isConnected) { save(); } });
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : fiche de présentation postée (met en page le code généré) ===== */
(function () {
	var HOUSES = { 'gryffondor': ['#d65a6b', 'Gryffondor'], 'serdaigle': ['#6fb0cf', 'Serdaigle'], 'serpentard': ['#5fc4a0', 'Serpentard'], 'poufsouffle': ['#d9b650', 'Poufsouffle'] };
	var HEADS = ['IDENTITÉ', 'ALLÉGEANCE ET RANG', 'PHYSIQUE', 'CARACTÈRE', 'EN CINQ ADJECTIFS', 'ÉPOUVANTARD', 'MIROIR DU RISÉD', 'MOTIVATION', 'ILLUSTRATION', 'DERRIÈRE LE PERSONNAGE'];
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
	function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
	function paras(t) { return t.split(/\n\s*\n/).map(function (p) { return p.replace(/^\s+|\s+$/g, ''); }).filter(Boolean).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join(''); }
	function words(s) { var m = s.match(/\S+/g); return m ? m.length : 0; }
	function run() {
		var main = document.getElementById('main-content');
		if (!main || main.querySelector('.rv-fiche')) { return; }
		var cs = main.querySelectorAll('.postbody .content, .post .content'), c = null, i;
		for (i = 0; i < cs.length; i++) { var tx = cs[i].textContent; if (tx.indexOf('IDENTITÉ') > -1 && tx.indexOf('ALLÉGEANCE ET RANG') > -1) { c = cs[i]; break; } }
		if (!c) { return; }
		var post = c.closest('.post') || c.parentNode;
		var clone = c.cloneNode(true), img = null, sp = clone.querySelector('dl.codebox.spoiler, dl.spoiler'), hist = '';
		var img2 = null, idEl = null;
		Array.prototype.forEach.call(clone.querySelectorAll('strong, b'), function (st) { if (!idEl && st.textContent.replace(/\s+/g, '').toUpperCase() === 'IDENTITÉ') { idEl = st; } });
		Array.prototype.forEach.call(clone.querySelectorAll('img'), function (im) {
			if (/smil|emoticon|icon_/i.test(im.getAttribute('src') || '') || im.closest('dl')) { return; }
			var after = idEl && (idEl.compareDocumentPosition(im) & 4);
			if (after) { if (!img2) { img2 = im.getAttribute('src'); } } else if (!img) { img = im.getAttribute('src'); }
		});
		if (sp) { var sc2 = sp.querySelector('.spoiler_content'); hist = sc2 ? sc2.innerHTML.replace(/<br\s*\/?>/gi, '\n') : ''; hist = plain(hist); sp.parentNode.removeChild(sp); }
		Array.prototype.forEach.call(clone.querySelectorAll('img,script,style'), function (n) { n.parentNode.removeChild(n); });
		var lines = plain(clone.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n')).replace(/ /g, ' ').split('\n').map(function (l) { return l.replace(/^\s+|\s+$/g, ''); });
		var idx = -1; for (i = 0; i < lines.length; i++) { if (lines[i].toUpperCase() === 'IDENTITÉ') { idx = i; break; } }
		if (idx < 0) { return; }
		var head = lines.slice(0, idx).filter(Boolean), cit = '', alias = '', tags = '', fc = '', nm = head[0] || '';
		head.slice(1).forEach(function (h) { if (h.charAt(0) === '“' || h.charAt(0) === '"') { cit = h.replace(/^[“"]\s*/, '').replace(/\s*[”"]$/, ''); } else if (h.charAt(0) === '«') { alias = h.replace(/^«\s*/, '').replace(/\s*»$/, ''); } else if (h.indexOf(' · ') > -1) { tags = h; } else { fc = h; } });
		var S = {}, cur = null, buf = [];
		function flush() { if (cur) { S[cur] = buf.slice(); } buf = []; }
		for (i = idx; i < lines.length; i++) { var up = lines[i].toUpperCase(); if (HEADS.indexOf(up) > -1) { flush(); cur = up; } else { buf.push(lines[i]); } }
		flush();
		function kv(sec) { var o = {}; (S[sec] || []).forEach(function (l) { var m = /^([^:]+?)\s*:\s*(.*)$/.exec(l); if (m) { o[m[1]] = m[2]; } }); return o; }
		var id = kv('IDENTITÉ'), al = kv('ALLÉGEANCE ET RANG'), me = kv('DERRIÈRE LE PERSONNAGE');
		function txt(sec) { return (S[sec] || []).join('\n').replace(/^\s+|\s+$/g, ''); }
		var first = id['Prénom'] || nm.split(' ')[0] || '', last = id['Nom'] || nm.split(' ').slice(1).join(' ');
		var FCOL = { 'élève de poudlard': '#d9b36a', 'personnel de poudlard': '#c98a52', 'ministère': '#8f94e0', 'sorcier': '#8fb0d8', 'mage noir': '#aeb6c2', 'sans pouvoirs magiques': '#FFA57D' };
		var FCR = { 'élève de poudlard': 'Poudlard-4-maisons.png', 'personnel de poudlard': 'Poudlard-4-maisons.png', 'ministère': 'Ministere-de-la-Magie.png', 'sorcier': 'sor.png', 'mage noir': 'mag.png', 'sans pouvoirs magiques': 'mol.png' };
		var hk = (al['Maison'] || '').toLowerCase(), H = HOUSES[hk.normalize ? hk.normalize('NFD').replace(/[̀-ͯ]/g, '') : hk] || [FCOL[(al['Faction'] || '').toLowerCase()] || '#d9b36a', al['Maison'] || ''];
		var base = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/', sc = document.querySelector('script[src*="revelio.js"]');
		if (sc) { base = sc.getAttribute('src').replace(/revelio\.js.*$/, ''); }
		var fk = (al['Faction'] || '').toLowerCase(), crest = HOUSES[hk.normalize ? hk.normalize('NFD').replace(/[̀-ͯ]/g, '') : hk] ? base + 'img/ecussons/' + H[1] + '.png' : (FCR[fk] ? base + 'img/ecussons/' + FCR[fk] : '');
		var path = (document.querySelector('.sub-header-path') || { textContent: '' }).textContent;
		var ST = /Valid/i.test(path) ? ['Validée', '#8cc7a0', 'M5 12l5 5L20 7', 'Bienvenue à Poudlard. Ce personnage est répertorié dans le Registre des sorciers.']
			: /Refus/i.test(path) ? ['Refusée', '#e08a8a', 'M12 8v5M12 17h.01M12 3l10 18H2z', 'Cette fiche n’a pas été retenue. Le staff explique pourquoi dans les réponses.']
			: /Abandon/i.test(path) ? ['Abandonnée', '#8f8878', 'M6 6l12 12M18 6L6 18', 'Cette fiche n’est plus suivie par son joueur.']
			: ['En attente', '#d9b36a', 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', 'Cette fiche attend la relecture d’un membre du staff.'];
		var tg = []; if (al['Faction']) { tg.push('<span class="pp-tag c">' + esc(al['Faction']) + '</span>'); } if (al['Rôle']) { tg.push('<span class="pp-tag c">' + esc(al['Rôle']) + '</span>'); } if (al['Maison']) { tg.push('<span class="pp-tag c">' + esc(al['Maison']) + '</span>'); } if (id['Statut du sang']) { tg.push('<span class="pp-tag">' + esc(id['Statut du sang']) + '</span>'); } if (id['Âge']) { tg.push('<span class="pp-tag">' + esc(id['Âge']) + '</span>'); }
		var facts = [['Âge', id['Âge']], ['Naissance', id['Naissance']], ['Origine', id['Origine']], ['Statut du sang', id['Statut du sang']], ['Faction', al['Faction']], ['Maison', al['Maison']], ['Année', al['Année']], ['Rôle', al['Rôle']], ['Fonction', al['Fonction']], ['Précision', al['Précision']], ['Lieu de vie', al['Lieu de vie']], ['Karma', al['Karma']]].filter(function (f) { return f[1]; });
		var mot = txt('MOTIVATION'), phy = txt('PHYSIQUE'), car = txt('CARACTÈRE'), epo = txt('ÉPOUVANTARD'), ris = txt('MIROIR DU RISÉD');
		var adj = txt('EN CINQ ADJECTIFS').split(/\s*[·,\n]\s*/).filter(Boolean);
		var author = post.querySelector('.postprofile .author a, .postprofile dt a, a.username, .postprofile a[href^="/u"]');
		var edit = post.querySelector('a[href*="mode=editpost"]'), quote = post.querySelector('a[href*="mode=quote"]');
		var h = '<article class="pp-card" style="--c:' + H[0] + '">' + (crest ? '<img class="pp-wm" src="' + esc(crest) + '" alt="">' : '') + '<div class="pp-stat" style="--s:' + ST[1] + '" title="' + esc(ST[3]) + '"><div class="ic"><svg viewBox="0 0 24 24"><path d="' + ST[2] + '"/></svg></div><div><small>Décision du staff</small><strong>' + ST[0] + '</strong></div></div>' +
			'<header class="pp-hero"><div class="pp-por">' + (img ? '<img src="' + esc(img) + '" alt="">' : '<span class="ini">' + esc(((first || ' ').charAt(0) + (last || ' ').charAt(0)).toUpperCase()) + '</span>') + '<i></i><i></i>' + (fc ? '<em>' + esc(fc) + '</em>' : '') + '</div>' +
			'<div class="pp-id"><div class="pp-tags">' + tg.join('') + '</div><h2 class="pp-name"><span>' + esc(first) + '</span>' + esc(last) + '</h2>' + (alias ? '<p class="pp-alias"><small>Alias</small>' + esc(alias) + '</p>' : '') +
			(mot ? '<div class="pp-quote"><small>Motivation</small>' + esc(mot) + '</div>' : '') + '</div></header>' +
			(cit ? '<div class="pp-cit"><p>' + esc(cit) + '</p><footer>' + esc((first + ' ' + last).replace(/^\s+|\s+$/g, '')) + '</footer></div>' : '') +
			(facts.length ? '<div class="pp-facts">' + facts.map(function (f) { return '<div><span>' + f[0] + '</span><b>' + esc(f[1]) + '</b></div>'; }).join('') + '</div>' : '') +
			((epo || ris) ? '<div class="pp-sec"><div class="pp-two pp-trial">' + (epo ? (function (cls, eye, ttl, intro, body, svg) { return '<div class="pp-eps ' + cls + '"><span class="ic">' + svg + '</span><small>' + eye + '</small><h3 class="pp-eh">' + ttl + '</h3><p class="pp-ei">' + intro + '</p><div class="pp-tx">' + paras(body) + '</div></div>'; })('e', 'Ce qu\'il redoute', 'Son Épouvantard', 'Dans l\'armoire close, la peur prend la forme qu\'elle veut. Voici ce que verrait ce personnage en ouvrant la porte.', epo, '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="5" width="28" height="38" rx="1.5"/><path d="M24 5v38"/><path d="M24 8l9 3v26l-9 3" fill="currentColor" fill-opacity=".12"/><circle cx="21" cy="25" r="1.1" fill="currentColor"/><path d="M13 43v3M35 43v3"/></svg>') : '') + (ris ? (function (cls, eye, ttl, intro, body, svg) { return '<div class="pp-eps ' + cls + '"><span class="ic">' + svg + '</span><small>' + eye + '</small><h3 class="pp-eh">' + ttl + '</h3><p class="pp-ei">' + intro + '</p><div class="pp-tx">' + paras(body) + '</div></div>'; })('r', 'Ce qu\'il désire', 'Le Miroir du Riséd', 'Le miroir ne montre ni le présent ni le vrai, seulement ce que le cœur désire le plus. Voici ce qu\'il lui renverrait.', ris, '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="24" cy="20" rx="12" ry="15"/><ellipse cx="24" cy="20" rx="9" ry="12" fill="currentColor" fill-opacity=".1"/><path d="M18 15c1-2 3-3 5-3"/><path d="M24 35v6M16 44h16M19 41h10"/></svg>') : '') + '</div></div>' : '') +
			((phy || car || adj.length) ? '<div class="pp-sec"><div class="pp-two">' + (phy ? '<div><h3 class="pp-h">Physique</h3><div class="pp-tx">' + paras(phy) + '</div></div>' : '') + ((car || adj.length) ? '<div><h3 class="pp-h">Caractère</h3>' + (adj.length ? '<div class="pp-adj"><small>En cinq adjectifs</small><div class="pp-tags">' + adj.map(function (a) { return '<span class="pp-tag c">' + esc(a) + '</span>'; }).join('') + '</div></div>' : '') + (car ? '<div class="pp-tx">' + paras(car) + '</div>' : '') + '</div>' : '') + '</div></div>' : '') +
			(hist ? '<div class="pp-sec"><h3 class="pp-h">Histoire</h3>' + '<div class="pp-hist' + (img2 ? ' has' : '') + '">' + (img2 ? '<figure class="pp-ill"><img src="' + esc(img2) + '" alt=""></figure>' : '') + '<div class="pp-spo"><button type="button" class="pp-spt" aria-expanded="false"><i class="d"></i><b>Spoiler</b><em>Histoire de ' + esc((first + ' ' + last).replace(/^\s+|\s+$/g, '')) + '</em><span>' + words(hist) + ' mots · cliquer pour lire</span></button><div class="pp-spb" style="display:none"><div class="pp-tx">' + paras(hist) + '</div><button type="button" class="pp-btn pp-close" style="margin-top:20px">Fermer le spoiler</button></div></div></div></div>' : '') +
			(Object.keys(me).length ? '<div class="pp-sec"><h3 class="pp-h">Derrière le personnage</h3><div class="pp-me">' + Object.keys(me).map(function (k) { return '<div><span>' + esc(k) + '</span><b>' + esc(me[k]) + '</b></div>'; }).join('') + '</div></div>' : '') +
			'<footer class="pp-act"><span class="sp"></span>' + (quote ? '<a class="pp-btn" href="' + esc(quote.getAttribute('href')) + '">Citer</a>' : '') + (edit ? '<a class="pp-btn g" href="' + esc(edit.getAttribute('href')) + '">Modifier</a>' : '') + '</footer></article>';
		var wrap = document.createElement('div'); wrap.className = 'rv-fiche'; wrap.innerHTML = '<div class="pp-main">' + h + '</div>';
		post.parentNode.insertBefore(wrap, post); post.style.display = 'none'; document.body.className += ' rv-fp';
		wrap.addEventListener('click', function (e) {
			var b = e.target.closest ? e.target.closest('button') : null; if (!b) { return; }
			var spo = wrap.querySelector('.pp-spo'); if (!spo) { return; }
			if (b.className.indexOf('pp-spt') > -1 || b.className.indexOf('pp-close') > -1) {
				var body = spo.querySelector('.pp-spb'), open = body.style.display === 'none';
				body.style.display = open ? 'block' : 'none'; spo.querySelector('.pp-spt').setAttribute('aria-expanded', open ? 'true' : 'false');
				var s = spo.querySelector('.pp-spt span'); if (s) { s.textContent = words(hist) + (open ? ' mots · ouvert' : ' mots · cliquer pour lire'); }
			}
		});
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 50); }); } else { setTimeout(run, 50); }
})();

/* ===== REVELIO — P.A (page d'accueil) : sommaire à gauche, sept pages, bande du bas =====
   Remplace le contenu du bloc .rvc du template index_body ; le corps du forum n'est pas touché.
   Textes à modifier : PAGES et les fonctions page2() à page7(). Dates : tableau CAL. Staff : tableau STAFF. */
function rvPA(R) {
  var CDN = (function () { var m = /cdn\.jsdelivr\.net\/gh\/TheDeanGG\/RevelioForum@[^\/"']+/, q = document.querySelector('script[src*="RevelioForum"][src*="revelio.js"]'), r = m.exec((q && q.src) || '') || m.exec(document.documentElement.innerHTML); return r ? 'https://' + r[0] : 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main'; })();
  var U = window._userdata || {}, logged = U.session_logged_in === 1 || U.session_logged_in === '1', ME = logged ? String(U.username || '') : '';
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML.replace(/"/g, '&quot;'); }
  function get(u, ok, ko) { var x = new XMLHttpRequest(); x.open('GET', u); x.onload = function () { try { ok(new DOMParser().parseFromString(x.responseText, 'text/html')); } catch (e) { if (ko) { ko(); } } }; x.onerror = function () { if (ko) { ko(); } }; x.send(); }
  function img(f, pos) { return '<img class="rvp-bg" src="' + CDN + '/img/' + f + '" alt="" loading="lazy" style="object-position:' + pos + '">'; }
  function btn(h, t, main) { return '<a class="rvp-b' + (main ? ' rvp-p' : '') + '" href="' + h + '">' + t + '</a>'; }
  function acts() { return '<div class="rvp-ac">' + [].join.call(arguments, '') + '</div>'; }
  /* titre composé : « _mot » = petite ligne en italique, le reste = grandes lettres dorées ; z = taille, réduite si le mot est long */
  function title(z, parts, cls) { var long = Math.max.apply(null, parts.map(function (x) { return x.charAt(0) === '_' ? 0 : x.length; })); z = Math.min(z, 47 / Math.max(long, 1)); return '<h2 class="rvp-tt' + (cls || '') + '" style="--z:' + z.toFixed(2) + '">' + parts.map(function (x) { return x.charAt(0) === '_' ? '<em>' + esc(x.slice(1)) + '</em>' : '<b>' + esc(x) + '</b>'; }).join(' ') + '</h2>'; }
  function tg(t) { return '<p class="rvp-tg">' + t + '</p>'; }
  function lf(h) { return '<div class="rvp-lf">' + h + '</div>'; }
  function line(h, n, d, r) { return '<a class="rvp-li" href="' + esc(h) + '"><div><h3>' + esc(n) + '</h3><p class="rvp-sm">' + esc(d) + '</p></div><span class="rvp-go">' + esc(r) + '</span></a>'; }
  var NB = '\u00a0', CTX = '/h10-guidebook-le-contexte-et-la-chronologie', CALURL = '/h12-guidebook-grandir-et-etudier', FICHE_URL = 'https://revelio-fiche.w58v9gr74s.workers.dev/nouvelle/', EGO = '/search?search_id=egosearch';
  var PAGES = ['Derniers hiboux', 'Bienvenue', logged ? 'Mon personnage' : 'Ton personnage', 'L’intrigue', 'La Répartition', 'L’année', 'Le staff'], ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  /* --- calendrier (repris du Guide, « Grandir et étudier ») : d début, f fin, q date affichée, n nom, t titre de la page, x phrase, m médaillon de la frise (image;position;luminosité;zoom) --- */
  var CAL = [
    { d: '2026-09-01', f: '2026-09-01', q: '1er septembre', n: 'La Rentrée', t: ['_La', 'Rentrée'], x: 'Répartition et Levée des sceaux, le 1er septembre.', m: ['categories/poudlard.jpg', '52% 50%', 1.7, 1.5] },
    { d: '2026-12-19', f: '2026-12-19', q: '19 décembre', n: 'Bal de Yule', t: ['_Bal de', 'Yule'], x: 'Au château, le 19 décembre.', m: ['categories/choixpeau.jpg', '62% 50%', 1, 1] },
    { d: '2026-12-20', f: '2027-01-03', q: 'Jusqu’au 3 janvier', n: 'Vacances d’hiver', t: ['_Vacances', 'd’Hiver'], x: 'On peut rester au château jusqu’au 3 janvier.', m: ['categories/preaulard.jpg', '50% 50%', 1, 1] },
    { d: '2027-01-04', f: '2027-03-26', q: '4 janvier', n: 'Reprise des cours', t: ['_Trimestre', 'd’Hiver'], x: 'Les cours ont repris le 4 janvier.', m: ['lieux/bureau-directeur.jpg', '50% 50%', 2.1, 1] },
    { d: '2027-03-27', f: '2027-04-11', q: '27 mars', n: 'Vacances de printemps', t: ['_Vacances de', 'Printemps'], x: 'Du 27 mars au 11 avril.' },
    { d: '2027-04-30', f: '2027-04-30', q: '30 avril', n: 'Nuit de Walpurgis', t: ['_Nuit de', 'Walpurgis'], x: 'Le 30 avril.' },
    { d: '2027-06-01', f: '2027-06-18', q: '1er juin', n: 'Examens', t: ['_Les', 'Examens'], x: 'BUSE et ASPIC, du 1er au 18 juin.', m: ['lieux/bibliotheque.jpg', '50% 50%', 2.2, 1] },
    { d: '2027-06-21', f: '2027-06-21', q: '21 juin', n: 'Jour de la Concorde', t: ['_Jour de la', 'Concorde'], x: 'Finale de Quidditch et Coupe, le 21 juin.', m: ['categories/reste.jpg', '50% 50%', 1, 1] }
  ];
  /* staff : id, nom, rôle, phrase, couleur, écusson, cadrage du portrait, luminosité */
  var STAFF = [[1, 'Gellert Grindelwald', 'Fondateur', 'Il veille sur Poudlard et sur ses secrets.', '#c98a52', 'Poudlard-4-maisons', '60% 0', 1.05], [9, 'Elijah Gaunt', 'Administrateur', 'Il répond toujours, mais jamais tout de suite.', '#7b82d6', 'Ministere-de-la-Magie', '50% 20%', .95], [3, 'Scorpius Malefoy', 'Modération', 'Il n’a pas l’intention de devenir une légende.', '#5fc4a0', 'Serpentard', '42% 62%', .66]];
  /* L'intrigue : nom, x et y sur l'image (en %), texte, question, classe */
  var INDICES = [['Le fauteuil', 44.1, 42, 'Le Directeur n’est plus là, mais l’université continue. On regarde sa place comme on regarde un trône.', 'Où est Gellert Grindelwald' + NB + '?', ''], ['Les lettres', 51.5, 65.5, 'Elles arrivent toujours, signées d’une main qui n’écrit plus.', 'Qui les envoie' + NB + '?', ''], ['La plume', 43.9, 51.6, 'Rouge et or, elle a été trouvée sur le fauteuil. Personne n’a osé la toucher.', 'Qui l’a laissée là' + NB + '?', ' rvp-fp'], ['La devise', 64.3, 38.5, 'C’est au nom de ces mots que Grindelwald gouverne depuis 1945. Dumbledore, lui, a disparu' + NB + ': ni corps, ni dernier mot.', 'Où est passé Dumbledore' + NB + '?', ' rvp-dv']];
  /* forums où l'on joue (catégories IV à VIII) : seuls leurs sujets comptent dans « À ton tour » */
  var JEU = [5, 17, 19, 24, 25, 26, 27, 28, 29, 30, 31, 37, 38, 39, 40, 46, 47, 48, 49, 50, 55, 56, 57, 58, 59, 60, 61, 67, 68, 69, 70, 71, 72, 73, 74, 82, 83, 84, 85, 86, 87, 88, 89];
  var NOMG = { 4: 'Gryffondor', 5: 'Serpentard', 6: 'Serdaigle', 7: 'Poufsouffle', 8: 'Personnel de Poudlard', 9: 'Ministère de la Magie', 10: 'Sorciers', 11: 'Sans pouvoirs magiques', 12: 'Serpentcendres' };
  var n0 = new Date(), TODAY = n0.getFullYear() + '-' + ('0' + (n0.getMonth() + 1)).slice(-2) + '-' + ('0' + n0.getDate()).slice(-2);

  var PLUME = '<svg class="rvp-plu" viewBox="0 0 60 100" aria-hidden="true"><defs><linearGradient id="rvp-pl" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd777"/><stop offset=".4" stop-color="#e2622b"/><stop offset="1" stop-color="#9c1620"/></linearGradient></defs><path d="M52 3C30 8 13 27 11 50c-1 9 0 17 2 24l3-5 1 7c14-5 25-16 29-30l-6 2 8-9c3-11 5-24 4-36z" fill="url(#rvp-pl)"/><path d="M50 7C34 28 21 52 9 97" fill="none" stroke="#ffe3a0" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var OWL = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 4l4 3h6l4-3v8a7 7 0 0 1-14 0z" fill="#0b0a08" stroke="#0b0a08" stroke-width="4.4"/><path d="M5 4l4 3h6l4-3v8a7 7 0 0 1-14 0z" fill="#15110a" stroke="#f0d28f" stroke-width="1.3"/><g stroke="#f0d28f" stroke-width="1.2"><circle cx="9.4" cy="11" r="1.8"/><circle cx="14.6" cy="11" r="1.8"/></g><path d="M12 13.1l-1 2h2z" fill="#f0d28f"/></svg>';
  function face(src, cls, pos) { return src ? '<img class="' + cls + '" src="' + esc(src) + '" alt=""' + (pos || '') + '>' : ''; }
  function scene(bg, body, wide, after) { return '<section class="rvp-sc' + (wide ? ' rvp-w' : '') + '">' + bg + '<div class="rvp-vl"></div><div class="rvp-in">' + body + '</div>' + (after || '') + '</section>'; }
  function page1() {
    return scene('', lf('<p class="rvp-eb">La Volière</p><h2 class="rvp-v">Derniers hiboux</h2><i class="rvp-ru"></i><div class="rvp-let"><p class="rvp-load">Les hiboux arrivent…</p></div>') +
      '<div class="rvp-rt rvp-vo"><div class="rvp-top"><span class="rvp-sm rvp-su"></span><div class="rvp-fi" role="group" aria-label="Filtrer les hiboux"></div></div><div class="rvp-fil"><i class="rvp-wire"></i><span class="rvp-owl" aria-hidden="true">' + OWL + '</span><div class="rvp-list" role="list"></div></div><p class="rvp-ft rvp-sm"><span class="rvp-tot"></span><a class="rvp-go" href="/discover">Tous les hiboux</a></p></div>', 1);
  }
  function page2() { return scene(img('lieux/poudlard-nuit.jpg', '50% 55%'), lf('<p class="rvp-an45" aria-hidden="true">1945</p>' + title(4.3, ['Grindelwald', '_a gagné']) + tg('Le monde ne s’en est jamais remis.') + '<p class="rvp-tx">La magie n’est plus un secret et Poudlard est une université. On y entre à dix-huit ans, avec sa toute première baguette.</p>' + (logged ? acts(btn(CTX, 'Lire le contexte', 1)) : acts(btn('/register', 'Créer mon personnage', 1), btn(CTX, 'Lire le contexte'))))); }
  function page3() {
    if (!logged) { return scene(img('lieux/bibliotheque.jpg', '50% 50%'), lf(title(4.6, ['_Qui', 'Seras-tu' + NB + '?']) + tg('Invente ton sorcier, ou reprends un portrait déjà écrit.') + acts(btn('/f8-les-presentations', 'Écrire ma présentation', 1), btn('/f13-les-heritiers-portraits-predefinis', 'Tous les portraits'))) + '<div class="rvp-rt"><p class="rvp-eb">Portraits libres</p><div class="rvp-dyn"><p class="rvp-load">Un instant…</p></div></div>', 1); }
    var m = /src="([^"]+)"/.exec(U.avatar || ''), src = U.avatar_link || (m ? m[1] : ''), nm = ME.trim().split(/\s+/), last = nm.pop();
    if (/pp-blank/.test(src)) { src = ''; }
    return scene(img('lieux/bibliotheque.jpg', '50% 50%'), lf('<div class="rvp-me">' + (face(src, 'rvp-pt', ' style="object-position:50% 20%"') || '<span class="rvp-pt rvp-ini">' + esc(ME.charAt(0)) + '</span>') + '</div>' + title(4.6, nm.length ? ['_' + nm.join(' '), last] : [last]) + '<p class="rvp-tg rvp-etat"></p>' + acts('<a class="rvp-b rvp-p" href="' + FICHE_URL + '">Ouvrir ma fiche</a>', btn('/f15-le-carnet-des-relations', 'Mes liens'))) +
      '<div class="rvp-rt rvp-pro"><div class="rvp-top"><p class="rvp-eb">Mes prophéties</p><div class="rvp-fi" role="group" aria-label="Filtrer mes prophéties"></div></div><div class="rvp-pl"><p class="rvp-load">Un instant…</p></div><p class="rvp-ft rvp-sm"><span class="rvp-npr"></span><a class="rvp-go" href="' + EGO + '">Toutes mes prophéties</a></p></div>', 1);
  }
  function page4() {
    return scene('<div class="rvp-plan"><img src="' + CDN + '/img/lieux/bureau-directeur.jpg" alt="" loading="lazy">' + PLUME + '<i class="rvp-lum"></i></div>',
      lf(title(5.4, ['_Le fauteuil est', 'Vide']) + '<div class="rvp-enq"><div class="rvp-fi" role="group" aria-label="Indices">' + INDICES.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + x[0] + '</button>'; }).join('') + '</div><div aria-live="polite"><p class="rvp-tg"></p><p class="rvp-qs"></p></div></div>' + acts(btn(CTX, 'Comprendre l’intrigue', 1), btn('/f46-le-bureau-du-directeur', 'Entrer dans le bureau'))), 0,
      '<div class="rvp-plan rvp-mk">' + INDICES.map(function (x, i) { return '<button type="button" class="rvp-pt4' + x[5] + '" data-i="' + i + '" style="left:' + x[1] + '%;top:' + x[2] + '%" aria-label="' + x[0] + '"><b>' + x[0] + '</b></button>'; }).join('') + '</div>');
  }
  function page5() {
    return scene(img('categories/choixpeau.jpg', '50% 40%'), lf(title(4.6, ['_Le', 'Choixpeau', '_t’attend']) + tg('Il lit ce que tu as déjà choisi d’être.') + acts(btn('/h4-quiz-du-choixpeau', 'Passer la Répartition', 1))) + '<div class="rvp-rt rvp-ma">' +
      [[4, 'Gryffondor', '#5e1220'], [5, 'Serpentard', '#0d4031'], [6, 'Serdaigle', '#12365c'], [7, 'Poufsouffle', '#5b420f']].map(function (h) { var k = h[1].toLowerCase(); return '<a class="rvp-ban" href="/g' + h[0] + '-' + k + '" style="--c:' + h[2] + '"><span><img class="rvp-sa" src="' + CDN + '/img/lieux/salle-commune-' + k + '.jpg" alt="" loading="lazy"><img class="rvp-cr" src="' + CDN + '/img/ecussons/' + h[1] + '.png" alt="" loading="lazy"><b>' + h[1] + '</b><small data-g="' + h[0] + '">' + NB + '</small></span></a>'; }).join('') + '</div>', 1);
  }
  function page6() {
    var now = CAL.filter(function (e) { return e.d <= TODAY && TODAY <= e.f; })[0], nxt = CAL.filter(function (e) { return e.d > TODAY; })[0], cur = now || nxt, fr = CAL.filter(function (e) { return e.m; }), at = -1;
    fr.forEach(function (e, i) { if (e.d <= TODAY) { at = i; } });
    return scene(img('lieux/poudlard-jour.jpg', '50% 40%'), '<div class="rvp-arc"><div class="rvp-mid"><p class="rvp-eb">' + (now ? 'En ce moment' : cur ? 'Prochain rendez-vous' : 'L’année universitaire') + '</p>' + (cur ? title(5, cur.t) + tg(cur.x) : title(5, ['_L’année', 's’achève']) + tg('À la prochaine Rentrée.')) + '</div><div class="rvp-frz" style="--pg:' + (at < 0 ? 0 : (at + .5) / fr.length * 100).toFixed(2) + '%">' +
      fr.map(function (e, i) { var c = e === now ? 'now' : e.d <= TODAY ? 'ok' : ''; return '<a class="rvp-st ' + c + '" href="' + CALURL + '"><span class="rvp-md"><img src="' + CDN + '/img/' + e.m[0] + '" alt="" loading="lazy" style="object-position:' + e.m[1] + ';--b:' + e.m[2] + ';--z:' + e.m[3] + '">' + (c === 'now' ? '<i class="rvp-ow">' + OWL + '</i>' : '') + '</span><h3>' + e.n + '</h3><span class="rvp-sm">' + e.q + '</span></a>'; }).join('') + '</div>' + acts(btn(CALURL, 'Voir tout le calendrier', 1)) + '</div>', 1);
  }
  function page7() {
    return scene(img('lieux/grand-hall.jpg', '50% 50%'), lf(title(4.6, ['_Une', 'Question' + NB + '?']) + tg('Écris un hibou, on te répond.') + acts(btn('/h14-guidebook-questions-frequentes', 'Questions fréquentes', 1))) + '<div class="rvp-gal">' + STAFF.map(function (p) { return '<a class="rvp-tb" href="/privmsg?mode=post&amp;u=' + p[0] + '" style="--c:' + p[4] + '"><span class="rvp-cd" data-u="' + p[0] + '" data-s="object-position:' + p[6] + ';--l:' + p[7] + '"><span class="rvp-ph">' + p[1].charAt(0) + '</span></span><img class="rvp-bl" src="' + CDN + '/img/ecussons/' + p[5] + '.png" alt="" loading="lazy"><em>' + p[2] + '</em><h3>' + p[1].replace(' ', '<br>') + '</h3><p>' + p[3] + '</p><span class="rvp-ecr">Écrire un hibou</span></a>'; }).join('') + '</div>', 1);
  }
  function arrow(d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }

  /* --- structure : la scène prend toute la largeur de la fenêtre --- */
  var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400&display=swap'; document.head.appendChild(fl);
  function wide() { var w = document.documentElement.clientWidth; if (w) { R.style.setProperty('--rvw', w + 'px'); } }
  wide(); window.addEventListener('resize', wide); window.addEventListener('load', wide);
  var AL = arrow('M15 5l-7 7 7 7'), AR = arrow('M9 5l7 7-7 7');
  R.classList.add('rvp');
  R.innerHTML = '<div class="rvp-pa">' + [page1, page2, page3, page4, page5, page6, page7].map(function (f, i) { return '<div class="rvp-page" role="tabpanel" id="rvp-p' + i + '" aria-labelledby="rvp-t' + i + '" hidden>' + f() + '</div>'; }).join('') +
    '<button type="button" class="rvp-ar rvp-l" data-go="-1" aria-label="Page précédente">' + AL + '</button><button type="button" class="rvp-ar rvp-n" data-go="1" aria-label="Page suivante">' + AR + '</button>' +
    '<div class="rvp-nv" role="tablist" aria-label="Pages de l’accueil">' + PAGES.map(function (p, i) { return '<button type="button" role="tab" id="rvp-t' + i + '" aria-controls="rvp-p' + i + '"><i aria-hidden="true">' + ROM[i] + '</i>' + p + '</button>'; }).join('') + '</div>' +
    '<div class="rvp-mv"><button type="button" data-go="-1" aria-label="Page précédente">' + AL + '</button><span aria-live="polite"><b></b><small class="rvp-sm"></small></span><button type="button" data-go="1" aria-label="Page suivante">' + AR + '</button></div></div>';
  var tabs = R.querySelectorAll('.rvp-nv button'), pans = R.querySelectorAll('.rvp-page'), mv = R.querySelector('.rvp-mv span'), curP = -1, seenP = {};
  function go(i) {
    curP = (i + PAGES.length) % PAGES.length;
    for (var k = 0; k < tabs.length; k++) { var on = k === curP; tabs[k].setAttribute('aria-selected', on ? 'true' : 'false'); tabs[k].tabIndex = on ? 0 : -1; pans[k].hidden = !on; }
    mv.querySelector('b').textContent = PAGES[curP]; mv.querySelector('small').textContent = (curP + 1) + ' sur ' + PAGES.length;
    if (!seenP[curP]) { seenP[curP] = 1; if (curP === 2) { (logged ? mine : portraits)(); } if (curP === 6) { staff(); } }
  }
  for (var t = 0; t < tabs.length; t++) { (function (k) { tabs[k].addEventListener('click', function () { go(k); }); })(t); }
  R.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) { go(curP + (+b.getAttribute('data-go'))); } });
  /* flèches gauche et droite du clavier, quand la P.A est à l'écran et qu'on n'écrit pas */
  document.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], el = e.target, r = R.getBoundingClientRect();
    if (!d || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable || r.bottom < 120 || r.top > window.innerHeight - 120) { return; }
    e.preventDefault(); go(curP + d); if (el.getAttribute && el.getAttribute('role') === 'tab' && R.contains(el)) { tabs[curP].focus(); }
  });
  /* --- IV : les indices --- */
  function clue(i) {
    var x = INDICES[i], p = pans[3], l = p.querySelector('.rvp-lum'); l.style.left = x[1] + '%'; l.style.top = x[2] + '%';
    p.querySelector('.rvp-tg').textContent = x[3]; p.querySelector('.rvp-qs').textContent = x[4];
    [].forEach.call(p.querySelectorAll('[data-i]'), function (b) { var on = +b.getAttribute('data-i') === i; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); });
  }
  pans[3].addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { clue(+b.getAttribute('data-i')); } });
  clue(0);

  /* --- III, membre : ses sujets en jeu où on attend sa réponse, et ceux où il attend celle d'un autre --- */
  function rows(d) {
    return [].map.call(d.querySelectorAll('li.row'), function (r) {
      var a = r.querySelector('a.topictitle'), f = r.querySelector('a[href^="/f"]'), lp = r.querySelector('dd.lastpost'), w = lp ? [].filter.call(lp.querySelectorAll('a[href^="/u"]'), function (x) { return x.textContent.trim(); })[0] : null, l = lp ? lp.querySelector('a[href*="#"]') : null, wm = lp ? (lp.textContent || '').replace(/\s+/g, ' ').match(/(Aujourd'hui|Hier|\w{3} \d{1,2} \S+ \d{4})[^\d]{0,12}\d{1,2}:\d{2}/i) : null;
      return a ? { t: pills(a.textContent).title, h: a.getAttribute('href').replace(/[#?].*$/, ''), hl: l ? l.getAttribute('href').replace(/^https?:\/\/[^\/]+/, '') : '', f: f ? f.textContent.trim() : '', n: f ? +(/^\/f(\d+)/.exec(f.getAttribute('href')) || [])[1] : 0, by: w ? w.textContent.trim() : '', d: wm ? parseWhen(wm[0]) : null, note: /(^|\s)(Note|Annonce|Post-it)\s*:/i.test(r.textContent) } : null;
    }).filter(Boolean);
  }
  var PRO = null, pq = 'tour', pend = null;
  function mine() {
    var box = pans[2].querySelector('.rvp-pl');
    function ko() { box.innerHTML = '<div class="rvp-rien"><p>La liste n’a pas pu être lue ici.</p><a class="rvp-go" href="' + EGO + '">Ouvrir mes prophéties</a></div>'; meLine(-1); }
    get(EGO, function (d) {
      if (!d.querySelector('li.row') && /login/.test((d.querySelector('form[action*="login"]') || { action: '' }).action)) { ko(); return; }
      PRO = rows(d).filter(function (r) { return JEU.indexOf(r.n) > -1 && !r.note && r.by; });
      PRO.forEach(function (r) { r.k = r.by.toLowerCase() === ME.toLowerCase() ? 'att' : 'tour'; r.who = r.k === 'tour' ? r.by : null; });
      if (!PRO.some(function (r) { return r.k === 'tour'; }) && PRO.length) { pq = 'att'; }
      drawPro(); meLine(PRO.filter(function (r) { return r.k === 'tour'; }).length);
    }, ko);
  }
  /* ouvre le sujet pour trouver le partenaire (dernier auteur autre que moi), son profil et son avatar */
  function partner(r) {
    if (r.seen) { return; } r.seen = 1;
    get((r.hl || r.h).replace(/#.*$/, ''), function (d) {
      var P = d.querySelectorAll('.post .postprofile');
      for (var i = P.length - 1; i >= 0; i--) {
        var q = P[i].querySelector('.postprofile-name'), n = q ? q.textContent.trim() : '', av = P[i].querySelector('.postprofile-avatar'), id = av ? av.getAttribute('data-id') : '';
        if (!n || n.toLowerCase() === ME.toLowerCase()) { continue; }
        if (r.k === 'tour' && n !== r.by) { continue; }
        r.who = n; r.pu = +id > 0 ? '/u' + id : ''; var im = P[i].querySelector('.postprofile-avatar img'), s = im ? im.getAttribute('src') || '' : ''; r.av = /^https?:|^\/\//.test(s) && !/pp-blank/.test(s) ? s : ''; break;
      }
      r.seen = 2; drawPro();
    });
  }
  function drawPro() {
    if (!PRO) { return; }
    var p = pans[2], L = PRO.filter(function (r) { return r.k === pq; }), box = p.querySelector('.rvp-pl');
    p.querySelector('.rvp-fi').innerHTML = [['tour', 'À ton tour'], ['att', 'En attente']].map(function (f) { return '<button type="button" data-q="' + f[0] + '" aria-pressed="' + (f[0] === pq) + '">' + f[1] + ' <i>' + PRO.filter(function (r) { return r.k === f[0]; }).length + '</i></button>'; }).join('');
    p.querySelector('.rvp-npr').textContent = PRO.length ? PRO.length + (PRO.length > 1 ? ' prophéties' : ' prophétie') + ' en cours' : '';
    box.innerHTML = L.length ? L.slice(0, 4).map(function (r) {
      var h = r.who && HOUSE[r.who] ? MAISON[HOUSE[r.who]] : ['', '#d9b36a'], o = { by: r.who || '?', av: r.av };
      return '<article><span class="rvp-aw">' + avatar(o, h[1], h[0]) + '</span><div><h3><a class="rvp-full" href="' + esc(r.hl || r.h) + '">' + esc(r.t) + '</a></h3><p class="rvp-sm">' + (r.who ? name(r.who, r.pu, h[1]) + ', ' : r.seen > 1 ? 'Pas encore de réponse, ' : '') + esc(r.f) + '</p></div><span class="rvp-sm rvp-q">' + esc(ago(r.d)) + '</span></article>';
    }).join('') : '<div class="rvp-rien"><p>' + (pq === 'tour' ? 'Aucune prophétie ne t’attend.' : 'Tu n’attends la réponse de personne.') + '</p><a class="rvp-go" href="/#c4">Choisir un lieu où écrire</a></div>';
    L.slice(0, 4).forEach(partner);
  }
  pans[2].addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) { pq = b.getAttribute('data-q'); drawPro(); pans[2].querySelector('[data-q="' + pq + '"]').focus(); } });
  function meLine(n) {
    if (n !== undefined) { pend = n; } var e = pans[2].querySelector('.rvp-etat'); if (!e) { return; }
    var g = HOUSE[ME] ? NOMG[HOUSE[ME]] + '. ' : '', N = ['', 'Une prophétie attend', 'Deux prophéties attendent', 'Trois prophéties attendent', 'Quatre prophéties attendent', 'Cinq prophéties attendent'];
    e.textContent = g + (pend === null || pend < 0 ? '' : pend ? (N[pend] || pend + ' prophéties attendent') + ' ta plume.' : 'Tu es à jour dans tes prophéties.');
    pans[2].querySelector('.rvp-pt').style.boxShadow = '0 0 0 3px #0b0a08,0 0 0 4px ' + (HOUSE[ME] ? MAISON[HOUSE[ME]][1] : '#d9b36a'); drawPro();
  }
  /* --- III, visiteur : les portraits dont la fiche dit « Statut : Libre » --- */
  function portraits() {
    var box = pans[2].querySelector('.rvp-dyn');
    get('/f13-les-heritiers-portraits-predefinis', function (d) {
      var T = [].filter.call(d.querySelectorAll('li.row'), function (r) { return r.querySelector('a.topictitle') && !/(^|\s)(Note|Annonce|Post-it)\s*:/i.test(r.textContent); }).slice(0, 6).map(function (r) { var a = r.querySelector('a.topictitle'); return { h: a.getAttribute('href').replace(/[#?].*$/, ''), p: a.textContent.split('|').map(function (x) { return x.trim(); }) }; }), left2 = T.length;
      function end() { if (--left2 > 0) { return; } var F = T.filter(function (x) { return x.ok; }).slice(0, 2); box.innerHTML = F.map(function (x) { return line(x.h, x.p[0], x.ds, 'Découvrir'); }).join(''); }
      if (!T.length) { box.innerHTML = ''; return; }
      T.forEach(function (x) { get(x.h, function (q) { var c = q.querySelector('.postbody .content'), tx = ''; if (c) { [].forEach.call(c.querySelectorAll('br'), function (b) { b.parentNode.replaceChild(q.createTextNode('\n'), b); }); tx = c.textContent; } x.ok = /^\s*Statut\s*:\s*Libre/mi.test(tx); var ag = /^\s*[ÂA]ge\s*:\s*(\d+)/mi.exec(tx), li = /^\s*Lié à\s*:\s*(.+)$/mi.exec(tx), re = /^\s*Relation\s*:\s*(.+)$/mi.exec(tx), who = li ? li[1].trim() : ''; x.ds = [ag ? ag[1] + ' ans' : '', re ? re[1].trim() + (who ? (/^[aeiouyéèêh]/i.test(who) ? ' d’' : ' de ') + who : '') : x.p[2] || ''].filter(Boolean).join('. '); end(); }, end); });
    }, function () { box.innerHTML = ''; });
  }
  /* --- VII : avatars du staff, lus dans le registre --- */
  function staff() {
    get('/memberlist', function (d) { [].forEach.call(pans[6].querySelectorAll('.rvp-cd'), function (s) {
      var u = s.getAttribute('data-u'), A = d.querySelectorAll('a[href="/u' + u + '"]'), src = '';
      for (var i = 0; i < A.length && !src; i++) { var b = A[i].closest('.mbx-who') || A[i].parentNode, m = b.querySelector('img'); if (m) { src = m.getAttribute('src') || ''; } }
      if (src && !/pp-blank/.test(src)) { s.innerHTML = '<img class="rvp-ph" src="' + esc(src) + '" alt="" style="' + s.getAttribute('data-s') + '">'; }
    }); });
  }
  /* --- V : effectif des maisons --- */
  var GROUPS = {};
  function onGroups() { [].forEach.call(pans[4].querySelectorAll('[data-g]'), function (e) { var n = (GROUPS[e.getAttribute('data-g')] || []).filter(function (x, i, a) { return x !== 'La Mort' && a.indexOf(x) === i; }).length; e.textContent = n ? n + (n > 1 ? ' sorciers' : ' sorcier') : 'À rejoindre'; }); meLine(); }

  /* --- I : la Volière --- */
  var sl = pans[0], sc1 = sl.querySelector('.rvp-sc'), hd = sl.querySelector('.rvp-fi'), card = sl.querySelector('.rvp-let'), cnt = sl.querySelector('.rvp-su'), list = sl.querySelector('.rvp-list'), fil = sl.querySelector('.rvp-fil'), cur = sl.querySelector('.rvp-owl'), ft = sl.querySelector('.rvp-tot');
  var LIEUX = [[/grand hall/i, 'grand-hall'], [/biblioth/i, 'bibliotheque'], [/r[ée]serve/i, 'reserve'], [/infirmerie/i, 'infirmerie'], [/for[êe]t/i, 'foret-interdite'], [/lac/i, 'lac-noir'], [/quidditch/i, 'terrain-quidditch'], [/cours/i, 'salles-de-cours'], [/couloir/i, 'couloirs'], [/bureau de la ministre/i, 'bureau-ministre'], [/bureau/i, 'bureau-directeur'], [/gryffondor/i, 'salle-commune-gryffondor'], [/serdaigle/i, 'salle-commune-serdaigle'], [/serpentard/i, 'salle-commune-serpentard'], [/poufsouffle/i, 'salle-commune-poufsouffle'], [/mangouste/i, 'sainte-mangouste'], [/chaudron/i, 'chaudron-baveur'], [/londres moldu/i, 'londres-moldu'], [/traverse/i, 'chemin-de-traverse'], [/embrumes/i, 'allee-des-embrumes'], [/king/i, 'kings-cross'], [/gringotts/i, 'gringotts'], [/ollivander/i, 'ollivander'], [/barjow/i, 'barjow-et-beurk'], [/atrium/i, 'atrium'], [/justice/i, 'justice-magique'], [/instruction/i, 'instruction-magique'], [/sans pouvoirs/i, 'relations-sans-pouvoirs']];
  var MAISON = { 4: ['Gryffondor', '#d65a6b'], 5: ['Serpentard', '#5fc4a0'], 6: ['Serdaigle', '#6fb0cf'], 7: ['Poufsouffle', '#d9b36a'], 8: ['Poudlard-4-maisons', '#c98a52'], 9: ['Ministere-de-la-Magie', '#7b82d6'], 10: ['sor', '#4fa3a5'], 11: ['mol', '#ffa57d'], 12: ['mag', '#aeb6c2'] };
  var HRP = /gazette|tableau|guide|magenmagot|r[èe]glement|annonce/i, FICHE = /pr[ée]sentation|fiche|portrait|h[ée]ritier|lien/i;
  function cat(f) { return FICHE.test(f) ? 'fiche' : (HRP.test(f) ? 'hrp' : 'rp'); }
  /* décor qui suit le hibou : image et luminosité (les lieux sombres sont éclaircis) */
  var LUM = { 'bibliotheque': 2.2, 'reserve': 1.9, 'salle-commune-gryffondor': 1.9, 'grand-hall': 1.8, 'bureau-directeur': 1.7, 'poudlard-nuit': 1.5, 'sainte-mangouste': 1.35 };
  function decor(r) { if (r.cat === 'fiche') { return 'categories/preaulard'; } if (r.cat === 'hrp') { return 'categories/quai'; } if (/londres moldu|chemin de traverse/i.test(r.f)) { return 'categories/londres'; } for (var i = 0; i < LIEUX.length; i++) { if (LIEUX[i][0].test(r.f)) { return 'lieux/' + LIEUX[i][1]; } } return 'lieux/poudlard-nuit'; }
  function bg(r) {
    var k = decor(r), on = null; [].forEach.call(sc1.querySelectorAll('.rvp-bx'), function (e) { var y = e.getAttribute('data-k') === k; if (y) { on = e; } e.classList.toggle('on', y); });
    if (!on) { on = document.createElement('img'); on.className = 'rvp-bg rvp-bx'; on.alt = ''; on.setAttribute('data-k', k); on.style.setProperty('--b', LUM[k.replace(/^.*\//, '')] || 1.05); on.src = CDN + '/img/' + k + '.jpg'; sc1.insertBefore(on, sc1.firstChild); void on.offsetWidth; on.classList.add('on'); }
  }
  var ROWS = [], sel = 0, filt = 'all', HOUSE = {}, TOTAL = '';
  function pills(t) { var p = String(t).split('|').map(function (s) { return s.trim(); }); return { title: p[0], date: p[1] || '', moment: p[2] || '', meteo: p[3] || '' }; }
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], MC = { janv: 0, févr: 1, fevr: 1, mars: 2, avr: 3, mai: 4, juin: 5, juil: 6, août: 7, aout: 7, sept: 8, oct: 9, nov: 10, déc: 11, dec: 11 };
  function parseWhen(t) {
    var now = new Date(), m, d = new Date(now), h = 0, mi = 0;
    if ((m = /(\d{1,2}):(\d{2})/.exec(t))) { h = +m[1]; mi = +m[2]; }
    if (/hier/i.test(t)) { d.setDate(d.getDate() - 1); } else if (!/aujourd/i.test(t)) { var q = /(\d{1,2}) (\S+?)\.? (\d{4})/.exec(t); if (!q) { return null; } var mo = MC[q[2].toLowerCase().slice(0, 5).replace(/\.$/, '')]; if (mo === undefined) { mo = MC[q[2].toLowerCase().slice(0, 4)]; } if (mo === undefined) { return null; } d = new Date(+q[3], mo, +q[1]); }
    d.setHours(h, mi, 0, 0); return d;
  }
  function ago(d) { if (!d) { return ''; } var s = (Date.now() - d.getTime()) / 1000; if (s < 90) { return 'à l’instant'; } if (s < 3600) { return 'il y a ' + Math.round(s / 60) + ' min'; } if (s < 86400) { return 'il y a ' + Math.round(s / 3600) + ' h'; } if (s < 86400 * 14) { return 'il y a ' + Math.round(s / 86400) + ' j'; } return 'il y a ' + Math.round(s / (86400 * 7)) + ' sem.'; }
  function longWhen(d) { if (!d) { return ''; } var n = new Date(), dd = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000), hm = d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2); if (dd === 0) { return 'Aujourd’hui, ' + hm; } if (dd === 1) { return 'Hier, ' + hm; } return d.getDate() + ' ' + MOIS[d.getMonth()]; }
  function vis() { return ROWS.filter(function (r) { return filt === 'all' || r.cat === filt; }).slice(0, 6); }
  function houseOf(r) { var h = HOUSE[r.by]; return h ? MAISON[h] : ['', '#d9b36a']; }
  function avatar(r, ring, crest) { var st = 'box-shadow:0 0 0 3px #0b0a08,0 0 0 4px ' + ring; return (r.av ? '<img class="rvp-av" src="' + esc(r.av) + '" alt="" style="object-position:50% 25%;' + st + '">' : '<span class="rvp-av rvp-ini" style="' + st + '">' + esc((r.by || '?').charAt(0)) + '</span>') + (crest ? '<img class="rvp-ec" src="' + CDN + '/img/ecussons/' + crest + '.png" alt="">' : ''); }
  function name(n, u, c, cls) { var k = (cls || 'rvp-au'); return u ? '<a class="' + k + '" href="' + esc(u) + '" style="color:' + c + ' !important">' + esc(n) + '</a>' : '<span class="' + k + '" style="color:' + c + '">' + esc(n || 'Compte supprimé') + '</span>'; }
  function renderCard(r) {
    if (!r) { card.innerHTML = '<p class="rvp-load">Aucun hibou pour ce filtre.</p>'; return; }
    var hs = houseOf(r), h = esc(r.hl || r.h), n = r.cnt || 1;
    var pl = r.cat === 'rp' ? [r.p.date, r.p.moment, r.p.meteo].filter(Boolean).map(function (s) { return '<span class="rvp-pi">' + esc(s) + '</span>'; }).join('') : '';
    card.innerHTML = '<p class="rvp-sm">' + esc([longWhen(r.d), r.f].filter(Boolean).join(', ')) + '</p><h3><a href="' + h + '">' + esc(r.p.title) + '</a></h3>' + (pl ? '<p class="rvp-pis">' + pl + '</p>' : '') + (r.ex ? '<p class="rvp-ex">' + (r.cat === 'rp' ? '«' + NB + esc(r.ex) + NB + '»' : esc(r.ex)) + '</p>' : '') +
      '<div class="rvp-aut"><span class="rvp-aw">' + avatar(r, hs[1], hs[0]) + '</span><div>' + name(r.by, r.pu, hs[1], 'rvp-nm') + '<p class="rvp-sm">' + n + (n > 1 ? ' hiboux' : ' hibou') + ' dans ce sujet</p></div><a class="rvp-b rvp-p" href="' + h + '">Lire</a></div>';
    bg(r);
  }
  function moveOwl() { fil.style.setProperty('--i', sel); [].forEach.call(list.children, function (e, i) { e.classList.toggle('on', i === sel); }); renderCard(vis()[sel]); }
  function render() {
    var V = vis(); if (sel >= V.length) { sel = 0; }
    var nu = ROWS.filter(function (r) { return r.unread; }).length, n = function (k) { return ROWS.filter(function (r) { return k === 'all' || r.cat === k; }).length; };
    hd.innerHTML = [['all', 'Tous'], ['rp', 'En jeu'], ['fiche', 'Fiches']].map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (f[0] === filt) + '">' + f[1] + ' <i>' + n(f[0]) + '</i></button>'; }).join('');
    cnt.innerHTML = '<i></i>' + (logged ? (nu ? nu + ' nouveau' + (nu > 1 ? 'x' : '') : 'Tu es à jour') : 'En ce moment');
    cur.style.display = V.length ? '' : 'none'; sl.querySelector('.rvp-wire').style.display = V.length > 1 ? '' : 'none';
    list.innerHTML = V.map(function (r) { var hs = houseOf(r); return '<article role="listitem"><i class="rvp-dia"></i><span class="rvp-aw">' + avatar(r, hs[1], hs[0]) + '</span><div><h3><a class="rvp-full" href="' + esc(r.hl || r.h) + '">' + esc(r.p.title) + '</a></h3><p class="rvp-sm">' + name(r.by, r.pu, hs[1]) + ', ' + esc(r.f) + '</p></div><span class="rvp-sm rvp-q">' + esc(ago(r.d)) + (r.unread ? '<i class="rvp-neuf" title="Nouveau"></i>' : '') + '</span></article>'; }).join('');
    ft.textContent = TOTAL ? TOTAL + ' hiboux envoyés depuis l’ouverture' : '';
    moveOwl();
  }
  sl.addEventListener('click', function (e) { var b = e.target.closest('button[data-f]'); if (b) { filt = b.getAttribute('data-f'); sel = 0; render(); var f = hd.querySelector('[data-f="' + filt + '"]'); if (f) { f.focus(); } } });
  function pick(e) { var b = e.target.closest ? e.target.closest('article') : null, i = b ? [].indexOf.call(list.children, b) : -1; if (i > -1 && i !== sel) { sel = i; moveOwl(); } }
  if (window.matchMedia && matchMedia('(hover:hover)').matches) { list.addEventListener('mouseover', pick); }
  list.addEventListener('focusin', pick);
  function txt(h) { return new DOMParser().parseFromString(h || '', 'text/html').body.textContent.replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi, ' ').replace(/\s+/g, ' ').replace(/[«»"“”]/g, '').trim(); }
  function topic(r, done) {
    var x = new XMLHttpRequest(); x.open('GET', r.h); x.onload = function () {
      try {
        var d = new DOMParser().parseFromString(x.responseText, 'text/html'), P = d.querySelectorAll('.post');
        if (P.length) {
          var last = P[P.length - 1], pr = last.querySelector('.postprofile') || last, who = null, LA = pr.querySelectorAll('a[href^="/u"]'); for (var j = 0; j < LA.length; j++) { if (LA[j].textContent.trim()) { who = LA[j]; break; } }
          if (who) { r.by = who.textContent.trim(); r.pu = who.getAttribute('href') || ''; }
          var im = pr.querySelectorAll('img'); for (var i = 0; i < im.length; i++) { var s = im[i].getAttribute('src') || ''; if (/^https?:|^\/\//.test(s) && !/jsdelivr|forumactif|illiweb|\/fa\/|icon/i.test(s)) { r.av = s; break; } }
          var m = (last.textContent || '').replace(/\s+/g, ' ').match(/(Aujourd'hui|Hier|\w{3} \d{1,2} \w+ \d{4})[^\d]{0,12}\d{1,2}:\d{2}/i); if (m) { r.d = parseWhen(m[0]); }
          r.cnt = P.length;
        }
      } catch (e) {}
      done();
    };
    x.onerror = done; x.send();
  }
  function houses(cb) {
    var ids = [9, 8, 12, 4, 5, 6, 7, 10, 11], left = ids.length, res = {};
    ids.forEach(function (g) { var x = new XMLHttpRequest(); x.open('GET', '/g' + g + '-x'); x.onload = function () { try { var d = new DOMParser().parseFromString(x.responseText, 'text/html'); var rows = d.querySelectorAll('tr'), sec = '', names = [], hasSec = false; for (var q = 0; q < rows.length; q++) { if (/row3/.test(rows[q].className)) { sec = rows[q].textContent; hasSec = true; continue; } if (/attente/i.test(sec)) { continue; } [].forEach.call(rows[q].querySelectorAll('a[href^="/u"]'), function (a) { var t = a.textContent.trim(); if (t) { names.push(t); } }); } res[g] = hasSec ? names : [].map.call(d.querySelectorAll('a[href^="/u"]'), function (a) { return a.textContent.trim(); }).filter(Boolean); } catch (e) {} if (!--left) { fin(); } }; x.onerror = function () { if (!--left) { fin(); } }; x.send(); });
    function fin() { [9, 8, 12, 4, 5, 6, 7, 10, 11].forEach(function (g) { (res[g] || []).forEach(function (n) { if (!HOUSE[n]) { HOUSE[n] = g; } }); }); GROUPS = res; if (onGroups) { onGroups(); } cb(); }
  }
  function loadRss() {
    var y = new XMLHttpRequest(); y.open('GET', '/rss'); y.onload = function () {
      try {
        var d = new DOMParser().parseFromString(y.responseText, 'text/xml'), it = d.querySelectorAll('item'), prev = null, seenMap = {};
        try { prev = JSON.parse(localStorage.getItem('rv_hib_seen') || 'null'); if (prev && !Object.keys(prev).length) { prev = null; } } catch (e) {}
        for (var k = 0; k < it.length && ROWS.length < 6; k++) {
          var q = function (t) { var e = it[k].querySelector(t); return e ? e.textContent : ''; };
          if (rvVote(q('link').replace(/^https?:\/\/[^\/]+/, ''))) { continue; }
          var fn = q('category'), by = (it[k].getElementsByTagName('dc:creator')[0] || {}).textContent || '', ex = txt(q('description'));
          ROWS.push({ h: q('link').replace(/^https?:\/\/[^\/]+/, ''), p: pills(q('title')), by: by, f: fn, cat: cat(fn), ex: ex.length > 150 ? ex.slice(0, 147) + '…' : ex, av: '', d: new Date(q('pubDate')), cnt: 1, unread: false });
        }
        if (!ROWS.length) { card.innerHTML = '<p class="rvp-load">Aucun hibou pour le moment.</p>'; return; }
        render();
        var left = ROWS.length + 1, fini = function () {
          if (--left > 0) { return; }
          if (logged) { ROWS.forEach(function (r2) { seenMap[r2.h] = r2.cnt; r2.unread = !!(prev && prev[r2.h] !== r2.cnt); }); try { localStorage.setItem('rv_hib_seen', JSON.stringify(seenMap)); } catch (e) {} }
          render();
        };
        ROWS.forEach(function (r) { topic(r, fini); }); houses(fini);
      } catch (e) { card.innerHTML = '<p class="rvp-load">Impossible de lire les hiboux.</p>'; }
    };
    y.onerror = function () { card.innerHTML = '<p class="rvp-load">Impossible de lire les hiboux.</p>'; }; y.send();
  }
  /* source principale : /latest = sujets triés par DERNIER message (une réponse dans un vieux sujet le fait remonter) */
  function topicLast(r, done) {
    var x = new XMLHttpRequest(); x.open('GET', (r.hl || r.h).replace(/#.*$/, '')); x.onload = function () {
      try {
        var d = new DOMParser().parseFromString(x.responseText, 'text/html'), P = [].filter.call(d.querySelectorAll('.post'), function (p) { return p.querySelector('.postprofile'); });
        if (P.length) {
          var last = P[P.length - 1], pr = last.querySelector('.postprofile'), im = pr.querySelector('.postprofile-avatar img'), c = last.querySelector('.postbody .content') || last.querySelector('.content');
          if (im) { var s = im.getAttribute('src') || ''; if (/^https?:|^\/\//.test(s)) { r.av = s; } }
          if (c) { var ex = txt(c.innerHTML.replace(/<\/(p|div|h\d|li|td|section)>|<br[^>]*>/gi, ' $&')); r.ex = ex.length > 150 ? ex.slice(0, 147) + '…' : ex; }
          r.cnt = Math.max(r.cnt || 0, P.length);
        }
      } catch (e) {}
      done();
    };
    x.onerror = done; x.send();
  }
  function load() {
    try { var bt = (document.body.innerText.match(/(\d+)\s*hiboux envoy/i) || (document.querySelector('.rv-main') || document.body).textContent.match(/(\d+)\s*hiboux envoy/i)); if (bt) { TOTAL = bt[1]; } } catch (e) {}
    var y = new XMLHttpRequest(); y.open('GET', '/latest'); y.onload = function () {
      try {
        var d = new DOMParser().parseFromString(y.responseText, 'text/html'), L = d.querySelectorAll('li.row'), prev = null, seenMap = {};
        try { prev = JSON.parse(localStorage.getItem('rv_hib_seen') || 'null'); if (prev && !Object.keys(prev).length) { prev = null; } } catch (e) {}
        for (var k = 0; k < L.length && ROWS.length < 6; k++) {
          var a = L[k].querySelector('a.topictitle'); if (!a || rvVote(a.getAttribute('href'))) { continue; }
          var fa = L[k].querySelector('.topic-author a[href^="/f"]'), lp = L[k].querySelector('dd.lastpost'), np = L[k].querySelector('dd.posts'), who = null, LA = lp ? lp.querySelectorAll('a[href^="/u"]') : [];
          for (var j = 0; j < LA.length; j++) { if (LA[j].textContent.trim()) { who = LA[j]; break; } }
          var wm = lp ? (lp.textContent || '').replace(/\s+/g, ' ').match(/(Aujourd'hui|Hier|\w{3} \d{1,2} \w+ \d{4})[^\d]{0,12}\d{1,2}:\d{2}/i) : null, fn = fa ? fa.textContent.trim() : '', dp = L[k].querySelector('.topic-author a[href^="/u"]');
          var lk = lp ? lp.querySelector('a[href*="#"]') : null; ROWS.push({ pu: (who ? (who.getAttribute('href') || '') : (dp ? (dp.getAttribute('href') || '') : '')).replace(/[#?].*$/, ''), h: a.getAttribute('href').replace(/[#?].*$/, ''), hl: lk ? lk.getAttribute('href').replace(/^https?:\/\/[^\/]+/, '') : '', p: pills(a.textContent), by: who ? who.textContent.trim() : (dp ? dp.textContent.trim() : ''), f: fn, cat: cat(fn), ex: '', av: '', d: wm ? parseWhen(wm[0]) : null, cnt: (parseInt(np ? np.textContent : '0', 10) || 0) + 1, unread: false });
        }
        if (!ROWS.length) { loadRss(); return; }
        render();
        var left = ROWS.length + 1, fini = function () {
          if (--left > 0) { return; }
          if (logged) { ROWS.forEach(function (r2) { seenMap[r2.h] = r2.cnt; r2.unread = !!(prev && prev[r2.h] !== r2.cnt); }); try { localStorage.setItem('rv_hib_seen', JSON.stringify(seenMap)); } catch (e) {} }
          render();
        };
        ROWS.forEach(function (r) { topicLast(r, fini); }); houses(fini);
      } catch (e) { ROWS.length = 0; loadRss(); }
    };
    y.onerror = function () { loadRss(); }; y.send();
  }
  /* un visiteur (souvent venu d'un top site) arrive sur « Bienvenue », un membre sur les derniers hiboux */
  go(logged ? 0 : 1);
  load();
}
(function () {
  function init() { var R = document.querySelector('.rvc'); if (!R || R.__rvc || document.documentElement.classList.contains('rv-cat')) { return; } R.__rvc = 1; try { rvPA(R); } catch (e) { if (window.console) { console.error('P.A', e); } } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();

/* REVELIO — carrousel : derniers hiboux */
(function () {
  function go() {
    var T = document.querySelector('.rvc-ht'); if (!T || T.__rvh) { return; } T.__rvh = 1;
    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    var ICO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" style="position:absolute;left:12px;top:12px;color:#a88a4c"><circle cx="12" cy="9" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
    var xhr = new XMLHttpRequest(); xhr.open('GET', '/search?search_id=newposts'); xhr.onload = function () {
      try {
        var doc = new DOMParser().parseFromString(xhr.responseText, 'text/html'), A = doc.querySelectorAll('a.topictitle'), out = [], seen = {};
        for (var i = 0; i < A.length && out.length < 4; i++) {
          var a = A[i], href = a.getAttribute('href'); if (seen[href] || rvVote(href)) { continue; } seen[href] = 1;
          var row = a.closest('li.row, tr, dl.row-item, .topic-row') || a.parentNode.parentNode, lp = row.querySelector('.lastpost, dd.lastpost, .topic-lastpost') || row;
          var who = lp.querySelector('a[href^="/u"], a.username, a.username-coloured'), forum = row.querySelector('a[href^="/f"]:not(.topictitle)');
          var cnt = row.querySelector('.posts, dd.posts, .topic-posts'), when = (lp.textContent || '').replace(/\s+/g, ' ').match(/(Aujourd'hui[^\d]*\d{1,2}:\d{2}|Hier[^\d]*\d{1,2}:\d{2}|\d{1,2} \S+ \d{4}[^\d]*\d{1,2}:\d{2}|\w+ \d{1,2} \w+ \d{4})/i);
          out.push({ t: a.textContent.trim(), h: href, by: who ? who.textContent.trim() : '', w: when ? when[1].replace(/\s+/g, ' ') : '', f: forum ? forum.textContent.trim() : '', n: cnt ? (parseInt(cnt.textContent, 10) || 0) + ' msg' : '' });
        }
        if (!out.length) { return; }
        while (out.length < 4) { out.push(out[out.length % Math.max(1, out.length)]); }
        var h = ''; for (var k = 0; k < 8; k++) { var o = out[k % 4]; h += '<div class="rvc-hi" style="--r:#a88a4c"><div class="rvc-av"><i></i>' + ICO + '</div><div style="min-width:0"><a href="' + esc(o.h) + '">' + esc(o.t) + '</a><small><b>' + esc(o.by) + '</b>' + (o.w ? ' · ' + esc(o.w) : '') + (o.f ? ' · ' + esc(o.f) : '') + '</small></div><span class="n">' + esc(o.n) + '</span></div>'; }
        T.innerHTML = h;
      } catch (e) {}
    };
    xhr.send();
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* ===== REVELIO : générateur de journal (page HTML contenant <div id="rv-jr"></div>) ===== */
(function () {
	var JR_FORUM = 15;               /* id du forum « Le Carnet des relations » où se postent les journaux */
	var KEY = 'rv_jr_draft', FKEY = 'rv_jr_form';
	var AFF = [['Amour', '#d65a6b'], ['Amitié', '#8cc7a0'], ['Neutre', '#a8a193'], ['Rivalité', '#e0975f'], ['Ennemi', '#b79be0']];
	var BLOODS = ['Sang-pur', 'Sang-mêlé', 'Né-moldu', 'Cracmol'];
	var HOUSES = [['Gryffondor', '#d65a6b'], ['Serdaigle', '#6fb0cf'], ['Serpentard', '#5fc4a0'], ['Poufsouffle', '#d9b650']];
	var BASE = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
	(function () { var q = document.querySelector('script[src*="revelio.js"]'); if (q) { BASE = q.getAttribute('src').replace(/revelio\.js.*$/, ''); } })();
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
	function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
	function one(s) { return trim(s).replace(/\s*\n+\s*/g, ' '); }
	function words(s) { var m = String(s).match(/\S+/g); return m ? m.length : 0; }

	/* --- côté éditeur : pré-remplit le message depuis le générateur --- */
	function fillEditor() {
		var raw; try { raw = localStorage.getItem(KEY); } catch (e) { return; }
		if (!raw) { return; }
		var d; try { d = JSON.parse(raw); } catch (e) { return; }
		var ta = document.querySelector('textarea[name=message]'), sj = document.querySelector('input[name=subject]');
		if (!ta || !d || (Date.now() - d.t) > 3600000) { return; }
		ta.value = d.body; if (sj && !sj.value) { sj.value = d.subject; }
		try { ta.dispatchEvent(new Event('input', { bubbles: true })); localStorage.removeItem(KEY); } catch (e) { }
	}
	if (/mode=newtopic/.test(location.search) || /\/post/.test(location.pathname)) {
		if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', fillEditor); } else { fillEditor(); }
	}

	function run() {
		var box = document.getElementById('rv-jr');
		if (!box || box.getAttribute('data-ok')) { return; }
		box.setAttribute('data-ok', '1');

		/* ---------- briques de formulaire ---------- */
		function attr(k, card) { return card ? 'data-k="' + k + '"' : 'id="jg-' + k + '"'; }
		function field(k, lab, ph, req, card) { return '<div><label class="pf-lab">' + lab + (req ? ' <em>*</em>' : '') + '</label><input ' + attr(k, card) + ' class="pf-in" type="text" placeholder="' + esc(ph || '') + '"></div>'; }
		function area(k, lab, ph, req, card, cls) { return '<div><label class="pf-lab">' + lab + (req ? ' <em>*</em>' : '') + '</label><textarea ' + attr(k, card) + ' class="pf-in pf-ta' + (cls ? ' ' + cls : '') + '" placeholder="' + esc(ph || '') + '"></textarea></div>'; }
		function pills(k, list, on, opt) { return '<div class="pf-pills" data-g="' + k + '"' + (opt ? ' data-opt="1"' : '') + '>' + list.map(function (o, i) { var lb = typeof o === 'string' ? o : o[0], c = typeof o === 'string' ? '' : ' style="--c:' + o[1] + '"'; return '<button type="button" class="pf-pill' + (i === on ? ' on' : '') + '"' + c + ' data-i="' + i + '"><i></i>' + lb + '</button>'; }).join('') + '</div>'; }
		function sec(n, t, sub, inner) { return '<div class="pf-sec"><h2 class="pf-h"><i><b>' + n + '</b></i>' + t + '</h2><p class="pf-sub">' + sub + '</p>' + inner + '</div>'; }
		var G = ' pf-gap';

		/* ---------- modèles de cartes répétables ---------- */
		var TPL = {
			pres: function () {
				return '<div class="jg-hd"><b>Lien recherché</b><button type="button" class="jg-x" data-del="1" aria-label="Retirer">Retirer</button></div>' +
					'<div class="pf-row">' + field('n', 'Prénom', 'Dorian', 1, 1) + field('p', 'Nom', 'Gaunt', 1, 1) + '</div>' +
					'<div class="pf-gap"><span class="pf-lab">Nature du lien <em>*</em></span>' + pills('nat', AFF, 3) + '</div>' +
					'<div class="pf-row pf-gap">' + field('rel', 'Relation', 'Ex : Frère aîné', 1, 1) + '<div><span class="pf-lab">Disponibilité</span>' + pills('dispo', ['Disponible', 'Réservé'], 0) + '</div></div>' +
					'<div class="pf-row3 pf-gap">' + field('ag', 'Âge', '22 ans', 0, 1) + field('mai', 'Maison', 'Serpentard (ancien)', 0, 1) + field('sg', 'Statut du sang', 'Sang-pur', 0, 1) + '</div>' +
					'<div class="pf-gap">' + field('fc', 'Faceclaim', 'Laisse vide pour « faceclaim libre »', 0, 1) + '</div>' +
					'<div class="pf-gap">' + area('st', 'Ce qui les lie', 'Leur histoire commune, ce que le futur joueur doit savoir pour incarner ce personnage. Environ 400 mots.', 1, 1, 'tall') + '<p class="pf-wc" data-wc="st">0 mot</p></div>' +
					'<div class="pf-gap">' + area('ot', 'Autres liens de ce personnage', 'Un par ligne : Nom | relation   (ex : Corvus Black | Ancien meilleur ami)   Écris « À définir | … » pour un lien encore libre.', 0, 1) + '</div>' +
					'<div class="pf-row pf-gap">' + field('rt', 'Scène d’ouverture : titre', 'La lettre restée sans réponse', 0, 1) + field('rd', 'Date de la scène', 'À situer, hiver 1996', 0, 1) + '</div>' +
					'<div class="pf-gap">' + area('rx', 'Scène d’ouverture : résumé', 'En une ou deux phrases, comment la scène commence.', 0, 1) + '</div>';
			},
			seeks: function () {
				return '<div class="jg-hd"><b>Autre recherche</b><button type="button" class="jg-x" data-del="1" aria-label="Retirer">Retirer</button></div>' +
					'<div><span class="pf-lab">Nature du lien</span>' + pills('nat', AFF, 1) + '</div>' +
					'<div class="pf-gap">' + field('d', 'Ce que tu cherches', 'Un rival de duel, pour se mesurer.', 1, 1) + '</div>';
			},
			links: function () {
				return '<div class="jg-hd"><b>Lien</b><button type="button" class="jg-x" data-del="1" aria-label="Retirer">Retirer</button></div>' +
					'<div class="pf-row">' + field('n', 'Prénom', 'Leta', 1, 1) + field('p', 'Nom', 'Lestrange', 1, 1) + '</div>' +
					'<div class="pf-gap"><span class="pf-lab">Nature du lien <em>*</em></span>' + pills('nat', AFF, 0) + '</div>' +
					'<div class="pf-row pf-gap">' + field('rel', 'Relation', 'Ex : Fiancée, Mentor, Camarade', 1, 1) + '<div><span class="pf-lab">Statut</span>' + pills('ok', ['Lien établi', 'En attente'], 0) + '</div></div>' +
					'<div class="pf-gap"><span class="pf-lab">Profondeur du lien</span>' + pills('dp', ['0', '1', '2', '3', '4', '5'], 3) + '</div>' +
					'<div class="pf-row pf-gap">' + field('fc', 'Faceclaim', 'Nom de l’acteur ou de l’actrice', 0, 1) + field('im', 'Lien de l’image', 'https://…', 0, 1) + '</div>' +
					'<div class="pf-row3 pf-gap">' + field('sg', 'Statut du sang', 'Sang-pur', 0, 1) + field('si', 'Première rencontre', 'Leurs 10 ans', 0, 1) + field('li', 'Lieu', 'Poudlard', 0, 1) + '</div>' +
					'<div class="pf-gap">' + area('st', 'Leur histoire', 'Comment ils se sont connus, où en est le lien. Si le texte dépasse 110 mots, un bouton « Lire la suite » est ajouté. Si tu préfères une simple citation, écris-la ici (une seule phrase).', 1, 1, 'tall') + '<p class="pf-wc" data-wc="st">0 mot</p></div>' +
					'<div class="pf-gap">' + area('sc', 'Scènes jouées ensemble', 'Une par ligne : Titre | date | résumé | lien du sujet | terminé (facultatif)   (ex : La promesse des dix ans | 14 octobre 1986 | Deux enfants, deux familles… | /t12-la-promesse | terminé)', 0, 1) + '</div>';
			}
		};

		/* ---------- page ---------- */
		var html = '<div class="pf-root"><div class="pf-head" style="background-image:linear-gradient(180deg,rgba(11,10,8,.55),rgba(11,10,8,.92)),url(' + BASE + 'img/lieux/bibliotheque.jpg)"><span class="pf-eye">Le journal</span><h1>Mon <em>journal</em></h1><p class="pf-tag">Ton personnage, ses liens et ceux qu’il cherche, réunis dans un seul carnet.</p></div><div class="pf-main"><form class="pf-box" onsubmit="return false">' +
			sec('I', 'Le détenteur du journal', 'L’identité de ton personnage, telle qu’elle apparaît en tête du journal.',
				'<div class="pf-row3">' + field('n', 'Prénom', 'Elijah', 1) + field('p', 'Nom', 'Gaunt', 1) + field('a', 'Alias', 'Le Corbeau') + '</div>' +
				'<div class="pf-row3 pf-gap">' + field('ag', 'Âge', '17 ans', 1) + field('yf', 'Année ou fonction', '6e année, ou Professeur de Potions') + field('bn', 'Naissance', 'le 14 octobre 1996') + '</div>' +
				'<div class="pf-row3 pf-gap">' + field('or', 'Origine', 'Britannique') + field('sx', 'Orientation', 'Bisexuel') + '<div></div></div>' +
				'<div class="pf-gap"><span class="pf-lab">Statut du sang <em>*</em></span>' + pills('blood', BLOODS, 0) + '</div>' +
				'<div class="pf-gap"><span class="pf-lab">Maison <span style="text-transform:none;letter-spacing:0;font-weight:300">(facultatif)</span></span>' + pills('house', HOUSES, -1, 1) + '</div>' +
				'<div class="pf-row pf-gap">' + field('f', 'Faceclaim', 'Nom de l’acteur ou de l’actrice', 1) + field('u', 'Lien du portrait', 'https://… (format portrait, 3:4)') + '</div>' +
				'<div class="pf-gap pf-cit"><label class="pf-lab">Citation</label><textarea id="jg-ci" class="pf-in pf-ta" placeholder="Une phrase qui ouvre le journal…"></textarea><p class="pf-hint">Facultatif.</p></div>') +
			sec('II', 'Résumé', 'Quelques lignes pour présenter le personnage, puis ce qu’il faut savoir sur le joueur.',
				area('sm', 'Résumé du personnage', 'Arrivé à Poudlard en septembre 1996, Elijah passe ses soirées à la bibliothèque…', 1) +
				'<div class="pf-gap">' + area('nt', 'Note du joueur', 'Un mot pour ceux qui voudraient te proposer un lien.') + '</div>' +
				'<div class="pf-row pf-gap">' + field('rt', 'Rythme de réponse', 'Un à trois jours') + field('sj', 'Style de jeu', 'Narratif, deux paragraphes') + '</div>' +
				'<div class="pf-row pf-gap">' + field('lf', 'Lieux favoris', 'Bibliothèque, Serre 3') + field('ct', 'Contact', 'Hibou ou Beuglante') + '</div>' +
				'<div class="pf-gap"><span class="pf-lab">Ouvert aux liens ?</span>' + pills('open', ['Ouvert', 'Fermé'], 0) + '</div>') +
			sec('III', 'Physique et mental', 'Deux colonnes dans le journal : un court paragraphe et quelques traits pour chacune.',
				'<div class="pf-row">' + '<div>' + area('ph', 'Physique', 'Taille, silhouette, signes distinctifs…') + '<div class="pf-gap">' + field('pt', 'Traits du physique', '1m83, Cheveux noirs, Yeux gris') + '</div></div>' +
				'<div>' + area('me', 'Mental', 'Qualités, défauts, peurs, manies…') + '<div class="pf-gap">' + field('mt', 'Traits du mental', 'Réservé, Curieux, Têtu') + '</div></div></div><p class="pf-hint">Les traits se séparent par des virgules (4 conseillés par colonne).</p>') +
			sec('IV', 'Liens établis', 'Les personnages avec qui le tien est déjà lié, ou en passe de l’être. Une carte par lien.',
				'<div class="jg-list" data-t="links"></div><button type="button" class="pf-btn ghost jg-add" data-add="links">+ Ajouter un lien</button>') +
			sec('V', 'Liens recherchés', 'Un personnage précis dont tu as déjà l’histoire : un frère, un rival, un ancien amour. Le futur joueur la lira avant de te proposer le lien.',
				'<div class="jg-list" data-t="pres"></div><button type="button" class="pf-btn ghost jg-add" data-add="pres">+ Ajouter un lien recherché</button>') +
			sec('VI', 'Autres recherches', 'Ce que tu cherches sans personnage précis : un rival, un ami, un secret partagé.',
				'<div class="jg-list" data-t="seeks"></div><button type="button" class="pf-btn ghost jg-add" data-add="seeks">+ Ajouter une recherche</button>') +
			'<div class="pf-acts"><p>Le générateur écrit ton journal : tu récupères le code prêt à coller, ou tu l’envoies directement dans l’éditeur.<br><span class="jg-draft" id="jg-draft">Brouillon enregistré automatiquement sur cet appareil.</span> <button type="button" class="jg-clr" id="jg-clr">Effacer le brouillon</button></p><div><button type="button" class="pf-btn" id="jg-go">Générer mon journal</button></div></div>' +
			'<div class="pf-out" id="jg-out" style="display:none"></div>' +
			'</form><aside class="pf-side">' +
			'<section class="pf-box pf-card"><h3>Aperçu</h3><div class="pf-pv" id="jg-pv"></div></section>' +
			'<section class="pf-box pf-card"><h3>Avancement</h3><div class="pf-prog"><b id="jg-pb" style="width:0"></b></div><ul class="pf-ck" id="jg-ck"></ul></section>' +
			'<section class="pf-box pf-card"><h3>Avant d’envoyer</h3><p class="pf-rules"><b>Un seul journal</b> par personnage. Les liens établis sont ceux qui existent déjà en RP, les liens recherchés ceux que tu proposes aux autres joueurs. <b>Tu peux modifier ton journal à tout moment</b> : relance le générateur et remplace le texte du message.</p></section>' +
			'</aside></div></div>';
		box.innerHTML = html;

		/* ---------- accès aux valeurs ---------- */
		function $(id) { return document.getElementById('jg-' + id); }
		function v(k) { var e = $(k); return e ? trim(e.value) : ''; }
		function gi(g) { var b = g.querySelectorAll('.pf-pill'), i; for (i = 0; i < b.length; i++) { if (/\bon\b/.test(b[i].className)) { return i; } } return -1; }
		function gv(scope, k, list) { var g = scope.querySelector('[data-g="' + k + '"]'), i = g ? gi(g) : -1; if (i < 0) { return ''; } var o = list[i]; return typeof o === 'string' ? o : o[0]; }
		function cards(t) { return Array.prototype.slice.call(box.querySelectorAll('.jg-list[data-t="' + t + '"] .jg-card')); }
		function cv(card, k) { var e = card.querySelector('[data-k="' + k + '"]'); return e ? trim(e.value) : ''; }
		function addCard(t, d) {
			var list = box.querySelector('.jg-list[data-t="' + t + '"]'), c = document.createElement('div');
			c.className = 'jg-card'; c.innerHTML = TPL[t]();
			list.appendChild(c);
			if (d) {
				Array.prototype.forEach.call(c.querySelectorAll('[data-k]'), function (e) { var k = e.getAttribute('data-k'); if (d.f && d.f[k] != null) { e.value = d.f[k]; } });
				if (d.g) { Array.prototype.forEach.call(c.querySelectorAll('[data-g]'), function (g) { var k = g.getAttribute('data-g'), b = g.querySelectorAll('.pf-pill'); if (d.g[k] != null) { Array.prototype.forEach.call(b, function (x, i) { x.className = 'pf-pill' + (i === d.g[k] ? ' on' : ''); }); } }); }
			}
			return c;
		}
		function ttl(c) { var t = c.getAttribute('data-t') || c.parentNode.getAttribute('data-t'); return t; }

		/* ---------- brouillon ---------- */
		function snap() {
			var d = { f: {}, g: {}, L: { links: [], pres: [], seeks: [] } };
			Array.prototype.forEach.call(box.querySelectorAll('[id^="jg-"]'), function (e) { if ((e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') && e.id !== 'jg-code') { d.f[e.id.slice(3)] = e.value; } });
			Array.prototype.forEach.call(box.querySelectorAll('.pf-pills[data-g]'), function (g) { if (!g.closest('.jg-card')) { d.g[g.getAttribute('data-g')] = gi(g); } });
			['links', 'pres', 'seeks'].forEach(function (t) {
				cards(t).forEach(function (c) { var o = { f: {}, g: {} }; Array.prototype.forEach.call(c.querySelectorAll('[data-k]'), function (e) { o.f[e.getAttribute('data-k')] = e.value; }); Array.prototype.forEach.call(c.querySelectorAll('[data-g]'), function (g) { o.g[g.getAttribute('data-g')] = gi(g); }); d.L[t].push(o); });
			});
			return d;
		}
		var saveT = null;
		function stamp(t) { var e = $('draft'); if (e) { e.textContent = t; } }
		function save() { clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem(FKEY, JSON.stringify(snap())); var d = new Date(); stamp('Brouillon enregistré à ' + (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes() + '.'); } catch (e) { stamp('Brouillon non enregistré (stockage du navigateur indisponible).'); } }, 400); }
		function restore() {
			var raw; try { raw = localStorage.getItem(FKEY); } catch (e) { return; }
			if (!raw) { return; }
			var d; try { d = JSON.parse(raw); } catch (e) { return; }
			Object.keys(d.f || {}).forEach(function (k) { var e = $(k); if (e) { e.value = d.f[k]; } });
			Object.keys(d.g || {}).forEach(function (k) { var g = box.querySelector('.pf-sec [data-g="' + k + '"]'); if (g && !g.closest('.jg-card')) { Array.prototype.forEach.call(g.querySelectorAll('.pf-pill'), function (x, i) { x.className = 'pf-pill' + (i === d.g[k] ? ' on' : ''); }); } });
			['links', 'pres', 'seeks'].forEach(function (t) { ((d.L || {})[t] || []).forEach(function (o) { addCard(t, o); }); });
			stamp('Brouillon restauré depuis ta dernière visite.');
		}

		/* ---------- aperçu + avancement ---------- */
		function nm() { return trim(v('n') + ' ' + v('p')); }
		function update() {
			var ini = ((v('n').charAt(0) || 'P') + (v('p').charAt(0) || 'N')).toUpperCase(), al = v('a'), L = cards('links'), P = cards('pres'), K = cards('seeks');
			var okN = L.filter(function (c) { return gv(c, 'ok', ['Lien établi', 'En attente']) === 'Lien établi'; }).length;
			var hs = gv(box, 'house', HOUSES), bl = gv(box, 'blood', BLOODS);
			$('pv').style.setProperty('--c', '#d9b36a');
			$('pv').innerHTML = '<div class="av"><i></i><b>' + esc(ini) + '</b></div><strong>' + esc(nm() || 'Prénom Nom') + '</strong>' + (al ? '<small>« ' + esc(al) + ' »</small>' : '') +
				'<ul><span>Sang</span><li>' + esc(bl) + '</li>' + (hs ? '<span>Maison</span><li>' + esc(hs) + '</li>' : '') + '<span>Liens</span><li>' + okN + ' établi' + (okN > 1 ? 's' : '') + ', ' + (L.length - okN) + ' en attente</li><span>Recherchés</span><li>' + (P.length + K.length) + '</li></ul>';
			Array.prototype.forEach.call(box.querySelectorAll('[data-wc]'), function (p) { var ta = p.parentNode.querySelector('textarea'), w = words(ta ? ta.value : ''); p.textContent = w + ' mot' + (w > 1 ? 's' : ''); });
			var ck = [[v('n') && v('p') && v('ag'), 'Identité renseignée'], [v('f'), 'Faceclaim ajouté'], [v('sm'), 'Résumé écrit'], [v('ph') && v('me'), 'Physique et mental décrits'], [L.length > 0, 'Au moins un lien ajouté']];
			var n = 0; $('ck').innerHTML = ck.map(function (c) { if (c[0]) { n++; } return '<li' + (c[0] ? ' class="ok"' : '') + '>' + c[1] + '</li>'; }).join('');
			$('pb').style.width = Math.round(n / ck.length * 100) + '%';
		}
		function missing() {
			var m = [];
			if (!v('n') || !v('p')) { m.push('prénom et nom'); }
			if (!v('ag')) { m.push('âge'); }
			if (!v('f')) { m.push('faceclaim'); }
			if (!v('sm')) { m.push('résumé'); }
			cards('links').forEach(function (c, i) { if (!cv(c, 'n') || !cv(c, 'p') || !cv(c, 'st')) { m.push('lien ' + (i + 1) + ' (nom et histoire)'); } });
			cards('pres').forEach(function (c, i) { if (!cv(c, 'n') || !cv(c, 'p') || !cv(c, 'st')) { m.push('lien recherché ' + (i + 1) + ' (nom et histoire)'); } });
			return m;
		}

		/* ---------- génération du code ---------- */
		var COL = '#d9b36a';
		function H(t) { return '[b][color=' + COL + ']' + t + '[/color][/b]\n'; }
		function line(k, val) { return trim(val) ? k + ' : ' + trim(val) + '\n' : ''; }
		function build() {
			var t = '', tags = [v('ag'), v('yf'), gv(box, 'house', HOUSES), gv(box, 'blood', BLOODS)].filter(Boolean);
			t += '[center][size=30][b][color=' + COL + ']' + nm().toUpperCase() + '[/color][/b][/size]\n';
			if (v('a')) { t += '[i]« ' + v('a') + ' »[/i]\n'; }
			if (v('ci')) { t += '[size=15][i]“' + one(v('ci')) + '”[/i][/size]\n'; }
			t += '[size=13][color=#a8a193]' + tags.join(' · ') + '[/color][/size]\n';
			if (v('u')) { t += '\n[img]' + v('u') + '[/img]\n'; }
			if (v('f')) { t += '[i]' + v('f') + '[/i]'; }
			t += '[/center]\n\n';
			t += H('JOURNAL') + line('Prénom', v('n')) + line('Nom', v('p')) + line('Alias', v('a')) + line('Âge', v('ag')) + line('Année ou fonction', v('yf')) + line('Naissance', v('bn')) + line('Origine', v('or')) + line('Orientation', v('sx')) + line('Statut du sang', gv(box, 'blood', BLOODS)) + line('Maison', gv(box, 'house', HOUSES)) + line('Faceclaim', v('f')) + line('Ouvert aux liens', gv(box, 'open', ['Ouvert', 'Fermé']));
			t += '\n' + H('RÉSUMÉ DU JOURNAL') + v('sm') + '\n';
			if (v('nt')) { t += '\n' + H('NOTE DU JOUEUR') + v('nt') + '\n'; }
			var jf = line('Rythme de réponse', v('rt')) + line('Style de jeu', v('sj')) + line('Lieux favoris', v('lf')) + line('Contact', v('ct'));
			if (jf) { t += '\n' + H('DERRIÈRE LE PERSONNAGE') + jf; }
			if (v('ph') || v('pt')) { t += '\n' + H('PHYSIQUE') + (v('ph') ? v('ph') + '\n' : '') + line('Traits', v('pt')); }
			if (v('me') || v('mt')) { t += '\n' + H('MENTAL') + (v('me') ? v('me') + '\n' : '') + line('Traits', v('mt')); }
			var L = cards('links');
			if (L.length) {
				t += '\n[b][color=' + COL + ']LIENS[/color][/b]\n';
				L.forEach(function (c) {
					var name = trim(cv(c, 'n') + ' ' + cv(c, 'p'));
					t += '\n' + H('LIEN : ' + name) + line('Nature', gv(c, 'nat', AFF)) + line('Relation', cv(c, 'rel')) + line('Statut', gv(c, 'ok', ['Lien établi', 'En attente'])) + line('Profondeur', gv(c, 'dp', ['0', '1', '2', '3', '4', '5']) ? gv(c, 'dp', ['0', '1', '2', '3', '4', '5']) + '/5' : '') + line('Faceclaim', cv(c, 'fc')) + line('Image', cv(c, 'im')) + line('Statut du sang', cv(c, 'sg')) + line('Première rencontre', cv(c, 'si')) + line('Lieu', cv(c, 'li'));
					t += H('HISTOIRE') + cv(c, 'st') + '\n';
					cv(c, 'sc').split('\n').forEach(function (s) { s = trim(s); if (s) { t += 'Scène : ' + s + '\n'; } });
				});
			}
			var P = cards('pres');
			if (P.length) {
				t += '\n[b][color=' + COL + ']RECHERCHÉS[/color][/b]\n';
				P.forEach(function (c) {
					var name = trim(cv(c, 'n') + ' ' + cv(c, 'p'));
					t += '\n' + H('RECHERCHÉ : ' + name) + line('Nature', gv(c, 'nat', AFF)) + line('Relation', cv(c, 'rel')) + line('Disponibilité', gv(c, 'dispo', ['Disponible', 'Réservé'])) + line('Âge', cv(c, 'ag')) + line('Maison', cv(c, 'mai')) + line('Statut du sang', cv(c, 'sg')) + line('Faceclaim', cv(c, 'fc') || 'libre');
					t += H('HISTOIRE') + cv(c, 'st') + '\n';
					cv(c, 'ot').split('\n').forEach(function (s) { s = trim(s); if (s) { t += 'Autre lien : ' + s + '\n'; } });
					if (cv(c, 'rt')) { t += 'Scène : ' + cv(c, 'rt') + ' | ' + cv(c, 'rd') + ' | ' + one(cv(c, 'rx')) + '\n'; }
				});
			}
			var K = cards('seeks').filter(function (c) { return cv(c, 'd'); });
			if (K.length) {
				t += '\n' + H('AUTRES RECHERCHES');
				K.forEach(function (c) { t += 'Recherche : ' + gv(c, 'nat', AFF) + ' | ' + one(cv(c, 'd')) + '\n'; });
			}
			return t.replace(/\n+$/, '') + '\n';
		}

		/* ---------- évènements ---------- */
		box.addEventListener('click', function (e) {
			var b = e.target.closest ? e.target.closest('button') : null; if (!b) { return; }
			if (b.getAttribute('data-add')) { var c = addCard(b.getAttribute('data-add')); update(); save(); try { c.querySelector('input').focus(); } catch (x) { } return; }
			if (b.getAttribute('data-del')) { var cd = b.closest('.jg-card'); if (cd) { cd.parentNode.removeChild(cd); update(); save(); } return; }
			if (/\bpf-pill\b/.test(b.className) && b.parentNode.getAttribute('data-g')) {
				var was = /\bon\b/.test(b.className), opt = b.parentNode.getAttribute('data-opt');
				Array.prototype.forEach.call(b.parentNode.children, function (x) { x.className = 'pf-pill'; });
				if (!(was && opt)) { b.className = 'pf-pill on'; }
				update(); save(); return;
			}
			if (b.id === 'jg-clr') { if (b.getAttribute('data-sure')) { try { localStorage.removeItem(FKEY); } catch (x) { } location.reload(); } else { b.setAttribute('data-sure', '1'); b.textContent = 'Confirmer : tout effacer'; setTimeout(function () { b.removeAttribute('data-sure'); b.textContent = 'Effacer le brouillon'; }, 4000); } return; }
			if (b.id === 'jg-go') { gen(); }
		});
		box.addEventListener('input', function () { update(); save(); });
		function gen() {
			var out = $('out'), m = missing(), code = build(), subject = 'Journal de ' + (nm() || 'mon personnage');
			out.style.display = 'block';
			out.innerHTML = m.length ? '<div class="pf-err"><b>Il manque encore :</b> ' + m.join(', ') + '.<br>Tu peux quand même copier le code ci-dessous.</div>' : '';
			if (code.length > 60000) { out.innerHTML += '<div class="pf-err"><b>Le code est très long (' + code.length + ' caractères).</b> Le forum risque de le refuser : retire un lien ou raccourcis une histoire.</div>'; }
			out.innerHTML += '<span class="pf-lab" style="margin-top:' + (out.innerHTML ? 16 : 0) + 'px">Ton code, prêt à coller</span><textarea id="jg-code" readonly></textarea>' +
				'<div class="pf-bar2"><button type="button" class="pf-btn" id="jg-copy">Copier le code</button>' + (JR_FORUM ? '<a class="pf-btn ghost" id="jg-open" href="/post?mode=newtopic&f=' + JR_FORUM + '">Ouvrir l’éditeur avec mon journal</a>' : '') + '<span class="pf-ok" id="jg-msg"></span></div>' +
				'<p class="pf-hint">Titre conseillé : <b>' + esc(subject) + '</b></p>';
			$('code').value = code;
			$('copy').onclick = function () {
				var ta = $('code'); ta.select();
				var done = function () { $('msg').textContent = 'Code copié.'; };
				if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(code).then(done, function () { try { document.execCommand('copy'); done(); } catch (e) { } }); } else { try { document.execCommand('copy'); done(); } catch (e) { } }
			};
			if ($('open')) { $('open').onclick = function () { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), body: code, subject: subject })); } catch (e) { } }; }
			out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}
		restore(); update();
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ===== REVELIO : journal posté (met en page le code généré par le générateur de journal) ===== */
(function () {
	var AFF = { 'amour': ['Amour', '#d65a6b'], 'amitié': ['Amitié', '#8cc7a0'], 'neutre': ['Neutre', '#a8a193'], 'rivalité': ['Rivalité', '#e0975f'], 'ennemi': ['Ennemi', '#b79be0'] };
	var AFFL = ['amour', 'amitié', 'neutre', 'rivalité', 'ennemi'];
	var HCOL = { 'gryffondor': '#d65a6b', 'serdaigle': '#6fb0cf', 'serpentard': '#5fc4a0', 'poufsouffle': '#d9b650' };
	var HEADS = ['JOURNAL', 'RÉSUMÉ DU JOURNAL', 'NOTE DU JOUEUR', 'DERRIÈRE LE PERSONNAGE', 'PHYSIQUE', 'MENTAL', 'LIENS', 'RECHERCHÉS', 'AUTRES RECHERCHES', 'HISTOIRE'];
	function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
	function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
	function words(s) { var m = String(s).match(/\S+/g); return m ? m.length : 0; }
	function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
	function ini(nm) { return nm.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
	function aff(n) { return AFF[trim(n).toLowerCase()] || AFF['neutre']; }
	function safeUrl(u) { u = trim(u); return /^(https?:\/\/|\/)/i.test(u) ? u : ''; }
	function kv(lines) { var o = {}; lines.forEach(function (l) { var m = /^([^:]+?)\s*:\s*(.*)$/.exec(l); if (m && !(m[1] in o)) { o[m[1]] = trim(m[2]); } }); return o; }
	var STAT = ['Tout a commencé…', 'Autre scène'];

	/* ---------- lecture du message ---------- */
	function parse(c) {
		var clone = c.cloneNode(true), portrait = '', first = true;
		Array.prototype.forEach.call(clone.querySelectorAll('img'), function (im) {
			var s = im.getAttribute('src') || '';
			if (!/smil|emoticon|icon_/i.test(s) && first) { portrait = s; first = false; }
			im.parentNode.removeChild(im);
		});
		Array.prototype.forEach.call(clone.querySelectorAll('script,style'), function (n) { n.parentNode.removeChild(n); });
		var lines = plain(clone.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n')).replace(/ /g, ' ').split('\n').map(trim);
		var blocks = [], cur = null, sub = null, i, l;
		for (i = 0; i < lines.length; i++) {
			l = lines[i];
			if (!l) { if (cur && sub) { sub.push(''); } continue; }
			var isH = (l === l.toUpperCase() && HEADS.indexOf(l) > -1) || /^LIEN : /.test(l) || /^RECHERCHÉ : /.test(l);
			if (isH && l !== 'LIENS' && l !== 'RECHERCHÉS' && l !== 'HISTOIRE') {
				cur = { h: l, kv: [], hist: [], hasHist: false }; blocks.push(cur); sub = cur.kv; continue;
			}
			if (l === 'HISTOIRE' && cur && /^(LIEN|RECHERCHÉ) : /.test(cur.h)) { cur.hasHist = true; sub = cur.hist; continue; }
			if (l === 'LIENS' || l === 'RECHERCHÉS') { cur = null; sub = null; continue; }
			if (cur) { sub.push(l); }
		}
		function block(h) { for (var j = 0; j < blocks.length; j++) { if (blocks[j].h === h) { return blocks[j]; } } return null; }
		function text(h) { var b = block(h); return b ? b.kv.filter(function (x, idx, a) { return !(x === '' && (idx === 0 || idx === a.length - 1)); }).join('\n') : ''; }
		var J = block('JOURNAL'), jk = J ? kv(J.kv) : {};
		var first_ = jk['Prénom'] || '', last_ = jk['Nom'] || '';
		var own = {
			first: first_, last: last_, name: trim(first_ + ' ' + last_), alias: jk['Alias'] || '', age: jk['Âge'] || '', yf: jk['Année ou fonction'] || '', born: jk['Naissance'] || '', origin: jk['Origine'] || '', sx: jk['Orientation'] || '',
			blood: jk['Statut du sang'] || '', house: jk['Maison'] || '', fc: jk['Faceclaim'] || '', open: !/^ferm/i.test(jk['Ouvert aux liens'] || 'Ouvert'), portrait: portrait,
			sum: text('RÉSUMÉ DU JOURNAL'), note: text('NOTE DU JOUEUR')
		};
		var pb = block('DERRIÈRE LE PERSONNAGE'); own.facts = pb ? kv(pb.kv) : {};
		function pm(h) { var b = block(h); if (!b) { return null; } var tr = '', body = []; b.kv.forEach(function (x) { var m = /^Traits\s*:\s*(.*)$/.exec(x); if (m) { tr = m[1]; } else if (x) { body.push(x); } }); return { p: body, tags: tr.split(',').map(trim).filter(Boolean) }; }
		own.phy = pm('PHYSIQUE'); own.men = pm('MENTAL');
		var links = [], pres = [], seeks = [];
		blocks.forEach(function (b) {
			var m;
			if ((m = /^LIEN : (.*)$/.exec(b.h))) {
				var k = kv(b.kv), nm = trim(m[1]), sc = [], story = [];
				b.hist.forEach(function (x) { var s = /^Scène\s*:\s*(.*)$/.exec(x); if (s) { var p = s[1].split('|').map(trim); sc.push({ t: p[0] || '', d: p[1] || '', x: p[2] || '', u: safeUrl(p[3]), fin: /^term/i.test(p[4] || '') }); } else if (x) { story.push(x); } });
				var dp = parseInt(k['Profondeur'], 10);
				links.push({ name: nm, first: nm.split(' ')[0], last: nm.split(' ').slice(1).join(' '), nat: k['Nature'] || 'Neutre', rel: k['Relation'] || '', ok: !/attente/i.test(k['Statut'] || ''), depth: isNaN(dp) ? null : Math.max(0, Math.min(5, dp)), fc: k['Faceclaim'] || '', img: safeUrl(k['Image']), blood: k['Statut du sang'] || '', since: k['Première rencontre'] || '', lieu: k['Lieu'] || '', story: story, scenes: sc });
			} else if ((m = /^RECHERCHÉ : (.*)$/.exec(b.h))) {
				var k2 = kv(b.kv), nm2 = trim(m[1]), oth = [], st2 = [], sc2 = null;
				b.hist.forEach(function (x) { var o = /^Autre lien\s*:\s*(.*)$/.exec(x), s = /^Scène\s*:\s*(.*)$/.exec(x); if (o) { var p = o[1].split('|').map(trim); oth.push({ name: p[0] || '', rel: p[1] || '' }); } else if (s) { var q = s[1].split('|').map(trim); sc2 = { t: q[0] || '', d: q[1] || '', x: q[2] || '' }; } else if (x) { st2.push(x); } });
				pres.push({ name: nm2, first: nm2.split(' ')[0], last: nm2.split(' ').slice(1).join(' '), nat: k2['Nature'] || 'Neutre', rel: k2['Relation'] || '', dispo: k2['Disponibilité'] || 'Disponible', age: k2['Âge'] || '', house: k2['Maison'] || '', blood: k2['Statut du sang'] || '', fc: k2['Faceclaim'] || 'libre', story: st2, others: oth, scene: sc2 });
			} else if (b.h === 'AUTRES RECHERCHES') {
				b.kv.forEach(function (x) { var s = /^Recherche\s*:\s*(.*)$/.exec(x); if (s) { var p = s[1].split('|'); seeks.push({ nat: trim(p[0]), desc: trim(p.slice(1).join('|')) }); } });
			}
		});
		return { own: own, links: links, pres: pres, seeks: seeks };
	}

	/* ---------- gabarits ---------- */
	var SVG_PERSON = '<svg viewBox="0 0 66 86" aria-hidden="true"><circle cx="33" cy="26" r="16"/><path d="M0 86c2-24 14-38 33-38s31 14 33 38z"/></svg>';
	function paras(arr) { return arr.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
	function facts(list) { var f = list.filter(function (x) { return x[1]; }); return f.map(function (x) { return '<div><i class="fk">' + esc(x[0]) + '</i><span>' + esc(x[1]) + '</span></div>'; }).join(''); }
	function story(title, arr, cls) { var w = words(arr.join(' ')), fold = w > 110; return '<div class="jr-story ' + (cls || '') + (fold ? ' clamp' : '') + '" data-fold="' + (fold ? 1 : 0) + '"><h5 class="sh"><span>' + title + '</span></h5><div class="sbody">' + paras(arr) + '</div><button type="button" class="jr-fold' + (fold ? '' : ' jr-off') + '" data-more="1">Lire la suite ↓</button></div>'; }
	function ownView(D, ctx) {
		var o = D.own, hc = HCOL[(o.house || '').toLowerCase()] || '#d9b36a', okN = D.links.filter(function (l) { return l.ok; }).length, kinds = {}; D.links.forEach(function (l) { kinds[aff(l.nat)[0]] = 1; });
		var chips = [o.age, o.yf, o.sx, o.origin, o.blood].filter(Boolean).map(function (t) { return '<b>' + esc(t) + '</b>'; }).join('');
		var kpi = [[okN, 'Liens établis'], [D.links.length - okN, 'En attente'], [D.pres.length + D.seeks.length, 'Recherchés'], [Object.keys(kinds).length, 'Natures de lien']].map(function (q) { return '<div><strong>' + q[0] + '</strong><span>' + q[1] + '</span></div>'; }).join('');
		var f = facts([['Rythme de réponse', o.facts['Rythme de réponse']], ['Style de jeu', o.facts['Style de jeu']], ['Lieux favoris', o.facts['Lieux favoris']], ['Contact', o.facts['Contact']]]);
		var pmHtml = [['Physique', o.phy], ['Mental', o.men]].filter(function (x) { return x[1]; }).map(function (x) { return '<article><h3><span>' + x[0] + '</span></h3><p>' + esc(x[1].p.join(' ')) + '</p><div class="tg">' + x[1].tags.map(function (t) { return '<b>' + esc(t) + '</b>'; }).join('') + '</div></article>'; }).join('');
		return '<div class="jr-body">' +
			'<header class="lp-hero jr-blk" style="animation-delay:.1s"><div class="lp-ban"></div><div class="lp-hi" style="--c:' + hc + '">' +
			'<div class="jr-dm jr-hdm"><i>' + SVG_PERSON + (o.portrait ? '<img src="' + esc(o.portrait) + '" alt="' + esc(o.name) + '">' : '') + '</i></div>' +
			'<div class="lp-who"><small>Journal' + (o.house ? ' · ' + esc(o.house) : '') + '</small><h1>' + esc(o.name) + '</h1><div class="jr-alias">' + (o.alias ? '<span class="al"><u></u><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8"/></svg><em>' + esc(o.alias) + '</em><u></u></span>' : '') + '<div class="jr-meta">' + (o.born ? '<p>' + esc(o.born) + '</p>' : '') + '<div class="jr-chips">' + chips + '</div></div></div></div>' +
			'<div class="lp-cta"><div class="lp-stat" style="--s:' + (o.open ? '#8cc7a0' : '#e08a8a') + '"><div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (o.open ? 'M5 12l5 5L20 7' : 'M6 6l12 12M18 6L6 18') + '"/></svg></div><div><small>Ouvert aux liens</small><strong>' + (o.open ? 'Ouvert' : 'Fermé') + '</strong></div></div><a class="lp-btn" href="' + esc(ctx.reply) + '">Proposer un lien à ' + esc(o.first) + '</a></div></div>' +
			'<div class="lp-kpi">' + kpi + '</div></header>' +
			'<section class="lp-sec jr-grow jr-blk" style="animation-delay:.5s"><h2 class="lp-h">Résumé</h2><p class="jr-sum">' + esc(o.sum.replace(/\n+/g, ' ')) + '</p>' +
			((o.note || f) ? '<div class="jr-play">' + (o.note ? '<p class="lp-note">' + esc(o.note.replace(/\n+/g, ' ')) + '<cite>Note du joueur</cite></p>' : '<span></span>') + (f ? '<div class="lp-facts">' + f + '</div>' : '') + '</div>' : '') + '</section>' +
			(pmHtml ? '<section class="lp-sec jr-blk jr-pm" style="animation-delay:.6s"><h2 class="lp-h">Physique &amp; mental</h2><div class="jr-pmg">' + pmHtml + '</div></section>' : '') + '</div>';
	}
	function seekView(D, ctx) {
		var o = D.own, h = '<div class="jr-body">';
		if (D.pres.length) {
			h += '<section class="lp-sec jr-blk" style="margin-top:0;animation-delay:.05s"><h2 class="lp-h">Pré-lien · un personnage à pourvoir</h2>';
			D.pres.forEach(function (p) {
				var a = aff(p.nat), c = a[1], fcFree = !p.fc || /^libre$/i.test(p.fc);
				var others = p.others.map(function (x) { var free = /^à définir/i.test(x.name); return '<a class="o' + (free ? ' free' : '') + '" href="' + esc(ctx.reply) + '" style="--c:' + (free ? '#b79be0' : '#8cc7a0') + '"><i><b>' + esc(free ? '?' : ini(x.name)) + '</b></i><div><strong>' + esc(x.name) + '</strong><em>' + esc(x.rel) + '</em></div><u>' + (free ? 'À pourvoir' : 'Joué') + '</u></a>'; }).join('');
				h += '<article class="lp-cd wait pre" style="--c:' + c + '"><div class="jr-cg"><aside class="jr-as"><div class="jr-dm"><i><b>' + esc(ini(p.name)) + '</b></i></div><div class="cd-fcn">' + (fcFree ? 'Faceclaim libre' : 'Faceclaim · ' + esc(p.fc)) + '</div>' +
					'<div class="jr-gj"><div class="pd-gh"><span>Profondeur du lien</span><b>0 / 5</b></div><div class="pd-gd"><i></i><i></i><i></i><i></i><i></i></div><p class="gn">Tout reste à écrire.</p></div>' +
					'<div class="lp-facts jr-f3">' + facts([['Âge', p.age], ['Maison', p.house], ['Sang', p.blood]]) + '</div></aside>' +
					'<div class="jr-mn"><div class="jr-hd"><span class="aff dash"><i></i><span>Pré-lien · ' + esc(a[0]) + '</span></span><span class="no">À pourvoir</span></div>' +
					'<h4 class="jr-nm"><small>' + esc(p.first) + '</small><span>' + esc(p.last) + '</span></h4><div class="jr-ln"><i></i><em>' + esc(p.rel) + '</em><u></u></div>' +
					story('Ce qui les lie', p.story) +
					'<div class="jr-dg mini"><div class="nd"><div class="sm own"><i><b>' + esc(ini(o.name)) + '</b>' + (o.portrait ? '<img src="' + esc(o.portrait) + '" alt="">' : '') + '</i></div><small>' + esc(o.name) + '</small></div><div class="ln"><span class="lb">' + esc(p.rel) + '</span></div><div class="nd"><div class="sm ghost"><i><b>' + esc(ini(p.name)) + '</b></i></div><small>' + esc(p.name) + '</small></div></div>' +
					(others ? '<div class="jr-around"><h5 class="sh"><span>Autres liens de ' + esc(p.first) + '</span></h5><div class="ar">' + others + '</div></div>' : '') +
					(p.scene && p.scene.t ? '<div class="jr-tl"><div class="rh"><span>Pensine · scène d’ouverture proposée</span></div><a class="jr-ev" href="' + esc(ctx.reply) + '"><i class="nd"></i><div class="bd"><small>À jouer ensemble</small><b>' + esc(p.scene.t) + '</b><em>' + esc(p.scene.d) + '</em><p>' + esc(p.scene.x) + '</p></div><u>Ouvert</u></a></div>' : '') +
					'</div></div><div class="cd-ft"><a class="lp-b2 g" href="' + esc(ctx.reply) + '">Proposer ' + esc(p.name) + '</a><a class="lp-b2" href="' + esc(ctx.reply) + '">Poser une question</a><span class="cd-st' + (/réserv/i.test(p.dispo) ? ' wt' : '') + '"><i></i>' + esc(p.dispo) + '</span></div></article>';
			});
			h += '</section>';
		}
		if (D.seeks.length) {
			h += '<section class="lp-sec jr-grow jr-blk" style="animation-delay:.4s"><h2 class="lp-h">Ce qu’on recherche aussi</h2><p class="jr-lead">Ces pages sont encore blanches. Si l’un de ces liens vous ressemble, écrivez-vous dessus.</p><div class="jr-seek1">' +
				D.seeks.map(function (k, i) { var a = aff(k.nat); return '<div class="lp-sk jr-blk" style="--c:' + a[1] + ';animation-delay:' + (0.3 + i * 0.18).toFixed(2) + 's"><i><b>?</b></i><div><em>' + esc(a[0]) + '</em><p>' + esc(k.desc) + '</p><a class="go" href="' + esc(ctx.reply) + '">Me proposer ce lien →</a></div></div>'; }).join('') + '</div></section>';
		}
		var cnt = {}; D.links.forEach(function (l) { var n = aff(l.nat)[0]; cnt[n] = (cnt[n] || 0) + 1; });
		h += '<section class="lp-sec jr-blk" style="animation-delay:.9s"><h2 class="lp-h">Natures de lien</h2><div class="jr-leg">' + AFFL.map(function (k) { var a = AFF[k]; return '<span style="--c:' + a[1] + '"><i></i>' + a[0] + ' <b>' + (cnt[a[0]] || 0) + '</b></span>'; }).join('') + '</div></section></div>';
		return h;
	}
	function linkView(D, i, ctx) {
		var l = D.links[i], a = aff(l.nat), c = a[1], sc = l.scenes, depth = l.depth != null ? l.depth : (l.ok ? Math.min(5, 1 + sc.length) : 0);
		var one = l.story.length === 1 && words(l.story[0]) <= 45, quote = one ? l.story[0] : '';
		var q = quote.split(' ').map(function (w, k, arr) { return '<span class="jr-w" style="animation-delay:' + (0.5 + k * 0.07).toFixed(2) + 's">' + esc(w + (k < arr.length - 1 ? ' ' : '')) + '</span>'; }).join('');
		var rows = sc.length ? sc.map(function (r, k) { return '<a class="jr-ev" href="' + esc(r.u || ctx.reply) + '"><i class="nd"></i><div class="bd"><small>' + STAT[k === 0 ? 0 : 1] + '</small><b>' + esc(r.t) + '</b><em>' + esc(r.d) + '</em><p>' + esc(r.x) + '</p></div><u class="' + (r.fin ? 'fin' : '') + '">' + (r.fin ? 'Terminé' : 'En cours') + '</u></a>'; }).join('') :
			'<a class="jr-ev none" href="' + esc(ctx.reply) + '"><i class="nd"></i><div class="bd"><small>Pensine vide</small><b>Aucune scène pour l’instant</b><em></em><p>Ce lien attend sa première page.</p></div><u></u></a>';
		var last = sc.length ? sc[0].d : '—';
		var gauge = [0, 1, 2, 3, 4].map(function (g) { return '<i class="' + (g < depth ? 'on' : '') + '"></i>'; }).join('');
		return '<div class="jr-body ent"><article class="lp-cd' + (l.ok ? '' : ' wait') + '" style="--c:' + c + '"><div class="cd-wm" aria-hidden="true"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 10L110 102H10Z"/><circle cx="60" cy="72" r="30"/><path d="M60 10V102"/></svg></div>' +
			'<div class="jr-cg"><aside class="jr-as"><div class="jr-dm"><i>' + SVG_PERSON + (l.img ? '<img src="' + esc(l.img) + '" alt="">' : '') + '</i></div><div class="cd-fcn">' + (l.fc ? 'Faceclaim · ' + esc(l.fc) : 'Faceclaim') + '</div>' +
			'<div class="jr-gj"><div class="pd-gh"><span>Profondeur du lien</span><b>' + depth + ' / 5</b></div><div class="pd-gd">' + gauge + '</div></div>' +
			'<div class="lp-facts jr-f3">' + facts([['Première rencontre', l.since], ['Lieu', l.lieu], ['Dernière scène', last], ['Sang', l.blood]]) + '</div></aside>' +
			'<div class="jr-mn"><div class="jr-hd"><span class="aff"><i></i><span>' + esc(a[0]) + '</span></span><span class="no">n° ' + (i < 9 ? '0' : '') + (i + 1) + '</span></div>' +
			'<h4 class="jr-nm"><small>' + esc(l.first) + '</small><span>' + esc(l.last) + '</span></h4><div class="jr-ln"><i></i><em>' + esc(l.rel) + '</em><u></u></div>' +
			(one ? '<p class="cd-q">' + q + '</p>' : story('Leur histoire', l.story)) +
			'<div class="jr-tl"><div class="rh"><span>Pensine · scènes ensemble</span></div>' + rows + '</div></div></div>' +
			'<div class="cd-ft"><a class="lp-b2 g" href="' + esc(sc.length && sc[0].u ? sc[0].u : ctx.reply) + '">' + (sc.length ? 'Lire la première scène' : 'Proposer un RP') + '</a><span class="cd-st' + (l.ok ? '' : ' wt') + '"><i></i>' + (l.ok ? 'Lien établi' : 'En attente') + '</span></div></article></div>';
	}

	/* ---------- composant ---------- */
	function mount(D, ctx) {
		var pages = [{ name: 'Journal', c: '#6fb0cf', nav: 'Détenteur', v: function () { return ownView(D, ctx); } }];
		if (D.pres.length || D.seeks.length) { pages.push({ name: 'Recherchés', c: '#d9b36a', nav: 'Recherchés', v: function () { return seekView(D, ctx); } }); }
		D.links.forEach(function (l, i) { pages.push({ name: l.first, c: aff(l.nat)[1], nav: 'Lien ' + (i < 9 ? '0' : '') + (i + 1) + ' / ' + (D.links.length < 10 ? '0' : '') + D.links.length, v: function () { return linkView(D, i, ctx); } }); });
		var S = { phase: -1, sel: 0, k: 0, dir: 0 }, timers = [], root = document.createElement('div'), seenKey = 'rv_jr_seen_' + (ctx.id || '');
		root.className = 'rv-journal'; root.innerHTML = '<div class="jr-wrap"><div class="jr-stage"></div></div>';
		var stage = root.querySelector('.jr-stage');
		function chars(txt, t0, step) { return txt.split('').map(function (ch, i) { return { ch: ch, d: (t0 + i * step).toFixed(2) + 's' }; }); }
		function dis(arr) { return arr.map(function (c, i) { return { ch: c.ch, d: S.phase === 1 ? (((i * 37) % 11) * 0.07).toFixed(2) + 's' : c.d }; }); }
		function spans(arr) { return arr.map(function (c) { return '<span class="jr-ch" style="animation-delay:' + c.d + '">' + esc(c.ch) + '</span>'; }).join(''); }
		function render() {
			var p = S.phase, pg = pages[S.sel], turn = function (d) { return S.dir === d ? (S.k % 2 ? 'kb' : 'ka') : ''; };
			var lC, lA, lB;
			if (ctx.isOwner) { lC = dis(chars('Depuis plusieurs mois, ma nouvelle cible, c’est toi.', 0.5, 0.045)); lA = dis(chars('Bonjour', 3.1, 0.1)); lB = dis(chars(ctx.viewer, 4.1, 0.11)); }
			else { lC = dis(chars('La curiosité est un vilain défaut,', 0.5, 0.05)); lA = []; lB = dis(chars(ctx.viewer, 2.9, 0.11)); }
			stage.innerHTML = '<button type="button" class="jr-replay" data-act="replay"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>Rejouer l’ouverture</button>' +
				'<div class="jr-pg"><div class="jr-hello ' + (p < 0 ? '' : p === 0 ? 'w' : p === 1 ? 'f' : 'h') + '" aria-live="polite"><i class="jr-rip"></i><i class="jr-rip b"></i><div class="jr-lC">' + spans(lC) + '</div><div class="jr-lA">' + spans(lA) + '</div><div class="jr-lB">' + spans(lB) + '</div></div>' +
				'<div class="jr-fade ' + (p >= 2 ? 'on' : '') + '"><div class="jr-view ' + (S.k % 2 ? 'kb' : 'ka') + '">' + pg.v() + '</div>' +
				'<div class="jr-nav"><button type="button" class="jr-arw" data-act="prev" aria-label="Page précédente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span>' + esc(pg.nav) + '</span><button type="button" class="jr-arw" data-act="next" aria-label="Page suivante"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>' +
				'<div class="jr-turn jr-tN ' + (S.k > 0 ? turn(1) : '') + '"></div><div class="jr-turn jr-tP ' + (S.k > 0 ? turn(-1) : '') + '"></div>' +
				'<button type="button" class="jr-skip ' + (p === 0 || p === 1 ? '' : 'h') + '" data-act="skip">Passer</button></div>' +
				'<div class="jr-tabs">' + pages.map(function (t, i) { return '<button type="button" class="lp-tab jr-tab ' + (i === S.sel ? 'on' : '') + '" style="--c:' + t.c + '" data-tab="' + i + '"><i></i>' + esc(t.name) + '</button>'; }).join('') + '</div>';
		}
		function clear() { timers.forEach(clearTimeout); timers = []; }
		function setPhase(n) { S.phase = n; render(); }
		function play() {
			clear(); var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
			
			if (reduce) { setPhase(2); return; }
			setPhase(-1);
			timers.push(setTimeout(function () { setPhase(0); }, 80));
			timers.push(setTimeout(function () { setPhase(1); }, 6600));
			timers.push(setTimeout(function () { setPhase(2); try { sessionStorage.setItem(seenKey, '1'); } catch (e) { } }, 8000));
		}
		function go(i, dir) { var m = pages.length, j = ((i % m) + m) % m; S.dir = dir !== undefined ? dir : (j >= S.sel ? 1 : -1); S.sel = j; S.k++; render(); }
		root.addEventListener('click', function (e) {
			var b = e.target.closest ? e.target.closest('button') : null; if (!b) { return; }
			var act = b.getAttribute('data-act');
			if (b.getAttribute('data-tab') != null) { var t = parseInt(b.getAttribute('data-tab'), 10); go(t, t >= S.sel ? 1 : -1); return; }
			if (b.getAttribute('data-more')) { var st = b.closest('.jr-story'), cl = st.className.indexOf('clamp') > -1; st.className = cl ? st.className.replace(/\s*\bclamp\b/, '') : st.className + ' clamp'; b.textContent = cl ? 'Réduire ↑' : 'Lire la suite ↓'; return; }
			if (act === 'prev') { go(S.sel - 1, -1); } else if (act === 'next') { go(S.sel + 1, 1); } else if (act === 'skip') { clear(); setPhase(2); try { sessionStorage.setItem(seenKey, '1'); } catch (x) { } } else if (act === 'replay') { S.sel = 0; S.k = 0; S.dir = 0; play(); }
		});
		render(); play();
		return root;
	}

	function run() {
		var main = document.getElementById('main-content');
		if (!main || main.querySelector('.rv-journal')) { return; }
		var cs = main.querySelectorAll('.postbody .content, .post .content'), c = null, i;
		for (i = 0; i < cs.length; i++) { var tx = cs[i].textContent; if (tx.indexOf('RÉSUMÉ DU JOURNAL') > -1 && tx.indexOf('Prénom :') > -1) { c = cs[i]; break; } }
		if (!c) { return; }
		var post = c.closest('.post') || c.parentNode, D = parse(c);
		if (!D.own.name) { return; }
		var quote = post.querySelector('a[href*="mode=quote"]'), edit = post.querySelector('a[href*="mode=editpost"]'), reply = document.querySelector('a[href*="mode=reply"]');
		var ud = window._userdata || {}, viewer = (ud.user_id > 0 && ud.username) ? ud.username : 'voyageur';
		var au = post.querySelector('.postprofile .author a, .postprofile dt a, a.username, .postprofile a[href^="/u"]'), auId = au ? (/\/u(\d+)/.exec(au.getAttribute('href') || '') || [])[1] : '', auName = au ? trim(au.textContent).toLowerCase() : '';
		var isOwner = !au || (ud.user_id > 0 && ((auId && String(ud.user_id) === auId) || (!auId && auName && auName === trim(ud.username).toLowerCase())));
		var ctx = { reply: reply ? reply.getAttribute('href') : '#', viewer: viewer, isOwner: isOwner, id: (location.pathname.match(/\/t(\d+)/) || [])[1] || '' };
		var el = mount(D, ctx), wrap = document.createElement('div'); wrap.className = 'rv-jpost';
		wrap.appendChild(el);
		if (quote || edit) { var act = document.createElement('div'); act.className = 'rv-jact'; act.innerHTML = (quote ? '<a class="ja-btn" href="' + esc(quote.getAttribute('href')) + '">Citer</a>' : '') + (edit ? '<a class="ja-btn" href="' + esc(edit.getAttribute('href')) + '">Modifier</a>' : ''); wrap.appendChild(act); }
		post.parentNode.insertBefore(wrap, post); post.style.display = 'none'; document.body.className += ' rv-jp';
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 50); }); } else { setTimeout(run, 50); }
})();

/* ===== REVELIO : cérémonie du Choixpeau (page contenant <div id="rv-hat"></div> + messages « RÉPARTITION DU CHOIXPEAU ») ===== */
(function () {
	if (window.__rvHat) { return; } window.__rvHat = 1;
	var BASE = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
	(function () { var q = document.querySelector('script[src*="revelio.js"]'); if (q) { BASE = q.getAttribute('src').replace(/revelio\.js.*$/, ''); } })();
	var H = {
		gryffondor: { n: 'Gryffondor', c: '#d65a6b', tag: 'Courage, audace et loyauté.', tr: ['du courage', 'de l’audace', 'un cœur qui ne recule pas'], cry: 'GRYFFONDOR !' },
		serdaigle: { n: 'Serdaigle', c: '#6fb0cf', tag: 'Savoir, esprit et curiosité.', tr: ['une soif de savoir', 'un esprit vif', 'une curiosité insatiable'], cry: 'SERDAIGLE !' },
		serpentard: { n: 'Serpentard', c: '#5fc4a0', tag: 'Ambition, ruse et détermination.', tr: ['de l’ambition', 'de la ruse', 'une détermination farouche'], cry: 'SERPENTARD !' },
		poufsouffle: { n: 'Poufsouffle', c: '#d9b650', tag: 'Travail, patience et justice.', tr: ['de la loyauté', 'une patience rare', 'un grand sens de la justice'], cry: 'POUFSOUFFLE !' }
	}, KEYS = ['gryffondor', 'serdaigle', 'serpentard', 'poufsouffle'];
	var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
	function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function norm(s) { s = String(s || '').toLowerCase().replace(/^\s+|\s+$/g, ''); return s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s; }
	/* Choixpeau : images de l'artiste (12 expressions), la bouche alterne quand il parle */
	var FR = BASE + 'img/choixpeau/', MID = { neutral: 'neu', curious: 'neu', stern: 'sev', warm: 'che', think: 'pen', shock: 'sur', sly: 'mal' }, M = {}, IDLE = {}, SEQ = [2, 3, 2, 4, 3, 5, 6, 2, 1, 3];
	Object.keys(MID).forEach(function (k) { M[k] = SEQ.map(function (n) { return MID[k] + n; }); IDLE[k] = MID[k] + '1'; });
	function fsrc(n) { return FR + n + '.webp'; }
	setTimeout(function () { ['neu', 'sev', 'che', 'pen', 'sur', 'mal'].forEach(function (m) { for (var k = 1; k <= 8; k++) { var im = new Image(); im.src = fsrc(m + k); } }); }, 600);
	function faceHtml(n) { return '<div class="ht-fr"><img alt="" draggable="false" data-n="' + (n || 'neu1') + '" src="' + fsrc(n || 'neu1') + '"></div>'; }
	function fimg(root) { return root && root.querySelector('.ht-fr img'); }
	function setI(i, n) { i.setAttribute('data-n', n); i.src = fsrc(n); }
	function stopTalk(root) { if (root && root.__ft) { clearInterval(root.__ft); root.__ft = 0; } }
	function idleF(root, n) { stopTalk(root); var i = fimg(root); if (i) { setI(i, n || 'neu1'); } }
	function talkF(root, fr) { stopTalk(root); var i = fimg(root), last = ''; if (!i || !fr) { return; } root.__ft = setInterval(function () { var n; do { n = fr[Math.floor(Math.random() * fr.length)]; } while (n === last && fr.length > 1); last = n; setI(i, n); }, 170); }
	/* clignement : quand le chapeau écoute (bouche fermée, yeux ouverts), mêmes yeux que l'humeur courante */
	setInterval(function () {
		[].forEach.call(document.querySelectorAll('.ht-fr img'), function (i) {
			var d = i.getAttribute('data-n') || '', r = i.closest('.ht-fr').parentNode; if (!/^[a-z]{3}1$/.test(d) || (r && r.__ft)) { return; }
			var p = d.slice(0, 3), seq = [p + '7', p + '8', p + '7', d];
			seq.forEach(function (n, k) { setTimeout(function () { if (r && r.__ft) { return; } i.src = fsrc(n); i.setAttribute('data-n', k === seq.length - 1 ? d : n); }, k * 85); });
		});
	}, 4600);
	var HAT = faceHtml('neu1');
	function play(opts, done) {
		var name = opts.name || 'Élève', key = KEYS.indexOf(opts.house) > -1 ? opts.house : KEYS[Math.floor(Math.random() * 4)], h = H[key];
		var other = H[KEYS[(KEYS.indexOf(key) + 1 + Math.floor(Math.random() * 3)) % 4]];
		var ov = document.createElement('div'); ov.className = 'rv-hat'; ov.style.setProperty('--hc', h.c);
		ov.innerHTML = '<div class="ht-dim"></div><div class="ht-stars"></div><div class="ht-box"><div class="ht-hat">' + faceHtml('neu1') + '</div><div class="ht-line" aria-live="polite"></div>' +
			'<div class="ht-res"><img class="ht-crest" alt="" src="' + BASE + 'img/ecussons/' + h.n + '.png"><div class="ht-cry">' + h.cry + '</div><div class="ht-sub">Bienvenue chez ' + h.n + ', <b>' + esc(name) + '</b>.<br><em>' + h.tag + '</em></div><button type="button" class="ht-ok">Fermer</button></div></div>' +
			'<button type="button" class="ht-skip">Passer</button>';
		document.body.appendChild(ov); document.body.className += ' rv-hat-on'; if (window.RVMusic) { var mb = window.RVMusic.button(); mb.className += ' ht-music'; ov.appendChild(mb); }
		var tm = [], line = ov.querySelector('.ht-line'), box = ov.querySelector('.ht-box');
		function at(ms, f) { tm.push(setTimeout(f, ms)); }
		function say(t, mood) { line.className = 'ht-line'; void line.offsetWidth; line.textContent = t; line.className = 'ht-line on'; if (mood) { talkF(box, M[mood]); } else { idleF(box, 'neu1'); } }
		function stop() { tm.forEach(clearTimeout); tm = []; }
		function result() { stop(); stopTalk(box); ov.classList.add('res'); line.textContent = ''; }
		function close() { stop(); ov.classList.add('out'); document.body.className = document.body.className.replace(/\s*rv-hat-on/, ''); setTimeout(function () { if (ov.parentNode) { ov.parentNode.removeChild(ov); } }, 500); document.removeEventListener('keydown', key2); if (done) { done(key); } }
		function key2(e) { if (e.key === 'Escape') { close(); } }
		document.addEventListener('keydown', key2);
		ov.querySelector('.ht-skip').onclick = function () { if (ov.classList.contains('res')) { close(); } else { result(); } };
		ov.querySelector('.ht-ok').onclick = close;
		if (reduce) { result(); return; }
		requestAnimationFrame(function () { ov.classList.add('in'); });
		var t = 1800;
		[['Hmm… voyons voir…', 2200, 'think'], ['Oh, oui. Je lis en toi, ' + name + '…', 3000, 'warm'], ['Il y a ' + h.tr[0] + ', c’est certain…', 3000, 'stern'], ['Mais aussi ' + h.tr[1] + '… intéressant.', 3000, 'sly'],
		['Je vois ' + other.tr[0] + '… non, ce n’est pas ici que tu brilleras.', 3400, 'stern'], ['Difficile… très difficile…', 2600, 'think'], ['Ah ! ' + h.tr[2].charAt(0).toUpperCase() + h.tr[2].slice(1) + '. Voilà ce que je cherchais.', 3200, 'warm']].forEach(function (s) {
			(function (txt, d, mo, t0) { at(t0, function () { say(txt, mo); at(d - 350, function () { idleF(box, IDLE[mo]); }); }); })(s[0], s[1], s[2], t); t += s[1];
		});
		at(t, function () { say('Alors… que ce soit…', 'stern'); }); t += 1800;
		at(t, function () { ov.classList.add('shout'); say(h.cry, 'shock'); }); t += 1700;
		at(t, result);
	}
	/* Factions : bandeau et cérémonie sans Choixpeau, chaque instance a sa voix */
	var FAC = {
		'corps enseignant': { n: 'Corps enseignant', c: '#b07a4a', i: 'Poudlard-4-maisons.png', e: 'Le Conseil de l’Université a statué', w: 'Sa nomination l’attend…', b: 'Ouvrir la lettre', cry: 'CORPS ENSEIGNANT', tag: 'Les chaires ne s’offrent pas : elles se méritent.', res: 'rejoint le Corps enseignant', L: ['Le Conseil de l’Université s’est réuni à huis clos.', 'Votre dossier a été lu, relu, et discuté tard dans la nuit.', 'On y a pesé votre savoir, mais aussi votre façon de le transmettre.', 'Les chaires ne s’offrent pas : elles se méritent.'] },
		'ministere': { n: 'Ministère', c: '#8fa3b8', i: 'Ministere-de-la-Magie.png', e: 'Le Ministère a statué', w: 'Son affectation l’attend…', b: 'Ouvrir le pli', cry: 'MINISTÈRE', tag: 'Le Ministère de la Magie a besoin de vous.', res: 'rejoint le Ministère', L: ['Pli officiel, sceau du Ministère de la Magie.', 'Votre dossier est passé entre bien des mains.', 'L’ordre établi a besoin de gens comme vous.', 'Le Ministère a statué.'] },
		'sorciers': { n: 'Sorciers', c: '#d9b36a', i: 'sor.png', e: 'Le Registre des sorciers a parlé', w: 'Sa place l’attend…', b: 'Consulter le Registre', cry: 'SORCIERS', tag: 'Le monde magique, au quotidien.', res: 'rejoint les Sorciers', L: ['Le Registre des sorciers s’ouvre à votre nom.', 'Une page blanche, une plume, et une vie qui commence.', 'Ni uniforme, ni serment : juste votre place parmi les autres.', 'Le Registre a parlé.'] },
		'serpentcendres': { n: 'Serpentcendres', c: '#8a74b0', i: 'mag.png', e: 'Les Cendres ont parlé', w: 'Leur appel l’attend…', b: 'Écouter les Cendres', cry: 'SERPENTCENDRES', tag: 'Les clandestins de l’ombre.', res: 'rejoint les Serpentcendres', L: ['Les Cendres se souviennent de ceux qui les appellent.', 'Personne ne vous a vu venir.', 'Ce qui brûle en vous n’a pas besoin de permission.', 'Les Cendres ont parlé.'] },
		'sans pouvoirs magiques': { n: 'Sans pouvoirs magiques', c: '#ffa57d', i: 'mol.png', e: 'Le Registre des sorciers a parlé', w: 'Sa place l’attend…', b: 'Consulter le Registre', cry: 'SANS POUVOIRS', tag: 'Moldus et Cracmols.', res: 'rejoint les Sans pouvoirs magiques', L: ['Le Registre s’ouvre, sans éclat ni étincelle.', 'Pas de baguette ? On n’en est pas moins du monde.', 'Votre place est ici, et personne ne la discutera.', 'Le Registre a parlé.'] }
	};
	var FALIAS = { 'personnel': 'corps enseignant', 'personnel de poudlard': 'corps enseignant', 'corps enseignants': 'corps enseignant', 'mages noirs': 'serpentcendres', 'mage noir': 'serpentcendres', 'les serpentcendres': 'serpentcendres', 'sans pouvoirs': 'sans pouvoirs magiques', 'sans pouvoir magique': 'sans pouvoirs magiques', 'moldus': 'sans pouvoirs magiques', 'cracmols': 'sans pouvoirs magiques' };
	function playF(opts, done) {
		var name = opts.name || 'Personnage', F = FAC[opts.fac];
		var ov = document.createElement('div'); ov.className = 'rv-hat rv-fh'; ov.style.setProperty('--hc', F.c);
		ov.innerHTML = '<div class="ht-dim"></div><div class="ht-stars"></div><div class="ht-box"><div class="ht-hat fh-c"><img alt="" src="' + BASE + 'img/ecussons/' + F.i + '"></div><div class="ht-line" aria-live="polite"></div>' +
			'<div class="ht-res"><img class="ht-crest" alt="" src="' + BASE + 'img/ecussons/' + F.i + '"><div class="ht-cry">' + F.cry + '</div><div class="ht-sub"><b>' + esc(name) + '</b> ' + F.res + '.<br><em>' + F.tag + '</em></div><button type="button" class="ht-ok">Fermer</button></div></div>' +
			'<button type="button" class="ht-skip">Passer</button>';
		document.body.appendChild(ov); document.body.className += ' rv-hat-on'; if (window.RVMusic) { var mb = window.RVMusic.button(); mb.className += ' ht-music'; ov.appendChild(mb); }
		var tm = [], line = ov.querySelector('.ht-line');
		function at(ms, f) { tm.push(setTimeout(f, ms)); }
		function say(t) { line.className = 'ht-line'; void line.offsetWidth; line.textContent = t; line.className = 'ht-line on'; }
		function stop() { tm.forEach(clearTimeout); tm = []; }
		function result() { stop(); ov.classList.add('res'); line.textContent = ''; }
		function close() { stop(); ov.classList.add('out'); document.body.className = document.body.className.replace(/\s*rv-hat-on/, ''); setTimeout(function () { if (ov.parentNode) { ov.parentNode.removeChild(ov); } }, 500); document.removeEventListener('keydown', key2); if (done) { done(opts.fac); } }
		function key2(e) { if (e.key === 'Escape') { close(); } }
		document.addEventListener('keydown', key2);
		ov.querySelector('.ht-skip').onclick = function () { if (ov.classList.contains('res')) { close(); } else { result(); } };
		ov.querySelector('.ht-ok').onclick = close;
		if (reduce) { result(); return; }
		requestAnimationFrame(function () { ov.classList.add('in'); });
		var t = 1800; F.L.forEach(function (txt) { (function (x, t0) { at(t0, function () { say(x); }); })(txt, t); t += 3100; });
		at(t, function () { ov.classList.add('shout'); say(F.cry + ' !'); }); t += 1500;
		at(t, result);
	}
	window.RVHat = { playF: playF, FAC: FAC, play: play, houses: H, hat: HAT, face: faceHtml, talk: talkF, idle: idleF, M: M, IDLE: IDLE };

	/* --- page : <div id="rv-hat"></div> (cérémonie libre + BBCode staff) --- */
	function page() {
		var root = document.getElementById('rv-hat'); if (!root || root.getAttribute('data-rv')) { return; } root.setAttribute('data-rv', '1');
		root.innerHTML = '<div class="rv-hatpg"><div class="hp-hd"><span>Le Choixpeau magique</span><h2>La <em>Répartition</em></h2><p>Entre un nom, laisse le Choixpeau décider — ou impose la maison si tu es du staff.</p></div>' +
			'<div class="hp-form"><label>Nom du sorcier<input id="hp-n" type="text" maxlength="60" placeholder="Prénom Nom"></label>' +
			'<label>Maison<select id="hp-h"><option value="">Au hasard (le Choixpeau décide)</option>' + KEYS.map(function (k) { return '<option value="' + k + '">' + H[k].n + '</option>'; }).join('') + '</select></label>' +
			'<button type="button" id="hp-go">Poser le Choixpeau</button></div><div class="hp-out" id="hp-out" hidden><span>Résultat · BBCode à coller dans la fiche de présentation</span><textarea id="hp-bb" readonly rows="4"></textarea><button type="button" id="hp-cp">Copier</button></div></div>';
		var $ = function (i) { return document.getElementById(i); };
		$('hp-go').onclick = function () {
			var n = $('hp-n').value.replace(/^\s+|\s+$/g, ''); if (!n) { $('hp-n').focus(); return; }
			play({ name: n, house: $('hp-h').value }, function (k) {
				$('hp-bb').value = '[b]RÉPARTITION DU CHOIXPEAU[/b]\nÉlève : ' + n + '\nMaison : ' + H[k].n; $('hp-out').hidden = false;
			});
		};
		$('hp-cp').onclick = function () { var b = $('hp-bb'); b.select(); try { document.execCommand('copy'); $('hp-cp').textContent = 'Copié !'; setTimeout(function () { $('hp-cp').textContent = 'Copier'; }, 1500); } catch (e) { } };
	}

	/* --- messages : « RÉPARTITION DU CHOIXPEAU » / Élève : … / Maison : … (uniquement dans un sujet de présentation) --- */
	function isPres() {
		if (document.querySelector('.rv-fiche')) { return true; }
		var L = document.querySelectorAll('.post .content'), i; for (i = 0; i < L.length; i++) { if ((L[i].textContent || '').indexOf('ALLÉGEANCE ET RANG') > -1) { return true; } } return false;
	}
	function flat(s) { return norm(String(s).replace(/\s+/g, '')); }
	/* avis du Choixpeau joint à la Répartition (parchemin) : montré une fois la cérémonie vue, pour ne pas en dévoiler la fin */
	function avisDe(c) {
		var P = c.querySelectorAll('p'), k, t; for (k = 0; k < P.length; k++) { t = P[k].previousElementSibling; if (t && P[k].parentNode !== c && /^\s*avis du choixpeau\s*$/i.test(t.textContent)) { return P[k].parentNode; } } return null;
	}
	function mk(c, i) {
		var av = (c.textContent || '').indexOf('RÉPARTITION DU CHOIXPEAU') < 0 ? null : avisDe(c), avs = av && av.nextSibling, avp = av && av.parentNode; if (av) { avp.removeChild(av); }
		function rends() { if (av) { avp.insertBefore(av, avs); av = null; } }
		var tmp = document.createElement('div'); tmp.innerHTML = c.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n'); var tx = tmp.textContent || '';
		if (tx.indexOf('RÉPARTITION DU CHOIXPEAU') < 0) { return; }
		var m = /Élève\s*:\s*([^\n\r]+)/.exec(tx), mh = /Maison\s*:\s*([^\n\r]+)/.exec(tx), mf = /Faction\s*:\s*([^\n\r]+)/.exec(tx), fk = mf ? (FALIAS[norm(mf[1])] || norm(mf[1])) : '', F = fk && FAC[fk] ? FAC[fk] : null; if (!F) { fk = ''; } if (!m || (!mh && !F)) { rends(); return; }
		var name = m[1].replace(/\s+$/, ''), hk = mh ? norm(mh[1]) : ''; if (!F && !H[hk]) { rends(); return; }
		var post = c.closest('.post') || c, pid = post.id || String(i), seenKey = 'rv_hat_' + pid, seen = false;
		try { seen = !!localStorage.getItem(seenKey); } catch (e) { }
		var cards = [], fiche = null;
		function mkCard(extra) { var d = document.createElement('div'); d.className = 'rv-hatcard' + (extra || ''); d.style.setProperty('--hc', F ? F.c : H[hk].c); cards.push(d); return d; }
		function draw(done) {
			if (av) { av.style.display = done ? '' : 'none'; }
			cards.forEach(function (card) {
				if (F) { card.innerHTML = '<div class="hc-ic hc-cr"><img alt="" src="' + BASE + 'img/ecussons/' + F.i + '"></div><div class="hc-tx"><span>' + F.e + '</span><b>' + esc(name) + '</b>' + (done ? '<em>Affectation : <i>' + F.n + '</i></em>' : '<em>' + F.w + '</em>') + '</div><button type="button" class="hc-bt">' + (done ? 'Revoir la cérémonie' : F.b) + '</button>'; card.querySelector('.hc-bt').onclick = function () { playF({ name: name, fac: fk }, function () { try { localStorage.setItem(seenKey, '1'); } catch (e) { } draw(true); }); }; return; }
				card.innerHTML = '<div class="hc-ic">' + faceHtml('che1') + '</div><div class="hc-tx"><span>Le Choixpeau a parlé</span><b>' + esc(name) + '</b>' + (done ? '<em>Réparti à <i>' + H[hk].n + '</i></em>' : '<em>Sa Répartition l’attend…</em>') + '</div><button type="button" class="hc-bt">' + (done ? 'Revoir la cérémonie' : 'Écouter le Choixpeau') + '</button>';
				card.querySelector('.hc-bt').onclick = function () { play({ name: name, house: hk }, function () { try { localStorage.setItem(seenKey, '1'); } catch (e) { } draw(true); }); };
			});
		}
		var main = mkCard(); main.className += ' in-reply';
		function addFiche() {
			if (fiche) { return true; } var pn = document.querySelector('.rv-fiche .pp-name'), hero = document.querySelector('.rv-fiche .pp-hero');
			if (!pn || !hero || flat(pn.textContent) !== flat(name)) { return false; }
			fiche = mkCard(' in-fiche'); hero.parentNode.insertBefore(fiche, hero); draw(seen); return true;
		}
		draw(seen); c.style.display = 'none'; c.parentNode.insertBefore(main, c);
		if (av) { av.className += ' rv-avis'; c.parentNode.insertBefore(av, c); }
		if (!addFiche()) { setTimeout(addFiche, 700); setTimeout(addFiche, 2000); }
		var ud = window._userdata || {};
		if (!seen && ud.user_id > 0 && norm(ud.username) === norm(name)) { setTimeout(function () { var bt = (fiche || main).querySelector('.hc-bt'); if (bt) { bt.click(); } }, 700); }
	}
	/* police de l'avis du Choixpeau : chargée pour tous les lecteurs d'une présentation */
	function fell() {
		if (document.getElementById('rv-imfell')) { return; }
		var l = document.createElement('link'); l.id = 'rv-imfell'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Lora:ital,wght@0,400;0,500;1,400&family=Cinzel:wght@400;500&family=EB+Garamond:ital@0;1&family=Montserrat:wght@600&family=Poppins:wght@400&display=swap'; document.head.appendChild(l);
	}
	function posts() {
		if (!isPres()) { return; }
		fell();
		var L = document.querySelectorAll('.post .content:not([data-rvh])'), i;
		for (i = 0; i < L.length; i++) { L[i].setAttribute('data-rvh', '1'); mk(L[i], i); }
	}
	/* --- staff : proposition du Choixpeau IA sur une fiche de présentation (window.RV_CHOIXPEAU_URL requis) --- */
	function staffChx() {
		var CHX = String(window.RV_CHOIXPEAU_URL || '').replace(/\/+$/, ''), ud = window._userdata || {};
		/* comptes qui voient le panneau : Gellert 1, La Mort 2, Scorpius 3, Elijah 9, Teddy 10, Leonard 13 (le n° est dans l'adresse du profil, /u1) */
		var VOIT = [1, 2, 3, 9, 10, 13];
		if (!CHX || ud.session_logged_in != 1 || VOIT.indexOf(+ud.user_id) < 0 || !isPres() || document.querySelector('.rv-chx')) { return; }
		var first = document.querySelector('.post .content'); if (!first) { return; }
		var QB = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/', sq = document.querySelector('script[src*="revelio.js"]'); if (sq) { QB = sq.getAttribute('src').replace(/revelio\.js.*$/, ''); }
		var FA = [
			{ n: 'Corps enseignant', c: '#b07a4a', i: 'Poudlard-4-maisons.png' },
			{ n: 'Sorciers', c: '#d9b36a', i: 'sor.png' },
			{ n: 'Ministère', c: '#8fa3b8', i: 'Ministere-de-la-Magie.png' },
			{ n: 'Serpentcendres', c: '#8a74b0', i: 'mag.png' },
			{ n: 'Sans pouvoirs magiques', c: '#ffa57d', i: 'mol.png' }
		];
		function fac(n) { var k; for (k = 0; k < FA.length; k++) { if (norm(FA[k].n) === norm(n)) { return FA[k]; } } return null; }
		function hImg(k) { return QB + 'img/ecussons/' + H[k].n + '.png'; }
		var box = document.createElement('div'); box.className = 'rv-chx';
		var code = ''; try { code = localStorage.getItem('rv_chx_staff') || ''; } catch (e) { }
		var HD = '<div class="chx-hd"><img src="' + QB + 'img/cire.png" alt=""><div class="chx-ttl">Choixpeau · proposition staff</div><span class="chx-pill">Visible du staff seulement</span></div>';
		function intro() {
			box.innerHTML = HD + '<div class="chx-bd chx-intro"><p>Le Choixpeau lit cette fiche et propose une <b>maison</b> ou une <b>faction</b>. C’est un avis : tu tranches.</p>' +
				(code ? '' : '<label>Code staff du Choixpeau<input type="password" class="chx-code" autocomplete="off"></label>') +
				'<button type="button" class="chx-go">Consulter le Choixpeau</button><button type="button" class="chx-again chx-sans">' + (lit() ? 'Reprendre la validation' : 'Rédiger sans le consulter') + '</button></div>';
			box.querySelector('.chx-go').onclick = go;
			box.querySelector('.chx-sans').onclick = function () { box.innerHTML = HD + '<div class="chx-wk"></div>'; atelier(box.querySelector('.chx-wk'), null); };
		}
		var anchor = document.querySelector('.rv-fiche') || first; anchor.parentNode.insertBefore(box, anchor);
		function body() { return box.querySelector('.chx-bd'); }
		function fail(t) { box.innerHTML = HD + '<div class="chx-bd chx-intro"><p class="chx-err">' + esc(t) + '</p><button type="button" class="chx-go">Réessayer</button></div>'; box.querySelector('.chx-go').onclick = function () { intro(); }; }
		function go() {
			var ci = box.querySelector('.chx-code'); if (ci) { code = ci.value.replace(/^\s+|\s+$/g, ''); if (!code) { ci.focus(); return; } }
			box.innerHTML = HD + '<div class="chx-bd chx-intro"><p class="chx-wait"><span class="chx-dot"></span><span class="chx-dot"></span><span class="chx-dot"></span><br>Le Choixpeau lit la fiche…</p></div>';
			var x = new XMLHttpRequest(); x.open('POST', CHX + '/fiche'); x.setRequestHeader('Content-Type', 'application/json'); x.setRequestHeader('X-Staff-Code', code); x.timeout = 120000;
			x.onload = function () {
				var d = null; try { d = JSON.parse(x.responseText); } catch (e) { }
				if (x.status === 401) { try { localStorage.removeItem('rv_chx_staff'); } catch (e) { } code = ''; }
				if (x.status !== 200 || !d || !d.scores) { fail((d && d.erreur) || 'Erreur ' + x.status); return; }
				try { localStorage.setItem('rv_chx_staff', code); } catch (e) { }
				show(d);
			};
			x.onerror = x.ontimeout = function () { fail('Le Choixpeau ne répond pas.'); };
			var tx = first.innerText || ''; if (tx.length < 200) { tx = first.textContent || ''; } x.send(JSON.stringify({ texte: tx }));
		}
		function li(a) { return a && a.length ? '<ul>' + a.map(function (t) { return '<li><i></i>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="chx-none">Rien à signaler.</p>'; }
		function sev(o) { if (o && typeof o === 'object') { return o.gravite === 'haute' ? 'haut' : (o.gravite === 'moyenne' ? 'moyen' : 'bas'); } var t = String(o); if (/non contradictoire|cohérente?\b|simple précision/i.test(t)) { return 'bas'; } return /incompatib|impossib|incohéren|contradictoire|contradiction|contredit|exploitable/i.test(t) ? 'haut' : (/canon|chronolog|uchronie|règlement|reglement|à clarifier|à préciser|à vérifier/i.test(t) ? 'moyen' : 'bas'); }
		function rank(rows, key) {
			rows.sort(function (a, b) { return b.v - a.v; });
			return rows.map(function (r, i) { return '<div class="chx-rk' + (i === 0 ? ' win' : '') + '" style="--c:' + r.c + '"><span class="n">' + (i + 1) + '</span><img src="' + r.i + '" alt=""><span class="nm">' + esc(r.n) + '</span><div class="tr"><i style="width:' + r.v + '%;background:linear-gradient(90deg,' + r.c + '88,' + r.c + ')"></i></div><b>' + r.v + '</b></div>'; }).join('');
		}
		/* --- atelier : même mise en page pour toutes les validations (Choixpeau, mot du staff, décision) --- */
		var TID = (/\/t(\d+)/.exec(location.pathname) || [])[1] || '', CLE = 'rv_valid:' + TID;
		function lit() { try { return JSON.parse(localStorage.getItem(CLE)) || null; } catch (e) { return null; } }
		function pnom() { var pn = document.querySelector('.rv-fiche .pp-name'); return pn ? (pn.innerText || pn.textContent).replace(/\s+/g, ' ').trim() : ''; }
		function atelier(host, ia) {
			/* [image du lieu, cadrage, luminosité, couleur de la bannière, accueil] */
			var LIEU = { gryffondor: ['salle-commune-gryffondor', '50% 45%', 1.9, '#5e1220', 'Bienvenue à'], serpentard: ['salle-commune-serpentard', '50% 55%', 1.15, '#0d4031', 'Bienvenue à'], serdaigle: ['salle-commune-serdaigle', '50% 42%', 1.05, '#12365c', 'Bienvenue à'], poufsouffle: ['salle-commune-poufsouffle', '50% 45%', 1.05, '#5b420f', 'Bienvenue à'], 'corps enseignant': ['salles-de-cours', '50% 35%', 1.3, '#4a2f18', 'Bienvenue dans le'], ministere: ['atrium', '50% 40%', 1.05, '#26364a', 'Bienvenue au'], sorciers: ['chemin-de-traverse-ete', '50% 55%', 1.05, '#1c4546', 'Bienvenue parmi les'], serpentcendres: ['allee-des-embrumes', '50% 45%', 1.05, '#33264f', 'Bienvenue parmi les'], 'sans pouvoirs magiques': ['londres-moldu', '50% 45%', 1.05, '#5e3320', 'Bienvenue parmi les'] };
			var S = lit() || { nom: pnom(), maison: KEYS[0], faction: '', avis: '', mot: '', ok: true, points: [] }, k;
			if (!H[S.maison]) { S.maison = KEYS[0]; } if (!S.points) { S.points = []; }
			if (ia) { for (k in ia) { if (ia[k] || k === 'faction') { S[k] = ia[k]; } } }
			/* « [ » et « @ » encodés : le forum les lirait comme des balises ou des mentions */
			function e1(t) { return String(t).replace(/[&<>"\[\]@]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
			function par(t) { return e1(String(t).trim().replace(/\r/g, '').replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')).replace(/\n/g, '<br>'); }
			function pts() { return S.points.filter(function (p) { return p[0].trim() || p[1].trim(); }); }
			function rep1() { return '[b]RÉPARTITION DU CHOIXPEAU[/b]\nÉlève : ' + S.nom.trim() + '\nMaison : ' + H[S.maison].n + (S.faction ? '\nFaction : ' + S.faction : '') + '\n\n' + parch(); }
			/* HTML à styles intégrés, sur une seule ligne : le forum change les retours en <br> */
			function parch() {
				return '<div style="position:relative;max-width:640px;margin:22px auto 40px;padding:24px 34px 40px;border-radius:6px;color:#2b2013;background:radial-gradient(ellipse at 16% 6%,#f7edd1,#e8d7ab 60%,#d3bc89);box-shadow:inset 0 0 60px rgba(125,84,30,.38),inset 0 0 0 1px rgba(110,76,30,.35)"><div style="font-family:Cinzel,serif;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#6b4f24">Avis du Choixpeau</div><p style="margin:12px 0 0;font-family:\'IM Fell English\',Georgia,serif;font-style:italic;font-size:18px;line-height:1.55;color:#2b2013;text-transform:none;letter-spacing:normal;text-align:left;hyphens:none">' + par(S.avis) + '</p><img src="' + QB + 'img/cire.png" alt="" style="position:absolute;right:18px;bottom:-30px;width:76px;height:auto"></div>';
			}
			/* réponse du staff : lieu peint, titre doré et bannière, comme l'accueil (CSS .rvval) */
			function rep2() {
				var F = S.faction && FAC[norm(S.faction)], nom = F ? S.faction : H[S.maison].n, L = LIEU[norm(nom)], V = S.ok ? L : ['bureau-directeur', '50% 45%', 1.7];
				var mot = S.mot.trim().replace(/\r/g, '').split(/\n\s*\n/).map(function (t) { return '<p>' + par(t) + '</p>'; }).join('');
				var li = S.ok ? '' : '<div class="rvval-l">' + pts().map(function (p, i) { return '<div><i>' + (i + 1) + '</i><span><b>' + par(p[0]) + '</b>' + par(p[1]) + '</span></div>'; }).join('') + '</div><p>Réponds à la suite quand c’est fait : le staff relit et valide.</p>';
				return '<div class="rvval"><img class="rvval-bg" src="' + QB + 'img/lieux/' + V[0] + '.jpg" alt="" style="--p:' + V[1] + ';--b:' + V[2] + '"><div class="rvval-vl"></div><div class="rvval-h">' + (S.ok ? '<div class="rvval-ban" style="--c:' + L[3] + '"><span><img src="' + (F ? QB + 'img/ecussons/' + F.i : hImg(S.maison)) + '" alt=""></span></div>' : '') + '<div class="rvval-eb">' + (S.ok ? 'Présentation validée' : 'Présentation à corriger') + '</div><div class="rvval-t' + (!S.ok || nom.length > 12 ? ' l' : '') + '"><em>' + (S.ok ? L[4] : 'Encore quelques') + '</em><b>' + (S.ok ? nom : 'Retouches') + '</b></div></div><div class="rvval-c">' + mot + li + '</div></div>';
			}
			function carte() {
				var F = S.faction && FAC[norm(S.faction)], c = F ? F.c : H[S.maison].c;
				return '<div class="rv-hatcard in-reply" style="--hc:' + c + '"><div class="hc-ic' + (F ? ' hc-cr' : '') + '">' + (F ? '<img alt="" src="' + QB + 'img/ecussons/' + F.i + '">' : faceHtml('che1')) + '</div><div class="hc-tx"><span>' + (F ? F.e : 'Le Choixpeau a parlé') + '</span><b>' + esc(S.nom || 'Nom du personnage') + '</b><em>' + (F ? F.w : 'Sa Répartition l’attend…') + '</em></div><button type="button" class="hc-bt">' + (F ? F.b : 'Écouter le Choixpeau') + '</button></div>';
			}
			host.innerHTML = '<div class="wk-f">' +
				'<section><h4>1. Le Choixpeau</h4><label>Nom du personnage<input type="text" class="wk-nom"></label><div class="wk-duo"><label>Maison<select class="wk-maison">' + KEYS.map(function (x) { return '<option value="' + x + '">' + H[x].n + '</option>'; }).join('') + '</select></label><label>Faction<select class="wk-faction"><option value="">Aucune (élève)</option>' + FA.map(function (f) { return '<option>' + esc(f.n) + '</option>'; }).join('') + '</select></label></div><label>Avis du Choixpeau<textarea rows="6" class="wk-avis"></textarea></label></section>' +
				'<section><h4>2. Le mot du staff</h4><label>Ton commentaire, avec la voix de ton personnage<textarea rows="9" class="wk-mot"></textarea></label></section>' +
				'<section><h4>3. La décision</h4><div class="wk-dec"><button type="button" class="wk-ok">Validée</button><button type="button" class="wk-co">À corriger</button></div><div class="wk-pts"></div><button type="button" class="wk-b wk-plus">Ajouter un point</button></section>' +
				'<section><h4>4. Poster</h4><p class="wk-man" role="status"></p><button type="button" class="wk-cp wk-c1">Copier la réponse 1 (le Choixpeau)</button><button type="button" class="wk-cp wk-c2">Copier la réponse 2 (le staff)</button><div class="wk-ens"></div><button type="button" class="wk-b wk-vide">Vider ce brouillon</button></section></div>' +
				'<div class="wk-a"><div class="wk-l">Réponse 1</div><div class="wk-a1"></div><div class="wk-l">Réponse 2</div><div class="wk-a2"></div></div>';
			function q(c) { return host.querySelector('.wk-' + c); }
			function dessine() {
				var m = []; if (!S.nom.trim()) { m.push('le nom'); } if (!S.avis.trim()) { m.push('l’avis du Choixpeau'); } if (!S.mot.trim()) { m.push('le mot du staff'); } if (!S.ok && !pts().length) { m.push('au moins un point à corriger'); }
				q('a1').innerHTML = carte() + parch(); q('a2').innerHTML = rep2();
				q('a1').querySelector('.hc-bt').onclick = function () { var o = { name: S.nom || 'Personnage', house: S.maison, fac: norm(S.faction) }; if (S.faction) { playF(o); } else { play(o); } };
				q('man').textContent = m.length ? 'Il manque ' + m.join(', ') + '.' : ''; q('c1').disabled = !S.nom.trim() || !S.avis.trim(); q('c2').disabled = !S.nom.trim() || !S.mot.trim() || (!S.ok && !pts().length);
				q('ok').setAttribute('aria-pressed', !!S.ok); q('co').setAttribute('aria-pressed', !S.ok); q('pts').style.display = q('plus').style.display = S.ok ? 'none' : '';
				q('ens').innerHTML = 'Une fois posté :<ul>' + (S.ok ? '<li><i></i>déplacer le sujet dans « Présentations Validées »</li><li><i></i>ajouter l’avatar au Listing des avatars</li>' : '<li><i></i>laisser le sujet dans « Les Présentations »</li>') + '</ul>';
			}
			function maj() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { } dessine(); }
			function points() {
				q('pts').innerHTML = '';
				S.points.forEach(function (p, i) {
					var d = document.createElement('div'); d.className = 'wk-pt'; d.innerHTML = '<input type="text" aria-label="Titre du point ' + (i + 1) + '" placeholder="Point ' + (i + 1) + '"><button type="button" class="wk-b">Retirer</button><textarea rows="3" aria-label="Détail du point ' + (i + 1) + '" placeholder="Ce qu’il faut changer"></textarea>';
					var a = d.children[0], t = d.children[2]; a.value = p[0]; t.value = p[1];
					a.oninput = function () { p[0] = a.value; maj(); }; t.oninput = function () { p[1] = t.value; maj(); };
					d.children[1].onclick = function () { S.points.splice(i, 1); points(); maj(); }; q('pts').appendChild(d);
				});
			}
			['nom', 'maison', 'faction', 'avis', 'mot'].forEach(function (c) { q(c).value = S[c] || ''; q(c).addEventListener(c === 'maison' || c === 'faction' ? 'change' : 'input', function () { S[c] = q(c).value; maj(); }); });
			function dec(o) { S.ok = o; if (!o && !S.points.length) { S.points.push(['', '']); } points(); maj(); }
			q('ok').onclick = function () { dec(true); }; q('co').onclick = function () { dec(false); };
			q('plus').onclick = function () { S.points.push(['', '']); points(); maj(); q('pts').lastChild.firstChild.focus(); };
			q('vide').onclick = function () { var b = this; if (!b.getAttribute('data-s')) { b.setAttribute('data-s', '1'); b.textContent = 'Confirmer : tout effacer'; return; } try { localStorage.removeItem(CLE); } catch (e) { } intro(); };
			function copie(b, t) {
				var l = b.getAttribute('data-l') || b.textContent, ta = document.createElement('textarea'), ok = false; b.setAttribute('data-l', l);
				ta.value = t; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e) { } document.body.removeChild(ta);
				b.textContent = ok ? 'Copié !' : 'La copie a échoué, réessaie'; setTimeout(function () { b.textContent = l; }, 1800);
			}
			q('c1').onclick = function () { copie(this, rep1()); }; q('c2').onclick = function () { copie(this, rep2()); };
			points(); if (ia) { maj(); } else { dessine(); }
		}
		function show(d) {
			var hk = norm(d.maison_proposee), fa = d.etudiant ? null : fac(d.faction), pn = document.querySelector('.rv-fiche .pp-name'), nm = pn ? (pn.innerText || pn.textContent).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') : '';
			var hs = KEYS.map(function (k) { return { n: H[k].n, c: H[k].c, i: hImg(k), v: Math.max(0, Math.min(100, +d.scores[H[k].n] || 0)) }; });
			var sf = d.scores_factions || {}, fs = FA.map(function (f) { return { n: f.n, c: f.c, i: QB + 'img/ecussons/' + f.i, v: Math.max(0, Math.min(100, +sf[f.n] || 0)) }; });
			var top = hs.slice().sort(function (a, b) { return b.v - a.v; }), gap = top.length > 1 ? top[0].v - top[1].v : 100;
			var ftop = fs.slice().sort(function (a, b) { return b.v - a.v; }), fgap = ftop.length > 1 ? ftop[0].v - ftop[1].v : 100;
			var col = fa ? fa.c : (H[hk] ? H[hk].c : '#d9b36a'), crest = fa ? QB + 'img/ecussons/' + fa.i : (H[hk] ? hImg(hk) : ''), title = fa ? fa.n : (H[hk] ? H[hk].n : esc(d.maison_proposee));
			var conf = d.confiance === 'forte' ? 3 : (d.confiance === 'moyenne' ? 2 : 1);
			var hero = '<div class="chx-hero" style="--c:' + col + '"><div class="chx-rays"></div><div class="chx-glow"></div><img class="chx-crest" src="' + crest + '" alt=""><div class="chx-eyb">Le Choixpeau propose</div><div class="chx-big">' + esc(String(title).toUpperCase()) + '</div>' +
				(fa ? '<div class="chx-sub">Maison d’origine : <b>' + esc(d.maison_proposee) + '</b></div>' : '<div class="chx-sub">Faction : <b>aucune</b> (étudiant)</div>') +
				'<div class="chx-conf"><div class="seg"><i' + (conf > 0 ? ' class="on"' : '') + '></i><i' + (conf > 1 ? ' class="on"' : '') + '></i><i' + (conf > 2 ? ' class="on"' : '') + '></i></div><span>Confiance ' + esc(d.confiance) + '</span></div>' +
				'<div class="chx-chips"><span class="chx-chip"><b>' + (d.etudiant ? 'Étudiant' : 'Non étudiant') + '</b></span>' + (fa ? '<span class="chx-chip">Faction : <b>' + esc(fa.n) + '</b></span>' : '') + '</div></div>';
			var rk = '<div class="chx-rank"><div class="chx-eye">Affinités avec les maisons</div>' + rank(hs) + '<div class="chx-gap">' + (gap < 15 ? esc(top[0].n) + ' devance ' + esc(top[1].n) + ' de <b>' + gap + ' points</b> seulement : le choix reste ouvert.' : esc(top[0].n) + ' l’emporte nettement.') + '</div>' +
				'<div class="chx-eye" style="margin-top:22px">Affinités avec les factions</div><div' + (d.etudiant ? ' style="opacity:.4"' : '') + '>' + rank(fs) + '</div><div class="chx-gap">' + (d.etudiant ? 'Un étudiant n’a pas de faction : elle viendra après le cursus.' : (fgap < 15 ? esc(ftop[0].n) + ' devance ' + esc(ftop[1].n) + ' de <b>' + fgap + ' points</b> seulement.' : esc(ftop[0].n) + ' l’emporte nettement.')) + '</div></div>';
			var cols = '<div class="chx-cols"><div class="chx-col"><div class="chx-eye">Indices relevés</div>' + li(d.indices) + '</div><div class="chx-col"><div class="chx-eye">Points d’attention</div>' +
				((d.points_attention && d.points_attention.length) ? d.points_attention.map(function (o) { var s = sev(o), t = (o && typeof o === 'object') ? o.texte : o; return '<div class="chx-at ' + s + '"><span class="ic">' + (s === 'bas' ? 'i' : '!') + '</span><div>' + esc(t) + '</div></div>'; }).join('') : '<p class="chx-none">Rien à signaler.</p>') + '</div></div>';
			var wm = norm(d.souhait_maison || ''), wf = fac(d.souhait_faction || ''), avis = d.avis || d.souhait_joueur || '';
			function bx(lbl, img, name) { return '<div class="chx-box"><small>' + lbl + '</small>' + (img ? '<img src="' + img + '" alt="">' : '') + '<div>' + esc(name) + '</div></div>'; }
			var cmpH = (H[wm] ? '<div class="chx-cmp">' + bx('Maison demandée', hImg(wm), H[wm].n) + '<span class="ar">→</span>' + bx('Maison proposée', H[hk] ? hImg(hk) : '', H[hk] ? H[hk].n : d.maison_proposee) + '</div>' : '') +
				(!d.etudiant && d.souhait_faction && norm(d.souhait_faction) !== 'aucune' ? '<div class="chx-cmp">' + bx('Faction demandée', wf ? QB + 'img/ecussons/' + wf.i : '', d.souhait_faction) + '<span class="ar">→</span>' + bx('Faction proposée', fa ? QB + 'img/ecussons/' + fa.i : '', fa ? fa.n : d.faction) + '</div>' : '');
			var wish = cmpH ? '<div class="chx-wish"><div class="chx-wl"><div class="chx-eye">Souhait du joueur</div>' + cmpH + '</div></div>' : '';
			box.innerHTML = HD + '<div class="chx-top">' + hero + rk + '</div>' + cols + wish + '<div class="chx-wk"></div><div class="chx-act"><div class="chx-btns"><button type="button" class="chx-again">Relancer l’analyse</button><button type="button" class="chx-reset">Changer le code staff</button></div></div>';
			atelier(box.querySelector('.chx-wk'), { nom: nm, maison: H[hk] ? hk : '', faction: fa ? fa.n : '', avis: avis });
			box.querySelector('.chx-again').onclick = go;
			box.querySelector('.chx-reset').onclick = function () { try { localStorage.removeItem('rv_chx_staff'); } catch (e) { } code = ''; intro(); };
		}
		intro();
	}
	function run() { page(); posts(); staffChx(); }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 80); }); } else { setTimeout(run, 80); }
})();

/* ===== REVELIO : quiz de répartition (page contenant <div id="rv-quiz"></div>) ===== */
(function () {
	if (window.__rvQuiz) { return; } window.__rvQuiz = 1;
	var G = 'gryffondor', R = 'serdaigle', S = 'serpentard', P = 'poufsouffle', QB = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
	(function () { var q = document.querySelector('script[src*="revelio.js"]'); if (q) { QB = q.getAttribute('src').replace(/revelio\.js.*$/, ''); } })();
	var Q = [
		{ t: 'Aube ou crépuscule ?', bin: 1, o: [['Aube', 'Tout commence', [G, P], 'dawn'], ['Crépuscule', 'Tout se révèle', [R, S], 'dusk']] },
		{ t: 'Forêt ou rivière ?', bin: 1, o: [['Forêt', 'Sentiers perdus et mystères', [G, S], 'forest'], ['Rivière', 'Courant calme et reflets', [R, P], 'river']] },
		{ t: 'Lune ou étoiles ?', bin: 1, o: [['Lune', 'Discrète, elle règle les marées', [S, P], 'moon'], ['Étoiles', 'Innombrables, elles guident', [R, G], 'stars']] },
		{ t: 'Un couloir du château se sépare en quatre portes. Laquelle pousses-tu ?', o: [['Celle d’où montent des cris et des bruits de bataille.', [G]], ['Celle qui porte une inscription que personne n’a su traduire.', [R]], ['Celle qui est entrouverte, comme si on t’attendait.', [S]], ['Celle d’où s’échappe une odeur de pain chaud et de rires.', [P]]] },
		{ t: 'Lequel de ces reproches te blesserait le plus ?', o: [['« Tu as eu peur. »', [G]], ['« Tu n’as rien compris. »', [R]], ['« Tu n’es personne. »', [S]], ['« Tu as laissé tomber les tiens. »', [P]]] },
		{ t: 'Un ami te cache un secret dangereux. Que fais-tu ?', o: [['Je l’affronte sur-le-champ : on réglera ça ensemble.', [G]], ['Je cherche d’abord à comprendre ce qui se joue vraiment.', [R]], ['Je me tais, et je prépare discrètement un plan pour le protéger.', [S]], ['Je reste à ses côtés, quoi qu’il arrive.', [P]]] },
		{ t: 'Un objet ensorcelé t’est offert. Lequel choisis-tu ?', o: [['Une épée qui ne s’émousse jamais.', [G]], ['Un livre qui répond à toutes les questions.', [R]], ['Un miroir qui révèle les intentions de chacun.', [S]], ['Un jardin où tout pousse, même en hiver.', [P]]] },
		{ t: 'On t’accorde un seul vœu. Lequel formules-tu ?', o: [['Un exploit dont on se souviendra longtemps.', [G]], ['La réponse à la question qui me ronge.', [R]], ['Une place là où se prennent les décisions.', [S]], ['Que ceux que j’aime soient en sécurité.', [P]]] },
		{ t: 'Un rival a triché pour te battre devant tout le monde. Ta réaction ?', o: [['Je le lui dis en face, devant tous.', [G]], ['Je réunis les preuves avant d’ouvrir la bouche.', [R]], ['Je le laisse gagner, et je m’en souviens longtemps.', [S]], ['Je défends mon équipe : la victoire passe après.', [P]]] },
		{ t: 'Un soir sans cours, où te trouve-t-on ?', o: [['Dehors, là où il y a du risque et du vent.', [G]], ['À la bibliothèque, un livre interdit sous le bras.', [R]], ['Dans un coin d’où je vois tout sans être vu.', [S]], ['Dans la salle commune, autour d’une table pleine.', [P]]] }
	];
	var HC = { gryffondor: '#d65a6b', serdaigle: '#6fb0cf', serpentard: '#5fc4a0', poufsouffle: '#d9b650' };
	/* Choixpeau IA : actif seulement si l'adresse du service est définie (window.RV_CHOIXPEAU_URL, dans overall_header). */
	var CHX = String(window.RV_CHOIXPEAU_URL || '').replace(/\/+$/, '');
	function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
	function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function mount() {
		var root = document.getElementById('rv-quiz'); if (!root || root.getAttribute('data-rv')) { return; } root.setAttribute('data-rv', '1');
		var ud = window._userdata || {}, st = { i: -1, sc: { gryffondor: 0, serdaigle: 0, serpentard: 0, poufsouffle: 0 }, rep: [], ai: null, name: (ud.user_id > 0 && ud.username) ? ud.username : '' };
		var useAI = !!CHX && ud.user_id > 0;
		document.body.classList.add('rv-qzpage');
		if (!document.getElementById('rv-qzbar')) { var qb = document.createElement('div'); qb.id = 'rv-qzbar'; qb.innerHTML = '<a class="qb-logo" href="/"><svg width="22" height="26" viewBox="0 0 22 26" fill="none" stroke="#d9b36a" stroke-width="1.4" aria-hidden="true"><path d="M11 1 21 22H1z"></path><circle cx="11" cy="16" r="5"></circle><path d="M11 1v21"></path></svg><span>Bienvenue sur <b>Revelio</b></span></a><nav><a href="/h5-guidebook">Guidebook</a><a href="/groups">Groupes</a><a class="on" href="/h4-">Le Choixpeau</a><a href="/memberlist">Registre</a></nav>'; document.body.insertBefore(qb, document.body.firstChild); }
		var stage = document.createElement('div'); stage.className = 'rv-qzstage'; stage.style.setProperty('--bg', 'url(' + QB + 'img/lieux/bibliotheque.jpg)');
		var motes = '', mi; for (mi = 0; mi < 18; mi++) { motes += '<i style="left:' + Math.round(Math.random() * 100) + '%;width:' + (2 + Math.round(Math.random() * 3)) + 'px;height:' + (2 + Math.round(Math.random() * 3)) + 'px;animation-delay:-' + (Math.random() * 14).toFixed(1) + 's;animation-duration:' + (9 + Math.random() * 9).toFixed(1) + 's"></i>'; }
		stage.innerHTML = '<div class="qz-motes">' + motes + '</div>'; if (window.RVMusic) { var mbt = window.RVMusic.button(); mbt.className += ' qz-music'; stage.appendChild(mbt); }
		var box = document.createElement('div'); box.className = 'rv-quiz'; stage.appendChild(box); root.appendChild(stage);
		function swap(html, cls) { stage.classList.toggle('wide', /qz2-wide/.test(cls || '')); box.className = 'rv-quiz out'; setTimeout(function () { box.className = 'rv-quiz in ' + (cls || ''); box.innerHTML = html; bind(); }, 320); }
		var REA = ['Hmm… intéressant.', 'Ah, je vois…', 'Voilà qui en dit long.', 'Oh, tiens, tiens…', 'Curieux… très curieux.', 'Je note, je note…'], INT = ['Voyons voir… une première question.'];
		if (!document.getElementById('rv-imfell')) { var lkf = document.createElement('link'); lkf.id = 'rv-imfell'; lkf.rel = 'stylesheet'; lkf.href = 'https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap'; document.head.appendChild(lkf); }
		function hatBlk(txt, big) { var R = window.RVHat; return '<div class="qz-hatw' + (big ? ' big' : '') + '"><div class="qz-hat">' + (R ? R.face('neu1') : '') + '</div><div class="qz-sub">' + txt + '</div></div>'; }
		function speak(mood, ms) { var R = window.RVHat, e = box.querySelector('.qz-hat'); if (!R || !e) { return; } R.talk(e, R.M[mood]); if (ms) { setTimeout(function () { if (e.isConnected !== false) { R.idle(e, R.IDLE[mood]); } }, ms); } }
		function dots() { var s = ''; for (var k = 0; k < Q.length; k++) { s += '<i class="' + (k < st.i ? 'd' : k === st.i ? 'n' : '') + '"></i>'; } return '<div class="qz-dots">' + s + '</div>'; }
		var STEPS = ['Les dix questions', 'Parle-moi de toi', 'La délibération', 'Le verdict'];
		function stepper(n) { return '<div class="qz2-steps">' + STEPS.map(function (t, k) { var c = k + 1 < n ? 'd' : (k + 1 === n ? 'n' : ''); return (k ? '<span class="ln"></span>' : '') + '<span class="st ' + c + '"><i>' + (k + 1 < n ? '✓' : (k + 1)) + '</i><em>' + t + '</em></span>'; }).join('') + '</div>'; }
		var HTAG = { gryffondor: 'Ceux qui n’attendent pas la permission.', serdaigle: 'Ceux qui veulent comprendre.', serpentard: 'Ceux qui jouent la longue partie.', poufsouffle: 'Ceux qui tiennent parole.' };
		var FACS = { 'corps enseignant': { n: 'Corps enseignant', c: '#b07a4a', i: 'Poudlard-4-maisons.png', t: 'Le personnel de l’Université.' }, 'ministere': { n: 'Ministère', c: '#8fa3b8', i: 'Ministere-de-la-Magie.png', t: 'Aurors, juristes, fonctionnaires.' }, 'sorciers': { n: 'Sorciers', c: '#d9b36a', i: 'sor.png', t: 'Le monde magique, au quotidien.' }, 'serpentcendres': { n: 'Serpentcendres', c: '#8a74b0', i: 'mag.png', t: 'Les clandestins de l’ombre.' }, 'sans pouvoirs magiques': { n: 'Sans pouvoirs magiques', c: '#ffa57d', i: 'mol.png', t: 'Moldus et Cracmols.' } };
		function intro() {
			st.i = -1; st.sc = { gryffondor: 0, serdaigle: 0, serpentard: 0, poufsouffle: 0 }; st.rep = []; st.ai = null; st.aiErr = '';
			setTimeout(function () { speak('warm', 2600); }, 360); swap(hatBlk('Approche, jeune sorcier… Je t’attendais.', 1) + '<div class="qz-eye">Le Choixpeau magique</div><h2>Quelle est ta <em>maison</em> ?</h2><p class="qz-p">Dix questions, pas de bonne réponse. Réponds avec ton instinct : le Choixpeau écoute ce que tu es vraiment.</p>' +
				'<div class="qz-crests">' + ['Gryffondor', 'Serdaigle', 'Serpentard', 'Poufsouffle'].map(function (n) { return '<img alt="' + n + '" src="' + QB + 'img/ecussons/' + n + '.png">'; }).join('') + '</div><label class="qz-lab">Ton nom de sorcier<input id="qz-n" type="text" maxlength="60" placeholder="Prénom Nom" value="' + esc(st.name) + '"></label><button type="button" class="qz-go" data-a="start">Commencer</button>', 'qz-intro');
		}
		function ask() {
			var q = Q[st.i], opts = q.bin ? q.o : shuf(q.o), rea = st.i === 0 ? INT[0] : REA[Math.floor(Math.random() * REA.length)];
			var pr = ''; for (var kk = 0; kk < Q.length; kk++) { pr += '<i class="' + (kk < st.i ? 'd' : kk === st.i ? 'n' : '') + '"></i>'; }
			var h = (useAI ? stepper(1) : '') + '<div class="qz2-grid qz2-askg"><div class="qz2-left"><div class="qz2-bubble">' + rea + '</div><div class="qz2-hatst"><i class="r1"></i><i class="r2"></i><div class="qz-hat">' + (window.RVHat ? window.RVHat.face('neu1') : '') + '</div></div></div>' +
				'<div class="qz2-panel"><div class="qz2-eyeb">Question ' + (st.i + 1) + ' sur ' + Q.length + '</div><div class="qz2-prog">' + pr + '</div><h3 class="qz2-h1 qz2-q">' + esc(q.t) + '</h3><div class="qz2-rule"></div>';
			if (q.bin) { h += '<div class="qz-bin">' + opts.map(function (o, k) { return '<button type="button" class="qz-b ' + o[3] + '" data-k="' + k + '"><b>' + o[0] + '</b><span>' + o[1] + '</span></button>'; }).join('') + '</div>'; }
			else { h += '<div class="qz-opts">' + opts.map(function (o, k) { return '<button type="button" class="qz-o" data-k="' + k + '"><span class="qz-num">' + 'ABCDEFG'.charAt(k) + '</span><span class="qz-ot">' + o[0] + '</span></button>'; }).join('') + '</div>'; }
			h += '<div class="qz2-hint">' + (q.bin ? 'Choisis sans réfléchir : c’est l’image qui parle.' : 'Pas de bonne réponse : choisis la première qui te vient.') + '</div></div></div>';
			q._cur = opts; swap(h, (q.bin ? 'qz-q qz-isbin' : 'qz-q') + ' qz2-wide'); setTimeout(function () { speak(['warm', 'sly', 'warm', 'think'][Math.floor(Math.random() * 4)], 1700); }, 360);
		}
		function pick(k) {
			var q = Q[st.i], o = q._cur[k], hs = q.bin ? o[2] : o[1], w = q.bin ? 1 : 2; hs.forEach(function (x) { st.sc[x] += w; });
			st.rep.push({ q: q.t, a: q.bin ? o[0] + ' (' + o[1] + ')' : o[0] });
			st.i++; if (st.i < Q.length) { ask(); } else if (useAI) { libre(); } else { verdict(); }
		}
		/* Étape facultative : le membre parle de lui, puis le Choixpeau IA lit le tout. */
		function libre() {
			setTimeout(function () { speak('warm', 2200); }, 360);
			swap(stepper(2) + '<div class="qz2-grid"><div class="qz2-left"><div class="qz2-bubble">Avant de trancher… parle-moi de toi, si tu le veux.</div><div class="qz2-hatst"><i class="r1"></i><i class="r2"></i><div class="qz-hat">' + (window.RVHat ? window.RVHat.face('neu1') : '') + '</div></div></div><div class="qz2-panel"><div class="qz2-eyeb">Le Choixpeau t’écoute</div><h3 class="qz2-h1">Qui es-tu, au fond ?</h3><div class="qz2-rule"></div><p class="qz2-intro">Ton caractère, ce que tu veux, ce que tu crains, ce que tu caches. Quelques lignes suffisent ; tu peux aussi laisser vide : le Choixpeau lira alors tes réponses aux dix questions.</p>' +
				'<div class="qz2-who"><span>Ton personnage sera</span><div class="qz2-seg" id="qz-seg"><button type="button" class="on" data-a="prof" data-v="etudiant">Un étudiant</button><button type="button" data-a="prof" data-v="autre">Autre : professeur, Ministère…</button></div></div><input type="hidden" id="qz-prof" value="etudiant">' +
				'<textarea id="qz-libre" class="qz2-area" rows="6" maxlength="3000" placeholder="Je suis…" aria-label="Parle-moi de toi"></textarea><div class="qz2-cnt"><span>Facultatif</span><span><b id="qz-cnt">0</b> / 3 000 caractères</span></div>' +
				'<div class="qz2-act"><button type="button" class="qz-go" data-a="ai">Laisser le Choixpeau lire</button><span>Trois consultations par jour.<br>Le verdict n’engage à rien.</span></div></div></div>', 'qz-q qz2-wide qz2-libre');
			setTimeout(function () { var t = box.querySelector('#qz-libre'), c = box.querySelector('#qz-cnt'); if (t && c) { t.oninput = function () { c.textContent = t.value.length; }; } }, 700);
		}
		function demander(texte, profil) {
			var CR = [['gryffondor', 'Gryffondor', 'le courage'], ['serdaigle', 'Serdaigle', 'le savoir'], ['serpentard', 'Serpentard', 'l’ambition'], ['poufsouffle', 'Poufsouffle', 'la patience']];
			var thr = '<svg class="qz2-thr" viewBox="0 0 860 470" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="qzg" x1="0" x2="1"><stop offset="0" stop-color="#d9b36a" stop-opacity=".7"></stop><stop offset="1" stop-color="#d9b36a" stop-opacity="0"></stop></linearGradient></defs><ellipse cx="430" cy="250" rx="400" ry="190" fill="none" stroke="rgba(217,179,106,.16)" stroke-dasharray="3 9"></ellipse>' + [[110, 110], [750, 110], [110, 390], [750, 390]].map(function (p, k) { return '<line class="l' + k + '" x1="430" y1="235" x2="' + p[0] + '" y2="' + p[1] + '" stroke="url(#qzg)" stroke-dasharray="2 7"></line>'; }).join('') + '</svg>';
			swap(stepper(3) + '<div class="qz2-orb">' + thr + '<div class="qz2-halo"></div>' + CR.map(function (z, k) { return '<div class="o o' + k + '" style="--hc:' + HC[z[0]] + '"><i></i><img alt="" src="' + QB + 'img/ecussons/' + z[1] + '.png"><b>' + z[1] + '</b><span>' + z[2] + '</span></div>'; }).join('') + '<div class="qz-hat">' + (window.RVHat ? window.RVHat.face('che1') : '') + '</div></div><div class="qz-eye">Le Choixpeau délibère</div><div class="qz-sub qz2-dsub">Hmm… voyons ce que tu caches…</div><div class="qz-dotsw"><i></i><i></i><i></i></div>', 'qz-w qz2-wide');
			var L = ['Hmm… voyons ce que tu caches…', 'Difficile, très difficile…', 'Je crois que je tiens ma réponse.'], k = 0, fini = false;
			function tick() { var sub = box.querySelector('.qz2-dsub'); if (!fini && sub) { sub.textContent = L[k % 3]; k++; setTimeout(tick, 2200); } }
			setTimeout(function () { var R = window.RVHat, e = box.querySelector('.qz-hat'); if (R && e) { R.idle(e, R.IDLE.warm); } }, 400);
			setTimeout(tick, 2200);
			var x = new XMLHttpRequest(); x.open('POST', CHX + '/repartition'); x.setRequestHeader('Content-Type', 'application/json'); x.timeout = 90000;
			x.onload = function () {
				fini = true; var d = null; try { d = JSON.parse(x.responseText); } catch (e) { }
				var hk = d && d.maison ? norm(d.maison) : '';
				if (x.status === 200 && HC[hk]) { st.ai = d; ceremonie(hk); }
				else { st.aiErr = (d && d.erreur) || 'Le Choixpeau est muet pour le moment.'; verdict(); }
			};
			x.onerror = x.ontimeout = function () { fini = true; st.aiErr = 'Le Choixpeau est muet pour le moment.'; verdict(); };
			x.send(JSON.stringify({ user_id: ud.user_id, username: st.name || ud.username, profil: profil, reponses: st.rep, texte: texte }));
		}
		function norm(s) { s = String(s || '').toLowerCase(); return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; }
		function ceremonie(h) { if (window.RVHat) { window.RVHat.play({ name: st.name || 'jeune sorcier', house: h }, function () { result(h); }); } else { result(h); } }
		function verdict() {
			var mx = Math.max.apply(null, Object.keys(st.sc).map(function (k) { return st.sc[k]; })), top = Object.keys(st.sc).filter(function (k) { return st.sc[k] === mx; }), h = top[Math.floor(Math.random() * top.length)];
			swap(hatBlk('Hmm…', 1) + '<div class="qz-eye">Le Choixpeau délibère</div>', 'qz-w'); var MO = ['think', 'stern', 'warm'];
			var L = ['Hmm… difficile, très difficile…', 'Du courage, de la ruse… non, pas seulement…', 'Je crois que je tiens ma réponse.'], k = 0, sub = null;
			function tick() { sub = box.querySelector('.qz-sub'); if (sub && k < L.length) { speak(MO[k]); sub.textContent = L[k++]; setTimeout(tick, 1500); } }
			setTimeout(tick, 700);
			setTimeout(function () { if (window.RVHat) { window.RVHat.play({ name: st.name || 'jeune sorcier', house: h }, function () { result(h); }); } else { result(h); } }, 5400);
		}
		function result(h) {
			var I = window.RVHat ? window.RVHat.houses[h] : { n: h, tag: '' }, total = Object.keys(st.sc).reduce(function (a, k) { return a + st.sc[k]; }, 0) || 1;
			if (st.ai) {
				var A = st.ai, alt = norm(A.maison_hesitee), hasAlt = HC[alt] && alt !== h, altN = hasAlt && window.RVHat ? window.RVHat.houses[alt].n : '', fa = (A.faction && norm(A.faction) !== 'aucune') ? FACS[norm(A.faction)] : null;
				var col = fa ? fa.c : HC[h], crest = QB + 'img/ecussons/' + (fa ? fa.i : I.n + '.png'), nm = esc(st.name || 'Toi');
				var hero = '<div class="qz2-hero" style="--c:' + col + '"><div class="qz2-rays"></div><div class="qz2-glow"></div><img class="qz2-crest" alt="" src="' + crest + '"><div class="qz2-lead">' + nm + ' · ' + (fa ? 'ta place est au' : 'tu irais à') + '</div><div class="qz2-big">' + esc((fa ? fa.n : I.n).toUpperCase()) + '</div><div class="qz2-tag">' + (fa ? fa.t : (HTAG[h] || '')) + '</div></div>';
				var rs = (A.raisons || []).map(function (t) { var p = String(t).split(/\s*:\s*/); return '<div class="qz2-rs"><span class="dm"></span><div>' + (p.length > 1 ? '<b>' + esc(p[0]) + '</b><span>' + esc(p.slice(1).join(': ')) + '</span>' : '<span>' + esc(t) + '</span>') + '</div></div>'; }).join('');
				var sc = A.scores ? Object.keys(HC).map(function (k) { return { k: k, n: window.RVHat ? window.RVHat.houses[k].n : k, v: Math.max(0, Math.min(100, +A.scores[(window.RVHat ? window.RVHat.houses[k].n : k)] || 0)) }; }).sort(function (a, b) { return b.v - a.v; }) : null;
				var aff = sc ? '<div class="qz2-card"><div class="qz-eye">Tes affinités</div>' + sc.map(function (r, i) { return '<div class="qz2-bar' + (i === 0 ? ' win' : '') + '"><span>' + r.n + '</span><div><i style="width:' + r.v + '%;background:' + HC[r.k] + '"></i></div><em>' + r.v + '</em></div>'; }).join('') + '</div>' : '';
				swap(stepper(4) + hero + '<div class="qz-p qz-verdict"><div class="qz2-vl">Verdict du Choixpeau</div><div class="qz-vtxt">' + esc(A.verdict).replace(/\n+/g, '<br>') + '</div><div class="qz-vsig">— le Choixpeau magique</div><img class="qz-cire" alt="" src="' + QB + 'img/cire.png"></div>' +
					(fa ? '<div class="qz2-chip"><img alt="" src="' + QB + 'img/ecussons/' + I.n + '.png"><span><b>Maison d’origine : ' + I.n + '.</b> Autrefois, le Choixpeau t’y aurait envoyé.</span></div>' : (hasAlt ? '<div class="qz2-chip"><img alt="" src="' + QB + 'img/ecussons/' + altN + '.png"><span><b>Le Choixpeau a hésité avec ' + altN + '.</b></span></div>' : '')) +
					(rs ? '<div class="qz2-card"><div class="qz-eye">Ce que le Choixpeau a retenu</div>' + rs + '</div>' : '') + aff +
					'<div class="qz2-note"><b>Un verdict indicatif.</b> La Répartition officielle de ton personnage reste décidée par le staff, selon ta présentation.</div>' +
					'<div class="qz-row"><button type="button" class="qz-go" data-a="copy">Copier mon résultat</button><button type="button" class="qz-go alt" data-a="again">Recommencer</button></div><textarea id="qz-bb" class="qz-bb" readonly rows="2" style="position:absolute;left:-9999px">Verdict du Choixpeau : ' + (fa ? esc(fa.n) + ' (maison : ' + I.n + ')' : I.n) + '</textarea>', 'qz-res qz2-res');
				return;
			}
			var bars = Object.keys(st.sc).map(function (k) { var n = window.RVHat ? window.RVHat.houses[k].n : k; return '<div class="qz-bar"><span>' + n + '</span><div><i style="width:' + Math.round(st.sc[k] / total * 100) + '%;background:' + HC[k] + '"></i></div><em>' + Math.round(st.sc[k] / total * 100) + ' %</em></div>'; }).join('');
			swap('<div class="qz-eye" style="color:' + HC[h] + '">Résultat du quiz</div><h2 style="--hc:' + HC[h] + '">' + esc(st.name || 'Toi') + ', tu irais à <em style="color:' + HC[h] + '">' + I.n + '</em></h2><p class="qz-p">' + (st.aiErr ? '<small>' + esc(st.aiErr) + ' Voici le résultat du quiz.</small><br>' : '') + I.tag + '<br>Ce quiz t’oriente : la Répartition officielle de ton personnage reste décidée par le staff, selon ta présentation.</p>' + '<div class="qz-bars">' + bars + '</div>' +
				'<div class="qz-row"><button type="button" class="qz-go" data-a="again">Refaire le quiz</button><button type="button" class="qz-go alt" data-a="copy">Copier mon résultat</button></div><textarea id="qz-bb" class="qz-bb" readonly rows="2">Quiz du Choixpeau : ' + I.n + '</textarea>', 'qz-res');
		}
		function bind() {
			var L = box.querySelectorAll('button'), i;
			for (i = 0; i < L.length; i++) {
				L[i].onclick = function () {
					var a = this.getAttribute('data-a'), k = this.getAttribute('data-k');
					if (a === 'start') { var n = box.querySelector('#qz-n'); st.name = n ? n.value.replace(/^\s+|\s+$/g, '') : ''; st.i = 0; ask(); }
					else if (a === 'again') { intro(); }
					else if (a === 'prof') { var sg = box.querySelectorAll('#qz-seg button'), q2; for (q2 = 0; q2 < sg.length; q2++) { sg[q2].className = ''; } this.className = 'on'; box.querySelector('#qz-prof').value = this.getAttribute('data-v'); }
					else if (a === 'ai') { var t = box.querySelector('#qz-libre'); var pf = box.querySelector('#qz-prof'); demander(t ? t.value.replace(/^\s+|\s+$/g, '') : '', pf ? pf.value : 'etudiant'); }
					else if (a === 'copy') { var b = box.querySelector('#qz-bb'); b.select(); try { document.execCommand('copy'); this.textContent = 'Copié !'; } catch (e) { } }
					else if (k !== null) { pick(+k); }
				};
			}
		}
		box.className = 'rv-quiz'; intro();
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 100); }); } else { setTimeout(mount, 100); }
})();


/* ===== REVELIO : musique d'ambiance (lecteur YouTube, activable / désactivable) ===== */
(function () {
	if (window.RVMusic) { return; }
	var VID = '2DobDCA26HA', P = null, ready = false, want = false, btns = [], loading = false;
	function sync() { var on = want && P && ready; btns.forEach(function (b) { b.className = b.className.replace(/\s*\bon\b/, '') + (want ? ' on' : ''); b.setAttribute('aria-pressed', want ? 'true' : 'false'); b.title = want ? 'Couper la musique' : 'Activer la musique'; }); }
	function load() {
		if (loading) { return; } loading = true;
		var d = document.createElement('div'); d.style.cssText = 'position:fixed;left:-20px;bottom:0;width:2px;height:2px;overflow:hidden;opacity:.01;pointer-events:none'; d.innerHTML = '<div id="rv-yt"></div>'; document.body.appendChild(d);
		var prev = window.onYouTubeIframeAPIReady;
		window.onYouTubeIframeAPIReady = function () {
			if (prev) { try { prev(); } catch (e) { } }
			P = new YT.Player('rv-yt', { width: '2', height: '2', videoId: VID, playerVars: { controls: 0, loop: 1, playlist: VID, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1 }, events: {
				onReady: function () { ready = true; try { P.setVolume(35); } catch (e) { } if (want) { P.playVideo(); } sync(); },
				onStateChange: function (e) { if (e.data === 0 && want) { P.playVideo(); } },
				onError: function () { want = false; sync(); }
			} });
		};
		if (window.YT && window.YT.Player) { window.onYouTubeIframeAPIReady(); } else { var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); }
	}
	function toggle() {
		want = !want; try { sessionStorage.setItem('rv_mus', want ? '1' : '0'); } catch (e) { }
		if (want) { if (!P) { load(); } else if (ready) { P.playVideo(); } } else if (P && ready) { P.pauseVideo(); }
		sync();
	}
	function button() {
		var b = document.createElement('button'); b.type = 'button'; b.className = 'rv-mus'; b.innerHTML = '<span class="mu-eq"><i></i><i></i><i></i><i></i></span><span class="mu-t">Musique</span>';
		b.onclick = toggle; btns.push(b); sync(); return b;
	}
	window.RVMusic = { button: button, toggle: toggle };
})();

/* ===== REVELIO : Guidebook (page contenant <div id="rv-guide"></div>) ===== */
(function () {
	'use strict';
	if (window.__rvGuide) { return; } window.__rvGuide = 1;
	var G = [{"n":"I","t":"Le contexte","s":"Grindelwald a gagné","c":"#c9a24f","i":"Nous sommes en 2026, et le monde que tu vas jouer n’est pas celui des livres. En 1945, Gellert Grindelwald a vaincu Albus Dumbledore. Depuis quatre-vingts ans, il gouverne un monde où la magie n’est plus un secret, et toute une génération n’en a connu aucun autre. Nihil occultum : rien ne restera caché.","tl":[["1945","Le Duel","Grindelwald vainc Dumbledore et s’empare de la Baguette de Sureau. Dumbledore disparaît, sans corps ni dernier mot."],["1945-1946","La démonstration","Soins, reconstruction et secours : les sorciers se rendent utiles à des nations épuisées. La bombe atomique donne un poids nouveau à leur argument."],["1946","Le Dévoilement","Le Secret magique est levé. Des accords avec quelques États donnent naissance aux Tuteurs."],["1947-1959","La consolidation","Le Ministère est réorganisé, l’Ordre crée ses accréditations et le Bureau de la Révélation est institué."],["1960-1979","La première génération","L’Année de Service est instituée et Poudlard devient une université. Les premiers étudiants ont grandi sous l’Ordre."],["1980-2000","La normalisation","Les Tuteurs deviennent une profession et le règne s’installe dans la durée. Les premiers doutes apparaissent."],["2026","Aujourd’hui","Quatre-vingts ans après le Duel, une génération entière n’a connu que l’Ordre. C’est ici que commence ton histoire."]],"x":[["Le Duel, 1945","Deux hommes qui s’étaient aimés comme on n’aime qu’une fois se font face, sans témoin. Un éclair visible à des lieues, puis un silence plus lourd encore. Quand il retombe, Grindelwald est debout, la Baguette de Sureau au poing. Du côté de Dumbledore, rien : ni corps, ni baguette brisée, ni dernier mot.","","#d9b36a"],["Le Dévoilement, 1946","Un an plus tard, Grindelwald lève le Secret magique. Il ne conquiert pas le monde par la guerre : il l’obtient par la scène. Devant des nations épuisées par six ans de conflit, et alors que la bombe atomique vient de montrer ce que les hommes peuvent détruire, les sorciers offrent reconstruction, soins et protection. Un monde qui ne pouvait plus refuser.","","#d9b36a"],["L’Ordre","Grindelwald est charmant, éloquent et patient. Il promet à chaque sorcier la place que sa valeur mérite, au sommet d’une élite qui n’a plus à se cacher. L’Ordre fixe la doctrine et distribue la légitimité : être accrédité, c’est exister. Ses réussites sont réelles, ses partisans sincères. Beaucoup y croient, d’autres s’en accommodent, quelques-uns commencent à douter.","","#d9b36a"],["Les institutions","Le Ministère de la Magie administre : lois, justice, permis, services. Les Tuteurs, sorciers accrédités, font l’interface avec les autorités moldues : ils conseillent, coordonnent et peuvent suspendre une décision qui met les sorciers en danger. Le Bureau de la Révélation veille à la transparence promise : il enquête et exige des documents, mais ne condamne pas.","","#d9b36a"],["Le monde dévoilé","Les Moldus savent que la magie existe, mais tout le monde n’entre pas partout. Le Chemin de Traverse, Pré-au-Lard et le Chaudron Baveur sont connus, mais protégés ; le quai 9¾ reste un accès réglementé au Poudlard Express. Le mystère ne tient plus à la dissimulation de la magie, mais aux règles d’accès et à ce que le régime choisit de montrer, ou de classer.","","#d9b36a"],["Et Dumbledore ?","Il a disparu. Mort, captif, caché ? Chaque version a ses partisans, et la seule certitude est que celui qui pourrait répondre ne parle plus. Certains l’attendent encore, sans organisation, avec un espoir têtu.","","#d9b36a"],["Une paix qui a un prix","La paix est réelle, mais elle a des règles. Les sorciers sont tenus en haut de l’échelle et les personnes sans pouvoirs magiques dépendent d’eux. Le Bureau de la Révélation promet la clarté, et décide aussi de ce qui doit rester classé.","","#d9b36a"],["Ton personnage dans ce monde","Rien ne t’impose un camp, et personne n’est obligé de toucher au grand mystère. Ton personnage peut adhérer, se taire, douter, résister ou espionner. Il peut aussi simplement vivre sa vie d’étudiant, de fonctionnaire, de commerçant ou de Tuteur.","","#d9b36a"]]},{"n":"II","t":"Le monde au quotidien","s":"Ce que quatre-vingts ans ont changé","c":"#d9a05a","i":"Quatre-vingts ans après le Duel, le monde sorcier n’a plus rien d’une société cachée. Il a ses habitudes, ses fêtes, ses journaux et ses modes. Voici ce qu’un étudiant de 2026 tient pour évident, et qu’un sorcier de 1944 aurait pris pour de la folie.","tl":[],"x":[["Vivre au grand jour","La magie se voit, mais elle s’encadre. Chaque sorcier porte son accréditation et sa baguette est enregistrée. On peut lancer un sort dans la rue, sauf dans les zones où l’Ordre l’interdit. Les Moldus ont appris à ne plus sursauter, et les enfants de sorciers grandissent dans des quartiers où l’on croise les deux mondes.","","#d9b36a"],["Le calendrier de l’Ordre","Deux dates sont devenues des rendez-vous nationaux : le Jour du Dévoilement, célébré en grande pompe, et la Nuit du Duel, que beaucoup passent en silence. Les fêtes anciennes sont restées : Samain, le solstice d’hiver, Beltane.","","#d9b36a"],["La presse et les ondes","La Gazette du sorcier est un quotidien reconnu, que l’Ordre lit de près. Le Chicaneur survit en marge, toléré et lu sous le manteau. À la radio, la Sorcière Radio Réseau accompagne les trajets et les soirées. Sur le forum, la Gazette de REVELIO raconte la vie de l’université.","","#d9b36a"],["Les arts et le sport","Le Quidditch est devenu un sport de stade, retransmis dans les deux mondes. Les tableaux animés, les concerts enchantés et le théâtre de la Révélation font salle comble. Après 1946, on a vu apparaître des modes mixtes : séries, chansons et mode vestimentaire empruntent désormais aux deux univers.","","#d9b36a"],["L’argent","Le gallion est la monnaie du monde sorcier. Gringotts tient les comptes et le change avec les devises moldues. À l’université, on le gagne par ses exploits et on le dépense à Pré-au-Lard.","","#d9b36a"],["Les mots de l’Ordre","La devise « Nihil occultum » orne les édifices officiels. Dans les administrations, on se salue d’un « À la lumière », et l’on répond de même. Beaucoup y voient un simple rituel, certains une façon de se reconnaître.","","#d9b36a"],["Sorciers et personnes sans pouvoirs","Les familles mixtes sont devenues courantes, et les Tuteurs servent d’intermédiaires. Les anciennes insultes sont proscrites par le Bureau de la Révélation, mais elles n’ont pas disparu des conversations privées. La cohabitation est réelle, et les tensions aussi.","","#d9b36a"],["Ce qu’on ne dit pas","Personne ne parle publiquement de Dumbledore, ni de ceux qui l’attendent encore. On évite de poser des questions sur les dossiers classés. À REVELIO, ces silences font partie du jeu.","","#d9b36a"]]},{"n":"III","t":"L’université","s":"Ouverte dès 18 ans","c":"#6fb0cf","i":"Sous l’Ordre, Poudlard est devenu une université. On n’y entre plus enfant, mais en adulte, et on y vit autant qu’on y apprend.","tl":[],"x":[["De l’école à l’université","Le château est le même, mais ses habitants ont changé : des étudiants, des enseignants, des rivalités et des amitiés d’adultes. Ses murs sont plus anciens que n’importe quel pouvoir, et gardent des passages que nul décret ne connaît.","","#d9b36a"],["L’Année de Service","À 17 ans, chaque jeune sorcier accomplit une Année de Service avant de pouvoir prétendre à l’université.","","#d9b36a"],["Entrer à Poudlard","L’université ouvre ses portes à partir de 18 ans, et l’accès est large : la plupart des candidats entrent. Les cursus prestigieux et les postes de pouvoir, eux, sont sélectifs. À son arrivée, chaque étudiant passe sous le Choixpeau pour être réparti dans l’une des quatre maisons.","","#d9b36a"],["Les niveaux de 1 à 7","Sept années d’études. Le niveau 1 à 7 est une progression : il mesure l’avancée de ton personnage, pas son âge. On parle d’« année » comme dans toute université.","","#d9b36a"],["Les préfets et le personnel","Les préfets sont des étudiants. Le personnel (direction, enseignants, gardiens) forme une faction à part, avec son propre écusson.","","#d9b36a"]]},{"n":"IV","t":"Les maisons","s":"Quatre maisons, un choix","c":"#d65a6b","i":"La Répartition est conservée pour tous. Ta maison donne sa couleur à ton profil, son blason à ta fiche et ses valeurs à ton personnage.","tl":[],"x":[["Gryffondor","Courage et audace. Le lion des braves, du rouge et de l’or.","Gryffondor","#d65a6b"],["Serpentard","Ambition et ruse. Le serpent des ambitieux, du vert et de l’argent.","Serpentard","#5fc4a0"],["Serdaigle","Sagesse et savoir. L’aigle des érudits, du bleu et du bronze.","Serdaigle","#6fb0cf"],["Poufsouffle","Loyauté et travail. Le blaireau des fidèles, du jaune et du noir.","Poufsouffle","#d9b650"]]},{"n":"V","t":"Les factions","s":"Cinq factions","c":"#8f94e0","i":"En plus de sa maison, un personnage appartient à une faction. Chacune a son écusson, sa couleur et son rôle dans le monde.","tl":[],"x":[["Personnel de Poudlard","Direction, enseignants et gardiens. Les quatre maisons réunies sous le « H » de l’université, en marron.","Poudlard-4-maisons","#c98a52"],["Ministère de la Magie","Aurors, administration et justice. Le « M » orné, la baguette et la balance, en bleu-violet.","Ministere-de-la-Magie","#8f94e0"],["Sorciers","La communauté magique au sens large. Deux baguettes croisées sur un grimoire ouvert, en bleu acier.","sor","#8fb0d8"],["Mages noirs","Mangemorts et adeptes des arts interdits. Crâne, serpent et ronces, en gris acier.","mag","#aeb6c2"],["Personnes sans pouvoirs magiques","Moldus et Cracmols. Une clé, une baguette brisée et un balai cassé, en brun-or.","mol","#c9a24f"]]},{"n":"VI","t":"Où jouer","s":"Les grands lieux du jeu","c":"#5fc4a0","i":"Le forum est organisé en lieux, du plus grand au plus précis. Une salle, une boutique ou un couloir sont des prophéties ouvertes dans l’espace concerné. Une carte interactive te permet de te repérer et de choisir où jouer.","tl":[],"x":[["Le Quai 9¾","Le point de départ : arrivées, présentations et premières rencontres.","","#d9b36a"],["Le Choixpeau magique","La Répartition de chaque nouvel étudiant.","","#d9b36a"],["Poudlard","Le cœur de la vie universitaire. Le château est découpé en grandes zones : l’aile sud et son horloge, le Grand Escalier, le Grand Hall et le rez-de-chaussée, l’annexe de la bibliothèque, l’aile du Beffroi, l’aile d’Astronomie, et les abords du château.","","#d9b36a"],["Les lieux de vie","Les dortoirs de chaque maison, la salle des préfets, la salle des professeurs et les toilettes abandonnées de Mimi Geignarde ont chacun leur espace. Les salles de cours, les couloirs et les passages secrets sont regroupés à part.","","#d9b36a"],["Pré-au-Lard","Boutiques et ruelles : l’escapade préférée des étudiants, et un lieu de rencontre pour les adultes.","","#d9b36a"],["Le Monde des sorciers","Tout ce qui se passe hors de l’université : hameaux, villes et campagnes, pour que le jeu ne se résume pas à elle.","","#d9b36a"],["La carte interactive","Un clic sur un lieu de la carte t’emmène directement dans son espace. Explorer toute la carte débloque des hauts faits.","","#d9b36a"],["Le Chaudron Baveur et La Pensine","","","#d9b36a"]]},{"n":"VII","t":"Ton personnage","s":"La fiche technique","c":"#d9b650","i":"Créer un personnage, c’est choisir qui il est, puis remplir sa fiche technique. Il a au moins 18 ans à son entrée.","tl":[],"x":[["Choisir sa maison et sa faction","La maison vient de la Répartition. La faction décrit sa place dans le monde.","","#d9b36a"],["Choisir son niveau","De 1 à 7. Un niveau plus élevé donne accès à plus de sorts et de hauts faits.","","#d9b36a"],["Les sortilèges","Les sorts de ton personnage sont rangés dans le grimoire de sa fiche technique. Retrouve le catalogue complet : les types de sorts, les neuf catégories et l’effet de chaque sortilège.","","#d9b650","/h6-guidebook-sorts-et-sortileges"],["Les gallions","Le gallion est à la fois l’expérience et la monnaie de REVELIO. Tu en gagnes en jouant, et tu les dépenses pour progresser ou acheter.","","#d9b36a"],["Faire valider sa fiche","","","#d9b36a"]]},{"n":"VIII","t":"Le karma","s":"Une jauge de lumière et d’ombre","c":"#8fb0d8","i":"Chaque personnage a un karma. Il se lit d’un coup d’œil sur une jauge, dans le profil et sous chacun de ses hiboux.","tl":[],"x":[["Lire la jauge","La jauge indique où se place ton personnage entre lumière et ombre. Elle bouge avec ses actes en RP.","","#d9b36a"],["Comment il évolue","","","#d9b36a"],["À quoi ça sert","","","#d9b36a"]]},{"n":"IX","t":"Les hauts faits","s":"Des objectifs à débloquer","c":"#c98a52","i":"Les hauts faits récompensent ce que ton personnage vit et ce que tu fais sur le forum : écrire, explorer le monde, réussir des épreuves, marquer ta maison.","tl":[],"x":[["Quatre raretés","Un haut fait est commun, rare, épique ou légendaire. La rareté se lit à sa couleur.","","#d9b36a"],["Automatiques ou validés par le staff","Certains se débloquent tout seuls : nombre de hiboux écrits, ancienneté sur le forum, maison et groupe. Les autres sont validés par le staff, qui les inscrit sur ton profil.","","#d9b36a"],["Des exemples","Envoyer son premier hibou, écrire 250 hiboux, jouer dans les six ailes du château, remporter un duel, ou être choisi comme plume du mois.","","#d9b36a"],["Explorer le monde","Une catégorie est dédiée à l’exploration : château, Pré-au-Lard, forêt, hameaux. Certains hauts faits restent secrets jusqu’à leur obtention.","","#d9b36a"],["Maître de Poudlard","Le haut fait ultime, obtenu en réunissant tous les autres.","","#d9b36a"],["La page dédiée","Retrouve la liste complète et ta progression sur la page des hauts faits, accessible depuis le menu.","","#d9b36a"]]},{"n":"X","t":"Le parler de REVELIO","s":"Les mots du forum","c":"#e0b87a","i":"Sur REVELIO, on parle la langue du monde que l’on joue. Quelques mots à connaître, un ton à adopter, et le jeu y gagne en cohérence.","tl":[],"x":[["Pourquoi REVELIO ?","Revelio est le sortilège qui révèle ce qui était caché, et c’est la devise de l’Ordre : « Nihil occultum ». Le forum porte ce nom comme un clin d’œil : ici, tout se révèle, de la vérité d’un personnage aux secrets d’un château.","","#d9b36a"],["Le lexique","Un message est un hibou. Un sujet est une prophétie. La messagerie privée est ta volière. L’inscription passe par le Choixpeau. Ta fiche est la fiche technique, tes exploits sont des hauts faits, et le gallion est à la fois ton expérience et ta monnaie.","","#d9b36a"],["Écrire en RP","On écrit un français soigné, au passé ou au présent, à la troisième personne ou à la première, selon ce qui te convient. Un hibou raconte un moment, pas un chapitre entier.","","#d9b36a"],["Se saluer et s’adresser","Entre étudiants, on se tutoie. On vouvoie le personnel, les représentants du Ministère et les personnes que l’on ne connaît pas encore. On dit « Professeur », « Madame » ou « Monsieur », et les lettres officielles se terminent par « Nihil occultum ».","","#d9b36a"],["Jurons et exclamations","On jure par Merlin, par Morgane ou par la barbe de Merlin. Les jurons du monde réel restent dehors : ils briseraient l’ambiance.","","#d9b36a"],["Hors prophétie","Quand tu sors du RP, signale-le entre parenthèses ou avec la mention « HRP ». On ne mélange pas ce que dit ton personnage et ce que tu penses.","","#d9b36a"]]},{"n":"XI","t":"Prophéties et hiboux","s":"Écrire en RP","c":"#aeb6c2","i":"Le vocabulaire du forum est celui de la magie : on écrit des hiboux, dans des prophéties.","tl":[],"x":[["Une prophétie","Une prophétie est un sujet de RP. Tu peux en entamer une ou rejoindre celle d’un autre personnage.","","#d9b36a"],["Un hibou","Chaque réponse est un hibou. Ton profil garde la liste de tes hiboux et des prophéties où tu apparais.","","#d9b36a"],["Les hiboux privés","Les hiboux privés sont les messages entre membres. Ils partent et arrivent par ta volière.","","#d9b36a"]]},{"n":"XII","t":"Les règles","s":"Vivre ensemble","c":"#c9a24f","i":"Quelques règles simples pour que le jeu reste agréable pour tous. À lire avant ta première prophétie.","tl":[],"x":[["Règles générales","","","#d9b36a"],["Règles du RP","","","#d9b36a"],["Modération et sanctions","","","#d9b36a"]]}];
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
	function mount() {
		var host = document.getElementById('rv-guide'); if (!host) { return; }
		var sc = document.querySelector('script[src*="revelio.js"]'), base = sc ? sc.getAttribute('src').replace(/revelio\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
		var cur = 0, m = /ch=(\d+)/.exec(location.hash); if (m) { cur = Math.max(0, Math.min(G.length - 1, parseInt(m[1], 10) - 1)); }
		function draw(go) {
			var c = G[cur], h = '<div class="gd" style="--l:' + c.c + '">';
			h += '<div class="gd-crumb">Guidebook · <b>Chapitre ' + c.n + '</b></div><div class="gd-wrap"><aside class="gd-side"><h2>Guidebook</h2><nav class="gd-nav">';
			G.forEach(function (x, k) { h += '<button type="button" class="gd-nb' + (k === cur ? ' on' : '') + '" data-k="' + k + '" style="--c:' + x.c + '"><em>' + x.n + '</em><span>' + esc(x.t) + '</span></button>'; });
			h += '</nav></aside><article class="gd-main"><div class="gd-kind">Chapitre ' + c.n + '</div><h1>' + esc(c.t) + '</h1><p class="gd-sub">' + esc(c.s) + '</p><div class="gd-rule"></div><p class="gd-intro">' + esc(c.i) + '</p>';
			if (c.tl.length) { h += '<div class="gd-tl">'; c.tl.forEach(function (t) { h += '<div class="gd-tli"><div class="gd-tly">' + esc(t[0]) + '</div><div class="gd-tlm"><i></i></div><div class="gd-tlt"><h4>' + esc(t[1]) + '</h4><p>' + esc(t[2]) + '</p></div></div>'; }); h += '</div>'; }
			c.x.forEach(function (z) {
				h += '<section class="gd-sec" style="--s:' + (z[3] || c.c) + '">' + (z[2] ? '<div class="gd-img"><img src="' + base + 'img/ecussons/' + z[2] + '.png" alt=""></div>' : '') + '<div class="gd-t"><h3>' + esc(z[0]) + '</h3>' + (z[1] ? '<p>' + esc(z[1]) + '</p>' : '<p class="gd-soon">Cette section sera bientôt complétée.</p>') + (z[4] ? '<a class="gd-go" href="' + z[4] + '">Ouvrir le catalogue</a>' : '') + '</div></section>';
			});
			h += '<div class="gd-pager">' + (cur > 0 ? '<button type="button" class="gd-pg" data-k="' + (cur - 1) + '"><small>Chapitre précédent</small><span>' + esc(G[cur - 1].t) + '</span></button>' : '<span></span>') + (cur < G.length - 1 ? '<button type="button" class="gd-pg nx" data-k="' + (cur + 1) + '"><small>Chapitre suivant</small><span>' + esc(G[cur + 1].t) + '</span></button>' : '') + '</div></article></div></div>';
			host.innerHTML = h;
			Array.prototype.forEach.call(host.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { cur = parseInt(b.getAttribute('data-k'), 10); try { history.replaceState(null, '', '#ch=' + (cur + 1)); } catch (e) { } draw(true); }; });
			if (go) { var t = host.getBoundingClientRect().top + window.pageYOffset - 20; window.scrollTo(0, Math.max(0, t)); }
		}
		draw(false);
	}
	setTimeout(mount, 60);
})();

/* ===== REVELIO : Guidebook · Sorts et sortilèges (page contenant <div id="rv-sorts"></div>) ===== */
(function () {
	'use strict';
	if (window.__rvSorts) { return; } window.__rvSorts = 1;
	var D = {"total":118,"v":[{"nm":"Qu’est-ce qu’un sort ?","hd":"Les sorts","ct":"5","c":"#c9a24f","kd":"Chapitre","t":"Les sorts","s":"Une magie maîtrisée","i":"Tout ce qui se fait avec une baguette passe par un sort. Avant d’entrer dans le détail des sortilèges, voici ce qu’il faut savoir sur les sorts en général.","p":[["01","Qu’est-ce qu’un sort ?","Un sort est une manifestation maîtrisée de la magie qui agit sur le monde de façon surnaturelle. Il peut faire apparaître ou disparaître un objet, le transformer, le faire léviter ou agir, et servir au combat pour stupéfier ou protéger. Le faire s’appelle lancer un sort, ou faire de la magie."],["02","Le lancer","En général, on fait un mouvement de baguette précis en prononçant une incantation. Quatre choses comptent : le mouvement, l’incantation, la concentration et l’intention. Si l’une est fausse, le sort échoue ou se retourne contre son lanceur. Les incantations sont le plus souvent latines, comme Accio, parfois anglaises, comme Stupéfix en version française. Certains sorts apparaissent comme un jet de lumière, qui peut rater, être esquivé ou bloqué par un objet ou un autre sort. Les sorciers expérimentés savent aussi lancer un sort sans parler, ou sans baguette, mais c’est bien plus difficile et enseigné en général en sixième année."],["03","Puissance et difficulté","La qualité et la durée d’un sort dépendent de l’énergie produite et de la façon dont le lanceur la transmet. Elle progresse avec l’entraînement et se perd quand on néglige la pratique. Certains sorts sont simples, comme la lévitation ou la transformation d’une allumette en aiguille, et un enfant peut les maîtriser. D’autres, comme le Patronus ou la Métamorphose humaine, donnent du mal même à des sorciers adultes."],["04","Durée et séquelles","La plupart des sorts sont temporaires. Expelliarmus agit en un instant, Stupefy et Petrificus Totalus s’estompent tout seuls, et un contre-sort peut arrêter un effet durable. Un sort s’arrête en général à la mort de son lanceur, mais certaines malédictions anciennes, comme celles des tombeaux égyptiens, résistent. Même quand l’effet cesse, il peut laisser des séquelles : un puissant sortilège d’Oubliettes, un Impero mal lancé ou un Endoloris prolongé peuvent abîmer l’esprit. Le Sortilège de Mort est irréversible, sauf protection sacrificielle ou Horcruxe."],["05","Inventer un sort","Chaque sort a eu un inventeur. Severus Snape est crédité de Levicorpus et de Sectumsempra, inventés alors qu’il était élève. Créer un sort est dangereux : Pandora Lovegood y a laissé la vie. Un nouveau sort peut aussi en rendre un ancien obsolète. Open Sesame arrachait des portes entières, Portaberto n’en détruisait que la serrure, puis Alohomora a tout remplacé en ouvrant sans rien abîmer."]],"b":"Dans le jeu, un sort se lance dans un hibou de RP.","g":[]},{"nm":"Les types de sorts","hd":"","ct":"9","c":"#6fb0cf","kd":"Chapitre","t":"Les types de sorts","s":"Du plus anodin au plus grave","i":"On range les sorts par famille. Les frontières sont souples : la règle simple est qu’un sortilège change la fonction ou les propriétés d’un objet, et qu’une métamorphose change sa forme.","p":[],"b":"","g":[["Métamorphoses","Changent la forme ou l’apparence. La vraie métamorphose transforme un objet existant (Vera Verto change un animal en gobelet) et la conjuration crée à partir de rien (Avis fait apparaître des oiseaux).","#5fc4a0"],["Sortilèges (enchantements)","Donnent de nouvelles propriétés à une cible ou lui font accomplir une action. Plus le sorcier est expérimenté, plus ils durent. Exemple : Expelliarmus.","#6fb0cf"],["Maléfices mineurs (jinx)","Magie noire mineure : petits désagréments, parfois pour rire. L’effet ne dure que tant que le lanceur garde le contact visuel. Exemple : Impedimenta.","#d9b650"],["Maléfices (hex)","Magie noire modérée, qui gêne beaucoup ou fait un peu de mal. Exemple : Densaugeo, qui fait grandir les dents de la cible.","#c98a52"],["Malédictions (curses)","La magie noire la plus grave, aux effets extrêmes. Les trois sortilèges impardonnables en font partie : Avada Kedavra (Sortilège de Mort), Endoloris et Impero.","#d65a6b"],["Contre-sorts","Inversent ou bloquent un autre sort : contre-jinx, contre-malédictions, contre-sortilèges, détransfigurations. Finite Incantatem est un contre-sort général.","#8f94e0"],["Sorts de soin","Améliorent l’état d’un blessé ou d’un malade. Exemple : Episkey pour les blessures légères.","#5fc4a0"],["Quand les catégories se mêlent","La Pétrification est à la fois magie noire et métamorphose. Melofors est un jinx et une conjuration. Feudeymon peut passer pour une conjuration ou une malédiction.","#aeb6c2"],["Les effets visibles","Un sort prend souvent la forme de lumière, d’étincelles ou d’éclairs colorés : rouge pour Stupéfix, vert pour Avada Kedavra. D’autres, comme Accio ou Silencio, ne montrent rien. Harry l’a remarqué : bangs et fumée sont plus souvent la marque de la maladresse que de l’expérience.","#8fb0d8"]]},{"nm":"Les sortilèges","hd":"Les sortilèges","ct":"4","c":"#c9a24f","kd":"Chapitre","t":"Les sortilèges","s":"Ajouter des propriétés à ce qui existe","i":"Les sortilèges sont l’une des grandes branches de la magie. Ils sont enseignés à l’université et servent autant au combat qu’à la vie de tous les jours.","p":[["01","Qu’est-ce qu’un sortilège ?","Un sortilège ajoute ou modifie les propriétés d’un objet ou d’un être vivant, ou l’action qu’il accomplit. La Métamorphose, elle, change ce qu’il est. Les sortilèges sont plus souples et laissent plus de place à l’invention : c’est pourquoi les sorciers en créent plus facilement de nouveaux. Un objet marqué durablement par un sortilège est dit ensorcelé. On parle parfois de sortilèges noirs pour les maléfices et les malédictions."],["02","Bien le lancer","Tout repose sur trois choses : la concentration, un geste de baguette précis et une incantation bien prononcée. Un sort mal lancé peut échouer, ou se retourner contre son auteur. Même bien lancé, il reste dangereux si on ignore ce qu’il fait : Harry en a fait l’amère expérience avec Sectumsempra. Un sortilège s’éteint le plus souvent à la mort de son lanceur, mais certains objets ensorcelés, comme les Vifs d’or ou les Scrutoscopes, gardent leur magie. Et chaque sortilège peut avoir son contre-sort, comme l’Anti-Alohomora."],["03","Ce qu’ils ne peuvent pas faire","On ne ramène pas les morts : la nécromancie est une branche ratée de la magie, et seuls des cadavres peuvent être animés, comme les Inferi. L’amour ne se fabrique pas : les envoûtements ne provoquent qu’une infatuation. Une âme ne se duplique pas. Et plus on touche aux lois fondamentales de la magie, plus les conséquences sont terribles, comme pour un Horcruxe. Voyager dans le temps de plus de cinq heures reste très risqué."],["04","Les apprendre","Les Sortilèges sont une matière obligatoire pendant les cinq premières années à Poudlard, puis facultative en fin de cursus pour qui a eu une bonne note aux B.U.S.E. Les cours sont surtout pratiques et vont des sorts simples, comme Lumos ou la lévitation, aux plus avancés. Un professeur de la matière estimait qu’on progresse mieux quand on s’amuse : les sorts difficiles deviennent plus faciles quand on en fait un jeu."]],"b":"Les sortilèges de ton personnage sont rangés dans le grimoire de sa fiche technique, par catégorie. Chaque sort a un niveau de maîtrise de 1 à 3.","g":[]},{"nm":"Mouvement et objets","hd":"Catalogue","ct":"14","c":"#6fb0cf","kd":"Catalogue","t":"Mouvement et objets","s":"14 sortilèges","i":"Attirer, repousser, soulever, déplacer : les sorts qui font bouger les choses et les gens.","p":[],"b":"","g":[["Accio (Sortilège d’Attraction)","Attire à soi un objet éloigné.","#6fb0cf"],["Depulso","Repousse objets ou créatures loin du lanceur.","#6fb0cf"],["Wingardium Leviosa","Fait voler ou léviter un objet.","#6fb0cf"],["Locomotor","Soulève une cible et la déplace dans toutes les directions.","#6fb0cf"],["Ascendio","Propulse le lanceur vers le haut.","#6fb0cf"],["Arresto Momentum","Ralentit un objet en mouvement.","#6fb0cf"],["Piertotum Locomotor","Anime un objet.","#6fb0cf"],["Carpe Retractum","Crée une corde de lumière rétractable.","#6fb0cf"],["Mobiliarbus","Déplace un arbre ou une plante.","#6fb0cf"],["Mobilicorpus","Déplace le corps d’une personne qui ne peut pas marcher.","#6fb0cf"],["Portus","Transforme un objet ordinaire en Portoloin.","#6fb0cf"],["Glisseo","Transforme un escalier en toboggan.","#6fb0cf"],["Failamalle (Pack)","Range des affaires dans une malle sans y toucher.","#6fb0cf"],["Sortilège de Placement","Pose un objet à l’endroit voulu sans que personne ne le touche.","#6fb0cf"]]},{"nm":"Ouverture et destruction","hd":"","ct":"15","c":"#d9b650","kd":"Catalogue","t":"Ouverture et destruction","s":"15 sortilèges","i":"Ouvrir, fermer, couper, faire gonfler ou exploser : les sorts qui agissent sur la matière.","p":[],"b":"","g":[["Alohomora","Déverrouille portes et fenêtres qui ne sont pas protégées par magie.","#d9b650"],["Collaporta (Colloportus)","Verrouille ou scelle une porte.","#d9b650"],["Aberto","Ouvre portes et fenêtres.","#d9b650"],["Cistem Aperio","Fait sauter malles, coffres et caisses.","#d9b650"],["Dissendium","Révèle un passage caché.","#d9b650"],["Portaberto","Fait sauter une serrure.","#d9b650"],["Diffindo","Coupe avec précision.","#d9b650"],["Reducio","Réduit la taille apparente d’un objet.","#d9b650"],["Engorgio","Fait gonfler la cible, jusqu’à l’explosion si on force.","#d9b650"],["Diminuendo","Rétrécit un objet.","#d9b650"],["Bombarda","Provoque une petite explosion.","#d9b650"],["Bombarda Maxima","Provoque une explosion violente.","#d9b650"],["Deprimo","Perce des trous par explosion.","#d9b650"],["Defodio","Creuse la terre ou la pierre.","#d9b650"],["Finestra","Brise une vitre.","#d9b650"]]},{"nm":"Lumière, feu et eau","hd":"","ct":"14","c":"#d65a6b","kd":"Catalogue","t":"Lumière, feu et eau","s":"14 sortilèges","i":"Éclairer, enflammer, éteindre, geler : les sorts des éléments.","p":[],"b":"","g":[["Lumos","Allume le bout de la baguette.","#d65a6b"],["Lumos Maxima","Produit un éclat aveuglant.","#d65a6b"],["Lumos Solem","Crée un faisceau étroit et brillant.","#d65a6b"],["Nox","Éteint la lumière de la baguette.","#d65a6b"],["Incendio","Met le feu à la cible.","#d65a6b"],["Lacarnum Inflamari","Embrase une cape d’une boule de feu.","#d65a6b"],["Flammes bleues","Feu froid qui se propage sur les objets proches.","#d65a6b"],["Aguamenti","Lance un jet d’eau pure.","#d65a6b"],["Aqua Eructo","Fait jaillir de l’eau, d’une fontaine fine à un jet puissant.","#d65a6b"],["Glacius","Invoque de la glace pour éteindre un feu ou refroidir.","#d65a6b"],["Immobulus","Immobilise instantanément la cible.","#d65a6b"],["Vermillious","Lance des étincelles rouges.","#d65a6b"],["Fumos","Crée un nuage de fumée défensif.","#d65a6b"],["Meteolojinx Recanto","Annule les effets d’un sortilège météo.","#d65a6b"]]},{"nm":"Son et révélation","hd":"","ct":"12","c":"#5fc4a0","kd":"Catalogue","t":"Son et révélation","s":"12 sortilèges","i":"Amplifier, étouffer, révéler : les sorts de l’invisible et du caché.","p":[],"b":"","g":[["Sonorus","Amplifie une voix ou un son.","#5fc4a0"],["Quietus","Atténue un son.","#5fc4a0"],["Silencio","Réduit la cible au silence pour un temps.","#5fc4a0"],["Assurdiato (Muffliato)","Remplit les oreilles proches d’un bourdonnement.","#5fc4a0"],["Illegibilus","Rend un texte illisible.","#5fc4a0"],["Aparecium","Révèle une encre invisible ou un message caché.","#5fc4a0"],["Revelio","Révèle un objet dissimulé.","#5fc4a0"],["Specialis Revelio","Révèle les sortilèges ou maléfices posés sur un objet.","#5fc4a0"],["Prior Incantato","Révèle le dernier sort lancé par une baguette.","#5fc4a0"],["Homenum Revelio","Révèle une présence humaine à proximité.","#5fc4a0"],["Scarpin’s Revelaspell","Identifie les ingrédients d’une potion.","#5fc4a0"],["Point Me","Oriente la baguette vers le nord.","#5fc4a0"]]},{"nm":"Esprit et émotions","hd":"","ct":"11","c":"#8f94e0","kd":"Catalogue","t":"Esprit et émotions","s":"11 sortilèges","i":"Troubler, effacer, apaiser, faire rire : les sorts qui touchent à l’esprit.","p":[],"b":"","g":[["Stupéfix (Stupefy)","Assomme la cible et stoppe un objet en mouvement.","#8f94e0"],["Confundo (Sortilège de Confusion)","Embrouille une personne ou ensorcelle un objet.","#8f94e0"],["Oubliettes (Obliviate)","Efface des souvenirs.","#8f94e0"],["Fausse mémoire","Implante un souvenir qui n’a jamais existé.","#8f94e0"],["Legilimens (Sortilège de legilimancie)","Lit les souvenirs, les émotions et les pensées de la cible.","#8f94e0"],["Sortilège de Bonne Humeur","Rend joyeux. En excès, il provoque un fou rire incontrôlable.","#8f94e0"],["Enchantements d’envoûtement","Émoussent les sens et provoquent une infatuation.","#8f94e0"],["Spero Patronum (Expecto Patronum)","Invoque un gardien argenté qui repousse les Détraqueurs.","#8f94e0"],["Riddikulus","Change un Épouvantard en quelque chose de comique.","#8f94e0"],["Rictusempra","Provoque un fou rire chez la victime.","#8f94e0"],["Tarantallegra","Fait danser les jambes de la victime malgré elle.","#8f94e0"]]},{"nm":"Défense et protection","hd":"","ct":"10","c":"#c98a52","kd":"Catalogue","t":"Défense et protection","s":"10 sortilèges","i":"Boucliers, désarmement et barrières : ce qui protège un sorcier de ses ennemis.","p":[],"b":"","g":[["Protego","Dresse un bouclier invisible autour d’une personne ou d’une zone.","#c98a52"],["Protego Duo","Protège des attaques physiques et magiques.","#c98a52"],["Protego Maxima","Bouclier plus puissant.","#c98a52"],["Protego Horribilis","Protège une vaste zone contre une magie très noire.","#c98a52"],["Protego Totalum","Défend une zone sur la durée.","#c98a52"],["Fianto Duri","Renforce les sorts de bouclier.","#c98a52"],["Repello Inimicum","Avec Protego Maxima, forme une barrière presque infranchissable.","#c98a52"],["Cave Inimicum","Tient les ennemis à distance.","#c98a52"],["Expelliarmus (Sortilège de Désarmement)","Force la victime à lâcher ce qu’elle tient.","#c98a52"],["Arania Exumai","Repousse les araignées, y compris les Acromentules.","#c98a52"]]},{"nm":"Dissimulation et sécurité","hd":"","ct":"13","c":"#aeb6c2","kd":"Catalogue","t":"Dissimulation et sécurité","s":"13 sortilèges","i":"Cacher, alerter, verrouiller : les sorts qui gardent une maison, un lieu ou un secret.","p":[],"b":"","g":[["Fidelitas (Fidelius)","Cache une information dans l’âme du Gardien du Secret.","#aeb6c2"],["Sortilège de Désillusion","Fond la cible dans le décor.","#aeb6c2"],["Sortilège d’Invisibilité","Rend invisible une zone.","#aeb6c2"],["Repello Moldus","Éloigne les Moldus d’un endroit.","#aeb6c2"],["Brouillard du Ministère","Dissimule une zone aux yeux des Moldus.","#aeb6c2"],["Sortilège de Vacarme","Déclenche une alarme stridente quand un intrus entre.","#aeb6c2"],["Anti-Alohomora","Rend une serrure insensible à Alohomora.","#aeb6c2"],["Anti-Transplanage","Empêche de transplaner dans une zone.","#aeb6c2"],["Anti-Triche","Empêche de tricher aux examens.","#aeb6c2"],["Trace","Repère les jeunes sorciers qui font de la magie.","#aeb6c2"],["Sortilège d’Incassabilité","Rend un objet incassable.","#aeb6c2"],["Sortilège d’Imperturbabilité","Pose une barrière magique sur une porte.","#aeb6c2"],["Impossible à localiser","Cache un lieu des cartes.","#aeb6c2"]]},{"nm":"Maison et quotidien","hd":"","ct":"16","c":"#8fb0d8","kd":"Catalogue","t":"Maison et quotidien","s":"16 sortilèges","i":"Nettoyer, réparer, ranger : la magie de tous les jours.","p":[],"b":"","g":[["Récurvite (Scourgify)","Nettoie un objet.","#8fb0d8"],["Tergeo","Aspire liquides, poussière et graisse.","#8fb0d8"],["Skurge","Nettoie l’ectoplasme laissé par les fantômes.","#8fb0d8"],["Sortilège de Remplissage","Remplit un contenant de la boisson qu’il contenait.","#8fb0d8"],["Vaisselle automatique","La vaisselle sale se lave toute seule.","#8fb0d8"],["Chauffe-eau","Chauffe l’eau.","#8fb0d8"],["Molliare","Adoucit une surface, par exemple pour rendre un balai plus confortable.","#8fb0d8"],["Spongify","Rend une surface élastique.","#8fb0d8"],["Duro","Change un objet en pierre.","#8fb0d8"],["Sortilège d’Allègement","Rend les objets lourds plus légers.","#8fb0d8"],["Sortilège de Collage","Fixe un objet en place, de manière réversible.","#8fb0d8"],["Epoximise","Lie deux objets entre eux.","#8fb0d8"],["Reparo","Répare un objet brisé.","#8fb0d8"],["Oculus Reparo","Répare des lunettes.","#8fb0d8"],["Capacious Extremis","Agrandit l’intérieur d’un objet sans changer l’extérieur.","#8fb0d8"],["Deletrius","Désintègre la cible.","#8fb0d8"]]},{"nm":"Balais, nature et divers","hd":"","ct":"13","c":"#c9a24f","kd":"Catalogue","t":"Balais, nature et divers","s":"13 sortilèges","i":"Vol, plantes, créatures et quelques sorts qui ne rentrent nulle part ailleurs.","p":[],"b":"","g":[["Horton-Keitch","Permet aux cavaliers de balai de freiner avec précision.","#c9a24f"],["Sortilège de Freinage","Aide un balai à s’arrêter plus vite.","#c9a24f"],["Sortilège contre les Marche-arrière","Aide un balai rétif à reculer.","#c9a24f"],["Taille-griffes","Coupe les griffes d’un animal, surtout pour soigner les dragons.","#c9a24f"],["Herbivicus","Accélère la pousse des plantes et fait éclore les fleurs.","#c9a24f"],["Croissance des roses","Fait pousser un rosier très vite.","#c9a24f"],["Sortilège de Croissance","Augmente la taille de la cible.","#c9a24f"],["Avis","Invoque une volée d’oiseaux.","#c9a24f"],["Têtenbulle","Entoure la tête d’air pour respirer sous l’eau.","#c9a24f"],["Colovaria","Change la couleur d’un objet ou d’un animal.","#c9a24f"],["Inversion des heures","Remonte le temps jusqu’à cinq heures. Très instable.","#c9a24f"],["Harmonia Nectere Passus","Répare une armoire à disparaître.","#c9a24f"],["Waddiwasi","Projette un objet sur une cible.","#c9a24f"]]}]};
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
	function mount() {
		var host = document.getElementById('rv-sorts'); if (!host) { return; }
		var V = D.v, cur = 0, m = /s=(\d+)/.exec(location.hash); if (m) { cur = Math.max(0, Math.min(V.length - 1, parseInt(m[1], 10) - 1)); }
		function draw(go) {
			var c = V[cur], h = '<div class="sg" style="--l:' + c.c + '"><div class="sg-crumb">Guidebook · Sorts et sortilèges · <b>' + esc(c.nm) + '</b></div><div class="sg-wrap"><aside class="sg-side"><h2>Les sorts</h2><p>' + D.total + ' sortilèges recensés</p><nav class="sg-nav">';
			V.forEach(function (x, k) { if (x.hd) { h += '<div class="sg-nh">' + esc(x.hd) + '</div>'; } h += '<button type="button" class="sg-nb' + (k === cur ? ' on' : '') + '" data-k="' + k + '" style="--c:' + x.c + '"><span>' + esc(x.nm) + '</span><em>' + esc(x.ct) + '</em></button>'; });
			h += '</nav></aside><article class="sg-main"><div class="sg-kind">' + esc(c.kd) + '</div><h1>' + esc(c.t) + '</h1><p class="sg-sub">' + esc(c.s) + '</p><p class="sg-intro">' + esc(c.i) + '</p>';
			c.p.forEach(function (s) { h += '<section class="sg-sec"><div class="sg-num">' + s[0] + '</div><div class="sg-sect"><h3>' + esc(s[1]) + '</h3><p>' + esc(s[2]) + '</p></div></section>'; });
			if (c.b) { h += '<div class="sg-box"><small>Dans REVELIO</small><p>' + esc(c.b) + '</p></div>'; }
			if (c.g.length) { h += '<div class="sg-grid">'; c.g.forEach(function (x) { h += '<div class="sg-ch" style="--c:' + x[2] + '"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }); h += '</div>'; }
			h += '<div class="sg-pager">' + (cur > 0 ? '<button type="button" class="sg-pg" data-k="' + (cur - 1) + '"><small>Précédent</small><span>' + esc(V[cur - 1].nm) + '</span></button>' : '<span></span>') + (cur < V.length - 1 ? '<button type="button" class="sg-pg nx" data-k="' + (cur + 1) + '"><small>Suivant</small><span>' + esc(V[cur + 1].nm) + '</span></button>' : '') + '</div></article></div></div>';
			host.innerHTML = h;
			Array.prototype.forEach.call(host.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { cur = parseInt(b.getAttribute('data-k'), 10); try { history.replaceState(null, '', '#s=' + (cur + 1)); } catch (e) { } draw(true); }; });
			if (go) { window.scrollTo(0, Math.max(0, host.getBoundingClientRect().top + window.pageYOffset - 20)); }
		}
		draw(false);
	}
	setTimeout(mount, 60);
})();

/* ===== REVELIO : La Gazette du sorcier (page contenant <div id="rv-gazette"></div>) ===== */
(function () {
	'use strict';
	if (window.__rvGaz) { return; } window.__rvGaz = 1;
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
	var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
	var TITLES = [['plume', 'Choisi par le staff', 'Plume du mois', 'Le meilleur RP du mois.', '#d9b36a'], ['revelation', 'Choisi par le staff', 'Révélation du mois', 'Le meilleur nouveau venu.', '#6fb0cf'], ['esprit', 'Choisi par le staff', 'Esprit de maison', 'Celui qui fait vivre sa maison.', '#5fc4a0'], ['elu', 'Élu par les membres', 'Élu', 'Le favori de la communauté.', '#8f94e0']];
	var HOUSES = [['Gryffondor', '#d65a6b', 'Gryffondor'], ['Serpentard', '#5fc4a0', 'Serpentard'], ['Serdaigle', '#6fb0cf', 'Serdaigle'], ['Poufsouffle', '#d9b650', 'Poufsouffle']];
	var FACTS = [['Personnel de Poudlard', '#c98a52', 'Poudlard-4-maisons'], ['Ministère de la Magie', '#8f94e0', 'Ministere-de-la-Magie'], ['Sorciers', '#8fb0d8', 'sor'], ['Mages noirs', '#aeb6c2', 'mag'], ['Personnes sans pouvoirs magiques', '#c9a24f', 'mol']];
	var STEPS = [['1', 'Les hiboux', 'Chaque hibou écrit rapporte automatiquement des points à %s de son auteur.'], ['2', 'Les votes', 'Les votes ajoutent eux aussi des points.'], ['3', 'Le rythme', 'Un classement chaque mois, un cumul sur l’année, et une Coupe finalisée à la fin de l’année.']];
	var TROPHY = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20v12a10 10 0 0 1-20 0z"/><path d="M14 10H7v3a8 8 0 0 0 8 8M34 10h7v3a8 8 0 0 1-8 8" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="21" y="26" width="6" height="8"/><path d="M15 42h18l-2-8H17z"/></svg>', ORD = ['1er', '2e', '3e', '4e', '5e'];
	function board(list, label, base, data) {
		var mx = 1, any = false, i; list.forEach(function (x) { var d = data[x[0]] || [0, 0]; if (data[x[0]]) { any = true; } mx = Math.max(mx, d[1] || 0); });
		var rk = list.map(function (x, k) { var d = data[x[0]] || [0, 0]; return { x: x, k: k, a: d[1] || 0, m: d[0] || 0 }; });
		rk.sort(function (p, q) { return (q.a - p.a) || (q.m - p.m) || (p.k - q.k); });
		var h = '<div class="gz-board' + (any ? '' : ' gz-pending') + '"><div class="gz-colh"><div class="gz-rk"></div><div class="sp"></div><div class="gz-hm">' + label + '</div><div class="gz-n">Ce mois</div><div class="gz-n">Année</div></div>';
		rk.forEach(function (r, pos) { var x = r.x, d = data[x[0]], has = !!d; d = d || [0, 0]; h += '<div class="gz-row gz-p' + (pos + 1) + '" style="--l:' + x[1] + '"><div class="gz-rk">' + (pos < 3 ? TROPHY : '') + '<b>' + ORD[pos] + '</b></div><img class="gz-crest" src="' + base + 'img/ecussons/' + x[2] + '.png" alt=""><div class="gz-hm"><div class="gz-hn">' + esc(x[0]) + '</div><div class="gz-bar"><i style="width:' + Math.round(100 * (d[1] || 0) / mx) + '%"></i></div></div><div class="gz-n">' + (has ? d[0] : '—') + '</div><div class="gz-n">' + (has ? d[1] : '—') + '</div></div>'; });
		return h + '</div>';
	}
	function steps(who) { var h = '<aside class="gz-side"><h3>Comment les points arrivent</h3>'; STEPS.forEach(function (s) { h += '<div class="gz-step"><em>' + s[0] + '</em><div><b>' + s[1] + '</b><span>' + esc(s[2].replace('%s', who)) + '</span></div></div>'; }); return h + '</aside>'; }
	function mount() {
		var host = document.getElementById('rv-gazette'); if (!host) { return; }
		var data = {}; try { data = JSON.parse(host.getAttribute('data-gz') || '{}'); } catch (e) { }
		var sc = document.querySelector('script[src*="revelio.js"]'), base = sc ? sc.getAttribute('src').replace(/revelio\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
		if (!document.getElementById('rv-fraktur')) { var lk = document.createElement('link'); lk.id = 'rv-fraktur'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=UnifrakturCook:wght@700&display=swap'; document.head.appendChild(lk); }
		var CR = function (n) { return '<img class="gz-mc" src="' + base + 'img/ecussons/' + n + '.png" alt="">'; }, RN = ['I', 'II', 'III', 'IV', 'V'];
		var SIL = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="34" r="19"/><path d="M12 100c0-30 17-42 38-42s38 12 38 42z"/></svg>';
		var now = new Date(), mois = data.mois || (MOIS[now.getMonth()] + ' ' + now.getFullYear()), L = data.laureats || {};
		var h = '<div class="gz"><div class="gz-wrap"><header class="gz-mast"><div class="gz-meta"><span>Hors RP</span><span>Édition de ' + esc(mois) + '</span><span>Revelio</span></div><div class="gz-title">' + CR('Gryffondor') + '<h1>La Gazette du sorcier</h1>' + CR('Serdaigle') + '</div><p class="gz-tag">Les membres du mois et la Coupe des maisons</p></header>';
		h += '<p class="gz-lead">Chaque mois, le staff distingue trois membres et la communauté en élit un quatrième. Pendant ce temps, les maisons et les factions se disputent chacune leur Coupe.</p>';
		h += '<h2 class="gz-h2"><span class="gz-rn">I</span>Les quatre titres du mois</h2><p class="gz-sub">Trois titres sont décernés par le staff, un par le vote des membres.</p><div class="gz-cards">';
		TITLES.forEach(function (t, ti) { var l = L[t[0]]; h += '<article class="gz-card" style="--l:' + t[4] + '"><div class="gz-num">' + RN[ti] + '</div><div class="gz-port">' + (l && l[3] ? '<img class="gz-ph" src="' + esc(l[3]) + '" alt="" referrerpolicy="no-referrer">' : SIL) + '</div><div class="gz-kind">' + t[1] + '</div><h3>' + t[2] + '</h3><p class="gz-d">' + t[3] + '</p><div class="gz-who"><div class="gz-who-in">' + (l ? '<b>' + esc(l[0]) + '</b>' + (l[1] ? '<span>' + esc(l[1]) + '</span>' : '') + (l[2] ? '<p>' + esc(l[2]) + '</p>' : '') : '<b class="gz-soon">À annoncer</b><span>Le lauréat sera dévoilé dans la prochaine Gazette.</span>') + '</div></div></article>'; });
		h += '</div><div class="gz-vote"><p>Le titre d’Élu se joue au vote : les membres élisent celui qu’ils veulent voir à la une du mois.</p></div>';
		h += '<div class="gz-houses"><h2 class="gz-h2"><span class="gz-rn">II</span>La Coupe des maisons</h2><p class="gz-sub">Le classement est publié chaque mois dans la Gazette. Les mois s’additionnent, et la Coupe est finalisée à la fin de l’année.</p><div class="gz-cup">' + board(HOUSES, 'Maison', base, data.maisons || {}) + steps('la maison') + '</div></div>';
		h += '<div class="gz-fact"><h2 class="gz-h2"><span class="gz-rn">III</span>La Coupe des factions</h2><p class="gz-sub">Les cinq factions s’affrontent selon le même principe : un classement publié chaque mois dans la Gazette, un cumul sur l’année, et une Coupe finalisée à la fin de l’année.</p><div class="gz-cup">' + board(FACTS, 'Faction', base, data.factions || {}) + steps('la faction') + '</div></div>';
		if (data.interview && data.interview.qa && data.interview.qa.length) { h += '<h2 class="gz-h2">L’interview du mois</h2><p class="gz-sub">' + esc(data.interview.qui || '') + '</p><div class="gz-int">'; data.interview.qa.forEach(function (q) { h += '<div class="gz-q"><b>' + esc(q[0]) + '</b><p>' + esc(q[1]) + '</p></div>'; }); h += '</div>'; }
		h += '<h2 class="gz-h2">Le règlement</h2><ul class="gz-rules"><li>Le staff choisit la Plume du mois, la Révélation du mois et l’Esprit de maison.</li><li>Les membres élisent l’Élu du mois.</li></ul><div class="gz-end"><a class="gz-btn" href="' + esc((data.interview && data.interview.url) || '/h7-la-gazette-du-sorcier') + '">Interview de l’Élu<span>→</span></a></div><div class="gz-thanks"><div class="gz-th-t">Merci</div><p>Merci à REVELIO et à chacun de ses membres. Vos hiboux, vos votes et vos personnages font vivre Poudlard chaque jour. Cette Gazette est la vôtre.</p></div></div></div>';
		host.innerHTML = h;
	}
	setTimeout(mount, 60);
})();

/* ===== REVELIO : mise en page des messages de la Gazette (premier mot : « LA GAZETTE DU SORCIER ») ===== */
(function () {
	'use strict';
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
	function GB() { var sc = document.querySelector('script[src*="revelio.js"]'); return sc ? sc.getAttribute('src').replace(/revelio\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/'; }
	var OF_IC = { ANNONCE: '<path d="M4 10v4h3l6 4V6L7 10H4zm12-1.5a4 4 0 010 7M18 6a7.5 7.5 0 010 12"/>', REGLEMENT: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>', GAZETTE: '<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7 9h7M7 13h7"/>', GUIDE: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/>', VOTE: '<path d="M5 12l4 4 10-10M4 20h16"/>' };
	var OF_LB = { ANNONCE: 'Annonce', REGLEMENT: 'Règlement', GAZETTE: 'Gazette', GUIDE: 'Guide', VOTE: 'Vote' };
	var OF_HOUSES = ['Gryffondor', 'Serpentard', 'Serdaigle', 'Poufsouffle'], OF_ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];
	function buildOf(TY, lines, lists, links) {
		var h = '<div class="gp of of-' + TY.toLowerCase() + '"><header class="mast"><div class="emb"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + OF_IC[TY] + '</svg></div><div class="mt"><div class="meta"><span class="kind">' + OF_LB[TY] + '</span><span>Revelio</span></div><h2>' + esc(lines[0]) + '</h2>' + (lines[1] ? '<p class="tag">' + esc(lines[1]) + '</p>' : '') + '</div></header><div class="orn" aria-hidden="true"><i></i><b></b><i></i></div><div class="gp-body">';
		var rest = lines.slice(2), last = rest.length - 1;
		rest.forEach(function (l, k) {
			var m;
			if ((m = /^§L(\d+)§$/.exec(l))) {
				var it = lists[+m[1]].map(function (t) { return t.split(' : '); });
				if (TY === 'ANNONCE') { h += '<dl class="facts">' + it.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x.slice(1).join(' : ')) + '</dd></div>'; }).join('') + '</dl>'; }
				else if (TY === 'REGLEMENT') {
					h += '<ol class="rules">' + it.map(function (x) {
						var t = x.slice(1).join(' : '), tg = '', p = t.indexOf(' // '), w = /^!/.test(x[0]);
						if (p > 0) { tg = '<div class="tags">' + t.slice(p + 4).split(',').map(function (s) { s = s.replace(/^\s+|\s+$/g, ''); var r = /^!/.test(s); return '<i' + (r ? ' class="r"' : '') + '>' + esc(r ? s.slice(1) : s) + '</i>'; }).join('') + '</div>'; t = t.slice(0, p); }
						return '<li' + (w ? ' class="warn"' : '') + '><b>' + (w ? '<em>Conséquence en jeu</em>' : '') + esc(w ? x[0].slice(1) : x[0]) + '</b><span>' + esc(t) + '</span>' + tg + '</li>';
					}).join('') + '</ol>';
				}
				else if (TY === 'GAZETTE') { h += '<ul class="gzl">' + it.map(function (x) { var hs = OF_HOUSES.indexOf(x[2] || ''); return '<li>' + (hs >= 0 ? '<img class="cr" src="' + GB() + 'img/ecussons/' + OF_HOUSES[hs] + '.png" alt="">' : '') + '<span class="rk">' + esc(x[0]) + '</span><span class="dots"></span><b>' + esc(x[1] || '') + '</b></li>'; }).join('') + '</ul>'; }
				else if (TY === 'GUIDE') {
					var st = it.some(function (x) { return /§IMG§/.test(x.join(' : ')); });
					h += '<ul class="idx' + (st ? ' idx-staff' : '') + '">' + it.map(function (x, i) {
						var full = x.join(' : '), im = /\s*§IMG§(\S+)$/.exec(full);
						if (im) {
							full = full.replace(im[0], ''); var p = full.indexOf(' : '), nm = p > 0 ? full.slice(0, p) : full, rest = p > 0 ? full.slice(p + 3) : '', q = rest.indexOf(' | ');
							return '<li class="has-img"><img class="pf" src="' + esc(im[1]) + '" alt=""><div>' + (q > 0 ? '<span class="rl">' + esc(rest.slice(0, q)) + '</span>' : '') + '<b>' + esc(nm) + '</b><span>' + esc(q > 0 ? rest.slice(q + 3) : rest) + '</span></div></li>';
						}
						return '<li><i>' + (OF_ROMAN[i] || i + 1) + '</i><div><b>' + esc(x[0]) + '</b><span>' + esc(x.slice(1).join(' : ')) + '</span></div><em>→</em></li>';
					}).join('') + '</ul>';
				}
				else { h += '<ul class="opts">' + it.map(function (x) { return '<li><span class="rad"></span><div><b>' + esc(x[0]) + '</b><span>' + esc(x.slice(1).join(' : ')) + '</span></div></li>'; }).join('') + '</ul>'; }
			}
			else if ((m = /^§A(\d+)§$/.exec(l))) { var a = links[+m[1]]; h += '<a class="gp-btn" href="' + esc(a[0]) + '">' + esc(a[1]) + '</a>'; }
			else if (/:$/.test(l)) { h += '<h3>' + esc(l.replace(/\s*:$/, '')) + '</h3>'; }
			else if (k === last && k > 0) { h += '<p class="gp-note">' + esc(l) + '</p>'; }
			else { h += '<p>' + esc(l) + '</p>'; }
		});
		if (TY === 'ANNONCE') { h += '<img class="of-seal" src="' + GB() + 'img/cire.png" alt="">'; }
		return h + '</div></div>';
	}
	function build(c) {
		var cl = c.cloneNode(true), lists = [], links = [], i;
		Array.prototype.forEach.call(cl.querySelectorAll('ul,ol'), function (u) { var items = []; Array.prototype.forEach.call(u.querySelectorAll('li'), function (li) { var im = li.querySelector('img'), src = im ? im.getAttribute('src') : ''; if (im) { im.parentNode.removeChild(im); } items.push(li.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') + (src ? ' §IMG§' + src : '')); }); lists.push(items); u.parentNode.replaceChild(document.createTextNode('\n§L' + (lists.length - 1) + '§\n'), u); });
		Array.prototype.forEach.call(cl.querySelectorAll('a[href]'), function (a) { links.push([a.getAttribute('href'), a.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '')]); a.parentNode.replaceChild(document.createTextNode('\n§A' + (links.length - 1) + '§\n'), a); });
		var tmp = document.createElement('div'); tmp.innerHTML = cl.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h\d)>/gi, '\n');
		var lines = (tmp.textContent || '').split('\n').map(function (l) { return l.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }).filter(Boolean);
		var tm = /^\[?\s*(ANNONCE|R[ÈE]GLEMENT|GAZETTE|GUIDE|VOTE)\s*\]?$/i.exec(lines[0] || ''), TY = null;
		if (tm) { TY = tm[1].toUpperCase().replace('È', 'E'); lines = lines.slice(1); }
		else if (!lines.length || (lines[0].toUpperCase() !== 'LA GAZETTE DU SORCIER' && lines[0].toUpperCase() !== 'LE GUIDEBOOK')) { return null; }
		if (!lines.length) { return null; }
		if (TY) { return buildOf(TY, lines, lists, links); }
		var LB = { ANNONCE: 'Annonce', REGLEMENT: 'Règlement', GAZETTE: 'Gazette', GUIDE: 'Guide', VOTE: 'Vote' };
		var h = '<div class="gp' + (TY ? ' of of-' + TY.toLowerCase() : '') + '"><header class="gp-mast"><div class="gp-meta"><span>' + (TY ? LB[TY] : 'Hors RP') + '</span><span>Revelio</span></div><h2>' + esc(lines[0]) + '</h2>' + (lines[1] ? '<p class="gp-tag">' + esc(lines[1]) + '</p>' : '') + '<div class="gp-crests">' + ['Gryffondor', 'Serpentard', 'Serdaigle', 'Poufsouffle'].map(function (n) { return '<img src="' + GB() + 'img/ecussons/' + n + '.png" alt="">'; }).join('') + '</div></header><div class="gp-body">';
		var rest = lines.slice(2), last = rest.length - 1;
		rest.forEach(function (l, k) {
			var m;
			if ((m = /^§L(\d+)§$/.exec(l))) { h += '<div class="gp-cards">'; lists[+m[1]].forEach(function (t) { var p = t.indexOf(' : '), a = p > 0 ? t.slice(0, p) : '', b = p > 0 ? t.slice(p + 3) : t; h += '<div class="gp-card">' + (a ? '<b>' + esc(a) + '</b>' : '') + '<span>' + esc(b) + '</span></div>'; }); h += '</div>'; }
			else if ((m = /^§A(\d+)§$/.exec(l))) { var a = links[+m[1]]; h += '<a class="gp-btn" href="' + esc(a[0]) + '">' + esc(a[1]) + '</a>'; }
			else if (/:$/.test(l)) { h += '<h3>' + esc(l.replace(/\s*:$/, '')) + '</h3>'; }
			else if (k === last && k > 0) { h += '<p class="gp-note">' + esc(l) + '</p>'; }
			else { h += '<p>' + esc(l) + '</p>'; }
		});
		return h + '</div></div>';
	}
	function run() {
		var L = document.querySelectorAll('.post .content:not([data-rvg])'), i;
		for (i = 0; i < L.length; i++) {
			var c = L[i]; c.setAttribute('data-rvg', '1');
			if (!/LA GAZETTE DU SORCIER|LE GUIDEBOOK|^\s*\[?\s*(ANNONCE|R[ÈE]GLEMENT|GAZETTE|GUIDE|VOTE)\s*\]?/i.test(c.textContent || '')) { continue; }
			var html = build(c); if (!html) { continue; }
			var d = document.createElement('div'); d.innerHTML = html; c.style.display = 'none'; c.parentNode.insertBefore(d.firstChild, c);
			var dl = !c.parentNode.querySelector('.of') && /GAZETTE DU/i.test(c.textContent) && /(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+(\d{4})/i.exec(document.title), sp = document.querySelector('.gp-meta span:first-child'); if (sp && dl) { sp.textContent = 'Édition de ' + dl[1].toLowerCase() + ' ' + dl[2]; }
		}
	}
	setTimeout(run, 70);
})();

/* ===== REVELIO : absences et pauses ===== */
(function () {
	if (window.__rvAbs) { return; } window.__rvAbs = 1;
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
	/* 1. badge à côté du nom, d'après le champ de profil « Absence » */
	function badges() {
		var posts = document.querySelectorAll('.post'), i;
		for (i = 0; i < posts.length; i++) {
			var post = posts[i], rows = post.querySelectorAll('.rv-pf'), j, val = '';
			for (j = 0; j < rows.length; j++) {
				var l = rows[j].querySelector('.rv-pfl'), c = rows[j].querySelector('.rv-pfc');
				if (l && /^\s*absence\s*:?\s*$/i.test(l.textContent)) { val = (c ? c.textContent : '').replace(/\s+/g, ' ').trim(); rows[j].style.display = 'none'; }
			}
			if (!val || /^(non|aucune?|présent|-|—)$/i.test(val) || post.querySelector('.rv-absb')) { continue; }
			var host = post.querySelector('.rvb-id') || post.querySelector('.postprofile-name'); if (!host) { continue; }
			var pause = /pause/i.test(val), b = document.createElement('div'); b.className = 'rv-absb ' + (pause ? 'is-pause' : 'is-abs');
			b.innerHTML = '<i></i><b>' + (pause ? 'En pause' : 'Absent') + '</b><span>' + esc(val) + '</span>';
			host.appendChild(b);
		}
	}
	/* 2. message d'absence mis en forme */
	function cards() {
		var cs = document.querySelectorAll('.post .content'), i;
		for (i = 0; i < cs.length; i++) {
			var c = cs[i]; if (c.getAttribute('data-rvabs')) { continue; }
			var t = (c.innerText || '').replace(/\r/g, ''), m = /^\s*(ABSENCE COURTE|PAUSE LONGUE)\s*\n/.exec(t); if (!m) { continue; }
			c.setAttribute('data-rvabs', '1');
			var kind = m[1] === 'PAUSE LONGUE' ? 'pause' : 'abs', lines = t.slice(m[0].length).split('\n'), kv = {}, free = [], k;
			lines.forEach(function (ln) { var x = /^\s*([^:\n]{2,30})\s*:\s*(.+)$/.exec(ln); if (x) { kv[x[1].trim().toLowerCase()] = x[2].trim(); } else if (ln.trim()) { free.push(ln.trim()); } });
			var sc = document.querySelector('script[src*="revelio.js"]'), sb = sc ? sc.getAttribute('src').replace(/revelio\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/';
			var h = '<div class="rv-abc ' + (kind === 'pause' ? 'is-pause' : 'is-abs') + '"><img class="rv-abc-seal" src="' + sb + 'img/cire.png" alt=""><div class="rv-abc-h"><span class="rv-abc-k">' + (kind === 'pause' ? 'Pause longue' : 'Absence courte') + '</span><span class="rv-abc-s">' + (kv['retour'] ? 'Retour prévu · ' + esc(kv['retour']) : '') + '</span></div><div class="rv-abc-b">';
			[['du', 'Depuis le'], ['retour', 'Retour prévu'], ['raison', 'Raison'], ['prophéties', 'Mes prophéties'], ['joignable', 'Joignable']].forEach(function (p) { if (kv[p[0]]) { h += '<div class="rv-abc-r"><em>' + p[1] + '</em><span>' + esc(kv[p[0]]) + '</span></div>'; } });
			h += '</div>' + (free.length ? '<p class="rv-abc-n">' + esc(free.join(' ')) + '</p>' : '') + '</div>';
			c.innerHTML = h;
		}
	}
	/* 1b. vue profil : bandeau + badge d'après la ligne « Absence » */
	function profile() {
		var pv = document.querySelector('.rv-pv'); if (!pv || pv.querySelector('.rv-abp')) { return; }
		var ks = pv.querySelectorAll('.pa-k'), cell = null, i;
		for (i = 0; i < ks.length; i++) { if (/^\s*absence\s*$/i.test(ks[i].textContent)) { cell = ks[i].parentNode; break; } }
		if (!cell) { return; }
		var vEl = cell.querySelector('.pa-v'), val = (vEl ? vEl.textContent : '').replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
		if (!val || /^(non|aucune?|présent|-|—)$/i.test(val)) { cell.style.display = 'none'; return; }
		var pause = /pause/i.test(val); cell.className += ' pa-abs ' + (pause ? 'is-pause' : 'is-abs');
		var body = pv.querySelector('.pa-body'), n = document.createElement('div'); n.className = 'rv-abp ' + (pause ? 'is-pause' : 'is-abs');
		n.innerHTML = '<i></i><div><b>' + (pause ? 'Ce joueur est en pause' : 'Ce joueur est absent') + '</b><span>' + esc(val) + '. Ses réponses peuvent tarder.</span></div><a href="/h8-absences-pauses">Absences &amp; pauses</a>';
		if (body) { body.parentNode.insertBefore(n, body); } else { pv.insertBefore(n, pv.children[1] || null); }
	}
	function run() { try { badges(); cards(); profile(); } catch (e) { } }
	[80, 600, 1600, 3200].forEach(function (d) { setTimeout(run, d); });

	/* 3. page de déclaration (#rv-absence) */
	function mount() {
		var host = document.getElementById('rv-absence'); if (!host) { return; }
		var data = {}; try { data = JSON.parse(host.getAttribute('data-abs') || '{}'); } catch (e) { }
		var S = { kind: 'abs', sort: 0 }, SORTS = ['Mes prophéties continuent sans moi : mon personnage devient un PNJ.', 'Mes prophéties sont mises en attente jusqu’à mon retour.', 'Mon personnage quitte la scène : à mes partenaires de conclure.'];
		var h = '<div class="ab"><div class="ab-wrap"><header class="ab-mast"><div class="ab-eye">Hors RP</div><h1>Absences &amp; pauses</h1><p class="ab-tag">Prévenir, c’est laisser le jeu vivre sans toi.</p></header>';
		h += '<div class="ab-grid"><form class="ab-form" onsubmit="return false"><div class="ab-step"><em>1</em><h2>Ton absence</h2></div><div class="ab-kinds"><button type="button" class="on" data-k="abs"><b>Absence courte</b><span>Quelques jours, tu reviens vite.</span></button><button type="button" data-k="pause"><b>Pause longue</b><span>Plusieurs semaines, avec une date de retour.</span></button></div>';
		h += '<div class="ab-row"><label>Depuis le<input type="date" id="ab-du"></label><label>Retour prévu<input type="date" id="ab-re"></label></div><label class="ab-l">Raison <i>(facultatif)</i><input type="text" id="ab-ra" maxlength="120" placeholder="Examens, voyage, besoin de souffler…"></label>';
		h += '<div class="ab-step"><em>2</em><h2>Tes prophéties</h2></div><div class="ab-sorts">' + SORTS.map(function (s, i) { return '<button type="button"' + (i === 0 ? ' class="on"' : '') + ' data-s="' + i + '">' + s + '</button>'; }).join('') + '</div><label class="ab-l">Joignable pour te prévenir <i>(facultatif)</i><input type="text" id="ab-jo" maxlength="80" placeholder="Beuglante, Discord…"></label><label class="ab-l">Un mot pour tes partenaires <i>(facultatif)</i><input type="text" id="ab-mo" maxlength="160"></label></form>';
		h += '<aside class="ab-out"><div class="ab-step"><em>3</em><h2>Copie et colle</h2></div><div class="ab-box"><div class="ab-bt">Dans ton profil, champ « Absence »</div><code id="ab-p"></code><button type="button" class="ab-cp" data-c="p">Copier</button><a class="ab-go" href="/profile?mode=editprofile" target="_blank" rel="noopener">Ouvrir mon profil</a></div><div class="ab-box"><div class="ab-bt">Le message à poster</div><pre id="ab-m"></pre><button type="button" class="ab-cp" data-c="m">Copier</button>' + (data.url ? '<a class="ab-go" href="' + esc(data.url) + '" target="_blank" rel="noopener">Aller poster</a>' : '') + '</div></aside></div>';
		h += '<section class="ab-rules"><h2>Comment ça marche</h2><div class="ab-cols"><div><b>Absence courte</b><p>Jusqu’à deux semaines. Un message suffit, tes prophéties peuvent continuer sans toi ou attendre.</p></div><div><b>Pause longue</b><p>De deux semaines à trois mois. Indique une date de retour ; à ton retour, retire le mot de ton profil.</p></div><div><b>Sans nouvelles</b><p>Au-delà de trois mois sans signe, le staff te contacte avant de libérer ton personnage.</p></div></div></section></div></div>';
		host.innerHTML = h;
		function fd(v) { if (!v) { return ''; } var p = v.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
		function g(id) { return host.querySelector('#' + id); }
		function upd() {
			var du = fd(g('ab-du').value), re = fd(g('ab-re').value), ra = g('ab-ra').value.trim(), jo = g('ab-jo').value.trim(), mo = g('ab-mo').value.trim(), pause = S.kind === 'pause';
			g('ab-p').textContent = (pause ? 'Pause longue' : 'Absent') + (re ? (pause ? ', retour le ' : ' jusqu’au ') + re : '');
			var m = (pause ? 'PAUSE LONGUE' : 'ABSENCE COURTE') + '\n'; if (du) { m += 'Du : ' + du + '\n'; } if (re) { m += 'Retour : ' + re + '\n'; } if (ra) { m += 'Raison : ' + ra + '\n'; } m += 'Prophéties : ' + SORTS[S.sort] + '\n'; if (jo) { m += 'Joignable : ' + jo + '\n'; } if (mo) { m += mo + '\n'; }
			g('ab-m').textContent = m.replace(/\n$/, '');
		}
		host.addEventListener('click', function (e) {
			var b = e.target.closest('button'); if (!b) { return; }
			if (b.getAttribute('data-k')) { S.kind = b.getAttribute('data-k'); [].forEach.call(host.querySelectorAll('.ab-kinds button'), function (x) { x.classList.toggle('on', x === b); }); upd(); }
			else if (b.getAttribute('data-s')) { S.sort = +b.getAttribute('data-s'); [].forEach.call(host.querySelectorAll('.ab-sorts button'), function (x) { x.classList.toggle('on', x === b); }); upd(); }
			else if (b.getAttribute('data-c')) { var t = g('ab-' + b.getAttribute('data-c')).textContent; var done = function () { b.textContent = 'Copié'; setTimeout(function () { b.textContent = 'Copier'; }, 1600); }; if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, done); } else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) { } document.body.removeChild(ta); done(); } }
		});
		host.addEventListener('input', upd); upd();
	}
	setTimeout(mount, 60);
})();

/* ===== REVELIO : accueil, « Dernier hibou » des catégories (le plus récent, titre complet, losange) ===== */
(function () {
	function norm(s) { var t = String(s || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').toLowerCase(); if (t.normalize) { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } return t.replace(/^[ivx]+\.\s*/, ''); }
	var MO = { jan: 0, fev: 1, mar: 2, avr: 3, mai: 4, jun: 5, jui: 5, juil: 6, aou: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
	function ts(t) {
		var s = norm(t), m = /(\d{1,2})\s+([a-z]+)\.?\s+(\d{4})\s*[-–]?\s*(\d{1,2}):(\d{2})/.exec(s);
		if (m) { var k = m[2].indexOf('juil') === 0 ? 'juil' : m[2].slice(0, 3); return new Date(+m[3], MO[k] === undefined ? 0 : MO[k], +m[1], +m[4], +m[5]).getTime(); }
		var tm = /(\d{1,2}):(\d{2})/.exec(s), d = new Date();
		if (tm && /aujourd/.test(s)) { d.setHours(+tm[1], +tm[2], 0, 0); return d.getTime(); }
		if (tm && /hier/.test(s)) { d.setDate(d.getDate() - 1); d.setHours(+tm[1], +tm[2], 0, 0); return d.getTime(); }
		return 0;
	}
	function read(card) {
		var best = null;
		Array.prototype.forEach.call(card.querySelectorAll('li.row'), function (row) {
			var lp = row.querySelector('dd.lastpost .lastpost-infos'), a = lp ? lp.querySelector('a[href]') : null;
			if (!a) { return; }
			var date = ''; Array.prototype.forEach.call(lp.childNodes, function (n) { if (n.nodeType === 3) { date += n.nodeValue; } });
			date = date.replace(/ /g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\s*\bpar\b\s*$/i, '');
			var st = lp.querySelector('strong'), who = st ? st.textContent.replace(/^\s+|\s+$/g, '') : '';
			var last = lp.querySelector('a.last-post-icon'), t = ts(date);
			if (!best || t > best.t) { best = { t: t, title: a.getAttribute('title') || a.textContent, href: a.getAttribute('href'), who: who, rest: date + (who ? ' · ' + who : '') }; }
		});
		return best;
	}
	function find(name) {
		var cards = document.querySelectorAll('.forabg'), n = norm(name);
		for (var i = 0; i < cards.length; i++) { var t = cards[i].querySelector('.table-title'); if (t && norm(t.textContent) === n) { return cards[i]; } }
		return null;
	}
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
	function box(b) {
		return '<span class="rvx-pl-av"><b>' + esc(b.who ? b.who.charAt(0).toUpperCase() : '✦') + '</b></span><div class="rvx-pl-lt"><small>Dernier hibou</small><a class="rvx-pl-lt-title" href="' + esc(b.href) + '" title="' + esc(b.title) + '">' + esc(b.title.split('|')[0].replace(/\s+$/, '')) + '</a><span>' + esc(b.rest) + '</span></div>';
	}
	function patch() {
		var stage = document.querySelector('.rvx-stage-body');
		if (stage) {
			var h3 = stage.querySelector('h3'), ln = stage.querySelector('.rvx-last');
			if (h3 && ln && ln.getAttribute('data-rvl') !== h3.textContent) {
				var c = find(h3.textContent), b = c ? read(c) : null;
				ln.setAttribute('data-rvl', h3.textContent);
				if (b) { ln.className = 'rvx-last rvx-last-v2'; ln.innerHTML = box(b); }
			}
		}
		Array.prototype.forEach.call(document.querySelectorAll('.rvx-place'), function (pl) {
			if (pl.getAttribute('data-rvl')) { return; }
			var h = pl.querySelector('.rvx-pl-hd h3'), lastBox = pl.querySelector('.rvx-pl-last');
			if (!h || !lastBox) { return; }
			pl.setAttribute('data-rvl', '1');
			var c = find(h.textContent), b = c ? read(c) : null;
			if (b) { lastBox.innerHTML = box(b); }
		});
	}
	function init() {
		var w = document.querySelector('.rvx'); if (!w || w.__rvl) { return; } w.__rvl = 1;
		patch();
		var sb = w.querySelector('.rvx-stage-body');
		if (sb && window.MutationObserver) { new MutationObserver(function () { patch(); }).observe(sb, { childList: true }); }
	}
	function go() { init(); setTimeout(init, 400); setTimeout(init, 1500); }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* Anti-flash : revele la page des que les modules ont passe */
(function () {
	function show() { document.documentElement.classList.add('rv-ready'); }
	function go() { setTimeout(function () { (window.requestAnimationFrame || setTimeout)(show); }, 120); }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
	setTimeout(show, 1800);
})();

/* Hors RP : (Hors RP : ...) en italique devient un encadre */
(function () {
	function run() {
		try {
			var ems = document.querySelectorAll('.postbody .content em, .post .content em, .content i');
			Array.prototype.forEach.call(ems, function (em) {
				if (em.closest && em.closest('.rv-hrp, .gp, .gz, .ab')) { return; }
				var t = (em.textContent || '').replace(/^\s+|\s+$/g, '');
				if (!/^\(\s*(hors\s*rp|hrp)\b/i.test(t) || t.charAt(t.length - 1) !== ')') { return; }
				var inner = em.innerHTML.replace(/^\s*\(\s*/, '').replace(/\s*\)\s*$/, '');
				var d = document.createElement('div');
				d.className = 'rv-hrp';
				d.innerHTML = inner;
				em.parentNode.replaceChild(d, em);
			});
		} catch (e) { }
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* REVELIO — Qui est en ligne (pied de forum) : reconstruit le bloc a partir des donnees natives */
(function () {
	if (window.__rvOn) { return; } window.__rvOn = 1;
	var GROUPS = {
		4: { k: 'gry', n: 'Gryffondor', l: '#d65a6b', t: '#ec8794', house: 1 },
		5: { k: 'ser', n: 'Serpentard', l: '#5fc4a0', t: '#86d6b8', house: 1 },
		6: { k: 'srd', n: 'Serdaigle', l: '#6fb0cf', t: '#9cc7dc', house: 1 },
		7: { k: 'pou', n: 'Poufsouffle', l: '#d9b650', t: '#e8cc7a', house: 1 },
		8: { k: 'per', n: 'Personnel de Poudlard', l: '#c98a52', t: '#e0aa78' },
		9: { k: 'min', n: 'Ministère de la Magie', l: '#8f94e0', t: '#b8bcf2' },
		10: { k: 'sor', n: 'Sorciers', l: '#8fb0d8', t: '#b5cbe8' },
		11: { k: 'mol', n: 'Sans pouvoirs', l: '#c9a24f', t: '#e0c389' },
		12: { k: 'mag', n: 'Mages noirs', l: '#aeb6c2', t: '#d0d6de' }
	};
	var ORDER = [4, 5, 6, 7, 8, 9, 10, 11, 12];
	var BYKEY = {}; ORDER.forEach(function (g) { BYKEY[GROUPS[g].k] = g; });
	var NEUTRAL = '#cfc9ba';
	function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function num(s) { var m = /(\d[\d\s.]*)/.exec(String(s || '')); return m ? parseInt(m[1].replace(/\D/g, ''), 10) : 0; }
	function plural(n, a, b) { return n > 1 ? b : a; }

	/* ---- lecture du bloc natif (deja groupe par maison/faction par le template) ---- */
	function readNative(box) {
		var d = { online: [], crests: {}, legend: [], rec: '', recDate: '', cnt: { total: 0, reg: 0, hid: 0, gst: 0 }, bday: [] };
		var cnt = box.querySelector('.rv-online-count');
		if (cnt) {
			var t = cnt.textContent;
			d.cnt.total = num((/(\d+)\s+utilisateur/i.exec(t) || [])[1]);
			d.cnt.reg = num((/(\d+)\s+enregistr/i.exec(t) || [])[1]);
			d.cnt.hid = num((/(\d+)\s+invisible/i.exec(t) || [])[1]);
			d.cnt.gst = num((/(\d+)\s+invit/i.exec(t) || [])[1]);
		}
		[].forEach.call(box.querySelectorAll('.rv-hcard, .rv-fgrp'), function (c) {
			var m = /rv-(?:hcard|fgrp)-([a-z]{3})\b/.exec(c.className); if (!m) { return; }
			var g = BYKEY[m[1]]; if (!g) { return; }
			var im = c.querySelector('img'); if (im) { d.crests[g] = im.getAttribute('src'); }
			[].forEach.call(c.querySelectorAll('a[href]'), function (a) {
				if (a.classList.contains('rv-chip')) { return; }
				var nm = (a.textContent || '').replace(/^\s+|\s+$/g, ''); if (!nm) { return; }
				d.online.push({ name: nm, href: a.getAttribute('href'), g: g });
			});
		});
		[].forEach.call(box.querySelectorAll('.rv-online-groups a'), function (a) {
			var m = /\/g(\d+)/.exec(a.getAttribute('href') || '');
			d.legend.push({ g: m ? +m[1] : 0, name: (a.textContent || '').replace(/^\s+|\s+$/g, ''), href: a.getAttribute('href') });
		});
		var rc = box.querySelector('.rv-online-record');
		if (rc) { var st = rc.querySelector('strong'); d.rec = st ? st.textContent : ''; d.recDate = (rc.textContent.split(/\bde\s+\d+\s+le\s+/i)[1] || '').replace(/^\s+|\s+$/g, ''); }
		var bd = box.querySelector('.rv-online-bday');
		if (bd) {
			var parts = bd.innerHTML.split(/<br[^>]*>/i), today = '';
			for (var i = 0; i < parts.length; i++) { if (parts[i].replace(/<[^>]*>/g, '').replace(/\s+/g, '')) { today = parts[i]; break; } }
			if (today && !/aucun/i.test(today)) {
				var tmp = document.createElement('div'); tmp.innerHTML = today;
				[].forEach.call(tmp.querySelectorAll('a'), function (a) {
					var nx = a.nextSibling, age = ''; if (!nx && a.parentNode) { nx = a.parentNode.nextSibling; }
					var mm = nx && nx.nodeType === 3 ? /\((\d+)\)/.exec(nx.textContent) : null; if (mm) { age = mm[1]; }
					var sp = a.querySelector('span[style*="color"]'), col = sp ? getComputedStyle(sp).color : '';
					d.bday.push({ name: (a.textContent || '').replace(/^\s+|\s+$/g, ''), href: a.getAttribute('href'), age: age, col: col });
				});
			}
		}
		/* la liste brute est toujours lue : un membre sans carte de maison/faction (ex. sans groupe) y figure quand meme */
		{
			[].forEach.call(box.querySelectorAll('.rv-online-raw a[href]'), function (a) {
				var hr = a.getAttribute('href'), dup = false; d.online.forEach(function (o) { if (o.href === hr) { dup = true; } }); if (dup) { return; }
				var sp = a.querySelector('[class*="group-"]'), gm = sp ? /group-(\d+)/.exec(sp.className) : null, g = gm ? +gm[1] : 0;
				var nm = (a.textContent || '').replace(/^\s+|\s+$/g, ''); if (!nm) { return; }
				if (!GROUPS[g]) { g = 0; }
				d.online.push({ name: nm, href: a.getAttribute('href'), g: g });
			});
		}
		var sc=[].filter.call(document.scripts,function(x){return /RevelioForum@/.test(x.src);})[0], base=sc?sc.src.replace(/\/[^\/]*$/,'')+'/img/ecussons/':'';
		var FN={4:'Gryffondor',5:'Serpentard',6:'Serdaigle',7:'Poufsouffle',8:'Poudlard-4-maisons',9:'Ministere-de-la-Magie',10:'sor',11:'mol',12:'mag'};
		if (base) { ORDER.forEach(function (g) { if (!d.crests[g]) { d.crests[g] = base + FN[g] + '.png'; } }); }
		return d;
	}

	/* ---- liste des membres (/memberlist), pour 24 h, dernier arrive, totaux ---- */
	function parseRows(html) {
		var doc = new DOMParser().parseFromString(html, 'text/html'), out = [];
		[].forEach.call(doc.querySelectorAll('article.mbx-row'), function (r) {
			var a = r.querySelector('.mbx-nm a[href]'); if (!a) { return; }
			var sp = a.querySelector('[class*="group-"]'), gm = sp ? /group-(\d+)/.exec(sp.className) : null;
			var im = r.querySelector('.mbx-av .p img'), src = im ? im.getAttribute('src') : '';
			if (/pp-blank|blank-thumb/.test(src || '')) { src = ''; }
			var ds = r.querySelectorAll('.mbx-d'), joined = '', seen = '';
			[].forEach.call(ds, function (x) { var b = x.querySelector('b'), k = b ? b.textContent : '', v = x.textContent.replace(k, '').replace(/^\s+|\s+$/g, ''); if (/inscrit/i.test(k)) { joined = v; } else if (/vu/i.test(k)) { seen = v; } });
			var nn = r.querySelector('.mbx-n');
			out.push({ name: (a.textContent || '').replace(/^\s+|\s+$/g, ''), href: a.getAttribute('href'), uid: +((/\/u(\d+)/.exec(a.getAttribute('href')) || [])[1] || 0), g: gm ? +gm[1] : 0, av: src, posts: nn ? num(nn.textContent) : 0, joined: joined, seen: seen });
		});
		return out;
	}
	function loadMembers(cb) {
		try { var c = sessionStorage.getItem('rvOnMem'); if (c) { var o = JSON.parse(c); if (o && Date.now() - o.t < 120000) { cb(o.rows); return; } } } catch (e) { }
		var all = [], start = 0;
		function next() {
			var x = new XMLHttpRequest();
			x.open('GET', '/memberlist?mode=lastvisit&order=DESC&start=' + start, true);
			x.onload = function () {
				if (x.status !== 200) { return cb(all.length ? all : null); }
				var rows = []; try { rows = parseRows(x.responseText); } catch (e) { }
				if (!rows.length) { return fin(); }
				var seen = {}; all.forEach(function (r) { seen[r.uid] = 1; });
				var fresh = rows.filter(function (r) { return !seen[r.uid]; });
				if (!fresh.length) { return fin(); }
				all = all.concat(fresh); start += rows.length;
				if (all.length >= 500 || rows.length < 5) { return fin(); }
				next();
			};
			x.onerror = function () { cb(all.length ? all : null); };
			x.send();
		}
		function fin() { try { sessionStorage.setItem('rvOnMem', JSON.stringify({ t: Date.now(), rows: all })); } catch (e) { } cb(all); }
		next();
	}
	function joinedTs(s) { var m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || ''); return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : 0; }

	/* ---- rendu ---- */
	function nameHtml(m, cls) {
		var c = GROUPS[m.g] ? GROUPS[m.g].t : NEUTRAL;
		return '<a href="' + esc(m.href) + '"' + (cls ? ' class="' + cls + '"' : '') + ' style="--t:' + c + '">' + esc(m.name) + '</a>';
	}
	function listHtml(arr) { return arr.map(function (x, i) { return x + (i < arr.length - 1 ? ',' : ''); }).join(' '); }
	function build(box, nat, rows) {
		var now = Date.now(), ids = {}, onl = [];
		/* un compte = une seule entree : cle = identifiant /uN (sinon href, sinon nom), pour ne jamais doubler un membre */
		var keyOf = function (m) { var u = /\/u(\d+)/.exec(m.href || ''); return u ? 'u' + u[1] : (m.href ? 'h' + m.href : 'n' + (m.name || '').toLowerCase()); };
		nat.online.forEach(function (m) { var k = keyOf(m); if (ids[k] || ids['n' + (m.name || '').toLowerCase()]) { return; } ids[k] = 1; ids['n' + (m.name || '').toLowerCase()] = 1; onl.push(m); });
		/* membre en ligne sans classe de groupe dans le bloc natif : on retrouve son groupe via la liste des membres */
		if (rows && rows.length) { onl.forEach(function (m) { if (!GROUPS[m.g]) { var u = /\/u(\d+)/.exec(m.href || ''); rows.forEach(function (r) { if (u && r.uid === +u[1] && GROUPS[r.g]) { m.g = r.g; } }); } }); }
		var day = onl.map(function (m) { return nameHtml(m, ''); }), nDay = onl.length, newest = null, stats = null, bal = null;
		if (rows && rows.length) {
			var ts = rows.map(function (r) { r.ts = window.__rvTs ? window.__rvTs(r.seen) : 0; return r; });
			ts.sort(function (a, b) { return b.ts - a.ts; });
			ts.forEach(function (r) { if (!ids[keyOf(r)] && !ids['n' + (r.name || '').toLowerCase()] && r.ts && now - r.ts < 864e5) { day.push(nameHtml(r, 'off')); nDay++; } });
			var nw = rows.slice().sort(function (a, b) { return (joinedTs(b.joined) - joinedTs(a.joined)) || (b.uid - a.uid); })[0];
			newest = nw;
			var posts = 0; rows.forEach(function (r) { posts += r.posts; });
			stats = { users: rows.length, posts: posts };
			var tot = {}, any = 0; rows.forEach(function (r) { if (GROUPS[r.g]) { tot[r.g] = (tot[r.g] || 0) + 1; any++; } });
			if (any) { bal = tot; }
		}
		var h = '';
		h += '<div class="rvo-rule"><span><i></i><a href="/viewonline" rel="nofollow">Qui est en ligne</a><i></i></span></div>';
		h += '<div class="rvo-main"><section class="rvo-col l"><h3 class="rvo-lb">Ces dernières 24 h <b>' + nDay + '</b></h3>';
		h += '<div class="rvo-names">' + (day.length ? listHtml(day) : '<em>Personne pour l’instant.</em>') + '</div></section>';
		h += '<section class="rvo-core"><div class="rvo-num">' + nat.cnt.total + '</div><h3><span class="d"></span>' + plural(nat.cnt.total, 'Âme vagabonde', 'Âmes vagabondes') + '</h3>';
		h += '<p><b>' + nat.cnt.reg + '</b> ' + plural(nat.cnt.reg, 'enregistré', 'enregistrés') + ' · <b>' + nat.cnt.hid + '</b> ' + plural(nat.cnt.hid, 'invisible', 'invisibles') + ' · <b>' + nat.cnt.gst + '</b> ' + plural(nat.cnt.gst, 'invité', 'invités') + '</p></section>';
		h += '<section class="rvo-col r"><h3 class="rvo-lb">En ligne maintenant <b>' + Math.max(onl.length, nat.cnt.reg) + '</b></h3>';
		h += '<div class="rvo-names on">' + (onl.length ? listHtml(onl.map(function (m) { return nameHtml(m, ''); })) : (nat.cnt.reg ? '<em>Une âme discrète arpente le château.</em>' : '<em>Le château est silencieux.</em>')) + '</div>';
		h += '<div class="rvo-stats">' + (stats ? '<div><b>' + stats.posts + '</b>hiboux envoyés</div><div><b>' + stats.users + '</b>inscrits</div>' : '') + (nat.rec ? '<div><b>' + esc(nat.rec) + '</b>record</div>' : '') + '</div></section></div>';
		/* groupes */
		var cnt = {}; onl.forEach(function (m) { cnt[m.g] = (cnt[m.g] || 0) + 1; });
		h += '<div class="rvo-groups">';
		ORDER.forEach(function (g) {
			var G = GROUPS[g], n = cnt[g] || 0, lg = null; nat.legend.forEach(function (x) { if (x.g === g) { lg = x; } });
			h += '<a href="' + esc(lg ? lg.href : '/g' + g) + '" class="rvo-g' + (n ? ' on' : ' off') + '" style="--l:' + G.l + ';--t:' + G.t + '"><div class="c">' + (nat.crests[g] ? '<img src="' + esc(nat.crests[g]) + '" alt="">' : '') + '<em>' + n + '</em></div><span>' + esc(G.n) + '</span></a>';
		});
		h += '</div>';
		/* équilibre des factions */
		if (bal) {
			var mx = ORDER[0], hmn = 4, i;
			ORDER.forEach(function (g) { if ((bal[g] || 0) > (bal[mx] || 0)) { mx = g; } });
			[4, 5, 6, 7].forEach(function (g) { if ((bal[g] || 0) < (bal[hmn] || 0)) { hmn = g; } });
			var RN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'], tot = 0, rk;
			ORDER.forEach(function (g) { tot += bal[g] || 0; });
			rk = ORDER.slice().sort(function (a, b) { return (bal[b] || 0) - (bal[a] || 0) || ORDER.indexOf(a) - ORDER.indexOf(b); });
			var crest = function (g) { return nat.crests[g] ? '<img src="' + esc(nat.crests[g]) + '" alt="">' : ''; };
			var pl = function (k, cls, ph) {
				var g = rk[k], G = GROUPS[g], n = bal[g] || 0;
				return '<div class="rvo-pl ' + cls + '" style="--l:' + G.l + ';--t:' + G.t + ';--ph:' + ph + 'px"><span class="cr">' + (k === 0 ? '<svg class="cw" width="22" height="16" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true"><path d="M2 16 1 4l6 5 5-7 5 7 6-5-1 12z"/></svg>' : '') + crest(g) + '</span><strong>' + n + '</strong><span>' + esc(G.n) + '</span>' + (g === hmn ? '<em class="rvo-tg">À rejoindre</em>' : '') + '<div class="rvo-pd"><b>' + RN[k] + '</b></div></div>';
			};
			h += '<div class="rvo-bal"><div class="rvo-bh">Équilibre des factions <span>' + ORDER.length + ' factions · ' + tot + ' ' + plural(tot, 'sorcier', 'sorciers') + '</span></div>';
			h += '<div class="rvo-pod">' + pl(1, 'p2', 60) + pl(0, 'p1', 84) + pl(2, 'p3', 44) + '</div><ol class="rvo-rk">';
			for (i = 3; i < rk.length; i++) {
				var g2 = rk[i], G2 = GROUPS[g2], n2 = bal[g2] || 0, mn = g2 === hmn;
				h += '<li class="rvo-r' + (mn ? ' min' : '') + '" style="--l:' + G2.l + ';--t:' + G2.t + ';--h:' + Math.max(6, Math.round(n2 * 100 / Math.max(bal[mx] || 1, 1))) + '%"><i class="n">' + RN[i] + '</i>' + crest(g2) + '<b>' + esc(G2.n) + '</b><span class="tr"><i></i></span><strong>' + n2 + '</strong>' + (mn ? '<em>À rejoindre</em>' : '') + '</li>';
			}
			h += '</ol><div class="rvo-inv" style="--l:' + GROUPS[hmn].l + ';--t:' + GROUPS[hmn].t + '"><span class="hat"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19.5c5-1.5 13-1.5 18 0"/><path d="M6.5 18.5C7.5 12 9.5 7 13.5 3c.5 2.5 1.5 3.5 3 5 1 3.5 1 7 1.5 10.5"/><path d="M7.5 15.5c3 1 6.5 1 9.8 0"/><path d="M11 10.5c.6.6 1.5.6 2.2 0"/></svg></span><div><h5>Le Choixpeau hésite</h5><p><b style="color:' + GROUPS[mx].t + '">' + esc(GROUPS[mx].n) + '</b> règne avec ' + (bal[mx] || 0) + ' ' + plural(bal[mx] || 0, 'sorcier', 'sorciers') + ', tandis que <b style="color:' + GROUPS[hmn].t + '">' + esc(GROUPS[hmn].n) + '</b> n’en compte que ' + (bal[hmn] || 0) + '. Laissez le Choixpeau décider de votre place.</p></div><a href="/h4-quiz-du-choixpeau" class="rvo-cta">Passer le Quiz du Choixpeau<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>';
		}
		/* anniversaire : uniquement le jour J */
		if (nat.bday.length) {
			h += '<div class="rvo-bd"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h16v-8H4z"/><path d="M12 13V8"/><path d="M12 8c-1.5-1-1.5-2.5 0-4 1.5 1.5 1.5 3 0 4z"/></svg></span><div><h4>C’est un grand jour</h4><p>Aujourd’hui, le château fête ';
			h += nat.bday.map(function (b, i) { return '<a href="' + esc(b.href) + '"' + (b.col ? ' style="--t:' + esc(b.col) + '"' : '') + '>' + esc(b.name) + '</a>' + (b.age ? ' <span>(' + esc(b.age) + ' ans)</span>' : '') + (i < nat.bday.length - 2 ? ',' : (i === nat.bday.length - 2 ? ' et' : '.')); }).join(' ');
			h += '</p></div></div>';
		}
		/* dernier arrivé */
		if (newest) {
			var G2 = GROUPS[newest.g], lc = G2 ? G2.l : '#d9b36a', tc = G2 ? G2.t : '#f0d28f';
			h += '<section class="rvo-nw" style="--l:' + lc + ';--t:' + tc + '">';
			if (G2 && nat.crests[newest.g]) { h += '<img class="wm" src="' + esc(nat.crests[newest.g]) + '" alt="">'; }
			h += '<div class="rvo-pt">' + (newest.av ? '<img src="' + esc(newest.av) + '" alt="">' : '<span class="ini">' + esc(newest.name.charAt(0).toUpperCase()) + '</span>') + (G2 && nat.crests[newest.g] ? '<span class="cr"><img src="' + esc(nat.crests[newest.g]) + '" alt=""></span>' : '') + '</div>';
			h += '<div class="rvo-nt"><small>Dernier sorcier arrivé · inscrit le ' + esc(newest.joined) + '</small><h4><a href="' + esc(newest.href) + '">' + esc(newest.name) + '</a></h4><p>' + (G2 ? 'Une nouvelle plume rejoint la maison <b>' + esc(G2.n) + '</b>. Allez à sa rencontre.' : 'Une nouvelle plume entre dans le château. Allez à sa rencontre.') + '</p></div>';
			h += '<a href="/privmsg?mode=post&u=' + newest.uid + '" class="rvo-wl">Lui souhaiter la bienvenue<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></section>';
		}
		h += '<div class="rvo-ft">Actualisé toutes les <b>5 minutes</b></div>';
		var w = document.createElement('section'); w.className = 'rvo block'; w.innerHTML = h;
		return w;
	}

	function run() {
		var box = document.querySelector('.rv-online-box');
		if (!box || box.__rvo) { return true; }
		if (!box.querySelector('.rv-online-count') && !box.querySelector('.rv-hcard')) { return false; }
		box.__rvo = 1;
		var nat; try { nat = readNative(box); } catch (e) { return true; }
		var shown = build(box, nat, null);
		box.parentNode.insertBefore(shown, box); box.classList.add('rvo-off');
		loadMembers(function (rows) {
			if (!rows || !rows.length) { return; }
			try { var w = build(box, nat, rows); shown.parentNode.replaceChild(w, shown); shown = w; } catch (e) { }
		});
		return true;
	}
	function go() {
		if (run()) { return; }
		var n = 0, iv = setInterval(function () { n++; if (run() || n > 30) { clearInterval(iv); } }, 150);
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* REVELIO — page « Qui est en ligne » (/viewonline) */
(function () {
	if (window.__rvVo || !/^\/viewonline\b/.test(location.pathname)) { return; } window.__rvVo = 1;
	var GROUPS = {
		4: { n: 'Gryffondor', l: '#d65a6b', t: '#ec8794', f: 'Gryffondor.png', h: '/g4-gryffondor' },
		5: { n: 'Serpentard', l: '#5fc4a0', t: '#86d6b8', f: 'Serpentard.png', h: '/g5-serpentard' },
		6: { n: 'Serdaigle', l: '#6fb0cf', t: '#9cc7dc', f: 'Serdaigle.png', h: '/g6-serdaigle' },
		7: { n: 'Poufsouffle', l: '#d9b650', t: '#e8cc7a', f: 'Poufsouffle.png', h: '/g7-poufsouffle' },
		8: { n: 'Personnel de Poudlard', l: '#c98a52', t: '#e0aa78', f: 'Poudlard-4-maisons.png', h: '/g8-corps-enseignant' },
		9: { n: 'Ministère de la Magie', l: '#8f94e0', t: '#b8bcf2', f: 'Ministere-de-la-Magie.png', h: '/g9-ministere' },
		10: { n: 'Sorciers', l: '#8fb0d8', t: '#b5cbe8', f: 'sor.png', h: '/g10-sorciers' },
		11: { n: 'Sans pouvoirs', l: '#c9a24f', t: '#e0c389', f: 'mol.png', h: '/g11-sans-pouvoirs-magiques' },
		12: { n: 'Mages noirs', l: '#aeb6c2', t: '#d0d6de', f: 'mag.png', h: '/g12-mage-noirs' }
	};
	var ORDER = [4, 5, 6, 7, 8, 9, 10, 11, 12], NEUTRAL = '#cfc9ba', GOLD = '#d9b36a';
	var BASE = (function () { var s = document.querySelector('script[src*="revelio.js"]'); return s ? s.src.replace(/revelio\.js.*$/, '') + 'img/ecussons/' : ''; })();
	function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function trim(s) { return String(s || '').replace(/^\s+|\s+$/g, ''); }
	function num(s) { var m = /(\d+)/.exec(String(s || '')); return m ? +m[1] : 0; }
	function plural(n, a, b) { return n > 1 ? b : a; }
	function ago(ts) {
		if (!ts) { return ''; }
		var m = Math.max(0, Math.round((Date.now() - ts) / 60000));
		if (m < 1) { return 'à l’instant'; }
		if (m < 60) { return 'il y a ' + m + ' min'; }
		var h = Math.round(m / 60); if (h < 24) { return 'il y a ' + h + ' h'; }
		var d = Math.round(h / 24); return 'il y a ' + d + ' j';
	}
	var FP = '<svg class="fp" viewBox="0 0 26 24" fill="currentColor" aria-hidden="true"><ellipse cx="8" cy="15" rx="3.6" ry="6.2" transform="rotate(-12 8 15)"/><ellipse cx="7" cy="6" rx="2.6" ry="2.8"/><ellipse cx="19" cy="17" rx="3.6" ry="6.2" transform="rotate(12 19 17)"/><ellipse cx="20" cy="8" rx="2.6" ry="2.8"/></svg>';
	var PIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
	var REF = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>';

	/* ---- lecture de la page native ---- */
	function readNative() {
		var h1 = document.querySelector('#main-content h1.page-title'), tb = document.querySelector('#main-content .forumbg table.table1');
		if (!h1 || !tb) { return null; }
		var d = { reg: 0, hid: 0, gst: 0, rows: [], off: [h1] }, p = h1.nextElementSibling;
		var t1 = h1.textContent; d.reg = num((/(\d+)\s+utilisateur[s]?\s+enregistr/i.exec(t1) || [])[1]); d.hid = num((/(\d+)\s+utilisateur[s]?\s+invisible/i.exec(t1) || [])[1]);
		while (p && p.tagName !== 'FORM') {
			if (p.tagName === 'P') { var g = /(\d+)\s+invit/i.exec(p.textContent); if (g) { d.gst = +g[1]; } d.off.push(p); }
			if (p.classList && p.classList.contains('forumbg')) { d.off.push(p); }
			p = p.nextElementSibling;
		}
		[].forEach.call(tb.querySelectorAll('tbody tr'), function (tr) {
			var td = tr.querySelectorAll('td'); if (td.length < 3) { return; }
			var a = td[0].querySelector('a[href]'), sp = td[0].querySelector('[class*="group-"]'), gm = sp ? /group-(\d+)/.exec(sp.className) : null;
			var pl = td[2].querySelector('a[href]');
			d.rows.push({ guest: !a, name: trim(td[0].textContent), href: a ? a.getAttribute('href') : '', g: gm ? +gm[1] : 0, full: trim(td[1].textContent), ts: window.__rvTs ? window.__rvTs(td[1].textContent) : 0, place: trim(td[2].textContent), plink: pl ? pl.getAttribute('href') : '' });
		});
		return d;
	}

	/* ---- /memberlist (24 h) et record (accueil) ---- */
	function parseRows(html) {
		var doc = new DOMParser().parseFromString(html, 'text/html'), out = [];
		[].forEach.call(doc.querySelectorAll('article.mbx-row'), function (r) {
			var a = r.querySelector('.mbx-nm a[href]'); if (!a) { return; }
			var sp = a.querySelector('[class*="group-"]'), gm = sp ? /group-(\d+)/.exec(sp.className) : null, seen = '';
			[].forEach.call(r.querySelectorAll('.mbx-d'), function (x) { var b = x.querySelector('b'), k = b ? b.textContent : '', v = trim(x.textContent.replace(k, '')); if (/vu/i.test(k)) { seen = v; } });
			out.push({ name: trim(a.textContent), href: a.getAttribute('href'), g: gm ? +gm[1] : 0, seen: seen });
		});
		return out;
	}
	function loadMembers(cb) {
		try { var c = sessionStorage.getItem('rvVoMem'); if (c) { var o = JSON.parse(c); if (o && Date.now() - o.t < 120000) { cb(o.rows); return; } } } catch (e) { }
		var all = [], start = 0;
		function fin() { try { sessionStorage.setItem('rvVoMem', JSON.stringify({ t: Date.now(), rows: all })); } catch (e) { } cb(all); }
		function next() {
			var x = new XMLHttpRequest();
			x.open('GET', '/memberlist?mode=lastvisit&order=DESC&start=' + start, true);
			x.onload = function () {
				if (x.status !== 200) { return cb(all.length ? all : null); }
				var rows = []; try { rows = parseRows(x.responseText); } catch (e) { }
				var seen = {}; all.forEach(function (r) { seen[r.href] = 1; });
				var fresh = rows.filter(function (r) { return !seen[r.href]; });
				if (!fresh.length) { return fin(); }
				all = all.concat(fresh); start += rows.length;
				if (all.length >= 500 || rows.length < 5) { return fin(); }
				next();
			};
			x.onerror = function () { cb(all.length ? all : null); };
			x.send();
		}
		next();
	}
	function loadRecord(cb) {
		var x = new XMLHttpRequest(); x.open('GET', '/', true);
		x.onload = function () {
			if (x.status !== 200) { return cb(null); }
			var doc = new DOMParser().parseFromString(x.responseText, 'text/html'), r = doc.querySelector('.rv-online-record'), st = r ? r.querySelector('strong') : null;
			if (!st) { return cb(null); }
			cb({ n: trim(st.textContent), date: trim((r.textContent.split(/\bde\s+\d+\s+le\s+/i)[1] || '')) });
		};
		x.onerror = function () { cb(null); };
		x.send();
	}

	/* ---- rendu ---- */
	function crest(g) { return GROUPS[g] && BASE ? '<img src="' + BASE + GROUPS[g].f + '" alt="">' : ''; }
	function rowHtml(m) {
		var G = GROUPS[m.g], l = G ? G.l : NEUTRAL, t = G ? G.t : NEUTRAL, live = !m.guest;
		var h = '<article class="rvv-row" data-k="' + (m.guest ? 'g' : 'm') + '" style="--l:' + l + ';--t:' + t + '"><div class="rvv-who"><div class="rvv-dm' + (live ? ' live' : ' ghost') + '" aria-hidden="true">' + FP + '</div><div class="rvv-nm">';
		h += m.guest ? '<span class="g">Visiteur de passage</span>' : '<a href="' + esc(m.href) + '">' + esc(m.name) + '</a>';
		h += '<small>' + (G ? crest(m.g) + esc(G.n) : (m.guest ? 'Invité' : '')) + '</small></div></div>';
		h += '<div class="rvv-loc">' + PIN + (m.plink ? '<a href="' + esc(m.plink) + '">' + esc(m.place) + '</a>' : '<em>' + esc(m.place) + '</em>') + '</div>';
		h += '<div class="rvv-t"><small title="' + esc(m.full) + '">' + esc(ago(m.ts) || m.full) + '</small></div></article>';
		return h;
	}
	function render(d, mem, rec) {
		var now = Date.now(), ids = {}, i;
		/* un compte = une seule entree : cle /uN (sinon href, sinon nom) */
		var keyOf = function (m) { var u = /\/u(\d+)/.exec(m.href || ''); return u ? 'u' + u[1] : (m.href ? 'h' + m.href : 'n' + (m.name || '').toLowerCase()); };
		d.rows.forEach(function (m) { if (m.href) { ids[keyOf(m)] = 1; } ids['n' + (m.name || '').toLowerCase()] = 1; });
		var nm = d.rows.filter(function (m) { return !m.guest; }).length, ng = d.rows.length - nm;
		var day = d.rows.filter(function (m) { return !m.guest; }).map(function (m) { return { name: m.name, href: m.href, g: m.g, ts: m.ts }; });
		if (mem) {
			mem.forEach(function (r) { r.ts = window.__rvTs ? window.__rvTs(r.seen) : 0; });
			mem.sort(function (a, b) { return b.ts - a.ts; });
			mem.forEach(function (r) { if (!ids[keyOf(r)] && !ids['n' + (r.name || '').toLowerCase()] && r.ts && now - r.ts < 864e5) { day.push({ name: r.name, href: r.href, g: r.g, ts: r.ts }); } });
		}
		var places = {}, order = [];
		d.rows.forEach(function (m) { var k = m.place || '—'; if (!places[k]) { places[k] = 0; order.push(k); } places[k]++; });
		var total = Math.max(d.rows.length, 1);
		var h = '<div class="rvv-head"><div><div class="rvv-h1">Qui est en ligne</div><p class="rvv-tag">Les sorciers présents dans le château, ces cinq dernières minutes.</p></div>';
		h += '<div class="rvv-stats"><div><b>' + d.reg + '</b>' + plural(d.reg, 'sorcier connecté', 'sorciers connectés') + '</div><div><b>' + d.hid + '</b>' + plural(d.hid, 'invisible', 'invisibles') + '</div><div><b>' + d.gst + '</b>' + plural(d.gst, 'invité', 'invités') + '</div><div><b>' + day.length + '</b>sur 24 h</div></div></div>';
		h += '<div class="rvv-main"><div><div class="rvv-tools"><div class="rvv-seg" role="group" aria-label="Filtrer les présents">';
		h += '<button type="button" class="on" data-f="all" aria-pressed="true">Tous<b>' + d.rows.length + '</b></button><button type="button" data-f="m" aria-pressed="false">Sorciers<b>' + nm + '</b></button><button type="button" data-f="g" aria-pressed="false">Invités<b>' + ng + '</b></button></div>';
		h += '<button type="button" class="rvv-ref">' + REF + 'Actualiser</button></div>';
		h += '<div class="rvv-list"><div class="rvv-cols"><span>Sorcier</span><span>Où se trouve-t-il</span><span>Dernier signe</span></div>';
		h += d.rows.map(rowHtml).join('') + '<div class="rvv-empty" hidden>Personne dans cette catégorie pour l’instant.</div></div>';
		h += '<div class="rvv-note"><span>Ces données sont basées sur les sorciers actifs ces <b>cinq dernières minutes</b>.</span></div></div>';
		h += '<aside class="rvv-side"><section class="rvv-box"><div class="rvv-bt">Où sont-ils ?</div><div class="rvv-rep">';
		order.forEach(function (k) { h += '<div><span>' + esc(k) + '<b>' + places[k] + '</b></span><i><u style="width:' + Math.round(places[k] * 100 / total) + '%"></u></i></div>'; });
		if (!order.length) { h += '<p>Le château est silencieux.</p>'; }
		h += '</div></section><section class="rvv-box"><div class="rvv-bt">Légende</div><div class="rvv-leg">';
		ORDER.forEach(function (g) { h += '<a href="' + GROUPS[g].h + '" style="--l:' + GROUPS[g].l + '"><i></i>' + esc(GROUPS[g].n) + '</a>'; });
		h += '</div></section></aside></div>';
		h += '<section class="rvv-day"><div class="rvv-dayhd"><div class="rvv-bt">Passés par le forum ces dernières 24 h</div><span><b>' + day.length + '</b>' + plural(day.length, 'sorcier', 'sorciers') + '</span></div><div class="rvv-chips">';
		day.forEach(function (m) { var G = GROUPS[m.g]; h += '<a class="rvv-chip" href="' + esc(m.href) + '" style="--l:' + (G ? G.l : NEUTRAL) + ';--t:' + (G ? G.t : NEUTRAL) + '"><i></i><em>' + esc(m.name) + '</em><small>' + esc(ago(m.ts)) + '</small></a>'; });
		h += '</div></section>';
		if (rec) { h += '<section class="rvv-box rvv-recbar"><div class="rvv-bt">Record de présence</div><div class="rvv-rec">' + esc(rec.n) + ' connectés' + (rec.date ? '<small>le ' + esc(rec.date) + '</small>' : '') + '</div></section>'; }
		return h;
	}
	function run() {
		var d = readNative(); if (!d) { return; }
		var host = document.createElement('section'); host.className = 'rvv'; host.setAttribute('aria-label', 'Qui est en ligne');
		d.off[0].parentNode.insertBefore(host, d.off[0]);
		d.off.forEach(function (e) { e.classList.add('rvv-off'); });
		var mem = null, rec = null, wait = 2;
		function draw() {
			host.innerHTML = render(d, mem, rec);
			var btns = host.querySelectorAll('.rvv-seg button'), rows = host.querySelectorAll('.rvv-row'), emp = host.querySelector('.rvv-empty');
			[].forEach.call(btns, function (b) {
				b.addEventListener('click', function () {
					var f = b.getAttribute('data-f'), n = 0;
					[].forEach.call(btns, function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
					[].forEach.call(rows, function (r) { var show = f === 'all' || r.getAttribute('data-k') === f; r.hidden = !show; if (show) { n++; } });
					if (emp) { emp.hidden = n > 0; }
				});
			});
			var rf = host.querySelector('.rvv-ref'); if (rf) { rf.addEventListener('click', function () { try { sessionStorage.removeItem('rvVoMem'); } catch (e) { } location.reload(); }); }
		}
		draw();
		function done() { if (--wait === 0) { draw(); } }
		loadMembers(function (r) { mem = r; done(); });
		loadRecord(function (r) { rec = r; done(); });
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* ============================================================
   REVELIO — icônes du « Serment inviolable » selon le type de lien
   (cœur pour Amour, poignée de main pour Amitié, balance, épées, crâne)
   ============================================================ */
(function () {
	if (window.__rvSvIc) { return; } window.__rvSvIc = 1;
	var P = {
		amiti: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
		neutre: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
		rival: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
		ennemi: '<path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/>'
	};
	function svg(inner, w) {
		return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
	}
	function swap(host, inner, w) {
		var s = host && host.querySelector('svg'); if (!s) { return; }
		var t = document.createElement('div'); t.innerHTML = svg(inner, w);
		s.parentNode.replaceChild(t.firstChild, s);
	}
	function run() {
		var sec = document.querySelector('.pa-sv'); if (!sec) { return false; }
		if (sec.__rvIc) { return true; } sec.__rvIc = 1;
		var chip = sec.querySelector('.pa-sv-chip'); if (!chip) { return true; }
		var t = (chip.textContent || '').toLowerCase(), key = '';
		['amiti', 'neutre', 'rival', 'ennemi'].forEach(function (k) { if (t.replace(/^\s+/, '').indexOf(k) === 0) { key = k; } });
		if (!key) { return true; }
		swap(chip, P[key], 13);
		swap(sec.querySelector('.pa-sv-h'), P[key], 20);
		return true;
	}
	function go() {
		if (run()) { return; }
		var n = 0, iv = setInterval(function () { n++; if (run() || n > 40) { clearInterval(iv); } }, 200);
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* ============================================================
   REVELIO — profil : bouton « Fiche de liens » dans les losanges de la bannière
   (ouvre les fiches de liens du joueur dans « Le Carnet des relations », forum 15)
   ============================================================ */
(function () {
	if (window.__rvPfL) { return; } window.__rvPfL = 1;
	function run() {
		var nav = document.querySelector('.rv-pv .pa-dia'); if (!nav) { return false; }
		if (nav.__rvL) { return true; } nav.__rvL = 1;
		var h = nav.querySelector('a[href*="search_author="]'); if (!h) { return true; }
		var m = /search_author=([^&]+)/.exec(h.getAttribute('href') || ''); if (!m) { return true; }
		var a = document.createElement('a');
		a.href = '/search?search_author=' + m[1] + '&search_where=f15&show_results=topics';
		a.title = 'Fiche de liens'; a.setAttribute('aria-label', 'Fiche de liens');
		a.style.cssText = 'left:250px;top:98px';
		a.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
		nav.appendChild(a);
		return true;
	}
	function go() {
		if (run()) { return; }
		var n = 0, iv = setInterval(function () { n++; if (run() || n > 40) { clearInterval(iv); } }, 200);
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* ============================================================
   REVELIO — en-tête des prophéties : 4 boutons le long du losange de la photo
   (Profil, Hauts-faits, Fiche de liens, Présentation)
   ============================================================ */
(function () {
	if (window.__rvDia4) { return; } window.__rvDia4 = 1;
	var IC = {
		pro: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
		hf: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
		li: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
		pr: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
	};
	/* positions (px) relatives au centre du losange de la photo (150 x 150) */
	var POS = [[-71, 44], [-38, 78], [38, 78], [71, 44]];
	function btn(href, title, ic, p) {
		return '<span class="rvb-b" style="left:' + (75 + p[0]) + 'px;top:' + (75 + p[1]) + 'px"><a href="' + href + '" aria-label="' + title + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + '</svg></a><em>' + title + '</em></span>';
	}
	function one(band) {
		if (band.__rvD) { return; }
		var nav = band.querySelector('nav.rvb-dia'), ph = band.querySelector('.rvb-ph');
		if (!nav || !ph) { return; }
		var pm = nav.querySelector('a[href*="privmsg"]'), sa = nav.querySelector('a[href*="search_author="]');
		var u = pm && /[?&]u=(\d+)/.exec(pm.getAttribute('href') || ''), n = sa && /search_author=([^&]+)/.exec(sa.getAttribute('href') || '');
		if (!u || !n) { return; }
		band.__rvD = 1;
		var q = n[1];
		ph.insertAdjacentHTML('beforeend',
			btn('/u' + u[1], 'Profil', 'pro', POS[0])
			+ btn('/h1-haut-faits?u=' + u[1] + '&n=' + q, 'Hauts-faits', 'hf', POS[1])
			+ btn('/search?search_author=' + q + '&search_where=f15&show_results=topics', 'Fiche de liens', 'li', POS[2])
			+ btn('/search?search_author=' + q + '&search_where=f8&show_results=topics', 'Présentation', 'pr', POS[3]));
		band.classList.add('rvb-b4');
	}
	function run() {
		var l = document.querySelectorAll('.rvb-band');
		for (var i = 0; i < l.length; i++) { one(l[i]); }
		return l.length > 0;
	}
	function go() {
		var n = 0, iv = setInterval(function () { n++; run(); if (n > 40) { clearInterval(iv); } }, 250);
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* ===== REVELIO : fiche de personnage prédéfini (Héritiers & Panthéon, pré-liens) : 1er message « PERSONNAGE PRÉDÉFINI », 2e message « FAMILLE ET LIENS » ===== */
(function () {
	var AFF = { 'amour': '#d65a6b', 'amitié': '#8cc7a0', 'neutre': '#a8a193', 'rivalité': '#e0975f', 'ennemi': '#b79be0' };
	var HCOL = { 'gryffondor': '#d65a6b', 'serdaigle': '#6fb0cf', 'serpentard': '#5fc4a0', 'poufsouffle': '#d9b650' };
	var HEADS = ['PERSONNAGE PRÉDÉFINI', 'FAMILLE ET LIENS', 'HISTOIRE', 'CARACTÈRE', 'ANECDOTES', 'FAMILLE', 'LIENS DE DÉPART', 'SCÈNE D’OUVERTURE', 'SCÈNE D\'OUVERTURE'];
	function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
	function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
	function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
	function safeUrl(u) { u = trim(u); return /^(https?:\/\/|\/)/i.test(u) ? u : ''; }
	var CREST = { 'gryffondor': 'Gryffondor', 'serdaigle': 'Serdaigle', 'serpentard': 'Serpentard', 'poufsouffle': 'Poufsouffle' };
	function crest(maison) { var f = CREST[(maison || '').toLowerCase()], s = document.querySelector('script[src*="RevelioForum@"][src*="revelio.js"]'); if (!f || !s) { return ''; } return '<img class="pd-crest" src="' + esc(s.src.replace(/revelio\.js.*$/, '') + 'img/ecussons/' + f + '.png') + '" alt="' + esc(f) + '">'; }
	function ini(nm) { return nm.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
	function kv(lines) { var o = {}; lines.forEach(function (l) { var m = /^([^:]+?)\s*:\s*(.*)$/.exec(l); if (m && !(m[1] in o)) { o[m[1]] = trim(m[2]); } }); return o; }
	function parseLignes(c) { return plain(c.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n')).replace(/\u00a0/g, ' ').split('\n').map(trim).filter(Boolean); }
	function parse(c) {
		var clone = c.cloneNode(true), img = '';
		Array.prototype.forEach.call(clone.querySelectorAll('img'), function (im) { var s = im.getAttribute('src') || ''; if (!img && !/smil|emoticon|icon_/i.test(s)) { img = s; } im.parentNode.removeChild(im); });
		var lines = plain(clone.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n')).replace(/ /g, ' ').split('\n').map(trim);
		var secs = [], cur = null, i, l;
		for (i = 0; i < lines.length; i++) {
			l = lines[i]; if (!l) { continue; }
			if (HEADS.indexOf(l) > -1) { cur = { h: l, lines: [] }; secs.push(cur); continue; }
			if (cur) { cur.lines.push(l); }
		}
		return { secs: secs, img: img };
	}
	function sec(D, h) { for (var i = 0; i < D.secs.length; i++) { if (D.secs[i].h === h) { return D.secs[i]; } } return null; }
	function parts(s) { return s.split('|').map(trim); }
	function facet(img, txt, cls) { return '<i class="pl-dia ' + (cls || '') + '">' + (img ? '<img src="' + esc(img) + '" alt="">' : '<b>' + esc(txt) + '</b>') + '</i>'; }
	function por(img, nm, cap) { return '<div class="pl-por">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(nm) + '">' : '<b>' + esc(ini(nm)) + '</b>') + (cap ? '<em>' + esc(cap) + '</em>' : '') + '<i></i><i></i></div>'; }
	function titre(t) { return '<h3 class="pl-h"><span>' + t + '</span></h3>'; }
	function crest3(m) { return crest(m).replace('pd-crest', 'pl-crest'); }
	function etat(t) { t = trim(t).toLowerCase(); return /lib[ée]r/.test(t) ? 'lb' : /libre|ouvert/.test(t) ? 'li' : /réserv|reserv/.test(t) ? 're' : /pris/.test(t) ? 'pr' : /joué/.test(t) ? 'jo' : ''; }
	/* disponibilité du personnage : ligne « Statut : Libre », « Réservé | Nom », « Pris | Nom » ou « Libéré » du 1er message */
	var DISPO = { li: ['Libre', 'À réserver avant de poster ta présentation'], re: ['Réservé', 'En attente de sa présentation', 'Pour '], pr: ['Pris', 'Le personnage est joué', 'Joué par '], lb: ['Libéré', 'De nouveau disponible'] };
	function dispo(v) { var p = parts(v || 'Libre'), e = etat(p[0]); if (e === 'jo') { e = 'pr'; } var d = DISPO[e]; return d ? { e: e, t: d[0], s: (p[1] && d[2] ? d[2] + p[1] : d[1]) + (e === 're' && p[2] ? ', jusqu’au ' + p[2] : ''), ok: e === 'li' || e === 'lb' } : { e: '', t: p[0], s: p[1] || '', ok: true }; }
	function fiche(D, ctx) {
		var k = kv(sec(D, 'PERSONNAGE PRÉDÉFINI').lines), pn = k['Prénom'] || '', nf = k['Nom'] || '', nm = trim(pn + ' ' + nf);
		var hc = HCOL[(k['Maison'] || '').toLowerCase()] || '#d9b36a', nc = AFF[(k['Nature'] || '').toLowerCase()] || '#d9b36a', lie = k['Lié à'] || k['Lie a'] || '';
		var dp = Math.max(0, Math.min(5, parseInt(k['Profondeur'] || '0', 10) || 0)), st = dispo(ctx.statut || k['Statut']), img = safeUrl(k['Image']) || D.img, gif = safeUrl(k['Gif']);
		/* « Visage : Nom | adresse de l’image », autant de lignes que de faceclaims proposés */
		var vis = sec(D, 'PERSONNAGE PRÉDÉFINI').lines.filter(function (x) { return /^Visage\s*:/.test(x); }).map(function (x) { return parts(x.replace(/^[^:]+:\s*/, '')); }).filter(function (p) { return p[0]; });
		function L(n) { return (sec(D, n) || { lines: [] }).lines; }
		var traits = [], carP = [], an = L('ANECDOTES');
		L('CARACTÈRE').forEach(function (x) { var t = /^Traits\s*:\s*(.*)$/.exec(x); if (t) { traits = t[1].split(',').map(trim).filter(Boolean); } else { carP.push(x); } });
		function ps(a) { return '<div class="pl-tx">' + a.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>'; }
		var facts = [['Âge', k['Âge']], ['Maison', k['Maison']], ['Statut du sang', k['Statut du sang']], ['Famille', k['Famille']], ['Allégeance', k['Allégeance'] || 'À choisir'], ['Avatar conseillé', vis.length > 1 ? 'Au choix' : k['Avatar'] || (vis[0] || [])[0] || 'Libre, à ton choix']];
		var h = '<div class="pl-card" style="--h:' + hc + ';--n:' + nc + '"><div class="pl-hero' + (gif ? ' g' : '') + '">' + (gif ? '<div class="pl-por pl-gif"><img src="' + esc(gif) + '" alt="' + esc(nm) + '"><i></i><i></i></div>' : por(img, nm)) + '<div class="pl-id"><div class="pl-tags"><b class="c">' + esc(k['Type'] || 'Héritier') + '</b>' + (k['Maison'] ? '<b>' + esc(k['Maison']) + '</b>' : '') + '<b class="e e-' + st.e + '">' + esc(st.t) + '</b></div><h2 class="pl-name"><span>' + esc(pn) + '</span> ' + esc(nf) + '</h2>' + (k['Accroche'] ? '<p class="pl-alias">' + esc(k['Accroche']) + '</p>' : '') + '</div>' + (gif ? '' : crest3(k['Maison'])) + '</div>';
		if (lie) { h += '<div class="pl-lien"><div class="l"><small>Lien de départ</small><em>' + esc(k['Relation'] || '') + '</em>' + (dp ? '<span class="pl-dp" title="Profondeur du lien : ' + dp + ' sur 5">' + [1, 2, 3, 4, 5].map(function (g) { return '<i class="' + (g <= dp ? 'on' : '') + '"></i>'; }).join('') + '</span>' : '') + '</div><div class="r" data-pl-av="' + esc(lie) + '">' + facet('', ini(lie)) + '<div><b>' + esc(lie) + '</b><small>' + esc(k['Nature'] || 'Lié à') + '</small></div><u class="pl-st jo">' + esc(k['Lié statut'] || 'Joué') + '</u></div></div>'; }
		h += '<dl class="pl-facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1] || '—') + '</dd></div>'; }).join('') + '</dl>' + (vis.length > 1 || (gif && vis.length) ? '<section class="pl-vis">' + titre(vis.length > 1 ? 'Visages proposés' : 'Visage proposé') + '<ul>' + vis.map(function (p) { return '<li>' + por(safeUrl(p[1]), p[0]) + '<b>' + esc(p[0]) + '</b></li>'; }).join('') + '</ul></section>' : '') + '<div class="pl-two">';
		h += '<section>' + titre(lie ? 'Ce qui les lie' : 'Son histoire') + ps(L('HISTOIRE')) + '</section>';
		h += '<section>' + titre('Caractère') + (traits.length ? '<div class="pl-tags">' + traits.map(function (t) { return '<b class="g">' + esc(t) + '</b>'; }).join('') + '</div>' : '') + ps(carP) + '</section>';
		if (an.length) { h += '<section>' + titre('Anecdotes') + '<ul class="pl-li">' + an.map(function (a) { return '<li>' + esc(a.replace(/^[-•]\s*/, '')) + '</li>'; }).join('') + '</ul></section>'; }
		h += '<section>' + titre('Ce que le staff attend') + '<ul class="pl-li or"><li><b>Respecter les points fixes.</b> Sa famille et son passé' + (lie ? ', ainsi que son lien de départ,' : '') + ' ne changent pas.</li><li><b>Libre à toi</b> pour le caractère, les projets et la suite de l’histoire.</li><li><b>Un seul joueur</b> par personnage : réserve-le avant de le présenter.</li></ul></section></div>';
		h += '<div class="pl-act e-' + st.e + '"><div class="pl-dis"><i></i><div><b>' + esc(st.t) + '</b>' + (st.s ? '<span>' + esc(st.s) + '</span>' : '') + '</div></div>' + (st.ok ? '<a class="btn" href="/h2-">Voir le générateur</a><a class="btn g" href="' + esc(ctx.reply) + '">Réserver ce personnage</a>' : '<a class="btn" href="' + esc(ctx.forum) + '">Voir les autres personnages</a>') + '</div>';
		return h + '</div>';
	}
	function liens(D) {
		var k = kv(sec(D, 'FAMILLE ET LIENS').lines), nm = k['Personnage'] || '', hc = HCOL[(k['Maison'] || '').toLowerCase()] || '#d9b36a', img = safeUrl(k['Image']) || D.img || safeUrl(k['Gif']);
		function rows(s) { return s ? s.lines.filter(function (x) { return /^(Famille|Lien)\s*:/.test(x); }).map(function (x) { var p = parts(x.replace(/^[^:]+:\s*/, '')), li = etat(p[3] || '') === 'li', c = /^Lien/.test(x) ? AFF[(p[0] || '').toLowerCase()] : ''; return '<li' + (c ? ' style="--n:' + c + '"' : '') + (etat(p[3] || '') === 'jo' ? ' data-pl-av="' + esc(p[1]) + '"' : '') + '>' + facet('', li ? '' : ini((p[1] || '').replace(/^Les?\s+/i, '')), li ? 'vide' : '') + '<div><small>' + esc(p[0] || '') + '</small><b>' + esc(p[1] || '') + '</b><span>' + esc(p[2] || '') + '</span></div><u class="pl-st ' + etat(p[3] || '') + '">' + esc(p[3] || '') + '</u></li>'; }).join('') : ''; }
		var fam = rows(sec(D, 'FAMILLE')), lk = rows(sec(D, 'LIENS DE DÉPART')), sc = sec(D, 'SCÈNE D’OUVERTURE') || sec(D, 'SCÈNE D\'OUVERTURE'), sh = '';
		if (sc) { sc.lines.forEach(function (x) { var s = /^Scène\s*:\s*(.*)$/.exec(x); if (s) { var p = parts(s[1]); sh += '<div class="pl-sc"><div class="t"><small>À jouer ensemble</small><u class="pl-st bl">Ouvert</u></div><b>' + esc(p[0] || '') + '</b><em>' + esc(p[1] || '') + '</em><div class="pl-tx"><p>' + esc(p[2] || '') + '</p></div></div>'; } }); }
		return '<div class="pl-card" style="--h:' + hc + ';--n:#d9b36a"><div class="pl-hero s">' + por(img, nm) + '<div class="pl-id"><div class="pl-tags"><b class="c">Famille &amp; liens</b></div><h2 class="pl-name">' + esc(nm) + '</h2></div></div><div class="pl-two">' + (fam ? '<section>' + titre('Sa famille') + '<ul class="pl-pe">' + fam + '</ul></section>' : '') + (lk ? '<section>' + titre('Liens de départ') + '<ul class="pl-pe">' + lk + '</ul></section>' : '') + (sh ? '<section class="w">' + titre('Scène d’ouverture proposée') + sh + '</section>' : '') + '</div></div>';
	}
	/* carte à poster à la suite : « STATUT : RÉSERVÉ », puis (facultatif) « Joueur : … », « Jusqu’au : … » et une phrase libre. La dernière carte postée commande la fiche du dessus. */
	function lireStatut(c, chef) {
		var post = c.closest('.post'), L = parseLignes(c), m = /^STATUT\s*:\s*(.+)$/i.exec(L[0] || ''), et = m && etat(parts(m[1])[0]); if (!m || !DISPO[et]) { return null; }
		var av = post && post.querySelector('.postprofile-avatar'), rg = post && post.querySelector('.postprofile-rank');
		if (!((av && chef && av.getAttribute('data-id') === chef) || (rg && /^\s*(admin|mod[ée]r|staff)/i.test(rg.textContent)))) { return null; }
		var k = kv(L.slice(1)), au = k['Jusqu’au'] || k['Jusqu\'au'] || '', v = [DISPO[et][0], (k['Joueur'] || k['Joueuse'] || parts(m[1])[1] || '').replace(/^@/, ''), au], mt = c.querySelector('a.mentiontag');
		return { lien: mt ? safeUrl(mt.getAttribute('href')) : '', qui: v[1], v: v.map(function (x) { return x.replace(/\|/g, ' '); }).join(' | '), note: L.slice(1).filter(function (x) { return !/^(Joueur|Joueuse|Jusqu[’']au)\s*:/.test(x); }) };
	}
	function carteStatut(S, P, ctx) {
		var d = dispo(S.v);
		return '<div class="pl-card pl-sta e-' + d.e + '" style="--n:var(--e)">' + facet(P.img, ini(P.nm)) + '<div class="x"><small>' + esc(P.nm) + '</small><h3>' + esc(d.t) + '</h3><p>' + (S.lien && S.qui ? esc(d.s).replace(esc(S.qui), function (x) { return '<a href="' + esc(S.lien) + '">' + x + '</a>'; }) : esc(d.s)) + '</p>' + S.note.map(function (x) { return '<q>' + esc(x) + '</q>'; }).join('') + '</div>' + (d.ok && ctx.der ? '<a class="btn g" href="' + esc(ctx.reply) + '">Réserver ce personnage</a>' : '') + '</div>';
	}
	function avatars() {
		var els = document.querySelectorAll('[data-pl-av]'); if (!els.length || !window.fetch) { return; }
		fetch('/memberlist', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
			var d = new DOMParser().parseFromString(t, 'text/html');
			Array.prototype.forEach.call(els, function (e) { var n = e.getAttribute('data-pl-av'), a = Array.prototype.filter.call(d.querySelectorAll('.mbx-av img'), function (i) { return i.getAttribute('alt') === n; })[0], s = a && safeUrl(a.getAttribute('src')), z = e.querySelector('.pl-dia'); if (s && z) { z.innerHTML = '<img src="' + esc(s) + '" alt="">'; } });
		})['catch'](function () {});
	}
	function run() {
		var main = document.getElementById('main-content'); if (!main) { return; }
		var cs = main.querySelectorAll('.postbody .content, .post .content'), P = null, sts = [], last = '';
		Array.prototype.forEach.call(cs, function (c) { if (!P && parseLignes(c)[0] === 'PERSONNAGE PRÉDÉFINI') { var D = parse(c), k = kv(sec(D, 'PERSONNAGE PRÉDÉFINI').lines), a = c.closest('.post'); a = a && a.querySelector('.postprofile-avatar'); P = { nm: trim((k['Prénom'] || '') + ' ' + (k['Nom'] || '')), img: safeUrl(k['Image']) || D.img || safeUrl(k['Gif']), chef: a ? a.getAttribute('data-id') : '' }; } });
		if (P) { Array.prototype.forEach.call(cs, function (c) { var S = lireStatut(c, P.chef); if (S) { sts.push([c, S]); last = S.v; } }); }
		Array.prototype.forEach.call(cs, function (c) {
			if (c.getAttribute('data-rv-pd')) { return; }
			var first = trim(plain(c.innerHTML.replace(/<br\s*\/?>/gi, '\n')).replace(/ /g, ' ').split('\n').filter(function (x) { return trim(x); })[0] || '');
			if (first !== 'PERSONNAGE PRÉDÉFINI' && first !== 'FAMILLE ET LIENS') { return; }
			c.setAttribute('data-rv-pd', '1');
			var D = parse(c), post = c.closest('.post') || c.parentNode, reply = document.querySelector('a[href*="mode=reply"]'), fo = document.querySelectorAll('a.nav[href^="/f"], .sub-header-path a[href^="/f"], .pathname-box a[href^="/f"]'), ctx = { reply: reply ? reply.getAttribute('href') : '#', statut: last, forum: fo.length ? fo[fo.length - 1].getAttribute('href') : '/f13-' };
			try { c.innerHTML = '<div class="rv-pl">' + (first === 'FAMILLE ET LIENS' ? liens(D) : fiche(D, ctx)) + '</div>'; if (post && post.classList) { post.classList.add('rv-pd-post'); document.body.classList.add('rv-plp'); } } catch (e) { if (window.console) { console.log('rv-pd', e); } }
		});
		sts.forEach(function (x, i) { var c = x[0], post = c.closest('.post'), rp = document.querySelector('a[href*="mode=reply"]'); c.setAttribute('data-rv-pd', '1'); c.innerHTML = '<div class="rv-pl">' + carteStatut(x[1], P, { der: i === sts.length - 1, reply: rp ? rp.getAttribute('href') : '#' }) + '</div>'; if (post) { post.classList.add('rv-st-post'); } });
		avatars();
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 60); }); } else { setTimeout(run, 60); }
	/* ===== générateur de portrait (page HTML contenant <div id="rv-portrait"></div>) : écrit les messages lus ci-dessus et montre la vraie fiche en direct ===== */
	(function () {
		var PT_FORUM = 13;               /* id du forum « Les Héritiers & Portraits » */
		var KEY = 'rv_pt_draft', KEY2 = 'rv_pt_suite', FKEY = 'rv_pt_form';
		var NAT = [['Amour', '#d65a6b'], ['Amitié', '#8cc7a0'], ['Neutre', '#a8a193'], ['Rivalité', '#e0975f'], ['Ennemi', '#b79be0']];
		var SANG = ['Sang-pur', 'Sang-mêlé', 'Né-moldu', 'Cracmol', 'Moldu'];
		var MAIS = [['Gryffondor', '#d65a6b'], ['Serdaigle', '#6fb0cf'], ['Serpentard', '#5fc4a0'], ['Poufsouffle', '#d9b650']];
		var FACT = ['Élève', 'Corps enseignant', 'Ministère', 'Sorciers', 'Serpentcendres', 'Sans pouvoirs magiques'];
		var TYPE = ['Pré-lien', 'Héritier'], PROCHE = ['Joué', 'Libre', 'PNJ'], LIBRE = ['Joué', 'Libre'], TETE = ['Avatar', 'GIF'], LISTES = ['vis', 'fam', 'lie'], ETAT = [['Libre', '#8cc7a0'], ['Réservé', '#e0975f'], ['Pris', '#d5cebd'], ['Libéré', '#8fb0d8']];
		function each(l, f) { Array.prototype.forEach.call(l, f); }
		function one(s) { return trim(s).replace(/\s*\n+\s*/g, ' '); }
		function cell(s) { return one(s).replace(/\s*\|\s*/g, ' / '); }
		function get(k) { try { var d = JSON.parse(localStorage.getItem(k)); return d && Date.now() - d.t < 3600000 ? d : null; } catch (e) { return null; } }
		function put(k, d) { try { localStorage.setItem(k, JSON.stringify(d)); } catch (e) { } }
		function del(k) { try { localStorage.removeItem(k); } catch (e) { } }

		/* --- côté éditeur : message 1 dans le nouveau sujet, message 2 dans la réponse au sujet du même personnage --- */
		function fillEditor() {
			var ta = document.querySelector('textarea[name=message]'), sj = document.querySelector('input[name=subject]'), nv = /mode=newtopic/.test(location.search), d = get(nv ? KEY : KEY2);
			if (!ta || !d) { return; }
			if (!nv) {
				var page = (document.body.textContent || '').toLowerCase();
				if (!/mode=reply/.test(location.search) || trim(ta.value) || d.nom.some(function (n) { return page.indexOf(n.toLowerCase()) < 0; })) { return; }
			}
			ta.value = d.body; if (nv && sj && !sj.value) { sj.value = d.subject; }
			window.addEventListener('load', function () { try { var i = window.jQuery(ta).sceditor('instance'); if (i && i.val && !trim(i.val())) { i.val(d.body); } } catch (e) { } });
			try { ta.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { }
			del(nv ? KEY : KEY2);
		}

		function page() {
			var hote = document.getElementById('rv-portrait'), box;
			if (!hote || hote.getAttribute('data-ok')) { return; }
			hote.setAttribute('data-ok', '1');
			hote.innerHTML = '<div id="rv-jr" data-ok="1"></div>'; box = hote.firstChild; /* même habillage que le générateur de journal */

			function attr(k, card) { return card ? 'data-k="' + k + '" aria-label="' : 'id="pt-' + k + '" aria-label="'; }
			function lab(t, req) { return '<span class="pf-lab">' + t + (req ? ' <em>*</em>' : '') + '</span>'; }
			function field(k, t, ph, req, card) { return '<div>' + lab(t, req) + '<input ' + attr(k, card) + esc(t) + '" class="pf-in" type="text" placeholder="' + esc(ph || '') + '"></div>'; }
			function area(k, t, ph, req, cls) { return '<div>' + lab(t, req) + '<textarea ' + attr(k) + esc(t) + '" class="pf-in pf-ta ' + (cls || '') + '" placeholder="' + esc(ph || '') + '"></textarea></div>'; }
			function pills(k, list, on, opt) { return '<div class="pf-pills" data-g="' + k + '"' + (opt ? ' data-opt="1"' : '') + '>' + list.map(function (o, i) { var s = typeof o === 'string'; return '<button type="button" class="pf-pill' + (i === on ? ' on' : '') + '"' + (s ? '' : ' style="--c:' + o[1] + '"') + ' aria-pressed="' + (i === on) + '"><i></i>' + (s ? o : o[0]) + '</button>'; }).join('') + '</div>'; }
			function bloc(n, t, sub, inner) { return '<div class="pf-sec"><h2 class="pf-h"><i><b>' + n + '</b></i>' + t + '</h2><p class="pf-sub">' + sub + '</p>' + inner + '</div>'; }
			function gap(x) { return '<div class="pf-gap">' + x + '</div>'; }
			function liste(t, b) { return '<div class="jg-list" data-t="' + t + '"></div><button type="button" class="pf-btn ghost jg-add" data-add="' + t + '">+ ' + b + '</button>'; }
			function tete(t) { return '<div class="jg-hd"><b>' + t + '</b><button type="button" class="jg-x" data-del="1">Retirer</button></div>'; }
			var TPL = {
				vis: function () { return tete('Un faceclaim') + '<div class="pf-row">' + field('n', 'Acteur ou actrice', 'Prénom et nom', 0, 1) + field('u', 'Adresse de l’avatar', 'https://… (400 × 640 px)', 0, 1) + '</div>'; },
				fam: function () { return tete('Un proche') + '<div class="pf-row">' + field('l', 'Lien de parenté', 'Mère, frère, tante…', 1, 1) + field('n', 'Prénom et nom', 'À définir, si la place est libre', 1, 1) + '</div>' + gap(field('d', 'Quelques mots', 'Ce qu’il faut savoir de cette personne', 0, 1)) + gap(lab('Qui le joue ?') + pills('s', PROCHE, 2)); },
				lie: function () { return tete('Un lien') + field('n', 'Prénom et nom', 'Le nom exact, s’il est déjà joué', 1, 1) + gap(lab('Nature du lien') + pills('nat', NAT, 1)) + gap(field('d', 'Ce qui les unit', 'Ils partagent un secret depuis Poudlard', 0, 1)) + gap(lab('Ce personnage est') + pills('s', LIBRE, 0)); }
			};

			box.innerHTML = '<div class="pf-root"><div class="pt-tabs" role="tablist"><button type="button" role="tab" class="on" data-tab="p" aria-selected="true">Créer un portrait</button><button type="button" role="tab" data-tab="s" aria-selected="false">Changer un statut</button></div>' +
				'<div data-pane="p"><div class="pf-main"><form class="pf-box" onsubmit="return false">' +
				bloc('I', 'Le personnage', 'Ce qui s’affiche en tête de sa fiche.',
					lab('Type') + pills('type', TYPE, 0) + '<p class="pf-hint">Pré-lien : un personnage inventé, lié à quelqu’un du forum. Héritier : un personnage de la saga.</p>' +
					'<div class="pf-row3 pf-gap">' + field('n', 'Prénom', 'Son prénom', 1) + field('p', 'Nom', 'Son nom', 1) + field('ag', 'Âge', '25 ans', 1) + '</div>' +
					gap(field('ac', 'Accroche', 'Un surnom, ou une phrase courte qui donne envie')) +
					gap(lab('Faction', 1) + pills('fac', FACT, 3)) + gap(lab('Maison, actuelle ou passée') + pills('mai', MAIS, -1, 1)) + gap(lab('Statut du sang') + pills('sg', SANG, -1, 1)) +
					'<div class="pf-row pf-gap">' + field('fa', 'Famille', 'Nom de sa famille') + field('al', 'Allégeance', 'Laisse vide pour « À choisir »') + '</div>' ) +
				bloc('II', 'Son visage', 'Propose un ou plusieurs faceclaims, le futur joueur choisira.', liste('vis', 'Ajouter un faceclaim') +
					gap(lab('En tête de la fiche') + pills('tete', TETE, 0) + '<p class="pf-hint">L’avatar affiché est celui du premier faceclaim.</p>') +
					'<div class="pf-gap" id="pt-gz">' + field('gif', 'Adresse du GIF', 'https://….gif') + '<p class="pf-hint">Il remplace l’avatar, centré et en entier. Un format large, autour de 500 × 280 px, rend le mieux.</p></div>') +
				bloc('III', 'Son lien de départ', 'La personne du forum à qui il est lié. Laisse vide s’il n’y en a pas.',
					'<div class="pf-row"><div>' + lab('Lié à') + '<input id="pt-li" aria-label="Lié à" class="pf-in" type="text" list="pt-noms" autocomplete="off" placeholder="Prénom et nom"><datalist id="pt-noms"></datalist></div>' + field('re', 'Relation', 'Ami d’enfance, rivale, mentor…') + '</div><p class="pf-hint">Avec le nom exact du forum, son visage apparaît tout seul sur la fiche.</p>' + gap(lab('Nature du lien') + pills('nat', NAT, 2))) +
				bloc('IV', 'Son histoire', 'Donne une base forte, et garde des zones d’ombre pour son futur joueur.',
					area('hi', 'Histoire, ou ce qui les lie', 'Saute une ligne entre deux paragraphes.', 1, 'tall') + '<p class="pf-wc" id="pt-wc">0 mot</p>' +
					gap(area('ca', 'Caractère', 'Son tempérament en deux ou trois phrases.', 1)) + gap(field('tr', 'Traits', 'Loyauté, Fierté, Curiosité')) + '<p class="pf-hint">Séparés par des virgules.</p>' +
					gap(area('an', 'Anecdotes', 'Une par ligne.'))) +
				bloc('V', 'Sa famille', 'Facultatif. Une carte par proche.', liste('fam', 'Ajouter un proche')) +
				bloc('VI', 'Ses autres liens', 'Facultatif. Ceux qu’il connaît déjà, ou qu’il reste à inventer.', liste('lie', 'Ajouter un lien')) +
				bloc('VII', 'Scène d’ouverture', 'Facultatif. Le premier RP que tu proposes.', '<div class="pf-row">' + field('st', 'Titre', 'La lettre restée sans réponse') + field('sl', 'Lieu et date', 'Pré-au-Lard, hiver 2026') + '</div>' + gap(area('sr', 'Résumé', 'Comment la scène commence, en une ou deux phrases.'))) +
				'<div class="pf-acts"><p><span class="jg-draft" id="pt-draft">Brouillon enregistré automatiquement sur cet appareil.</span> <button type="button" class="jg-clr" id="pt-clr">Effacer le brouillon</button></p><div><button type="button" class="pf-btn" id="pt-go">Générer mon portrait</button></div></div>' +
				'<div class="pf-out" id="pt-out" style="display:none"></div></form>' +
				'<aside class="pf-side"><section class="pf-box pf-card"><h3>Aperçu</h3><div class="pf-pv" id="pt-pv"></div><button type="button" class="pf-btn ghost pt-voir" id="pt-voir">Voir la fiche entière</button></section>' +
				'<section class="pf-box pf-card"><h3>Avancement</h3><div class="pf-prog"><b id="pt-pb" style="width:0"></b></div><ul class="pf-ck" id="pt-ck"></ul></section></aside></div>' +
				'<div class="pt-live" id="pt-live"><h2 class="pf-h">Ta fiche, telle qu’elle s’affichera</h2><div id="pt-f1"></div><div id="pt-f2"></div></div></div>' +
				'<div data-pane="s" hidden><div class="pf-box">' +
				bloc('I', 'Le statut', 'À poster en réponse dans le sujet du portrait. Seuls son auteur et le staff peuvent le faire.', pills('et', ETAT, 1) +
					'<div class="pf-row pf-gap" id="pt-qui">' + field('jo', 'Joueur', 'Pseudo, facultatif') + field('ju', 'Jusqu’au', '7 janvier, facultatif') + '</div>' + gap(field('mo', 'Un mot', 'Une phrase libre, facultative'))) +
				'<div class="pf-out"><div id="pt-sv" class="pt-sv"></div><div class="pt-code" id="pt-sc"></div></div></div></div></div>';

			function $(id) { return document.getElementById('pt-' + id); }
			function v(k) { var e = $(k); return e ? trim(e.value) : ''; }
			function gi(g) { for (var i = 0; g && i < g.children.length; i++) { if (g.children[i].classList.contains('on')) { return i; } } return -1; }
			function si(g, n) { each(g.children, function (x, i) { x.classList.toggle('on', i === n); x.setAttribute('aria-pressed', i === n); }); }
			function gv(s, k, list) { var i = gi(s.querySelector('[data-g="' + k + '"]')); return i < 0 ? '' : typeof list[i] === 'string' ? list[i] : list[i][0]; }
			function cards(t) { return Array.prototype.slice.call(box.querySelectorAll('[data-t="' + t + '"] .jg-card')); }
			function cv(c, k) { return cell(c.querySelector('[data-k="' + k + '"]').value); }
			function addCard(t, d) {
				var c = document.createElement('div'); c.className = 'jg-card'; c.innerHTML = TPL[t](); box.querySelector('[data-t="' + t + '"]').appendChild(c);
				if (d) { each(c.querySelectorAll('[data-k]'), function (e) { e.value = d.f[e.getAttribute('data-k')] || ''; }); each(c.querySelectorAll('[data-g]'), function (g) { si(g, d.g[g.getAttribute('data-g')]); }); }
				return c;
			}

			/* --- brouillon --- */
			function prise(s, f, a) { var o = { f: {}, g: {} }; each(s.querySelectorAll(f), function (e) { if (a || !e.closest('.jg-card')) { o.f[a ? e.getAttribute('data-k') : e.id.slice(3)] = e.value; } }); each(s.querySelectorAll('[data-g]'), function (g) { if (a || !g.closest('.jg-card')) { o.g[g.getAttribute('data-g')] = gi(g); } }); return o; }
			var tm = null;
			function save() { clearTimeout(tm); tm = setTimeout(function () { var d = prise(box, 'input[id^="pt-"],textarea[id^="pt-"]:not([readonly])'); d.L = {}; LISTES.forEach(function (t) { d.L[t] = cards(t).map(function (c) { return prise(c, '[data-k]', 1); }); }); try { localStorage.setItem(FKEY, JSON.stringify(d)); $('draft').textContent = 'Brouillon enregistré.'; } catch (e) { $('draft').textContent = 'Brouillon non enregistré (stockage du navigateur indisponible).'; } }, 400); }
			function restore() {
				var d = null; try { d = JSON.parse(localStorage.getItem(FKEY)); } catch (e) { }
				d = d || window.RV_PT_EXEMPLE; if (!d) { addCard('vis'); return; }
				Object.keys(d.f || {}).forEach(function (k) { var e = $(k); if (e) { e.value = d.f[k]; } });
				Object.keys(d.g || {}).forEach(function (k) { var g = box.querySelector('[data-g="' + k + '"]'); if (g && !g.closest('.jg-card')) { si(g, d.g[k]); } });
				LISTES.forEach(function (t) { ((d.L || {})[t] || []).forEach(function (o) { addCard(t, o); }); });
			}

			/* --- les messages --- */
			function ln(k, x) { return x ? k + ' : ' + x + '\n' : ''; }
			function faces() { return cards('vis').map(function (c) { return [cv(c, 'n'), one(c.querySelector('[data-k="u"]').value)]; }).filter(function (p) { return p[0] || p[1]; }); }
			function av() { return faces()[0] || ['', '']; }
			function gif() { return gv(box, 'tete', TETE) === 'GIF' ? one(v('gif')) : ''; }
			function nom() { return trim(cell(v('n')) + ' ' + cell(v('p'))); }
			function modele(t) {
				function l(k, d, ap) { if (!new RegExp('^' + k + ' : ', 'm').test(t)) { t = t.replace(ap, function (x) { return x + k + ' : ' + d + '\n'; }); } }
				l('Prénom', 'Prénom', /^Type : .*\n/m); l('Nom', 'Nom', /^Prénom : .*\n/m); l('Accroche', 'Son accroche', /^Nom : .*\n/m); l('Traits', 'Trait, Trait, Trait', /\nCARACTÈRE\n(?:.+\n)*/);
				if (!v('hi')) { t = t.replace('\nHISTOIRE\n', '\nHISTOIRE\nSon histoire s’écrira ici.\n'); } if (!v('ca')) { t = t.replace('\nCARACTÈRE\n', '\nCARACTÈRE\nSon caractère s’écrira ici.\n'); }
				return v('an') ? t : t + '\nANECDOTES\n- Une première anecdote.\n- Une deuxième anecdote.\n';
			}
			function msg1() {
				var vs = faces().filter(function (p) { return p[0]; }), li = one(v('li')), al = v('an').split('\n').map(function (x) { return trim(x).replace(/^[-•]\s*/, ''); }).filter(Boolean);
				return 'PERSONNAGE PRÉDÉFINI\n' + ln('Type', gv(box, 'type', TYPE)) + ln('Prénom', cell(v('n'))) + ln('Nom', cell(v('p'))) + ln('Accroche', one(v('ac'))) + ln('Âge', one(v('ag'))) + ln('Maison', gv(box, 'mai', MAIS)) + ln('Statut du sang', gv(box, 'sg', SANG)) + ln('Famille', one(v('fa'))) + ln('Allégeance', one(v('al')) || 'À choisir') + ln('Avatar', av()[0]) + ln('Image', av()[1]) + ln('Gif', gif()) + (vs.length > 1 || gif() ? vs.map(function (p) { return ln('Visage', p.join(' | ').replace(/ \| $/, '')); }).join('') : '') +
					(li ? ln('Lié à', li) + ln('Nature', gv(box, 'nat', NAT)) + ln('Relation', one(v('re'))) : '') + 'Statut : Libre\n' +
					'\nHISTOIRE\n' + v('hi') + '\n\nCARACTÈRE\n' + (v('ca') ? v('ca') + '\n' : '') + ln('Traits', one(v('tr'))) + (al.length ? '\nANECDOTES\n' + al.map(function (x) { return '- ' + x; }).join('\n') + '\n' : '');
			}
			function msg2() {
				var F = cards('fam').filter(function (c) { return cv(c, 'l') || cv(c, 'n'); }), K = cards('lie').filter(function (c) { return cv(c, 'n'); }), sc = v('st') || v('sr');
				if (!F.length && !K.length && !sc) { return ''; }
				return 'FAMILLE ET LIENS\n' + ln('Personnage', nom()) + ln('Maison', gv(box, 'mai', MAIS)) + ln('Image', av()[1] || gif()) +
					(F.length ? '\nFAMILLE\n' + F.map(function (c) { return 'Famille : ' + [cv(c, 'l'), cv(c, 'n') || 'À définir', cv(c, 'd'), gv(c, 's', PROCHE)].join(' | ') + '\n'; }).join('') : '') +
					(K.length ? '\nLIENS DE DÉPART\n' + K.map(function (c) { return 'Lien : ' + [gv(c, 'nat', NAT), cv(c, 'n'), cv(c, 'd'), gv(c, 's', LIBRE)].join(' | ') + '\n'; }).join('') : '') +
					(sc ? '\nSCÈNE D’OUVERTURE\nScène : ' + [cell(v('st')), cell(v('sl')), cell(v('sr'))].join(' | ') + '\n' : '');
			}
			function msg3() { var e = gv(box, 'et', ETAT), q = e === 'Réservé' || e === 'Pris'; return 'STATUT : ' + e.toUpperCase() + '\n' + (q ? ln('Joueur', cell(v('jo'))) : '') + (e === 'Réservé' ? ln('Jusqu’au', cell(v('ju'))) : '') + one(v('mo')); }
			function titreSujet() { var f = gv(box, 'fac', FACT), m = gv(box, 'mai', MAIS); return [nom(), av()[0] || 'Avatar libre', f === 'Élève' && m ? m : f].join(' | '); }
			function lu(t) { var d = document.createElement('div'); d.innerHTML = esc(t.replace(/\[\/?(b|i|u|s|color|size|font|center|justify|left|right)(=[^\]]*)?\]/gi, '')).replace(/\n/g, '<br>'); return d; }

			/* --- aperçu --- */
			function champ(t) { return '<textarea readonly aria-label="Code à copier">' + esc(t) + '</textarea>'; }
			function update() {
				var m2 = msg2(), h = gv(box, 'mai', MAIS), li = v('li'), im = safeUrl(av()[1]) || safeUrl(gif()), w = (v('hi').match(/\S+/g) || []).length, e = gi(box.querySelector('[data-g="et"]')), n = 0, m3 = trim(msg3()), L = m3.split('\n'), k = kv(L.slice(1));
				$('pv').style.setProperty('--c', HCOL[h.toLowerCase()] || '#d9b36a');
				$('pv').innerHTML = '<div class="av"><i></i><b>' + esc(((v('n').charAt(0) || 'P') + (v('p').charAt(0) || 'N')).toUpperCase()) + '</b></div><strong>' + esc(nom() || 'Prénom Nom') + '</strong>' + (v('ac') ? '<small>' + esc(v('ac')) + '</small>' : '') + '<ul><span>Type</span><li>' + gv(box, 'type', TYPE) + '</li>' + (h ? '<span>Maison</span><li>' + h + '</li>' : '') + (li ? '<span>Lié à</span><li>' + esc(li) + '</li>' : '') + '<span>Famille</span><li>' + cards('fam').length + '</li><span>Liens</span><li>' + cards('lie').length + '</li></ul>';
				$('wc').textContent = w + ' mot' + (w > 1 ? 's' : '');
				var ck = [[v('n') && v('p') && v('ag'), 'Prénom, nom et âge'], [av()[0], 'Au moins un faceclaim'], [im, 'Avatar ou GIF ajouté'], [li, 'Lien de départ, s’il y en a un'], [v('hi'), 'Histoire écrite'], [v('ca'), 'Caractère écrit'], [m2, 'Famille ou liens ajoutés']];
				$('ck').innerHTML = ck.map(function (c) { if (c[0]) { n++; } return '<li' + (c[0] ? ' class="ok"' : '') + '>' + c[1] + '</li>'; }).join(''); $('pb').style.width = Math.round(n / ck.length * 100) + '%';
				$('f1').innerHTML = '<div class="rv-pl">' + fiche(parse(lu(modele(msg1()))), { reply: '#', forum: '#', statut: '' }) + '</div>';
				$('f2').innerHTML = m2 ? '<div class="rv-pl">' + liens(parse(lu(m2))) + '</div>' : '';
				each(box.querySelectorAll('.pt-live .rv-pl a'), function (a) { a.setAttribute('tabindex', '-1'); });
				$('gz').style.display = gv(box, 'tete', TETE) === 'GIF' ? '' : 'none';
				$('qui').style.display = e === 1 || e === 2 ? '' : 'none'; $('ju').parentNode.style.display = e === 1 ? '' : 'none';
				$('sv').innerHTML = '<div class="rv-pl">' + carteStatut({ lien: '', qui: k['Joueur'] || '', v: [gv(box, 'et', ETAT), k['Joueur'] || '', k['Jusqu’au'] || ''].join(' | '), note: v('mo') ? [one(v('mo'))] : [] }, { nm: nom() || 'Ton personnage', img: im }, { der: false, reply: '#' }) + '</div>';
				$('sc').innerHTML = champ(m3) + '<div class="pf-bar2"><button type="button" class="pf-btn" data-copy="1">Copier le code</button><span class="pf-ok" role="status"></span></div>';
				visages();
				if ($('out').style.display !== 'none') { sortie(); }
			}
			function sortie() {
				var m = [], a = msg1(), b = msg2(), t = titreSujet();
				if (!v('n') || !v('p')) { m.push('prénom et nom'); } if (!v('ag')) { m.push('âge'); } if (!v('hi')) { m.push('histoire'); } if (!v('ca')) { m.push('caractère'); }
				if (faces().concat([['', gif()]]).some(function (p) { return p[1] && !safeUrl(p[1]); })) { m.push('une adresse d’image qui commence par https://'); }
				$('out').innerHTML = (m.length ? '<div class="pf-err" style="margin:0 0 20px"><b>Il manque encore :</b> ' + m.join(', ') + '.</div>' : '') +
					'<div class="pt-code">' + lab('1. Le sujet') + champ(a) + '<div class="pf-bar2"><a class="pf-btn" data-open="1" href="/post?mode=newtopic&f=' + PT_FORUM + '">Ouvrir l’éditeur</a><button type="button" class="pf-btn ghost" data-copy="1">Copier le code</button><span class="pf-ok" role="status"></span></div><p class="pf-hint">Titre du sujet : <b>' + esc(t) + '</b></p></div>' +
					(b ? '<div class="pt-code pt-2">' + lab('2. La réponse, juste après') + champ(b) + '<div class="pf-bar2"><button type="button" class="pf-btn" data-copy="1">Copier le code</button><span class="pf-ok" role="status"></span></div><p class="pf-hint">Une fois le sujet posté, clique sur Répondre et colle ce deuxième message.</p></div>' : '');
			}

			/* --- noms et visages du forum --- */
			var AV = {};
			function visages() { each(box.querySelectorAll('[data-pl-av]'), function (e) { var s = AV[e.getAttribute('data-pl-av')], z = e.querySelector('.pl-dia'); if (s && z) { z.innerHTML = '<img src="' + esc(s) + '" alt="">'; } }); }
			function membres() {
				if (window.RV_PT_VISAGES) { AV = window.RV_PT_VISAGES; $('noms').innerHTML = Object.keys(AV).map(function (n) { return '<option value="' + esc(n) + '">'; }).join(''); visages(); return; }
				if (!window.fetch) { return; }
				fetch('/memberlist', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
					each(new DOMParser().parseFromString(t, 'text/html').querySelectorAll('.mbx-av img'), function (i) { var n = i.getAttribute('alt'), s = safeUrl(i.getAttribute('src')); if (n && s) { AV[n] = s; } });
					$('noms').innerHTML = Object.keys(AV).sort().map(function (n) { return '<option value="' + esc(n) + '">'; }).join(''); visages();
				})['catch'](function () { });
			}

			box.addEventListener('click', function (e) {
				var b = e.target.closest('button, a'), t; if (!b) { return; }
				if (b.closest('.rv-pl')) { e.preventDefault(); return; }
				if (t = b.getAttribute('data-tab')) { each(box.querySelectorAll('[data-tab]'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); each(box.querySelectorAll('[data-pane]'), function (x) { x.hidden = x.getAttribute('data-pane') !== t; }); return; }
				if (t = b.getAttribute('data-add')) { t = addCard(t); update(); save(); t.querySelector('input').focus(); return; }
				if (b.getAttribute('data-del')) { t = b.closest('.jg-card'); t.parentNode.removeChild(t); update(); save(); return; }
				if (b.classList.contains('pf-pill')) { t = b.parentNode; si(t, b.classList.contains('on') && t.getAttribute('data-opt') ? -1 : Array.prototype.indexOf.call(t.children, b)); update(); save(); return; }
				if (b.getAttribute('data-open')) { put(KEY, { t: Date.now(), body: msg1(), subject: titreSujet() }); if (msg2()) { put(KEY2, { t: Date.now(), body: msg2(), nom: [v('n'), v('p')] }); } else { del(KEY2); } return; }
				if (b.getAttribute('data-copy')) {
					var z = b.closest('.pt-code'), ta = z.querySelector('textarea'), ok = function () { z.querySelector('.pf-ok').textContent = 'Code copié.'; }, vieux = function () { ta.select(); try { if (document.execCommand('copy')) { ok(); } } catch (x) { } };
					if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ta.value).then(ok, vieux); } else { vieux(); } return;
				}
				if (b.id === 'pt-voir') { $('live').scrollIntoView({ behavior: 'smooth' }); return; }
				if (b.id === 'pt-go') { $('out').style.display = 'block'; sortie(); $('out').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
				if (b.id === 'pt-clr') {
					if (!b.getAttribute('data-sure')) { b.setAttribute('data-sure', '1'); b.textContent = 'Confirmer : tout effacer'; setTimeout(function () { b.removeAttribute('data-sure'); b.textContent = 'Effacer le brouillon'; }, 4000); return; }
					clearTimeout(tm); del(FKEY); window.RV_PT_EXEMPLE = null; hote.removeAttribute('data-ok'); page(); hote.scrollIntoView();
				}
			});
			box.addEventListener('input', function () { update(); save(); });
			restore(); update(); membres();
		}
		function depart() { if (/\/post/.test(location.pathname)) { fillEditor(); } page(); }
		if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', depart); } else { depart(); }
	})();
})();

/* REVELIO — contenu du menu latéral : appelé par le script de la barre du haut (template overall_header) */
window.__rvMenu = function (menu, by, top, burger, el, icon) {
	var scrim = el('div', 'rv-scrim');
	function href(a, d) { return a ? a.getAttribute('href') : d; }
	function isCur(h) { var p = location.pathname; return h === '/' ? (p === '/' || p === '/forum') : (p.indexOf(h) === 0); }
	function item(h, title, desc, ext) {
		var c = el('a', isCur(h) ? 'rv-cur' : ''); c.href = h; if (ext) { c.target = '_blank'; c.rel = 'noopener'; }
		var b = el('b'); b.textContent = title; c.appendChild(b);
		if (desc) { var s = el('small'); s.textContent = desc; c.appendChild(s); }
		return c;
	}
	var SUBS = [['Contexte', '/h10-guidebook-le-contexte-et-la-chronologie'], ['Monde', '/h11-guidebook-le-monde-de-gellert'], ['Grandir', '/h12-guidebook-grandir-et-etudier'], ['Personnage', '/h13-guidebook-creer-son-personnage'], ['Sorts', '/h6-guidebook-sorts-et-sortileges'], ['Potions', '/h16-test-guidebook-potions-et-philtres'], ['FAQ', '/h14-guidebook-questions-frequentes']];
	var GR = [
		['Jouer', [[href(by.accueil, '/'), 'Accueil', 'Les nouvelles du forum'], ['/h2-modele-de-presentation', 'Nouvelle présentation', 'Le gabarit pour créer ton personnage'], ['/h3-modele-de-journal', 'Mon journal', 'Ton carnet de personnage'], ['https://revelio-fiche.w58v9gr74s.workers.dev/nouvelle/', 'Fiche technique', 'Tes sorts, ta baguette, tes gallions', null, true, true], ['/t14-listing-des-avatars', 'Bottin des avatars', 'Les visages déjà pris'], ['/h8-absences-pauses', 'Absences & pauses', 'Prévenir avant de t’éclipser']]],
		['Découvrir', [['/h5-guidebook', 'Guide du sorcier', 'Univers, maisons, sorts, potions', SUBS], ['/h1-hauts-faits', 'Hauts-faits', 'Les distinctions à décrocher'], ['/h7-la-gazette-du-sorcier', 'Gazette', 'La presse sorcière de Revelio']]],
		['Communauté', [[href(by.membres, '/memberlist'), 'Membres', 'La liste des sorciers inscrits'], [href(by.groupes, '/groups'), 'Groupes', 'Maisons, Ministère, clubs'], ['https://discord.gg/Hr24pPb9GU', 'Discord', 'Rejoindre le serveur ↗', null, true]]]
	];
	var ms = el('form', 'rv-ms'); ms.method = 'get'; ms.action = '/search'; ms.setAttribute('role', 'search');
	ms.innerHTML = icon('<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path>', 1.8) + '<input type="search" name="search_keywords" aria-label="Rechercher sur le forum" placeholder="Rechercher…" autocomplete="off">';
	menu.appendChild(ms);
	var mb = el('div', 'rv-mb');
	GR.forEach(function (g) {
		var t = el('div', 'rv-mt'); t.textContent = g[0]; mb.appendChild(t);
		g[1].forEach(function (it) {
			var a = item(it[0], it[1], it[2], it[4]);
			if (it[5]) { var nb = a.querySelector('b'); if (nb) { var nw = el('span', 'rv-new'); nw.textContent = 'Nouveau'; nb.appendChild(nw); } }
			if (it[3]) { it[3].forEach(function (s) { if (isCur(s[1])) { a.className = 'rv-cur'; } }); }
			mb.appendChild(a);
			if (it[3]) { var sw = el('div', 'rv-subs'); it[3].forEach(function (s) { var sa = el('a', isCur(s[1]) ? 'rv-cur' : ''); sa.href = s[1]; sa.textContent = s[0]; sw.appendChild(sa); }); mb.appendChild(sw); }
		});
	});
	menu.appendChild(mb);
	var guest = !by.out && !by.profil;
	var LG = (by.login && by.login.getAttribute('href')) || '/login', RG = (by.reg && by.reg.getAttribute('href')) || '/register';
	var mf = el('div', 'rv-mf');
	if (guest) {
		var g1 = el('a', 'rv-g1'); g1.href = LG; g1.textContent = 'Se connecter'; mf.appendChild(g1);
		var g2 = el('a', 'rv-g2'); g2.href = RG; g2.textContent = 'S’inscrire'; mf.appendChild(g2);
	}
	if (guest) { menu.appendChild(mf); }
	var cl = el('button', 'rv-close'); cl.type = 'button'; cl.setAttribute('aria-label', 'Fermer le menu'); cl.innerHTML = '<span>Fermer le menu</span>' + icon('<path d="M6 6l12 12M18 6L6 18"></path>', 1.8); menu.appendChild(cl);
	top.appendChild(scrim);
	function setOpen(o) { menu.className = 'rv-menu' + (o ? ' rv-open' : ''); scrim.className = 'rv-scrim' + (o ? ' rv-open' : ''); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); }
	cl.addEventListener('click', function (e) { e.stopPropagation(); setOpen(false); burger.focus(); });
	burger.addEventListener('click', function (e) { e.stopPropagation(); setOpen(menu.className.indexOf('rv-open') < 0); });
	document.addEventListener('click', function (e) { if (!menu.contains(e.target)) { setOpen(false); } });
	document.addEventListener('keydown', function (e) { if (e.keyCode === 27) { setOpen(false); } });
};

/* REVELIO — page Groupes (/groups) : refait la présentation à partir de la liste Forumactif (liens, formulaire « Rejoindre » conservés) */
(function () {
	function go() {
		var list = document.querySelector('ul.group_list'), h1 = document.querySelector('h1.page-title');
		if (!list || !h1 || document.getElementById('rvg')) { return; }
		var BASE = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/img/ecussons/';
		var INFO = {
			'gryffondor': ['Gryffondor.png', 'Courage, audace et loyauté.', 1], 'serdaigle': ['Serdaigle.png', 'Savoir, esprit et curiosité.', 1],
			'serpentard': ['Serpentard.png', 'Ambition, ruse et détermination.', 1], 'poufsouffle': ['Poufsouffle.png', 'Travail, patience et justice.', 1],
			'corps enseignant': ['Poudlard-4-maisons.png', 'Les professeurs de Poudlard'], 'ministère': ['Ministere-de-la-Magie.png', 'Aurors, juristes, fonctionnaires'],
			'sorciers': ['sor.png', 'Le monde magique au quotidien'], 'mage noirs': ['mag.png', 'Ceux qui servent les ténèbres'],
			'sans pouvoirs magiques': ['mol.png', 'Moldus et Cracmols'], 'administrateurs': [null, 'L’équipe qui fait tourner le forum'], 'modérateurs': [null, 'Ils veillent au bon déroulement du jeu']
		};
		var ORDER = ['gryffondor', 'serpentard', 'serdaigle', 'poufsouffle'];
		function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
		function rgb(c) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (!m) { return '217,179,106'; } var n = parseInt(m[1], 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
		function hexOf(c) { var m = /#[0-9a-f]{6}/i.exec(c || ''); return m ? m[0] : '#d9b36a'; }
		var G = [].map.call(list.querySelectorAll('li'), function (li) {
			var a = li.querySelector('a'); if (!a) { return null; }
			var name = '', k; for (k = 0; k < a.childNodes.length; k++) { if (a.childNodes[k].nodeType === 3) { name += a.childNodes[k].nodeValue; } }
			name = name.replace(/\s+/g, ' ').replace(/^ | $/g, '');
			var key = name.toLowerCase(), inf = INFO[key] || [null, ''], d = li.querySelector('div'), t = d ? d.textContent : '', n = li.querySelector('span[id^="nb-users"]');
			var col = hexOf((a.getAttribute('style') || '').replace(/^.*color:\s*/i, ''));
			if (key === 'administrateurs') { col = '#d9b36a'; } if (key === 'modérateurs') { col = '#7fb4d6'; }
			return { name: name, key: key, href: a.getAttribute('href'), c: col, r: rgb(col), img: inf[0] ? BASE + inf[0] : '', tag: inf[1], house: ORDER.indexOf(key) > -1, status: /invisible/i.test(t) ? 'Invisible' : (/ouvert/i.test(t) ? 'Ouvert' : (/ferm/i.test(t) ? 'Fermé' : '')), cnt: parseInt(n ? n.textContent : '0', 10) || 0 };
		}).filter(Boolean);
		if (!G.length) { return; }
		var mineKeys = [].map.call(document.querySelectorAll('.panel ul.noList:not(.group_list) a'), function (a) { return a.getAttribute('href'); });
		var houses = ORDER.map(function (k) { return G.filter(function (g) { return g.key === k; })[0]; }).filter(Boolean);
		var others = G.filter(function (g) { return !g.house; });
		var mine = G.filter(function (g) { return mineKeys.indexOf(g.href) > -1; });
		var STAFF = '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true"><path d="M100 18 178 160H22z"/><path d="M100 18v142"/><circle cx="100" cy="116" r="44"/></svg>';
		function crest(g, cls) { return g.img ? '<img src="' + g.img + '" alt="" loading="lazy">' : STAFF; }
		function unit(n) { return n > 1 ? 'membres' : 'membre'; }
		var html = '<div class="rvg-bc"><a href="/">Revelio</a><span>›</span><b>Groupes</b></div>' +
			'<div class="rvg-top"><div><h1 class="rvg-h1">Groupes</h1><p class="rvg-lead">Maisons, Ministère, factions : trouve ta place parmi les sorciers de REVELIO.</p></div>' +
			'<div class="rvg-stats"><div class="rvg-st"><b>' + G.length + '</b><span>groupes</span></div><div class="rvg-st"><b>' + G.filter(function (g) { return g.status === 'Ouvert'; }).length + '</b><span>ouverts</span></div><div class="rvg-st"><b>' + mine.length + '</b><span>tes groupes</span></div></div></div>' +
			'<div class="rvg-grid"><div class="rvg-main">' +
			'<form class="rvg-search" onsubmit="return false"><i>⌕</i><input type="text" id="rvg-q" placeholder="Rechercher un groupe…" aria-label="Rechercher un groupe" autocomplete="off"><button type="button">Chercher</button></form>';
		if (houses.length) {
			html += '<div><div class="rvg-sec"><i></i>Les quatre maisons</div><div class="rvg-houses">' + houses.map(function (g) {
				return '<a class="rvg-h" data-n="' + esc(g.key) + '" href="' + esc(g.href) + '" style="--c:' + g.c + ';--r:' + g.r + '"><span class="rvg-hg"></span><span class="rvg-hc">' + crest(g) + '</span><span class="rvg-hn">' + esc(g.name) + '</span><span class="rvg-orn"><i></i></span><span class="rvg-ht">' + esc(g.tag) + '</span>' +
					'<span class="rvg-hf"><b>' + g.cnt + '</b><span>' + unit(g.cnt) + '</span>' + (mineKeys.indexOf(g.href) > -1 ? '<em>★ Ta maison</em>' : '') + '</span></a>';
			}).join('') + '</div></div>';
		}
		if (others.length) {
			html += '<div><div class="rvg-sec"><i></i>Factions et personnel</div><div class="rvg-list">' + others.map(function (g) {
				return '<a class="rvg-r" data-n="' + esc(g.key) + '" href="' + esc(g.href) + '" style="--c:' + g.c + ';--r:' + g.r + '"><span class="rvg-rm" style="color:' + g.c + '">' + crest(g) + '</span><span class="rvg-rt"><b>' + esc(g.name) + '</b><span>' + esc(g.tag) + '</span></span>' +
					(g.status === 'Invisible' ? '<span class="rvg-pill">Invisible</span>' : '') + '<span class="rvg-rn"><b>' + g.cnt + '</b><span>' + unit(g.cnt) + '</span></span><span class="rvg-ar">›</span></a>';
			}).join('') + '</div></div>';
		}
		html += '<p class="rvg-empty" id="rvg-none">Aucun groupe ne correspond à ta recherche.</p></div><div class="rvg-side">';
		if (mine.length) {
			html += '<div class="rvg-box me"><p class="rvg-bt">Tes groupes</p><div class="rvg-mine">' + mine.map(function (g) {
				return '<a class="rvg-m" href="' + esc(g.href) + '" style="--c:' + g.c + ';color:#e4dfd0"><span style="color:' + g.c + '">' + crest(g) + '</span>' + esc(g.name) + '</a>';
			}).join('') + '</div></div>';
		}
		html += '<div class="rvg-box rvg-join" id="rvg-join"><p class="rvg-bt">Rejoindre un groupe</p></div>';
		var tot = houses.reduce(function (a, g) { return a + g.cnt; }, 0);
		if (tot) {
			var acc = 0, stops = houses.map(function (g) { var x = acc / tot * 100; acc += g.cnt; return g.c + ' ' + x + '% ' + (acc / tot * 100) + '%'; }).join(',');
			html += '<div class="rvg-box"><p class="rvg-bt">Équilibre des maisons</p><div class="rvg-bal"><div class="rvg-dn" style="background:conic-gradient(' + stops + ')"><span><b>' + tot + '</b><em>MEMBRES</em></span></div><div class="rvg-lg">' +
				houses.map(function (g) { return '<div><i style="background:' + g.c + '"></i><span>' + esc(g.name) + '</span><b>' + Math.round(g.cnt / tot * 100) + ' %</b></div>'; }).join('') + '</div></div></div>';
		}
		html += '</div></div>';
		var box = document.createElement('div'); box.id = 'rvg'; box.className = 'rvg'; box.innerHTML = html;
		var form = document.querySelector('.panel form[action=""]') || document.querySelector('.panel form[method="get"]');
		var jb = box.querySelector('#rvg-join');
		if (form && jb) { jb.appendChild(form); var hint = document.createElement('div'); hint.className = 'rvg-hint'; hint.textContent = 'Les groupes ouverts se rejoignent depuis leur fiche.'; jb.appendChild(hint); } else if (jb) { jb.style.display = 'none'; }
		h1.parentNode.insertBefore(box, h1.nextSibling);
		document.body.className += ' rvg-on';
		var q = box.querySelector('#rvg-q'), items = box.querySelectorAll('[data-n]'), none = box.querySelector('#rvg-none');
		function filt() {
			var v = (q.value || '').toLowerCase().replace(/^\s+|\s+$/g, ''), hit = 0, i;
			for (i = 0; i < items.length; i++) { var ok = !v || items[i].getAttribute('data-n').indexOf(v) > -1; items[i].className = items[i].className.replace(/ ?rvg-dim/, '') + (ok ? '' : ' rvg-dim'); if (ok) { hit++; } }
			none.style.display = hit ? 'none' : 'block';
		}
		q.addEventListener('input', filt); box.querySelector('.rvg-search button').addEventListener('click', filt);
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* REVELIO — page d'un groupe (/gN-nom) : bandeau, chiffres clés, membres en cartes ; les formulaires Forumactif (type, ajout, suppression) sont déplacés, pas recréés */
(function () {
	function go() {
		var h1 = document.querySelector('h1.page-title'), info = null, k, ps = document.querySelectorAll('#main-content > .panel');
		for (k = 0; k < ps.length; k++) { var hh = ps[k].querySelector('h2'); if (hh && /informations du groupe/i.test(hh.textContent)) { info = ps[k]; break; } }
		if (!h1 || !info || document.getElementById('rvg-g')) { return; }
		var BASE = 'https://cdn.jsdelivr.net/gh/TheDeanGG/RevelioForum@main/img/ecussons/';
		var IMGS = { 'gryffondor': 'Gryffondor.png', 'serdaigle': 'Serdaigle.png', 'serpentard': 'Serpentard.png', 'poufsouffle': 'Poufsouffle.png', 'corps enseignant': 'Poudlard-4-maisons.png', 'ministère': 'Ministere-de-la-Magie.png', 'sorciers': 'sor.png', 'mage noirs': 'mag.png', 'sans pouvoirs magiques': 'mol.png' };
		var HOUSES = ['gryffondor', 'serdaigle', 'serpentard', 'poufsouffle'];
		function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
		function clean(s) { return String(s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
		function rgb(c) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (!m) { return '217,179,106'; } var n = parseInt(m[1], 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
		var sp = h1.querySelector('span[style]'), name = clean(h1.textContent), key = name.toLowerCase();
		var cm = /#[0-9a-f]{6}/i.exec(sp ? sp.getAttribute('style') : ''), col = cm ? cm[0] : '#d9b36a';
		if (key === 'administrateurs') { col = '#d9b36a'; } if (key === 'modérateurs') { col = '#7fb4d6'; }
		var dls = info.querySelectorAll('dl'), F = {};
		[].forEach.call(dls, function (dl) {
			var dt = dl.querySelector('dt'), dd = dl.querySelector('dd'); if (!dt || !dd) { return; }
			var lab = clean(dt.textContent).toLowerCase();
			if (/description/.test(lab)) { F.desc = clean(dd.textContent); dl.className += ' rvg-x'; }
			else if (/statut/.test(lab)) { F.status = clean(dd.textContent); if (!dd.querySelector('input')) { dl.className += ' rvg-x'; } }
			else if (/membres du groupe/.test(lab)) { F.count = parseInt(clean(dd.textContent), 10) || 0; dl.className += ' rvg-x'; }
			else if (/type/.test(lab)) { F.type = dd.querySelector('input[type=radio]') ? '' : clean(dd.textContent); var ck = dd.querySelector('input[type=radio]:checked'); if (ck && ck.parentNode) { F.type = clean(ck.parentNode.textContent); } }
			else if (/nom/.test(lab)) { dl.className += ' rvg-x'; }
		});
		var rows = document.querySelectorAll('table.table1 tbody tr'), members = [], sec = '', i;
		for (i = 0; i < rows.length; i++) {
			var tr = rows[i], c = tr.children;
			if (/row3/.test(tr.className)) { sec = clean(tr.textContent); continue; }
			if (tr.querySelector('p.center') || c.length < 3) { continue; }
			var a = c[1] && c[1].querySelector('a[href]'); if (!a) { continue; }
			var st = a.querySelector('[style]'), cc = /#[0-9a-f]{6}/i.exec(st ? st.getAttribute('style') : '');
			var pm = c[0].querySelector('a[href]'), box = c[c.length - 1].querySelector('input[type=checkbox]');
			members.push({ n: clean(a.textContent), href: a.getAttribute('href'), posts: parseInt(clean(c[2] ? c[2].textContent : '0'), 10) || 0, loc: clean(c[3] ? c[3].textContent : ''), pm: pm ? pm.getAttribute('href') : '', box: box, lead: /mod[ée]rateur/i.test(sec), sec: sec });
		}
		var mod = /mod[ée]rateur du groupe/i.test(F.status || ''), tot = members.reduce(function (a, m) { return a + m.posts; }, 0);
		var cnt = F.count !== undefined ? F.count : members.length, img = IMGS[key] ? BASE + IMGS[key] : '';
		var STAFF = '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><path d="M100 18 178 160H22z"/><path d="M100 18v142"/><circle cx="100" cy="116" r="44"/></svg>';
		var stlab = mod ? 'Modérateur' : (/membre/i.test(F.status || '') && !/pas/i.test(F.status || '') ? 'Membre' : 'Non membre');
		var typ = F.type || 'Groupe'; if (/^groupe /i.test(typ) === false) { typ = typ ? 'Groupe ' + typ.toLowerCase() : 'Groupe'; }
		var kind = HOUSES.indexOf(key) > -1 ? 'Maison' : (/administrateurs|modérateurs/.test(key) ? 'Équipe' : 'Faction');
		var html = '<div class="rvg-bc"><a href="/">Revelio</a><span>›</span><a href="/groups">Groupes</a><span>›</span><b>' + esc(name) + '</b></div>' +
			'<div class="rvg-hero"><span class="rvg-wm">' + (img ? '<img src="' + img + '" alt="">' : '') + '</span><div class="rvg-hr"><div class="rvg-gc">' + (img ? '<img src="' + img + '" alt="">' : STAFF) + '</div><div class="rvg-gi">' +
			'<div class="rvg-gk"><span>' + kind + '</span><i></i><span>' + esc(typ) + '</span></div><h1 class="rvg-gn">' + esc(name) + '</h1>' + (F.desc ? '<p class="rvg-gd">' + esc(F.desc) + '</p>' : '') +
			'<div class="rvg-ga"><a class="rvg-btn" href="/groups">‹ Tous les groupes</a></div></div></div></div>' +
			'<div class="rvg-stats3"><div class="rvg-s3"><b>' + cnt + '</b><span>' + (cnt > 1 ? 'membres' : 'membre') + '</span></div><div class="rvg-s3"><b>' + tot + '</b><span>messages écrits</span></div><div class="rvg-s3 me"><b>' + stlab + '</b><span>ton statut</span></div></div>';
		var box = document.createElement('div'); box.id = 'rvg-g'; box.className = 'rvg-g'; box.setAttribute('style', '--c:' + col + ';--r:' + rgb(col)); box.innerHTML = html;
		var ga = box.querySelector('.rvg-ga');
		/* formulaire d'infos : bouton rejoindre éventuel + type du groupe (modérateur) */
		var iform = info.querySelector('form'), hasCtl = iform && iform.querySelector('input[type=submit], input[type=radio]');
		if (iform && hasCtl) {
			if (mod || iform.querySelector('input[type=radio]')) { var tb = document.createElement('div'); tb.className = 'rvg-gtype'; tb.innerHTML = '<p class="rvg-lbl" style="margin-top:0">Type du groupe</p>'; tb.appendChild(iform); box.appendChild(tb); }
			else { var jb = document.createElement('div'); jb.className = 'rvg-join-f'; jb.appendChild(iform); ga.appendChild(jb); }
		}
		/* membres en cartes */
		var mem = document.createElement('div'); mem.className = 'rvg-mem';
		var mh = '<div class="rvg-sec"><i></i>Membres du groupe</div>';
		/* les demandes d'adhésion (« Membres en attente ») ne sont pas des membres : section à part */
		var isPend = function (m) { return /attente/i.test(m.sec || ''); };
		var pend = members.filter(isPend);
		members = members.filter(function (m) { return !isPend(m); });
		members = members.map(function (m, i) { return { m: m, i: i }; }).sort(function (a, b) { return ((b.m.lead ? 1 : 0) - (a.m.lead ? 1 : 0)) || (a.i - b.i); }).map(function (o) { return o.m; });
		var nAct = members.length; members = members.concat(pend);
		var card = function (m, idx) { return '<div class="rvg-mc" data-i="' + idx + '"><a class="rvg-av" href="' + esc(m.href) + '">' + esc(m.n.charAt(0).toUpperCase()) + '</a><div class="rvg-mi"><div class="rvg-mn"><a href="' + esc(m.href) + '"><b>' + esc(m.n) + '</b></a>' + (m.lead ? '<em>Modérateur</em>' : '') + '</div><span class="rvg-mm">' + (m.loc ? '⌖ ' + esc(m.loc) + ' · ' : '') + m.posts + ' messages</span></div><div class="rvg-mx">' + (m.pm ? '<a href="' + esc(m.pm) + '" title="Message privé">✉</a>' : '') + (m.box ? '<label title="Sélectionner"></label>' : '') + '</div></div>'; };
		if (nAct) { mh += '<div class="rvg-mgrid">'; for (var k = 0; k < nAct; k++) { mh += card(members[k], k); } mh += '</div>'; }
		if (!nAct || !members.slice(0, nAct).some(function (m) { return !m.lead; })) { mh += '<div class="rvg-none">' + (nAct ? 'Aucun autre membre pour le moment.' : 'Ce groupe n’a pas encore de membres.') + '</div>'; }
		if (pend.length) {
			mh += '<div class="rvg-sec rvg-pend-t"><i></i>Demandes en attente</div><div class="rvg-mgrid rvg-pend">';
			for (var q = nAct; q < members.length; q++) { mh += card(members[q], q); }
			mh += '</div>';
		}
		mem.innerHTML = mh;
		/* boutons Approuver / Refuser : sortis du tableau masqué */
		var pf0 = document.querySelector('form[name="post"]'), ap = pf0 && pf0.querySelector('input[name="approve"]');
		if (pend.length && ap) { var apb = ap.parentNode; apb.className = 'rvg-pend-act'; mem.appendChild(apb); }
		[].forEach.call(mem.querySelectorAll('.rvg-mc'), function (card) { var m = members[+card.getAttribute('data-i')], lb = card.querySelector('.rvg-mx label'); if (m && m.box && lb) { lb.appendChild(m.box); } card.style.setProperty('--c', col); card.style.setProperty('--r', rgb(col)); });
		var pf = document.querySelector('form[name="post"]');
		if (pf) { var fb = pf.querySelector('.forumbg-table'); if (fb) { fb.parentNode.insertBefore(mem, fb); } else { pf.insertBefore(mem, pf.firstChild); } box.appendChild(pf); } else { box.appendChild(mem); }
		h1.parentNode.insertBefore(box, h1.nextSibling);
		document.body.className += ' rvg-gon';
		/* avatars : une seule requête sur le registre des sorciers */
		try {
			var x = new XMLHttpRequest(); x.open('GET', '/memberlist?mode=lastvisit&order=DESC&start=0', true);
			x.onload = function () {
				var d = new DOMParser().parseFromString(x.responseText, 'text/html'), map = {};
				[].forEach.call(d.querySelectorAll('article.mbx-row'), function (r) { var a = r.querySelector('.mbx-nm a[href]'), im = r.querySelector('.mbx-av .p img'); if (a && im && im.getAttribute('src')) { map[a.getAttribute('href')] = im.getAttribute('src'); } });
				[].forEach.call(box.querySelectorAll('.rvg-mc'), function (card) { var m = members[+card.getAttribute('data-i')], src = m && map[m.href]; if (src) { var av = card.querySelector('.rvg-av'); av.innerHTML = '<img src="' + esc(src) + '" alt="">'; } });
			};
			x.send();
		} catch (e) { }
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* ===== Aide & FAQ : renvoyer vers la FAQ du lore, habiller /faq ===== */
(function () {
	var LORE = '/h14-guidebook-questions-frequentes';
	function run() {
		var links = document.querySelectorAll('a[href="/faq"]');
		Array.prototype.forEach.call(links, function (a) {
			if (/Aide/.test(a.textContent)) { a.setAttribute('href', LORE); a.textContent = 'FAQ du jeu'; }
		});
		if (location.pathname === '/faq') {
			var h = document.querySelector('#main-content h1.page-title');
			if (h && !document.querySelector('.rv-faqnote')) {
				var n = document.createElement('p');
				n.className = 'rv-faqnote';
				n.innerHTML = 'Cette page explique le fonctionnement technique du forum. Pour les questions sur le jeu, l’univers ou les règles, la <a href="' + LORE + '">FAQ de Revelio</a> est le bon endroit.';
				h.parentNode.insertBefore(n, h.nextSibling);
			}
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Balises de répartition du Choixpeau » : un post qui commence par GUIDE-CHOIXPEAU est remplacé par la mise en page du guide */
(function () {
	function build() {
		var cp = function (t) { return '<div class="code"><button class="cp" type="button">Copier</button><pre>' + t + '</pre></div>'; };
		var h = '<div class="rvg-box"><div class="eb">Guide du staff · Choixpeau</div>' +
		'<h1>BALISES DE <span>RÉPARTITION</span></h1>' +
		'<p class="in">À Poudlard, tout commence par le Choixpeau. Sur Revelio, c’est la même chose : une fiche de présentation validée reçoit sa <b>maison</b>, ou sa <b>faction</b> pour qui n’étudie pas à l’école. Il suffit d’un petit bloc de texte, collé dans le message de la fiche, pour que le forum le transforme en bandeau et en cérémonie de répartition.</p>' +
		'<div class="tri"><div class="cell"><div class="k">1 · Quoi</div><p>Quelques lignes de texte qui indiquent l’élève et sa maison ou sa faction.</p></div>' +
		'<div class="cell"><div class="k">2 · Où</div><p>À la fin du message de la fiche de présentation, une fois le verdict rendu.</p></div>' +
		'<div class="cell"><div class="k">3 · Résultat</div><p>Le texte disparaît : le forum affiche à sa place le bandeau aux couleurs de la maison ou de la faction.</p></div></div>' +
		'<p class="tip">Le plus simple : le panneau staff du Choixpeau écrit ce bloc tout seul. Les modèles ci-dessous servent si l’on veut le rédiger à la main.</p>' +
		'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>PERSONNAGE DE MAISON</h2><p class="sub">Un étudiant de Poudlard.</p>' +
		cp('[b]RÉPARTITION DU CHOIXPEAU[/b]\nÉlève : <i>Prénom Nom</i>\nMaison : <i>Gryffondor</i>') +
		'<div class="lab">Maisons possibles</div><span class="tag h">Gryffondor</span><span class="tag h">Serdaigle</span><span class="tag h">Serpentard</span><span class="tag h">Poufsouffle</span></div></div>' +
		'<div class="step"><div class="num"><span>II</span></div><div><h2>PERSONNAGE DE FACTION</h2><p class="sub">Un non-étudiant : on ajoute simplement la ligne Faction.</p>' +
		cp('[b]RÉPARTITION DU CHOIXPEAU[/b]\nÉlève : <i>Prénom Nom</i>\nMaison : <i>Serpentard</i>\nFaction : <i>Ministère</i>') +
		'<div class="lab">Factions possibles (et leurs alias)</div><span class="tag">Ministère</span><span class="tag">Corps enseignant <small>ou Personnel</small></span><span class="tag">Sorciers</span><span class="tag">Serpentcendres <small>ou Mages noirs</small></span><span class="tag">Sans pouvoirs magiques <small>ou Sans pouvoirs, Moldus, Cracmols</small></span></div></div>' +
		'<div class="step"><div class="num"><span>III</span></div><div><h2>RÈGLES</h2><div style="margin-top:18px">' +
		'<p class="rule"><span>Seuls le titre et les lignes <b>Élève</b>, <b>Maison</b> et <b>Faction</b> comptent. Accents et majuscules n’ont pas d’importance.</span></p>' +
		'<p class="rule"><span>La ligne Faction l’emporte sur Maison. Maison est facultative avec une faction.</span></p>' +
		'<p class="rule"><span>Le bandeau n’apparaît que dans un sujet de présentation, et seulement si la maison ou la faction fait partie des noms ci-dessus. Sinon, le texte reste affiché tel quel.</span></p></div></div></div>' +
		'<div class="note"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Ces balises sont produites par le panneau staff du Choixpeau : bouton <b>« Copier le BBCode »</b>.</span></div></div>';
		return h;
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-CHOIXPEAU/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	document.addEventListener('click', function (e) {
		var b = e.target.closest && e.target.closest('.rvg-box .cp');
		if (!b) return;
		var t = b.parentNode.querySelector('pre').textContent;
		var done = function () { var o = b.textContent; b.textContent = 'Copié'; setTimeout(function () { b.textContent = o; }, 1500); };
		if (navigator.clipboard) { navigator.clipboard.writeText(t).then(done, done); }
		else { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); done(); }
	});
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Citations et encadrés » : un post qui commence par GUIDE-CITATIONS est remplacé par la mise en page du guide */
(function () {
	function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
	function ex(label, bb, live) {
		return '<div class="ex"><div><div class="lab">' + label + '</div><div class="code"><button class="cp" type="button">Copier</button><pre>' + esc(bb) + '</pre></div></div>' +
			'<div class="live"><div class="lab">Rendu</div>' + live + '</div></div>';
	}
	function q(who, txt) { return '<blockquote><div>' + (who ? '<cite>' + who + ' a écrit:</cite>' : '') + txt + '</div></blockquote>'; }
	function build() {
		var boxes = [['Info', 'Les cours commencent à 8 h dans la Grande Salle.'], ['Astuce', 'Utilise la commande Revelio pour révéler les spoilers.'], ['Attention', 'Ce lieu est surveillé par Rusard.'], ['Interdit', 'Il est interdit de lancer des sortilèges dans les couloirs.'], ['Magie', 'Les escaliers changent de direction toutes les semaines.'], ['Note', 'Cette règle sera revue à la rentrée.']];
		var h = '<div class="rvg-box"><div class="eb">Guide du staff · Mise en forme</div>' +
			'<h1>CITATIONS ET <span>ENCADRÉS</span></h1>' +
			'<p class="in">Pour citer un personnage, signaler une règle ou mettre en valeur une information, le forum propose deux outils : la <b>citation</b> et l’<b>encadré</b>. Les deux s’écrivent avec la même balise <b>[quote]</b> : c’est la présence d’un auteur, ou d’un mot-clé en début de texte, qui décide du rendu.</p>' +
			'<div class="tri"><div class="cell"><div class="k">Avec un auteur</div><p>[quote="Nom"] : une citation signée, avec le sceau doré.</p></div>' +
			'<div class="cell"><div class="k">Avec un mot-clé</div><p>[quote]Info : …[/quote] : un encadré coloré avec son icône.</p></div>' +
			'<div class="cell"><div class="k">Sans rien</div><p>[quote]…[/quote] : un simple bloc de texte cité (encadré Note).</p></div></div>' +
			'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>CITATIONS</h2><p class="sub">Pour reprendre les paroles d’un personnage ou d’un message.</p>' +
			ex('Citation avec auteur', '[quote="Gellert Grindelwald"]Pour le plus grand bien.[/quote]', q('Gellert Grindelwald', 'Pour le plus grand bien.')) +
			ex('Citation imbriquée (réponse)', '[quote="Gellert Grindelwald"][quote="La Mort"]Message d\'origine.[/quote]\nMa réponse à La Mort.[/quote]', q('Gellert Grindelwald', q('La Mort', 'Message d’origine.') + 'Ma réponse à La Mort.')) +
			'</div></div>' +
			'<div class="step"><div class="num"><span>II</span></div><div><h2>ENCADRÉS</h2><p class="sub">Un mot-clé suivi de deux points, au tout début du texte : Info, Astuce, Attention, Interdit, Magie ou Note.</p>';
		for (var i = 0; i < boxes.length; i++) { h += ex(boxes[i][0], '[quote]' + boxes[i][0] + ' : ' + boxes[i][1] + '[/quote]', q('', boxes[i][0] + ' : ' + boxes[i][1])); }
		h += ex('Encadré sans mot-clé', '[quote]Un simple bloc de texte cité, sans catégorie.[/quote]', q('', 'Un simple bloc de texte cité, sans catégorie.')) +
			'</div></div>' +
			'<div class="step"><div class="num"><span>III</span></div><div><h2>ASTUCES</h2><div style="margin-top:18px">' +
			'<p class="rule"><span>Un encadré peut contenir plusieurs lignes, du <b>[b]gras[/b]</b> et de l’<b>[i]italique[/i]</b> : tout se met entre les balises [quote] et [/quote].</span></p>' +
			'<p class="rule"><span>Le mot-clé doit être au tout début, suivi de deux points. Sans lui, l’encadré est un bloc Note.</span></p>' +
			'<p class="rule"><span>Pour copier un modèle, clique sur <b>Copier</b>, puis colle-le dans ton message.</span></p></div></div></div></div>';
		return h;
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-CITATIONS/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Mentions » : un post qui commence par GUIDE-MENTIONS est remplacé par la mise en page du guide */
(function () {
	function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
	function ex(label, bb, live) {
		return '<div class="ex"><div><div class="lab">' + label + '</div><div class="code"><button class="cp" type="button">Copier</button><pre>' + esc(bb) + '</pre></div></div>' +
			'<div class="live"><div class="lab">Rendu</div>' + live + '</div></div>';
	}
	function m(id, n) { return '<a href="/u' + id + '" rel="nofollow" data-id="' + id + '" class="mentiontag" title="Voir le profil : ' + n + '">@' + n + '</a>'; }
	function build() {
		return '<div class="rvg-box"><div class="eb">Guide · Mentions</div>' +
			'<h1>LES <span>MENTIONS</span></h1>' +
			'<p class="in">Une mention, c’est un coup de hibou à un membre au beau milieu d’un message : son nom devient un lien vers son profil, et le membre est prévenu. Pratique pour répondre à un joueur, l’appeler dans une scène ou attirer l’attention du staff.</p>' +
			'<div class="tri"><div class="cell"><div class="k">1 · Écrire</div><p>Tape @ puis le début du pseudo : le forum propose les membres.</p></div>' +
			'<div class="cell"><div class="k">2 · Résultat</div><p>Le nom devient un lien doré vers le profil du membre.</p></div>' +
			'<div class="cell"><div class="k">3 · Prévenir</div><p>Le membre mentionné reçoit une notification (la cloche).</p></div></div>' +
			'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>MENTIONNER UN MEMBRE</h2><p class="sub">Le pseudo exact, entre guillemets, précédé d’une arobase.</p>' +
			ex('Mention simple', '@"Gellert Grindelwald"', '<p style="margin:0;font:400 16px/1.7 \'Lora\',serif;color:#e4dfd0">' + m(1, 'Gellert Grindelwald') + '</p>') +
			ex('Mention dans une phrase', 'Merci @"La Mort" pour ton hibou, j\'arrive !', '<p style="margin:0;font:400 16px/1.7 \'Lora\',serif;color:#e4dfd0">Merci ' + m(2, 'La Mort') + ' pour ton hibou, j’arrive !</p>') +
			ex('Plusieurs membres', '@"Gellert Grindelwald" @"La Mort", la scène commence.', '<p style="margin:0;font:400 16px/1.7 \'Lora\',serif;color:#e4dfd0">' + m(1, 'Gellert Grindelwald') + ' ' + m(2, 'La Mort') + ', la scène commence.</p>') +
			'</div></div>' +
			'<div class="step"><div class="num"><span>II</span></div><div><h2>ASTUCES</h2><div style="margin-top:18px">' +
			'<p class="rule"><span>Le plus simple : écris <b>@</b> dans l’éditeur et choisis le membre dans la liste, le forum écrit la balise pour toi.</span></p>' +
			'<p class="rule"><span>Le pseudo doit être <b>exact</b>, avec ses majuscules et ses espaces. Les guillemets sont obligatoires dès qu’il y a un espace.</span></p>' +
			'<p class="rule"><span>Une mention par membre suffit : inutile de le répéter dans le même message.</span></p>' +
			'<p class="rule"><span>Une mention n’est pas une citation : pour reprendre ses paroles, utilise <b>[quote]</b>.</span></p></div></div></div>' +
			'<div class="note"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>À utiliser avec modération : une mention fait sonner la cloche du membre.</span></div></div>';
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-MENTIONS/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Spoilers » : un post qui commence par GUIDE-SPOILERS est remplacé par la mise en page du guide */
(function () {
	function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
	function ex(label, bb, live) {
		return '<div class="ex"><div><div class="lab">' + label + '</div><div class="code"><button class="cp" type="button">Copier</button><pre>' + esc(bb) + '</pre></div></div>' +
			'<div class="live"><div class="lab">Rendu (clique pour déplier)</div>' + live + '</div></div>';
	}
	function sp(title, txt) {
		return '<dl class="codebox spoiler"><dt style="cursor: pointer;" class="spoiler_title">' + title + ':</dt><dd><div class="spoiler_content" hidden="until-found">' + txt + '</div></dd></dl>';
	}
	function build() {
		return '<div class="rvg-box"><div class="eb">Guide · Mise en forme</div>' +
			'<h1>LES <span>SPOILERS</span></h1>' +
			'<p class="in">Un spoiler est un texte caché derrière un titre : on ne le voit que si l’on clique dessus. Sur Revelio, il sert à ne pas gâcher la surprise : une révélation d’intrigue, l’issue d’une scène, un secret de personnage, ou tout ce qui ne doit être lu que par ceux qui le souhaitent.</p>' +
			'<div class="tri"><div class="cell"><div class="k">1 · Cacher</div><p>Le texte est placé entre les balises [spoiler] et [/spoiler].</p></div>' +
			'<div class="cell"><div class="k">2 · Titrer</div><p>Un titre facultatif annonce ce qui se cache dessous.</p></div>' +
			'<div class="cell"><div class="k">3 · Déplier</div><p>Le lecteur clique sur le titre pour lire, à son rythme.</p></div></div>' +
			'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>CACHER UN TEXTE</h2><p class="sub">Deux écritures possibles : avec ou sans titre.</p>' +
			ex('Spoiler sans titre', '[spoiler]Un spoiler sans titre.[/spoiler]', sp('Spoiler', 'Un spoiler sans titre.')) +
			ex('Spoiler avec titre', '[spoiler="Ce que Luna a trouvé"]Derrière l\'étagère des grimoires interdits, un escalier que personne n\'avait jamais signalé.[/spoiler]', sp('Ce que Luna a trouvé', 'Derrière l’étagère des grimoires interdits, un escalier que personne n’avait jamais signalé.')) +
			'</div></div>' +
			'<div class="step"><div class="num"><span>II</span></div><div><h2>MISE EN FORME</h2><p class="sub">Le texte caché accepte la mise en forme habituelle.</p>' +
			ex('Gras et italique dans un spoiler', '[spoiler="La suite"]Il descendait, [b]descendait encore[/b], et l\'air y sentait [i]la pluie[/i].[/spoiler]', sp('La suite', 'Il descendait, <strong>descendait encore</strong>, et l’air y sentait <em>la pluie</em>.')) +
			'</div></div>' +
			'<div class="step"><div class="num"><span>III</span></div><div><h2>BONNES PRATIQUES</h2><div style="margin-top:18px">' +
			'<p class="rule"><span>Donne un <b>titre clair</b> : il dit au lecteur s’il a envie de déplier ou non, sans rien révéler.</span></p>' +
			'<p class="rule"><span>Réserve le spoiler aux <b>vraies surprises</b> : un message entièrement caché se lit mal.</span></p>' +
			'<p class="rule"><span>Pense à <b>fermer</b> la balise [/spoiler], sinon tout le reste du message est caché.</span></p>' +
			'<p class="rule"><span>Mets un guillemet de chaque côté du titre : <b>[spoiler="Titre"]</b>.</span></p></div></div></div>' +
			'<div class="note"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Pour copier un modèle, clique sur <b>Copier</b> et colle-le dans ton message.</span></div></div>';
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-SPOILERS/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Parler au staff » : un post qui commence par GUIDE-STAFF est remplacé par la mise en page du guide */
(function () {
	function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
	function mod(label, bb) {
		return '<div class="ex"><div><div class="lab">' + label + '</div><div class="code"><button class="cp" type="button">Copier</button><pre>' + esc(bb) + '</pre></div></div></div>';
	}
	function build() {
		return '<div class="rvg-box"><div class="eb">Guide · Le staff</div>' +
			'<h1>PARLER <span>AU STAFF</span></h1>' +
			'<p class="in">Une question, une absence à signaler, une demande à faire : le staff de Revelio est là pour t’écouter. Tout se passe dans le <b>Tableau d’affichage</b>, qui contient deux espaces : <b>Absences &amp; pauses</b> pour prévenir de ton absence, et <b>Demandes</b> pour tout ce que tu veux demander au staff. Un sujet ouvert, c’est un échange avec le staff, qui te répond directement dedans.</p>' +
			'<div class="tri"><div class="cell"><div class="k">1 · Choisir</div><p>Absence ou pause : Absences &amp; pauses. Toute autre demande : Demandes.</p></div>' +
			'<div class="cell"><div class="k">2 · Ouvrir un sujet</div><p>Un sujet par absence ou par demande, avec un titre clair et le modèle ci-dessous.</p></div>' +
			'<div class="cell"><div class="k">3 · Échanger</div><p>Le staff répond dans le sujet : tu peux y préciser ou compléter ta demande.</p></div></div>' +
			'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>ABSENCES &amp; PAUSES</h2><p class="sub">Pour prévenir que tu t’éloignes un moment : le staff et tes partenaires de jeu savent à quoi s’en tenir.</p>' +
			mod('Modèle de message', 'ABSENCE COURTE (ou LONGUE)\nDu : 11/11/2026\nRetour : 16/11/2026\nRaison : Vacances\nProphéties : Mes prophéties sont mises en attente jusqu\'à mon retour.\nJoignable : Discord ou Beuglantes') +
			'<div class="lab" style="margin-top:22px">Que mettre dans chaque ligne ?</div>' +
			'<p class="rule"><span><b>Du / Retour</b> : les dates de ton absence. Si tu ne sais pas, indique un retour estimé.</span></p>' +
			'<p class="rule"><span><b>Raison</b> : si tu souhaites la partager.</span></p>' +
			'<p class="rule"><span><b>Prophéties</b> : ce que deviennent tes prophéties en cours pendant ton absence.</span></p>' +
			'<p class="rule"><span><b>Joignable</b> : où te joindre en cas de besoin (Discord, Beuglantes…).</span></p></div></div>' +
			'<div class="step"><div class="num"><span>II</span></div><div><h2>DEMANDES</h2><p class="sub">Pour tout ce que tu veux demander au staff : une question, une modification, un coup de main.</p>' +
			mod('Modèle de message', 'Personnage : Prénom Nom\nObjet : en une phrase\nDétails : ce que tu souhaites, avec les liens utiles (fiche, prophétie…)\nUrgence : aucune / avant le … (facultatif)') +
			'</div></div>' +
			'<div class="step"><div class="num"><span>III</span></div><div><h2>BONNES PRATIQUES</h2><div style="margin-top:18px">' +
			'<p class="rule"><span>Ouvre <b>un sujet par demande</b> : c’est plus simple à suivre et à clore.</span></p>' +
			'<p class="rule"><span>Donne un <b>titre clair</b> : « Absence de Prénom », « Demande : changement d’avatar »…</span></p>' +
			'<p class="rule"><span>Mets les <b>liens</b> utiles (fiche, prophétie concernée) : le staff gagne du temps.</span></p>' +
			'<p class="rule"><span>Réponds dans <b>ton sujet</b> plutôt que d’en ouvrir un nouveau : toute la discussion reste au même endroit.</span></p>' +
			'<p class="rule"><span>Pour interpeller un membre du staff, utilise une <b>mention</b> (voir le guide des mentions).</span></p></div></div></div>' +
			'<div class="note"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Pour copier un modèle, clique sur <b>Copier</b> et colle-le dans ton message.</span></div></div>';
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-STAFF/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Guide « Absences et pauses » : un post qui commence par GUIDE-ABSENCES est remplacé par la mise en page du guide */
(function () {
	function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
	function mod(label, bb) {
		return '<div class="ex"><div><div class="lab">' + label + '</div><div class="code"><button class="cp" type="button">Copier</button><pre>' + esc(bb) + '</pre></div></div></div>';
	}
	function build() {
		return '<div class="rvg-box"><div class="eb">Guide · Hors RP</div>' +
			'<h1>ABSENCES <span>&amp; PAUSES</span></h1>' +
			'<p class="in">Un joueur qui disparaît sans prévenir laisse ses partenaires en suspens. Sur Revelio, tu peux annoncer ton absence en quelques clics : un <b>générateur</b> écrit pour toi le texte du profil et le message à poster. Ton absence apparaît alors à côté de ton nom, partout sur le forum, pour que tout le monde sache que tes réponses peuvent tarder.</p>' +
			'<div style="margin-top:22px"><a class="gbtn" href="/h8-absences-pauses">Ouvrir le générateur</a><a class="gbtn o" href="/f51-absences-pauses">Voir les absences en cours</a></div>' +
			'<div class="tri"><div class="cell"><div class="k">1 · Générer</div><p>Tu choisis ton type d’absence, tes dates et le sort de tes prophéties.</p></div>' +
			'<div class="cell"><div class="k">2 · Copier</div><p>Le générateur te donne un court texte pour ton profil et un message à poster.</p></div>' +
			'<div class="cell"><div class="k">3 · Poster</div><p>Tu colles le texte dans ton profil et tu postes le message dans Absences &amp; pauses.</p></div></div>' +
			'<div class="step" style="margin-top:34px"><div class="num"><span>I</span></div><div><h2>CHOISIR SON TYPE</h2><p class="sub">Deux cas, selon la durée.</p>' +
			'<div class="tri" style="margin-top:18px;grid-template-columns:repeat(2,1fr)"><div class="cell"><div class="k">Absence courte</div><p>Jusqu’à deux semaines. Un message suffit : tes prophéties peuvent continuer sans toi ou attendre ton retour.</p></div>' +
			'<div class="cell"><div class="k">Pause longue</div><p>De deux semaines à trois mois. Indique une date de retour ; à ton retour, retire le mot de ton profil.</p></div></div>' +
			'<p class="rule" style="margin-top:20px"><span><b>Sans nouvelles</b> pendant plus de trois mois : le staff te contacte avant de libérer ton personnage.</span></p></div></div>' +
			'<div class="step"><div class="num"><span>II</span></div><div><h2>CE QUE PRODUIT LE GÉNÉRATEUR</h2><p class="sub">Deux textes prêts à copier, à deux endroits différents.</p>' +
			mod('Dans ton profil, champ « Absence »', 'Absent jusqu’au 16/11/2026') +
			'<p class="rule" style="margin-top:14px"><span>Ce texte fait apparaître un badge <b>Absent</b> (ou <b>En pause</b>) à côté de ton nom, sur tes messages et sur ton profil.</span></p>' +
			mod('Le message à poster dans Absences & pauses', 'ABSENCE COURTE\nDu : 11/11/2026\nRetour : 16/11/2026\nRaison : Vacances\nProphéties : Mes prophéties sont mises en attente jusqu\'à mon retour.\nJoignable : Discord ou Beuglantes') +
			'<p class="rule" style="margin-top:14px"><span>Le forum met ce message en forme tout seul : une carte avec ton retour prévu, ta raison et ce que deviennent tes prophéties.</span></p></div></div>' +
			'<div class="step"><div class="num"><span>III</span></div><div><h2>LE SORT DE TES PROPHÉTIES</h2><p class="sub">Le générateur te propose trois formules.</p>' +
			'<p class="rule" style="margin-top:18px"><span><b>Elles continuent sans toi</b> : ton personnage devient un PNJ.</span></p>' +
			'<p class="rule"><span><b>Elles sont mises en attente</b> jusqu’à ton retour.</span></p>' +
			'<p class="rule"><span><b>Ton personnage quitte la scène</b> : à tes partenaires de conclure.</span></p></div></div>' +
			'<div class="step"><div class="num"><span>IV</span></div><div><h2>AU RETOUR</h2><div style="margin-top:18px">' +
			'<p class="rule"><span>Retire le texte du champ <b>Absence</b> de ton profil : le badge disparaît.</span></p>' +
			'</div></div></div>' +
			'<div class="note"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><span>Prévenir, c’est laisser le jeu vivre sans toi.</span></div></div>';
	}
	function run() {
		var list = document.querySelectorAll('.postbody .content');
		for (var i = 0; i < list.length; i++) {
			var c = list[i];
			if (c.getAttribute('data-rvg') || !/^\s*GUIDE-ABSENCES/.test(c.textContent)) continue;
			c.setAttribute('data-rvg', '1');
			c.innerHTML = build();
		}
	}
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();

/* Image de lieu agrandie au clic (posts guides : <img class="rvz">) */
(function () {
	if (window.__rvzInit) return; window.__rvzInit = 1;
	var ov = null;
	function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function close() { if (ov) { ov.classList.remove('on'); document.documentElement.classList.remove('rvz-lock'); } }
	function open(img) {
		var box = img.closest('.rvg-box') || document;
		var h1 = box.querySelector('h1'), par = box.querySelector('.rvg-par'), acc = box.querySelector('.rvg-acc');
		var title = (h1 && h1.textContent.trim()) || img.getAttribute('alt') || '';
		var eb = ((par && par.textContent.trim()) || '') + ' · Lieu';
		if (!ov) {
			ov = document.createElement('div');
			ov.className = 'rvz-ov';
			ov.setAttribute('role', 'dialog');
			ov.setAttribute('aria-modal', 'true');
			document.body.appendChild(ov);
			ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.rvz-x')) close(); });
		}
		ov.innerHTML = '<div class="rvz-pan"><div class="rvz-eb">' + esc(eb) + '</div><div class="rvz-ti">' + esc(title) + '</div>' +
			'<div class="rvz-dv"><i></i><b></b><i></i></div><img class="rvz-big" src="' + esc(img.currentSrc || img.src) + '" alt="' + esc(title) + '">' +
			(acc ? '<div class="rvz-cap">' + esc(acc.textContent.trim()) + '</div>' : '') +
			'<button type="button" class="rvz-x">Fermer</button></div>';
		ov.classList.add('on');
		document.documentElement.classList.add('rvz-lock');
		var b = ov.querySelector('.rvz-x'); if (b) b.focus();
	}
	document.addEventListener('click', function (e) {
		var t = e.target;
		if (t && t.tagName === 'IMG' && t.classList.contains('rvz')) { e.preventDefault(); open(t); }
	});
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

/* ===== REVELIO : page « Confirmer » (déplacer un sujet) : liste de forums sans le préfixe « | |-- », indentation propre ===== */
(function () {
	function go() { try {
		var sel = document.querySelector('form select[name="new_forum"]');
		if (!sel) { return; }
		Array.prototype.forEach.call(sel.options, function (o) {
			var m = o.text.match(/^[\s\u00a0|\-]*/)[0];
			var depth = (m.match(/\|/g) || []).length;
			var clean = o.text.slice(m.length);
			if (clean) { o.text = new Array(Math.max(depth - 1, 0) + 1).join('\u00a0\u00a0\u00a0') + clean; }
		});
	} catch (e) { } }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* REVELIO : page « Contacter le staff » (/contact) : raisons en boutons, encarts d'aide. */
(function () {
	function go() { try {
		var f = document.getElementById('form_contact'); if (!f || /rv-ct/.test(document.documentElement.className)) { return; }
		document.documentElement.className += ' rv-ct';
		var panel = f.closest ? f.closest('.panel') : f.parentNode.parentNode;
		var h1 = document.querySelector('h1.page-title'); if (h1) { h1.textContent = 'Contacter le staff'; }
		var sub = document.getElementById('subject'); var msg = document.getElementById('message');
		if (h1 && h1.parentNode) { var eb = document.createElement('div'); eb.className = 'rv-ct-eb'; eb.textContent = 'REVELIO · LE STAFF'; h1.parentNode.insertBefore(eb, h1); }
		var intro = document.createElement('p'); intro.className = 'rv-ct-intro';
		intro.textContent = 'Une question, un souci technique, une image à retirer ? Écris-nous un hibou : le staff te répondra par message privé ou par mail.';
		if (h1 && h1.parentNode) { h1.parentNode.insertBefore(intro, h1.nextSibling); }
		var tp = [['Question sur le jeu', 'Question sur le jeu'], ['Problème technique', 'Problème technique'], ['Retrait de contenu', 'Retrait de contenu'], ['Candidature ou partenariat', 'Candidature ou partenariat'], ['Autre', '']];
		var box = document.createElement('div'); box.className = 'rv-ct-top';
		box.innerHTML = '<div class="rv-ct-lab">DE QUOI S’AGIT-IL ?</div><div class="rv-ct-chips"></div>';
		var chips = box.lastChild;
		tp.forEach(function (t) {
			var b = document.createElement('button'); b.type = 'button'; b.className = 'rv-ct-chip'; b.textContent = t[0];
			b.onclick = function () {
				Array.prototype.forEach.call(chips.children, function (c) { c.className = 'rv-ct-chip'; });
				b.className = 'rv-ct-chip on'; if (sub) { sub.value = t[1]; sub.focus(); }
			};
			chips.appendChild(b);
		});
		f.insertBefore(box, f.firstChild);
		if (msg) { msg.setAttribute('placeholder', 'Explique-nous la situation. Pour un souci technique, indique la page et l’appareil (PC ou téléphone).'); }
		if (msg && msg.parentNode) { var nt = document.createElement('p'); nt.className = 'rv-ct-note'; nt.textContent = 'Un compte est nécessaire pour recevoir la réponse en message privé. Sinon, laisse un moyen de te joindre dans ton message.'; msg.parentNode.appendChild(nt); }
		Array.prototype.forEach.call(f.querySelectorAll('label'), function (lb) { var n = lb.lastChild; if (n && n.nodeType === 3) { n.nodeValue = n.nodeValue.replace(/\s*:\s*$/, ''); } });
		var ts = f.querySelector('.cf-turnstile'), sb = f.querySelector('fieldset.submit-buttons');
		if (ts && sb) { var ft = document.createElement('div'); ft.className = 'rv-ct-foot'; f.insertBefore(ft, ts); ft.appendChild(ts); ft.appendChild(sb); }
		var side = document.createElement('div'); side.className = 'rv-ct-side';
		side.innerHTML = '<div class="rv-ct-card"><b>Avant d’écrire</b><p>La plupart des réponses sont dans le <a href="/h5-guidebook">Guide du jeune sorcier</a>, le <a href="/t15-reglement-interieur">règlement</a> et la FAQ.</p></div>' +
			'<div class="rv-ct-card"><b>Retrait d’un contenu</b><p>Image, texte ou personnage à retirer (droit d’auteur) : choisis « Retrait de contenu » et indique le lien exact de la page.</p></div>' +
			'<div class="rv-ct-card"><b>Plus rapide ?</b><p>Le staff est aussi sur le <a href="https://discord.gg/Hr24pPb9GU" target="_blank" rel="noopener">Discord de Revelio</a>, pour les questions courtes.</p></div>';
		var wrap = document.createElement('div'); wrap.className = 'rv-ct-wrap';
		panel.parentNode.insertBefore(wrap, panel); wrap.appendChild(panel); wrap.appendChild(side);
	} catch (e) { } }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();

/* REVELIO — SUJET DE VOTE : deux boutons par top-site, chrono de 2 h par membre, réponse « Voté ! » automatique.
   RV_VOTE_T = numéro du sujet (0 = tout est désactivé). Le premier message du sujet contient <div class="rvv-g"></div>. */
window.RV_VOTE_T = window.RV_VOTE_T || 106;
/* vrai si ce lien est le sujet de vote (retiré des « Derniers hiboux ») */
function rvVote(h) { return !!window.RV_VOTE_T && new RegExp('^/t' + window.RV_VOTE_T + '(p\\d+)?-').test(h || ''); }
(function () {
  var TID = window.RV_VOTE_T || 0, H = 7200000, FLOOD = 11000;
  var S = [['fp', 'Forum RPG Portal', 'https://www.forumrpg.fr/vote/revelio-forum-rpg-harry-potter-ndgs8x'], ['ap', 'Airpéger', 'https://www.rpg-tops.com/vote/6b29bf2114f32a3a109d559c']];
  var U, UID, ME, KEY, st, topic = false, tab, vol, W, sig = '', open = false, list = [], busy = false, err = '', simple = false, fin = 0;
  function site(k) { return k === 'ap' ? S[1] : S[0]; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML.replace(/"/g, '&quot;'); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function read() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { } st = o && typeof o === 'object' ? o : {}; st.fp = +st.fp || 0; st.ap = +st.ap || 0; st.q = st.q || []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  function left(k) { return Math.max(0, Math.min(H, st[k] + H - Date.now())); }
  function parts(ms) { var t = Math.ceil(ms / 1000); return [Math.floor(t / 3600), Math.floor(t % 3600 / 60), t % 60]; }
  function long(ms) { var a = parts(ms); return a[0] + ':' + p2(a[1]) + ':' + p2(a[2]); }
  function clock(t) { var d = new Date(t); return d.getHours() + ' h ' + p2(d.getMinutes()); }
  function get(u) { return fetch(u, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); }); }
  function turl(n) { return '/t' + TID + (n ? 'p' + n : '') + '-faites-rayonner-revelio'; }

  /* ---- lecture des votes dans le sujet ---- */
  function when(s) {
    var m = (s || '').match(/(\d{1,2}):(\d{2})/); if (!m) { return 0; }
    var d = new Date(), f = s.match(/(\d{1,2})\s+([^\s\d]{3})[^\s\d]*\s+(\d{4})/), i;
    if (f) { i = ['jan', 'fév', 'mar', 'avr', 'mai', 'jui', 'jul', 'aoû', 'sep', 'oct', 'nov', 'déc'].indexOf(f[2].toLowerCase()); if (/juil/i.test(s)) { i = 6; } if (i < 0) { return 0; } d = new Date(+f[3], i, +f[1]); }
    else if (/hier/i.test(s)) { d.setDate(d.getDate() - 1); } else if (!/aujourd/i.test(s)) { return 0; }
    d.setHours(+m[1], +m[2], 0, 0); return d.getTime();
  }
  function votes(doc) {
    var out = [];
    Array.prototype.forEach.call(doc.querySelectorAll('.post'), function (p) {
      var c = p.querySelector('.postbody .content') || p.querySelector('.content'), n = p.querySelector('.postprofile-name'); if (!c || !n) { return; }
      var t = c.textContent.replace(/\s+/g, ' ').trim(); if (!/^Voté\s?!/i.test(t) || t.length > 60) { return; }
      var d = p.querySelector('.topic-date'), im = p.querySelector('.postprofile-avatar img'), sp = n.querySelector('[style*="color"]'), a = n.querySelector('a');
      out.push({ el: p, id: p.id, n: n.textContent.replace(/\s+/g, ' ').trim(), t: when(d ? d.textContent : ''), k: [/airp/i.test(t) ? 'ap' : '', /portal/i.test(t) ? 'fp' : ''].filter(Boolean), av: im ? im.getAttribute('src') : '', c: sp ? sp.style.color : '', h: a ? a.getAttribute('href') : '' });
    });
    return out;
  }
  function lastStart(doc) { var m = 0; Array.prototype.forEach.call(doc.querySelectorAll('.pagination a[href]'), function (a) { var x = a.getAttribute('href').match(/\/t\d+p(\d+)/) || a.getAttribute('href').match(/[?&]start=(\d+)/); if (x && +x[1] > m) { m = +x[1]; } }); return m; }
  function step(doc) { var b = 1e9; Array.prototype.forEach.call(doc.querySelectorAll('.pagination a[href]'), function (a) { var x = a.getAttribute('href').match(/\/t\d+p(\d+)/) || a.getAttribute('href').match(/[?&]start=(\d+)/); if (x && +x[1] > 0 && +x[1] < b) { b = +x[1]; } }); return b === 1e9 ? 0 : b; }
  /* du plus récent au plus ancien, 24 h au plus, 5 pages au plus */
  function collect() {
    return get(turl(0)).then(function (first) {
      var all = votes(first), max = lastStart(first); fin = max; var sz = step(first), n = 0;
      function back(s) {
        if (!sz || s <= 0 || n++ >= 5) { return all; }
        return get(turl(s)).then(function (d) { var v = votes(d); all = all.concat(v); var old = v.length && Math.min.apply(null, v.map(function (x) { return x.t || Date.now(); })) < Date.now() - 86400000; return old ? all : back(s - sz); });
      }
      return Promise.resolve(back(max)).then(function (r) {
        /* décalage d'heure entre le profil et l'appareil : jamais de vote dans le futur */
        var off = 0; r.forEach(function (v) { while (v.t - off > Date.now() + 120000) { off += 3600000; } }); r.forEach(function (v) { v.t -= off; });
        r.sort(function (a, b) { return b.t - a.t; }); return r;
      });
    });
  }
  function sync() {
    return collect().then(function (r) {
      list = r; read();
      r.forEach(function (v) { if (v.n === ME) { v.k.forEach(function (k) { /* heure affichée à la minute près : on ne recule pas un chrono plus précis */ if (v.t > st[k] + 60000) { st[k] = v.t; } }); } });
      st.sync = Date.now(); save(); draw(); if (topic) { register(); }
    })['catch'](function () { });
  }

  /* ---- envoi de la réponse, avec la file d'attente de l'anti-flood ---- */
  function post(k) {
    return get('/post?t=' + TID + '&mode=reply').then(function (d) {
      var f = null; Array.prototype.forEach.call(d.querySelectorAll('form'), function (x) { if (!f && x.querySelector('[name="message"]')) { f = x; } });
      if (!f) { throw new Error('formulaire'); }
      var b = new URLSearchParams();
      Array.prototype.forEach.call(f.elements, function (e) { if (!e.name || e.name === 'message' || e.name === 'notify' || e.type === 'submit' || e.type === 'button' || ((e.type === 'checkbox' || e.type === 'radio') && !e.checked)) { return; } b.append(e.name, e.value); });
      b.append('message', 'Voté ! 🗳 ' + site(k)[1]); b.append('post', 'Envoyer');
      return fetch('/post', { method: 'POST', credentials: 'same-origin', body: b });
    }).then(function (r) { return r.text(); }).then(function (t) { if (/enregistr[ée] avec succ/i.test(t)) { return true; } if (/contr[ôo]le du flood/i.test(t)) { return false; } throw new Error('refus'); });
  }
  function flush(tries) {
    read(); st.q = st.q.filter(function (x) { return Date.now() - x.t < 900000; });
    if (busy || !st.q.length) { save(); return; }
    /* un seul onglet envoie à la fois */
    if (st.lock && Date.now() - st.lock < 20000 && st.by !== flush.id) { setTimeout(function () { flush(tries); }, 21000); return; }
    busy = true; st.lock = Date.now(); st.by = flush.id; save();
    var x = st.q[0];
    post(x.k).then(function (ok) {
      read(); busy = false;
      if (ok) { err = ''; st.q = st.q.filter(function (y) { return y.t !== x.t; }); st.lock = 0; save(); draw(); if (topic) { sync().then(neuf); } if (st.q.length) { setTimeout(function () { flush(0); }, FLOOD); } return; }
      save(); setTimeout(function () { flush(tries || 0); }, FLOOD);
    })['catch'](function () {
      busy = false; read(); st.lock = 0; save(); tries = (tries || 0) + 1;
      if (tries < 3) { setTimeout(function () { flush(tries); }, FLOOD); } else { err = 'Ton chrono tourne, mais ta réponse n’a pas pu partir. Elle sera renvoyée à la prochaine page.'; draw(); }
    });
  }
  flush.id = String(Math.random());

  /* ---- affichage ---- */
  function lien(k) { var s = site(k); return '<a class="rvt-s" href="' + s[2] + '" target="_blank" rel="noopener">' + s[1] + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5h11v11M19 5 6 18"/></svg></a>'; }
  function duo(k) { var s = site(k), r = st.ask === k; return '<div class="rvt-2"><a class="rvt-b' + (r ? '' : ' p') + '" data-rvv="voter" data-k="' + k + '" href="' + s[2] + '" target="_blank" rel="noopener" aria-label="Aller voter sur ' + s[1] + '">Aller voter</a>' + (ME ? '<button type="button" class="rvt-b' + (r ? ' p' : '') + '" data-rvv="oui" data-k="' + k + '" aria-label="J’ai voté sur ' + s[1] + '">J’ai voté</button>' : '') + '</div>'; }
  function draw() {
    var ok = S.filter(function (s) { return !left(s[0]); }), s2 = [st.ask, open, ok.length, st.fp, st.ap, err].join('|');
    if (W) {
      var m = Math.min(left('fp'), left('ap')), a = parts(m);
      W.className = 'rvt' + (ok.length ? ' ok' : '') + (open ? ' open' : '');
      tab.querySelector('b').textContent = ok.length ? 'Voter' : a[0] + ':' + p2(a[1]); tab.querySelector('small').textContent = p2(a[2]) + ' s';
      tab.querySelector('i').style.height = (100 - m / H * 100) + '%'; tab.setAttribute('aria-expanded', open);
      if (s2 !== sig) { tab.setAttribute('aria-label', ok.length ? 'Un vote est disponible' : 'Prochain vote à ' + clock(Date.now() + m)); }
    }
    if (s2 !== sig) {
      sig = s2;
      if (W) {
        vol.innerHTML = '<button type="button" class="rvt-x" data-rvv="fermer" aria-label="Replier">×</button><p class="rvt-t">' + (st.ask && !left(st.ask) ? 'Te revoilà !' : ok.length ? 'Un vote t’attend' : 'Merci pour ton vote') + '</p>' +
          S.map(function (s) { var k = s[0], c = left(k); return '<div class="rvt-l' + (c ? '' : ' duo') + '"><span>' + lien(k) + (c ? '<em>à nouveau à ' + clock(st[k] + H) + '</em>' : '') + '</span>' + (c ? '<strong data-rvt="' + k + '"></strong>' : duo(k)) + '</div>'; }).join('') +
          (err ? '<p class="rvt-q">' + err + '</p>' : '') + '<a class="rvt-r" href="' + turl(0) + '">Voir qui a voté</a>';
      }
      if (topic) {
        S.forEach(function (s) {
          var k = s[0], c = document.getElementById('rvv-' + k); if (!c) { return; }
          c.innerHTML = '<h2>' + lien(k) + '</h2>' + (left(k) ? '<div class="d"><b data-rvt="' + k + '"></b>Tu pourras revoter à ' + clock(st[k] + H) + '.</div><a class="rvt-b" href="' + s[2] + '" target="_blank" rel="noopener" aria-label="Ouvrir ' + s[1] + '">Ouvrir le site</a>' :
            '<div class="d">' + (!ME ? 'Connecte-toi pour lancer ton chrono.' : st.ask === k ? 'Te revoilà ! Clique sur « J’ai voté » pour lancer ton chrono.' : 'Ton vote est disponible.') + '</div>' + duo(k)) + (err && k === 'ap' ? '<div class="d">' + err + '</div>' : '');
        });
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-rvt]'), function (e) { e.textContent = long(left(e.getAttribute('data-rvt'))); });
  }
  /* en vue habituelle, la page ne se recharge pas après un vote : on propose d'aller lire le message */
  function neuf() {
    var z = document.getElementById('rvv-new'), v = list.filter(function (x) { return x.n === ME; }).sort(function (a, b) { return +(b.id || '').slice(1) - +(a.id || '').slice(1); })[0]; if (!z || !v) { return; }
    z.innerHTML = 'Ta réponse est postée. <button type="button" class="rvv-f" data-rvv="lire" data-h="' + turl(fin) + '#' + (v.id || '').slice(1) + '">Voir mon message</button>';
  }
  function rows() {
    var by = {}, out = [];
    list.forEach(function (v) { if (v.t < Date.now() - 86400000) { return; } var o = by[v.n]; if (!o) { by[v.n] = o = { v: v, k: {} }; out.push(o); } if (o.v.t - v.t < H) { v.k.forEach(function (k) { o.k[k] = 1; }); } });
    return out;
  }
  function register() {
    var L = document.getElementById('rvv-l'), N = document.getElementById('rvv-n'), B = document.getElementById('rvv-b'); if (!L) { return; }
    var r = rows(), all = L.classList.contains('all');
    L.innerHTML = r.map(function (o, i) { var v = o.v, a = Object.keys(o.k), c = esc(v.c || '#d9b36a'); return '<div class="rvv-r' + (i > 7 ? ' x' : '') + '" style="--c:' + c + '">' + (v.av ? '<img class="a" src="' + esc(v.av) + '" alt="">' : '<span class="a">' + esc(v.n.charAt(0)) + '</span>') + '<span>' + (v.h ? '<a href="' + esc(v.h) + '"><b>' + esc(v.n) + '</b></a>' : '<b>' + esc(v.n) + '</b>') + ' a voté sur ' + (a.length > 1 ? 'les deux sites' : a.length ? site(a[0])[1] : 'un des sites') + '</span><time>' + clock(v.t) + '</time></div>'; }).join('') || '<p class="rvv-0">Personne n’a encore voté ces dernières 24 heures. À toi d’ouvrir le bal !</p>';
    N.textContent = r.length ? r.length + (r.length > 1 ? ' membres' : ' membre') + ' en 24 h' : '';
    B.style.display = r.length > 8 ? '' : 'none'; B.setAttribute('data-n', r.length - 8); more(B, all);
  }
  function more(b, on) { var n = +b.getAttribute('data-n'); b.textContent = on ? 'Réduire' : b.classList.contains('rvv-m') ? (n > 1 ? 'Voir les ' + n + ' autres' : 'Voir 1 autre') : 'Voir plus'; b.setAttribute('aria-expanded', on); }

  /* le sujet lui-même : messages habituels par défaut, vue simplifiée (registre) au choix de chacun */
  function vue(s) { return '<div class="rvv-vue" role="group" aria-label="Affichage des votes"><button type="button" data-rvv="vue" data-v="0" aria-pressed="' + !s + '">Messages</button><button type="button" data-rvv="vue" data-v="1" aria-pressed="' + s + '">Vue simplifiée</button></div>'; }
  function page() {
    var g = document.querySelector('.rvv-g'), V = votes(document), d = document.createElement('div');
    try { simple = localStorage.getItem('rvv_simple') === '1'; } catch (e) { }
    d.className = 'rvv-reg';
    if (!g) { /* page 2 et suivantes */
      if (simple && V.length && V.length === document.querySelectorAll('.post .postprofile-name').length) { location.replace(turl(0)); return; }
      var f = document.querySelector('.rv-vt .post'); if (f) { d.innerHTML = '<div class="rvv-h"><h3>Les votes</h3>' + vue(false) + '</div>'; f.parentNode.insertBefore(d, f); } return;
    }
    topic = true; document.documentElement.classList.add('rvv-page');
    g.innerHTML = '<div class="rvv-c" id="rvv-fp"></div><div class="rvv-c" id="rvv-ap"></div>';
    V.forEach(function (v) { v.el.classList.add('rvv-vote'); });
    d.innerHTML = '<div class="rvv-h"><h3></h3>' + vue(simple) + '</div><p class="rvv-new" id="rvv-new" role="status"></p><div class="rvv-s"><span id="rvv-n"></span><div id="rvv-l"><p class="rvv-0">Lecture des votes…</p></div><button type="button" class="rvt-b rvv-m" id="rvv-b" data-rvv="plus" data-m="rvv-l" style="display:none"></button></div>';
    var po = g.closest('.post'); po.parentNode.insertBefore(d, po.nextSibling); mode();
  }
  function mode() {
    document.documentElement.classList.toggle('rvv-simple', simple); document.querySelector('.rvv-h h3').textContent = simple ? 'Qui a voté' : 'Les votes';
    Array.prototype.forEach.call(document.querySelectorAll('.rvv-vue button'), function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-v') === '1') === simple); });
  }
  /* carte « Participants » de tous les sujets : 8 noms, puis voir plus */
  function gens(n) {
    var h = null; Array.prototype.forEach.call(document.querySelectorAll('.rv-aside .rv-card h4'), function (x) { if (/^Participants/.test(x.textContent)) { h = x; } });
    if (!h) { if (n < 20 && document.querySelector('.rv-vt')) { setTimeout(function () { gens(n + 1); }, 250); } return; }
    var c = h.parentNode, li = c.querySelectorAll('li'); if (c.id === 'rvv-p' || li.length <= 8) { return; }
    c.id = 'rvv-p'; h.insertAdjacentHTML('beforeend', ' <span>' + li.length + '</span>');
    Array.prototype.forEach.call(li, function (x, i) { if (i > 7) { x.classList.add('x'); } });
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rvv-f'; b.setAttribute('data-rvv', 'plus'); b.setAttribute('data-m', 'rvv-p'); more(b, false); c.appendChild(b);
  }

  function click(e) {
    var b = e.target.closest ? e.target.closest('[data-rvv]') : null;
    if (!b) { if (open && W && !W.contains(e.target)) { open = false; draw(); } return; }
    var a = b.getAttribute('data-rvv'), k = b.getAttribute('data-k');
    if (a === 'plus') { var z = document.getElementById(b.getAttribute('data-m')); more(b, z.classList.toggle('all')); return; }
    if (a === 'vue') {
      simple = b.getAttribute('data-v') === '1'; try { localStorage.setItem('rvv_simple', simple ? '1' : '0'); } catch (x) { }
      if (topic) { mode(); } else if (simple) { location.href = turl(0); } return;
    }
    if (a === 'lire') { location.replace(b.getAttribute('data-h')); location.reload(); return; }
    if (a === 'ouvrir') { open = true; draw(); return; }
    if (a === 'fermer') { open = false; draw(); return; }
    if (!ME) { return; }
    read();
    /* on laisse le lien s'ouvrir avant de redessiner */
    if (a === 'voter') { st.ask = k; save(); setTimeout(draw, 60); return; }
    if (a === 'oui') { if (left(k)) { draw(); return; } st[k] = Date.now(); st.ask = ''; st.q.push({ k: k, t: Date.now() }); save(); draw(); flush(0); }
  }
  function go() {
    gens(0); document.addEventListener('click', click);
    if (!TID) { return; }
    U = window._userdata || {}; UID = +U.user_id > 0 && +U.session_logged_in === 1 ? +U.user_id : 0; ME = UID ? String(U.username || '') : ''; KEY = 'rv_vote:' + UID; read();
    if (!ME) { st = { fp: 0, ap: 0, q: [] }; }
    var here = new RegExp('^/t' + TID + '(p\\d+)?-').test(location.pathname); if (here) { page(); }
    if (ME && !here && !/^\/(admin|post|privmsg|login)/.test(location.pathname)) {
      W = document.createElement('aside'); W.className = 'rvt'; W.setAttribute('aria-label', 'Chrono de vote');
      W.innerHTML = '<button type="button" class="rvt-tab" data-rvv="ouvrir" aria-expanded="false"><i></i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7.5 3v3.5c0 2.5 4.5 3.8 4.5 5.5s-4.5 3-4.5 5.5V21M16.5 3v3.500c0 2.500-4.500 3.800-4.500 5.500s4.500 3 4.500 5.500V21"/></svg><b></b><small></small></button><div class="rvt-vol"></div>';
      document.body.appendChild(W); tab = W.querySelector('.rvt-tab'); vol = W.querySelector('.rvt-vol');
    }
    if (!topic && !W) { return; }
    draw(); setInterval(draw, 1000);
    if (ME) { window.addEventListener('storage', function (e) { if (e.key === KEY) { read(); draw(); } }); flush(0); }
    /* le sujet fait foi : on retrouve son chrono sur un autre appareil */
    if (topic) { sync(); } else if (!st.sync || Date.now() - st.sync > 900000) { setTimeout(sync, 1500); }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); } else { go(); }
})();
