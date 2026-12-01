import { useMemo } from 'react'
import type { Answers } from '../../../content/services/types'
import { contourPaths, createTerrain, mulberry32 } from '../../../lib/terrain'

import { AreaGauge } from './AreaGauge'

// Lawnmower flight pattern used in aerial mapping
const FLIGHT = Array.from({ length: 7 }, (_, i) => {
  const y = 30 + i * 30
  const [a, b] = i % 2 ? [360, 40] : [40, 360]
  return `${i ? 'L' : 'M'}${a} ${y}L${b} ${y}`
}).join('')

/** Geospatial preview: overlay changes with the chosen service (flight lines, point cloud, stakes…). */
export function GeoPreview({ answers }: { answers: Answers }) {
  const sv = (answers.servico as string) || 'drone'
  const t = useMemo(() => createTerrain({ seed: 11, cols: 60, rows: 36, scale: 1.6, ridge: 0.3 }), [])
  const lines = useMemo(() => contourPaths(t, 16, 400, 240), [t])
  const cloud = useMemo(() => {
    const r = mulberry32(3)
    return Array.from({ length: 420 }, () => {
      const u = r()
      const v = r()
      return [u * 400, v * 240, t.sample(u, v)] as const
    })
  }, [t])

  return (
    <svg viewBox="0 0 400 310" className="pv" role="img" aria-label={`Esquema do serviço: ${sv}`}>
      {lines.map((c, i) => (
        <path key={i} d={c.d} className={sv === 'mdt' ? (c.index ? 'pv-idx' : 'pv-strongline') : 'pv-line'} />
      ))}
      {(sv === 'drone' || sv === 'fotogrametria') && (
        <g>
          <path d={FLIGHT} pathLength={1} className="pv-flight" />
          {sv === 'fotogrametria' && Array.from({ length: 21 }, (_, i) => <rect key={i} x={40 + (i % 7) * 50 - 18} y={30 + Math.floor(i / 7) * 60 - 14} width="56" height="38" className="pv-foot" />)}
          <text x="40" y="236" className="pv-t">linhas de voo · sobreposição esquemática</text>
        </g>
      )}
      {sv === 'processamento' && cloud.map(([x, y, h], i) => <circle key={i} cx={x} cy={y} r={0.8 + h * 1.6} className="pv-pt" style={{ opacity: 0.25 + h * 0.75 }} />)}
      {sv === 'obra' && (
        <g>
          <rect x="130" y="70" width="150" height="100" className="pv-dash" />
          {[[130, 70], [280, 70], [280, 170], [130, 170], [205, 70], [205, 170]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-6 0h12M0 -6v12" className="pv-stake" />
            </g>
          ))}
          <text x="130" y="62" className="pv-t">pontos de locação</text>
        </g>
      )}
      {sv === 'analise' && cloud.filter((_, i) => i % 3 === 0).map(([x, y, h], i) => <rect key={i} x={x} y={y} width="6" height="6" className="pv-slope" style={{ opacity: h * 0.7 }} />)}
      <text x="0" y="14" className="pv-t">área esquemática</text>
      <AreaGauge answers={answers} y={252} />
    </svg>
  )
}
