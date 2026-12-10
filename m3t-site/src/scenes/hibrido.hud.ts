import { fmtN, seg, type Hud } from './hud'

export const STOPS = [0, 0.12, 0.62, 0.8]
/** Janela de trabalho de cada técnica (compartilhada com a cena): drone, estação total, laser, batimetria */
export const JANELAS: [number, number][] = [
  [0.12, 0.36],
  [0.24, 0.46],
  [0.36, 0.56],
  [0.44, 0.62]
]
export const TOTAIS = [2_840_000, 186_000, 6_420_000, 52_000]

export const hud = (p: number): Hud => {
  const ativas = JANELAS.filter(([a, b]) => p >= a && p <= b).length
  const feitas = JANELAS.filter(([a]) => p >= a).length
  const pts = JANELAS.reduce((s, [a, b], i) => s + seg(p, a, b) * TOTAIS[i], 0)
  return {
    readouts: [
      ['Técnicas', p < 0.62 ? `${ativas} em campo · ${feitas}/4` : '4/4'],
      ['Pontos', fmtN(Math.floor(pts))],
      ['Referência', 'SIRGAS 2000 · UTM 24S'],
      ['Ajuste', p < 0.62 ? '—' : `${fmtN(8.6 - 6.2 * seg(p, 0.62, 0.78), 1)} cm`]
    ],
    stamp: p > 0.93 ? 'Um só modelo, um só sistema de coordenadas' : ''
  }
}
