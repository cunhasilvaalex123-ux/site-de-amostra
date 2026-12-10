import type { SceneCtx, Updater } from './core'
import { C, clamp, ease, groundY, lerp, seg, wx, wz } from './core'
import { SITE, LOT } from './height.js'

/**
 * Georreferenciamento: satélites GNSS acompanham o receptor RTK que percorre a divisa marco a marco; cada marco é
 * fixado, implantado e etiquetado com coordenadas; o perímetro fecha e o imóvel acende, certificado.
 * (Cena original do GeoForma, nas cores da M3T.)
 */

const SIGNAL_VS = /* glsl */ `
attribute float aD;
varying float vD;
void main(){ vD = aD; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`

const SIGNAL_FS = /* glsl */ `
uniform float uTime;
uniform float uOn;
varying float vD;
void main(){
  float k = fract(vD * 7.0 - uTime * 2.2);
  float pulse = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.08, 0.35, k));
  vec3 c = vec3(0.31, 0.82, 0.91) * (0.18 + pulse * 1.4);
  gl_FragColor = vec4(c * uOn, 1.0);
}`

/** Coordenadas UTM ilustrativas dos marcos (fuso 24K, região de Mantena) */
export const LOT_COORDS = LOT.map(([x, y]) => ({ e: SITE.east0 + x, n: SITE.north0 - y }))

export const buildSatellite = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 0.9, roughness: 0.35, emissive: '#3a2a08' })
  const panel = new THREE.MeshStandardMaterial({ color: '#1d4f8a', metalness: 0.6, roughness: 0.3, emissive: '#0a3a76', emissiveIntensity: 0.7 })
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 2), gold))
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(5, 0.08, 1.6), panel)
    p.position.x = s * 3.3
    g.add(p)
  }
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.6, 16, 1, true), gold)
  dish.position.y = -1
  g.add(dish)
  g.scale.setScalar(2)
  return g
}

export const buildRover = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  const white = new THREE.MeshStandardMaterial({ color: '#efece6', roughness: 0.5 })
  const dark = new THREE.MeshStandardMaterial({ color: '#202020', roughness: 0.5 })
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 6, 8), new THREE.MeshStandardMaterial({ color: '#d6d2ca', metalness: 0.6, roughness: 0.3 }))
  pole.position.y = 3
  g.add(pole)
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 0.6, 24), white)
  ant.position.y = 6.25
  g.add(ant)
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.0, 0.25, 24), dark)
  cap.position.y = 6.65
  g.add(cap)
  const ctrl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.25), new THREE.MeshStandardMaterial({ color: C.green, roughness: 0.5 }))
  ctrl.position.set(0.4, 3.2, 0)
  g.add(ctrl)
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 40), new THREE.MeshBasicMaterial({ color: C.greenLit, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }))
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.2
  g.add(ring)
  return { g, ring }
}

const buildMark = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.2, 12), new THREE.MeshStandardMaterial({ color: '#cfcac0', roughness: 0.8 }))
  c.position.y = 0.6
  g.add(c)
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16), new THREE.MeshBasicMaterial({ color: C.greenLit }))
  top.position.y = 1.25
  g.add(top)
  const wave = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48), new THREE.MeshBasicMaterial({ color: C.greenLit, transparent: true, side: THREE.DoubleSide, depthWrite: false }))
  wave.rotation.x = -Math.PI / 2
  wave.position.y = 0.15
  g.add(wave)
  return { g, wave }
}

