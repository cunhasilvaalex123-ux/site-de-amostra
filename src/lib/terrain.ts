import { createNoise2D } from 'simplex-noise'
import { contours as d3contours } from 'd3-contour'
import { geoPath, geoTransform } from 'd3-geo'

/** Deterministic PRNG so every render of a given seed draws the same terrain. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface TerrainOptions {
  seed: number
  cols: number
  rows: number
  /** Feature scale. Lower = broader hills. */
  scale?: number
  octaves?: number
  /** 0..1 — adds a ridge-like character. */
  ridge?: number
  /** Multiplies relief before normalisation (used by the lab). */
  relief?: number
}

export interface Terrain {
  cols: number
  rows: number
  values: Float64Array // normalised 0..1
  /** Bilinear sample in grid-space 0..1 × 0..1 */
  sample: (u: number, v: number) => number
}

export function createTerrain(o: TerrainOptions): Terrain {
  const { seed, cols, rows, scale = 2.2, octaves = 4, ridge = 0.25, relief = 1 } = o
  const noise = createNoise2D(mulberry32(seed))
  const values = new Float64Array(cols * rows)
  const aspect = cols / rows
  let min = Infinity
  let max = -Infinity
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = (i / cols) * scale * aspect
      const y = (j / rows) * scale
      let amp = 1
      let freq = 1
      let v = 0
      for (let k = 0; k < octaves; k++) {
        const n = noise(x * freq, y * freq)
        v += amp * ((1 - ridge) * n + ridge * (1 - Math.abs(n) * 2))
        amp *= 0.48
        freq *= 2.05
      }
      v *= relief
      values[j * cols + i] = v
      if (v < min) min = v
      if (v > max) max = v
    }
  }
  const span = max - min || 1
  for (let k = 0; k < values.length; k++) values[k] = (values[k] - min) / span

  const sample = (u: number, v: number) => {
    const x = Math.min(cols - 1.001, Math.max(0, u * (cols - 1)))
    const y = Math.min(rows - 1.001, Math.max(0, v * (rows - 1)))
    const i = Math.floor(x)
    const j = Math.floor(y)
    const fx = x - i
    const fy = y - j
    const a = values[j * cols + i]
    const b = values[j * cols + i + 1]
    const c = values[(j + 1) * cols + i]
    const d = values[(j + 1) * cols + i + 1]
    return a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy
  }
  return { cols, rows, values, sample }
}

export interface ContourLine {
  d: string
  level: number
  /** Every 5th line is an index contour (thicker), as in real cartography. */
  index: boolean
}

/**
 * Marching-squares isolines, projected to a (width × height) viewBox.
 */
export function contourPaths(t: Terrain, levels: number, width: number, height: number, indexEvery = 5): ContourLine[] {
  const thresholds = Array.from({ length: levels }, (_, k) => (k + 0.5) / levels)
  const sx = width / (t.cols - 1)
  const sy = height / (t.rows - 1)
  const proj = geoTransform({
    point(x, y) {
      this.stream.point(x * sx, y * sy)
    },
  })
  const path = geoPath(proj)
  return d3contours()
    .size([t.cols, t.rows])
    .smooth(true)
    .thresholds(thresholds)(Array.from(t.values))
    .map((g, k) => ({ d: path(g) ?? '', level: g.value, index: k % indexEvery === indexEvery - 1 }))
    .filter((c) => c.d.length > 0)
}
