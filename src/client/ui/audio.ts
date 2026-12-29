// Sons du jeu : bruitages et musiques de data/sounds/ (téléchargés par `npm run fetch-sounds`).
// Tout est facultatif : un fichier absent ou un navigateur qui refuse de jouer le son ne gêne jamais la partie.
import { saved } from '../app/store.ts'

export type Sfx =
  | 'activate' | 'addcounter' | 'attack' | 'banished' | 'button' | 'carddrop' | 'cardpick' | 'chain' | 'coinflip' | 'damage' | 'destroyed'
  | 'diceroll' | 'directattack' | 'draw' | 'equip' | 'flip' | 'flip2' | 'gainlp' | 'info' | 'menu' | 'nextturn' | 'phase' | 'playerenter'
  | 'question' | 'removecounter' | 'reveal' | 'set' | 'shuffle' | 'specialsummon' | 'summon' | 'target' | 'token'

/** Ambiances : une musique pour les menus (accueil, salon, pile ou face), une pour le duel. */
export type Scene = 'menu' | 'duel' | 'none'

/** Musique en fond, discrète : elle accompagne, elle ne couvre ni les bruitages ni la réflexion. */
const MUSIC_VOLUME = 0.2
const SFX_VOLUME = 0.7
/** Pistes possibles par ambiance. Une seule est tirée à l'entrée dans l'ambiance, puis elle tourne en boucle. */
const TRACKS: Record<Scene, string[]> = {
  menu: ['menu'],
  duel: ['duel1', 'duel2', 'duel3'],
  none: [],
}

const prefs = { music: saved.get('music') !== 'off', sfx: saved.get('sfx') !== 'off' }

let ctx: AudioContext | null = null
let unlocked = false
const buffers = new Map<string, Promise<AudioBuffer | null>>()
const lastPlayed = new Map<string, number>()
const chants = new Set<HTMLAudioElement>()

export function stopSummonChants(): void {
  for (const audio of chants) { audio.pause(); audio.removeAttribute('src'); audio.load() }
  chants.clear()
}

/** Voix ou cri facultatif par carte ; respecte les mêmes réglages que les bruitages. */
export function summonChant(url: string, isCurrent?: () => boolean): () => void {
  if (!prefs.sfx || !unlocked || document.hidden || isCurrent?.() === false) return () => {}
  const audio = new Audio(url)
  const stop = (): void => { audio.pause(); audio.removeAttribute('src'); audio.load(); chants.delete(audio) }
  audio.volume = SFX_VOLUME
  chants.add(audio)
  audio.addEventListener('ended', stop, { once: true })
  audio.addEventListener('error', stop, { once: true })
  void audio.play().then(() => { if (!prefs.sfx || document.hidden || isCurrent?.() === false) stop() }, stop)
  return stop
}

/** Les navigateurs ne jouent aucun son avant un geste de l'utilisateur : on attend le premier. */
function unlock(): void {
  if (unlocked) return
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    unlocked = true
  } catch {
    return
  }
  syncMusic()
}
for (const type of ['pointerdown', 'keydown'] as const) addEventListener(type, unlock, { capture: true })

// ───────────────────────────── Bruitages ─────────────────────────────

function load(name: string): Promise<AudioBuffer | null> {
  let hit = buffers.get(name)
  if (!hit) {
    hit = (async () => {
      try {
        const res = await fetch(`/data/sounds/sfx/${name}.wav`)
        if (!res.ok || !ctx) return null
        return await ctx.decodeAudioData(await res.arrayBuffer())
      } catch {
        return null
      }
    })()
    buffers.set(name, hit)
  }
  return hit
}

/** Joue un bruitage. `gap` : délai minimal (ms) entre deux lectures du même son, pour ne pas les empiler. */
export function sfx(name: Sfx, opts: { volume?: number; gap?: number; rate?: number } = {}): void {
  if (!prefs.sfx || !unlocked || !ctx || document.hidden) return
  const now = performance.now()
  if (now - (lastPlayed.get(name) ?? -1e9) < (opts.gap ?? 70)) return
  lastPlayed.set(name, now)
  void load(name).then((buffer) => {
    if (!buffer || !ctx) return
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    source.playbackRate.value = opts.rate ?? 1
    gain.gain.value = SFX_VOLUME * (opts.volume ?? 1)
    source.connect(gain).connect(ctx.destination)
    source.start()
  })
}

