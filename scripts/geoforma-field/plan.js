/**
 * GEOFORMA before / after: the same 1600 x 1000 m site, seen straight down, twice.
 *   before  an aerial photo: pasture, crops, riparian forest, the river, the dirt road, the farmhouse, in sun
 *   after   the survey plan of that photo: contours every metre (labelled every 5), the estate boundary with its
 *           marks and side lengths, river, road, vegetation, grid coordinates, north arrow, scale and title block
 * Both come from src/components/geoforma/terrain/height.js, the terrain the 3D model is built from, so every
 * line of the plan sits on its feature in the photo.
 */
import { contours } from 'd3-contour'
import { SITE, fbm, noise, riverY, ROAD, ROAD_SPUR, HOUSES, LOT, PLOTS, height, distToPath, polygonArea, polygonPerimeter } from '/src/components/geoforma/terrain/height.js'

const K = 1.5 // pixels per metre
const W = SITE.w * K
const H = SITE.h * K

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const inPlot = (x, y) => {
  for (const [cx, cy, w, h, ang, kind] of PLOTS) {
    const dx = x - cx
    const dy = y - cy
    const c = Math.cos(-ang)
    const s = Math.sin(-ang)
    const u = dx * c - dy * s
    const v = dx * s + dy * c
    if (Math.abs(u) < w / 2 && Math.abs(v) < h / 2) return { kind, u, v, edge: Math.min(w / 2 - Math.abs(u), h / 2 - Math.abs(v)) }
  }
  return null
}

// Height and hillshade on the pixel grid (one extra row/column for the gradient)
const heights = () => {
  const gw = W + 1
  const gh = H + 1
  const g = new Float32Array(gw * gh)
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) g[j * gw + i] = height(i / K, j / K)
  const shade = new Float32Array(W * H)
  const slope = (SLOPE = new Float32Array(W * H))
  const sun = [-0.55, -0.55, 0.63] // from the north-west, 40 degrees up
  const sl = Math.hypot(...sun)
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const z = g[j * gw + i]
      const dzx = (g[j * gw + i + 1] - z) * K * 3.2
      const dzy = (g[(j + 1) * gw + i] - z) * K * 3.2
      const n = [-dzx, -dzy, 1]
      const nl = Math.hypot(...n)
      shade[j * W + i] = clamp((n[0] * sun[0] + n[1] * sun[1] + n[2] * sun[2]) / (nl * sl))
      slope[j * W + i] = 1 / nl
    }
  return { g, gw, shade }
}

const cover = (x, y, trees = true) => {
  const dr = Math.abs(y - riverY(x))
  const wob = (fbm(x / 30, y / 30, 3) - 0.5) * 6
  if (dr < 7 + wob * 0.5) return 'water'
  if (dr < 11 + wob * 0.6) return 'sand'
  const road = Math.min(distToPath(x, y, ROAD), distToPath(x, y, ROAD_SPUR))
  if (road < 3.6) return 'road'
  if (road < 5.5) return 'verge'
  for (const [hx, hy, hw, hh, a] of HOUSES) {
    const dx = x - hx
    const dy = y - hy
    const u = dx * Math.cos(-a) - dy * Math.sin(-a)
    const v = dx * Math.sin(-a) + dy * Math.cos(-a)
    if (!trees && Math.hypot(u / (hw / 2 + 14), v / (hh / 2 + 11)) < 1 + (noise(x / 6, y / 6) - 0.5) * 0.3) return 'yard'
    if (Math.abs(u) < hw / 2 && Math.abs(v) < hh / 2) return v < 0 ? 'roofA' : 'roofB'
    if (Math.abs(u - 3) < hw / 2 && Math.abs(v - 4) < hh / 2) return 'shadow'
  }
  const plot = inPlot(x, y)
  if (plot) return plot.kind === 0 ? (Math.sin(plot.v * 1.1) > 0.1 ? 'cropA' : 'cropB') : Math.sin(plot.v * 0.9) > 0.4 ? 'tillA' : 'tillB'
  if (dr < 58 + (fbm(x / 90, y / 90, 3) - 0.5) * 60) return 'forest'
  if (fbm(x / 170 + 9, y / 170 + 4, 4) + (noise(x / 9, y / 9) - 0.5) * 0.06 > 0.63) return 'forest'
  if (!trees) return 'pasture'
  // Lone trees scattered over the pasture, each with its shadow to the south-east
  const cell = 16
  for (let oy = -1; oy <= 1; oy++)
    for (let ox = -1; ox <= 1; ox++) {
      const cx = Math.floor(x / cell) + ox
      const cy = Math.floor(y / cell) + oy
      const r = noise(cx * 7.13 + 0.5, cy * 3.71 + 0.5)
      if (r < 0.74) continue
      const tx = (cx + noise(cx * 1.9 + 0.3, cy * 2.3 + 0.7)) * cell
      const ty = (cy + noise(cx * 2.7 + 0.1, cy * 1.3 + 0.9)) * cell
      const rad = 2.4 + (r - 0.74) * 12
      const d = Math.hypot(x - tx, y - ty)
      if (d < rad) return 'tree'
      if (Math.hypot(x - tx - rad * 0.7, y - ty - rad * 0.6) < rad) return 'shadow'
    }
  return 'pasture'
}

