import { fmtN, seg, type Hud } from './hud'
import { LINES, VOLUME, boatAt, depth } from './batimetria.fundo'

export const STOPS = [0, 0.2, 0.5, 0.78]

export const hud = (p: number): Hud => {
  const nav = seg(p, 0.2, 0.5)
  const b = boatAt(nav)
  const sounding = p >= 0.2 && p <= 0.5
  return {
    readouts: [
      ['Profundidade', sounding ? `${fmtN(depth(b.x, b.z), 2)} m` : '—'],
      ['Sondagens', fmtN(Math.floor(nav * 48260))],
      ['Linha', p < 0.2 ? `0/${LINES}` : `${b.line}/${LINES}`],
      ['Volume', p > 0.86 ? `${fmtN(VOLUME)} m³` : '—']
    ],
    stamp: p > 0.93 ? 'Curva cota × área × volume pronta' : ''
  }
}
