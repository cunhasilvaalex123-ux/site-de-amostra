/**
 * Levantamento ilustrativo da cena de topografia (módulo puro, sem three.js: usado pela cena e pelo HUD).
 * Coordenadas em metros no terreno compartilhado (src/scenes/height.js). O lote fica em volta das casas.
 */
import { HOUSES, height } from './height.js'

export const STATION: [number, number] = [742, 300]
const CORNERS: [number, number][] = [[690, 285], [905, 292], [912, 440], [700, 432]]
const GX = 6
const GY = 5

const bil = (u: number, v: number): [number, number] => {
  const [a, b, c, d] = CORNERS
  const top = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
  const bot = [d[0] + (c[0] - d[0]) * u, d[1] + (c[1] - d[1]) * u]
  return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v]
}
const jit = (i: number) => (Math.sin(i * 91.7) * 0.5) * 0.06

/** Grade do relevo (inclui os 4 cantos do lote) */
export const GRID: [number, number][] = []
for (let j = 0; j < GY; j++)
  for (let i = 0; i < GX; i++) {
    const edge = i === 0 || j === 0 || i === GX - 1 || j === GY - 1
    GRID.push(bil(i / (GX - 1) + (edge ? 0 : jit(i * 7 + j)), j / (GY - 1) + (edge ? 0 : jit(i + j * 13))))
  }
export const GRID_SIZE = { GX, GY }
export const LOT_CORNERS = CORNERS

/** Cantos das construções */
export const HOUSE_CORNERS: [number, number][][] = HOUSES.map(([cx, cy, w, h, ang]) => {
  const c = Math.cos(ang), s = Math.sin(ang)
  return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([sx, sy]) => {
    const x = (sx * w) / 2, y = (sy * h) / 2
    return [cx + x * c - y * s, cy + x * s + y * c] as [number, number]
  })
})

export type Ponto = { x: number; y: number; h: number; tipo: 'relevo' | 'divisa' | 'construcao' }

/** Ordem de medição: linhas da grade em zigue-zague; as casas entram depois da 2ª linha */
export const PONTOS: Ponto[] = (() => {
  const out: Ponto[] = []
  const push = ([x, y]: [number, number], tipo: Ponto['tipo']) => out.push({ x, y, h: height(x, y), tipo })
  for (let j = 0; j < GY; j++) {
    const row = Array.from({ length: GX }, (_, i) => GRID[j * GX + i])
    if (j % 2) row.reverse()
    row.forEach((pt, k) => {
      const i = j % 2 ? GX - 1 - k : k
      const edge = (i === 0 || i === GX - 1) && (j === 0 || j === GY - 1)
      push(pt, edge ? 'divisa' : 'relevo')
    })
    if (j === 1) HOUSE_CORNERS.forEach(h => h.forEach(c => push(c, 'construcao')))
  }
  return out
})()

/** Índice da grade de cada ponto medido (-1 para cantos de casa) */
export const GRID_INDEX: number[] = PONTOS.map(p => GRID.findIndex(g => g[0] === p.x && g[1] === p.y))

// Linha do tempo da medição
export const M0 = 0.18
export const M1 = 0.55

/** Em que ponto está o prisma e quanto da medição atual já foi feito */
export const medicaoAt = (p: number) => {
  const k = Math.max(0, Math.min(PONTOS.length - 0.0001, ((p - M0) / (M1 - M0)) * PONTOS.length))
  const i = Math.floor(k)
  return { i, u: k - i, medidos: p < M0 ? 0 : p >= M1 ? PONTOS.length : i + (k - i > 0.7 ? 1 : 0) }
}

/** Distância horizontal (m) e azimute (graus) da estação até um ponto */
export const visada = (pt: { x: number; y: number }) => {
  const dx = pt.x - STATION[0]
  const dy = STATION[1] - pt.y
  const az = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360
  return { dist: Math.hypot(dx, dy), az }
}

export const dms = (deg: number) => {
  const d = Math.floor(deg)
  const mf = (deg - d) * 60
  const m = Math.floor(mf)
  const s = Math.floor((mf - m) * 60)
  return `${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″`
}
