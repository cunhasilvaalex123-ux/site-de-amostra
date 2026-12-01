import { useId, useState } from 'react'
import type { Still } from '../../content/media'
import { Picture } from '../ui/Picture'
import { Reveal } from '../ui/Reveal'
import s from './Hotspots.module.css'

export interface Hotspot {
  id: string
  x: number // % of image width
  y: number // % of image height
  title: string
  text: string
}

/**
 * Image with technical points of interest. Hover previews (desktop),
 * click/tap/Enter pins. The explanation panel is a real region, not a tooltip,
 * so it works on touch and with screen readers.
 */
export function Hotspots({ still, points, caption }: { still: Still; points: Hotspot[]; caption: string }) {
  const [pinned, setPinned] = useState<string>(points[0].id)
  const [hover, setHover] = useState<string | null>(null)
  const shown = points.find((p) => p.id === (hover ?? pinned))!
  const panelId = useId()

  return (
    <figure className={s.wrap}>
      <div className={s.image}>
        <Reveal className={s.reveal}>
          <Picture still={still} sizes="(max-width: 900px) 100vw, 64vw" />
        </Reveal>
        <svg className={s.leader} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1={shown.x} y1={shown.y} x2={shown.x < 50 ? shown.x + 8 : shown.x - 8} y2={shown.y < 50 ? shown.y + 10 : shown.y - 10} />
        </svg>
        {points.map((p, i) => (
          <button
            key={p.id}
            className={`${s.pt} ${p.id === shown.id ? s.on : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onMouseEnter={() => setHover(p.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(p.id)}
            onBlur={() => setHover(null)}
            onClick={() => setPinned(p.id)}
            aria-pressed={pinned === p.id}
            aria-controls={panelId}
            aria-label={`Ponto ${i + 1}: ${p.title}`}
          >
            <span className={s.ring} aria-hidden="true" />
            <span className={`mono ${s.num}`} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          </button>
        ))}
      </div>
      <div id={panelId} className={s.panel} aria-live="polite">
        <p className="mono">
          <span className={s.panelIdx}>{String(points.indexOf(shown) + 1).padStart(2, '0')}</span> / {String(points.length).padStart(2, '0')}
        </p>
        <h3 key={shown.id} className={`display ${s.panelTitle}`}>
          {shown.title}
        </h3>
        <p key={`${shown.id}-t`} className={s.panelText}>
          {shown.text}
        </p>
        <ol className={s.index}>
          {points.map((p, i) => (
            <li key={p.id}>
              <button className={p.id === shown.id ? s.idxOn : undefined} onClick={() => setPinned(p.id)}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span> {p.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className={`mono ${s.caption}`}>{caption}</figcaption>
    </figure>
  )
}
