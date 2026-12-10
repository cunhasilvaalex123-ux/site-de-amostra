import type { SceneCtx, Updater } from './core'
import { C, clamp, ease, groundY, lerp, rng, seg, wz } from './core'
import { riverY } from './height.js'
import { buildDrone } from './aereo'
import { buildRover } from './georreferenciamento'
import { JANELAS } from './hibrido.hud'

/**
 * Levantamento híbrido: marcos de controle GNSS amarram a área; o drone mapeia a parte aberta, a estação total
 * mede sob a mata, o laser escaneia o galpão e o barco sonda o rio, cada um com sua cor; as nuvens se encaixam
 * pelos marcos e viram um só modelo com curvas de nível.
 */

const PTS_VS = /* glsl */ `
attribute float aT;
attribute float aK;
attribute float aH;
uniform float uProg;
uniform float uSize;
uniform float uUnify;
uniform float uFade;
uniform vec3 uCol[4];
varying vec3 vC;
varying float vA;
void main(){
  float age = uProg - aT;
  float on = step(0.0, age);
  float fresh = exp(-max(age, 0.0) * 300.0) * (1.0 - uUnify);
  int k = int(aK + 0.5);
  vec3 tc = k == 0 ? uCol[0] : k == 1 ? uCol[1] : k == 2 ? uCol[2] : uCol[3];
  float t = clamp((aH - 774.0) / 73.0, 0.0, 1.0);
  vec3 hc = t < 0.5 ? mix(vec3(0.05, 0.35, 0.95), vec3(0.25, 0.9, 0.35), t * 2.0) : mix(vec3(0.25, 0.9, 0.35), vec3(1.0, 0.85, 0.25), (t - 0.5) * 2.0);
  vec3 off = vec3(sin(aK * 2.1 + 0.3), 0.4, cos(aK * 1.7)) * 0.9 * (1.0 - uUnify) * step(0.5, uUnify + 0.001);
  vec4 mv = modelViewMatrix * vec4(position + off, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = on * uSize * (1.0 + fresh * 2.0) * (220.0 / -mv.z);
  vC = mix(mix(tc, hc, uUnify) * 0.65, vec3(0.9, 1.0, 1.0), fresh);
  vA = on * uFade;
}`
const PTS_FS = /* glsl */ `
varying vec3 vC;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > 0.25) discard;
  gl_FragColor = vec4(vC * vA, 1.0);
}`

