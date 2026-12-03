/**
 * The two "films": drawn live on a 2D canvas from a time value, so they loop seamlessly, scrub, and stay sharp
 * at any size.
 *   obra   building set-out in isometric: the drawing floats in, the total station shoots the prism at each
 *          corner, the stakes are driven, the string lines close, and the walls rise on the marks
 *   lotes  subdivision from above: the parcel on the aerial photo, its perimeter traced and measured, a dividing
 *          line cut, the two lots pulled apart with their areas, and the memorial typed, signed and stamped
 */

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t: number) => 1 - Math.pow(1 - t, 3)
const back = (t: number) => {
  const c = 1.9
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const fmt = (v: number, d = 2) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })
const MONO = `'Geist Mono', ui-monospace, monospace`
const SANS = `Archivo, system-ui, sans-serif`
const ORANGE = '#ff6a2b'

// ======================================================================================== OBRA
export const OBRA_DURATION = 16
export const OBRA_STEPS = [0, 3, 10.2, 11.6]

type V2 = [number, number]
const FOOT: V2[] = [
  [12, 9],
  [30, 9],
  [30, 17],
  [23, 17],
  [23, 25],
  [12, 25]
]
const STATION: V2 = [5, 5]

let speckle: CanvasPattern | null = null
const dirtPattern = (ctx: CanvasRenderingContext2D): CanvasPattern | string => {
  if (speckle) return speckle
  const c = document.createElement('canvas')
  c.width = c.height = 220
  const g = c.getContext('2d')!
  let s = 3
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = r() > 0.5 ? 'rgba(255,240,220,.16)' : 'rgba(40,20,10,.22)'
    g.fillRect(r() * 220, r() * 220, 1 + r() * 2.2, 1 + r() * 1.6)
  }
  speckle = ctx.createPattern(c, 'repeat')
  return speckle ?? 'transparent'
}

