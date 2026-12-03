import * as THREE from 'three'
import { SITE, height, LOT } from '../terrain/height.js'

/**
 * Two live 3D scenes on the same surveyed estate, both driven by a progress value (the scroll):
 *   drone  a mapping drone flies its survey grid; under its sensor footprint a point cloud is born, coloured by
 *          elevation; then the photo drops away, leaving the cloud, and the contours are drawn out of it
 *   gnss   satellites track a GNSS RTK rover that walks the boundary mark by mark; each mark is fixed, planted and
 *          labelled with its coordinates, the perimeter closes and the parcel lights up, certified
 * Renders only while on screen; the caller owns the progress.
 */

export type SceneMode = 'drone' | 'gnss'
export type SceneHandle = { setProgress: (p: number) => void; dispose: () => void }

// 1 unit = 10 m, heights exaggerated
const SX = 10
const EXAG = 2.4
const BASE = 810
const wx = (xm: number) => (xm - SITE.w / 2) / SX
const wz = (ym: number) => (ym - SITE.h / 2) / SX
const wy = (h: number) => ((h - BASE) / SX) * EXAG
const groundY = (x: number, z: number) => wy(height(x * SX + SITE.w / 2, z * SX + SITE.h / 2))

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const TERRAIN_VS = /* glsl */ `
attribute float aH;
varying float vH;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
void main(){
  vH = aH; vUv = uv; vN = normal; vW = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const TERRAIN_FS = /* glsl */ `
