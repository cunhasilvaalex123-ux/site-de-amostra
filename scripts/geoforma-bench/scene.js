/**
 * GEOFORMA bench: a knolling layout of survey equipment, modelled from primitives and rendered with one
 * fixed camera. The whole bench is rendered once as the board photo, then every instrument is rendered
 * alone on a transparent background through the same camera, so each cut-out lands exactly on its own
 * pixels in the photo. Boxes are measured from the cut-outs' alpha, in percent of the frame.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const W = 1600
const H = 1066
const SCALE = 2 // cut-outs are cropped from a 2x render

const ACCENT = '#FF814D'

/* ---------------------------------------------------------------- helpers */

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

const noise = (x, y) => {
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

const fbm = (x, y, oct = 5) => {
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

const canvasTexture = (w, h, draw, srgb = true) => {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(canvas)
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 16
  return tex
}

const std = (color, rough = 0.5, metal = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra })

const glass = (color = '#7cc4e0') =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.04,
    metalness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.6
  })

const M = {
  shell: std('#e4e5e1', 0.38, 0.02),
  shellWarm: std('#ece9e2', 0.42, 0.02),
  graphite: std('#2b2d31', 0.48, 0.15),
  black: std('#17181a', 0.55, 0.1),
  rubber: std('#1f2022', 0.85, 0),
  accent: std(ACCENT, 0.42, 0.05),
  alu: std('#b8bcc1', 0.32, 0.85),
  steel: std('#6f747a', 0.3, 0.9),
  spaceGrey: std('#5c6067', 0.34, 0.7)
}

const rbox = (w, h, d, r, mat, seg = 4) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2) * 0.999), mat)

const cyl = (rt, rb, h, mat, seg = 48) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat)

const at = (mesh, x, y, z) => {
  mesh.position.set(x, y, z)
  return mesh
}

// A flat textured decal lying on a surface facing up
const decal = (w, d, tex, y, opts = {}) => {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: opts.rough ?? 0.35, metalness: 0, emissive: opts.emissive ? '#ffffff' : '#000000', emissiveMap: opts.emissive ? tex : null, emissiveIntensity: opts.emissive ?? 0 })
  )
  m.rotation.x = -Math.PI / 2
  m.position.y = y
  return m
}

// A decal on a vertical face pointing towards +z
const faceDecal = (w, h, tex, opts = {}) =>
  new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.3, emissive: opts.emissive ? '#ffffff' : '#000000', emissiveMap: opts.emissive ? tex : null, emissiveIntensity: opts.emissive ?? 0 })
  )

/* ---------------------------------------------------------------- textures */

const contourMap = (ctx, w, h, { bg = '#0f1720', line = 'rgba(255,129,77,0.85)', minor = 'rgba(120,200,230,0.35)', seed = 1, scale = 3 } = {}) => {
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)
  const f = (x, y) => fbm((x / w) * scale + seed, (y / h) * scale * (h / w) + seed * 2, 4)
  const step = 2
  const img = ctx.getImageData(0, 0, w, h)
  const levels = 14
  for (let y = 0; y < h - step; y += step) {
    for (let x = 0; x < w - step; x += step) {
      const a = Math.floor(f(x, y) * levels)
      const b = Math.floor(f(x + step, y) * levels)
      const c = Math.floor(f(x, y + step) * levels)
      if (a !== b || a !== c) {
        const major = Math.max(a, b, c) % 5 === 0
        const col = major ? [255, 129, 77, 230] : [120, 200, 230, 110]
        for (let dy = 0; dy < step; dy++)
          for (let dx = 0; dx < step; dx++) {
            const i = ((y + dy) * w + x + dx) * 4
            img.data[i] = col[0]
            img.data[i + 1] = col[1]
            img.data[i + 2] = col[2]
            img.data[i + 3] = 255
          }
      }
    }
  }
  ctx.putImageData(img, 0, 0)
  void line
  void minor
}

const TEX = {}