const C = {
  water: hex('#41605f'),
  sand: hex('#b9a27a'),
  road: hex('#b06a43'),
  verge: hex('#9a8a58'),
  roofA: hex('#b4543a'),
  roofB: hex('#8e3f2c'),
  shadow: hex('#3a3c2a'),
  cropA: hex('#6e8a38'),
  cropB: hex('#58702c'),
  tillA: hex('#a88c5c'),
  tillB: hex('#8f774c'),
  forest: hex('#2f4a26'),
  pastureA: hex('#899a58'),
  pastureB: hex('#b8ac78'),
  pastureC: hex('#647a40'),
  tree: hex('#34502a')
}


// ---------- The aerial photo ----------
const P = {
  dry: hex('#a99e70'), straw: hex('#c2b384'), green: hex('#77874a'), lush: hex('#5f7a3a'),
  soil: hex('#9a6548'), soilDk: hex('#7a4a34'), dust: hex('#b58a66'), rut: hex('#8c654a'),
  water: hex('#2c3529'), waterEdge: hex('#4a4b36'), mud: hex('#6f604a'),
  soy: hex('#4a6330'), soyLt: hex('#6b7c40'), under: hex('#1c2915')
}
const fract = v => v - Math.floor(v)

const photoPixel = (x, y, z, s, kind) => {
  let col
  if (kind === 'pasture' || kind === 'yard' || kind === 'verge') {
    const dr = Math.abs(y - riverY(x))
    const moist = smooth(140, 30, dr) * 0.7 + smooth(0.62, 0.35, fbm(x / 150 + 7, y / 150, 4)) * 0.5
    col = mix(P.dry, P.straw, smooth(0.4, 0.75, fbm(x / 70 + 2, y / 70, 4)))
    col = mix(col, P.green, clamp(moist))
    col = mix(col, P.lush, smooth(0.6, 0.8, fbm(x / 25 + 1, y / 25 + 3, 3)) * moist * 0.7)
    // grass tussocks and the grain of the sward
    col = col.map(v => v * (0.86 + noise(x * 2.2, y * 2.2) * 0.12 + noise(x * 0.9 + 4, y * 0.35) * 0.08))
    // bare patches of red soil where cattle gather
    const bare = smooth(0.7, 0.8, fbm(x / 45 + 11, y / 45 + 5, 4))
    col = mix(col, P.soil, bare * 0.55)
    // cattle trails, terraced along the contours on the slopes
    const t = z * 1.15 + (fbm(x / 60, y / 60, 3) - 0.5) * 2.2
    const d = Math.min(fract(t), 1 - fract(t))
    const steep = smooth(0.94, 0.82, slopeAt(x, y))
    const trail = (1 - smooth(0.02, 0.09, d)) * smooth(0.45, 0.62, fbm(x / 90 + 3, y / 90 + 8, 3)) * steep
    col = mix(col, mix(P.straw, P.soil, 0.4), trail * 0.5)
    if (kind === 'yard') col = mix(P.soil, P.dust, noise(x / 3, y / 3)).map(v => v * (0.9 + noise(x * 2, y * 2) * 0.15))
    if (kind === 'verge') col = mix(col, P.dust, 0.45)
  } else if (kind === 'road') {
    const rd = Math.min(distToPath(x, y, ROAD), distToPath(x, y, ROAD_SPUR))
    col = mix(P.dust, P.soil, noise(x / 9, y / 9) * 0.35)
    const rut = 1 - smooth(0.25, 0.7, Math.abs(rd - 1.25))
    col = mix(col, P.rut, rut * 0.55)
    col = mix(col, hex('#c9a27e'), smooth(1, 0, rd) * 0.25)
    col = col.map(v => v * (0.93 + noise(x * 3, y * 3) * 0.1))
  } else if (kind.startsWith('crop') || kind.startsWith('till')) {
    const pl = inPlot(x, y)
    const head = pl.edge < 9
    const row = head ? pl.u : pl.v
    const vigor = fbm(x / 60 + 5, y / 60 + 2, 4)
    if (pl.kind === 0) {
      col = mix(P.soy, P.soyLt, smooth(0.35, 0.7, vigor))
      col = mix(col, P.soil, smooth(0.62, 0.78, fbm(x / 30 + 9, y / 30, 3)) * 0.35)
      col = col.map(v => v * (0.9 + Math.sin(row * 2.4) * 0.07 + noise(x * 2, y * 2) * 0.08))
      // sprayer tracks every 24 m
      const tr = Math.abs(((pl.v % 24) + 24) % 24 - 12)
      if (!head && tr < 0.9) col = mix(col, P.soil, 0.45)
      if (head) col = mix(col, P.soyLt, 0.15)
    } else {
      col = mix(P.soil, P.soilDk, smooth(0.35, 0.7, vigor))
      col = mix(col, P.straw, smooth(0.6, 0.75, fbm(x / 20 + 2, y / 20 + 6, 3)) * 0.3) // straw left on the ground
      col = col.map(v => v * (0.9 + Math.sin(row * 1.7) * 0.08 + noise(x * 2.5, y * 2.5) * 0.08))
    }
  } else if (kind === 'water') {
    const dr = Math.abs(y - riverY(x))
    col = mix(P.water, P.waterEdge, smooth(2, 7, dr))
    col = col.map(v => v * (0.95 + noise(x / 5, y / 2) * 0.1))
    return col // water ignores the hillshade
  } else if (kind === 'sand') {
    col = mix(P.mud, P.dust, noise(x / 4, y / 4) * 0.5).map(v => v * (0.92 + noise(x * 2, y * 2) * 0.1))
  } else {
    col = P.under.map(v => v * (0.8 + noise(x * 1.3, y * 1.3) * 0.4))
  }
  const light = 0.66 + s * 0.48
  return col.map(v => v * light)
}

