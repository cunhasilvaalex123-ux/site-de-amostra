import { memo, useLayoutEffect, useMemo, useRef } from 'react'
import { contourPaths, createTerrain } from '../../lib/terrain'
import { gsap, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'
import s from './ContourField.module.css'

interface Props {
  seed: number
  levels?: number
  /** viewBox width; height is derived from aspect */
  aspect?: number
  className?: string
  /** draw-in when mounted (or when `play` flips true) */
  draw?: boolean
  play?: boolean
  delay?: number
  tone?: 'bone' | 'ember' | 'ink'
  scale?: number
  ridge?: number
}

/**
 * Vector contour backdrop generated from a seeded terrain surface.
 * Static SVG (no per-frame JS); optional one-shot stroke draw-in.
 */
function ContourFieldImpl({ seed, levels = 22, aspect = 16 / 9, className = '', draw = false, play = true, delay = 0, tone = 'bone', scale, ridge }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const W = 1600
  const H = Math.round(W / aspect)
  const lines = useMemo(() => {
    const cols = 120
    const rows = Math.max(24, Math.round(cols / aspect))
    return contourPaths(createTerrain({ seed, cols, rows, scale, ridge }), levels, W, H)
  }, [seed, levels, aspect, H, scale, ridge])

  useLayoutEffect(() => {
    if (!draw || !ref.current) return
    const paths = ref.current.querySelectorAll('path')
    if (prefersReducedMotion()) return
    gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 })
    if (!play) return
    const tw = gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 2.4,
      ease: ease.line,
      delay,
      stagger: { each: 0.035, from: 'end' },
    })
    return () => {
      tw.kill()
    }
  }, [draw, play, delay, lines])

  return (
    <svg ref={ref} className={`${s.field} ${s[tone]} ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {lines.map((l, k) => (
        <path key={k} d={l.d} pathLength={1} className={l.index ? s.index : undefined} />
      ))}
    </svg>
  )
}

export const ContourField = memo(ContourFieldImpl)
