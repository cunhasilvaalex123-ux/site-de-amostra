import { fmtN, seg, type Hud } from './hud'

export const STOPS = [0, 0.1, 0.62, 0.8]
/** Janela de varredura de cada estação (compartilhada com a cena) */
export const ESTACOES: [number, number][] = [
  [0.1, 0.26],
  [0.28, 0.43],
  [0.45, 0.6]
]

export const hud = (p: number): Hud => {
  let est = 0
  let sweep = 0
  ESTACOES.forEach(([a, b], i) => {
    if (p >= a) est = i + 1
    if (p >= a && p <= b) sweep = seg(p, a, b) * 360
  })
  const pts = ESTACOES.reduce((s, [a, b]) => s + seg(p, a, b) * 14.2e6, 0)
  return {
    readouts: [
      ['Estação', `${est}/3`],
      ['Pontos', fmtN(Math.floor(pts))],
      ['Varredura', p < 0.1 || p > 0.6 ? '—' : `${fmtN(sweep)}°`],
      ['Registro', p < 0.62 ? '—' : `${fmtN(12.4 - 10.3 * seg(p, 0.62, 0.78), 1)} mm`]
    ],
    stamp: p > 0.93 ? 'Nuvem registrada e modelo 3D as built' : ''
  }
}