uniform sampler2D uMap;
uniform float uPhoto;
uniform float uContour;
uniform float uFill;
uniform float uScanOn;
uniform float uTime;
uniform vec3 uScan;
uniform vec3 uBg;
uniform vec2 uLot[8];
varying float vH;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
float inLot(vec2 p){
  bool c = false;
  for (int i = 0, j = 7; i < 8; j = i++) {
    vec2 a = uLot[i]; vec2 b = uLot[j];
    if (((a.y > p.y) != (b.y > p.y)) && (p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x)) c = !c;
  }
  return c ? 1.0 : 0.0;
}
void main(){
  vec3 n = normalize(vN);
  float dif = max(dot(n, normalize(vec3(-0.5, 0.8, -0.4))), 0.0);
  vec3 photo = texture2D(uMap, vUv).rgb * (0.5 + 0.7 * dif);
  float t = clamp((vH - 774.0) / 73.0, 0.0, 1.0);
  vec3 relief = mix(vec3(0.010, 0.016, 0.020), vec3(0.040, 0.034, 0.026), t) * (0.45 + 1.1 * dif);
  vec3 col = mix(relief, photo, uPhoto);
  vec3 orange = vec3(1.0, 0.22, 0.06);
  float w = fwidth(vH);
  float minor = 1.0 - smoothstep(0.0, w * 1.4, abs(fract(vH + 0.5) - 0.5));
  float major = 1.0 - smoothstep(0.0, w * 2.0, abs(fract(vH / 5.0 + 0.5) - 0.5) * 5.0);
  col = mix(col, orange * 0.55, minor * uContour * 0.6);
  col = mix(col, orange * 1.4, major * uContour);
  if (uScanOn > 0.0) {
    vec2 d = abs(vW.xz - uScan.xz);
    float m = max(d.x, d.y);
    float inside = step(m, 7.0);
    float edge = inside * smoothstep(6.2, 7.0, m);
    float sweep = inside * smoothstep(0.6, 0.0, abs(fract(vW.z * 0.12 - uTime * 0.9) - 0.5));
    col += orange * (inside * 0.08 + edge * 0.9 + sweep * 0.12) * uScanOn;
  }
  float lot = inLot(vW.xz);
  float pulse = 0.75 + 0.25 * sin(uTime * 3.0);
  col = mix(col, col * 0.55 + orange * 0.32 * pulse, lot * uFill);
  vec2 e = abs(vW.xz) / vec2(80.0, 50.0);
  col = mix(uBg, col, smoothstep(1.0, 0.8, max(e.x, e.y)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`

const POINTS_VS = /* glsl */ `
attribute float aT;
attribute float aH;
uniform float uProg;
uniform float uSize;
uniform float uFade;
varying vec3 vC;
varying float vA;
void main(){
  float age = uProg - aT;
  float on = step(0.0, age);
  float fresh = exp(-max(age, 0.0) * 420.0);
  vec4 mv = modelViewMatrix * vec4(position + vec3(0.0, 0.25 + fresh * 2.5, 0.0), 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = on * uSize * (1.0 + fresh * 2.2) * (220.0 / -mv.z);
  float t = clamp((aH - 774.0) / 73.0, 0.0, 1.0);
  vec3 c = t < 0.5 ? mix(vec3(0.05, 0.35, 0.95), vec3(0.2, 0.95, 0.45), t * 2.0) : mix(vec3(0.2, 0.95, 0.45), vec3(1.0, 0.35, 0.08), (t - 0.5) * 2.0);
  vC = mix(c * 0.62, vec3(1.0, 0.45, 0.15), fresh);
  vA = on * uFade;
}`

const POINTS_FS = /* glsl */ `
varying vec3 vC;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > 0.25) discard;
  gl_FragColor = vec4(vC * vA, 1.0);
}`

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
  vec3 c = vec3(0.45, 0.85, 1.0) * (0.18 + pulse * 1.4);
  gl_FragColor = vec4(c * uOn, 1.0);
}`

const buildTerrain = (tex: THREE.Texture) => {
  const geo = new THREE.PlaneGeometry(160, 100, 260, 162)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const aH = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const xm = pos.getX(i) * SX + SITE.w / 2
    const ym = pos.getZ(i) * SX + SITE.h / 2
    const h = height(Math.max(0, Math.min(SITE.w, xm)), Math.max(0, Math.min(SITE.h, ym)))
    aH[i] = h
    pos.setY(i, wy(h))
  }
  geo.setAttribute('aH', new THREE.BufferAttribute(aH, 1))
  geo.computeVertexNormals()
  const uniforms = {
    uMap: { value: tex },
    uPhoto: { value: 1 },
    uContour: { value: 0 },
    uFill: { value: 0 },
    uScanOn: { value: 0 },
    uTime: { value: 0 },
    uScan: { value: new THREE.Vector3() },
    uBg: { value: new THREE.Color('#0c0c0c') },
    uLot: { value: LOT.map(([x, y]) => new THREE.Vector2(wx(x), wz(y))) }
  }
  const mat = new THREE.ShaderMaterial({ vertexShader: TERRAIN_VS, fragmentShader: TERRAIN_FS, uniforms })
  return { mesh: new THREE.Mesh(geo, mat), uniforms }
}

// ---------- The drone ----------
const buildDrone = () => {
  const g = new THREE.Group()
  const shell = new THREE.MeshStandardMaterial({ color: '#2a2b2e', roughness: 0.45, metalness: 0.4 })
  const accent = new THREE.MeshStandardMaterial({ color: '#ff6a2b', roughness: 0.4, emissive: '#ff4a10', emissiveIntensity: 0.25 })
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 1.4), shell)
  g.add(body)
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 1.0), accent)
  top.position.y = 0.44
  g.add(top)
  const rotors: THREE.Mesh[] = []
  const blade = new THREE.MeshBasicMaterial({ color: '#d9d4ca', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 6), shell)
    arm.rotation.z = Math.PI / 2
    arm.rotation.y = Math.atan2(sz, sx) * -1
    arm.position.set(sx * 0.85, 0.15, sz * 0.85)
    g.add(arm)
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.35, 10), shell)
    motor.position.set(sx * 1.7, 0.3, sz * 1.7)
    g.add(motor)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), blade)
    disc.rotation.x = -Math.PI / 2
    disc.position.set(sx * 1.7, 0.5, sz * 1.7)
    g.add(disc)
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.03, 0.14), new THREE.MeshStandardMaterial({ color: '#111' }))
    bar.position.copy(disc.position)
    g.add(bar)
    rotors.push(bar)
  }
  const cam = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), new THREE.MeshStandardMaterial({ color: '#0d0d0d', roughness: 0.2, metalness: 0.8 }))
  cam.position.y = -0.55
  g.add(cam)
  const ledR = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff2a2a' }))
  ledR.position.set(-1.1, 0, 0.7)
  const ledG = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: '#30ff7a' }))
  ledG.position.set(-1.1, 0, -0.7)
  g.add(ledR, ledG)
  g.scale.setScalar(1.6)
  return { g, rotors, leds: [ledR, ledG] }
}

// The survey grid: strips across the estate, alternating direction
const STRIPS = 8
const Z0 = -42
const DZ = 12
const XA = 72
const PATH: [number, number][] = []
for (let k = 0; k < STRIPS; k++) {
  const z = Z0 + k * DZ
  if (k % 2 === 0) PATH.push([-XA, z], [XA, z])
  else PATH.push([XA, z], [-XA, z])
}
const CUM = [0]
for (let i = 1; i < PATH.length; i++) CUM.push(CUM[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]))
const TOTAL = CUM[CUM.length - 1]
const pathAt = (s: number) => {
  const d = clamp(s) * TOTAL
  let i = 1
  while (i < CUM.length - 1 && CUM[i] < d) i++
  const k = (d - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1)
  const [ax, az] = PATH[i - 1]
  const [bx, bz] = PATH[i]
  return { x: lerp(ax, bx, k), z: lerp(az, bz, k), dx: bx - ax, dz: bz - az }
}

