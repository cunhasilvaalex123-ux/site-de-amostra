import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Still } from '../../content/media'
import { Picture } from '../ui/Picture'
import { gsap, ScrollTrigger, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'
import s from './BeforeAfter.module.css'

interface Props {
  before: Still
  after: Still
  beforeLabel: string
  afterLabel: string
}

/**
 * Draggable comparison. The two stills must share a viewpoint — callers are
 * responsible for passing an aligned pair (documented in the caption).
 */
export function BeforeAfter({ before, after, beforeLabel, afterLabel }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const fromEvent = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }

  // Intro sweep when the comparison first enters view — teaches the gesture
  useEffect(() => {
    if (!box.current || prefersReducedMotion()) return
    const o = { v: 92 }
    const st = ScrollTrigger.create({
      trigger: box.current,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        setPos(92)
        gsap.to(o, { v: 50, duration: 1.8, ease: ease.inOut, delay: 0.2, onUpdate: () => !dragging.current && setPos(o.v) })
      },
    })
    return () => st.kill()
  }, [])

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2
    const map: Record<string, number> = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step }
    if (e.key in map) {
      e.preventDefault()
      setPos((p) => Math.min(100, Math.max(0, p + map[e.key])))
    } else if (e.key === 'Home') setPos(0)
    else if (e.key === 'End') setPos(100)
  }

  return (
    <div
      ref={box}
      className={s.ba}
      data-cursor="Arrastar"
      onPointerDown={(e) => {
        dragging.current = true
        ;(e.target as Element).setPointerCapture?.(e.pointerId)
        fromEvent(e)
      }}
      onPointerMove={(e) => dragging.current && fromEvent(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div className={s.layer}>
        <Picture still={after} sizes="100vw" />
      </div>
      <div className={s.layer} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Picture still={before} sizes="100vw" />
      </div>
      <span className={`mono ${s.tag} ${s.tagL}`} style={{ opacity: pos > 12 ? 1 : 0 }}>
        Antes · {beforeLabel}
      </span>
      <span className={`mono ${s.tag} ${s.tagR}`} style={{ opacity: pos < 88 ? 1 : 0 }}>
        Depois · {afterLabel}
      </span>
      <div className={s.divider} style={{ left: `${pos}%` }}>
        <div
          className={s.handle}
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes e depois"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% da imagem "antes" visível`}
          onKeyDown={onKey}
        >
          <svg viewBox="0 0 40 16" aria-hidden="true">
            <path d="M14 3L8 8l6 5M26 3l6 5-6 5" />
          </svg>
        </div>
      </div>
    </div>
  )
}