const buildTextures = () => {
  // Dark oak workbench: planks running left to right, with grain, pores and wear
  TEX.wood = canvasTexture(2048, 1400, (ctx, w, h) => {
    const img = ctx.createImageData(w, h)
    const plank = 150
    for (let y = 0; y < h; y++) {
      const p = Math.floor(y / plank)
      const py = (y % plank) / plank
      const tone = 0.82 + hash(p, 3) * 0.3
      const offset = hash(p, 7) * 1000
      for (let x = 0; x < w; x++) {
        const g = fbm((x + offset) / 420, y / 26, 4)
        const grain = Math.sin((y / 3.1) + g * 14 + Math.sin((x + offset) / 300) * 2) * 0.5 + 0.5
        const fine = fbm((x + offset) / 18, y / 1.6, 2)
        let v = (0.55 + grain * 0.22 + fine * 0.18) * tone
        // plank seams
        if (py < 0.012 || py > 0.988) v *= 0.35
        // end joints
        const joint = ((x + hash(p, 11) * w) % 1100) < 3
        if (joint) v *= 0.45
        const i = (y * w + x) * 4
        img.data[i] = Math.min(255, 70 * v + 8)
        img.data[i + 1] = Math.min(255, 50 * v + 6)
        img.data[i + 2] = Math.min(255, 36 * v + 5)
        img.data[i + 3] = 255
      }
    }
    ctx.putImageData(img, 0, 0)
    // soft wear vignette
    const grd = ctx.createRadialGradient(w * 0.45, h * 0.45, h * 0.2, w * 0.5, h * 0.5, w * 0.7)
    grd.addColorStop(0, 'rgba(255,220,180,0.05)')
    grd.addColorStop(1, 'rgba(0,0,0,0.35)')
    ctx.fillStyle = grd
    ctx.fillRect(0, 0, w, h)
  })

  // A printed survey sheet lying under the instruments
  TEX.sheet = canvasTexture(1400, 1000, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    const f = (x, y) => fbm((x / w) * 2.6 + 4.2, (y / h) * 1.9 + 1.3, 4)
    const levels = 22
    const img = ctx.getImageData(0, 0, w, h)
    for (let y = 0; y < h - 1; y++)
      for (let x = 0; x < w - 1; x++) {
        const a = Math.floor(f(x, y) * levels)
        if (a !== Math.floor(f(x + 1, y) * levels) || a !== Math.floor(f(x, y + 1) * levels)) {
          const major = a % 5 === 0
          const i = (y * w + x) * 4
          const c = major ? [176, 92, 52] : [150, 128, 98]
          img.data[i] = c[0]
          img.data[i + 1] = c[1]
          img.data[i + 2] = c[2]
        }
      }
    ctx.putImageData(img, 0, 0)
    ctx.strokeStyle = 'rgba(60,60,60,0.18)'
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 100) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y < h; y += 100) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    // a surveyed boundary
    ctx.strokeStyle = '#c0392b'
    ctx.lineWidth = 4
    ctx.setLineDash([18, 10])
    ctx.beginPath()
    const pts = [[260, 230], [930, 170], [1120, 560], [760, 820], [330, 700]]
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.closePath()
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#c0392b'
    pts.forEach(([x, y], i) => {
      ctx.beginPath()
      ctx.arc(x, y, 9, 0, Math.PI * 2)
      ctx.fill()
      ctx.font = '22px "Geist Mono"'
      ctx.fillText(`M${i + 1}`, x + 14, y - 10)
    })
    // title block
    ctx.strokeStyle = '#3a3a3a'
    ctx.lineWidth = 3
    ctx.strokeRect(20, 20, w - 40, h - 40)
    ctx.fillStyle = 'rgba(236,230,214,0.92)'
    ctx.fillRect(w - 420, h - 170, 400, 150)
    ctx.strokeRect(w - 420, h - 170, 400, 150)
    ctx.fillStyle = '#2a2a2a'
    ctx.font = '800 44px "Archivo"'
    ctx.fillText('GEOFORMA', w - 395, h - 112)
    ctx.font = '19px "Geist Mono"'
    ctx.fillText('PLANTA TOPOGRÁFICA · 1:500', w - 395, h - 76)
    ctx.fillText('SIRGAS 2000 · UTM 23S', w - 395, h - 46)
  })

  TEX.stationScreen = canvasTexture(520, 220, (ctx, w, h) => {
    ctx.fillStyle = '#0b0f14'
    ctx.fillRect(0, 0, w, h)
    const scr = ctx.createLinearGradient(0, 0, 0, h)
    scr.addColorStop(0, '#9fc6d8')
    scr.addColorStop(1, '#6f9db3')
    ctx.fillStyle = scr
    ctx.fillRect(14, 14, 250, h - 28)
    ctx.fillStyle = '#0e2230'
    ctx.font = '22px "Geist Mono"'
    ctx.fillText('Hz 127°34\'18"', 26, 52)
    ctx.fillText('V   88°02\'41"', 26, 86)
    ctx.fillText('SD  248.316 m', 26, 120)
    ctx.fillText('PT  M-04', 26, 154)
    ctx.fillStyle = '#20242a'
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 5; c++) {
        ctx.fillStyle = c === 4 && r === 3 ? ACCENT : '#262a31'
        ctx.beginPath()
        ctx.roundRect(284 + c * 45, 22 + r * 46, 38, 38, 6)
        ctx.fill()
      }
  })

  TEX.collectorScreen = canvasTexture(340, 460, (ctx, w, h) => {
    contourMap(ctx, w, h, { seed: 3.3, scale: 2.2 })
    ctx.fillStyle = 'rgba(10,14,20,0.9)'
    ctx.fillRect(0, 0, w, 52)
    ctx.fillStyle = '#ffffff'
    ctx.font = '800 26px "Archivo"'
    ctx.fillText('GEOFORMA', 16, 35)
    ctx.fillStyle = ACCENT
    ctx.beginPath()
    ctx.arc(w - 26, 26, 8, 0, Math.PI * 2)
    ctx.fill()
    // stake-out crosshair
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(w * 0.55, h * 0.48, 26, 0, Math.PI * 2)
    ctx.moveTo(w * 0.55 - 40, h * 0.48)
    ctx.lineTo(w * 0.55 + 40, h * 0.48)
    ctx.moveTo(w * 0.55, h * 0.48 - 40)
    ctx.lineTo(w * 0.55, h * 0.48 + 40)
    ctx.stroke()
    ctx.fillStyle = 'rgba(10,14,20,0.9)'
    ctx.fillRect(0, h - 96, w, 96)
    ctx.fillStyle = '#d9f1ff'
    ctx.font = '20px "Geist Mono"'
    ctx.fillText('N 7.394.218,52', 16, h - 60)
    ctx.fillText('E   312.884,07', 16, h - 30)
    ctx.fillStyle = '#5fd38a'
    ctx.fillText('FIX', w - 62, h - 30)
  })

  TEX.keypad = canvasTexture(340, 300, (ctx, w, h) => {
    ctx.fillStyle = '#16171a'
    ctx.fillRect(0, 0, w, h)
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = r === 0 && c === 3 ? ACCENT : '#2e3138'
        ctx.beginPath()
        ctx.roundRect(18 + c * 80, 14 + r * 56, 64, 44, 10)
        ctx.fill()
        ctx.fillStyle = '#c9ced6'
        ctx.font = '20px "Geist Mono"'
        ctx.fillText('123456789*0#ABCDEFGH'[r * 4 + c], 44 + c * 80, 44 + r * 56)
      }
  })

  TEX.laptopScreen = canvasTexture(1000, 660, (ctx, w, h) => {
    contourMap(ctx, w, h, { seed: 7.1, scale: 3.4 })
    // a sparse point cloud over the terrain
    for (let i = 0; i < 900; i++) {
      const x = hash(i, 1) * w
      const y = 70 + hash(i, 2) * (h - 70)
      ctx.fillStyle = `rgba(255,255,255,${0.25 + hash(i, 3) * 0.5})`
      ctx.fillRect(x, y, 2, 2)
    }
    ctx.fillStyle = 'rgba(8,11,16,0.94)'
    ctx.fillRect(0, 0, w, 64)
    ctx.fillRect(0, 64, 190, h - 64)
    ctx.fillStyle = '#ffffff'
    ctx.font = '800 34px "Archivo"'
    ctx.fillText('GEOFORMA', 24, 44)
    ctx.fillStyle = ACCENT
    ctx.fillRect(220, 22, 120, 22)
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.fillRect(360, 22, 120, 22)
    ctx.fillRect(500, 22, 120, 22)
    ctx.font = '17px "Geist Mono"'
    ;['Nuvem de pontos', 'Curvas de nível', 'MDT', 'Perímetro', 'Ortomosaico', 'Exportar DXF'].forEach((t, i) => {
      ctx.fillStyle = i === 1 ? ACCENT : 'rgba(255,255,255,0.7)'
      ctx.fillText(t, 22, 116 + i * 40)
    })
  })

  TEX.keyboard = canvasTexture(900, 560, (ctx, w, h) => {
    ctx.fillStyle = '#4b4f56'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1d1f23'
    const rows = [14, 14, 13, 12, 11]
    rows.forEach((n, r) => {
      const kw = (w - 80) / 14.4
      for (let c = 0; c < n; c++) {
        ctx.beginPath()
        ctx.roundRect(40 + c * kw * (14 / n), 30 + r * 52, kw * (14 / n) - 8, 44, 6)
        ctx.fill()
      }
    })
    ctx.beginPath()
    ctx.roundRect(40 + 3.2 * 58, 30 + 5 * 52, 320, 44, 6)
    ctx.fill()
    ctx.fillStyle = '#555a62'
    ctx.beginPath()
    ctx.roundRect(w / 2 - 170, h - 210 + 0, 340, 190, 14)
    ctx.fill()
  })

  // A telescopic levelling staff: E-pattern blocks every 5 cm, alternating black and red per metre
  TEX.staff = canvasTexture(160, 2400, (ctx, w, h) => {
    ctx.fillStyle = '#f3f0e7'
    ctx.fillRect(0, 0, w, h)
    const cm = h / 95
    for (let i = 0; i < 95; i += 10) {
      const metre = Math.floor(i / 100)
      const col = metre % 2 === 0 ? '#121212' : '#c0261e'
      ctx.fillStyle = col
      const y = h - (i + 10) * cm
      // E shape: spine and three bars
      ctx.fillRect(w * 0.12, y + cm * 0.0, w * 0.12, cm * 5)
      for (let b = 0; b < 3; b++) ctx.fillRect(w * 0.12, y + b * cm * 2, w * 0.38, cm * 1)
      ctx.fillStyle = '#c0261e'
      ctx.font = `700 ${cm * 3.2}px "Archivo"`
      ctx.save()
      ctx.translate(w * 0.62, y + cm * 4.4)
      ctx.fillText(String((i / 10) | 0), 0, 0)
      ctx.restore()
      ctx.fillStyle = '#121212'
      for (let k = 0; k < 10; k++) if (k % 2 === 0) ctx.fillRect(w * 0.88, y + k * cm, w * 0.08, cm)
    }
    // section joints of the telescopic staff
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.fillRect(0, h * 0.33, w, 4)
    ctx.fillRect(0, h * 0.66, w, 4)
  })

  TEX.target = canvasTexture(400, 400, (ctx, w, h) => {
    ctx.fillStyle = '#121212'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = ACCENT
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(w / 2, h / 2)
    ctx.lineTo(w, 0)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(0, h)
    ctx.lineTo(w / 2, h / 2)
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()
  })

  TEX.prismFacets = canvasTexture(512, 512, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.4, h * 0.35, 10, w / 2, h / 2, w / 2)
    g.addColorStop(0, '#d9f4ff')
    g.addColorStop(0.5, '#4f9fc4')
    g.addColorStop(1, '#173a52')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'
    ctx.lineWidth = 6
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(w / 2, h / 2)
      ctx.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * h)
      ctx.stroke()
    }
  })

  TEX.domeLogo = canvasTexture(512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w * 0.36, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#f2f2f2'
    ctx.font = '800 64px "Archivo"'
    ctx.textAlign = 'center'
    ctx.fillText('GEOFORMA', w / 2, h / 2 + 18)
    ctx.fillStyle = ACCENT
    ctx.font = '26px "Geist Mono"'
    ctx.fillText('GNSS · RTK', w / 2, h / 2 + 64)
  })

  TEX.droneLogo = canvasTexture(512, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#e8e8e8'
    ctx.font = '800 84px "Archivo"'
    ctx.textAlign = 'center'
    ctx.fillText('GEOFORMA', w / 2, h / 2 + 28)
  })
}

