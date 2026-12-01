import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { films, stillSrc, timecode, type Still } from '../../content/media'
import { useSmoothScroll } from '../../lib/smooth-scroll'
import s from './Lightbox.module.css'

interface Props {
  items: { still: Still; title: string }[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}

const MAX = 4

/**
 * Full-screen viewer with zoom (wheel, pinch, double-click, buttons) and pan
 * (drag). Keyboard: ←/→ navigate, +/− zoom, 0 reset, Esc close.
 */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const scroll = useSmoothScroll()
  const open = index !== null
  const [z, setZ] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const stage = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ d: number; z: number } | null>(null)
  const last = useRef<{ x: number; y: number } | null>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  const reset = useCallback(() => {
    setZ(1)
    setPan({ x: 0, y: 0 })
  }, [])
  const clampPan = useCallback((p: { x: number; y: number }, zoom: number) => {
    const r = stage.current?.getBoundingClientRect()
    if (!r) return p
    const mx = ((zoom - 1) * r.width) / 2
    const my = ((zoom - 1) * r.height) / 2
    return { x: Math.max(-mx, Math.min(mx, p.x)), y: Math.max(-my, Math.min(my, p.y)) }
  }, [])
  const zoomTo = useCallback((nz: number) => {
    const v = Math.max(1, Math.min(MAX, nz))
    setZ(v)
    setPan((p) => (v === 1 ? { x: 0, y: 0 } : clampPan(p, v)))
  }, [clampPan])

  useEffect(() => reset(), [index, reset])

  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement
    scroll.stop()
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onIndex(((index ?? 0) + 1) % items.length)
      else if (e.key === 'ArrowLeft') onIndex(((index ?? 0) - 1 + items.length) % items.length)
      else if (e.key === '+' || e.key === '=') zoomTo(z * 1.4)
      else if (e.key === '-') zoomTo(z / 1.4)
      else if (e.key === '0') reset()
      else if (e.key === 'Tab') {
        const f = Array.from(document.querySelectorAll<HTMLElement>(`.${s.box} button`))
        const i = f.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      scroll.start()
    }
  }, [open, index, items.length, onClose, onIndex, scroll, z, zoomTo, reset])

  useEffect(() => {
    if (!open) returnFocus.current?.focus?.()
  }, [open])

  // non-passive wheel for zoom
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      zoomTo(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [z, zoomTo, open])

  if (!open) return null
  const item = items[index]
  const film = films[item.still.film]

  return createPortal(
    <div className={s.box} role="dialog" aria-modal="true" aria-label={`Visualizador: ${item.title}`}>
      <div
        ref={stage}
        className={s.stage}
        data-cursor={z > 1 ? 'Mover' : 'Ampliar'}
        onDoubleClick={() => (z > 1 ? reset() : zoomTo(2.2))}
        onPointerDown={(e) => {
          ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
          last.current = { x: e.clientX, y: e.clientY }
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()]
            pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), z }
          }
        }}
        onPointerMove={(e) => {
          if (!pointers.current.has(e.pointerId)) return
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
          if (pinch.current && pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()]
            zoomTo((pinch.current.z * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.current.d)
            return
          }
          if (z > 1 && last.current) {
            const dx = e.clientX - last.current.x
            const dy = e.clientY - last.current.y
            setPan((p) => clampPan({ x: p.x + dx, y: p.y + dy }, z))
          }
          last.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerUp={(e) => {
          pointers.current.delete(e.pointerId)
          if (pointers.current.size < 2) pinch.current = null
          last.current = null
        }}
        onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
      >
        <picture>
          <source type="image/webp" srcSet={stillSrc(item.still, 1280, 'webp')} />
          <img
            src={stillSrc(item.still, 1280, 'jpg')}
            alt={item.still.alt}
            width={1280}
            height={720}
            draggable={false}
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${z})` }}
          />
        </picture>
      </div>

      <div className={s.bar}>
        <div className={s.info}>
          <p className="mono">
            <span className={s.count}>
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            Quadro do filme {item.still.film} · {timecode(item.still.time)}
          </p>
          <h2 className="display">{item.title}</h2>
          <p className={`mono ${s.src}`}>Fonte: {film.title} — resolução nativa 1280 × 720</p>
        </div>
        <div className={s.controls}>
          <button onClick={() => zoomTo(z / 1.4)} aria-label="Reduzir zoom" disabled={z <= 1}>−</button>
          <span className="mono" aria-live="polite">{Math.round(z * 100)}%</span>
          <button onClick={() => zoomTo(z * 1.4)} aria-label="Aumentar zoom" disabled={z >= MAX}>+</button>
          <i />
          <button onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Imagem anterior">←</button>
          <button onClick={() => onIndex((index + 1) % items.length)} aria-label="Próxima imagem">→</button>
          <i />
          <button ref={closeBtn} onClick={onClose} aria-label="Fechar visualizador" className={s.close}>
            Fechar
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
