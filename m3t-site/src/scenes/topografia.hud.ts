import { fmtN, type Hud } from './hud'
import { PONTOS, dms, medicaoAt, visada } from './topografia.pontos'

export const STOPS = [0, 0.18, 0.55, 0.8]

export const hud = (p: number): Hud => {
  const m = medicaoAt(p)
  const pt = PONTOS[Math.min(m.i, PONTOS.length - 1)]
  const v = visada(pt)
  const measuring = p >= 0.18 && p < 0.55
  return {
    readouts: [
      ['Pontos medidos', fmtN(m.medidos)],
      ['Distância', measuring ? `${fmtN(v.dist, 3)} m` : '—'],
      ['Ângulo Hz', measuring ? dms(v.az) : '—'],
      ['Cota', measuring ? `${fmtN(pt.h, 2)} m` : '—']
    ],
    stamp: p > 0.93 ? 'Planta planialtimétrica com curvas de nível' : ''
  }
}
