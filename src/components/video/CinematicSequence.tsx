import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chapters } from '../../content/scenes'
import { films, timecode, video as media } from '../../content/media'
import { gsap, ScrollTrigger, ease } from '../../lib/gsap'
import { isCompactViewport, useReducedMotion } from '../../lib/motion'
import { useSmoothScroll } from '../../lib/smooth-scroll'
import { createScrubber, primeVideo } from './scrubber'
import { Overlay } from './Overlays'
import { Picture } from '../ui/Picture'
import s from './CinematicSequence.module.css'

/**
 * Downloads a scrub film into memory once it is needed. Seeking inside a blob
 * never depends on the host supporting HTTP Range requests. Falls back to the
 * plain URL if the download or blob playback is not allowed.
 */
function useBlobSource(url: string, enabled: boolean) {
  const [src, setSrc] = useState<string | undefined>(undefined)
  useEffect(() => {
    if (!enabled) return
    const ctrl = new AbortController()
    let objectUrl: string | null = null
    fetch(url, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => {
        objectUrl = URL.createObjectURL(b.type.startsWith('video') ? b : new Blob([b], { type: 'video/mp4' }))
        setSrc(objectUrl)
      })
      .catch((e) => {
        if ((e as Error).name !== 'AbortError') setSrc(url)
      })
    return () => {
      ctrl.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [url, enabled])
  return { src, fallback: () => setSrc(url) }
}

const total = chapters.reduce((a, c) => a + c.length, 0)
const starts = chapters.map((_, i) => chapters.slice(0, i).reduce((a, c) => a + c.length, 0) / total)
const ends = chapters.map((c, i) => starts[i] + c.length / total)
const FINALE = chapters.findIndex((c) => c.source === 'seqFinale')
/** Crossfade window (in global progress) before the finale chapter starts. */
const XF = 0.045

/**
 * "Engenharia revelada" — a sticky stage whose footage is driven by scroll.
 * Two film sources are managed as separate <video> elements with a
 * crossfade, never concatenated. Scroll up = footage reverses.
 */
export function CinematicSequence() {
  const reduced = useReducedMotion()
  const scroll = useSmoothScroll()
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const vMain = useRef<HTMLVideoElement>(null)
  const vFin = useRef<HTMLVideoElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const rail = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [load, setLoad] = useState({ main: false, finale: false })
  const [ready, setReady] = useState({ main: false, finale: false })
  const [failed, setFailed] = useState(false)
  const compact = isCompactViewport()
  const useVideo = !reduced && !failed
  const pick = (k: 'seqMain' | 'seqFinale') => (compact ? media[k].src.compact : media[k].src.desktop)
  const mainSrc = useBlobSource(pick('seqMain'), useVideo && load.main)
  const finSrc = useBlobSource(pick('seqFinale'), useVideo && load.finale)

  // Lazy-load: main film when the track approaches, finale when the story gets close to it.
  useEffect(() => {
    if (!useVideo || !track.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLoad((l) => ({ ...l, main: true })), { rootMargin: '150% 0px' })
    io.observe(track.current)
    return () => io.disconnect()
  }, [useVideo])
  useEffect(() => {
    if (active >= FINALE - 2 && !load.finale) setLoad((l) => ({ ...l, finale: true }))
  }, [active, load.finale])

  // Scroll → film time
  useEffect(() => {
    if (!track.current) return
    const main = vMain.current
    const fin = vFin.current
    const sMain = main && useVideo ? createScrubber(main) : null
    const sFin = fin && useVideo ? createScrubber(fin) : null
    let last = -1
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        let i = chapters.length - 1
        for (let k = 0; k < chapters.length; k++) if (p < ends[k]) { i = k; break }
        const c = chapters[i]
        const local = Math.min(1, Math.max(0, (p - starts[i]) / (ends[i] - starts[i])))
        const filmT = c.from + (c.to - c.from) * local
        if (c.source === 'seqMain') sMain?.set(filmT - media.seqMain.in)
        else {
          sFin?.set(filmT - media.seqFinale.in)
          sMain?.set(media.seqMain.out - media.seqMain.in)
        }
        const x = Math.min(1, Math.max(0, (p - (starts[FINALE] - XF)) / XF))
        if (fin) fin.style.opacity = String(x)
        if (stage.current) stage.current.style.setProperty('--xf', String(x))
        if (x > 0 && x < 1) sFin?.set(0)
        if (tc.current) tc.current.textContent = `${c.source === 'seqMain' ? 'f694' : '3a94'} · ${timecode(filmT)}`
        rail.current?.style.setProperty('--local', String(local))
        if (i !== last) {
          last = i
          setActive(i)
        }
      },
    })
    return () => {
      st.kill()
      sMain?.dispose()
      sFin?.dispose()
    }
  }, [useVideo, mainSrc.src, finSrc.src])

  // Chapter text choreography
  useLayoutEffect(() => {
    const el = stage.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      const panel = `[data-panel="${active}"]`
      gsap.killTweensOf('[data-panel] .line-mask > span, [data-panel] [data-fade]')
      gsap.set(`[data-panel]:not(${panel}) .line-mask > span`, { yPercent: 108 })
      gsap.set(`[data-panel]:not(${panel}) [data-fade]`, { autoAlpha: 0 })
      gsap.fromTo(`${panel} .line-mask > span`, { yPercent: 108 }, { yPercent: 0, duration: 1.1, ease: ease.out, stagger: 0.08 })
      gsap.fromTo(`${panel} [data-fade]`, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: ease.soft, stagger: 0.08, delay: 0.25 })
    }, el)
    return () => ctx.revert()
  }, [active, reduced])

  const onMainData = () => {
    setReady((r) => ({ ...r, main: true }))
    if (vMain.current) primeVideo(vMain.current)
    ScrollTrigger.refresh()
  }
  const onFinData = () => {
    setReady((r) => ({ ...r, finale: true }))
    if (vFin.current) primeVideo(vFin.current)
  }
  const jump = (i: number) => scroll.scrollTo(`#${chapters[i].id}`, { offset: 2 })

  return (
    <section className={s.seq} aria-labelledby="seq-title">
      <h2 id="seq-title" className="sr-only">
        Engenharia revelada — do campo ao projeto
      </h2>
      <div ref={track} className={s.track} style={{ height: `${total * 100 + 100}svh` }}>
        {chapters.map((c, i) => (
          <div key={c.id}>
            {/* scroll target (chapter start) */}
            <div id={c.id} className={s.anchor} style={{ top: `${(starts[i] * total * 100) / (total + 1)}%`, height: 1 }} />
            {/* location-tracking region, offset to the viewport centre line */}
            <div
              data-dest={c.id}
              className={s.anchor}
              style={{ top: `calc(${(starts[i] * total * 100) / (total + 1)}% + 50svh)`, height: `${(c.length * 100) / (total + 1)}%` }}
            />
          </div>
        ))}
        <div ref={stage} className={`${s.stage} ${reduced ? s.reduced : ''}`}>
          <div className={s.frame}>
            {/* Posters: shown until the film is decodable, and as the reduced-motion / failure experience */}
            {chapters.map((c, i) => (
              <div key={c.id} className={s.poster} style={{ opacity: !useVideo ? (i === active ? 1 : 0) : i === 0 && !ready.main ? 1 : 0 }}>
                <Picture still={c.poster} sizes="100vw" />
              </div>
            ))}
            {useVideo && (
              <>
                <video
                  ref={vMain}
                  className={s.video}
                  style={{ opacity: ready.main ? 1 : 0 }}
                  src={mainSrc.src}
                  preload={mainSrc.src ? 'auto' : 'none'}
                  muted
                  playsInline
                  disablePictureInPicture
                  aria-hidden="true"
                  onLoadedData={onMainData}
                  onError={() => {
                    if (mainSrc.src?.startsWith('blob:')) mainSrc.fallback()
                    else if (mainSrc.src) setFailed(true)
                  }}
                />
                <video
                  ref={vFin}
                  className={s.video}
                  style={{ opacity: 0 }}
                  src={finSrc.src}
                  preload={finSrc.src ? 'auto' : 'none'}
                  muted
                  playsInline
                  disablePictureInPicture
                  aria-hidden="true"
                  onLoadedData={onFinData}
                  onError={() => finSrc.src?.startsWith('blob:') && finSrc.fallback()}
                />
              </>
            )}
            <svg className={s.overlay} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {chapters.map((c, i) => (
                <g key={c.id} className={s.ov} style={{ opacity: i === active ? 1 : 0 }}>
                  <Overlay kind={c.overlay} />
                </g>
              ))}
            </svg>
          </div>
          {(['bl', 'tr', 'ml', 'br', 'tl'] as const).map((l) => (
            <div key={l} className={`${s.shade} ${s[`sh_${l}`]}`} style={{ opacity: chapters[active].layout === l ? 1 : 0 }} aria-hidden="true" />
          ))}

          {chapters.map((c, i) => (
            <article key={c.id} data-panel={i} className={`${s.panel} ${s[c.layout]}`} aria-hidden={i !== active} style={{ visibility: reduced && i !== active ? 'hidden' : undefined }}>
              <p className={`mono ${s.kicker}`} data-fade>
                <span>{c.index}</span> {c.name}
              </p>
              <h3 className={`display ${s.title}`} aria-label={c.title.join(' ')}>
                {c.title.map((l, k) => (
                  <span className="line-mask" key={k} aria-hidden="true">
                    <span>{k === c.emphasis ? <em>{l}</em> : l}</span>
                  </span>
                ))}
              </h3>
              <p className={s.body} data-fade>
                {c.body}
              </p>
              {c.note && (
                <p className={`mono ${s.note}`} data-fade>
                  {c.note}
                </p>
              )}
            </article>
          ))}

          <ol ref={rail} className={s.rail} aria-label="Capítulos">
            {chapters.map((c, i) => (
              <li key={c.id} className={i === active ? s.on : i < active ? s.past : undefined}>
                <button onClick={() => jump(i)} aria-current={i === active ? 'step' : undefined}>
                  <span className="mono">{c.index}</span>
                  <span className={s.railName}>{c.name}</span>
                  <i className={s.railBar} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>

          <div className={`mono ${s.meta}`} aria-hidden="true">
            <span>Filme</span>
            <span ref={tc}>f694 · {timecode(chapters[0].from)}</span>
            <span className={s.metaSrc}>{chapters[active].source === 'seqMain' ? films.f694.title : films['3a94'].title}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
