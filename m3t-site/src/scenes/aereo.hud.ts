import { fmtN, seg, type Hud } from './hud'

export const STOPS = [0, 0.08, 0.7, 0.82]

export const hud = (p: number): Hud => {
  const fly = seg(p, 0.08, 0.7)
  return {
    readouts: [
      ['Altura de voo', `${fmtN(p < 0.08 ? 120 * seg(p, 0, 0.08) : p > 0.84 ? 120 + 200 * seg(p, 0.84, 1) : 120)} m`],
      ['Pontos', fmtN(Math.floor(fly * 1284032))],
      ['Fotos', fmtN(Math.floor(fly * 412))],
      ['GSD', '2,1 cm/px']
    ],
    stamp: p > 0.95 ? 'Ortofoto, MDT e curvas de nível prontos' : ''
  }
}
