import type { SceneCtx, Updater } from './core'
import { C, ease, groundY, lerp, seg, wx, wz } from './core'
import { GRID, GRID_INDEX, GRID_SIZE, HOUSE_CORNERS, LOT_CORNERS, M0, M1, PONTOS, STATION, medicaoAt } from './topografia.pontos'

/**
 * Topografia: a estação total é montada sobre o ponto de apoio; o prisma percorre o lote e cada visada mede
 * um ponto (com a cota); os pontos se ligam numa malha triangular; a planta sai com curvas de nível.
 */

const BEAM_VS = /* glsl */ `
attribute float aD;
varying float vD;
void main(){ vD = aD; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const BEAM_FS = /* glsl */ `
uniform float uTime;
uniform float uOn;
varying float vD;
void main(){
  float k = fract(vD * 3.0 - uTime * 3.0);
  float pulse = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.05, 0.25, k));
  gl_FragColor = vec4(vec3(0.31, 0.82, 0.91) * (0.35 + pulse * 1.6) * uOn, 1.0);
}`

const stripes = (THREE: SceneCtx['THREE']) => {
  const c = document.createElement('canvas')
  c.width = 4
  c.height = 64
  const g = c.getContext('2d')!
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#e8473c' : '#f4f2ee'
    g.fillRect(0, i * 8, 4, 8)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const buildStation = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  const wood = new THREE.MeshStandardMaterial({ color: '#b98a4e', roughness: 0.8 })
  const metal = new THREE.MeshStandardMaterial({ color: '#c9d1d8', metalness: 0.6, roughness: 0.35 })
  const yellow = new THREE.MeshStandardMaterial({ color: '#f2c230', roughness: 0.45 })
  const dark = new THREE.MeshStandardMaterial({ color: '#1e252c', roughness: 0.4 })
  const legs: InstanceType<typeof THREE.Mesh>[] = []
  for (let i = 0; i < 3; i++) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 3.2, 6), wood)
    leg.geometry.translate(0, -1.6, 0)
    leg.rotation.y = (i / 3) * Math.PI * 2
    g.add(leg)
    legs.push(leg)
  }
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.12, 16), metal)
  g.add(plate)
  const head = new THREE.Group()
  head.position.y = 0.1
  g.add(head)
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.18, 0.7), dark)
  base.position.y = 0.1
  head.add(base)
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.55), yellow)
  body.position.y = 0.42
  head.add(body)
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.25, 0.35), new THREE.MeshBasicMaterial({ color: C.greenLit }))
  screen.position.set(-0.39, 0.42, 0)
  head.add(screen)
  for (const s of [-1, 1]) {
    const std = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.6, 0.5), yellow)
    std.position.set(0, 0.92, s * 0.3)
    head.add(std)
  }
  const scope = new THREE.Group()
  scope.position.y = 1.0
  head.add(scope)
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.8, 16), dark)
  tube.rotation.z = Math.PI / 2
  scope.add(tube)
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), new THREE.MeshBasicMaterial({ color: C.cyan }))
  lens.rotation.y = Math.PI / 2
  lens.position.x = 0.41
  scope.add(lens)
  g.scale.setScalar(1.3)
  return { g, legs, head, scope }
}

const buildPrism = ({ THREE }: SceneCtx, tex: InstanceType<typeof THREE.Texture>) => {
  const g = new THREE.Group()
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3, 8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }))
  pole.position.y = 1.5
  g.add(pole)
  const holder = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 20), new THREE.MeshStandardMaterial({ color: '#e8473c' }))
  holder.position.y = 3.15
  g.add(holder)
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), new THREE.MeshBasicMaterial({ color: '#bff6ff', side: THREE.DoubleSide }))
  glass.position.y = 3.15
  g.add(glass)
  g.scale.setScalar(1.3)
  return { g, glass }
}

const W = (m: [number, number] | { x: number; y: number }, lift = 0) => {
  const [mx, my] = Array.isArray(m) ? m : [m.x, m.y]
  const x = wx(mx)
  const z = wz(my)
  return { x, y: groundY(x, z) + lift, z }
}

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera, host, labels } = ctx
  const { uniforms: U } = await ctx.terrain()

  const st = W(STATION)
  const station = buildStation(ctx)
  station.g.position.set(st.x, st.y + 4.2, st.z)
  scene.add(station.g)
  // marco de apoio e anel da coordenada conhecida
  const anchor = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.5, 12), new THREE.MeshStandardMaterial({ color: '#cfcac0' }))
  anchor.position.set(st.x, st.y + 0.2, st.z)
  scene.add(anchor)
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.7, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: C.greenLit, transparent: true, depthWrite: false }))
  ring.position.set(st.x, st.y + 0.15, st.z)
  scene.add(ring)

  const tex = ctx.track(stripes(THREE))
  const prism = buildPrism(ctx, tex)
  scene.add(prism.g)

  // pontos medidos
  const P = PONTOS.map(pt => W(pt, 0.35))
  const dotGeo = new THREE.SphereGeometry(0.32, 10, 8)
  const dots = PONTOS.map(pt => {
    const m = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: pt.tipo === 'construcao' ? C.white : C.greenLit, transparent: true }))
    scene.add(m)
    return m
  })
  PONTOS.forEach((_, i) => dots[i].position.set(P[i].x, P[i].y, P[i].z))

  // feixe
  const beamGeo = new THREE.BufferGeometry()
  beamGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3))
  beamGeo.setAttribute('aD', new THREE.BufferAttribute(new Float32Array([0, 1]), 1))
  const beamU = { uTime: { value: 0 }, uOn: { value: 0 } }
  const beam = new THREE.LineSegments(beamGeo, new THREE.ShaderMaterial({ vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: beamU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  beam.frustumCulled = false
  scene.add(beam)
  const beamPos = beamGeo.attributes.position as InstanceType<typeof THREE.BufferAttribute>

  // malha triangular (TIN) sobre a grade
  const { GX, GY } = GRID_SIZE
  const G = GRID.map(g => W(g, 0.4))
  const seg2: number[] = []
  const edge = (a: number, b: number) => seg2.push(G[a].x, G[a].y, G[a].z, G[b].x, G[b].y, G[b].z)
  for (let j = 0; j < GY; j++)
    for (let i = 0; i < GX; i++) {
      const k = j * GX + i
      if (i < GX - 1) edge(k, k + 1)
      if (j < GY - 1) edge(k, k + GX)
      if (i < GX - 1 && j < GY - 1) edge(k, k + GX + 1)
    }
  const tinGeo = new THREE.BufferGeometry()
  tinGeo.setAttribute('position', new THREE.Float32BufferAttribute(seg2, 3))
  const tinMat = new THREE.LineBasicMaterial({ color: C.greenLit, transparent: true, opacity: 0.75 })
  const tin = new THREE.LineSegments(tinGeo, tinMat)
  scene.add(tin)
  const tinCount = seg2.length / 3

  // planta final: divisa do lote (verde forte) e construções (branco)
  const loop = (pts: [number, number][], color: string, lift: number) => {
    const v = [...pts, pts[0]].flatMap(p => {
      const w = W(p, lift)
      return [w.x, w.y, w.z]
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
    const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 }))
    scene.add(l)
    return l
  }
  const lotLine = loop(LOT_CORNERS, C.greenLit, 0.6)
  const houseLines = HOUSE_CORNERS.map(h => loop(h, C.white, 1.2))

  // etiquetas de cota dos últimos pontos medidos
  const TAGS = 4
  const tags = Array.from({ length: TAGS }, () => {
    const d = document.createElement('div')
    d.className = 'scene-tag'
    labels.appendChild(d)
    return d
  })
  const tmp = new THREE.Vector3()
  const scopeW = new THREE.Vector3()
  const target = new THREE.Vector3()
  const center = W([800, 360])

  return (p, t) => {
    // 1. montagem
    const setup = ease(seg(p, 0.02, 0.14))
    station.legs.forEach(l => (l.rotation.x = lerp(0.02, 0.38, setup)))
    station.legs.forEach((l, i) => {
      l.rotation.set(lerp(0.02, 0.38, setup), (i / 3) * Math.PI * 2, 0, 'YXZ')
    })
    station.g.position.y = st.y + lerp(4.6, 4.0, setup) + (1 - setup) * 0.8
    ;(ring.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = (0.4 + 0.4 * Math.sin(t * 4)) * (1 - seg(p, 0.6, 0.7))

    // 2. medição
    const m = medicaoAt(p)
    const measuring = p >= M0 && p < M1
    const cur = P[m.i]
    const prev = m.i > 0 ? P[m.i - 1] : st
    const walk = ease(seg(m.u, 0, 0.6))
    const px = measuring ? lerp(prev.x, cur.x, walk) : p < M0 ? lerp(st.x + 6, P[0].x, ease(seg(p, 0.1, M0))) : P[P.length - 1].x
    const pz = measuring ? lerp(prev.z, cur.z, walk) : p < M0 ? lerp(st.z + 4, P[0].z, ease(seg(p, 0.1, M0))) : P[P.length - 1].z
    prism.g.position.set(px, groundY(px, pz), pz)
    prism.g.visible = p < 0.62
    const aim = Math.atan2(-(pz - station.g.position.z), px - station.g.position.x)
    station.head.rotation.y = aim
    scopeW.set(0, 1.3, 0).applyMatrix4(station.g.matrixWorld)
    const dh = prism.g.position.y + 4 - scopeW.y
    station.scope.rotation.z = Math.atan2(dh, Math.hypot(px - scopeW.x, pz - scopeW.z))
    const shooting = measuring && m.u > 0.6 ? 1 : 0
    beamU.uOn.value = shooting
    beamU.uTime.value = t
    beamPos.setXYZ(0, scopeW.x, scopeW.y, scopeW.z)
    beamPos.setXYZ(1, px, prism.g.position.y + 4.1, pz)
    beamPos.needsUpdate = true
    ;(prism.glass.material as InstanceType<typeof THREE.MeshBasicMaterial>).color.set(shooting ? C.cyan : '#bff6ff')

    dots.forEach((d, i) => {
      const on = i < m.medidos
      d.visible = on
      const age = on ? (i === m.medidos - 1 && measuring ? seg(m.u, 0.7, 1) : 1) : 0
      d.scale.setScalar(on ? 1 + (1 - age) * 1.5 : 1)
      const mat = d.material as InstanceType<typeof THREE.MeshBasicMaterial>
      mat.opacity = 1 - seg(p, 0.85, 0.95) * 0.5
    })

    // 3. TIN
    const tinF = ease(seg(p, M1, 0.75))
    tin.geometry.setDrawRange(0, Math.floor((tinCount * tinF) / 2) * 2)
    tin.visible = tinF > 0
    tinMat.opacity = 0.75 * (1 - seg(p, 0.86, 0.96) * 0.75)
    U.uPhoto.value = 1 - 0.7 * ease(seg(p, M1, 0.78))
    U.uContour.value = ease(seg(p, 0.8, 0.94))
    ;(lotLine.material as InstanceType<typeof THREE.LineBasicMaterial>).opacity = ease(seg(p, 0.8, 0.9))
    houseLines.forEach(l => ((l.material as InstanceType<typeof THREE.LineBasicMaterial>).opacity = ease(seg(p, 0.84, 0.94))))

    // câmera: chega perto da estação, acompanha o lote, sobe para a planta
    const portrait = ctx.portrait()
    const plan = ease(seg(p, 0.78, 1))
    const a = 0.9 + p * 0.8
    const R = lerp(portrait ? 50 : 30, portrait ? 64 : 42, seg(p, 0.15, 0.4)) + (1 - setup) * 18 - plan * 8
    const y = lerp(17, 25, seg(p, 0.15, 0.5)) + (1 - setup) * 14 + plan * 34
    camera.position.set(center.x + Math.sin(a) * R * (1 - plan * 0.75), center.y + y, center.z + Math.cos(a) * R * (1 - plan * 0.75))
    target.set(lerp(st.x, center.x, seg(p, 0.12, 0.3)), center.y, lerp(st.z, center.z, seg(p, 0.12, 0.3)))
    camera.lookAt(target)

    // etiquetas
    const w = host.clientWidth
    const h = host.clientHeight
    tags.forEach((d, k) => {
      const i = m.medidos - 1 - k
      const show = i >= 0 && p < 0.6
      if (show) {
        const pt = PONTOS[i]
        tmp.set(P[i].x, P[i].y + 1.2, P[i].z).project(camera)
        d.innerHTML = `<b>${pt.tipo === 'construcao' ? 'Edif.' : pt.tipo === 'divisa' ? 'Divisa' : 'Ponto'} ${i + 1}</b><span>${pt.h.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m</span>`
        d.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`
      }
      d.style.opacity = show && tmp.z < 1 ? String(1 - k * 0.22) : '0'
    })
    void GRID_INDEX
  }
}