const edgeTube = ({ THREE }: SceneCtx, a: [number, number], b: [number, number]) => {
  const pts = []
  for (let i = 0; i <= 40; i++) {
    const x = wx(lerp(a[0], b[0], i / 40))
    const z = wz(lerp(a[1], b[1], i / 40))
    pts.push(new THREE.Vector3(x, groundY(x, z) + 0.45, z))
  }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.32, 6, false)
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: C.greenLit }))
  return { mesh, count: geo.index!.count }
}

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera, host, labels } = ctx
  const { uniforms: U } = await ctx.terrain()
  const sats = Array.from({ length: 7 }, () => buildSatellite(ctx))
  sats.forEach(s => scene.add(s))
  const rover = buildRover(ctx)
  scene.add(rover.g)
  const marks = LOT.map(() => buildMark(ctx))
  marks.forEach(m => scene.add(m.g))
  const edges = LOT.map((a, i) => edgeTube(ctx, a as [number, number], LOT[(i + 1) % LOT.length] as [number, number]))
  edges.forEach(e => scene.add(e.mesh))
  const sigPos = new Float32Array(sats.length * 6)
  const sigD = new Float32Array(sats.length * 2)
  for (let i = 0; i < sats.length; i++) sigD[i * 2 + 1] = 1
  const sigGeo = new THREE.BufferGeometry()
  sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3))
  sigGeo.setAttribute('aD', new THREE.BufferAttribute(sigD, 1))
  const sigU = { uTime: { value: 0 }, uOn: { value: 0 } }
  const signal = new THREE.LineSegments(
    sigGeo,
    new THREE.ShaderMaterial({ vertexShader: SIGNAL_VS, fragmentShader: SIGNAL_FS, uniforms: sigU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  )
  signal.frustumCulled = false
  scene.add(signal)

  const V = LOT.map(([x, y]) => {
    const X = wx(x)
    const Z = wz(y)
    return new THREE.Vector3(X, groundY(X, Z), Z)
  })
  V.forEach((v, i) => marks[i].g.position.copy(v))
  const START = new THREE.Vector3(wx(790), 0, wz(360))
  START.y = groundY(START.x, START.z)
  const tags = LOT.map((_, i) => {
    const d = document.createElement('div')
    d.className = 'scene-tag'
    d.innerHTML = `<b>M-0${i + 1}</b><span>E ${LOT_COORDS[i].e.toLocaleString('pt-BR')},00<br>N ${LOT_COORDS[i].n.toLocaleString('pt-BR')},00</span>`
    labels.appendChild(d)
    return d
  })

  const target = new THREE.Vector3()
  const tmp = new THREE.Vector3()
  const T0 = 0.04
  const L = 0.1
  return (p, t) => {
    const k = clamp((p - T0) / L, 0, LOT.length - 0.0001)
    const i = Math.floor(k)
    const u = k - i
    const from = i === 0 ? START : V[i - 1]
    const walk = ease(seg(u, 0, 0.4))
    const before = p < T0
    const pos = before ? START.clone() : p > T0 + L * LOT.length ? V[LOT.length - 1].clone().lerp(V[0], ease(seg(p, 0.84, 0.9))) : from.clone().lerp(V[i], walk)
    pos.y = groundY(pos.x, pos.z)
    rover.g.position.copy(pos)
    const fixing = before ? 0 : p > T0 + L * LOT.length ? 0 : seg(u, 0.4, 0.5) * (1 - seg(u, 0.92, 1))
    sigU.uOn.value = Math.max(fixing, 0.25 * (1 - seg(p, 0.86, 0.9)))
    sigU.uTime.value = t
    ;(rover.ring.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.35 + 0.5 * fixing * (0.5 + 0.5 * Math.sin(t * 10))
    rover.ring.scale.setScalar(1 + fixing * 0.3 * Math.sin(t * 10))

    sats.forEach((s, j) => {
      const ca = 0.35 + p * 0.9
      const az = ca + Math.PI + (j / (sats.length - 1) - 0.5) * 2.4 + Math.sin(t * 0.05 + j) * 0.08
      const r = 70 + (j % 3) * 12
      s.position.set(Math.sin(az) * r, 20 + ((j * 7) % 5) * 3.5 + Math.sin(t * 0.3 + j) * 1.5, Math.cos(az) * r)
      s.rotation.set(0.3, t * 0.2 + j, 0.2)
      sigPos.set([s.position.x, s.position.y - 1, s.position.z, pos.x, pos.y + 6.7, pos.z], j * 6)
    })
    sigGeo.attributes.position.needsUpdate = true

    const done = (j: number) => (p - T0 - j * L) / L
    marks.forEach((m, j) => {
      const d = done(j)
      const s = d < 0.85 ? 0 : Math.min(1, (d - 0.85) * 12)
      m.g.scale.setScalar(s === 0 ? 0.0001 : 1 + Math.sin(s * Math.PI) * 0.6)
      const w = clamp((d - 0.85) * 2.2)
      m.wave.scale.setScalar(1 + w * 7)
      ;(m.wave.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = w > 0 && w < 1 ? 1 - w : 0
    })
    edges.forEach((e, j) => {
      const f = j < LOT.length - 1 ? ease(seg(done(j + 1), 0, 0.4)) : ease(seg(p, 0.84, 0.9))
      e.mesh.geometry.setDrawRange(0, Math.floor((e.count * f) / 3) * 3)
      e.mesh.visible = f > 0
    })
    U.uFill.value = ease(seg(p, 0.9, 0.97))
    U.uPhoto.value = 1 - seg(p, 0.9, 0.97) * 0.35
    U.uContour.value = seg(p, 0.9, 0.97) * 0.35

    const end = ease(seg(p, 0.86, 1))
    const a = 0.35 + p * 0.9
    const R = (ctx.portrait() ? 150 : 104) + end * 40
    camera.position.set(Math.sin(a) * R, 52 + end * 40, Math.cos(a) * R)
    target.copy(pos).multiplyScalar(0.55 * (1 - end))
    camera.lookAt(target)

    const w = host.clientWidth
    const h = host.clientHeight
    tags.forEach((d, j) => {
      const on = done(j) > 0.9
      tmp.copy(V[j]).setY(V[j].y + 2.4).project(camera)
      d.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`
      d.style.opacity = on && tmp.z < 1 ? '1' : '0'
    })
  }
}