let SLOPE = null
const slopeAt = (x, y) => SLOPE ? SLOPE[Math.min(H - 1, Math.round(y * K)) * W + Math.min(W - 1, Math.round(x * K))] : 1

// Crowns: every tree drawn as a lit, lumpy dome with its shadow thrown to the south-east
const CROWNS = [hex('#3f5a2a'), hex('#4b6630'), hex('#566c32'), hex('#34502a'), hex('#5f7036'), hex('#455a2c')]
const crown = (ctx, x, y, r, base, seed) => {
  const lobes = 3 + Math.floor(seed * 3)
  for (let i = 0; i < lobes; i++) {
    const a = seed * 40 + i * 2.3
    const rr = r * (i === 0 ? 1 : 0.55 + noise(seed * 9, i) * 0.3)
    const cx = x + (i === 0 ? 0 : Math.cos(a) * r * 0.45)
    const cy = y + (i === 0 ? 0 : Math.sin(a) * r * 0.45)
    const g = ctx.createRadialGradient(cx - rr * 0.38, cy - rr * 0.42, rr * 0.05, cx, cy, rr)
    const lt = base.map(v => Math.min(255, v * 1.22 + 6))
    const dk = base.map(v => v * 0.5)
    g.addColorStop(0, `rgb(${lt})`)
    g.addColorStop(0.5, `rgb(${base})`)
    g.addColorStop(0.85, `rgb(${base.map(v => v * 0.72)})`)
    g.addColorStop(1, `rgb(${dk})`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(cx, cy, rr, 0, Math.PI * 2)
    ctx.fill()
  }
}

const trees = () => {
  const list = []
  // the forests: a jittered grid of crowns, closer and bigger along the river
  const step = 4.2
  for (let y = 0; y < SITE.h; y += step)
    for (let x = 0; x < SITE.w; x += step) {
      const tx = x + (noise(x * 0.37 + 1, y * 0.41) - 0.5) * step * 1.3
      const ty = y + (noise(x * 0.29, y * 0.33 + 7) - 0.5) * step * 1.3
      if (cover(tx, ty, false) !== 'forest') continue
      const n = noise(tx * 0.71, ty * 0.67)
      list.push([tx, ty, 1.8 + n * n * 4.2, n, 0])
    }
  // lone trees over the pasture (same seeds as the plan's grid)
  const cell = 16
  for (let cy = -1; cy <= SITE.h / cell + 1; cy++)
    for (let cx = -1; cx <= SITE.w / cell + 1; cx++) {
      const r = noise(cx * 7.13 + 0.5, cy * 3.71 + 0.5)
      if (r < 0.74) continue
      const tx = (cx + noise(cx * 1.9 + 0.3, cy * 2.3 + 0.7)) * cell
      const ty = (cy + noise(cx * 2.7 + 0.1, cy * 1.3 + 0.9)) * cell
      if (cover(tx, ty, false) !== 'pasture') continue
      list.push([tx, ty, 2.6 + (r - 0.74) * 14, r, 1])
    }
  // around the house, mango and palm trees
  for (const [hx, hy] of HOUSES)
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + hx
      const d = 16 + noise(i, hx) * 12
      list.push([hx + Math.cos(a) * d, hy + Math.sin(a) * d * 0.8, 3 + noise(hy, i) * 2.5, noise(i, hy), 1])
    }
  return list.sort((a, b) => a[1] - b[1])
}

