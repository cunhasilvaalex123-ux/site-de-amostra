import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { stills, stillSrc, timecode, video as media } from '../content/media'
import { gsap, ScrollTrigger, ease } from '../lib/gsap'
import { isCompactViewport, useReducedMotion } from '../lib/motion'
import { useSmoothScroll } from '../lib/smooth-scroll'
import { company } from '../config/company'
import s from './Hero.module.css'

interface Props {
  videoUrl: string | null
  started: boolean
}

const LINES = ['Medimos o terreno', 'antes que ele', 'vire projeto.']

/**
 * Opening scene. Film f694 00:00–00:02 plays once (contours bloom over the
 * terrain) and holds on its last frame — which is exactly where the
 * scroll sequence picks up.
 */
export function Hero({ videoUrl, started }: Props) {
  const root = useRef<HTMLElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const scroll = useSmoothScroll()
  const [ended, setEnded] = useState(false)
  const [blobFailed, setBlobFailed] = useState(false)
  const compact = isCompactViewport()

  // Intro choreography — runs once the loader has lifted
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.set('.line-mask > span', { yPercent: 108 })
      gsap.set('[data-intro]', { autoAlpha: 0, y: 14 })
      gsap.set('[data-reticle]', { autoAlpha: 0, scale: 1.6 })
      gsap.set('[data-rule]', { scaleX: 0 })
      if (!started) return
      gsap
        .timeline({ delay: 0.15 })
        .to('[data-rule]', { scaleX: 1, duration: 1.4, ease: ease.inOut })
        .to('.line-mask > span', { yPercent: 0, duration: 1.4, ease: ease.out, stagger: 0.11 }, 0.2)
        .to('[data-reticle]', { autoAlpha: 1, scale: 1, duration: 1.1, ease: ease.out }, 0.7)
        .to('[data-intro]', { autoAlpha: 1, y: 0, duration: 1, ease: ease.soft, stagger: 0.09 }, 0.9)
    }, el)
    return () => ctx.revert()
  }, [started, reduced])

  // Play the opening film once, then hold
  useEffect(() => {
    const v = vid.current
    if (!v || !started || !videoUrl) return
    if (reduced) {
      setEnded(true)
      return
    }
    v.playbackRate = 0.8
    v.play().catch(() => setEnded(true)) // autoplay refused → hold frame poster
    let raf = 0
    const loop = () => {
      if (tc.current) tc.current.textContent = timecode(v.currentTime)
      if (!v.paused && !v.ended) raf = requestAnimationFrame(loop)
    }
    const onPlay = () => (raf = requestAnimationFrame(loop))
    v.addEventListener('play', onPlay)
    return () => {
      cancelAnimationFrame(raf)
      v.removeEventListener('play', onPlay)
    }
  }, [started, videoUrl, reduced, blobFailed])

  // Exit parallax: copy rises faster than the image
  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      gsap.to('[data-copy]', { yPercent: -28, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('[data-frame]', { scale: 1.06, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [started])

  const poster = stillSrc(ended || reduced ? stills.heroHold : stills.heroFirst, compact ? 640 : 1280, 'webp')

  return (
    <section ref={root} id="abertura" data-dest="abertura" className={s.hero} aria-labelledby="hero-title">
      <div className={s.frame} data-frame>
        {videoUrl && !reduced ? (
          <video
            ref={vid}
            className={s.media}
            src={blobFailed ? (compact ? media.hero.src.compact : media.hero.src.desktop) : videoUrl}
            poster={poster}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onEnded={() => setEnded(true)}
            onError={() => videoUrl?.startsWith('blob:') && !blobFailed && setBlobFailed(true)}
            aria-hidden="true"
          />
        ) : (
          <img className={s.media} src={poster} alt={stills.heroHold.alt} />
        )}
        {/* reticle registered to the drone's position in the footage */}
        <div className={s.reticle} data-reticle aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="44" />
            <path d="M60 4v26M60 90v26M4 60h26M90 60h26" />
          </svg>
          <span className="mono">VANT · aerolevantamento</span>
        </div>
      </div>
      <div className={s.shade} aria-hidden="true" />

      <div className={s.copy} data-copy>
        <div className={s.topline}>
          <p className="mono" data-intro>
            <span className={s.idx}>01</span> Leitura aérea
          </p>
          <p className={`mono ${s.film}`} data-intro aria-hidden="true">
            Filme f694 · <span ref={tc}>{timecode(0)}</span>
          </p>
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
          <p className={`mono ${s.disclaimer}`} data-intro>
            Curvas de nível da filmagem: ilustrativas.
          </p>
        </div>
      </div>
    </section>
  )
}