/* ---------------------------------------------------------------- instruments */

// Total station: tribrach, alidade with twin standards, telescope, carrying handle and keypads
const totalStation = () => {
  const g = new THREE.Group()
  g.add(at(cyl(0.075, 0.085, 0.026, M.black), 0, 0.013, 0))
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    g.add(at(cyl(0.016, 0.016, 0.03, M.graphite, 24), Math.cos(a) * 0.072, 0.02, Math.sin(a) * 0.072))
  }
  g.add(at(cyl(0.06, 0.066, 0.018, M.steel), 0, 0.034, 0))
  g.add(at(rbox(0.18, 0.07, 0.15, 0.016, M.shell), 0, 0.078, 0))
  const scr = faceDecal(0.15, 0.062, TEX.stationScreen, { emissive: 0.25 })
  scr.position.set(0, 0.078, 0.0755)
  g.add(scr)
  const scrBack = faceDecal(0.15, 0.062, TEX.stationScreen, { emissive: 0.25 })
  scrBack.position.set(0, 0.078, -0.0755)
  scrBack.rotation.y = Math.PI
  g.add(scrBack)
  for (const s of [-1, 1]) {
    g.add(at(rbox(0.046, 0.17, 0.115, 0.014, M.shell), s * 0.067, 0.195, 0))
    const plate = rbox(0.006, 0.11, 0.085, 0.003, M.accent)
    g.add(at(plate, s * 0.0915, 0.195, 0))
    g.add(at(cyl(0.022, 0.022, 0.012, M.graphite).rotateZ(Math.PI / 2), s * 0.096, 0.215, 0))
  }
  const tele = cyl(0.033, 0.036, 0.18, M.graphite).rotateX(Math.PI / 2)
  g.add(at(tele, 0, 0.215, 0))
  g.add(at(cyl(0.028, 0.028, 0.004, glass()).rotateX(Math.PI / 2), 0, 0.215, 0.091))
  g.add(at(cyl(0.017, 0.02, 0.03, M.black).rotateX(Math.PI / 2), 0, 0.215, -0.104))
  // carrying handle
  for (const s of [-1, 1]) g.add(at(rbox(0.026, 0.04, 0.026, 0.008, M.black), s * 0.067, 0.298, 0))
  g.add(at(rbox(0.17, 0.022, 0.034, 0.01, M.black), 0, 0.322, 0))
  g.add(at(rbox(0.11, 0.004, 0.012, 0.002, M.accent), 0, 0.334, 0))
  return g
}