const buildCloud = () => {
  const N = 90000
  const pos = new Float32Array(N * 3)
  const aT = new Float32Array(N)
  const aH = new Float32Array(N)
  let s = 11
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < N; i++) {
    const x = (rnd() * 2 - 1) * (XA + 4)
    const z = Z0 - 6 + rnd() * (DZ * (STRIPS - 1) + 12)
    const k = Math.round(clamp((z - Z0) / DZ, 0, STRIPS - 1))
    const along = k % 2 === 0 ? x + XA : XA - x
    aT[i] = clamp((CUM[2 * k] + clamp(along, 0, 2 * XA)) / TOTAL)
    const xm = x * SX + SITE.w / 2
    const ym = z * SX + SITE.h / 2
    const h = height(clamp(xm, 0, SITE.w), clamp(ym, 0, SITE.h))
    aH[i] = h
    pos[i * 3] = x
    pos[i * 3 + 1] = wy(h)
    pos[i * 3 + 2] = z
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  geo.setAttribute('aH', new THREE.BufferAttribute(aH, 1))
  const uniforms = { uProg: { value: 0 }, uSize: { value: 1.6 }, uFade: { value: 1 } }
  const mat = new THREE.ShaderMaterial({
    vertexShader: POINTS_VS,
    fragmentShader: POINTS_FS,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
  return { pts: new THREE.Points(geo, mat), uniforms }
}

// ---------- GNSS ----------
const buildSatellite = () => {
  const g = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 0.9, roughness: 0.35, emissive: '#3a2a08' })
  const panel = new THREE.MeshStandardMaterial({ color: '#1d3f7a', metalness: 0.6, roughness: 0.3, emissive: '#0a2a66', emissiveIntensity: 0.6 })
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

const buildRover = () => {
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
  const ctrl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.25), new THREE.MeshStandardMaterial({ color: '#ff6a2b', roughness: 0.5 }))
  ctrl.position.set(0.4, 3.2, 0)
  g.add(ctrl)
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 40), new THREE.MeshBasicMaterial({ color: '#ff6a2b', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }))
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.2
  g.add(ring)
  return { g, ring }
}

const buildMark = () => {
  const g = new THREE.Group()
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.2, 12), new THREE.MeshStandardMaterial({ color: '#cfcac0', roughness: 0.8 }))
  c.position.y = 0.6
  g.add(c)
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16), new THREE.MeshBasicMaterial({ color: '#ff6a2b' }))
  top.position.y = 1.25
  g.add(top)
  const wave = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48), new THREE.MeshBasicMaterial({ color: '#ff8a50', transparent: true, side: THREE.DoubleSide, depthWrite: false }))
  wave.rotation.x = -Math.PI / 2
  wave.position.y = 0.15
  g.add(wave)
  return { g, wave }
}

const edgeTube = (a: [number, number], b: [number, number]) => {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= 40; i++) {
    const x = wx(lerp(a[0], b[0], i / 40))
    const z = wz(lerp(a[1], b[1], i / 40))
    pts.push(new THREE.Vector3(x, groundY(x, z) + 0.45, z))
  }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.32, 6, false)
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ff6a2b' }))
  return { mesh, count: geo.index!.count }
}

export const LOT_COORDS = LOT.map(([x, y]) => ({ e: SITE.east0 + x, n: SITE.north0 - y }))

