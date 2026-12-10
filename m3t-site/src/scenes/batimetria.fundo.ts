/**
 * Represa ilustrativa da cena de batimetria (módulo puro, sem three.js: usado pela cena e pelo HUD).
 * Unidades do mundo: 1 unidade = 10 m na horizontal; profundidade em metros (1 unidade = 1 m na vertical).
 * Água em y = 0. Fundo em y = -profundidade. Fora da represa, terra acima de 0.
 */

export const LAKE = { rx: 62, rz: 34 }
export const MAX_D = 18

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const noise = (x: number, y: number) => {
  const ix = Math.floor(x), iy = Math.floor(y)
  const fx = x - ix, fy = y - iy
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

/** Distância normalizada à margem: < 1 dentro da represa, 1 na margem */
export const shore = (x: number, z: number) => {
  const th = Math.atan2(z / LAKE.rz, x / LAKE.rx)
  const r = 1 + 0.11 * Math.sin(3 * th + 0.6) + 0.07 * Math.sin(5 * th + 2.1) + 0.04 * Math.sin(9 * th)
  return Math.hypot(x / LAKE.rx, z / LAKE.rz) / r
}

/** Contorno da margem (para desenhar o espelho d'água): pontos [x, z] */
export const shoreline = (n = 160, grow = 1.02): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const th = (i / n) * Math.PI * 2
    const r = (1 + 0.11 * Math.sin(3 * th + 0.6) + 0.07 * Math.sin(5 * th + 2.1) + 0.04 * Math.sin(9 * th)) * grow
    return [Math.cos(th) * LAKE.rx * r, Math.sin(th) * LAKE.rz * r]
  })

/** Antigo leito do rio, que corta a represa de oeste para leste */
const channelZ = (x: number) => 6 * Math.sin(x / 19 + 0.5) - 3

/** Profundidade em metros (0 fora da água) */
export const depth = (x: number, z: number) => {
  const s = shore(x, z)
  if (s >= 1) return 0
  let d = MAX_D * 0.62 * Math.pow(1 - s * s, 0.75)
  const dc = z - channelZ(x)
  d += MAX_D * 0.42 * Math.exp(-(dc * dc) / 60) * Math.pow(1 - s * s, 0.4)
  // assoreamento na entrada do rio (oeste)
  d -= 6 * Math.exp(-((x + 58) ** 2 + (z - channelZ(-58)) ** 2) / 300)
  d += (noise(x / 7, z / 7) - 0.5) * 1.6
  return Math.max(0.4, Math.min(MAX_D, d))
}

/** Altura do terreno (y do mundo) em qualquer ponto: fundo debaixo d'água, morro fora */
export const groundAt = (x: number, z: number) => {
  const s = shore(x, z)
  if (s < 1) return -depth(x, z)
  const k = s - 1
  return 0.5 + Math.min(k * 14, 4 + k * 5) + (noise(x / 9, z / 9) - 0.5) * 2.4 * Math.min(1, k * 4)
}

// ---------------------------------------------------------------- linhas de sondagem e percurso do barco
export const LINES = 7
const lineZ = (i: number) => -LAKE.rz * 0.72 + (i * (LAKE.rz * 1.44)) / (LINES - 1)
/** Trecho navegável de cada linha (profundidade > 1,2 m) */
const lineSpan = (z: number): [number, number] => {
  let a = 0, b = 0
  for (let x = 0; x > -LAKE.rx * 1.3; x -= 0.5) if (depth(x, z) > 1.2 && shore(x, z) < 0.95) a = x
  for (let x = 0; x < LAKE.rx * 1.3; x += 0.5) if (depth(x, z) > 1.2 && shore(x, z) < 0.95) b = x
  return [a + 2, b - 2]
}
export const LINE_SEGS = Array.from({ length: LINES }, (_, i) => {
  const z = lineZ(i)
  const [a, b] = lineSpan(z)
  return i % 2 === 0 ? { z, x0: a, x1: b } : { z, x0: b, x1: a }
})

/** Percurso em zigue-zague: pontos [x, z] */
export const PATH: [number, number][] = []
LINE_SEGS.forEach(l => PATH.push([l.x0, l.z], [l.x1, l.z]))
const CUM = [0]
for (let i = 1; i < PATH.length; i++) CUM.push(CUM[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]))
export const PATH_LEN = CUM[CUM.length - 1]

/** Posição do barco ao longo do percurso (s de 0 a 1) e a linha em que está */
export const boatAt = (s: number) => {
  const d = Math.max(0, Math.min(1, s)) * PATH_LEN
  let i = 1
  while (i < CUM.length - 1 && CUM[i] < d) i++
  const k = (d - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1)
  const [ax, az] = PATH[i - 1]
  const [bx, bz] = PATH[i]
  return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, dx: bx - ax, dz: bz - az, line: Math.min(LINES, Math.floor((i - 1) / 2) + 1), onLine: (i - 1) % 2 === 0 }
}

/** Volume ilustrativo da represa em m³ (integração na grade; 1 unidade² = 100 m²) */
export const VOLUME = (() => {
  let v = 0
  for (let x = -LAKE.rx * 1.3; x < LAKE.rx * 1.3; x += 0.5)
    for (let z = -LAKE.rz * 1.3; z < LAKE.rz * 1.3; z += 0.5) if (shore(x, z) < 1) v += depth(x, z) * 25
  return Math.round(v / 1000) * 1000
})()