// Theodolite: graphite body with the vertical circle housing on one side and an optical sight on top
const theodolite = () => {
  const g = new THREE.Group()
  g.add(at(cyl(0.062, 0.07, 0.022, M.black), 0, 0.011, 0))
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 1.2
    g.add(at(cyl(0.013, 0.013, 0.026, M.steel, 24), Math.cos(a) * 0.06, 0.018, Math.sin(a) * 0.06))
  }
  g.add(at(cyl(0.056, 0.058, 0.03, M.alu), 0, 0.037, 0))
  g.add(at(rbox(0.13, 0.05, 0.11, 0.012, std('#3c4a46', 0.45, 0.2)), 0, 0.075, 0))
  for (const s of [-1, 1]) g.add(at(rbox(0.03, 0.13, 0.08, 0.01, std('#3c4a46', 0.45, 0.2)), s * 0.05, 0.155, 0))
  const circle = cyl(0.058, 0.058, 0.026, std('#2e3a37', 0.4, 0.3)).rotateZ(Math.PI / 2)
  g.add(at(circle, 0.078, 0.17, 0))
  g.add(at(cyl(0.04, 0.04, 0.004, M.alu).rotateZ(Math.PI / 2), 0.092, 0.17, 0))
  g.add(at(cyl(0.024, 0.027, 0.15, M.black).rotateX(Math.PI / 2), 0, 0.17, 0))
  g.add(at(cyl(0.021, 0.021, 0.004, glass()).rotateX(Math.PI / 2), 0, 0.17, 0.076))
  g.add(at(rbox(0.012, 0.012, 0.09, 0.004, M.alu), 0, 0.2, 0))
  g.add(at(rbox(0.016, 0.01, 0.016, 0.003, M.accent), 0, 0.208, 0.03))
  return g
}

