import { fmtN, seg, type Hud } from './hud'

export const STOPS = [0, 0.04, 0.44, 0.84]

export const hud = (p: number): Hud => {
  const k = (p - 0.04) / 0.1
  const u = k - Math.floor(k)
  const walking = p < 0.04 || (p <= 0.84 && u < 0.4)
  const prec = p > 0.84 ? 0.008 : walking ? 1.8 + Math.sin(p * 400) * 0.4 : Math.max(0.008, 2.2 * Math.pow(1 - seg(u, 0.4, 0.8), 3))
  const fixed = Array.from({ length: 8 }, (_, j) => (p - 0.04 - j * 0.1) / 0.1 > 0.85).filter(Boolean).length
  return {
    readouts: [
      ['Satélites', String(17 + Math.round(Math.sin(p * 30) * 2 + 2))],
      ['Solução', walking ? 'FLOAT' : prec < 0.02 ? 'FIX RTK' : 'Fixando…'],
      ['Precisão', prec < 1 ? `${fmtN(prec * 1000)} mm` : `${fmtN(prec, 2)} m`],
      ['Marcos', `${fixed}/8`]
    ],
    stamp: p > 0.93 ? 'Pronto para certificação no SIGEF/INCRA' : ''
  }
}
