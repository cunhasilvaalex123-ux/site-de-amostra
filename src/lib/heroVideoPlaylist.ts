import type { HeroItem } from '../content/heroPlaylist'

/**
 * Two-player, crossfading, self-healing video playlist for the hero.
 *
 * - Two stacked <video> elements (A/B). One plays; the other waits on its first frame.
 * - ~0.8 s before the end, the waiting player starts and the two crossfade.
 * - Watchdog (1 s): if the active video stops advancing for 2.5 s while visible,
 *   1) play() again, 2) skip to the next video, 3) reload the source and retry.
 * - error/abort → switch format or skip at once; both failing → `failed` state
 *   (the component shows a moving poster). Autoplay refused → `blocked` until the first gesture.
 */

export type PlaylistState = 'loading' | 'playing' | 'paused' | 'blocked' | 'failed'

export interface PlaylistOptions {
  players: [HTMLVideoElement, HTMLVideoElement]
  items: HeroItem[]
  compact: boolean
  onState: (state: PlaylistState, index: number) => void
  onProgress: (index: number, progress: number) => void
}

export const XFADE = 0.8 // seconds
const STUCK_MS = 2500
const TICK_MS = 1000
const MIN_ADVANCE = 0.3 // seconds of media time per watchdog tick to count as playing

const log = (...a: unknown[]) => {
  if (import.meta.env?.DEV) console.info('[hero]', ...a)
}

const canVP9 = () => {
  try {
    return document.createElement('video').canPlayType('video/webm; codecs="vp9"') === 'probably'
  } catch {
    return false
  }
}

/** Source the browser should use for an item (shared with the loader so it can preload the same file). */
export function pickSource(item: HeroItem, compact: boolean, webmOk = canVP9()): { url: string; bytes: number; kind: 'webm' | 'mp4' } {
  if (compact) return { url: item.sources.mp4Mobile, bytes: item.bytes.mp4Mobile, kind: 'mp4' }
  if (item.sources.webm && webmOk) return { url: item.sources.webm, bytes: item.bytes.webm ?? 0, kind: 'webm' }
  return { url: item.sources.mp4, bytes: item.bytes.mp4, kind: 'mp4' }
}

/** iOS needs these BEFORE play(), as properties and attributes. */
function prime(v: HTMLVideoElement) {
  v.muted = true
  v.defaultMuted = true
  v.playsInline = true
  v.setAttribute('muted', '')
  v.setAttribute('playsinline', '')
  v.setAttribute('webkit-playsinline', '')
  v.loop = false
  v.preload = 'auto'
}

export class HeroVideoPlaylist {
  private p: [HTMLVideoElement, HTMLVideoElement]
  private items: HeroItem[]
  private compact: boolean
  private onState: PlaylistOptions['onState']
  private onProgress: PlaylistOptions['onProgress']

  private act = 0 // index of the active player (0|1)
  private cur = 0 // playlist index on the active player
  private loaded: [number, number] = [-1, -1] // playlist index loaded in each player
  private formatFallback = new Set<number>() // items whose webm failed → use mp4
  private failed = new Set<number>()
  private state: PlaylistState = 'loading'
  private xfading = false
  private holding = false
  private firstPlayed = false
  private visible = true
  private userPaused = false
  private reloading = false
  private lastT = -1
  private stuckMs = 0
  private attempts = 0
  private raf = 0
  private timer = 0
  private xfTimer = 0
  private gesture: (() => void) | null = null
  private disposers: (() => void)[] = []

  constructor(o: PlaylistOptions) {
    this.p = o.players
    this.items = o.items
    this.compact = o.compact
    this.onState = o.onState
    this.onProgress = o.onProgress
    this.p.forEach((v, i) => {
      prime(v)
      v.style.opacity = i === 0 ? '1' : '0'
      const on = (ev: string, fn: () => void) => {
        v.addEventListener(ev, fn)
        this.disposers.push(() => v.removeEventListener(ev, fn))
      }
      on('error', () => this.onError(i))
      on('abort', () => !this.reloading && v.getAttribute('src') && this.onError(i))
      on('stalled', () => log('stalled', this.items[this.loaded[i]]?.id))
      on('waiting', () => log('waiting', this.items[this.loaded[i]]?.id))
      on('ended', () => i === this.act && this.onEnded())
      on('playing', () => {
        if (i !== this.act) return
        this.set('playing')
        if (!this.firstPlayed) {
          this.firstPlayed = true
          this.prepareStandby() // the second video loads only after the first is playing
        }
      })
    })
    const vis = () => {
      if (!document.hidden) this.resume('tab visible')
    }
    document.addEventListener('visibilitychange', vis)
    this.disposers.push(() => document.removeEventListener('visibilitychange', vis))
  }