// GNSS / RTK receiver: lathed dome with an accent band, LEDs and the logo on top
const gnss = () => {
  const g = new THREE.Group()
  g.add(at(cyl(0.092, 0.09, 0.034, M.accent, 64), 0, 0.017, 0))
  const pts = [
    [0.0, 0.0],
    [0.092, 0.0],
    [0.093, 0.012],
    [0.088, 0.03],
    [0.075, 0.048],
    [0.055, 0.062],
    [0.03, 0.07],
    [0.0, 0.072]
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const dome = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), std('#2a2c30', 0.32, 0.1))
  dome.position.y = 0.034
  g.add(dome)
  const logo = decal(0.11, 0.11, TEX.domeLogo, 0.1075)
  g.add(logo)
  for (let i = 0; i < 3; i++) {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.004, 16, 12), std(['#5fd38a', '#ffcf5a', '#61b5ff'][i], 0.3, 0, { emissive: ['#5fd38a', '#ffcf5a', '#61b5ff'][i], emissiveIntensity: 1.4 }))
    led.position.set(-0.016 + i * 0.016, 0.022, 0.091)
    g.add(led)
  }
  return g
}

// Field data collector: rugged handheld with map screen, keypad and accent bumpers
const collector = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.088, 0.026, 0.235, 0.012, M.graphite), 0, 0.013, 0))
  for (const s of [-1, 1]) g.add(at(rbox(0.096, 0.032, 0.04, 0.012, M.accent), 0, 0.016, s * 0.103))
  g.add(at(rbox(0.074, 0.003, 0.098, 0.006, M.black), 0, 0.0265, -0.035))
  g.add(decal(0.066, 0.09, TEX.collectorScreen, 0.0285, { emissive: 0.55 }))
  g.children.at(-1).position.z = -0.035
  g.add(decal(0.07, 0.06, TEX.keypad, 0.0266))
  g.children.at(-1).position.z = 0.05
  g.add(at(cyl(0.008, 0.009, 0.04, M.rubber).rotateX(Math.PI / 2), 0.026, 0.018, -0.14))
  return g
}

// Survey prism on its target plate: accent holder, black rim and a cut-glass corner cube
const prism = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.13, 0.006, 0.13, 0.004, std('#ffffff', 0.5, 0, { map: TEX.target })), 0, 0.003, 0))
  g.add(at(cyl(0.056, 0.058, 0.04, M.accent, 64), 0, 0.026, 0))
  g.add(at(cyl(0.047, 0.047, 0.006, M.black, 64), 0, 0.047, 0))
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.041, 64), new THREE.MeshPhysicalMaterial({ map: TEX.prismFacets, roughness: 0.05, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.02 }))
  lens.rotation.x = -Math.PI / 2
  lens.position.y = 0.0505
  g.add(lens)
  for (const s of [-1, 1]) g.add(at(rbox(0.008, 0.05, 0.03, 0.003, M.graphite), s * 0.066, 0.028, 0))
  return g
}

