/**
 * Terreno ilustrativo das cenas 3D (origem: GeoForma): one deterministic terrain shared by the plan renderer (before / after images) and
 * the interactive 3D terrain, so the photo, the plan and the model all show exactly the same ground.
 * Map units are metres; the site is 1600 m east-west by 1000 m north-south, y grows southwards (image rows).
 */

export const SITE = { w: 1600, h: 1000, east0: 287400, north0: 7924600 }

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

export const noise = (x, y) => {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy)
  const b = hash(ix + 1, iy)
  const c = hash(ix, iy + 1)
  const d = hash(ix + 1, iy + 1)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

export const fbm = (x, y, oct = 5) => {
  let v = 0
  let a = 0.5
  for (let i = 0; i < oct; i++) {
    v += a * noise(x, y)
    x = x * 2.03 + 1.7
    y = y * 2.03 + 9.2
    a *= 0.5
  }
  return v
}

// The river winds west to east through the southern valley
export const riverY = x => 690 + 70 * Math.sin(x / 260 + 0.4) + 32 * Math.sin(x / 97 + 1.3) + 14 * Math.sin(x / 41)

// The estate road, a dirt track climbing from the river crossing to the farmhouse on the northern shoulder
export const ROAD = [
  [-20, 452], [140, 470], [300, 520], [430, 560], [560, 600], [690, 640], [760, 700], [800, 770], [860, 840], [980, 900], [1120, 930], [1260, 975], [1360, 1020]
]
export const ROAD_SPUR = [[560, 600], [600, 520], [650, 450], [720, 390], [790, 350]]
export const HOUSES = [[792, 338, 26, 16, 0.35], [826, 360, 14, 10, 0.35], [770, 372, 18, 11, 0.2]]

// The surveyed estate: its boundary marks (marcos), clockwise from the north-west corner
export const LOT = [[300, 170], [690, 120], [1010, 205], [1080, 470], [985, 640], [700, 690], [470, 610], [330, 430]]

// Rectangular crop plots, each [cx, cy, w, h, angle, kind]
export const PLOTS = [
  [1300, 330, 330, 210, -0.32, 0],
  [1280, 560, 250, 150, -0.28, 1],
  [200, 260, 240, 170, 0.18, 1],
  [560, 330, 220, 150, 0.12, 0]
]

export const height = (x, y) => {
  let h = 812
  h += (fbm(x / 420 + 3, y / 420 + 1) - 0.5) * 46
  h += 34 * Math.exp(-((x - 640) ** 2 + (y - 300) ** 2) / (2 * 280 ** 2))
  h += 24 * Math.exp(-((x - 1330) ** 2 + (y - 210) ** 2) / (2 * 210 ** 2))
  h += 16 * Math.exp(-((x - 160) ** 2 + (y - 180) ** 2) / (2 * 190 ** 2))
  h -= (y / 1000) * 14
  const d = Math.abs(y - riverY(x))
  h -= 20 * Math.exp(-(d * d) / (2 * 140 ** 2)) + 5 * Math.exp(-(d * d) / (2 * 22 ** 2))
  h += (fbm(x / 60, y / 60, 3) - 0.5) * 2.2
  return h
}

// Distance from a point to a polyline
export const distToPath = (x, y, pts) => {
  let best = Infinity
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i]
    const [bx, by] = pts[i + 1]
    const dx = bx - ax
    const dy = by - ay
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)))
    const ex = ax + dx * t - x
    const ey = ay + dy * t - y
    best = Math.min(best, ex * ex + ey * ey)
  }
  return Math.sqrt(best)
}

export const polygonArea = pts => {
  let a = 0
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % pts.length]
    a += x1 * y2 - x2 * y1
  }
  return Math.abs(a) / 2
}

export const polygonPerimeter = pts => pts.reduce((s, p, i) => s + Math.hypot(pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1]), 0)