export async function mountScene(host: HTMLElement, mode: SceneMode, opts: { map: string; labels?: HTMLElement }): Promise<SceneHandle> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(0x0c0c0c, 1)
  renderer.domElement.className = 'absolute inset-0 h-full w-full'
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 1, 1200)
  scene.add(new THREE.HemisphereLight('#f6efe2', '#30261a', 1.6))
  const sun = new THREE.DirectionalLight('#fff3df', 2.4)
  sun.position.set(-60, 90, -40)
  scene.add(sun)

  const tex = await new THREE.TextureLoader().loadAsync(opts.map)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const terrain = buildTerrain(tex)
  scene.add(terrain.mesh)
  const U = terrain.uniforms

  let p = 0
  let time = 0
  const updaters: ((p: number, t: number, dt: number) => void)[] = []
  const disposables: { dispose: () => void }[] = [tex, terrain.mesh.geometry, terrain.mesh.material as THREE.Material]

  const portrait = () => host.clientWidth / Math.max(1, host.clientHeight) < 1

  if (mode === 'drone') {
    const drone = buildDrone()
    scene.add(drone.g)
    const cloud = buildCloud()
    scene.add(cloud.pts)
    disposables.push(cloud.pts.geometry, cloud.pts.material as THREE.Material)
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(7 * Math.SQRT2, 1, 4, 1, true),
      new THREE.MeshBasicMaterial({ color: '#ff6a2b', transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
    )
    cone.rotation.y = Math.PI / 4
    const coneEdges = new THREE.LineSegments(new THREE.EdgesGeometry(cone.geometry), new THREE.LineBasicMaterial({ color: '#ff8a50', transparent: true, opacity: 0.55 }))
    cone.add(coneEdges)
    scene.add(cone)
    const ALT = 24
    const target = new THREE.Vector3()
    let yaw = 0
    updaters.push((p, t) => {
      const fly = seg(p, 0.08, 0.7)
      const take = ease(seg(p, 0, 0.08))
      const leave = ease(seg(p, 0.84, 1))
      const at = pathAt(fly)
      const gy = groundY(at.x, at.z)
      const y = lerp(gy + 1.5, ALT, take) + leave * 30 + Math.sin(t * 2.1) * 0.25
      const x = at.x + leave * 40
      drone.g.position.set(x, y, at.z - leave * 20)
      const want = Math.atan2(-at.dz, at.dx)
      yaw += (want - yaw) * 0.08
      drone.g.rotation.set(0, yaw, 0)
      drone.g.rotateZ(-0.12 * take * (1 - leave))
      drone.rotors.forEach((r, i) => (r.rotation.y = t * (i % 2 ? 38 : -38)))
      drone.leds[0].visible = Math.sin(t * 9) > 0
      drone.leds[1].visible = Math.sin(t * 9 + 2) > 0
      const scanning = seg(p, 0.06, 0.09) * (1 - seg(p, 0.69, 0.73))
      cone.visible = scanning > 0.01
      cone.scale.y = Math.max(0.1, y - gy - 0.8)
      cone.position.set(x, (y + gy) / 2 - 0.4, at.z)
      ;(cone.material as THREE.MeshBasicMaterial).opacity = 0.1 * scanning
      ;(coneEdges.material as THREE.LineBasicMaterial).opacity = 0.55 * scanning
      U.uScanOn.value = scanning
      U.uScan.value.set(x, 0, at.z)
      cloud.uniforms.uProg.value = fly
      cloud.uniforms.uFade.value = 1 - seg(p, 0.84, 0.97) * 0.8
      U.uPhoto.value = 1 - ease(seg(p, 0.7, 0.8))
      U.uContour.value = ease(seg(p, 0.82, 0.95))
      // the camera circles slowly, leaning toward the drone
      const a = -0.75 + p * 1.15
      const R = (portrait() ? 190 : 138) - p * 14
      camera.position.set(Math.sin(a) * R, 86 - p * 14, Math.cos(a) * R)
      target.set(x * 0.3 * (1 - leave), 0, at.z * 0.3 * (1 - leave))
      camera.lookAt(target)
    })
  } else {
    const sats = Array.from({ length: 7 }, () => buildSatellite())
    sats.forEach(s => scene.add(s))
    const rover = buildRover()
    scene.add(rover.g)
    const marks = LOT.map(() => buildMark())
    marks.forEach(m => scene.add(m.g))
    const edges = LOT.map((a, i) => edgeTube(a, LOT[(i + 1) % LOT.length]))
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
    const labels = opts.labels
    const tags = labels
      ? LOT.map((_, i) => {
          const d = document.createElement('div')
          d.className = 'gf-sv-mk'
          d.innerHTML = `<b>M-0${i + 1}</b><span>E ${LOT_COORDS[i].e.toLocaleString('pt-BR')},00<br>N ${LOT_COORDS[i].n.toLocaleString('pt-BR')},00</span>`
          labels.appendChild(d)
          return d
        })
      : []

    const target = new THREE.Vector3()
    const tmp = new THREE.Vector3()
    const T0 = 0.04
    const L = 0.1
    updaters.push((p, t) => {
      // which mark the rover is on, and where in its walk / fix
      const k = clamp((p - T0) / L, 0, LOT.length - 0.0001)
      const i = Math.floor(k)
      const u = k - i
      const from = i === 0 ? START : V[i - 1]
      const walk = ease(seg(u, 0, 0.4))
      const before = p < T0
      const pos = before ? START : p > T0 + L * LOT.length ? V[LOT.length - 1].clone().lerp(V[0], ease(seg(p, 0.84, 0.9))) : from.clone().lerp(V[i], walk)
      pos.y = groundY(pos.x, pos.z)
      rover.g.position.copy(pos)
      const fixing = before ? 0 : p > T0 + L * LOT.length ? 0 : seg(u, 0.4, 0.5) * (1 - seg(u, 0.92, 1))
      sigU.uOn.value = Math.max(fixing, 0.25 * (1 - seg(p, 0.86, 0.9)))
      sigU.uTime.value = t
      ;(rover.ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.5 * fixing * (0.5 + 0.5 * Math.sin(t * 10))
      rover.ring.scale.setScalar(1 + fixing * 0.3 * Math.sin(t * 10))

      sats.forEach((s, j) => {
        // always on the far side of the estate, high in the frame, drifting along their orbits
        const ca = 0.35 + p * 0.9
        const az = ca + Math.PI + (j / (sats.length - 1) - 0.5) * 2.4 + Math.sin(t * 0.05 + j) * 0.08
        const r = 70 + (j % 3) * 12
        s.position.set(Math.sin(az) * r, 20 + ((j * 7) % 5) * 3.5 + Math.sin(t * 0.3 + j) * 1.5, Math.cos(az) * r)
        s.rotation.set(0.3, t * 0.2 + j, 0.2)
        sigPos.set([s.position.x, s.position.y - 1, s.position.z, pos.x, pos.y + 6.7, pos.z], j * 6)
      })
      sigGeo.attributes.position.needsUpdate = true

      const done = (j: number) => (p - T0 - j * L) / L // > 0.85 means planted
      marks.forEach((m, j) => {
        const d = done(j)
        const s = d < 0.85 ? 0 : Math.min(1, (d - 0.85) * 12)
        m.g.scale.setScalar(s === 0 ? 0.0001 : 1 + Math.sin(s * Math.PI) * 0.6)
        const w = clamp((d - 0.85) * 2.2)
        m.wave.scale.setScalar(1 + w * 7)
        ;(m.wave.material as THREE.MeshBasicMaterial).opacity = w > 0 && w < 1 ? 1 - w : 0
      })
      edges.forEach((e, j) => {
        // edge j runs from mark j to j+1; it is traced while the rover walks to j+1 (the last one closes the loop)
        const f = j < LOT.length - 1 ? ease(seg(done(j + 1), 0, 0.4)) : ease(seg(p, 0.84, 0.9))
        e.mesh.geometry.setDrawRange(0, Math.floor((e.count * f) / 3) * 3)
        e.mesh.visible = f > 0
      })
      U.uFill.value = ease(seg(p, 0.9, 0.97))
      U.uPhoto.value = 1 - seg(p, 0.9, 0.97) * 0.35
      U.uContour.value = seg(p, 0.9, 0.97) * 0.35

      const end = ease(seg(p, 0.86, 1))
      const a = 0.35 + p * 0.9
      const R = (portrait() ? 150 : 104) + end * 40
      camera.position.set(Math.sin(a) * R, 52 + end * 40, Math.cos(a) * R)
      target.copy(pos).multiplyScalar(0.55 * (1 - end))
      camera.lookAt(target)

      if (labels) {
        const w = host.clientWidth
        const h = host.clientHeight
        tags.forEach((d, j) => {
          const on = done(j) > 0.9
          tmp.copy(V[j]).setY(V[j].y + 2.4).project(camera)
          d.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`
          d.style.opacity = on && tmp.z < 1 ? '1' : '0'
        })
      }
    })
    disposables.push(sigGeo, signal.material as THREE.Material)
    edges.forEach(e => disposables.push(e.mesh.geometry))
  }

  // ---------- loop, resize, visibility ----------
  const resize = () => {
    const w = host.clientWidth
    const h = host.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / Math.max(1, h)
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(host)

  let raf = 0
  let visible = false
  let last = performance.now()
  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    U.uTime.value = time
    updaters.forEach(f => f(p, time, dt))
    renderer.render(scene, camera)
    if (visible) raf = requestAnimationFrame(frame)
  }
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && !raf) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  })
  io.observe(host)
  // first frame right away, so nothing is blank
  updaters.forEach(f => f(p, time, 0))
  renderer.render(scene, camera)

  return {
    setProgress: v => {
      p = v
    },
    dispose: () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
      disposables.forEach(d => d.dispose())
      scene.traverse(o => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
      opts.labels?.replaceChildren()
    }
  }
}
