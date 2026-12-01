import { useMemo } from 'react'
import { contourPaths, createTerrain } from '../../../lib/terrain'

import { has, type Answers } from '../../../content/services/types'
import { AreaGauge } from './AreaGauge'

const V: [number, number][] = [[60, 62], [228, 34], [338, 88], [318, 196], [170, 222], [66, 176]]
const poly = V.map((p) => p.join(',')).join(' ')

/** Agrimensura preview: an illustrative parcel whose boundary state and overlays follow the answers. */
export function BoundaryPreview({ answers }: { answers: Answers }) {
  const div = answers.divisas as string | undefined
  const bg = useMemo(() => contourPaths(createTerrain({ seed: 5, cols: 50, rows: 30, scale: 1.4 }), 12, 400, 250), [])
  const wantsSplit = has(answers, 'servicos', 'desmembramento')
  const parts = wantsSplit ? Math.min(8, Math.max(2, Number(answers.partes) || 2)) : 0
  const dash = div === 'sem-marcacao' || !div ? '6 6' : div === 'parciais' ? '40 8 4 8' : undefined
  const geo = has(answers, 'servicos', 'georref')

  return (
    <svg viewBox="0 0 400 320" className="pv" role="img" aria-label="Parcela esquemática com o estado das divisas e serviços selecionados">
      <defs>
        <clipPath id="pv-parcel">
          <polygon points={poly} />
        </clipPath>
        <pattern id="pv-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="pv-hatch" />
        </pattern>
      </defs>
      {bg.map((c, i) => (
        <path key={i} d={c.d} className="pv-line" />
      ))}
      {has(answers, 'servicos', 'area') && <polygon points={poly} fill="url(#pv-hatch)" />}
      <polygon key={`${div}-${has(answers, 'servicos', 'perimetro')}`} points={poly} pathLength={1} className={`pv-parcel ${has(answers, 'servicos', 'perimetro') && !dash ? 'pv-draw' : ''}`} strokeDasharray={dash} />
      {div === 'divergencia' && (
        <>
          <line x1={V[1][0]} y1={V[1][1]} x2={V[2][0]} y2={V[2][1]} className="pv-alert" />
          <line x1={V[1][0] + 8} y1={V[1][1] - 16} x2={V[2][0] + 8} y2={V[2][1] - 16} className="pv-alert pv-ghost" />
          <text x={250} y={40} className="pv-t pv-warn">
            divisa em dúvida
          </text>
        </>
      )}
      {parts > 1 && (
        <g clipPath="url(#pv-parcel)">
          {Array.from({ length: parts - 1 }, (_, i) => {
            const x = 60 + ((338 - 60) * (i + 1)) / parts
            return <line key={i} x1={x} y1="0" x2={x - 18} y2="260" className="pv-split" />
          })}
        </g>
      )}
      {V.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {has(answers, 'servicos', 'demarcacao') || div === 'marcadas' ? <rect x="-4" y="-4" width="8" height="8" className="pv-mark" /> : <circle r="3.5" className="pv-vertex" />}
          {(geo || has(answers, 'servicos', 'identificacao')) && (
            <text x={i === 2 || i === 3 ? -8 : 8} y={i < 3 ? -8 : 16} textAnchor={i === 2 || i === 3 ? 'end' : 'start'} className="pv-t">
              V{i + 1}
              {geo ? ' · E —  N —' : ''}
            </text>
          )}
        </g>
      ))}
      {parts > 1 && (
        <text x="200" y="135" textAnchor="middle" className="pv-t pv-strong">
          {parts} partes
        </text>
      )}
      <text x="0" y="14" className="pv-t">
        parcela esquemática
      </text>
      <AreaGauge answers={answers} y={262} />
    </svg>
  )
}
