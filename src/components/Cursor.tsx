import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useFinePointer, useReducedMotion } from '../lib/motion'
import s from './Cursor.module.css'

/**
 * Discreet follower ring. The native cursor stays visible; this only adds
 * context (e.g. "Arrastar") over elements with data-cursor. Desktop only.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!fine || reduced || !ring.current) return
    const el = ring.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    let shown = false
    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY })
        el.classList.add(s.on)
        shown = true
      }
      xTo(e.clientX)
      yTo(e.clientY)
      const t = (e.target as Element | null)?.closest?.('[data-cursor], a, button, [role="slider"]')
      const text = t?.getAttribute('data-cursor') ?? ''
      el.classList.toggle(s.hover, !!t)
      el.classList.toggle(s.labelled, !!text)
      if (label.current && label.current.textContent !== text) label.current.textContent = text
    }
    const leave = () => {
      el.classList.remove(s.on)
      shown = false
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [fine, reduced])

  if (!fine || reduced) return null
  return (
    <div ref={ring} className={s.ring} aria-hidden="true">
      <span ref={label} className={s.label} />
    </div>
  )
}