export function drawObra(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const C = 0.866
  const S = 0.5
  const k = Math.min((w * 1.02) / 66, (h * 0.98) / 42) * (1 + 0.07 * (t / OBRA_DURATION))
  const ox = w / 2 - 4 * C * k
  const oy = h * 0.5 - 17 * k
  const P = (x: number, y: number, z = 0): V2 => [ox + (x - y) * C * k, oy + (x + y) * S * k - z * k]
  const poly = (pts: V2[]) => {
    ctx.beginPath()
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.closePath()
  }
  const fs = Math.max(10, Math.min(13, w * 0.011))

  // sky-less dusk backdrop
  const bg = ctx.createRadialGradient(w / 2, h * 0.55, 0, w / 2, h * 0.55, Math.max(w, h) * 0.75)
  bg.addColorStop(0, '#26211b')
  bg.addColorStop(1, '#0c0b0a')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // the plot: grass around, cleared earth in the middle
  poly([P(-8, -8), P(48, -8), P(48, 40), P(-8, 40)])
  ctx.fillStyle = '#3a4228'
  ctx.fill()
  poly([P(0, 0), P(40, 0), P(40, 32), P(0, 32)])
  const dirt = ctx.createLinearGradient(...P(0, 0), ...P(40, 32))
  dirt.addColorStop(0, '#9a6a48')
  dirt.addColorStop(1, '#7d5236')
  ctx.fillStyle = dirt
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.fillStyle = dirtPattern(ctx)
  ctx.fillRect(0, 0, w, h)
  ctx.restore()
  // the plot's own reference grid, laid out on the ground every 4 m
  ctx.strokeStyle = 'rgba(255,230,200,.07)'
  ctx.lineWidth = 1
  for (let i = 0; i <= 40; i += 4) {
    ctx.beginPath()
    ctx.moveTo(...P(i, 0))
    ctx.lineTo(...P(i, 32))
    ctx.stroke()
  }
  for (let j = 0; j <= 32; j += 4) {
    ctx.beginPath()
    ctx.moveTo(...P(0, j))
    ctx.lineTo(...P(40, j))
    ctx.stroke()
  }

  // trees around the plot, with their shadows
  for (const [x, y, r] of [[-5, 10, 1.8], [-4.5, 24, 2.2], [44.5, 6, 1.9], [45, 20, 2.3], [18, -5, 1.7], [30, -4.5, 2], [20, 37, 2.1], [6, 36.5, 1.8], [44, 35, 1.9]]) {
    const [cx, cy] = P(x, y, 0)
    ctx.fillStyle = 'rgba(0,0,0,.35)'
    ctx.beginPath()
    ctx.ellipse(cx + r * k * 0.7, cy + r * k * 0.25, r * k * 1.1, r * k * 0.55, 0, 0, Math.PI * 2)
    ctx.fill()
    const [tx, ty] = P(x, y, r * 1.4)
    const g = ctx.createRadialGradient(tx - r * k * 0.35, ty - r * k * 0.4, r * k * 0.1, tx, ty, r * k)
    g.addColorStop(0, '#7f9a4a')
    g.addColorStop(0.6, '#4a6230')
    g.addColorStop(1, '#2a3a1c')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(tx, ty, r * k, 0, Math.PI * 2)
    ctx.fill()
  }
  // a pile of sand and a stack of blocks waiting for the walls
  {
    const [cx, cy] = P(36, 28)
    const g = ctx.createRadialGradient(cx - k, cy - k * 1.4, k * 0.2, cx, cy - k * 0.6, k * 2.4)
    g.addColorStop(0, '#e2c08a')
    g.addColorStop(1, '#9b7446')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(cx, cy - k * 0.5, k * 2.4, k * 1.3, 0, Math.PI, 0)
    ctx.ellipse(cx, cy - k * 0.5, k * 2.4, k * 0.9, 0, 0, Math.PI)
    ctx.fill()
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) {
        const bx = 34 + i * 1.1
        const by = 3 + j * 1.1
        const z = 0.5
        poly([P(bx, by, z), P(bx + 1, by, z), P(bx + 1, by + 1, z), P(bx, by + 1, z)])
        ctx.fillStyle = '#c4c0b6'
        ctx.fill()
        poly([P(bx, by + 1, 0), P(bx + 1, by + 1, 0), P(bx + 1, by + 1, z), P(bx, by + 1, z)])
        ctx.fillStyle = '#8e8a80'
        ctx.fill()
        poly([P(bx + 1, by, 0), P(bx + 1, by + 1, 0), P(bx + 1, by + 1, z), P(bx + 1, by, z)])
        ctx.fillStyle = '#a8a49a'
        ctx.fill()
      }
  }

  // 1. the drawing floats in above the plot and lays itself down
  const drawIn = seg(t, 0.3, 1.8)
  const drop = ease(seg(t, 1.9, 2.9))
  const zPlan = lerp(9, 0.02, drop)
  const planA = t < 10.6 ? 1 : 1 - seg(t, 10.6, 11.6) * 0.75
  if (drawIn > 0) {
    ctx.save()
    ctx.globalAlpha = planA
    // the sheet under the drawing
    if (drop < 1) {
      poly([P(9, 6, zPlan), P(33, 6, zPlan), P(33, 28, zPlan), P(9, 28, zPlan)])
      ctx.fillStyle = `rgba(80,170,255,${0.1 * (1 - drop)})`
      ctx.fill()
      ctx.strokeStyle = `rgba(127,211,255,${0.35 * (1 - drop)})`
      ctx.stroke()
    }
    const per: number[] = []
    let L = 0
    for (let i = 0; i < FOOT.length; i++) {
      const a = FOOT[i]
      const b = FOOT[(i + 1) % FOOT.length]
      per.push(L)
      L += Math.hypot(b[0] - a[0], b[1] - a[1])
    }
    const lim = L * drawIn
    ctx.strokeStyle = '#7fd3ff'
    ctx.lineWidth = 2
    ctx.shadowColor = '#7fd3ff'
    ctx.shadowBlur = 12
    ctx.setLineDash(drop >= 1 ? [6, 5] : [])
    ctx.beginPath()
    for (let i = 0; i < FOOT.length; i++) {
      const a = FOOT[i]
      const b = FOOT[(i + 1) % FOOT.length]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = clamp((lim - per[i]) / len)
      if (f <= 0) break
      ctx.moveTo(...P(a[0], a[1], zPlan))
      ctx.lineTo(...P(lerp(a[0], b[0], f), lerp(a[1], b[1], f), zPlan))
    }
    ctx.stroke()
    ctx.setLineDash([])
    ctx.shadowBlur = 0
    if (drawIn >= 1 && t < 10.6) {
      ctx.fillStyle = '#7fd3ff'
      ctx.font = `500 ${fs}px ${MONO}`
      ctx.textAlign = 'center'
      ctx.fillText('18,00 m', ...P(21, 7.4, zPlan))
      ctx.fillText('16,00 m', ...P(10.4, 17, zPlan))
      if (drop < 1) {
        const [tx, ty] = P(33, 6, zPlan)
        ctx.textAlign = 'left'
        ctx.fillText('PROJETO_CASA.DWG', tx + 10, ty - 6)
      }
    }
    ctx.restore()
  }

  // 3. string lines (gabarito) around the stakes, then the walls rise on them
  const strings = seg(t, 10.2, 11.4)
  const rise = ease(seg(t, 11.6, 14.2))
  const wallH = 3.2 * rise

  if (strings > 0) {
    ctx.save()
    ctx.strokeStyle = '#fff2d6'
    ctx.lineWidth = 1.2
    ctx.globalAlpha = 0.9 - rise * 0.5
    const n = FOOT.length * strings
    ctx.beginPath()
    for (let i = 0; i < Math.ceil(n); i++) {
      const a = FOOT[i]
      const b = FOOT[(i + 1) % FOOT.length]
      const f = clamp(n - i)
      ctx.moveTo(...P(a[0], a[1], 0.75))
      ctx.lineTo(...P(lerp(a[0], b[0], f), lerp(a[1], b[1], f), 0.75))
    }
    ctx.stroke()
    ctx.restore()
  }

  if (rise > 0) {
    // shadow on the ground
    ctx.save()
    poly(FOOT.map(([x, y]) => P(x + wallH * 0.55, y + wallH * 0.25)))
    ctx.fillStyle = 'rgba(0,0,0,.32)'
    ctx.fill()
    ctx.restore()
    const faces: { d: number; pts: V2[]; col: string }[] = []
    for (let i = 0; i < FOOT.length; i++) {
      const a = FOOT[i]
      const b = FOOT[(i + 1) % FOOT.length]
      const nx = b[1] - a[1]
      const ny = -(b[0] - a[0])
      if (nx + ny <= 0) continue
      faces.push({
        d: (a[0] + b[0] + a[1] + b[1]) / 2,
        pts: [P(a[0], a[1]), P(b[0], b[1]), P(b[0], b[1], wallH), P(a[0], a[1], wallH)],
        col: nx > 0 ? '#c9714f' : '#9c5539'
      })
    }
    faces.sort((p, q) => p.d - q.d)
    for (const f of faces) {
      poly(f.pts)
      ctx.fillStyle = f.col
      ctx.fill()
      // brick courses
      ctx.save()
      ctx.clip()
      ctx.strokeStyle = 'rgba(60,25,12,.28)'
      ctx.lineWidth = 1
      for (let z = 0.25; z < wallH; z += 0.25) {
        ctx.beginPath()
        const [p0, p1] = [f.pts[0], f.pts[1]]
        ctx.moveTo(p0[0], p0[1] - z * k)
        ctx.lineTo(p1[0], p1[1] - z * k)
        ctx.stroke()
      }
      ctx.restore()
    }
    poly(FOOT.map(([x, y]) => P(x, y, wallH)))
    ctx.fillStyle = '#e2d6c4'
    ctx.fill()
    poly(FOOT.map(([x, y]) => P(x + (x < 20 ? 0.4 : -0.4), y + (y < 20 ? 0.4 : -0.4), wallH)))
    ctx.fillStyle = '#5a4a3c'
    ctx.fill()
  }

  // 2. the total station and the prism
  const stIn = back(seg(t, 2.8, 3.3))
  const corner = (i: number) => 3.2 + i * 1.15
  let prism: V2 = [9, 4]
  let laser = 0
  let reading = -1
  for (let i = 0; i < FOOT.length; i++) {
    const t0 = corner(i)
    const from: V2 = i === 0 ? [9, 4] : FOOT[i - 1]
    if (t >= t0) {
      const m = ease(seg(t, t0, t0 + 0.45))
      prism = [lerp(from[0], FOOT[i][0], m) + 0.9, lerp(from[1], FOOT[i][1], m) + 0.9]
      laser = seg(t, t0 + 0.45, t0 + 0.55) * (1 - seg(t, t0 + 0.95, t0 + 1.1))
      reading = t < t0 + 1.15 ? i : -1
    }
  }
  if (t > corner(FOOT.length - 1) + 1.15) prism = [lerp(FOOT[5][0] + 0.9, 7, seg(t, 10.3, 11)), lerp(FOOT[5][1] + 0.9, 30, seg(t, 10.3, 11))]

  // stakes
  FOOT.forEach(([x, y], i) => {
    const land = corner(i) + 0.85
    if (t < land - 0.2) return
    const d = seg(t, land - 0.2, land)
    const z = (1 - d) * 4
    const [bx, by] = P(x, y, z)
    const [tx, ty] = P(x, y, z + 0.8)
    ctx.strokeStyle = '#e3b57a'
    ctx.lineWidth = Math.max(2.5, k * 0.28)
    ctx.beginPath()
    ctx.moveTo(bx, by)
    ctx.lineTo(tx, ty)
    ctx.stroke()
    ctx.fillStyle = ORANGE
    ctx.fillRect(tx - k * 0.2, ty - 2, k * 0.4, Math.max(3, k * 0.18))
    // dust ring as it lands
    const dust = seg(t, land, land + 0.6)
    if (dust > 0 && dust < 1) {
      const [cx, cy] = P(x, y)
      ctx.strokeStyle = `rgba(255,220,180,${0.7 * (1 - dust)})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.ellipse(cx, cy, k * (0.4 + dust * 2.4) * 1.22, k * (0.4 + dust * 2.4) * 0.71, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    if (d >= 1 && t < 10.6) {
      ctx.font = `600 ${fs}px ${MONO}`
      ctx.fillStyle = '#fff2d6'
      ctx.textAlign = 'center'
      ctx.fillText(`P${i + 1}`, tx, ty - 8)
    }
  })

  if (stIn > 0) {
    const [sx, sy] = STATION
    const z = 2.2
    const head = P(sx, sy, z * stIn + (1 - stIn) * 6)
    ctx.strokeStyle = '#d8d2c6'
    ctx.lineWidth = 2
    for (const [dx, dy] of [
      [-0.9, 0.3],
      [0.8, 0.5],
      [0.1, -0.9]
    ]) {
      ctx.beginPath()
      ctx.moveTo(...head)
      ctx.lineTo(...P(sx + dx, sy + dy, (1 - stIn) * 4.4))
      ctx.stroke()
    }
    const s = k * 0.9
    ctx.fillStyle = '#f2c230'
    ctx.beginPath()
    ctx.roundRect(head[0] - s / 2, head[1] - s * 1.2, s, s * 1.1, 3)
    ctx.fill()
    ctx.fillStyle = '#1b1b1b'
    ctx.fillRect(head[0] - s / 2, head[1] - s * 0.55, s, s * 0.2)
    const pp = P(prism[0], prism[1], 2.1)
    const ang = Math.atan2(pp[1] - head[1], pp[0] - head[0])
    ctx.strokeStyle = '#1b1b1b'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(head[0], head[1] - s * 0.7)
    ctx.lineTo(head[0] + Math.cos(ang) * s * 0.7, head[1] - s * 0.7 + Math.sin(ang) * s * 0.7)
    ctx.stroke()

    // prism pole
    const pb = P(prism[0], prism[1])
    ctx.strokeStyle = '#e8e2d6'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(...pb)
    ctx.lineTo(...pp)
    ctx.stroke()
    ctx.fillStyle = '#c7cdd2'
    ctx.beginPath()
    ctx.arc(pp[0], pp[1], Math.max(4, k * 0.3), 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = ORANGE
    ctx.beginPath()
    ctx.arc(pp[0], pp[1], Math.max(2, k * 0.15), 0, Math.PI * 2)
    ctx.fill()

    if (laser > 0) {
      const hx = head[0]
      const hy = head[1] - s * 0.7
      ctx.save()
      ctx.globalAlpha = laser
      ctx.strokeStyle = '#ff3b1f'
      ctx.lineWidth = 2
      ctx.shadowColor = '#ff3b1f'
      ctx.shadowBlur = 16
      ctx.beginPath()
      ctx.moveTo(hx, hy)
      ctx.lineTo(...pp)
      ctx.stroke()
      const f = (t * 2.6) % 1
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(lerp(hx, pp[0], f), lerp(hy, pp[1], f), 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(pp[0], pp[1], k * 0.6 * (1 + Math.sin(t * 20) * 0.2), 0, Math.PI * 2)
      ctx.strokeStyle = '#ff3b1f'
      ctx.stroke()
      ctx.restore()
    }
    if (reading >= 0 && laser > 0.2) {
      const [x, y] = FOOT[reading]
      const D = Math.hypot(x - sx, y - sy) + 0.0137 * (reading + 1)
      const Hz = (Math.atan2(y - sy, x - sx) * 180) / Math.PI + 45
      const deg = Math.floor(Hz)
      const min = Math.floor((Hz - deg) * 60)
      const txt = `Hz ${deg}°${String(min).padStart(2, '0')}'  D ${fmt(D, 3)} m`
      ctx.font = `500 ${fs}px ${MONO}`
      const tw = ctx.measureText(txt).width
      const bx = Math.min(w - tw - 24, pp[0] + 16)
      const by = pp[1] - 40
      ctx.fillStyle = 'rgba(12,12,12,.85)'
      ctx.beginPath()
      ctx.roundRect(bx, by, tw + 20, fs + 14, 6)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,106,43,.6)'
      ctx.stroke()
      ctx.fillStyle = '#fff2d6'
      ctx.textAlign = 'left'
      ctx.fillText(txt, bx + 10, by + fs + 4)
    }
  }

  // 4. the check
  const ok = seg(t, 14.3, 14.7)
  if (ok > 0) {
    const txt = 'LOCAÇÃO CONFERIDA · ERRO MÁX. 4 mm'
    ctx.font = `700 ${fs + 1}px ${MONO}`
    const tw = ctx.measureText(txt).width
    const bx = w / 2 - tw / 2 - 18
    const by = h * 0.1 + (1 - out(ok)) * 20
    ctx.globalAlpha = ok
    ctx.fillStyle = ORANGE
    ctx.beginPath()
    ctx.roundRect(bx, by, tw + 36, fs + 22, 999)
    ctx.fill()
    ctx.fillStyle = '#141414'
    ctx.textAlign = 'center'
    ctx.fillText(txt, w / 2, by + fs + 8)
    ctx.globalAlpha = 1
  }

  const fade = seg(t, OBRA_DURATION - 0.45, OBRA_DURATION) + (1 - seg(t, 0, 0.3))
  if (fade > 0) {
    ctx.fillStyle = `rgba(12,12,12,${clamp(fade)})`
    ctx.fillRect(0, 0, w, h)
  }
}