  /* ---------------- public ---------------- */

  start() {
    this.load(this.act, this.cur)
    this.play(this.active, 'start')
    this.loop()
    this.timer = window.setInterval(() => this.watchdog(), TICK_MS)
  }

  /** User pause/play (accessibility control). */
  toggle() {
    if (this.state === 'failed') return
    if (this.userPaused || this.state === 'blocked') {
      this.userPaused = false
      this.play(this.active, 'user')
    } else {
      this.userPaused = true
      this.active.pause()
      this.set('paused')
    }
  }

  get paused() {
    return this.userPaused
  }

  /** Called by an IntersectionObserver: off-screen pauses without triggering the watchdog. */
  setVisible(v: boolean) {
    this.visible = v
    if (!v) {
      this.p.forEach((x) => x.pause())
      this.xfading = false
    } else this.resume('visible')
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    window.clearInterval(this.timer)
    window.clearTimeout(this.xfTimer)
    this.removeGesture()
    this.disposers.forEach((d) => d())
    this.p.forEach((v) => {
      v.pause()
      v.removeAttribute('src')
      v.load()
    })
  }

  /* ---------------- internals ---------------- */

  private get active() {
    return this.p[this.act]
  }
  private get standby() {
    return this.p[1 - this.act]
  }

  private set(s: PlaylistState) {
    if (s === this.state) return
    this.state = s
    this.onState(s, this.cur)
  }

  private nextIndex(from: number) {
    for (let k = 1; k <= this.items.length; k++) {
      const n = (from + k) % this.items.length
      if (!this.failed.has(n)) return n
    }
    return -1
  }

  private load(player: number, index: number) {
    const v = this.p[player]
    const item = this.items[index]
    const src = this.formatFallback.has(index) ? { url: this.compact ? item.sources.mp4Mobile : item.sources.mp4 } : pickSource(item, this.compact)
    prime(v)
    v.style.objectPosition = item.objectPosition
    v.poster = item.poster
    this.reloading = true
    v.src = src.url
    v.load()
    this.reloading = false
    this.loaded[player] = index
  }

  private prepareStandby() {
    const n = this.nextIndex(this.cur)
    if (n < 0) return
    if (this.loaded[1 - this.act] !== n) this.load(1 - this.act, n)
    else {
      this.standby.pause()
      if (this.standby.currentTime > 0.05) this.standby.currentTime = 0
    }
  }

  private play(v: HTMLVideoElement, why: string) {
    if (!this.visible || document.hidden || this.userPaused) return
    prime(v)
    const pr = v.play()
    if (!pr) return
    pr.then(() => this.removeGesture()).catch((e: DOMException) => {
      if (e?.name === 'NotAllowedError') {
        log('autoplay blocked → waiting for first gesture', why)
        this.set('blocked')
        this.armGesture()
      } else if (e?.name !== 'AbortError') log('play() rejected', e?.name, why)
    })
  }

  private resume(why: string) {
    if (!this.visible || document.hidden || this.userPaused || this.state === 'failed') return
    this.lastT = -1
    this.stuckMs = 0
    this.play(this.active, why)
  }

  private armGesture() {
    if (this.gesture) return
    const go = () => {
      this.userPaused = false
      this.play(this.active, 'gesture')
      if (this.firstPlayed) this.prepareStandby()
    }
    this.gesture = go
    ;['pointerdown', 'touchstart', 'keydown', 'click'].forEach((e) => document.addEventListener(e, go, { passive: true }))
  }
  private removeGesture() {
    if (!this.gesture) return
    ;['pointerdown', 'touchstart', 'keydown', 'click'].forEach((e) => document.removeEventListener(e, this.gesture!))
    this.gesture = null
  }

  /** rAF: progress + crossfade trigger. */
  private loop = () => {
    const v = this.active
    const d = v.duration
    if (Number.isFinite(d) && d > 0) {
      this.onProgress(this.cur, Math.min(1, v.currentTime / d))
      if (!this.xfading && !v.paused && d - v.currentTime <= XFADE) this.crossfade('end')
    }
    this.raf = requestAnimationFrame(this.loop)
  }