const drawPhoto = ctx => {
  const list = trees()
  // shadows first, all on one layer so overlaps do not stack up
  const sh = canvas(W, H)
  const sctx = sh.getContext('2d')
  sctx.fillStyle = '#000'
  for (const [x, y, r, , lone] of list) {
    const len = lone ? 1.25 : 0.7
    sctx.beginPath()
    sctx.ellipse((x + r * len * 0.8) * K, (y + r * len * 0.75) * K, r * K * 1.02, r * K * 0.92, 0.7, 0, Math.PI * 2)
    sctx.fill()
  }
  ctx.globalAlpha = 0.5
  ctx.drawImage(sh, 0, 0)
  ctx.globalAlpha = 1
  for (const [x, y, r, n] of list) {
    let base = CROWNS[Math.floor(fract(n * 13.7) * CROWNS.length)].map(v => v * (0.85 + fract(n * 7.1) * 0.3))
    if (fract(n * 91.3) > 0.998) base = hex('#b98a9c') // a flowering ipê
    if (fract(n * 53.9) > 0.9985) base = hex('#b8a444')
    crown(ctx, x * K, y * K, r * K, base, fract(n * 3.3))
  }
  // the farmhouse and sheds: tiled roofs with a ridge, cast shadows, a little dust around
  for (const [hx, hy, hw, hh, a] of HOUSES) {
    ctx.save()
    ctx.translate(hx * K, hy * K)
    ctx.rotate(a)
    const w = hw * K
    const h = hh * K
    ctx.fillStyle = 'rgba(10,12,6,.55)'
    ctx.save()
    ctx.rotate(-a)
    ctx.translate(3.2 * K, 3 * K)
    ctx.rotate(a)
    ctx.fillRect(-w / 2, -h / 2, w, h)
    ctx.restore()
    const lit = ctx.createLinearGradient(0, -h / 2, 0, 0)
    lit.addColorStop(0, '#c7735a')
    lit.addColorStop(1, '#b5634a')
    ctx.fillStyle = lit
    ctx.fillRect(-w / 2, -h / 2, w, h / 2)
    ctx.fillStyle = '#7f3f2d'
    ctx.fillRect(-w / 2, 0, w, h / 2)
    ctx.strokeStyle = 'rgba(60,25,15,.35)'
    ctx.lineWidth = 1
    for (let u = -w / 2 + 2; u < w / 2; u += 2.2) {
      ctx.beginPath()
      ctx.moveTo(u, -h / 2)
      ctx.lineTo(u, h / 2)
      ctx.stroke()
    }
    ctx.fillStyle = '#d99a7d'
    ctx.fillRect(-w / 2, -1, w, 2)
    ctx.restore()
  }
}

