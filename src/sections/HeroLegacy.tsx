import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { heroScenes, stills, stillSrc, timecode, video as media } from '../content/media'
import { gsap, ScrollTrigger, ease } from '../lib/gsap'
import { isCompactViewport, useReducedMotion } from '../lib/motion'
import { useSmoothScroll } from '../lib/smooth-scroll'
import { company } from '../config/company'
import s from './HeroLegacy.module.css'

interface Props {
  videoUrl: string | null
  started: boolean
}

const LINES = ['Medimos o terreno', 'antes que ele', 'vire projeto.']
const RATE = 0.85
const DIP = 0.4
const FILM = media.hero.out

/**
 * Opening scene: the complete f694 film runs in a continuous loop
 * (aerial survey → field → instrument → model → architecture), with a live
 * scene caption and progress bar synced to the footage.
 */
/**
 * LEGACY (fora de uso): hero de vídeo único em loop, substituída pela hero com dois vídeos.
 * Para voltar: em src/pages/Home.tsx troque `import { Hero } from '../sections/Hero'` por
 * `import { HeroLegacy as Hero } from '../sections/HeroLegacy'` (e passe videoUrl/started).
 */
export function HeroLegacy({ videoUrl, started }: Props) {
  const root = useRef<HTMLElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const dip = useRef<HTMLDivElement>(null)
  const reticle = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const scroll = useSmoothScroll()
  const compact = isCompactViewport()
  const [blobFailed, setBlobFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [scene, setScene] = useState(0)
  const [stalled, setStalled] = useState(false)
  const userPaused = useRef(false)

  const src = blobFailed || !videoUrl ? (compact ? media.hero.src.compact : media.hero.src.desktop) : videoUrl

  // Intro choreography — runs once the loader has lifted
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.set('.line-mask > span', { yPercent: 108 })
      gsap.set('[data-intro]', { autoAlpha: 0, y: 14 })
      gsap.set('[data-rule]', { scaleX: 0 })
      gsap.set('[data-frame]', { scale: 1.12 })
      if (!started) return
      gsap
        .timeline({ delay: 0.1 })
        .to('[data-frame]', { scale: 1, duration: 2.6, ease: ease.out }, 0)
        .to('[data-rule]', { scaleX: 1, duration: 1.4, ease: ease.inOut }, 0.1)
        .to('.line-mask > span', { yPercent: 0, duration: 1.4, ease: ease.out, stagger: 0.11 }, 0.25)
        .to('[data-intro]', { autoAlpha: 1, y: 0, duration: 1, ease: ease.soft, stagger: 0.08 }, 0.9)
    }, el)
    return () => ctx.revert()
  }, [started, reduced])

  // Continuous playback + per-frame sync of timecode, progress, scene and loop dip
  useEffect(() => {
    const v = vid.current
    if (!v || !started || reduced) return
    v.playbackRate = RATE
    v.play().then(() => setBlocked(false)).catch(() => setBlocked(true))
    let raf = 0
    let last = -1
    const tick = () => {
      const t = v.currentTime
      if (tc.current) tc.current.textContent = timecode(t)
      if (bar.current) bar.current.style.setProperty('--p', String(t / FILM))
      const d = Math.min(t, FILM - t)
      // dip only while the film is genuinely running (never darken a stalled or paused frame)
      const running = !v.paused && v.readyState >= 3 && t > 0
      if (dip.current) dip.current.style.opacity = String(running && d < DIP ? (1 - d / DIP) * 0.92 : 0)
      if (reticle.current) reticle.current.style.opacity = running && t < 1.9 ? '1' : '0'
      let i = 0
      for (let k = 0; k < heroScenes.length; k++) if (t >= heroScenes[k].at) i = k
      if (i !== last) {
        last = i
        setScene(i)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // Pause while off-screen (saves decoding for the scroll sequence below)
    const io = new IntersectionObserver(([e]) => {
      if (userPaused.current) return
      if (e.isIntersecting) v.play().catch(() => undefined)
      else v.pause()
    })
    if (root.current) io.observe(root.current)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [started, src, reduced])

  // Watchdog: if the film is not actually advancing, first retry from the direct URL,
  // then fall back to a moving still sequence so the opening is never frozen.
  useEffect(() => {
    const v = vid.current
    if (!v || !started || reduced || stalled) return
    let lastT = -1
    let still = 0
    const id = window.setInterval(() => {
      if (userPaused.current || document.hidden) return
      const r = root.current?.getBoundingClientRect()
      if (r && (r.bottom < 0 || r.top > innerHeight)) return // off-screen: paused on purpose
      if (v.currentTime !== lastT) {
        lastT = v.currentTime
        still = 0
        return
      }
      still += 1
      if (still === 3) {
        if (src.startsWith('blob:')) setBlobFailed(true)
        else v.play().catch(() => undefined)
      }
      if (still >= 6) setStalled(true)
    }, 1000)
    return () => window.clearInterval(id)
  }, [started, reduced, src, stalled])

  // Exit parallax: copy rises faster than the image
  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      gsap.to('[data-copy]', { yPercent: -24, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('[data-media]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [started])

  const toggle = () => {
    const v = vid.current
    if (!v) return
    if (v.paused || stalled) {
      userPaused.current = false
      setStalled(false)
      v.play().then(() => setBlocked(false)).catch(() => setBlocked(true))
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  const poster = stillSrc(stills.heroFirst, compact ? 640 : 1280, 'webp')
  const sc = heroScenes[scene]

  return (
    <section ref={root} id="abertura" data-dest="abertura" className={s.hero} aria-labelledby="hero-title">
      <div className={s.mediaWrap} data-media>
        <div className={s.frame} data-frame>
          {/* Moving-still fallback: always underneath, animated only if the film cannot play */}
          {!reduced && (
            <div className={`${s.slides} ${stalled ? s.slidesOn : ''}`} aria-hidden="true">
              {[stills.heroHold, stills.contourModel, stills.architectureHills].map((st) => (
                <img key={st.id} src={stillSrc(st, compact ? 640 : 1280, 'webp')} alt="" />
              ))}
            </div>
          )}
          {!reduced ? (
            <video
              ref={vid}
              className={s.media}
              style={{ opacity: stalled ? 0 : 1 }}
              src={src}
              poster={poster}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              disablePictureInPicture
              onPlay={() => setPaused(false)}
              onPlaying={() => setStalled(false)}
              onPause={() => setPaused(true)}
              onError={() => videoUrl?.startsWith('blob:') && !blobFailed && setBlobFailed(true)}
              aria-label="Filme de abertura: drone, equipe de campo, instrumento, modelo digital e arquitetura"
            />
          ) : (
            <img className={s.media} src={stillSrc(stills.heroHold, compact ? 640 : 1280, 'webp')} alt={stills.heroHold.alt} />
          )}
          <div ref={reticle} className={s.reticle} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="44" />
              <path d="M60 4v26M60 90v26M4 60h26M90 60h26" />
            </svg>
            <span className="mono">VANT · aerolevantamento</span>
          </div>
        </div>
      </div>
      <div ref={dip} className={s.dip} style={stalled ? { display: 'none' } : undefined} aria-hidden="true" />
      <div className={s.grain} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />

      <div className={s.copy} data-copy>
        <div className={s.topline}>
          <p className="mono" data-intro>
            <span className={s.idx}>01</span> Leitura do território
          </p>
          {!reduced && (
            <p className={`mono ${s.film}`} data-intro aria-hidden="true">
              Filme f694 · <span ref={tc}>{timecode(0)}</span>
            </p>
          )}
        </div>

        <h1 id="hero-title" className={`display ${s.title}`} aria-label={`${LINES.join(' ')} — ${company.descriptor}`}>
          {LINES.map((l, i) => (
            <span className="line-mask" key={i} aria-hidden="true">
              <span>{i === 2 ? (<>vire <em>projeto.</em></>) : l}</span>
            </span>
          ))}
        </h1>
        <i className={s.rule} data-rule aria-hidden="true" />

        <div className={s.bottom}>
          <p className={s.lede} data-intro>
            Topografia, agrimensura, levantamento aéreo e arquitetura — uma mesma leitura técnica do território, do primeiro ponto ao último traço.
          </p>
          <button className={s.cue} data-intro onClick={() => scroll.scrollTo('#campo', { offset: 2 })} data-cursor="Descer">
            <span className={s.cueLine} aria-hidden="true" />
            <span className="mono">Role para descer a cota</span>
          </button>

          {!reduced && (
            <div className={s.player} data-intro>
              <div className={s.sceneRow}>
                <p className={s.scene} aria-live="off">
                  <span className="mono">
                    Cena {String(scene + 1).padStart(2, '0')}/{String(heroScenes.length).padStart(2, '0')}
                  </span>
                  <b key={sc.label}>{sc.label}</b>
                  <small key={sc.sub} className="mono">{sc.sub}</small>
                </p>
                <button className={s.play} onClick={toggle} aria-label={paused || stalled ? 'Reproduzir filme de abertura' : 'Pausar filme de abertura'} data-cursor={paused || stalled ? 'Play' : 'Pausar'}>
                  {paused || stalled ? (
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" /></svg>
                  ) : (
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" /></svg>
                  )}
                </button>
              </div>
              <div ref={bar} className={s.bar} aria-hidden="true">
                {heroScenes.map((h, i) => {
                  const end = heroScenes[i + 1]?.at ?? FILM
                  return <i key={h.label} style={{ flexGrow: end - h.at, ['--a' as string]: h.at / FILM, ['--b' as string]: end / FILM }} className={i === scene ? s.segOn : undefined} />
                })}
              </div>
              {(blocked || stalled) && <p className="mono muted">Toque em ▶ para iniciar o filme.</p>}
            </div>
          )}
        </div>
        <p className={`mono ${s.disclaimer}`} data-intro>
          Filme gerado para o projeto · dados e curvas exibidos são ilustrativos
        </p>
      </div>
    </section>
  )
}
