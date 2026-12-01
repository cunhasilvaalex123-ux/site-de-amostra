import type { Chapter } from '../../content/scenes'

const W = 1600
const H = 900

/** Restrained technical linework laid over the footage, in the footage's own 16:9 space. */
export function Overlay({ kind }: { kind: Chapter['overlay'] }) {
  switch (kind) {
    case 'reticle':
      return (
        <g>
          <path d={`M${W / 2 - 40} ${H / 2}h80M${W / 2} ${H / 2 - 40}v80`} />
          <circle cx={W / 2} cy={H / 2} r="64" />
          <ScaleBar />
        </g>
      )
    case 'lens':
      return (
        <g>
          {[150, 210, 300].map((r) => (
            <circle key={r} cx={W / 2} cy={H / 2} r={r} strokeDasharray={r === 210 ? '2 10' : undefined} />
          ))}
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i / 36) * Math.PI * 2
            const r1 = 300
            const r2 = i % 9 === 0 ? 330 : 314
            return <line key={i} x1={W / 2 + Math.cos(a) * r1} y1={H / 2 + Math.sin(a) * r1} x2={W / 2 + Math.cos(a) * r2} y2={H / 2 + Math.sin(a) * r2} />
          })}
        </g>
      )
    case 'grid':
      return (
        <g>
          {Array.from({ length: 15 }, (_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 100} y1={0} x2={(i + 1) * 100} y2={H} className="soft" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} x1={0} y1={(i + 1) * 100} x2={W} y2={(i + 1) * 100} className="soft" />
          ))}
          {'ABCDEFGHIJKLMNOP'.split('').map((c, i) => (
            <text key={c} x={i * 100 + 50} y={22}>
              {c}
            </text>
          ))}
        </g>
      )
    case 'frame':
      return (
        <g>
          {[
            [120, 120, 1, 1],
            [W - 120, 120, -1, 1],
            [120, H - 120, 1, -1],
            [W - 120, H - 120, -1, -1],
          ].map(([x, y, sx, sy], i) => (
            <path key={i} d={`M${x} ${y + sy * 46}V${y}H${x + sx * 46}`} />
          ))}
          <path d={`M120 ${H - 80}H${W - 120}`} className="soft" />
          <path d={`M120 ${H - 88}v16M${W - 120} ${H - 88}v16`} />
          <text x={W / 2} y={H - 92} textAnchor="middle">
            implantação · eixo longitudinal (ilustrativo)
          </text>
        </g>
      )
    case 'north':
      return (
        <g transform={`translate(${W - 150} 150)`}>
          <circle r="44" />
          <path d="M0 -56L10 0L0 -8L-10 0Z" className="fill" />
          <path d="M0 56V8" />
          <text y={-66} textAnchor="middle">
            N
          </text>
        </g>
      )
  }
}

function ScaleBar() {
  return (
    <g transform={`translate(120 ${H - 90})`}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 50} y={0} width={50} height={5} className={i % 2 ? 'fill' : undefined} />
      ))}
      <text x={0} y={-10}>
        escala gráfica · ilustrativa
      </text>
    </g>
  )
}