// Lens and print: soft focus, a touch of haze and warmth, vignette, grain
const grade = src => {
  const out = canvas(W, H)
  const o = out.getContext('2d')
  o.filter = 'blur(0.55px) saturate(0.86) contrast(1.06)'
  o.drawImage(src, 0, 0)
  o.filter = 'none'
  const img = o.getImageData(0, 0, W, H)
  const d = img.data
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const k = (j * W + i) * 4
      const vx = i / W - 0.5
      const vy = j / H - 0.5
      const vig = 1 - (vx * vx + vy * vy) * 0.38
      const gr = (rnd() - 0.5) * 9
      d[k] = clamp((d[k] * 0.94 + 14) * vig + gr, 0, 255)
      d[k + 1] = clamp((d[k + 1] * 0.94 + 13) * vig + gr, 0, 255)
      d[k + 2] = clamp((d[k + 2] * 0.92 + 14) * vig + gr, 0, 255)
    }
  o.putImageData(img, 0, 0)
  return out
}

const PAPER = hex('#f5f1e8')

const paint = ({ g, gw, shade }) => {
  const before = new ImageData(W, H)
  const after = new ImageData(W, H)
  const minH = 774
  const maxH = 847
  const tint = [hex('#9fb586'), hex('#d8d29a'), hex('#d9b48a'), hex('#c89a7c')]
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const x = i / K
      const y = j / K
      const k = j * W + i
      const s = shade[k]
      const z = g[j * gw + i]
      const kind = cover(x, y)
      const pk = cover(x, y, false)
      const col = photoPixel(x, y, z, s, pk)
      before.data[k * 4] = clamp(col[0], 0, 255)
      before.data[k * 4 + 1] = clamp(col[1], 0, 255)
      before.data[k * 4 + 2] = clamp(col[2], 0, 255)
      before.data[k * 4 + 3] = 255

      // The plan: paper, a whisper of relief, hypsometric tint, and the vegetation and water as flat fills
      const t = clamp((z - minH) / (maxH - minH)) * 3
      const ti = Math.min(2, Math.floor(t))
      let p = mix(PAPER, mix(tint[ti], tint[ti + 1], t - ti), 0.22)
      if (kind === 'forest') p = mix(p, hex('#a9c792'), 0.42)
      if (kind === 'water' || kind === 'sand') p = mix(p, hex('#bcd8e3'), kind === 'water' ? 0.9 : 0.35)
      const rel = 0.9 + s * 0.12
      after.data[k * 4] = clamp(p[0] * rel, 0, 255)
      after.data[k * 4 + 1] = clamp(p[1] * rel, 0, 255)
      after.data[k * 4 + 2] = clamp(p[2] * rel, 0, 255)
      after.data[k * 4 + 3] = 255
    }
  return { before, after }
}

const canvas = (w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

const path = (ctx, pts, close = false) => {
  ctx.beginPath()
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * K, y * K) : ctx.moveTo(x * K, y * K)))
  if (close) ctx.closePath()
}

const fmt = (v, d = 1) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })

