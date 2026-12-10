import type { SceneKind } from '../scenes/core'

/**
 * Animações pequenas em SVG (leves, sem 3D) que acompanham o serviço escolhido no orçamento.
 * Mesmo roteiro das cenas grandes: equipamento medindo → resultado.
 */
export default function MiniCena({ kind }: { kind: SceneKind | null }) {
  return (
    <svg className='mini' data-kind={kind ?? 'nenhum'} viewBox='0 0 320 150' aria-hidden='true'>
      <defs>
        <linearGradient id='mini-agua' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='#4fd1e8' stopOpacity='.35' />
          <stop offset='1' stopColor='#033968' stopOpacity='.9' />
        </linearGradient>
      </defs>
      {/* relevo de fundo (comum) */}
      <path className='mini__relevo' d='M0 118 C40 96 70 104 110 92 S180 64 220 80 S290 96 320 86 V150 H0Z' />
      {[0, 1, 2, 3].map(i => (
        <path key={i} className='mini__curva' style={{ animationDelay: `${i * 0.35}s` }} d={`M0 ${126 + i * 6} C40 ${104 + i * 6} 70 ${112 + i * 6} 110 ${100 + i * 6} S180 ${72 + i * 6} 220 ${88 + i * 6} S290 ${104 + i * 6} 320 ${94 + i * 6}`} />
      ))}

      {kind === 'topografia' && (
        <g>
          <g className='mini__tripe' transform='translate(70 60)'>
            <path d='M0 0 L-14 44 M0 0 L14 44 M0 0 L0 46' />
            <rect x='-9' y='-16' width='18' height='14' rx='2' className='mini__corpo' />
          </g>
          <line className='mini__laser' x1='80' y1='50' x2='230' y2='62' />
          <g transform='translate(232 40)'>
            <line x1='0' y1='0' x2='0' y2='48' className='mini__haste' />
            <circle r='6' cy='2' className='mini__prisma' />
          </g>
          {[110, 140, 170, 200].map((x, i) => (
            <circle key={x} cx={x} cy={96 - i * 4} r='3' className='mini__ponto' style={{ animationDelay: `${0.4 + i * 0.4}s` }} />
          ))}
        </g>
      )}

      {kind === 'georreferenciamento' && (
        <g>
          {[60, 160, 260].map((x, i) => (
            <g key={x} className='mini__sat' style={{ animationDelay: `${i * 0.3}s` }} transform={`translate(${x} ${18 + (i % 2) * 8})`}>
              <rect x='-5' y='-4' width='10' height='8' />
              <rect x='-18' y='-2' width='10' height='4' className='mini__painel' />
              <rect x='8' y='-2' width='10' height='4' className='mini__painel' />
              <line x1='0' y1='4' x2={160 - x} y2='70' className='mini__sinal' />
            </g>
          ))}
          <polygon className='mini__perimetro' points='70,112 150,88 250,96 240,124 110,128' />
          {[[70, 112], [150, 88], [250, 96], [240, 124], [110, 128]].map(([x, y], i) => (
            <rect key={i} x={x - 3} y={y - 3} width='6' height='6' className='mini__marco' style={{ animationDelay: `${0.3 * i}s` }} />
          ))}
        </g>
      )}

      {kind === 'aereo' && (
        <g>
          <g className='mini__drone'>
            <rect x='-10' y='-3' width='20' height='6' rx='2' className='mini__corpo' />
            <line x1='-18' y1='-5' x2='-6' y2='-5' className='mini__helice' />
            <line x1='6' y1='-5' x2='18' y2='-5' className='mini__helice' />
            <path d='M-14 4 L-40 70 L40 70 L14 4Z' className='mini__cone' />
          </g>
        </g>
      )}

      {kind === 'batimetria' && (
        <g>
          <rect x='0' y='62' width='320' height='88' fill='url(#mini-agua)' />
          <path className='mini__fundo' d='M0 140 C60 132 90 118 140 126 S230 146 320 128' />
          <g className='mini__barco'>
            <path d='M-22 0 H18 L26 -8 H-26Z' className='mini__casco' transform='translate(0 64)' />
            <line x1='0' y1='56' x2='0' y2='36' className='mini__haste' />
            <circle cy='34' r='4' className='mini__prisma' />
            {[0, 1, 2].map(i => (
              <path key={i} d='M-10 70 Q0 76 10 70' className='mini__pulso' style={{ animationDelay: `${i * 0.45}s` }} />
            ))}
          </g>
        </g>
      )}

      {kind === 'hibrido' && (
        <g>
          <g className='mini__drone mini__drone--alto'>
            <rect x='-8' y='-3' width='16' height='5' rx='2' className='mini__corpo' />
          </g>
          <rect x='190' y='70' width='50' height='36' className='mini__galpao' />
          <path d='M120 92 L150 60 L180 92' className='mini__laser mini__laser--leque' />
          <circle cx='150' cy='60' r='4' className='mini__prisma' />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={20 + i * 21} cy={104 - Math.sin(i * 0.7) * 10} r='2.4' className={`mini__ponto mini__ponto--${i % 4}`} style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </g>
      )}

      {kind === 'laser' && (
        <g>
          <path d='M170 40 Q240 30 300 40 V112 H170Z' className='mini__barragem' />
          <g transform='translate(90 78)'>
            <path d='M0 0 L-12 34 M0 0 L12 34 M0 0 L0 36' className='mini__haste' />
            <rect x='-6' y='-16' width='12' height='16' rx='2' className='mini__corpo' />
            <path d='M0 -8 L210 -48 L210 34Z' className='mini__leque' />
          </g>
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} cx={178 + (i % 6) * 22} cy={50 + Math.floor(i / 6) * 22} r='2' className='mini__ponto' style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </g>
      )}
    </svg>
  )
}
