// Destiny Draw. Un seul fil conducteur, le trait d'or : il tranche le plateau en deux, laisse parler le duelliste, devient
// l'arc de la pioche, puis la lame de lumière d'où s'ouvre la carte. Le plateau redessiné la porte ensuite en main (playPost).
//
// Toute la scène est une fonction du temps écoulé : une seule boucle, et rien à défaire si le duel est quitté.
import { destinyChime, destinySound } from '../../ui/audio.ts'
import { backDom, centerOf, flash as burst, getPlaybackRate, reducedMotion, ring, sparks } from './anim.ts'

/** Repères de la scène, en secondes. La musique et les bruitages sont écrits dessus : ils changent ensemble. */
export const DESTINY_TIME = { line: 0.7, open: 1.1, shut: 3.35, whip: 4.55, held: 5.0, turn: 5.3, blade: 5.765, title: 6.05, leave: 8.7, end: 9.2 } as const
const T = DESTINY_TIME

export interface DestinyScene {
  side: 'me' | 'foe'
  /** Face de la carte piochée ; null : elle reste cachée (pioche de l'adversaire). */
  front: HTMLElement | null
  /** Nom de la carte révélée. */
  name: string
  caption: string
  duelist: string
  /** Réplique du duelliste ; un retour à la ligne la coupe en deux temps. */
  words: string
  title: string
  isCurrent?: () => boolean
}

const clamp = (v: number): number => Math.min(1, Math.max(0, v))
const seg = (t: number, a: number, b: number): number => clamp((t - a) / (b - a))
const lerp = (a: number, b: number, x: number): number => a + (b - a) * x
const out = (x: number): number => 1 - (1 - x) ** 3
const out5 = (x: number): number => 1 - (1 - x) ** 5
const io = (x: number): number => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
const smooth = (x: number): number => x * x * (3 - 2 * x)
const rnd = (i: number): number => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) }

const div = (cls: string, parent: HTMLElement): HTMLElement => {
  const d = document.createElement('div')
  d.className = cls
  parent.append(d)
  return d
}

/** La carte révélée attend que le plateau redessiné la reprenne pour la porter en main. */
let held: { root: HTMLElement; rect: DOMRect; side: 'me' | 'foe' } | null = null
let cancel: (() => void) | null = null

/** Rend la place de la carte révélée (une seule fois) et la retire : son vol vers la main continue depuis cet endroit. */
export function takeDestinyCard(side: string): DOMRect | null {
  if (!held || held.side !== side) return null
  const { rect, root } = held
  held = null
  root.remove()
  return rect
}

/** La main accueille la carte. */
export function destinyLanding(card: HTMLElement): void {
  destinyChime()
  if (reducedMotion() || !card.isConnected) return
  const r = card.getBoundingClientRect(), c = centerOf(r)
  burst(c, '#ffe08a', r.height * 1.6, 480)
  ring(c, '#ffd76a', r.height * 1.5, 560)
  sparks(c, '#ffe08a', 12, 0.9)
}

export function resetDestiny(): void {
  cancel?.()
  cancel = null
  held?.root.remove()
  held = null
}

/** Copie figée du plateau : elle se coupe et se floute sans toucher au vrai. */
function photo(cls: string, parent: HTMLElement): HTMLElement {
  const shot = div(`destiny-photo ${cls}`, parent)
  shot.style.background = getComputedStyle(document.body).background
  const copy = document.getElementById('app')!.cloneNode(true) as HTMLElement
  copy.removeAttribute('id')
  copy.classList.add('destiny-copy')
  copy.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'))
  shot.append(copy)
  return shot
}