const drawPlan = ctx => {
  // Contours from a 4 m grid
  const step = 4
  const gx = Math.floor(SITE.w / step) + 1
  const gy = Math.floor(SITE.h / step) + 1
  const values = new Float64Array(gx * gy)
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) values[j * gx + i] = height(i * step, j * step)
  const levels = []
  for (let v = 775; v <= 846; v++) levels.push(v)
  const sets = contours().size([gx, gy]).thresholds(levels)(values)
  const majors = []
  for (const set of sets) {
    const major = set.value % 5 === 0
    ctx.beginPath()
    for (const poly of set.coordinates)
      for (const ring of poly) {
        ring.forEach(([x, y], i) => {
          const px = x * step * K
          const py = y * step * K
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)
        })
        if (major) majors.push({ value: set.value, ring })
      }
    ctx.strokeStyle = major ? 'rgba(128,78,48,0.85)' : 'rgba(150,104,72,0.42)'
    ctx.lineWidth = major ? 1.5 * K * 0.8 : 0.7 * K * 0.6
    ctx.stroke()
  }

  // Vegetation outline hatch-free: the fill is in the raster, its name goes on the biggest patch by the river
  // River centreline and banks
  const river = []
  for (let x = -10; x <= SITE.w + 10; x += 4) river.push([x, riverY(x)])
  path(ctx, river)
  ctx.strokeStyle = '#3f7fa6'
  ctx.lineWidth = 2.2 * K
  ctx.stroke()

  // The road: dark edge, light fill
  for (const r of [ROAD, ROAD_SPUR]) {
    path(ctx, r)
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#8b6f55'
    ctx.lineWidth = 9 * K
    ctx.stroke()
    ctx.strokeStyle = '#efe3cf'
    ctx.lineWidth = 6.6 * K
    ctx.stroke()
  }
  for (const [hx, hy, hw, hh, a] of HOUSES) {
    ctx.save()
    ctx.translate(hx * K, hy * K)
    ctx.rotate(a)
    ctx.fillStyle = '#e7dccb'
    ctx.strokeStyle = '#4a3a2e'
    ctx.lineWidth = 1.2 * K
    ctx.fillRect((-hw / 2) * K, (-hh / 2) * K, hw * K, hh * K)
    ctx.strokeRect((-hw / 2) * K, (-hh / 2) * K, hw * K, hh * K)
    ctx.restore()
  }
  for (const [cx, cy, w, h, ang] of PLOTS) {
    ctx.save()
    ctx.translate(cx * K, cy * K)
    ctx.rotate(ang)
    ctx.setLineDash([6 * K, 4 * K])
    ctx.strokeStyle = 'rgba(80,90,50,0.7)'
    ctx.lineWidth = 1 * K
    ctx.strokeRect((-w / 2) * K, (-h / 2) * K, w * K, h * K)
    ctx.setLineDash([])
    ctx.restore()
  }

  // Contour labels: a few per major line, upright, on a paper halo
  ctx.font = `500 ${10 * K}px "Geist Mono"`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const { value, ring } of majors) {
    let run = 0
    for (let i = 1; i < ring.length - 1; i++) {
      const [x0, y0] = ring[i - 1]
      const [x1, y1] = ring[i + 1]
      run += Math.hypot(ring[i][0] - x0, ring[i][1] - y0) * step
      if (run < 340) continue
      const px = ring[i][0] * step
      const py = ring[i][1] * step
      if (px < 40 || py < 40 || px > SITE.w - 40 || py > SITE.h - 60) continue
      run = 0
      let ang = Math.atan2(y1 - y0, x1 - x0)
      if (ang > Math.PI / 2) ang -= Math.PI
      if (ang < -Math.PI / 2) ang += Math.PI
      ctx.save()
      ctx.translate(px * K, py * K)
      ctx.rotate(ang)
      const label = String(value)
      ctx.lineWidth = 5 * K
      ctx.strokeStyle = 'rgba(245,241,232,0.95)'
      ctx.strokeText(label, 0, 0)
      ctx.fillStyle = '#7a4a2c'
      ctx.fillText(label, 0, 0)
      ctx.restore()
    }
  }

  // The estate boundary
  path(ctx, LOT, true)
  ctx.fillStyle = 'rgba(255,129,77,0.10)'
  ctx.fill()
  ctx.strokeStyle = '#ff6a2b'
  ctx.lineWidth = 3.2 * K
  ctx.lineJoin = 'round'
  ctx.stroke()

  // Side lengths, along each side
  ctx.font = `500 ${10.5 * K}px "Geist Mono"`
  LOT.forEach(([x0, y0], i) => {
    const [x1, y1] = LOT[(i + 1) % LOT.length]
    const len = Math.hypot(x1 - x0, y1 - y0)
    let ang = Math.atan2(y1 - y0, x1 - x0)
    if (ang > Math.PI / 2) ang -= Math.PI
    if (ang < -Math.PI / 2) ang += Math.PI
    ctx.save()
    ctx.translate(((x0 + x1) / 2) * K, ((y0 + y1) / 2) * K)
    ctx.rotate(ang)
    const label = `${fmt(len, 2)} m`
    ctx.lineWidth = 5 * K
    ctx.strokeStyle = 'rgba(245,241,232,0.95)'
    ctx.strokeText(label, 0, -9 * K)
    ctx.fillStyle = '#b8461a'
    ctx.fillText(label, 0, -9 * K)
    ctx.restore()
  })

  // Boundary marks
  LOT.forEach(([x, y], i) => {
    ctx.beginPath()
    ctx.arc(x * K, y * K, 7 * K, 0, Math.PI * 2)
    ctx.fillStyle = '#fff'
    ctx.fill()
    ctx.lineWidth = 2 * K
    ctx.strokeStyle = '#ff6a2b'
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo((x - 11) * K, y * K)
    ctx.lineTo((x + 11) * K, y * K)
    ctx.moveTo(x * K, (y - 11) * K)
    ctx.lineTo(x * K, (y + 11) * K)
    ctx.lineWidth = 1.2 * K
    ctx.strokeStyle = '#1d1d1d'
    ctx.stroke()
    const label = `M-${String(i + 1).padStart(2, '0')}`
    ctx.font = `500 ${11 * K}px "Geist Mono"`
    const tw = ctx.measureText(label).width
    const bx = x * K + 12 * K
    const by = y * K - 26 * K
    ctx.fillStyle = '#1d1d1d'
    ctx.fillRect(bx, by, tw + 10 * K, 17 * K)
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'left'
    ctx.fillText(label, bx + 5 * K, by + 9 * K)
    ctx.textAlign = 'center'
  })

  // Names on the ground
  const tag = (text, x, y, color, size = 12, spacing = 0.18) => {
    ctx.font = `600 ${size * K}px "Archivo"`
    ctx.letterSpacing = `${spacing * size * K}px`
    ctx.lineWidth = 4 * K
    ctx.strokeStyle = 'rgba(245,241,232,0.9)'
    ctx.strokeText(text, x * K, y * K)
    ctx.fillStyle = color
    ctx.fillText(text, x * K, y * K)
    ctx.letterSpacing = '0px'
  }
  tag('CÓRREGO BOA VISTA', 1180, riverY(1180) + 30, '#2f6d93', 12)
  tag('APP · MATA CILIAR', 300, riverY(300) - 46, '#4f7a3c', 10.5)
  tag('ESTRADA VICINAL', 1040, 948, '#7a5a40', 10)
  tag('SEDE', 800, 314, '#3a2f26', 10)
  tag('FAZENDA BOA VISTA', 690, 400, '#b8461a', 17, 0.22)
  ctx.font = `500 ${11 * K}px "Geist Mono"`
  ctx.fillStyle = '#b8461a'
  ctx.fillText(`ÁREA ${fmt(polygonArea(LOT) / 1e4, 2)} ha · PERÍMETRO ${fmt(polygonPerimeter(LOT), 1)} m`, 690 * K, 424 * K)

  // Grid every 200 m with coordinates at the frame
  ctx.strokeStyle = 'rgba(40,40,40,0.16)'
  ctx.lineWidth = 0.8 * K
  ctx.font = `400 ${9 * K}px "Geist Mono"`
  ctx.fillStyle = 'rgba(30,30,30,0.7)'
  for (let x = 200; x < SITE.w; x += 200) {
    ctx.beginPath()
    ctx.moveTo(x * K, 0)
    ctx.lineTo(x * K, H)
    ctx.stroke()
    ctx.fillText(`${fmt(SITE.east0 + x, 0)} E`, x * K, 12 * K)
  }
  ctx.textAlign = 'left'
  for (let y = 200; y < SITE.h; y += 200) {
    ctx.beginPath()
    ctx.moveTo(0, y * K)
    ctx.lineTo(W, y * K)
    ctx.stroke()
    ctx.fillText(`${fmt(SITE.north0 + SITE.h - y, 0)} N`, 8 * K, (y - 8) * K)
  }

  // North arrow
  const nx = SITE.w - 70
  const ny = 90
  ctx.save()
  ctx.translate(nx * K, ny * K)
  ctx.beginPath()
  ctx.moveTo(0, -34 * K)
  ctx.lineTo(13 * K, 18 * K)
  ctx.lineTo(0, 8 * K)
  ctx.closePath()
  ctx.fillStyle = '#1d1d1d'
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(0, -34 * K)
  ctx.lineTo(-13 * K, 18 * K)
  ctx.lineTo(0, 8 * K)
  ctx.closePath()
  ctx.fillStyle = '#ff6a2b'
  ctx.fill()
  ctx.font = `800 ${15 * K}px "Archivo"`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#1d1d1d'
  ctx.fillText('N', 0, -46 * K)
  ctx.restore()

  // Scale bar: 0 to 200 m in four blocks
  const sx = 50
  const sy = SITE.h - 46
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#f5f1e8' : '#1d1d1d'
    ctx.fillRect((sx + i * 50) * K, sy * K, 50 * K, 7 * K)
  }
  ctx.strokeStyle = '#1d1d1d'
  ctx.lineWidth = 1 * K
  ctx.strokeRect(sx * K, sy * K, 200 * K, 7 * K)
  ctx.font = `400 ${9 * K}px "Geist Mono"`
  ctx.fillStyle = '#1d1d1d'
  ctx.textAlign = 'center'
  ;[0, 50, 100, 150, 200].forEach(v => ctx.fillText(`${v}`, (sx + v) * K, (sy + 19) * K))
  ctx.textAlign = 'left'
  ctx.fillText('metros · escala 1:5.000', (sx + 212) * K, (sy + 5) * K)

  // Title block
  const tw = 360
  const th = 104
  const tx = SITE.w - tw - 24
  const ty = SITE.h - th - 24
  ctx.fillStyle = 'rgba(255,255,255,0.94)'
  ctx.fillRect(tx * K, ty * K, tw * K, th * K)
  ctx.strokeStyle = '#1d1d1d'
  ctx.lineWidth = 1.4 * K
  ctx.strokeRect(tx * K, ty * K, tw * K, th * K)
  ctx.fillStyle = '#1d1d1d'
  ctx.font = `800 ${17 * K}px "Archivo"`
  ctx.fillText('GEOFORMA', (tx + 16) * K, (ty + 26) * K)
  ctx.fillStyle = '#ff6a2b'
  ctx.fillText('.', (tx + 16) * K + ctx.measureText('GEOFORMA').width, (ty + 26) * K)
  ctx.fillStyle = '#1d1d1d'
  ctx.font = `500 ${9.5 * K}px "Geist Mono"`
  ctx.fillText('PLANTA PLANIALTIMÉTRICA · FAZENDA BOA VISTA', (tx + 16) * K, (ty + 50) * K)
  ctx.fillStyle = 'rgba(30,30,30,0.7)'
  ctx.fillText('Equidistância 1 m · SIRGAS 2000 / UTM 23S', (tx + 16) * K, (ty + 68) * K)
  ctx.fillText('Folha 01/01 · Resp. técnico com ART', (tx + 16) * K, (ty + 86) * K)
}

window.renderPlan = async () => {
  await document.fonts.load(`600 20px "Archivo"`)
  await document.fonts.load(`800 20px "Archivo"`)
  await document.fonts.load(`500 12px "Geist Mono"`)
  await document.fonts.load(`400 12px "Geist Mono"`)
  const grid = heights()
  const { before, after } = paint(grid)
  const raw = canvas(W, H)
  const rctx = raw.getContext('2d')
  rctx.putImageData(before, 0, 0)
  drawPhoto(rctx)
  const b = grade(raw)
  const a = canvas(W, H)
  const actx = a.getContext('2d')
  actx.putImageData(after, 0, 0)
  drawPlan(actx)
  return { before: b.toDataURL('image/webp', 0.86), after: a.toDataURL('image/webp', 0.9) }
}

window.planReady = true
