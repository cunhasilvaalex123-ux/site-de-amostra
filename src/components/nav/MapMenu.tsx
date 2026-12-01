import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { destinations } from '../../content/scenes'
import { contourPaths, createTerrain } from '../../lib/terrain'
import { gsap, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'
import { useSmoothScroll } from '../../lib/smooth-scroll'
import { useGo } from '../../lib/transition'
import { company } from '../../config/company'
import { toHref } from '../../lib/href'
import s from './MapMenu.module.css'

interface Props {
  open: boolean
  active: string | null
  onClose: () => void
}

const VB_W = 1600
const VB_H = 1000

/** Map-plate grid reference for a % coordinate (columns A–P, rows 01–10). Purely cartographic. */
const gridRef = ([x, y]: [number, number]) => `${String.fromCharCode(65 + Math.floor(x / 6.25))}-${String(Math.floor(y / 10) + 1).padStart(2, '0')}`

/**
 * Primary navigation as a map: every destination is a point of interest
 * placed in a % coordinate system, so relative positions hold at any size.
 */
export function MapMenu({ open, active, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const go = useGo()
  const scroll = useSmoothScroll()
  const lines = useMemo(() => contourPaths(createTerrain({ seed: 41, cols: 128, rows: 80, scale: 2.4, ridge: 0.3 }), 26, VB_W, VB_H), [])
  const trail = destinations.map((d) => d.map.join(',')).join(' ')

  // focus management + escape + scroll lock
  useEffect(() => {
    if (!open) return
    scroll.stop()
    const el = root.current!
    const first = el.querySelector<HTMLElement>('[data-poi]')
    window.setTimeout(() => first?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const f = Array.from(el.querySelectorAll<HTMLElement>('a, button')).filter((n) => n.offsetParent !== null)
        if (!f.length) return
        const i = f.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      scroll.start()
    }
  }, [open, onClose, scroll])

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: open ? 1 : 0 })
      return
    }
    const ctx = gsap.context(() => {
      if (open) {
        gsap
          .timeline()
          .set(el, { autoAlpha: 1 })
          .fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 1, ease: ease.inOut })
          .fromTo('[data-contour]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.012, ease: ease.line }, 0.25)
          .fromTo('[data-trail]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: ease.inOut }, 0.5)
          .fromTo('[data-poi]', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.04, ease: 'back.out(2)' }, 0.6)
          .fromTo('[data-list] li', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.03 }, 0.5)
      } else {
        gsap.to(el, { clipPath: 'circle(0% at 100% 0%)', duration: 0.7, ease: ease.inOut, onComplete: () => void gsap.set(el, { autoAlpha: 0 }) })
      }
    }, el)
    return () => ctx.revert()
  }, [open])

  const choose = (to: string) => {
    onClose()
    window.setTimeout(() => go(to), prefersReducedMotion() ? 0 : 380)
  }

  return (
    <div ref={root} id="map-menu" className={s.menu} role="dialog" aria-modal="true" aria-label="Mapa de navegação" aria-hidden={!open} inert={!open}>
      <div className={s.plate}>
        <svg className={s.contours} viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" aria-hidden="true">
          {lines.map((l, i) => (
            <path key={i} d={l.d} pathLength={1} data-contour className={l.index ? s.idx : undefined} />
          ))}
        </svg>
        <svg className={s.trail} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={trail} pathLength={1} data-trail />
        </svg>
        <div className={s.gridLabels} aria-hidden="true">
          {'ABCDEFGHIJKLMNOP'.split('').map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        {destinations.map((d) => (
          <button
            key={d.id}
            data-poi
            className={`${s.poi} ${active === d.id ? s.here : ''} ${d.kind === 'page' ? s.page : ''}`}
            style={{ left: `${d.map[0]}%`, top: `${d.map[1]}%` }}
            onClick={() => choose(d.to)}
            aria-label={`${d.label} — ${d.blurb}${active === d.id ? ' (você está aqui)' : ''}`}
          >
            <span className={s.dot} aria-hidden="true" />
            <span className={s.tag} aria-hidden="true">
              <b>{d.index}</b>
              <span className={s.tagName}>{d.label}</span>
              <span className={s.tagMeta}>
                {d.blurb} · {gridRef(d.map)}
              </span>
            </span>
          </button>
        ))}
        <div className={`${s.legend} mono`} aria-hidden="true">
          <span>
            <i className={s.lgSection} /> seção
          </span>
          <span>
            <i className={s.lgPage} /> página
          </span>
          <span>
            <i className={s.lgHere} /> você está aqui
          </span>
        </div>
      </div>

      <aside className={s.side}>
        <p className="mono muted">Índice · {destinations.length} pontos</p>
        <ol data-list className={s.list}>
          {destinations.map((d) => (
            <li key={d.id}>
              <a
                href={toHref(d.to)}
                aria-current={active === d.id ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  choose(d.to)
                }}
              >
                <span className="mono">{d.index}</span>
                <span>{d.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className={`mono muted ${s.sign}`}>{company.descriptor}</p>
      </aside>
    </div>
  )
}