// ======================================================================================== LOTES
export const LOTES_DURATION = 16
export const LOTES_STEPS = [0, 1.4, 6, 9.6]

// the parcel in metres (x east, y south), and the dividing line between the midpoints of two sides
const PA: V2 = [20, 30]
const PB: V2 = [300, 10]
const PC: V2 = [325, 215]
const PD: V2 = [10, 232]
const PE: V2 = [lerp(PA[0], PB[0], 0.49), lerp(PA[1], PB[1], 0.49)]
const PF: V2 = [lerp(PD[0], PC[0], 0.53), lerp(PD[1], PC[1], 0.53)]
const area = (pts: V2[]) => Math.abs(pts.reduce((s, [x, y], i) => s + x * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * y, 0)) / 2
const dist = (a: V2, b: V2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const LOT_A: V2[] = [PA, PE, PF, PD]
const LOT_B: V2[] = [PE, PB, PC, PF]
const PARCEL: V2[] = [PA, PB, PC, PD]
const AREA_T = area(PARCEL)
const AREA_A = area(LOT_A)
const AREA_B = area(LOT_B)
const PERIM_A = LOT_A.reduce((s, p, i) => s + dist(p, LOT_A[(i + 1) % 4]), 0)
const azimuth = (a: V2, b: V2) => {
  let z = (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI
  if (z < 0) z += 360
  const d = Math.floor(z)
  return `${d}°${String(Math.floor((z - d) * 60)).padStart(2, '0')}'`
}
const E0 = 612020
const N0 = 7911990
const coord = ([x, y]: V2) => `E ${fmt(E0 + x)} e N ${fmt(N0 - y)}`

const MEMORIAL =
  `Inicia-se a descrição no vértice V1, de coordenadas ${coord(PA)}; deste, segue com azimute ${azimuth(PA, PE)} ` +
  `e distância de ${fmt(dist(PA, PE))} m até o vértice M-05; deste, segue com azimute ${azimuth(PE, PF)} e distância ` +
  `de ${fmt(dist(PE, PF))} m até o vértice M-06; deste, segue com azimute ${azimuth(PF, PD)} e distância de ` +
  `${fmt(dist(PF, PD))} m até o vértice V4; deste, segue até o vértice V1, ponto inicial da descrição deste perímetro.`

const wrap = (ctx: CanvasRenderingContext2D, text: string, maxW: number) => {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const test = line ? line + ' ' + word : word
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

export function drawLotes(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, photo?: HTMLImageElement) {
  const portrait = w / h < 1.05
  const fs = Math.max(10, Math.min(13, w * 0.0105))

  // the aerial photo, slowly pushing in
  ctx.fillStyle = '#121210'
  ctx.fillRect(0, 0, w, h)
  if (photo && photo.complete && photo.naturalWidth) {
    const z = 1 + 0.08 * (t / LOTES_DURATION)
    const sw = 1000 / z
    const sh = sw * (h / w)
    ctx.drawImage(photo, 380 + (1000 - sw) / 2, 120 + (1000 * (h / w) - sh) / 2, sw, sh, 0, 0, w, h)
  }
  const dim = 0.18 + 0.5 * ease(seg(t, 3.8, 6))
  ctx.fillStyle = `rgba(12,12,12,${dim})`
  ctx.fillRect(0, 0, w, h)
  // survey grid
  const grid = seg(t, 4, 6)
  if (grid > 0) {
    ctx.strokeStyle = `rgba(242,237,228,${0.07 * grid})`
    ctx.lineWidth = 1
    for (let x = (w % 48) / 2; x < w; x += 48) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = (h % 48) / 2; y < h; y += 48) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
  }

  // parcel placement
  const box = portrait ? { x: w * 0.1, y: h * 0.1, w: w * 0.8, h: h * 0.42 } : { x: w * 0.07, y: h * 0.14, w: w * 0.5, h: h * 0.72 }
  const sc = Math.min(box.w / 335, box.h / 240)
  const ox = box.x + (box.w - 335 * sc) / 2
  const oy = box.y + (box.h - 240 * sc) / 2
  const M = ([x, y]: V2, dx = 0): V2 => [ox + x * sc + dx, oy + y * sc]
  const poly = (pts: V2[], dx = 0) => {
    ctx.beginPath()
    pts.forEach((p, i) => (i ? ctx.lineTo(...M(p, dx)) : ctx.moveTo(...M(p, dx))))
    ctx.closePath()
  }

  // the lots fill and separate
  const split = ease(seg(t, 7.8, 9.2))
  const gap = split * Math.max(10, w * 0.014)
  if (split > 0) {
    poly(LOT_A, -gap)
    ctx.fillStyle = `rgba(255,106,43,${0.32 * split})`
    ctx.fill()
    ctx.strokeStyle = ORANGE
    ctx.lineWidth = 2.5
    ctx.stroke()
    poly(LOT_B, gap)
    ctx.fillStyle = `rgba(242,237,228,${0.2 * split})`
    ctx.fill()
    ctx.strokeStyle = '#f2ede4'
    ctx.stroke()
  }

  // the perimeter traced
  const trace = seg(t, 1.4, 3.8)
  if (trace > 0 && split < 1) {
    const L = PARCEL.reduce((s, p, i) => s + dist(p, PARCEL[(i + 1) % 4]), 0)
    let left = L * trace
    ctx.save()
    ctx.globalAlpha = 1 - split
    ctx.strokeStyle = ORANGE
    ctx.lineWidth = 2.5
    ctx.shadowColor = ORANGE
    ctx.shadowBlur = 14
    ctx.setLineDash(trace >= 1 ? [10, 6] : [])
    ctx.lineDashOffset = -t * 30
    ctx.beginPath()
    ctx.moveTo(...M(PA))
    for (let i = 0; i < 4 && left > 0; i++) {
      const a = PARCEL[i]
      const b = PARCEL[(i + 1) % 4]
      const f = Math.min(1, left / dist(a, b))
      ctx.lineTo(...M([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]))
      left -= dist(a, b)
    }
    ctx.stroke()
    ctx.restore()
  }
  // vertices
  PARCEL.forEach((p, i) => {
    const at = 1.4 + (i / 4) * 2.4
    const s = back(seg(t, at, at + 0.35))
    if (s <= 0) return
    const dx = i === 0 || i === 3 ? -gap : gap
    const [x, y] = M(p, dx)
    ctx.fillStyle = '#141414'
    ctx.strokeStyle = '#fff2d6'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(x, y, 7 * s, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = ORANGE
    ctx.beginPath()
    ctx.arc(x, y, 3 * s, 0, Math.PI * 2)
    ctx.fill()
    ctx.font = `600 ${fs}px ${MONO}`
    ctx.fillStyle = '#fff2d6'
    ctx.textAlign = 'center'
    ctx.fillText(`V${i + 1}`, x, y + (p[1] < 100 ? -14 : 24))
  })

  // side lengths count up
  const measure = seg(t, 3.8, 5)
  if (measure > 0 && split < 1) {
    ctx.save()
    ctx.globalAlpha = 1 - split
    ctx.font = `500 ${fs}px ${MONO}`
    ctx.textAlign = 'center'
    PARCEL.forEach((a, i) => {
      const b = PARCEL[(i + 1) % 4]
      const f = out(seg(t, 3.8 + i * 0.18, 4.8 + i * 0.18))
      if (f <= 0) return
      const mx = (a[0] + b[0]) / 2
      const my = (a[1] + b[1]) / 2
      const nx = (b[1] - a[1]) / dist(a, b)
      const ny = -(b[0] - a[0]) / dist(a, b)
      const [x, y] = M([mx + nx * 16 + (i === 0 ? -50 : 0), my + ny * 16])
      const txt = `${fmt(dist(a, b) * f)} m`
      const tw = ctx.measureText(txt).width
      ctx.fillStyle = 'rgba(12,12,12,.8)'
      ctx.beginPath()
      ctx.roundRect(x - tw / 2 - 8, y - fs, tw + 16, fs + 10, 4)
      ctx.fill()
      ctx.fillStyle = '#fff2d6'
      ctx.fillText(txt, x, y + 1)
    })
    // total area
    const fa = out(seg(t, 4.4, 5.8))
    const [cx, cy] = M([165, 120])
    ctx.font = `800 ${Math.max(22, Math.min(46, w * 0.034))}px ${SANS}`
    ctx.fillStyle = '#fff2d6'
    ctx.globalAlpha = seg(t, 4.4, 4.7) * (1 - seg(t, 6.6, 7.6))
    ctx.fillText(`${fmt((AREA_T * fa) / 10000)} ha`, cx, cy + 8)
    ctx.font = `500 ${fs}px ${MONO}`
    ctx.fillText('ÁREA TOTAL DA MATRÍCULA', cx, cy - Math.max(22, w * 0.03))
    ctx.restore()
  }

  // the dividing line, cut like a laser
  const cut = seg(t, 6, 7.4)
  if (cut > 0) {
    const [ex, ey] = M(PE)
    const [fx, fy] = M(PF)
    const x = lerp(ex, fx, ease(cut))
    const y = lerp(ey, fy, ease(cut))
    ctx.save()
    ctx.globalAlpha = 1 - split
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2.5
    ctx.shadowColor = '#ff3b1f'
    ctx.shadowBlur = 22
    ctx.beginPath()
    ctx.moveTo(ex, ey)
    ctx.lineTo(x, y)
    ctx.stroke()
    if (cut < 1) {
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
      // sparks
      for (let i = 0; i < 8; i++) {
        const a = t * 13 + i * 0.8
        const r = 6 + ((t * 90 + i * 9) % 22)
        ctx.fillStyle = `rgba(255,${120 + i * 15},60,${1 - r / 28})`
        ctx.fillRect(x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2)
      }
    }
    ctx.restore()
    // the two new marks
    ;[
      [PE, 'M-05', 6.1],
      [PF, 'M-06', 7.3]
    ].forEach(([p, label, at]) => {
      const s = back(seg(t, at as number, (at as number) + 0.35))
      if (s <= 0) return
      const [mx, my] = M(p as V2)
      ctx.fillStyle = ORANGE
      ctx.beginPath()
      ctx.arc(mx, my, 6 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.font = `700 ${fs}px ${MONO}`
      ctx.fillStyle = '#fff2d6'
      ctx.textAlign = 'center'
      ctx.fillText(label as string, mx, my + ((p as V2)[1] < 100 ? -14 : 24))
    })
  }

  // each lot's area
  if (split > 0) {
    const fa = out(seg(t, 8.2, 9.6))
    const big = Math.max(18, Math.min(36, w * 0.026))
    ;[
      [LOT_A, AREA_A, 'LOTE A', -gap, '#ffb08a'],
      [LOT_B, AREA_B, 'LOTE B', gap, '#f2ede4']
    ].forEach(([pts, ar, name, dx, col]) => {
      const c = (pts as V2[]).reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4] as V2, [0, 0] as V2)
      const [x, y] = M(c, dx as number)
      ctx.globalAlpha = split
      ctx.textAlign = 'center'
      ctx.font = `600 ${fs}px ${MONO}`
      ctx.fillStyle = col as string
      ctx.fillText(name as string, x, y - big * 0.8)
      ctx.font = `800 ${big}px ${SANS}`
      ctx.fillStyle = '#fff2d6'
      ctx.fillText(`${fmt(((ar as number) * fa) / 10000)} ha`, x, y + big * 0.35)
      ctx.globalAlpha = 1
    })
  }

  // the memorial, typed, signed, stamped
  const doc = out(seg(t, 9.6, 10.3))
  if (doc > 0) {
    const dw = portrait ? w * 0.86 : Math.min(w * 0.36, 440)
    const dh = portrait ? h * 0.4 : h * 0.66
    const dx = portrait ? (w - dw) / 2 : w * 0.6 + (1 - doc) * (w * 0.45)
    const dy = portrait ? h * 0.56 + (1 - doc) * h * 0.5 : (h - dh) / 2
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,.5)'
    ctx.shadowBlur = 40
    ctx.shadowOffsetY = 18
    ctx.fillStyle = '#f5f1e8'
    ctx.beginPath()
    ctx.roundRect(dx, dy, dw, dh, 10)
    ctx.fill()
    ctx.restore()
    const pad = Math.max(14, dw * 0.07)
    let y = dy + pad + fs
    ctx.textAlign = 'left'
    ctx.fillStyle = '#141414'
    ctx.font = `800 ${fs + 4}px ${SANS}`
    ctx.fillText('MEMORIAL DESCRITIVO', dx + pad, y)
    y += fs + 10
    ctx.font = `500 ${fs - 1}px ${MONO}`
    ctx.fillStyle = '#6b655c'
    ctx.fillText('Lote A · Fazenda Boa Vista', dx + pad, y)
    y += fs + 4
    ctx.fillText(`Área ${fmt(AREA_A / 10000, 4)} ha · Perímetro ${fmt(PERIM_A)} m`, dx + pad, y)
    y += 10
    ctx.fillStyle = ORANGE
    ctx.fillRect(dx + pad, y, dw - pad * 2, 2)
    y += fs + 12
    const typed = Math.floor(MEMORIAL.length * seg(t, 10.3, 13.1))
    ctx.font = `400 ${fs}px Inter, system-ui, sans-serif`
    ctx.fillStyle = '#2a2620'
    const lines = wrap(ctx, MEMORIAL, dw - pad * 2)
    let n = 0
    const lh = fs * 1.5
    const maxLines = Math.floor((dy + dh - pad * 2 - fs * 3 - y) / lh)
    for (const line of lines.slice(0, Math.max(1, maxLines))) {
      const take = Math.max(0, Math.min(line.length, typed - n))
      if (take > 0) ctx.fillText(line.slice(0, take), dx + pad, y)
      n += line.length + 1
      y += lh
    }
    if (typed < MEMORIAL.length && Math.sin(t * 18) > 0) ctx.fillRect(dx + pad, y - lh + 2, 7, 2)
    // signature
    const sy = dy + dh - pad - fs
    ctx.strokeStyle = '#2a2620'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(dx + pad, sy - fs - 4)
    ctx.lineTo(dx + pad + dw * 0.45, sy - fs - 4)
    ctx.stroke()
    const sig = seg(t, 12.9, 13.4)
    if (sig > 0) {
      ctx.strokeStyle = '#1d3f8a'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      for (let i = 0; i <= 40 * sig; i++) {
        const u = i / 40
        const x = dx + pad + 6 + u * dw * 0.38
        const yy = sy - fs - 10 - Math.sin(u * 19) * 6 * (1 - u * 0.5) - Math.sin(u * 5) * 4
        if (i) ctx.lineTo(x, yy)
        else ctx.moveTo(x, yy)
      }
      ctx.stroke()
    }
    ctx.font = `500 ${fs - 2}px ${MONO}`
    ctx.fillStyle = '#6b655c'
    ctx.fillText('Responsável técnico · ART registrada', dx + pad, sy)

    const st = seg(t, 13.4, 13.75)
    if (st > 0) {
      const scale = lerp(2.6, 1, out(st))
      const cx = dx + dw * 0.7
      const cy = dy + dh * 0.72
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-0.16)
      ctx.scale(scale, scale)
      ctx.globalAlpha = Math.min(1, st * 2) * 0.92
      const sw = Math.min(dw * 0.5, 190)
      ctx.strokeStyle = '#d4361b'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.roundRect(-sw / 2, -28, sw, 56, 6)
      ctx.stroke()
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(-sw / 2 + 5, -23, sw - 10, 46, 4)
      ctx.stroke()
      ctx.fillStyle = '#d4361b'
      ctx.textAlign = 'center'
      ctx.font = `800 ${Math.min(20, sw * 0.12)}px ${SANS}`
      ctx.fillText('REGISTRADO', 0, 2)
      ctx.font = `600 ${Math.min(9, sw * 0.055)}px ${MONO}`
      ctx.fillText('CARTÓRIO DE IMÓVEIS', 0, 16)
      ctx.restore()
    }
    // the page shakes as the stamp lands
  }

  ctx.textAlign = 'left'
  if (t < 9.6) {
    ctx.font = `600 ${fs}px ${MONO}`
    ctx.fillStyle = 'rgba(255,242,214,.85)'
    const label = t < 6 ? 'MATRÍCULA 18.204 · ÁREA A DIVIDIR' : t < 7.8 ? 'LINHA DE DIVISÃO · M-05 → M-06' : 'DESMEMBRAMENTO EM 2 LOTES'
    ctx.fillText(label, 20, h - 64)
  }

  const fade = seg(t, LOTES_DURATION - 0.45, LOTES_DURATION) + (1 - seg(t, 0, 0.3))
  if (fade > 0) {
    ctx.fillStyle = `rgba(12,12,12,${clamp(fade)})`
    ctx.fillRect(0, 0, w, h)
  }
}

export const shakeAt = (t: number) => {
  const s = seg(t, 13.6, 13.95)
  return s > 0 && s < 1 ? Math.sin(s * 40) * 6 * (1 - s) : 0
}