// Folded tripod lying flat: head and clamps in the accent, aluminium legs, steel shoes and a strap
const tripod = () => {
  const g = new THREE.Group()
  const L = 0.92
  g.add(at(rbox(0.19, 0.05, 0.085, 0.014, M.accent), 0, 0.03, -L / 2 + 0.04))
  g.add(at(cyl(0.05, 0.05, 0.014, M.black).rotateX(Math.PI / 2), 0, 0.03, -L / 2 - 0.006))
  for (const [i, x] of [-0.055, 0, 0.055].entries()) {
    g.add(at(rbox(0.036, 0.034, 0.5, 0.008, std('#3a2a1c', 0.6, 0)), x, 0.02, -L / 2 + 0.33))
    g.add(at(rbox(0.024, 0.024, 0.44, 0.006, M.alu), x, 0.016, -L / 2 + 0.66))
    g.add(at(rbox(0.04, 0.04, 0.04, 0.008, M.accent), x, 0.022, -L / 2 + 0.58 + i * 0.002))
    g.add(at(rbox(0.016, 0.016, 0.03, 0.004, M.black), x + 0.02, 0.03, -L / 2 + 0.58))
    const shoe = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.06, 24), M.steel)
    shoe.rotation.x = Math.PI / 2
    shoe.position.set(x, 0.014, L / 2 + 0.005)
    g.add(shoe)
    g.add(at(rbox(0.03, 0.008, 0.02, 0.003, M.steel), x + 0.012, 0.022, L / 2 - 0.06))
  }
  g.add(at(rbox(0.19, 0.008, 0.04, 0.003, M.black), 0, 0.04, -L / 2 + 0.3))
  return g
}

// Levelling staff lying flat
const staff = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.064, 0.022, 0.96, 0.005, std('#d9d4c6', 0.5, 0)), 0, 0.011, 0))
  g.add(decal(0.058, 0.95, TEX.staff, 0.0222, { rough: 0.6 }))
  for (const z of [-0.48, 0.48]) g.add(at(rbox(0.068, 0.026, 0.02, 0.004, M.black), 0, 0.013, z))
  g.add(at(rbox(0.07, 0.024, 0.03, 0.004, M.alu), 0, 0.012, 0.16))
  return g
}

// Automatic level: compact telescope body on a levelling base, accent focus knob and sight
const autoLevel = () => {
  const g = new THREE.Group()
  g.add(at(cyl(0.058, 0.064, 0.02, M.black), 0, 0.01, 0))
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.3
    g.add(at(cyl(0.012, 0.012, 0.024, M.steel, 24), Math.cos(a) * 0.056, 0.016, Math.sin(a) * 0.056))
  }
  g.add(at(cyl(0.055, 0.055, 0.012, M.alu), 0, 0.028, 0))
  g.add(at(rbox(0.078, 0.072, 0.19, 0.022, M.shellWarm), 0, 0.07, 0))
  g.add(at(cyl(0.032, 0.034, 0.026, M.graphite).rotateX(Math.PI / 2), 0, 0.072, 0.105))
  g.add(at(cyl(0.027, 0.027, 0.004, glass()).rotateX(Math.PI / 2), 0, 0.072, 0.119))
  g.add(at(cyl(0.018, 0.02, 0.03, M.black).rotateX(Math.PI / 2), 0, 0.07, -0.108))
  g.add(at(cyl(0.017, 0.017, 0.02, M.accent).rotateZ(Math.PI / 2), 0.049, 0.075, 0.02))
  g.add(at(rbox(0.014, 0.012, 0.06, 0.004, M.accent), 0, 0.111, 0.01))
  const bubble = new THREE.Mesh(new THREE.CircleGeometry(0.009, 24), std('#9be37a', 0.2, 0, { emissive: '#4f9a35', emissiveIntensity: 0.5 }))
  bubble.rotation.x = -Math.PI / 2
  bubble.position.set(0.024, 0.1065, -0.06)
  g.add(bubble)
  return g
}

// Mapping drone: graphite body, four arms with motors, two-blade props with accent tips, gimbal camera
const drone = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.11, 0.05, 0.19, 0.024, M.graphite), 0, 0.045, 0))
  g.add(at(rbox(0.08, 0.012, 0.12, 0.01, std('#33363b', 0.35, 0.2)), 0, 0.072, -0.01))
  g.add(decal(0.08, 0.025, TEX.droneLogo, 0.0785))
  g.children.at(-1).position.z = -0.01
  g.add(at(rbox(0.05, 0.006, 0.012, 0.003, M.accent), 0, 0.071, 0.062))
  const cam = new THREE.Mesh(new THREE.SphereGeometry(0.022, 32, 24), M.black)
  cam.position.set(0, 0.03, 0.108)
  g.add(cam)
  g.add(at(cyl(0.012, 0.012, 0.004, glass('#3b6a86')).rotateX(Math.PI / 2), 0, 0.03, 0.129))
  const span = 0.12
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const arm = rbox(0.022, 0.016, 0.15, 0.007, M.graphite)
    arm.position.set((sx * span) / 2, 0.05, (sz * span) / 2)
    arm.rotation.y = Math.atan2(sx, sz)
    g.add(arm)
    g.add(at(cyl(0.022, 0.025, 0.03, M.black), sx * span, 0.06, sz * span))
    g.add(at(cyl(0.012, 0.012, 0.01, M.accent), sx * span, 0.08, sz * span))
    const prop = new THREE.Group()
    prop.add(at(rbox(0.15, 0.003, 0.022, 0.0015, std('#1b1c1e', 0.4, 0.05)), 0, 0, 0))
    for (const t of [-1, 1]) prop.add(at(rbox(0.024, 0.0035, 0.022, 0.0015, M.accent), t * 0.064, 0, 0))
    prop.position.set(sx * span, 0.087, sz * span)
    prop.rotation.y = hash(sx + 3, sz + 5) * Math.PI
    g.add(prop)
  }
  return g
}

