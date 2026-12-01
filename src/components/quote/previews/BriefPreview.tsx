import { useMemo } from 'react'
import type { Answers } from '../../../content/services/types'
import { contourPaths, createTerrain } from '../../../lib/terrain'

export function BriefPreview({ answers }: { answers: Answers }) {
  const lines = useMemo(() => contourPaths(createTerrain({ seed: 31, cols: 60, rows: 40, scale: 1.3 }), 18, 400, 260), [])
  const d = typeof answers.descricao === 'string' ? answers.descricao.trim() : ''
  const words = d ? d.split(/\s+/).length : 0
  return (
    <svg viewBox="0 0 400 300" className="pv" role="img" aria-label="Esquema de terreno genérico">
      {lines.map((c, i) => (
        <path key={i} d={c.d} className={c.index ? 'pv-idx' : 'pv-line'} />
      ))}
      <circle cx="200" cy="130" r="5" className="pv-mark" />
      <circle cx="200" cy="130" r="16" className="pv-line" />
      <text x="0" y="14" className="pv-t">seu ponto de partida</text>
      <text x="0" y="292" className="pv-t pv-strong">{words ? `descrição: ${words} palavra${words > 1 ? 's' : ''}` : 'aguardando a descrição'}</text>
    </svg>
  )
}