// ───────────────────────────── Musiques ─────────────────────────────

let scene: Scene = 'none'
/** Piste de l'ambiance en cours : choisie une fois, gardée jusqu'au changement d'ambiance (toute la partie, pour un duel). */
let sceneTrack = ''
let track: HTMLAudioElement | null = null
/** Jingle de fin de duel : tant qu'il est là, la musique ne reprend pas. */
let jingle = false

/** Dernier fondu demandé sur chaque piste : un nouveau remplace le précédent. */
const fades = new WeakMap<HTMLAudioElement, object>()

function fade(el: HTMLAudioElement, to: number, ms: number, then?: () => void): void {
  const from = el.volume
  const start = performance.now()
  const me = {}
  fades.set(el, me)
  const tick = (): void => {
    if (fades.get(el) !== me) return then?.()
    const t = Math.min(1, (performance.now() - start) / ms)
    el.volume = Math.max(0, Math.min(1, from + (to - from) * t))
    if (t < 1) setTimeout(tick, 40)
    else then?.()
  }
  tick()
}

function stopTrack(): void {
  const old = track
  track = null
  if (old) fade(old, 0, 700, () => old.pause())
}

/** Lance une piste (arrêt en fondu de la précédente). */
function playTrack(key: string, loop: boolean): void {
  const old = track
  const el = new Audio(`/data/sounds/bgm/${key}.mp3`)
  el.loop = loop
  el.volume = 0
  track = el
  if (old) fade(old, 0, 700, () => old.pause())
  el.addEventListener('error', () => {
    if (track === el) track = null
  })
  void el.play().then(
    () => fade(el, destinyLive ? 0 : MUSIC_VOLUME, 1200),
    () => {
      /* lecture refusée : elle sera retentée au prochain geste */
      if (track === el) track = null
    },
  )
}

function syncMusic(): void {
  if (!unlocked) return
  if (!prefs.music || document.hidden) {
    if (track) stopTrack()
    return
  }
  if (!track && !jingle && sceneTrack) playTrack(sceneTrack, true)
}

document.addEventListener('visibilitychange', () => { if (document.hidden) { stopSummonChants(); destinyLive?.stop() } syncMusic() })

/**
 * Change d'ambiance. La piste est tirée au sort à ce moment-là et tourne ensuite en boucle :
 * une partie garde la même musique du début à la fin.
 */
export function setScene(next: Scene): void {
  if (next === scene) return
  stopSummonChants()
  destinyLive?.stop()
  if (next === 'duel') void destinyBuffers()
  scene = next
  const pool = TRACKS[next]
  sceneTrack = pool[Math.floor(Math.random() * pool.length)] ?? ''
  jingle = false
  if (track) stopTrack()
  syncMusic()
}

/** Jingle de victoire ou de défaite, une seule fois ; la musique du duel s'arrête là. */
export function endJingle(kind: 'win' | 'lose'): void {
  if (!unlocked || !prefs.music || jingle) return
  jingle = true
  playTrack(kind, false)
}

// ───────────────────────────── Destiny Draw ─────────────────────────────

/** Musique et bruitages originaux (voir assets/destiny/LICENCE.md), écrits sur les repères de destinyScene.ts. */
const DESTINY_FILES = {
  theme: new URL('../assets/destiny/theme.mp3', import.meta.url).href,
  effects: new URL('../assets/destiny/effects.mp3', import.meta.url).href,
  landing: new URL('../assets/destiny/landing.mp3', import.meta.url).href,
}
type DestinyStem = keyof typeof DESTINY_FILES
/** Le thème passe devant la musique du duel, qui s'efface pendant la scène. */
const DESTINY_VOLUME: Record<DestinyStem, number> = { theme: 0.46, effects: 0.5, landing: 0.4 }

let destinyLoading: Promise<Partial<Record<DestinyStem, AudioBuffer>>> | null = null
function destinyBuffers(): Promise<Partial<Record<DestinyStem, AudioBuffer>>> {
  if (!ctx) return Promise.resolve({})
  const audio = ctx
  return destinyLoading ??= Promise.all(Object.entries(DESTINY_FILES).map(async ([name, url]) => {
    try {
      const res = await fetch(url)
      return res.ok ? [name, await audio.decodeAudioData(await res.arrayBuffer())] as const : null
    } catch { return null }
  })).then((all) => Object.fromEntries(all.filter((x) => x !== null)))
}