const NOMES = ['Drone', 'GNSS + estação total', 'Laser scanner', 'Batimetria']
const CORES = [C.cyan, C.greenLit, '#f2f6f8', '#3d7bff']
const riverZ = (x: number) => wz(riverY(x * 10 + 800))

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera, host, labels, lowPower } = ctx
  const { uniforms: U } = await ctx.terrain()
  const rnd = rng(23)
  const SCALE = lowPower ? 0.5 : 1

  // ---------- galpão + talude (zona do laser)
  const shed = new THREE.Group()
  const gx = -22, gz = -4
  const gy = groundY(gx, gz)
  const shedMat = new THREE.MeshStandardMaterial({ color: '#8c9aa6', roughness: 0.7 })
  const box = new THREE.Mesh(new THREE.BoxGeometry(12, 5, 8), shedMat)
  box.position.y = 2.5
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 12.4, 3, 1), new THREE.MeshStandardMaterial({ color: '#5e6c78', roughness: 0.6 }))
  roof.rotation.set(0, 0, Math.PI / 2)
  roof.scale.set(1, 1, 0.45)
  roof.position.y = 5.6
  shed.add(box, roof)
  shed.position.set(gx, gy, gz)
  scene.add(shed)

  // ---------- pontos de cada técnica
  type P = { x: number; y: number; z: number; t: number; k: number; h: number }
  const pts: P[] = []
  const toH = (y: number) => 810 + (y / 2.4) * 10
  const push = (x: number, y: number, z: number, u: number, k: number) => {
    const [a, b] = JANELAS[k]
    pts.push({ x, y, z, t: lerp(a, b, clamp(u)), k, h: toH(y) })
  }
  // drone: área aberta ao norte, em faixas
  for (let i = 0; i < 26000 * SCALE; i++) {
    const x = -70 + rnd() * 80
    const z = -44 + rnd() * 32
    const strip = Math.floor((z + 44) / 8)
    const along = strip % 2 ? 1 - (x + 70) / 80 : (x + 70) / 80
    push(x, groundY(x, z) + 0.2, z, (strip + along) / 4, 0)
  }
  // estação total: faixa de mata a leste (pontos esparsos, no chão)
  for (let i = 0; i < 5000 * SCALE; i++) {
    const x = 18 + rnd() * 44
    const z = -36 + rnd() * 34
    push(x, groundY(x, z) + 0.2, z, (x - 18) / 44 * 0.6 + rnd() * 0.4, 1)
  }
  // laser: superfícies do galpão + chão em volta
  for (let i = 0; i < 16000 * SCALE; i++) {
    const face = rnd()
    let x, y, z
    if (face < 0.55) {
      const side = Math.floor(rnd() * 4)
      const u = rnd() - 0.5
      y = gy + rnd() * 5
      if (side < 2) (x = gx + u * 12), (z = gz + (side ? 4 : -4))
      else (x = gx + (side === 2 ? 6 : -6)), (z = gz + u * 8)
    } else if (face < 0.75) {
      x = gx + (rnd() - 0.5) * 12
      z = gz + (rnd() - 0.5) * 8
      y = gy + 5 + (1 - Math.abs(z - gz) / 4) * 1.8
    } else {
      const a = rnd() * Math.PI * 2
      const r = 7 + rnd() * 10
      x = gx + Math.cos(a) * r
      z = gz + Math.sin(a) * r
      y = groundY(x, z) + 0.2
    }
    push(x, y, z, (Math.atan2(z - gz, x - gx) / (Math.PI * 2) + 1) % 1, 2)
  }
  // batimetria: fundo do rio
  for (let i = 0; i < 6000 * SCALE; i++) {
    const x = -70 + rnd() * 140
    const z = riverZ(x) + (rnd() - 0.5) * 3.4
    const d = 1.6 * (1 - Math.abs(z - riverZ(x)) / 1.8)
    push(x, groundY(x, z) + 0.15 + d * 0.05, z, (x + 70) / 140, 3)
  }
  const n = pts.length
  const pos = new Float32Array(n * 3), aT = new Float32Array(n), aK = new Float32Array(n), aH = new Float32Array(n)
  pts.forEach((q, i) => {
    pos.set([q.x, q.y, q.z], i * 3)
    aT[i] = q.t
    aK[i] = q.k
    aH[i] = q.h
  })
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  geo.setAttribute('aK', new THREE.BufferAttribute(aK, 1))
  geo.setAttribute('aH', new THREE.BufferAttribute(aH, 1))
  const pU = { uProg: { value: 0 }, uSize: { value: lowPower ? 1.5 : 1.1 }, uUnify: { value: 0 }, uFade: { value: 1 }, uCol: { value: CORES.map(c => new THREE.Color(c)) } }
  scene.add(new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: PTS_VS, fragmentShader: PTS_FS, uniforms: pU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })))

  // ---------- marcos de controle
  const MARKS = [[-56, -30], [8, -40], [52, -6], [6, 10], [-48, 4]].map(([x, z]) => new THREE.Vector3(x, groundY(x, z), z))
  const marks = MARKS.map(v => {
    const m = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: C.greenLit, transparent: true, depthWrite: false }))
    m.position.copy(v).setY(v.y + 0.3)
    scene.add(m)
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 1, 10), new THREE.MeshStandardMaterial({ color: '#cfcac0' }))
    c.position.copy(v).setY(v.y + 0.5)
    scene.add(c)
    return { m, c }
  })
  // linhas de amarração (marcos ↔ centro de cada zona)
  const ZONES = [new THREE.Vector3(-30, 0, -28), new THREE.Vector3(40, 0, -18), new THREE.Vector3(gx, 0, gz), new THREE.Vector3(10, 0, riverZ(10))]
  ZONES.forEach(z => (z.y = groundY(z.x, z.z) + 1))
  const tie: number[] = []
  ZONES.forEach(z => MARKS.forEach(mk => z.distanceTo(mk) < 60 && tie.push(mk.x, mk.y + 1, mk.z, z.x, z.y, z.z)))
  const tieGeo = new THREE.BufferGeometry()
  tieGeo.setAttribute('position', new THREE.Float32BufferAttribute(tie, 3))
  const tieMat = new THREE.LineBasicMaterial({ color: C.greenLit, transparent: true, opacity: 0 })
  scene.add(new THREE.LineSegments(tieGeo, tieMat))

  // ---------- equipamentos
  const drone = buildDrone(ctx)
  drone.g.scale.setScalar(1.2)
  scene.add(drone.g)
  const rover = buildRover(ctx)
  rover.g.scale.setScalar(0.7)
  scene.add(rover.g)
  const scanner = new THREE.Group()
  const sBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1, 0.45), new THREE.MeshStandardMaterial({ color: '#e9edf0' }))
  sBody.position.y = 2.6
  const sLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.3, 2.2, 6), new THREE.MeshStandardMaterial({ color: '#2a3440' }))
  sLeg.position.y = 1.1
  const fan = new THREE.Mesh(
    new THREE.CircleGeometry(16, 24, -Math.PI / 2, Math.PI * 0.7),
    new THREE.MeshBasicMaterial({ color: C.white, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  )
  fan.position.y = 2.8
  scanner.add(sBody, sLeg, fan)
  const scX = gx + 10, scZ = gz - 9
  scanner.position.set(scX, groundY(scX, scZ), scZ)
  scene.add(scanner)
  const boat = new THREE.Group()
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3, 0.7, 1.3), new THREE.MeshStandardMaterial({ color: '#c7d3dc', metalness: 0.6, roughness: 0.4 }))
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), new THREE.MeshStandardMaterial({ color: '#ddd' }))
  pole.position.y = 1.2
  boat.add(hull, pole)
  scene.add(boat)
  const sonar = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#3d7bff', transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }))
  scene.add(sonar)

  const tags = NOMES.map((nome, i) => {
    const d = document.createElement('div')
    d.className = 'scene-tag'
    d.style.borderColor = CORES[i]
    d.innerHTML = `<b>${nome}</b>`
    labels.appendChild(d)
    return d
  })
  const anchors = [drone.g, rover.g, scanner, boat]

  const tmp = new THREE.Vector3()
  const target = new THREE.Vector3()
  let yaw = 0
  return (p, t) => {
    const ctrl = seg(p, 0.02, 0.12)
    marks.forEach((mk, i) => {
      const s = ease(seg(ctrl, i * 0.15, i * 0.15 + 0.3))
      mk.c.scale.setScalar(Math.max(0.0001, s))
      ;(mk.m.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = s * (0.5 + 0.35 * Math.sin(t * 3 + i))
    })

    // drone (faixas no norte)
    const [d0, d1] = JANELAS[0]
    const df = seg(p, d0, d1)
    const strip = Math.min(3, Math.floor(df * 4))
    const along = df * 4 - strip
    const dx = -70 + 80 * (strip % 2 ? 1 - along : along)
    const dz = -40 + strip * 8
    const dOn = p > d0 - 0.03 && p < d1 + 0.03
    drone.g.visible = dOn
    drone.g.position.set(dx, groundY(dx, dz) + 16 + Math.sin(t * 2) * 0.2, dz)
    const want = strip % 2 ? Math.PI : 0
    yaw += (want - yaw) * 0.1
    drone.g.rotation.set(0, yaw, 0)
    drone.rotors.forEach((r, i) => (r.rotation.y = t * (i % 2 ? 38 : -38)))

    // estação total / GNSS caminhando na mata
    const [e0, e1] = JANELAS[1]
    const ef = seg(p, e0, e1)
    const rx = 18 + 44 * ef, rz = -30 + 24 * Math.sin(ef * Math.PI * 3) * 0.5 + 12 * ef
    rover.g.position.set(rx, groundY(rx, rz), rz)
    rover.g.visible = p > e0 - 0.03 && p < e1 + 0.03

    // laser
    const [l0, l1] = JANELAS[2]
    const lf = seg(p, l0, l1)
    scanner.visible = p > l0 - 0.03 && p < l1 + 0.03
    fan.rotation.y = lf * Math.PI * 2
    sBody.rotation.y = lf * Math.PI * 2
    ;(fan.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = p >= l0 && p <= l1 ? 0.1 : 0

    // barco no rio
    const [b0, b1] = JANELAS[3]
    const bf = seg(p, b0, b1)
    const bx = -70 + 140 * bf, bz = riverZ(bx)
    const by = groundY(bx, bz) + 0.4
    boat.position.set(bx, by, bz)
    boat.rotation.y = -Math.atan2(riverZ(bx + 1) - bz, 1)
    boat.visible = p > b0 - 0.03 && p < b1 + 0.03
    sonar.visible = p >= b0 && p <= b1
    sonar.position.set(bx, by - 1.2, bz)
    sonar.rotation.x = Math.PI

    // fusão
    const unify = ease(seg(p, 0.64, 0.78))
    pU.uProg.value = p
    pU.uUnify.value = unify
    pU.uFade.value = 1 - 0.55 * ease(seg(p, 0.84, 0.96))
    tieMat.opacity = 0.6 * seg(p, 0.6, 0.66) * (1 - seg(p, 0.76, 0.82))
    U.uPhoto.value = 1 - 0.85 * ease(seg(p, 0.62, 0.8))
    U.uContour.value = ease(seg(p, 0.8, 0.94))
    shed.visible = p < 0.9

    // câmera
    const a = -0.6 + p * 1.1
    const R = (ctx.portrait() ? 175 : 128) - seg(p, 0.1, 0.4) * 16 + seg(p, 0.8, 1) * 14
    camera.position.set(Math.sin(a) * R, 78 - seg(p, 0.1, 0.5) * 14 + seg(p, 0.8, 1) * 26, Math.cos(a) * R)
    target.set(0, 0, -8)
    camera.lookAt(target)

    const w = host.clientWidth, h = host.clientHeight
    tags.forEach((d, i) => {
      const [a0, a1] = JANELAS[i]
      const on = p >= a0 && p <= a1
      tmp.copy(anchors[i].position).setY(anchors[i].position.y + (i === 0 ? 3 : 5)).project(camera)
      d.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`
      d.style.opacity = on && tmp.z < 1 ? '1' : '0'
    })
  }
}
