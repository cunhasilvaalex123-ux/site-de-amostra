import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { contourPaths, createTerrain } from '../lib/terrain'
import { preloadEssentials, type PreloadResult, type Stage } from '../lib/preload'
import { gsap, ease } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import { company } from '../config/company'
import s from './Loader.module.css'

const MESSAGES: Record<Stage, string> = {
  type: 'Carregando tipografia',
  image: 'Recebendo imagem aérea',
  film: 'Carregando filme de abertura',
  ready: 'Ambiente pronto',
}

const W = 1000
const H = 1000
const LINES = contourPaths(createTerrain({ seed: 7, cols: 70, rows: 70, scale: 1.6, ridge: 0.15 }), 18, W, H)

export function Loader({ onReady, onDone }: { onReady: (r: PreloadResult) => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [p, setP] = useState(0)
  const [stage, setStage] = useState<Stage>('type')
  const [canSkip, setCanSkip] = useState(false)
  const finished = useRef(false)

  const exit = () => {
    if (finished.current) return
    finished.current = true
    const el = root.current
    if (!el || prefersReducedMotion()) return onDone()
    gsap
      .timeline({ onComplete: onDone })
      .to(el.querySelectorAll('[data-fade]'), { autoAlpha: 0, y: -12, duration: 0.5, ease: 'power2.in', stagger: 0.04 })
      .to(svg.current, { scale: 1.12, autoAlpha: 0, duration: 1, ease: ease.inOut }, 0.1)
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: ease.inOut }, 0.35)
  }

  useEffect(() => {
    const ctrl = new AbortController()
    const skipT = window.setTimeout(() => setCanSkip(true), 2500)
    preloadEssentials((r, st) => {
      setP(r)
      setStage(st)
    }, ctrl.signal)
      .then((res) => {
        if (ctrl.signal.aborted) return
        onReady(res)
        window.setTimeout(exit, prefersReducedMotion() ? 0 : 450)
      })
      .catch(() => undefined)
    return () => {
      ctrl.abort()
      window.clearTimeout(skipT)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Contours draw proportionally to real progress
  useLayoutEffect(() => {
    const paths = svg.current?.querySelectorAll('path')
    if (!paths) return
    const n = paths.length
    paths.forEach((path, i) => {
      const local = Math.min(1, Math.max(0, p * n * 1.15 - i))
      path.style.strokeDashoffset = String(1 - local)
    })
  }, [p])

  const pct = Math.round(p * 100)
  return (
    <div ref={root} className={s.loader} role="dialog" aria-modal="true" aria-label="Carregando experiência">
      <svg ref={svg} className={s.map} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {LINES.map((l, i) => (
          <path key={i} d={l.d} pathLength={1} className={l.index ? s.idx : undefined} />
        ))}
      </svg>
      <div className={s.top} data-fade>
        <span className={s.brand}>{company.name}</span>
        <span className="mono muted">{company.descriptor}</span>
      </div>
      <div className={s.readout} data-fade>
        <div className={s.num} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progresso de carregamento">
          {String(pct).padStart(2, '0')}
          <span>%</span>
        </div>
        <div className={s.bar}>
          <i style={{ transform: `scaleX(${p})` }} />
        </div>
        <p className="mono" aria-live="polite">
          {MESSAGES[stage]}
        </p>
      </div>
      <div className={s.foot} data-fade>
        <span className="mono muted">Construindo o ambiente — recursos essenciais apenas</span>
        {canSkip && stage !== 'ready' && (
          <button className={`mono ${s.skip}`} onClick={exit}>
            Entrar agora →
          </button>
        )}
      </div>
    </div>
  )
}