export interface DestinySound {
  /** Position de la scène, en secondes : le son se recale s'il s'en écarte. */
  sync(t: number, rate: number): void
  mute(stem: 'theme' | 'effects'): void
  /** La scène est finie : le dernier accord s'éteint, puis la musique du duel revient. */
  release(): void
  stop(): void
}
let destinyLive: DestinySound | null = null

export function destinySound(): DestinySound {
  destinyLive?.stop()
  let ready: Partial<Record<DestinyStem, AudioBuffer>> | null = null
  let playing: { stem: 'theme' | 'effects'; source: AudioBufferSourceNode; gain: GainNode }[] = []
  let from = 0, since = 0, speed = 1, over = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const usable = (): boolean => unlocked && !!ctx && !document.hidden && (prefs.music || prefs.sfx)
  const drop = (list: typeof playing, seconds: number): void => {
    for (const { source, gain } of list) {
      gain.gain.setTargetAtTime(0, ctx!.currentTime, seconds / 3)
      source.stop(ctx!.currentTime + seconds)
    }
  }
  const start = (t: number, rate: number): void => {
    if (!ctx || !ready) return
    drop(playing, 0.06)
    playing = []
    from = t; since = ctx.currentTime; speed = rate
    for (const stem of ['theme', 'effects'] as const) {
      const buffer = ready[stem]
      // Un replay accéléré garde les bruitages ; la musique, elle, changerait de hauteur.
      if (!buffer || t >= buffer.duration || !(stem === 'theme' ? prefs.music && Math.abs(rate - 1) < 0.01 : prefs.sfx)) continue
      const source = ctx.createBufferSource(), gain = ctx.createGain()
      source.buffer = buffer
      source.playbackRate.value = rate
      gain.gain.setValueAtTime(t > 0.05 ? 0 : DESTINY_VOLUME[stem], since)
      if (t > 0.05) gain.gain.linearRampToValueAtTime(DESTINY_VOLUME[stem], since + 0.05)
      source.connect(gain).connect(ctx.destination)
      source.start(since, t)
      playing.push({ stem, source, gain })
    }
  }
  const finish = (): void => {
    clearTimeout(timer)
    if (destinyLive !== me) return
    destinyLive = null
    if (track && !jingle) fade(track, MUSIC_VOLUME, 2600)
  }
  const me: DestinySound = {
    sync(t, rate) {
      if (over || !ready || !usable()) return
      if (!since) return start(t, rate)
      const elapsed = ctx!.currentTime - since
      if (rate !== speed || (elapsed > 0.5 && Math.abs(from + elapsed * speed - t) > 0.12)) start(t, rate)
    },
    mute(stem) {
      drop(playing.filter((p) => p.stem === stem), 0.2)
      playing = playing.filter((p) => p.stem !== stem)
    },
    release() { over = true; timer = setTimeout(finish, 2400) },
    stop() {
      if (ctx) drop(playing, 0.25)
      playing = []
      over = true
      finish()
    },
  }
  destinyLive = me
  if (track) fade(track, 0, 500)
  void destinyBuffers().then((buffers) => { ready = buffers })
  return me
}

/** La carte se pose dans la main. */
export function destinyChime(): void {
  if (!prefs.sfx || !unlocked || document.hidden) return
  void destinyBuffers().then(({ landing }) => {
    if (!landing || !ctx) return
    const source = ctx.createBufferSource(), gain = ctx.createGain()
    source.buffer = landing
    gain.gain.value = DESTINY_VOLUME.landing
    source.connect(gain).connect(ctx.destination)
    source.start()
  })
}

// ───────────────────────────── Réglages ─────────────────────────────

export const audioPrefs = (): { music: boolean; sfx: boolean } => ({ ...prefs })

export function setMusic(on: boolean): void {
  prefs.music = on
  if (!on) destinyLive?.mute('theme')
  saved.set('music', on ? 'on' : 'off')
  syncMusic()
}

export function setSfx(on: boolean): void {
  prefs.sfx = on
  if (!on) { stopSummonChants(); destinyLive?.mute('effects') }
  saved.set('sfx', on ? 'on' : 'off')
}
