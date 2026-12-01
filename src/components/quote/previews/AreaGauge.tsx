import type { Answers } from '../../../content/services/types'
import { AREA_RANGES, areaM2 } from '../../../lib/quote'

const PITCH = 105 * 68 // official football pitch, m²
const nf = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })
const pitches = (m2: number) => {
  const p = m2 / PITCH
  return p >= 1 ? `${nf(p, p < 10 ? 1 : 0)} campo${p >= 2 ? 's' : ''}` : `${nf(p * 100, 0)}% de um campo`
}

/**
 * Visual area indicator with an everyday comparison — pure arithmetic on the
 * visitor's input. Approximate ranges are shown AS ranges, never as a number.
 */
export function AreaGauge({ answers, id = 'area', y }: { answers: Answers; id?: string; y: number }) {
  const unit = answers[`${id}_unit`]
  const range = unit === 'desconhecida' ? AREA_RANGES.find((r) => r.value === answers[`${id}_range`]) : undefined
  const m2 = areaM2(answers, id)
  if (!m2)
    return (
      <text x="0" y={y + 22} className="pv-t">
        {unit === 'desconhecida' && answers[`${id}_range`] === 'sem-ideia' ? 'área: desconhecida — a equipe ajuda a estimar' : 'área: aguardando informação'}
      </text>
    )
  const side = Math.max(6, Math.min(48, 6 + Math.log10(m2) * 6.5))
  const lo = range?.m2?.[0]
  const hi = range?.m2?.[1]
  return (
    <g transform={`translate(0 ${y})`}>
      <rect width={side} height={side} className="pv-area" strokeDasharray={range ? '3 2' : undefined} />
      <text x={60} y={14} className="pv-t pv-strong">
        {range ? `faixa aproximada: ${range.label.toLowerCase()}` : `${nf(m2, 0)} m² · ${nf(m2 / 10000, 2)} ha`}
      </text>
      <text x={60} y={30} className="pv-t">
        {range && lo !== undefined && hi !== undefined ? `≈ ${lo ? pitches(lo) : '0'} a ${pitches(hi)} de futebol (comparação)` : `≈ ${pitches(m2)} de futebol (comparação)`}
      </text>
    </g>
  )
}
