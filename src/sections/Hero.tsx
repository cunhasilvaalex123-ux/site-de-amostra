import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { heroPlaylist } from '../content/heroPlaylist'
import { HeroVideoPlaylist, type PlaylistState } from '../lib/heroVideoPlaylist'
import { gsap, ScrollTrigger, ease } from '../lib/gsap'
import { useReducedMotion } from '../lib/motion'
import { useSmoothScroll } from '../lib/smooth-scroll'
import { company, hasWhatsApp } from '../config/company'
import { ContourField } from '../components/topo/ContourField'
import { Link } from '../components/nav/Link'
import s from './Hero.module.css'

const LINES = ['Medimos o terreno', 'antes que ele', 'vire projeto.']
const pad = (n: number) => String(n).padStart(2, '0')

const saveData = () => {
  try {
    return !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  } catch {
    return false
  }
}

/**
 * Hero: two videos in sequence, looping forever with crossfades, guarded by an
 * anti-freeze watchdog (see lib/heroVideoPlaylist.ts). Text and actions sit on top.
 * Reduced motion / data saver: poster only.
 */
export function Hero({ started }: { started: boolean }) {
  const root = useRef<HTMLElement>(null)
  const a = useRef<HTMLVideoElement>(null)
  const b = useRef<HTMLVideoElement>(null)
  const bars = useRef<HTMLDivElement>(null)
  const pl = useRef<HeroVideoPlaylist | null>(null)
  const reduced = useReducedMotion()
  const scroll = useSmoothScroll()
  const [staticOnly] = useState(() => saveData())
  const [state, setState] = useState<PlaylistState>('loading')
  const [index, setIndex] = useState(0)
  const useVideo = !reduced && !staticOnly
  const total = heroPlaylist.length

  // Playlist engine — created once the loader has lifted
  useEffect(() => {
    if (!started || !useVideo || !a.current || !b.current) return
    const compact = window.matchMedia('(max-width: 768px)').matches
    const p = new HeroVideoPlaylist({
      players: [a.current, b.current],
      items: heroPlaylist,
      compact,
      onState: (st, i) => {
        setState(st)
        setIndex(i)
      },
      onProgress: (i, prog) => {
        const el = bars.current
        if (!el) return
        el.style.setProperty('--i', String(i))
        el.style.setProperty('--p', String(prog))
      },
    })
    pl.current = p
    p.start()
    // Off-screen → pause (without tripping the watchdog); back on screen → resume
    const io = new IntersectionObserver(([e]) => p.setVisible(e.isIntersecting), { threshold: 0.02 })
    if (root.current) io.observe(root.current)
    return () => {
      io.disconnect()
      p.destroy()
      pl.current = null
    }
  }, [started, useVideo])

  // Entrance: media fades in with a slow zoom-out → title line by line → subtitle and actions
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.set('[data-media]', { autoAlpha: 0, scale: 1.08 })
      gsap.set('.line-mask > span', { yPercent: 108 })
      gsap.set('[data-intro]', { autoAlpha: 0, y: 16 })
      gsap.set('[data-rule]', { scaleX: 0 })
      if (!started) return
      gsap
        .timeline({ delay: 0.05 })
        .to('[data-media]', { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0)
        .to('[data-media]', { scale: 1, duration: 2.8, ease: ease.out }, 0)
        .to('[data-rule]', { scaleX: 1, duration: 1.4, ease: ease.inOut }, 0.3)
        .to('.line-mask > span', { yPercent: 0, duration: 1.3, ease: ease.out, stagger: 0.11 }, 0.45)
        .to('[data-intro]', { autoAlpha: 1, y: 0, duration: 1, ease: ease.soft, stagger: 0.07 }, 1.05)
    }, el)
    return () => ctx.revert()
  }, [started, reduced])

  // Scroll exit: gentle parallax + darkening, on the site's existing GSAP/ScrollTrigger/Lenis
  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduced) return
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('[data-parallax]', { yPercent: 14, ease: 'none', scrollTrigger: st })
      gsap.to('[data-darken]', { opacity: 0.65, ease: 'none', scrollTrigger: st })
      gsap.to('[data-copy]', { yPercent: -18, autoAlpha: 0.15, ease: 'none', scrollTrigger: st })
    }, el)
    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [started])

  const first = heroPlaylist[0]
  const current = heroPlaylist[index] ?? first
  const showPoster = !useVideo || state === 'failed' || state === 'blocked' || state === 'loading'
  const isPaused = state === 'paused' || state === 'blocked'

  return (
    <section ref={root} id="abertura" data-dest="abertura" className={s.hero} aria-labelledby="hero-title">
      <div className={s.parallax} data-parallax>
        <div className={s.media} data-media>
          {/* Poster underneath everything: visible until playback starts; Ken Burns if videos fail */}
          <img
            className={`${s.poster} ${state === 'failed' || state === 'blocked' || !useVideo ? s.kenburns : ''}`}
            src={first.poster}
            alt=""
            style={{ objectPosition: first.objectPosition, opacity: showPoster ? 1 : 0 }}
            fetchPriority="high"
          />
          {useVideo && (
            <>
              <video ref={a} className={s.video} muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
              <video ref={b} className={s.video} muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" />
            </>
          )}
        </div>
        <div className={s.darken} data-darken aria-hidden="true" />
      </div>
      <div className={s.grain} aria-hidden="true" />
      <div className={s.shade} aria-hidden="true" />
      <div className={s.contours} aria-hidden="true">
        <ContourField seed={73} levels={18} tone="ember" draw play={started} delay={1.2} />
      </div>

      <div className={s.copy} data-copy>
        <div className={s.topline}>
          <p className="mono" data-intro>
            <span className={s.idx}>01</span> Leitura do território
          </p>
          <p className={`mono ${s.coords}`} data-intro aria-hidden="true">
            Grade A-01 · escala gráfica · N ↑ <span className={s.faint}>(referências ilustrativas)</span>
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
          <div className={s.leftCol}>
            <p className={s.lede} data-intro>
              Topografia, agrimensura, levantamento aéreo e arquitetura — uma mesma leitura técnica do território, do primeiro ponto ao último traço.
            </p>
            <div className={s.actions} data-intro>
              <Link to="/servicos" className={s.btnPrimary}>
                Solicitar orçamento →
              </Link>
              {hasWhatsApp() && (
                <a className={s.btnGhost} href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          <button className={s.cue} data-intro onClick={() => scroll.scrollTo('#campo', { offset: 2 })} data-cursor="Descer">
            <span className={s.cueLine} aria-hidden="true" />
            <span className="mono">Role para baixo</span>
          </button>

          {useVideo && (
            <div className={s.player} data-intro>
              <div className={s.nowRow}>
                <p className={s.now}>
                  <span className="mono">
                    {pad(index + 1)} / {pad(total)}
                  </span>
                  <b key={current.id}>{current.label}</b>
                </p>
                <button
                  className={s.play}
                  onClick={() => pl.current?.toggle()}
                  aria-label={isPaused ? 'Reproduzir vídeos da abertura' : 'Pausar vídeos da abertura'}
                  data-cursor={isPaused ? 'Play' : 'Pausar'}
                  disabled={state === 'failed'}
                >
                  {isPaused ? (
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" /></svg>
                  ) : (
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" /></svg>
                  )}
                </button>
              </div>
              <div ref={bars} className={s.bars} aria-hidden="true">
                {heroPlaylist.map((h, i) => (
                  <i key={h.id} className={i === index ? s.barOn : i < index ? s.barDone : undefined} style={{ ['--k' as string]: i }} />
                ))}
              </div>
              {state === 'blocked' && <p className="mono muted">Toque na tela para iniciar os vídeos.</p>}
            </div>
          )}
        </div>
        <p className={`mono ${s.disclaimer}`} data-intro>
          Filmes gerados para o projeto · dados e curvas exibidos são ilustrativos
        </p>
      </div>
    </section>
  )
}
