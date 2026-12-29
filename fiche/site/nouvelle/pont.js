/* Relie la fiche au serveur : connexion, lecture et écriture. Les autres scripts lisent window.PONT ; sans lui ils tournent en démonstration. */
(() => {
const STAFF_SEUL = false // true ferme la page aux joueurs (staff seulement)
const TOKEN = 'rv_fiche_jeton', FORUM = 'https://reveliorpg.forumactif.com/'
const SCRIPTS = ['data.js', 'cores.js', 'flex.js', 'atelier.js', 'xviii.js', 'ollivander.js'], PAGE = ['registre.js', 'patron.js']
const DEMO = window.DEMO51 // la maquette : tout s'ouvre, rien n'est envoyé
if (!DEMO) window.HD58 = true // les baguettes en ligne : un fichier par image
const token = () => { try { return localStorage.getItem(TOKEN) } catch { return memo } }
let memo = null
const setToken = t => { memo = t; try { t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN) } catch {} }

async function call(method, path, body) {
  if (DEMO) return path === '/liaison/code' ? { code: 'REVELIO-7F3A-C21D' } : {}
  const head = {}
  if (token()) head.Authorization = 'Bearer ' + token()
  if (body !== undefined) head['Content-Type'] = 'application/json'
  let r, data
  try { r = await fetch(path, { method, headers: head, body: body === undefined ? undefined : JSON.stringify(body) }) } catch { throw Error('Le serveur des fiches ne répond pas. Vérifie ta connexion.') }
  try { data = await r.json() } catch { data = {} }
  if (r.ok) return data
  if (r.status === 401 && token() && path !== '/connexion') { setToken(null); location.reload() }
  throw Object.assign(Error(data.erreur || 'Le serveur a répondu une erreur (' + r.status + ').'), { status: r.status, data })
}

/* ---------- traduction : fiche du serveur vers fiche de la page ---------- */
const HOUSES = ['Gryffondor', 'Serdaigle', 'Serpentard', 'Poufsouffle']
const TO_PAGE = { 'Ministère': 'Ministère de la Magie', Serpentcendres: 'Mages noirs' }, TO_SERVER = Object.fromEntries(Object.entries(TO_PAGE).map(x => x.reverse()))
const ACCESS = { aucun: 'Jamais connecté', provisoire: 'Mot de passe provisoire', actif: 'Compte actif' }
const KARMA = ['heroique', 'bon', 'neutre', 'mauvais', 'chaotique']
const day = iso => new Date(iso).toLocaleDateString('fr-FR', { dateStyle: 'long' })
const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, ' ').trim()
const like = (list, v) => list.find(x => plain(x) === plain(v))