export async function destinyScene(o: DestinyScene): Promise<void> {
  resetDestiny()
  if (document.hidden || o.isCurrent?.() === false) return
  // La police du titre ne sert qu'ici : on la demande dès le début, elle est prête à la révélation.
  void document.fonts.load("italic 900 90px 'Exo 2'").catch(() => {})
  const reduced = reducedMotion()
  const W = innerWidth, H = innerHeight, unit = H / 900
  const tall = W / H < 1.15
  const pile = document.querySelector<HTMLElement>(`#app .pile.deck[data-side="${o.side}"]`)?.getBoundingClientRect()

  const root = document.createElement('div')
  root.className = `destiny-stage ${o.side}${tall ? ' tall' : ''}`
  root.setAttribute('role', 'status')
  root.setAttribute('aria-label', `${o.title}. ${o.duelist} : ${o.words.replace(/\n/g, ' ')}${o.name ? ` ${o.name}.` : ''}`)

  // ── Décors, du fond vers l'avant ──
  const night = div('destiny-night', root)
  const world = photo('faraway', root)
  const dream = div(`destiny-dream${o.front ? '' : ' hidden'}`, root)
  const art = o.front?.querySelector<HTMLImageElement>('.c-art img') ?? o.front?.querySelector<HTMLImageElement>('img')
  if (art?.src) {
    const picture = div(`destiny-picture${art.closest('.c-art') ? '' : ' scan'}`, dream)
    picture.style.backgroundImage = `url("${art.src}")`
  }
  div('destiny-shade', dream)

  const speech = div('destiny-speech', root)
  const who = document.createElement('small')
  who.textContent = o.duelist
  speech.append(who)
  const letters: { el: HTMLElement; at: number }[] = []
  let at = T.open + 0.22
  for (const text of o.words.split('\n')) {
    const p = document.createElement('p')
    speech.append(p)
    for (const word of text.split(' ')) {
      const w = document.createElement('span')
      for (const char of word) {
        const s = document.createElement('i')
        s.textContent = char
        w.append(s)
        letters.push({ el: s, at: (at += 0.021) })
      }
      p.append(w, ' ')
    }
    at += 0.28
  }

  const halves = [photo('sliced above', root), photo('sliced below', root)]
  const edges = halves.map((h) => div('destiny-seam', h))

  const beams = div('destiny-beams', dream)

  const ratio = Math.min(devicePixelRatio || 1, 1.5)
  const layer = (): CanvasRenderingContext2D => {
    const c = document.createElement('canvas')
    c.width = Math.round(W * ratio)
    c.height = Math.round(H * ratio)
    root.append(c)
    return c.getContext('2d')!
  }
  /** Lumière placée derrière la carte. */
  const behind = layer()

  // ── L'espace 3D : le Deck en gros plan, puis la carte ──
  const heroH = Math.min(H * (tall ? 0.44 : 0.68), W * (tall ? 0.95 : 0.46)), heroW = heroH * 0.686
  const hero = tall ? { x: 0, y: -H * 0.14 } : { x: -W * 0.2, y: -H * 0.01 }
  const lens = H * 1.55
  const space = div('destiny-space', root)
  space.style.perspective = `${lens}px`
  const deckH = H * 0.82, deckW = deckH * 0.686, thick = H * 0.115
  const deck = div('destiny-deck', space)
  deck.style.cssText = `width:${deckW}px;height:${deckH}px;margin:${-deckH / 2}px 0 0 ${-deckW / 2}px;--th:${thick}px;`
  for (const side of ['near', 'west', 'east']) div(`destiny-side ${side}`, deck)
  const top = div('destiny-top', deck)
  top.append(backDom())
  const leak = div('destiny-leak', deck)

  const place = `width:${heroW}px;height:${heroH}px;margin:${-heroH / 2}px 0 0 ${-heroW / 2}px;`
  // Flou de mouvement : la carte laisse ses propres images derrière elle pendant le geste.
  const smears = Array.from({ length: reduced ? 0 : 7 }, () => { const s = div('destiny-card', space); s.style.cssText = place; s.append(backDom()); return s })
  const card = div('destiny-card', space)
  card.style.cssText = place
  const face = (el: HTMLElement, cls: string): HTMLElement => { const f = div(`destiny-face ${cls}`, card); f.append(el); return f }
  const back = face(backDom(), 'verso')
  const front = face(o.front ?? backDom(), 'recto')
  const sheen = div('destiny-sheen', front)
  const shadow = [back, front].map((f) => div('destiny-dark', f))

  const above = layer()
  let g = above
  const glow = document.createElement('canvas')
  glow.width = glow.height = 128
  {
    const c = glow.getContext('2d')!, f = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [s, a] of [[0, 1], [0.08, 0.8], [0.2, 0.36], [0.42, 0.1], [1, 0]] as const) f.addColorStop(s, `rgba(255,${Math.round(lerp(196, 246, a))},${Math.round(lerp(96, 220, a))},${a})`)
    c.fillStyle = f
    c.fillRect(0, 0, 128, 128)
  }

  const label = div('destiny-label', root)
  const sub = document.createElement('small')
  sub.textContent = o.caption
  label.append(sub)
  const title = div('destiny-title tint-gold', label)
  const words = o.title.split(' ').map((word) => {
    const b = document.createElement('b')
    b.className = 'power-text'
    b.textContent = b.dataset.text = word
    div('destiny-mask', title).append(b)
    return b
  })
  const line = div('destiny-line', label)
  const name = document.createElement('h2')
  name.textContent = o.name
  label.append(name)
  document.body.append(root)

  // ── Mouvement de la carte ──
  interface Pose { x: number; y: number; z: number; rx: number; rz: number; ry: number; lift: number; slide: number; s: number }
  const nest = { x: tall ? W * 0.05 : W * 0.13, y: H * 0.26 }
  const TILT = 57, SPIN = -33
  const push = (t: number): number => lerp(-H * 0.34, 0, out(seg(t, T.shut, T.whip)))
  const pose = (t: number): Pose => {
    const u = out5(seg(t, T.whip, T.held + 0.15)), v = 1 - u
    const mix = (a: number, b: number, c: number, d: number): number => v ** 3 * a + 3 * v * v * u * b + 3 * v * u * u * c + u ** 3 * d
    const ready = smooth(seg(t, T.shut + 0.35, T.whip)), rest = seg(t, T.held - 0.1, T.leave)
    const turned = io(seg(t, T.turn, T.turn + 0.85)), calm = smooth(seg(t, T.turn + 0.6, T.turn + 1.5)) * (1 - smooth(seg(t, T.leave, T.end)))
    // La carte se présente de trois quarts, se tourne d'un seul geste, puis respire.
    const quarter = lerp(0, -24, u) * (1 - turned)
    return {
      x: mix(nest.x, W * 0.3, -W * 0.08, hero.x) + Math.sin(rest * 3) * W * 0.004,
      y: mix(nest.y, -H * 0.12, -H * 0.3, hero.y),
      z: mix(push(t), H * 0.62, H * 0.42, 0) + H * 0.05 * smooth(seg(t, T.held, T.leave)) * (1 - smooth(seg(t, T.leave, T.end))),
      rx: lerp(TILT, 0, u) + Math.sin(t * 1.3) * 2.2 * calm,
      rz: lerp(SPIN, 0, u) + Math.sin(u * Math.PI) * -22,
      ry: quarter + 180 * turned + Math.sin((t - T.turn) * 0.95) * 9 * calm,
      lift: (thick + 2 + H * 0.035 * ready) * v,
      slide: H * 0.09 * ready ** 2 * v,
      s: lerp(deckH / heroH, 1, u),
    }
  }
  const css = (p: Pose): string => `translate3d(${p.x}px,${p.y}px,${p.z}px) rotateX(${p.rx}deg) rotateZ(${p.rz}deg) rotateY(${p.ry}deg) translate3d(${p.slide}px,0,${p.lift}px) scale(${p.s})`
  const onScreen = (p: Pose): { x: number; y: number; k: number } => { const k = lens / (lens - p.z); return { x: W / 2 + p.x * k, y: H / 2 + p.y * k, k } }

  const dot = (x: number, y: number, s: number, alpha: number): void => {
    if (alpha <= 0.01 || s <= 0) return
    g.globalAlpha = Math.min(1, alpha)
    g.drawImage(glow, x - s / 2, y - s / 2, s, s)
  }
  const SEAM = 0.47

  const frame = (t: number): void => {
    for (const c of [behind, above]) {
      c.setTransform(ratio, 0, 0, ratio, 0, 0)
      c.clearRect(0, 0, W, H)
      c.globalCompositeOperation = 'lighter'
    }
    const gone = seg(t, T.leave, T.end)
    cut(t)
    draw(t, gone)
    reveal(t, gone)
    dust(t, gone)
    g.globalAlpha = 1
  }

  /** Premier temps : le plateau se fige, le trait le tranche, la réplique vit dans l'entaille. */
  function cut(t: number): void {
    const still = smooth(seg(t, 0, 0.55)), on = t < T.shut + 0.14
    const open = io(seg(t, T.open, T.open + 0.42)) * (1 - seg(t, T.shut - 0.16, T.shut) ** 2)
    halves.forEach((h, i) => {
      h.style.visibility = on ? 'visible' : 'hidden'
      h.style.opacity = String(still * (1 - seg(t, T.shut, T.shut + 0.14)))
      h.style.transform = `translate(0,${(i ? 1 : -1) * open * H * 0.145}px)`
    })
    night.style.opacity = t > T.open - 0.05 ? String(1 - seg(t, T.leave, T.end)) : '0'
    edges.forEach((e) => { e.style.opacity = String(seg(t, T.open - 0.05, T.open + 0.1)) })
    speech.style.visibility = on && open > 0 ? 'visible' : 'hidden'
    who.style.opacity = String(seg(t, T.open + 0.15, T.open + 0.5))
    speech.style.transform = `translateY(-50%) scale(${lerp(1, 1.035, seg(t, T.open, T.shut))})`
    for (const l of letters) {
      if (l.el.dataset.done) continue
      const p = smooth(seg(t, l.at, l.at + 0.42))
      l.el.style.opacity = String(p)
      l.el.style.filter = p < 1 ? `blur(${(1 - p) * 7}px)` : ''
      if (p === 1) l.el.dataset.done = '1'
    }
    // Le Deck bat comme un cœur.
    if (pile && t < T.open) for (const b of [0.05, 0.38]) {
      const k = seg(t, b, b + 0.42)
      if (k > 0 && k < 1) dot(pile.left + pile.width / 2, pile.top + pile.height / 2, pile.height * lerp(2, 5.4, out(k)), (1 - k) * 0.85)
    }
    const y = H * SEAM, run = io(seg(t, T.line, T.line + 0.4)), fade = 1 - seg(t, T.open, T.open + 0.12)
    if (run > 0 && fade > 0) {
      const head = lerp(W * 1.05, -W * 0.3, run)
      for (const [h, a] of [[70, 0.05], [22, 0.14], [6, 0.5], [2.2, 1]] as const) {
        const f = g.createLinearGradient(head, 0, head + W * 1.1, 0)
        f.addColorStop(0, `rgba(255,252,240,0)`); f.addColorStop(0.06, `rgba(255,250,232,${a})`); f.addColorStop(0.35, `rgba(255,214,120,${a})`); f.addColorStop(1, `rgba(240,170,60,${a * lerp(0.1, 0.9, run)})`)
        g.globalAlpha = fade
        g.fillStyle = f
        g.fillRect(head, y - h * unit / 2, W * 1.4, h * unit)
      }
      dot(head + W * 0.05, y, 520 * unit, run < 1 ? 0.75 : 0)
      dot(head + W * 0.05, y, 150 * unit, run < 1 ? 1 : 0)
    }
    // Des étincelles fines tombent du trait.
    for (let i = 0; i < 80; i++) {
      const u = rnd(i), age = t - T.line - 0.05 - u * 0.36, life = 0.5 + 0.7 * rnd(i + 5)
      if (age < 0 || age > life) continue
      const f = (1 - age / life) ** 1.5, x = lerp(W * 1.05, -W * 0.05, io(u)) + (rnd(i + 8) - 0.7) * 150 * age * unit
      const z = y + (rnd(i + 3) - 0.4) * 120 * age * unit + age * age * 260 * unit
      dot(x, z, (5 + 11 * rnd(i + 9)) * unit, f)
    }
    // Les deux bords se referment : le trait d'or claque.
    const clap = t > T.shut - 0.02 ? Math.exp(-(t - T.shut + 0.02) * 11) : 0
    if (clap > 0.01) for (const [h, a] of [[170, 0.16], [44, 0.4], [7, 1]] as const) {
      const f = g.createLinearGradient(0, y - h * unit, 0, y + h * unit)
      f.addColorStop(0, 'rgba(255,200,90,0)'); f.addColorStop(0.5, `rgba(255,246,218,${a})`); f.addColorStop(1, 'rgba(255,200,90,0)')
      g.globalAlpha = clap
      g.fillStyle = f
      g.fillRect(0, y - h * unit, W, h * 2 * unit)
    }
  }

  /** Deuxième temps : le Deck en gros plan, la lumière sous la première carte, puis le geste. */
  function draw(t: number, gone: number): void {
    const near = t >= T.shut, whip = seg(t, T.whip, T.whip + 0.3)
    world.style.visibility = near && t < T.end ? 'visible' : 'hidden'
    world.style.opacity = String(near ? 1 - gone : 0)
    world.style.transform = `scale(${lerp(1.3, 1.2, seg(t, T.shut, T.whip))}) translateX(${out5(whip) * 5}%)`
    deck.style.visibility = near && whip < 1 ? 'visible' : 'hidden'
    if (near && whip < 1) {
      // La caméra suit la carte : le Deck sort du cadre à droite.
      deck.style.transform = `translate3d(${nest.x + out(whip) * W * 0.75}px,${nest.y + out(whip) * H * 0.42}px,${push(t)}px) rotateX(${TILT}deg) rotateZ(${SPIN}deg)`
      deck.style.opacity = String(1 - whip ** 2)
      const lit = smooth(seg(t, T.shut + 0.15, T.whip))
      deck.style.setProperty('--lit', String(lit))
      leak.style.opacity = String(lit)
    }
    const p = pose(t)
    card.style.visibility = near ? 'visible' : 'hidden'
    card.style.transform = css(p)
    const speed = seg(t, T.whip, T.whip + 0.03) * (1 - seg(t, T.whip + 0.22, T.held))
    smears.forEach((s, i) => {
      s.style.visibility = speed > 0 ? 'visible' : 'hidden'
      if (speed <= 0) return
      s.style.transform = css(pose(Math.max(T.whip, t - (i + 1) * 0.011)))
      s.style.opacity = String(speed * 0.34 * (1 - i / smears.length))
    })
    g = behind
    arc(t)
    const s = onScreen(p)
    // Contre-jour, le temps que la carte reste de dos.
    const rim = seg(t, T.whip + 0.1, T.held) * (1 - seg(t, T.blade, T.blade + 0.5))
    dot(s.x, s.y, heroH * 3, rim * 0.9)
    dot(s.x, s.y, heroH * 1.9, rim * 0.5)
    g = above
    back.style.filter = `brightness(${lerp(1.05, 0.62, seg(t, T.whip + 0.1, T.held))})`
  }

  /** L'arc de la pioche : un croissant de lumière, net, qui s'amincit et s'éteint. */
  function arc(t: number): void {
    const grow = seg(t, T.whip, T.whip + 0.2), die = seg(t, T.whip + 0.2, T.whip + 0.95)
    if (grow <= 0 || die >= 1) return
    const n = 48, from = T.whip + 0.012 + die * 0.05, to = Math.min(t, T.held + 0.06)
    if (to <= from) return
    const pts = Array.from({ length: n + 1 }, (_, i) => { const s = onScreen(pose(lerp(from, to, (i / n) ** 1.8))); return { x: s.x, y: s.y + heroH * 0.06 } })
    g.save()
    pts.forEach((p, i) => { if (i % 2) dot(p.x, p.y, heroH * 1.15 * Math.sin(Math.PI * (i / n) ** 0.75) * (1 - die * 0.5), 0.16 * (1 - die) ** 1.5) })
    for (const [w, a, color, blur] of [[0.085, 0.35, '#ffb94a', 46], [0.05, 0.8, '#ffe2a0', 22], [0.022, 1, '#fffdf4', 0]] as const) {
      const left: [number, number][] = [], right: [number, number][] = []
      pts.forEach((p, i) => {
        const q = pts[Math.min(n, i + 1)]!, r = pts[Math.max(0, i - 1)]!, l = Math.hypot(q.x - r.x, q.y - r.y) || 1
        const width = heroH * w * Math.sin(Math.PI * (i / n) ** 0.75) * (1 - die) ** 1.6
        left.push([p.x - (q.y - r.y) / l * width, p.y + (q.x - r.x) / l * width])
        right.push([p.x + (q.y - r.y) / l * width * 0.25, p.y - (q.x - r.x) / l * width * 0.25])
      })
      g.globalAlpha = a * (1 - die)
      g.fillStyle = color
      g.shadowColor = color
      g.shadowBlur = blur * unit * ratio
      g.beginPath()
      left.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
      right.reverse().forEach(([x, y]) => g.lineTo(x, y))
      g.fill()
    }
    g.restore()
  }

  /** Troisième temps : de profil, la carte n'est plus qu'une lame de lumière ; le décor s'ouvre depuis elle. */
  function reveal(t: number, gone: number): void {
    const p = pose(t), s = onScreen(p), e = t - T.blade
    const open = out5(seg(e, 0, 0.8))
    dream.style.visibility = e > 0 && gone < 1 ? 'visible' : 'hidden'
    dream.style.opacity = String(1 - gone)
    dream.style.clipPath = `inset(0 ${Math.max(0, (W - s.x) * (1 - open))}px 0 ${Math.max(0, s.x * (1 - open))}px)`
    beams.style.transform = `translate(-50%,-50%) rotate(${e * 5}deg)`
    dream.style.setProperty('--zoom', String(lerp(1.28, 1.12, out(seg(e, 0, 3.4)))))
    const blade = Math.exp(-((e / (e < 0 ? 0.07 : 0.2)) ** 2))
    if (blade > 0.01) {
      const high = lerp(heroH * 0.5, H * 0.95, out(blade))
      for (const [w, a] of [[900, 0.3], [320, 0.5], [90, 0.95], [30, 1], [16, 1]] as const) {
        g.save()
        g.translate(s.x, s.y)
        g.scale(w * unit * (0.4 + 0.6 * blade) / 64, high / 64)
        g.globalAlpha = a * blade
        g.drawImage(glow, -64, -64)
        g.restore()
      }
      // Reflet d'objectif, dans l'axe du premier trait.
      g.save()
      g.translate(s.x, s.y)
      g.scale(W * 0.8 * blade / 64, 11 * unit / 64)
      g.globalAlpha = blade * 0.8
      g.drawImage(glow, -64, -64)
      g.restore()
    }
    // Les bords de l'ouverture portent encore le trait.
    if (e > 0 && open < 0.995) for (const x of [s.x * (1 - open), s.x + (W - s.x) * open]) {
      const f = g.createLinearGradient(x - 26 * unit, 0, x + 26 * unit, 0)
      f.addColorStop(0, 'rgba(255,200,90,0)'); f.addColorStop(0.5, 'rgba(255,240,200,1)'); f.addColorStop(1, 'rgba(255,200,90,0)')
      g.globalAlpha = (1 - open) ** 0.6 * 0.85
      g.fillStyle = f
      g.fillRect(x - 26 * unit, 0, 52 * unit, H)
    }
    // Un souffle d'or, projeté de part et d'autre de la lame.
    if (e > 0 && e < 2.4) for (let i = 0; i < 120; i++) {
      const life = 0.7 + 1.6 * rnd(i + 60), f = 1 - e / life
      if (f <= 0) continue
      const way = i % 2 ? 1 : -1, d = (0.06 + 0.62 * rnd(i + 40) ** 1.4) * W * (1 - Math.exp(-e * 2.8))
      dot(s.x + way * d, s.y + (rnd(i) - 0.5) * heroH * (0.9 + e * 0.5) - e * 26 * unit, (6 + 18 * rnd(i + 80) ** 2) * unit, f * (0.65 + 0.35 * Math.sin(t * 9 + i)))
    }
    sheen.style.backgroundPosition = `${lerp(135, -70, smooth(seg(e, 0.35, 1.5)))}% 0`
    shadow.forEach((d) => { d.style.opacity = String(0.55 * Math.exp(-(((p.ry - 90) / 38) ** 2))) })

    // Le titre monte du trait, qui repasse une dernière fois de droite à gauche.
    const shown = t > T.title - 0.05 && gone < 1
    label.style.visibility = shown ? 'visible' : 'hidden'
    if (!shown) return
    const leave = smooth(gone)
    label.style.opacity = String(1 - leave)
    label.style.transform = `translate(${leave * W * 0.03 - seg(t, T.title, T.leave) * W * 0.008}px,-50%)`
    line.style.transform = `scaleX(${out5(seg(t, T.title - 0.05, T.title + 0.7))})`
    words.forEach((w, i) => {
      const k = out5(seg(t, T.title + 0.1 + i * 0.13, T.title + 0.85 + i * 0.13))
      w.style.transform = `translateY(${(1 - k) * 118}%) skewX(${(1 - k) * -14}deg)`
      const shine = Math.exp(-(((t - T.title - 1.15 - i * 0.16) / 0.2) ** 2))
      w.style.filter = `brightness(${1 + shine * 0.45}) drop-shadow(0 6px 18px rgba(0,0,0,.55))`
    })
    sub.style.opacity = String(smooth(seg(t, T.title + 0.55, T.title + 1.05)))
    const n = smooth(seg(t, T.title + 0.5, T.title + 1.1))
    name.style.opacity = String(n)
    name.style.transform = `translateY(${(1 - n) * -40}%)`
  }

  /** Poussière dans la lumière : rare, lente, sur trois plans. */
  function dust(t: number, gone: number): void {
    const a = seg(t, T.open, T.open + 0.8) * (1 - gone)
    if (a) for (let i = 0; i < 54; i++) {
      const plane = i % 3, p = (rnd(i) + t * (0.012 + 0.016 * plane)) % 1
      const x = (rnd(i + 200) * 1.2 - 0.1) * W - seg(t, T.whip, T.held) * W * -0.05 * plane + Math.sin(t * 0.5 + i) * 12 * unit
      dot(x, H * (1.05 - p * 1.1), (4 + 7 * plane * rnd(i + 300) + 4) * unit, a * Math.sin(p * Math.PI) * (0.28 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i * 2.4))))
    }
  }

  // ── Lecture ──
  const sound = reduced ? null : destinySound()
  const finished = await new Promise<boolean>((resolve) => {
    let raf = 0, previous = performance.now(), t = reduced ? T.title + 1.6 : 0
    const stop = reduced ? t + 1.8 : T.end
    const done = (ok: boolean): void => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', hidden)
      cancel = null
      if (ok) sound?.release()
      else sound?.stop()
      resolve(ok)
    }
    const hidden = (): void => { if (document.hidden) done(false) }
    const tick = (now: number): void => {
      if (o.isCurrent?.() === false) return done(false)
      // Sur une machine lente, on saute des images plutôt que de ralentir : la scène reste calée sur sa musique.
      const dt = Math.max(0, Math.min(300, now - previous)) / 1000 * getPlaybackRate()
      previous = now
      t = Math.min(stop, t + dt)
      // Mouvements réduits : une image fixe de la révélation.
      frame(reduced ? T.title + 1.6 : t)
      sound?.sync(t, getPlaybackRate())
      if (t >= stop) return done(true)
      raf = requestAnimationFrame(tick)
    }
    cancel = () => done(false)
    document.addEventListener('visibilitychange', hidden)
    raf = requestAnimationFrame(tick)
    destinyFrame.current = (at) => { cancelAnimationFrame(raf); frame(at) }
  })
  destinyFrame.current = null
  if (!finished || !root.isConnected) { root.remove(); return }
  // Il ne reste que la carte, immobile, le temps que le plateau soit redessiné.
  for (const el of [...root.children]) if (el !== space) el.remove()
  held = { root, side: o.side, rect: new DOMRect(W / 2 + hero.x - heroW / 2, H / 2 + hero.y - heroH / 2, heroW, heroH) }
}

/** Fige la scène à un instant donné (captures et aperçu). */
export const destinyFrame: { current: ((t: number) => void) | null } = { current: null }