  private crossfade(why: string) {
    const n = this.nextIndex(this.cur)
    if (n < 0) return this.fail()
    if (this.loaded[1 - this.act] !== n) this.load(1 - this.act, n)
    const inc = this.standby
    const out = this.active
    if (inc.readyState < 2 && why === 'end') {
      // Not ready yet: let the current one finish; onEnded restarts it rather than showing black.
      if (!this.holding) log('next not ready, holding current', this.items[n].id)
      this.holding = true
      return
    }
    this.xfading = true
    this.holding = false
    log('crossfade', this.items[this.cur].id, '→', this.items[n].id, `(${why})`)
    if (inc.currentTime > 0.05) inc.currentTime = 0
    this.act = 1 - this.act
    this.cur = n
    this.play(inc, 'crossfade')
    inc.style.opacity = '1'
    out.style.opacity = '0'
    this.onState(this.state, this.cur)
    this.lastT = -1
    this.stuckMs = 0
    this.attempts = 0
    window.clearTimeout(this.xfTimer)
    this.xfTimer = window.setTimeout(() => {
      out.pause()
      out.currentTime = 0
      this.xfading = false
      this.prepareStandby()
    }, XFADE * 1000 + 60)
  }

  private onEnded() {
    if (this.xfading) return
    // Reached the end without a crossfade (next not ready): try now, else restart this one.
    const n = this.nextIndex(this.cur)
    if (n >= 0 && this.loaded[1 - this.act] === n && this.standby.readyState >= 2) this.crossfade('ended')
    else {
      this.active.currentTime = 0
      this.play(this.active, 'restart')
    }
  }

  private onError(player: number) {
    const index = this.loaded[player]
    if (index < 0) return
    const item = this.items[index]
    const err = this.p[player].error
    if (!this.compact && !this.formatFallback.has(index) && item.sources.webm && pickSource(item, false).kind === 'webm') {
      log('webm failed → mp4', item.id, err?.code)
      this.formatFallback.add(index)
      this.load(player, index)
      if (player === this.act) this.play(this.active, 'format fallback')
      return
    }
    log('video failed → skip', item.id, err?.code)
    this.failed.add(index)
    if (this.failed.size >= this.items.length) return this.fail()
    if (player === this.act) this.skip('error')
    else this.prepareStandby()
  }

  private skip(why: string) {
    const n = this.nextIndex(this.cur)
    if (n < 0) return this.fail()
    if (this.loaded[1 - this.act] !== n) this.load(1 - this.act, n)
    this.xfading = false
    this.crossfade(why)
  }

  private fail() {
    log('all videos failed → moving poster')
    this.p.forEach((v) => {
      v.pause()
      v.style.opacity = '0'
    })
    this.set('failed')
  }

  /** 1 s watchdog: detects a frozen video and escalates recovery. */
  private watchdog() {
    const v = this.active
    const idle = !this.visible || document.hidden || this.userPaused || this.xfading || this.state === 'blocked' || this.state === 'failed'
    if (idle) {
      this.lastT = v.currentTime
      this.stuckMs = 0
      return
    }
    // Healthy playback advances ~1 s per tick; a stutter (a few ms, then stuck) still counts as frozen.
    const advanced = this.lastT < 0 ? 1 : v.currentTime - this.lastT
    this.lastT = v.currentTime
    if (advanced >= MIN_ADVANCE || advanced < -0.5) {
      this.stuckMs = 0
      this.attempts = 0
      return
    }
    this.stuckMs += TICK_MS
    if (this.stuckMs < STUCK_MS) return
    this.stuckMs = 0
    this.attempts += 1
    const id = this.items[this.cur].id
    if (this.attempts === 1) {
      log('frozen → play() again', id)
      this.play(v, 'watchdog 1')
    } else if (this.attempts === 2) {
      log('frozen → skip to next', id)
      this.skip('watchdog 2')
    } else if (this.attempts === 3) {
      log('frozen → reload source', id)
      this.load(this.act, this.cur)
      this.play(this.active, 'watchdog 3')
    } else {
      log('frozen after reload → mark failed', id)
      this.failed.add(this.cur)
      this.attempts = 0
      if (this.failed.size >= this.items.length) this.fail()
      else this.skip('watchdog 4')
    }
  }
}
