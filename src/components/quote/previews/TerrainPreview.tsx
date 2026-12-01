import { useEffect, useMemo, useRef } from 'react'
import { gsap } from '../../../lib/gsap'
import { prefersReducedMotion } from '../../../lib/motion'
import { contourPaths, createTerrain } from '../../../lib/terrain'

import type { Answers } from '../../../content/services/types'
import { AreaGauge } from './AreaGauge'

const W = 400
const H = 230
const BASE = 168

const heightAt = (x: number, p: { slope: number; rough: number }) => {
  const t = x / W
  return BASE - p.slope * 92 * t + Math.sin(t * 9) * 4 * (0.3 + p.rough) + Math.sin(t * 23 + 1.3) * 7 * p.rough + Math.sin(t * 3.1) * 6 * p.slope
}

function profile(p: { slope: number; rough: number }) {
  let d = ''
  for (let x = 0; x <= W; x += 5) d += `${x === 0 ? 'M' : 'L'}${x} ${heightAt(x, p).toFixed(1)}`
  return d
}

/** Topography preview: profile + plan contours react to terrain answers; area gauge to the area input. */
export function TerrainPreview({ answers }: { answers: Answers }) {
  const r = (answers.relevo as string[] | undefined) ?? []
  const slope = r.includes('ingreme') ? 0.85 : r.includes('suave') ? 0.32 : r.includes('plano') ? 0.04 : 0.22
  const rough = r.includes('irregular') ? 1 : r.includes('ingreme') ? 0.4 : 0.15
  const veg = r.includes('vegetacao-densa') ? 2 : r.includes('vegetacao') ? 1 : 0
  const line = useRef<SVGPathElement>(null)
  const fill = useRef<SVGPathElement>(null)
  const state = useRef({ slope, rough })

  useEffect(() => {
    const apply = () => {
      const d = profile(state.current)
      line.current?.setAttribute('d', d)
      fill.current?.setAttribute('d', `${d}L${W} ${H}L0 ${H}Z`)
    }
    if (prefersReducedMotion()) {
      state.current = { slope, rough }
      apply()
      return
    }
    apply()
    const tw = gsap.to(state.current, { slope, rough, duration: 1.2, ease: 'expo.out', onUpdate: apply })
    return () => {
      tw.kill()
    }
  }, [slope, rough])

  // Closer contour spacing = steeper ground: line count follows the answers.
  const levels = Math.round(5 + slope * 18 + rough * 4)
  const plan = useMemo(() => contourPaths(createTerrain({ seed: 23, cols: 40, rows: 30, scale: 1.2 + rough, ridge: rough * 0.4 }), levels, 120, 90), [levels, rough])
  const trees = useMemo(() => Array.from({ length: veg === 2 ? 22 : veg ? 9 : 0 }, (_, i) => 12 + ((i * 97) % 376)), [veg])

  return (
    <svg viewBox={`0 0 ${W} ${H + 70}`} className="pv" role="img" aria-label="Perfil e planta esquemáticos do terreno conforme as características escolhidas">
      <g transform="translate(0 26)">
        <rect width="120" height="90" className="pv-frame" />
        {plan.map((c, i) => (
          <path key={`${levels}-${i}`} d={c.d} className={c.index ? 'pv-idx' : 'pv-line'} />
        ))}
        <text x="0" y="104" className="pv-t">planta · {levels} curvas</text>
      </g>
      <path ref={fill} className="pv-ground" />
      <path ref={line} className="pv-profile" />
      {trees.map((x, i) => (
        <circle key={i} cx={x} cy={heightAt(x, { slope, rough }) - 7} r={veg === 2 ? 6 : 5} className="pv-tree" />
      ))}
      {r.includes('obra') && <rect x="150" y={heightAt(185, { slope, rough }) - 30} width="70" height="26" className="pv-dash" />}
      {r.includes('urbano') && [40, 64, 300, 330].map((x) => <rect key={x} x={x} y={heightAt(x + 9, { slope, rough }) - 22} width="18" height="22" className="pv-block" />)}
      <text x={W} y="16" textAnchor="end" className="pv-t">perfil do terreno</text>
      <line x1="0" x2={W} y1={H + 1} y2={H + 1} className="pv-frame" />
      <AreaGauge answers={answers} y={H + 14} />
    </svg>
  )
}
