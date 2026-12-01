import type { Answers } from '../../../content/services/types'
import { parseNum } from '../../../lib/quote'

const C = Math.cos(Math.PI / 6)
const S = 0.5
const iso = (x: number, y: number, z: number) => [200 + (x - y) * C, 150 + (x + y) * S - z] as const
const pts = (...p: (readonly [number, number])[]) => p.map((q) => q.join(',')).join(' ')

function Block({ x, y, w, d, h, z = 0, cls = '' }: { x: number; y: number; w: number; d: number; h: number; z?: number; cls?: string }) {
  const a = iso(x, y, z + h), b = iso(x + w, y, z + h), c = iso(x + w, y + d, z + h), e = iso(x, y + d, z + h)
  const b0 = iso(x + w, y, z), c0 = iso(x + w, y + d, z), e0 = iso(x, y + d, z)
  return (
    <g className={`pv-iso ${cls}`}>
      <polygon points={pts(e, c, c0, e0)} className="pv-face-l" />
      <polygon points={pts(b, c, c0, b0)} className="pv-face-r" />
      <polygon points={pts(a, b, c, e)} className="pv-face-t" />
    </g>
  )
}

const LABEL: Record<string, string> = { residencial: 'Residencial', comercial: 'Comercial', industrial: 'Industrial', reforma: 'Reforma', ampliacao: 'Ampliação', planejamento: 'Planejamento', outro: 'Outro' }

const FOOT: Record<string, { w: number; d: number; fh: number }> = {
  residencial: { w: 70, d: 50, fh: 16 },
  comercial: { w: 100, d: 60, fh: 20 },
  industrial: { w: 150, d: 80, fh: 34 },
  reforma: { w: 70, d: 50, fh: 16 },
  ampliacao: { w: 70, d: 50, fh: 16 },
  planejamento: { w: 60, d: 60, fh: 16 },
  outro: { w: 70, d: 55, fh: 18 },
}

/** Architecture preview: isometric massing driven by project type, floors and units. */
export function ArchitecturePreview({ answers }: { answers: Answers }) {
  const tipo = (answers.tipo as string) || 'residencial'
  if (tipo === 'interiores') return <InteriorPlan />
  const f = FOOT[tipo] ?? FOOT.outro
  const floors = Math.max(1, Math.min(tipo === 'industrial' ? 2 : 8, Math.round(parseNum(answers.pavimentos)) || 1))
  const realFloors = Math.round(parseNum(answers.pavimentos)) || 1
  const units = Math.max(1, Math.min(4, Math.round(parseNum(answers.unidades)) || 1))
  const blocks = Array.from({ length: units }, (_, i) => ({ x: -110 + i * (f.w * (units > 2 ? 0.62 : 0.9) + 14), y: -40 + (i % 2) * 20 }))
  const scale = units > 2 || tipo === 'industrial' ? 1 : 1.35

  return (
    <svg viewBox="0 0 400 300" className="pv" role="img" aria-label={`Volumetria esquemática: ${tipo}, ${realFloors} pavimento(s), ${units} unidade(s)`}>
      <g transform={`translate(${200 - 200 * scale} ${150 - 150 * scale + 30}) scale(${scale})`}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`g${i}`} x1={iso(-160 + i * 40, -120, 0)[0]} y1={iso(-160 + i * 40, -120, 0)[1]} x2={iso(-160 + i * 40, 200, 0)[0]} y2={iso(-160 + i * 40, 200, 0)[1]} className="pv-line" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1={iso(-160, -120 + i * 40, 0)[0]} y1={iso(-160, -120 + i * 40, 0)[1]} x2={iso(160, -120 + i * 40, 0)[0]} y2={iso(160, -120 + i * 40, 0)[1]} className="pv-line" />
        ))}
        {blocks.map((b, i) =>
          Array.from({ length: floors }, (_, k) => (
            <Block key={`${i}-${k}-${tipo}`} x={b.x} y={b.y} w={units > 2 ? f.w * 0.62 : f.w} d={f.d} h={f.fh - 2} z={k * f.fh} cls={tipo === 'reforma' ? 'pv-existing' : ''} />
          )),
        )}
        {tipo === 'ampliacao' && <Block x={blocks[blocks.length - 1].x + f.w + 6} y={blocks[0].y + 10} w={f.w * 0.55} d={f.d * 0.8} h={f.fh - 2} cls="pv-new" />}
      </g>
      <text x="0" y="14" className="pv-t">volumetria esquemática</text>
      <text x="0" y="292" className="pv-t pv-strong">
        {LABEL[tipo] ?? tipo} · {realFloors} pav.{realFloors > floors ? ` (exibindo ${floors})` : ''} · {Math.round(parseNum(answers.unidades)) || 1} un.
      </text>
      {tipo === 'reforma' && <text x="400" y="292" textAnchor="end" className="pv-t">existente em revisão</text>}
      {tipo === 'ampliacao' && <text x="400" y="292" textAnchor="end" className="pv-t pv-warn">— ampliação</text>}
    </svg>
  )
}

function InteriorPlan() {
  return (
    <svg viewBox="0 0 400 300" className="pv" role="img" aria-label="Planta esquemática de interiores">
      <rect x="40" y="40" width="320" height="210" className="pv-wall" />
      <path d="M200 40v90M200 170v80M40 150h110M250 150h110" className="pv-wall" />
      <path d="M150 150a40 40 0 0 1 40 -40" className="pv-line" />
      <rect x="62" y="62" width="70" height="40" className="pv-dash" />
      <rect x="230" y="190" width="100" height="36" className="pv-dash" />
      <circle cx="290" cy="90" r="22" className="pv-dash" />
      <text x="0" y="14" className="pv-t">planta de interiores · esquema</text>
    </svg>
  )
}
