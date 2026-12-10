import type { SceneCtx, Updater } from './core'
import { C, ease, lerp, rng, seg } from './core'
import { ESTACOES } from './laser.hud'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/**
 * Laser scanner 3D: diante de uma pequena barragem, o scanner gira no tripé e o leque de laser "pinta" a
 * estrutura de pontos; três estações preenchem as sombras; os alvos registram as nuvens; a estrutura vira
 * modelo 3D com mapa de desvios.
 */

const PTS_VS = /* glsl */ `
attribute float aT;
attribute float aS;
attribute float aI;
uniform float uProg;
uniform float uSize;
uniform float uAlign;
uniform float uFade;
varying vec3 vC;
varying float vA;
void main(){
  float age = uProg - aT;
  float on = step(0.0, age);
  float fresh = exp(-max(age, 0.0) * 300.0);
  vec3 off = vec3(sin(aS * 4.1), cos(aS * 2.3) * 0.5, sin(aS * 1.7 + 1.0)) * 0.9 * uAlign;
  vec4 mv = modelViewMatrix * vec4(position + off * step(0.5, aS), 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = on * uSize * (1.0 + fresh * 1.8) * (160.0 / -mv.z);
  vec3 base = mix(vec3(0.55, 0.62, 0.68), vec3(0.95, 0.98, 1.0), aI);
  vC = mix(base * 0.7, vec3(0.31, 0.82, 0.91) * 1.3, fresh);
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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Geo = any

/** Amostra pontos na superfície de uma geometria (proporcional à área), já em coordenadas do mundo */
const sample = (THREE: SceneCtx['THREE'], geo: Geo, matrix: InstanceType<SceneCtx['THREE']['Matrix4']>, n: number, rnd: () => number) => {
  const g = geo.index ? geo.toNonIndexed() : geo
  const pos = g.attributes.position as InstanceType<SceneCtx['THREE']['BufferAttribute']>
  const tris = pos.count / 3
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3()
  const areas: number[] = []
  let total = 0
  for (let i = 0; i < tris; i++) {
    a.fromBufferAttribute(pos, i * 3).applyMatrix4(matrix)
    b.fromBufferAttribute(pos, i * 3 + 1).applyMatrix4(matrix)
    c.fromBufferAttribute(pos, i * 3 + 2).applyMatrix4(matrix)
    total += b.clone().sub(a).cross(c.clone().sub(a)).length() / 2
    areas.push(total)
  }
  const out: { p: InstanceType<SceneCtx['THREE']['Vector3']>; n: InstanceType<SceneCtx['THREE']['Vector3']> }[] = []
  for (let k = 0; k < n; k++) {
    const r = rnd() * total
    let lo = 0, hi = areas.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (areas[mid] < r) lo = mid + 1
      else hi = mid
    }
    a.fromBufferAttribute(pos, lo * 3).applyMatrix4(matrix)
    b.fromBufferAttribute(pos, lo * 3 + 1).applyMatrix4(matrix)
    c.fromBufferAttribute(pos, lo * 3 + 2).applyMatrix4(matrix)
    let u = rnd(), v = rnd()
    if (u + v > 1) (u = 1 - u), (v = 1 - v)
    const p = a.clone().add(b.clone().sub(a).multiplyScalar(u)).add(c.clone().sub(a).multiplyScalar(v))
    const nn = b.clone().sub(a).cross(c.clone().sub(a)).normalize()
    out.push({ p, n: nn })
  }
  if (g !== geo) g.dispose()
  return out
}

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera, lowPower, host, labels } = ctx
  const rnd = rng(17)
  scene.fog = new THREE.Fog(C.bg, 120, 260)

  // ---------- cenário: vale, barragem em arco, vertedouro, casa de força, ombreiras
  const shell = new THREE.MeshStandardMaterial({ color: '#16293a', roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  const structures: InstanceType<typeof THREE.Mesh>[] = []
  const add = (geo: Geo, x: number, y: number, z: number, ry = 0, mat = shell) => {
    const m = new THREE.Mesh(geo as any, mat)
    m.position.set(x, y, z)
    m.rotation.y = ry
    m.updateMatrixWorld()
    scene.add(m)
    structures.push(m)
    return m
  }
  // paramento em arco (face de jusante voltada para a câmera)
  const R = 70
  const dam = add(new THREE.CylinderGeometry(R, R + 3, 20, 64, 6, true, -0.42, 0.84), 0, 10, 18 - R)
  // coroamento
  add(new THREE.CylinderGeometry(R - 0.5, R - 0.5, 1.2, 64, 1, true, -0.42, 0.84), 0, 20.4, 18 - R)
  // vertedouro em degraus no centro
  for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(14, 2.6, 2.6), 0, 18.6 - i * 2.7, 16.2 - i * 2.4)
  // casa de força
  add(new THREE.BoxGeometry(12, 8, 10), 20, 4, 6)
  add(new THREE.BoxGeometry(12.4, 0.6, 10.4), 20, 8.3, 6)
  // ombreiras rochosas
  const rocks: InstanceType<typeof THREE.Mesh>[] = []
  for (const s of [-1, 1]) {
    const rock = mergeVertices(new THREE.IcosahedronGeometry(13, 3).deleteAttribute('normal').deleteAttribute('uv'))
    const pos = rock.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const k = 1 + (rnd() - 0.5) * 0.18
      pos.setXYZ(i, pos.getX(i) * k * 1.2, Math.max(-2, pos.getY(i) * k * 1.25), pos.getZ(i) * k)
    }
    rock.computeVertexNormals()
    rocks.push(add(rock, s * 41, 7, 16))
  }
  // chão do vale e água a montante
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 200, 1, 1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#0c1d2b', roughness: 1 }))
  scene.add(ground)
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 120).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#0a3550', roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.85 })
  )
  water.position.set(0, 19, 82)
  scene.add(water)

  // ---------- estações (posições do scanner) e alvos
  const STATIONS = [new THREE.Vector3(-4, 0, -42), new THREE.Vector3(-30, 0, -30), new THREE.Vector3(26, 0, -30)]
  const TARGETS = [new THREE.Vector3(-14, 0, -24), new THREE.Vector3(10, 0, -36), new THREE.Vector3(-2, 0, -18)]

  // ---------- nuvem de pontos
  const N = lowPower ? 60000 : 140000
  const samples: ReturnType<typeof sample> = []
  const weights = structures.map(m => {
    const g = m.geometry
    g.computeBoundingBox()
    const s = g.boundingBox!.getSize(new THREE.Vector3())
    return s.x * s.y + s.y * s.z + s.x * s.z
  })
  const wsum = weights.reduce((a, b) => a + b, 0)
  structures.forEach((m, i) => samples.push(...sample(THREE, m.geometry as Geo, m.matrixWorld, Math.round((N * weights[i]) / wsum), rnd)))
  const n = samples.length
  const pos = new Float32Array(n * 3)
  const aT = new Float32Array(n)
  const aS = new Float32Array(n)
  const aI = new Float32Array(n)
  const to = new THREE.Vector3()
  samples.forEach((s, i) => {
    pos.set([s.p.x, s.p.y, s.p.z], i * 3)
    // a primeira estação que "vê" a face do ponto é quem o mede
    let k = STATIONS.findIndex(st => Math.abs(to.copy(st).setY(1.6).sub(s.p).normalize().dot(s.n)) > 0.12 && rnd() > 0.25 * STATIONS.indexOf(st))
    if (k < 0) k = 2
    const st = STATIONS[k]
    const az = (Math.atan2(s.p.x - st.x, s.p.z - st.z) / (Math.PI * 2) + 1.25) % 1
    const [a, b] = ESTACOES[k]
    aT[i] = lerp(a, b, az)
    aS[i] = k + rnd() * 0.4
    aI[i] = 0.35 + 0.65 * Math.abs(s.n.y * 0.4 + s.n.z * 0.6) * (0.7 + rnd() * 0.3)
  })
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  pGeo.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  pGeo.setAttribute('aS', new THREE.BufferAttribute(aS, 1))
  pGeo.setAttribute('aI', new THREE.BufferAttribute(aI, 1))
  const pU = { uProg: { value: 0 }, uSize: { value: lowPower ? 1.3 : 1.0 }, uAlign: { value: 1 }, uFade: { value: 1 } }
  scene.add(new THREE.Points(pGeo, new THREE.ShaderMaterial({ vertexShader: PTS_VS, fragmentShader: PTS_FS, uniforms: pU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })))

  // ---------- mapa de desvios: cores por vértice no paramento (área localizada fora do projeto)
  const devGeo = dam.geometry.clone()
  const dpos = devGeo.attributes.position
  const cols = new Float32Array(dpos.count * 3)
  const v = new THREE.Vector3()
  const hot = new THREE.Vector3(-12, 7, 0)
  const green = new THREE.Color('#3fbf4a'), yellow = new THREE.Color('#f0d43a'), red = new THREE.Color('#e5553b'), tmpC = new THREE.Color()
  for (let i = 0; i < dpos.count; i++) {
    v.fromBufferAttribute(dpos, i).applyMatrix4(dam.matrixWorld)
    const d = Math.exp(-((v.x - hot.x) ** 2 / 90 + (v.y - hot.y) ** 2 / 30))
    if (d < 0.5) tmpC.copy(green).lerp(yellow, d * 2)
    else tmpC.copy(yellow).lerp(red, (d - 0.5) * 2)
    cols.set([tmpC.r, tmpC.g, tmpC.b], i * 3)
  }
  devGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3))
  const devMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, transparent: true, opacity: 0, side: THREE.DoubleSide })
  const devMesh = new THREE.Mesh(devGeo, devMat)
  devMesh.position.copy(dam.position)
  devMesh.rotation.copy(dam.rotation)
  devMesh.scale.setScalar(0.995)
  scene.add(devMesh)
  const solidMat = new THREE.MeshStandardMaterial({ color: '#b9c6cf', roughness: 0.8, transparent: true, opacity: 0 })
  const solids = structures.slice(1).filter(m => !rocks.includes(m)).map(m => {
    const s = new THREE.Mesh(m.geometry, solidMat)
    s.position.copy(m.position)
    s.rotation.copy(m.rotation)
    scene.add(s)
    return s
  })

  // ---------- scanner
  const scanner = new THREE.Group()
  const leg = new THREE.MeshStandardMaterial({ color: '#2a3440', metalness: 0.5, roughness: 0.4 })
  for (let i = 0; i < 3; i++) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 2.4, 6), leg)
    l.geometry.translate(0, -1.2, 0)
    l.rotation.set(0.35, (i / 3) * Math.PI * 2, 0, 'YXZ')
    l.position.y = 2.2
    scanner.add(l)
  }
  const head = new THREE.Group()
  head.position.y = 2.25
  scanner.add(head)
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.32), new THREE.MeshStandardMaterial({ color: '#e9edf0', roughness: 0.4 }))
  body.position.y = 0.4
  head.add(body)
  const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 16), new THREE.MeshStandardMaterial({ color: '#0d1820', metalness: 0.9, roughness: 0.1 }))
  mirror.rotation.z = Math.PI / 2
  mirror.position.y = 0.55
  head.add(mirror)
  scanner.scale.setScalar(1.8)
  scene.add(scanner)
  // leque vertical de laser
  const fan = new THREE.Mesh(
    new THREE.CircleGeometry(80, 48, -Math.PI / 2 + 0.05, Math.PI * 0.62),
    new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  )
  fan.position.y = 1.0
  head.add(fan)

  // ---------- alvos xadrez
  const cv = document.createElement('canvas')
  cv.width = cv.height = 64
  const cg = cv.getContext('2d')!
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) (cg.fillStyle = (i + j) % 2 ? '#111' : '#f4f4f4'), cg.fillRect(i * 16, j * 16, 16, 16)
  const ctex = ctx.track(new THREE.CanvasTexture(cv))
  ctex.colorSpace = THREE.SRGBColorSpace
  const targets = TARGETS.map(tp => {
    const g = new THREE.Group()
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), leg)
    stand.position.y = 1
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), new THREE.MeshStandardMaterial({ map: ctex, roughness: 0.6 }))
    ball.position.y = 2.4
    g.add(stand, ball)
    g.position.copy(tp)
    scene.add(g)
    return g
  })

  // ---------- linhas de registro (estações ↔ alvos)
  const reg: number[] = []
  STATIONS.forEach(s => TARGETS.forEach(t => reg.push(s.x, 4, s.z, t.x, 2.4, t.z)))
  const regGeo = new THREE.BufferGeometry()
  regGeo.setAttribute('position', new THREE.Float32BufferAttribute(reg, 3))
  const regMat = new THREE.LineBasicMaterial({ color: C.greenLit, transparent: true, opacity: 0 })
  scene.add(new THREE.LineSegments(regGeo, regMat))

  // legenda do mapa de desvios
  const legend = document.createElement('div')
  legend.className = 'scene-legend'
  legend.innerHTML = '<span>Desvio em relação ao projeto</span><i></i><span>0 mm</span><span>25 mm</span>'
  labels.appendChild(legend)
  void host

  const target = new THREE.Vector3()
  const stPos = new THREE.Vector3()
  return (p, t) => {
    // posição do scanner: muda de estação entre as janelas
    let k = 0
    ESTACOES.forEach(([a], i) => p >= a - 0.015 && (k = i))
    const prevK = Math.max(0, k - 1)
    const move = k > 0 ? ease(seg(p, ESTACOES[k][0] - 0.02, ESTACOES[k][0])) : 1
    stPos.copy(STATIONS[prevK]).lerp(STATIONS[k], move)
    scanner.position.copy(stPos)
    const [a, b] = ESTACOES[k]
    const sweep = seg(p, a, b)
    const scanning = p >= a && p <= b
    head.rotation.y = scanning ? sweep * Math.PI * 2 - Math.PI * 0.5 : t * 0.6
    mirror.rotation.x = t * 30
    ;(fan.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = scanning ? 0.1 + 0.04 * Math.sin(t * 40) : 0
    scanner.visible = p < 0.82

    pU.uProg.value = p
    pU.uAlign.value = 1 - ease(seg(p, 0.64, 0.78))
    pU.uFade.value = 1 - 0.65 * ease(seg(p, 0.82, 0.95))
    shell.opacity = 0.55 * (1 - seg(p, 0.1, 0.4) * 0.7)
    regMat.opacity = 0.7 * seg(p, 0.62, 0.68) * (1 - seg(p, 0.78, 0.84))
    targets.forEach(g => (g.visible = p < 0.84))
    const model = ease(seg(p, 0.8, 0.93))
    devMat.opacity = model
    solidMat.opacity = model * 0.85
    solids.forEach(s => (s.visible = model > 0.01))
    devMesh.visible = model > 0.01
    legend.style.opacity = String(seg(p, 0.86, 0.94))

    // câmera: perto do scanner → abre para a barragem → orbita no modelo
    const portrait = ctx.portrait()
    const open = ease(seg(p, 0.06, 0.3))
    const ang = -0.35 + p * 0.75
    const Rc = lerp(portrait ? 40 : 26, portrait ? 125 : 88, open)
    target.set(lerp(stPos.x, 0, open), lerp(3, 9, open), lerp(stPos.z, 0, open))
    camera.position.set(target.x + Math.sin(ang) * Rc, target.y + lerp(6, 22, open), target.z - Math.cos(ang) * Rc)
    camera.lookAt(target)
  }
}