// Terrestrial laser scanner: graphite base, twin white towers and the angled rotating mirror between them
const scanner = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.15, 0.04, 0.15, 0.018, M.graphite), 0, 0.02, 0))
  g.add(at(cyl(0.058, 0.062, 0.016, M.black, 64), 0, 0.048, 0))
  for (const s of [-1, 1]) {
    g.add(at(rbox(0.045, 0.17, 0.13, 0.016, M.shell), s * 0.053, 0.14, 0))
    g.add(at(rbox(0.006, 0.09, 0.07, 0.003, M.accent), s * 0.0765, 0.14, 0))
  }
  g.add(at(rbox(0.035, 0.022, 0.05, 0.006, std('#0e1114', 0.2, 0, { emissive: '#2a6c8c', emissiveIntensity: 0.5 })), 0.053, 0.226, 0.025))
  const rotor = new THREE.Group()
  rotor.add(cyl(0.036, 0.036, 0.062, M.black, 48).rotateZ(Math.PI / 2))
  const mirror = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.05), new THREE.MeshPhysicalMaterial({ color: '#bfe3f5', metalness: 1, roughness: 0.03, clearcoat: 1, envMapIntensity: 2.4 }))
  mirror.rotation.x = -Math.PI / 2
  mirror.position.y = 0.0372
  rotor.add(mirror)
  rotor.position.set(0, 0.155, 0)
  rotor.rotation.x = -0.35
  g.add(rotor)
  g.add(at(rbox(0.06, 0.012, 0.03, 0.004, M.black), 0, 0.064, 0.05))
  return g
}

// Field laptop opened wide, running the terrain model
const laptop = () => {
  const g = new THREE.Group()
  g.add(at(rbox(0.32, 0.014, 0.215, 0.006, M.spaceGrey), 0, 0.007, 0))
  g.add(decal(0.296, 0.18, TEX.keyboard, 0.0142, { rough: 0.6 }))
  g.children.at(-1).position.z = 0.012
  const lid = new THREE.Group()
  lid.add(at(rbox(0.32, 0.008, 0.205, 0.005, M.spaceGrey), 0, 0.004, -0.1025))
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.182), new THREE.MeshStandardMaterial({ map: TEX.laptopScreen, roughness: 0.18, emissive: '#ffffff', emissiveMap: TEX.laptopScreen, emissiveIntensity: 0.6 }))
  screen.rotation.x = -Math.PI / 2
  screen.position.set(0, 0.0085, -0.1025)
  lid.add(screen)
  lid.position.set(0, 0.012, -0.107)
  lid.rotation.x = 0.26
  g.add(lid)
  return g
}

/* ---------------------------------------------------------------- scene */

// id → builder, position on the bench (x, z in metres) and yaw
const LAYOUT = {
  tripod: { build: tripod, x: -0.665, z: 0.0, yaw: 0 },
  staff: { build: staff, x: 0.05, z: -0.43, yaw: -Math.PI / 2 },
  theodolite: { build: theodolite, x: -0.39, z: -0.16, yaw: 0 },
  totalstation: { build: totalStation, x: -0.11, z: -0.15, yaw: 0 },
  gnss: { build: gnss, x: 0.16, z: -0.17, yaw: 0 },
  drone: { build: drone, x: 0.57, z: -0.19, yaw: 0 },
  level: { build: autoLevel, x: -0.38, z: 0.28, yaw: Math.PI / 2 },
  prism: { build: prism, x: -0.15, z: 0.28, yaw: 0 },
  collector: { build: collector, x: 0.03, z: 0.28, yaw: 0 },
  scanner: { build: scanner, x: 0.21, z: 0.27, yaw: 0 },
  laptop: { build: laptop, x: 0.585, z: 0.33, yaw: 0 }
}

