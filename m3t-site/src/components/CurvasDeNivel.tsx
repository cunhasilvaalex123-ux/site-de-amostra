import { useMemo } from 'react'

/**
 * Curvas de nível desenhadas em SVG (fundo decorativo do topo, do rodapé e do orçamento).
 * Cada "morro" é um centro com curvas fechadas e onduladas em volta, como numa planta topográfica.
 */
type Morro = { x: number; y: number; r: number; n: number; seed: number }

const curva = (m: Morro, k: number) => {
  const pts: string[] = []
  const N = 90
  const R = m.r * (0.18 + (k / m.n) * 0.95)
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2
    const w =
      1 +
      0.16 * Math.sin(3 * a + m.seed + k * 0.22) +
      0.09 * Math.sin(5 * a + m.seed * 1.7 - k * 0.15) +
      0.05 * Math.sin(9 * a + m.seed * 0.6 + k * 0.4)
    const x = m.x + Math.cos(a) * R * w * 1.35
    const y = m.y + Math.sin(a) * R * w
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join('') + 'Z'
}

export default function CurvasDeNivel({
  morros = [
    { x: 260, y: 220, r: 360, n: 16, seed: 1.2 },
    { x: 1180, y: 640, r: 420, n: 18, seed: 4.1 }
  ],
  className,
  destaqueCada = 5
}: {
  morros?: Morro[]
  className?: string
  destaqueCada?: number
}) {
  const paths = useMemo(
    () => morros.flatMap((m, mi) => Array.from({ length: m.n }, (_, k) => ({ d: curva(m, k), mestra: (k + 1) % destaqueCada === 0, key: `${mi}-${k}` }))),
    [morros, destaqueCada]
  )
  return (
    <svg className={className} viewBox='0 0 1440 900' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
      {paths.map(p => (
        <path key={p.key} d={p.d} fill='none' className={p.mestra ? 'curva curva--mestra' : 'curva'} />
      ))}
    </svg>
  )
}