function rowOf(f, old) {
  const c = f.avatar_cadre?.split(',').map(Number) || [50, 18, 1], row = old || {}
  Object.assign(row, {
    id: String(f.uid), name: ([f.prenom, f.nom].filter(Boolean).join(' ') || f.pseudo || row.pseudo || 'Membre n° ' + f.uid).replace(/[<>&"]/g, ''), faction: TO_PAGE[f.groupe] || f.groupe || 'Sorciers', year: f.annee || 0,
    made: f.cree_le ? day(f.cree_le) : row.made || 'oui', link: f.presentation ? FORUM + 't' + f.presentation + '-presentation' : '',
    shot: f.avatar_url ? { src: f.avatar_url.replace(/^http:/i, 'https:'), x: c[0], y: c[1], z: c[2] } : null,
  })
  if (f.fonction) Object.assign(row, { role: f.fonction === 'aucun' ? '' : f.fonction, post: f.poste || '' })
  if (f.pseudo) row.pseudo = f.pseudo
  if (f.acces in ACCESS) row.access = ACCESS[f.acces]
  row.access ??= ''
  return row
}
function wandOf(b) {
  if (!b.choisie || !b.bois) return
  const handle = like(grips, b.style), wood = like(timbers, b.bois), core = like(arcana.map(a => a[0]), b.coeur), shaft = like(forms55, b.variante), flex = like(FLEX, b.souplesse), cm = Math.round((b.longueur || 11.8) * 2.54)
  const wand = { handle: handle || grips[0], wood: wood || 'Noyer', core: core || arcana[0][0], flex: flex || 'Solide', length: Math.max(22, Math.min(38, cm)) + ' cm', shaft: shaft || forms55[0] }
  // baguette choisie dans l'ancien atelier : ce qui n'existe plus est rappelé tel quel sur la page
  if (!handle || !wood || !core) wand.old = [b.bois, b.coeur, 'poignée ' + [b.style, b.variante].filter(Boolean).join(' '), b.souplesse, cm + ' cm'].filter(Boolean).join(', ')
  return wand
}
const FIELDS = { alias: 'surnom', citation: 'phrase d’ouverture', resume: 'histoire', motivation: 'motivation', origine: 'origine', presentation: 'lien de la présentation', avatar_url: 'portrait', avatar_cadre: 'cadrage du portrait' }
function auditOf(h) {
  const d = h.details || {}, names = { sort: id => spells.find(s => s.id === id)?.nom || id, thing: id => PONT.names.get(id) || id }
  const text = {
    'bourse.mouvement': () => ['Gallions', (d.montant > 0 ? '+' : '') + d.montant + ' G'], 'sort.accorde': () => ['Sort attribué', d.nom], 'sort.force': () => ['Sort attribué', d.nom], 'sort.retire': () => ['Sort retiré', names.sort(d.sort)],
    'objet.ajout': () => ['Objet ajouté', names.thing(d.objet) + ' × ' + d.qte], 'objet.retrait': () => ['Objet retiré', names.thing(d.objet) + (d.qte ? ' × ' + d.qte : '')],
    'fiche.modification': () => { const k = Object.keys(d.changements || {}); return [k.includes('baguette_choisie') ? 'Baguette rouverte' : k.includes('patronus_choisi') ? 'Patronus rouvert' : 'Fiche modifiée', k.length ? 'Champs : ' + k.map(x => x.replace(/_/g, ' ')).join(', ') : 'Aucun changement'] },
    'fiche.joueur': () => ['Fiche modifiée par le joueur', Object.keys(d.changements || {}).filter(k => k !== 'avatar_cadre' || !d.changements.avatar_url).map(k => FIELDS[k] || k).join(', ')],
    'fiche.baguette': () => d.attribue && ['Baguette attribuée', [d.style, d.bois, d.coeur].join(', ')], 'fiche.patronus': () => d.attribue && ['Patronus attribué', d.patronus],
    'fiche.patronus_prevu': () => d.patronus ? ['Patronus préparé en secret', d.patronus] : ['Patronus préparé annulé', 'le tirage redevient libre'],
    'fiche.creation': () => ['Fiche générée', ''], 'compte.mot_de_passe_temporaire': () => ['Mot de passe provisoire donné', ''], 'fiche.suppression': () => ['Fiche supprimée', ''], 'fiche.recuperation': () => ['Fiche récupérée', ''], 'fiche.archivage': () => ['Fiche archivée', ''], 'fiche.restauration': () => ['Fiche restaurée', ''],
  }[h.action]?.()
  const kept = h.action === 'bourse.mouvement' || d.attribue // ces lignes ont un souvenir dans la Pensine
  return text && { id: kept ? h.id : null, quiet: !!d.discret, reason: d.motif || text[0], detail: [d.motif ? text[0] : '', text[1]].filter(Boolean).join(' : ') + (h.pseudo ? (text[1] || d.motif ? '. ' : '') + 'Par ' + h.pseudo : ''), when: new Date(h.le).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) }
}
function bookOf(f, history) {
  const reg = f.registre || [], known = f.grimoire.filter(s => s.etat === 'maitrise').map(s => s.id), bought = [...reg].reverse().filter(r => r.type === 'achat').map(r => spells.find(s => 'Achat : ' + s.nom === r.motif)?.id).filter(Boolean)
  const solde = f.bourse ? f.bourse.solde : null, db = {
    known: [...known.filter(id => !bought.includes(id)), ...bought.filter(id => known.includes(id))], raw: f.inventaire || [], items: {}, events: [], solde,
    locked: Object.fromEntries(f.grimoire.filter(s => s.etat === 'verrouille').map(s => [s.id, s.manques.join(', ')])),
    destined: f.patronus_prevu || undefined,
    audit: (history || []).map(auditOf).filter(Boolean),
  }
  if (PONT.goods) db.items = PONT.items(db.raw)
  const wand = wandOf(f.baguette); if (wand) { db.wand = wand; db.sealed = f.baguette_le ? day(f.baguette_le) : '' }
  if (f.patronus_info.choisi && f.patronus) { const p = f.patronus.split(' / '); db.spirit = p[0] === 'Jument' && p[1] ? p[1] : p[0]; db.spiritDay = f.patronus_info.le ? day(f.patronus_info.le) : '' }
  // Gringotts : les Gallions du forum en premier, puis chaque mouvement de la fiche
  let after = f.bourse ? f.bourse.points : 0
  const rows = [{ name: 'Gallions du forum', amount: after, after, date: 'Depuis l’inscription', kind: 'forum' }]
  for (const r of [...reg].reverse()) { after += r.montant; const buy = r.type === 'achat'; rows.unshift({ name: buy ? r.motif.replace(/^Achat : /, '').replace(/ x\d+$/, '') : r.motif || 'Intervention du staff', amount: r.montant, after, date: day(r.le), kind: buy ? 'achat' : 'staff', at: Date.parse(r.le), quiet: !!r.discret }) }
  db.ledger = rows
  const past = rows.filter(r => r.kind !== 'forum' && !r.quiet).map(r => {
    const s = r.kind === 'achat' && spells.find(x => x.nom === r.name)
    return { ...r, kind: r.kind === 'achat' ? 'Achats' : 'Staff', title: r.name, sub: r.kind === 'achat' ? s ? 'Sort appris · ' + s.famille : 'Achat · Boutique' : 'Solde après opération · ' + r.after + ' G' }
  })
  for (const j of f.jalons || []) { const d = j.details || {}, w = j.type === 'baguette'; past.push({ kind: 'Événements', wand: w, title: w ? 'Baguette scellée' : 'Patronus invoqué', sub: (w ? [d.bois, d.coeur, d.souplesse] : [d.patronus, d.rarete]).filter(Boolean).join(' · '), date: day(j.le), at: Date.parse(j.le) }) }
  for (const m of past) { const [d, month, y] = m.date.split(' '); m.month = month + ' ' + y; m.day = d + ' ' + month }
  db.souvenirs = past.sort((a, b) => b.at - a.at)
  return db
}

const PONT = {
  sheets: new Map(), folk: [], names: new Map(), stock: new Map(),
  post: (p, b) => call('POST', p, b), del: p => call('DELETE', p),
  async put(id, b) { await call('PUT', '/admin/fiches/' + id, b); await PONT.open(id, true) },
  /* ce que le joueur change lui-même */
  async tell(b) { await call('PUT', '/moi/fiche', b); await PONT.open(PONT.me, true) },
  async open(id, fresh) {
    if (!fresh && PONT.sheets.has(id)) return PONT.sheets.get(id)
    const [f, h] = await Promise.all([call('GET', '/fiche?uid=' + id), PONT.staff ? call('GET', '/admin/fiches/' + id + '/historique') : null])
    let row = PONT.folk.find(x => x.id === id); row = rowOf(f, row); if (!PONT.folk.includes(row)) PONT.folk.push(row)
    const s = { f, row, db: bookOf(f, h?.historique) }; PONT.sheets.set(id, s); return s
  },
  /* la liste des fiches, demandée à la première ouverture de l'espace staff */
  async list() { const r = await call('GET', '/admin/fiches?filtre=actives'); for (const f of r.fiches) { const old = PONT.folk.find(x => x.id === String(f.uid)), row = rowOf(f, old); if (!old) PONT.folk.push(row) } PONT.listed = true; return r.fiches.length },
  /* supprimer une fiche la retire de la liste sans rien effacer ; on peut la récupérer */
  async drop(id) { await call('DELETE', '/admin/fiches/' + id); PONT.folk = PONT.folk.filter(x => x.id !== id); PONT.sheets.delete(id) },
  async gone() { return (await call('GET', '/admin/fiches?filtre=supprimees')).fiches.map(f => ({ ...rowOf(f), gone: day(f.supprimee_le) })) },
  async back(id) { await call('POST', '/admin/fiches/' + id + '/recuperer', {}); await PONT.list() },
  async fill() { return PONT.listed ? 0 : PONT.list() },
  row(r) {
    const [prenom, ...rest] = r.name.split(' ')
    return { prenom, nom: rest.join(' '), groupe: TO_SERVER[r.faction] || r.faction, annee: r.year, fonction: r.role || (r.year ? 'eleve' : 'aucun'), poste: r.post || null, presentation: r.link || null }
  },
  life(id) {
    const f = PONT.sheets.get(id)?.f; if (!f) return null
    const facts = [['Sang', f.sang], ['Fonction', f.poste || window.ROLES48[f.fonction]], ['Allégeance', f.allegeance], ['Origine', f.origine], ['Âge', f.age && f.age + ' ans']].filter(x => x[1]), karma = KARMA.indexOf(f.karma)
    if (!f.alias && !f.citation && !f.resume && !f.motivation && karma < 0 && facts.length < 2) return null
    return { number: id.padStart(4, '0'), title: f.alias, phrase: f.citation, story: f.resume, traits: [], facts, motive: f.motivation, karma: karma < 0 ? null : karma }
  },
  items(raw) { const o = {}; for (const r of raw) { const i = PONT.goods.indexOf(r.objet); if (i >= 0) o[i] = r.qte } return o },
  sells: id => PONT.staff || PONT.stock.get(id)?.vente !== false,
  rod: w => ({ bois: w.wood, coeur: w.core, style: w.handle, variante: w.shaft || 'Naturelle', souplesse: w.flex, longueur: Math.round(parseInt(w.length) / 2.54 * 10) / 10 }),
  wand: w => call('POST', '/moi/baguette', PONT.rod(w)),
  async spirit() { const r = await call('POST', '/moi/patronus', { v53: true }); await window.reread51(); return r },
  async quit() { try { await call('POST', '/deconnexion', {}) } catch {} setToken(null); location.reload() },
}

/* ---------- la porte : se connecter, lier sa fiche, changer un mot de passe provisoire ---------- */
const gate = document.createElement('main'); gate.id = 'porte51'
const el = (tag, text, parent, more) => { const e = Object.assign(document.createElement(tag), more); if (text != null) e.textContent = text; parent?.append(e); return e }
// le sablier couvre la page tant que la fiche se prépare
const glass = document.querySelector('#sablier51'), turning = on => glass.classList.toggle('out', !on)
function door(mode, note, extra = {}) {
  turning(mode === 'wait')
  gate.replaceChildren(); document.documentElement.classList.add('porte'); if (!gate.isConnected) document.body.append(gate)
  const box = el('section', null, gate), titles = { login: 'Ouvrir ma fiche', link: 'Première visite', code: 'Prouver que c’est toi', renew: 'Choisir ton mot de passe', wait: 'La fiche s’ouvre', closed: 'Encore un peu de patience' }
  el('small', 'Registre de Revelio', box); el('h1', titles[mode], box)
  const say = el('p', note || '', box); say.setAttribute('role', 'status')
  if (mode === 'wait') return
  const form = el('form', null, box), field = (label, more) => { const l = el('label', label, form); return el('input', null, l, { required: !DEMO, ...more }) }
  const fail = e => { say.textContent = e.message; say.className = 'bad'; go.disabled = false }
  let go; const send = (label, fn) => { go = el('button', label, form, { className: 'gold-btn' }); form.onsubmit = e => { e.preventDefault(); go.disabled = true; say.className = ''; fn().catch(fail) } }
  const other = (label, fn) => el('button', label, box, { type: 'button', className: 'w46-link', onclick: fn })
  const pass = (label, name, auto) => field(label, { type: 'password', name, autocomplete: auto, ...(auto === 'new-password' ? { minLength: 10 } : {}) })
  if (mode === 'login') {
    const who = field('Pseudo du forum', { name: 'username', autocomplete: 'username' }), word = pass('Mot de passe de la fiche', 'password', 'current-password')
    send('Entrer', async () => { const r = await call('POST', '/connexion', { pseudo: who.value.trim(), mot_de_passe: word.value }); DEMO || setToken(r.jeton); r.temporaire ? door('renew', 'Ton mot de passe est provisoire. Choisis le tien, dix caractères au moins.', { now: word.value }) : await enter() })
    other('Première visite ou mot de passe oublié', () => door('link', 'Colle l’adresse de ton profil sur le forum. Tu recevras un code à y recopier.'))
  }
  if (mode === 'link') {
    const u = field('Adresse de ton profil', { placeholder: 'Ex. /u12', autocomplete: 'off' })
    send('Recevoir un code', async () => { const id = /(?:^|\/u?|^u)(\d{1,9})(?:-\S*)?\/?$/.exec(u.value.trim())?.[1]; if (!id) throw Error('Cette adresse ne ressemble pas à un profil. Exemple : /u12'); const r = await call('POST', '/liaison/code', { uid: +id }); door('code', 'Recopie ce code dans un champ de ton profil, par exemple « Discord », puis enregistre ton profil. Il est valable 30 minutes.', { id, code: r.code }) })
    other('J’ai déjà un mot de passe', () => door('login'))
  }
  if (mode === 'code') {
    say.after(el('output', extra.code)); const a = el('a', 'Modifier mon profil', form, { href: FORUM + 'profile?mode=editprofile', target: '_blank', rel: 'noopener', className: 'w46-link' }); a.style.justifySelf = 'start'
    const word = pass('Choisis un mot de passe, dix caractères au moins', 'new', 'new-password')
    send('J’ai enregistré le code', async () => { const r = await call('POST', '/liaison/valider', { uid: +extra.id, mot_de_passe: word.value }); DEMO || setToken(r.jeton); await enter() })
    other('Recommencer', () => door('link'))
  }
  if (mode === 'renew') {
    const old = extra.now ? null : pass('Mot de passe provisoire', 'password', 'current-password'), word = pass('Nouveau mot de passe', 'new', 'new-password')
    send('Enregistrer et entrer', async () => { await call('POST', '/mot-de-passe', { actuel: extra.now || old.value, nouveau: word.value }); await enter() })
  }
  if (mode === 'closed') { form.remove(); other('Se déconnecter', PONT.quit); return }
  form.querySelector('input').focus({ preventScroll: true })
}
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error('Un fichier de la fiche ne se charge pas : ' + src)); document.body.append(s) })
const leave = () => { gate.remove(); document.documentElement.classList.remove('porte'); turning(false); scrollTo(0, 0) }
// sur téléphone l'en-tête n'a pas la place : le son et la sortie sont au bas de l'Identité
const foot = quit => {
  const box = el('div', null, document.querySelector('#identity').parentElement, { className: 'bas51' })
  el('button', '', box, { type: 'button', className: 'w46-link son51', onclick: () => flipSound() }); showSound()
  el('button', 'Quitter ma fiche', box, { type: 'button', className: 'w46-link', onclick: quit })
}
let entered = false
async function enter() {
  if (DEMO) { try { localStorage.setItem('revelio.porte', '1') } catch {} door('wait'); return setTimeout(leave, 1900) }
  const me = await call('GET', '/moi'); if (me.temporaire) return door('renew', 'Ton mot de passe est provisoire. Choisis le tien, dix caractères au moins.')
  PONT.me = String(me.uid); PONT.staff = me.staff; PONT.folk = [{ id: PONT.me, pseudo: me.pseudo }]
  if (STAFF_SEUL && !me.staff) return door('closed', 'Cette nouvelle fiche est en cours d’essai par le staff. La tienne t’attend toujours sur le forum.')
  if (entered) return; entered = true
  try {
    door('wait', 'Un instant…')
    for (const s of SCRIPTS) await script(s)
    const cat = await call('GET', '/catalogue'); for (const o of [...cat.objets, ...cat.objets_v53 || []]) { PONT.names.set(o.id, o.nom); PONT.stock.set(o.id, o) }
    PONT.first = await PONT.open(PONT.me)
    window.PONT = PONT
    for (const s of PAGE) await script(s)
  } catch (e) { entered = false; if (e.status !== 404) { door('closed', e.message); return } door('closed', 'Aucune fiche n’est liée à ce compte.'); return }
  if (document.querySelector('#identity.active')) window.route17('identity')
  foot(PONT.quit)
  leave()
  if (PONT.first.db.solde == null) notify('Le forum ne répond pas : ton solde s’affichera plus tard.', 1)
}
if (DEMO) {
  const out = () => { try { localStorage.removeItem('revelio.porte') } catch {} door('login') }
  el('button', 'Quitter', document.querySelector('.topbar .character-mini').parentElement, { type: 'button', className: 'out51', onclick: out })
  foot(out)
  let seen; try { seen = localStorage.getItem('revelio.porte') } catch {}
  // en maquette le chargement est court : le sablier reste au moins un tour
  seen ? setTimeout(turning, Math.max(0, 2400 - performance.now()), false) : door('login')
} else if (token()) { door('wait', 'Un instant…'); enter().catch(e => door('login', e.message)) } else door('login')
})()