const setup = () => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(1)
  renderer.setSize(W * SCALE, H * SCALE, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.92
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  document.body.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.55

  // Warm window light from above the top-left, the same side the hero's beam falls from
  const key = new THREE.DirectionalLight('#ffe2c4', 2.6)
  key.position.set(-1.6, 3.2, -1.3)
  key.castShadow = true
  key.shadow.mapSize.set(4096, 4096)
  key.shadow.camera.left = -1.1
  key.shadow.camera.right = 1.1
  key.shadow.camera.top = 0.9
  key.shadow.camera.bottom = -0.9
  key.shadow.camera.near = 0.5
  key.shadow.camera.far = 8
  key.shadow.radius = 6
  key.shadow.blurSamples = 20
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.01
  scene.add(key)
  const fill = new THREE.DirectionalLight('#bcd3ff', 0.45)
  fill.position.set(1.8, 1.6, 1.4)
  scene.add(fill)

  const bench = new THREE.Group()
  const top = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshStandardMaterial({ map: TEX.wood, roughness: 0.78, metalness: 0 }))
  top.rotation.x = -Math.PI / 2
  top.receiveShadow = true
  bench.add(top)
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.43), new THREE.MeshStandardMaterial({ map: TEX.sheet, color: '#cfc8b8', roughness: 0.9 }))
  sheet.rotation.x = -Math.PI / 2
  sheet.rotation.z = 0.035
  sheet.position.set(-0.1, 0.0012, 0.06)
  sheet.receiveShadow = true
  bench.add(sheet)
  scene.add(bench)

  // Long lens from high above: close to a flat knolling shot, with just enough perspective to read the volumes
  const camera = new THREE.PerspectiveCamera(13.6, W / H, 0.5, 20)
  const tilt = THREE.MathUtils.degToRad(5)
  const dist = 4.55
  camera.position.set(0, Math.cos(tilt) * dist, Math.sin(tilt) * dist)
  camera.lookAt(0, 0, 0.0)

  const tools = {}
  for (const [id, spec] of Object.entries(LAYOUT)) {
    const g = spec.build()
    g.position.set(spec.x, 0, spec.z)
    g.rotation.y = spec.yaw
    g.traverse(o => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })
    scene.add(g)
    tools[id] = g
  }

  return { renderer, scene, camera, bench, tools }
}

const toCanvas = (src, w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(src, 0, 0, w, h)
  return c
}

// Halve repeatedly for a clean downscale
const downscale = (src, w) => {
  let cur = src
  while (cur.width / 2 >= w) cur = toCanvas(cur, Math.round(cur.width / 2), Math.round(cur.height / 2))
  return cur.width === w ? cur : toCanvas(cur, w, Math.round((cur.height * w) / cur.width))
}

window.renderBench = async (opts = {}) => {
  await document.fonts.ready
  await Promise.all([
    document.fonts.load('800 40px "Archivo"'),
    document.fonts.load('20px "Geist Mono"')
  ])
  buildTextures()
  const { renderer, scene, camera, bench, tools } = setup()
  const out = { tools: {} }

  renderer.setClearColor(0x000000, 1)
  renderer.render(scene, camera)
  const full = toCanvas(renderer.domElement, W * SCALE, H * SCALE)
  out.board = downscale(full, W).toDataURL('image/webp', opts.quality ?? 0.82)
  out.boardSmall = downscale(full, 960).toDataURL('image/webp', opts.quality ?? 0.8)
  if (opts.preview) return out

  // Each instrument alone, transparent, through the same camera
  bench.visible = false
  renderer.setClearColor(0x000000, 0)
  for (const [id, g] of Object.entries(tools)) {
    for (const other of Object.values(tools)) other.visible = other === g
    renderer.render(scene, camera)
    const c = toCanvas(renderer.domElement, W * SCALE, H * SCALE)
    const { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
    let x0 = c.width
    let y0 = c.height
    let x1 = 0
    let y1 = 0
    for (let y = 0; y < c.height; y++)
      for (let x = 0; x < c.width; x++)
        if (data[(y * c.width + x) * 4 + 3] > 6) {
          if (x < x0) x0 = x
          if (x > x1) x1 = x
          if (y < y0) y0 = y
          if (y > y1) y1 = y
        }
    x0 = Math.max(0, x0 - 2)
    y0 = Math.max(0, y0 - 2)
    x1 = Math.min(c.width - 1, x1 + 2)
    y1 = Math.min(c.height - 1, y1 + 2)
    const cw = x1 - x0 + 1
    const ch = y1 - y0 + 1
    const crop = document.createElement('canvas')
    crop.width = cw
    crop.height = ch
    crop.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch)
    const round = v => Math.round(v * 1000) / 1000
    out.tools[id] = {
      image: crop.toDataURL('image/webp', opts.toolQuality ?? 0.86),
      box: [round((x0 / c.width) * 100), round((y0 / c.height) * 100), round((cw / c.width) * 100), round((ch / c.height) * 100)]
    }
  }
  return out
}

window.benchReady = true
