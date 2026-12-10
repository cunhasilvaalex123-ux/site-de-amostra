import type { SceneCtx, Updater } from './core'
import { C, clamp, ease, groundY, lerp, seg, wy, SX } from './core'
import { SITE, height } from './height.js'

/**
 * Levantamento aéreo: o drone voa o plano em faixas; sob o sensor nasce a nuvem de pontos colorida pela altitude;
 * a foto some, fica a nuvem; das alturas saem as curvas de nível. (Cena original do GeoForma, nas cores da M3T.)
 */

const POINTS_VS = /* glsl */ `
attribute float aT;
attribute float aH;
uniform float uProg;
uniform float uSize;
uniform float uFade;
uniform float uLive;
varying vec3 vC;
varying float vA;
void main(){
  float age = uProg - aT;
  float on = step(0.0, age);
  float fresh = exp(-max(age, 0.0) * 420.0) * uLive;
  vec4 mv = modelViewMatrix * vec4(position + vec3(0.0, 0.25 + fresh * 2.5, 0.0), 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = on * uSize * (1.0 + fresh * 2.2) * (220.0 / -mv.z);
  float t = clamp((aH - 774.0) / 73.0, 0.0, 1.0);
  vec3 c = t < 0.5 ? mix(vec3(0.05, 0.35, 0.95), vec3(0.25, 0.9, 0.35), t * 2.0) : mix(vec3(0.25, 0.9, 0.35), vec3(1.0, 0.85, 0.25), (t - 0.5) * 2.0);
  vC = mix(c * 0.62, vec3(0.6, 1.0, 0.9), fresh);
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

export const buildDrone = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  const shell = new THREE.MeshStandardMaterial({ color: '#e9eef2', roughness: 0.4, metalness: 0.2 })
  const dark = new THREE.MeshStandardMaterial({ color: '#1c2630', roughness: 0.45, metalness: 0.4 })
  const accent = new THREE.MeshStandardMaterial({ color: C.greenLit, roughness: 0.4, emissive: C.green, emissiveIntensity: 0.35 })
  g.add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 1.4), shell))
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 1.0), accent)
  top.position.y = 0.44
  g.add(top)
  const rotors: InstanceType<typeof THREE.Mesh>[] = []
  const blade = new THREE.MeshBasicMaterial({ color: '#d9e6ee', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 6), dark)
    arm.rotation.z = Math.PI / 2
    arm.rotation.y = -Math.atan2(sz, sx)
    arm.position.set(sx * 0.85, 0.15, sz * 0.85)
    g.add(arm)
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.35, 10), dark)
    motor.position.set(sx * 1.7, 0.3, sz * 1.7)
    g.add(motor)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), blade)
    disc.rotation.x = -Math.PI / 2
    disc.position.set(sx * 1.7, 0.5, sz * 1.7)
    g.add(disc)
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.03, 0.14), dark)
    bar.position.copy(disc.position)
    g.add(bar)
    rotors.push(bar)
  }
  const cam = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), new THREE.MeshStandardMaterial({ color: '#0d0d0d', roughness: 0.2, metalness: 0.8 }))
  cam.position.y = -0.55
  g.add(cam)
  const ledR = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff3a3a' }))
  ledR.position.set(-1.1, 0, 0.7)
  const ledG = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: '#40ff8a' }))
  ledG.position.set(-1.1, 0, -0.7)
  g.add(ledR, ledG)
  g.scale.setScalar(1.6)
  return { g, rotors, leds: [ledR, ledG] }
}

const buildCloud = ({ THREE, lowPower }: SceneCtx) => {
  const N = lowPower ? 45000 : 90000
  const pos = new Float32Array(N * 3)
  const aT = new Float32Array(N)
  const aH = new Float32Array(N)
  let s = 11
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < N; i++) {
    const x = (rnd() * 2 - 1) * (XA + 4)
    const z = Z0 - 6 + rnd() * (DZ * (STRIPS - 1) + 12)
    const k = Math.round(clamp((z - Z0) / DZ, 0, STRIPS - 1))
    const along = k % 2 === 0 ? x + XA : XA - x
    aT[i] = clamp((CUM[2 * k] + clamp(along, 0, 2 * XA)) / TOTAL)
    const h = height(clamp(x * SX + SITE.w / 2, 0, SITE.w), clamp(z * SX + SITE.h / 2, 0, SITE.h))
    aH[i] = h
    pos[i * 3] = x
    pos[i * 3 + 1] = wy(h)
    pos[i * 3 + 2] = z
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  geo.setAttribute('aH', new THREE.BufferAttribute(aH, 1))
  const uniforms = { uProg: { value: 0 }, uSize: { value: lowPower ? 2 : 1.6 }, uFade: { value: 1 }, uLive: { value: 1 } }
  const mat = new THREE.ShaderMaterial({ vertexShader: POINTS_VS, fragmentShader: POINTS_FS, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  return { pts: new THREE.Points(geo, mat), uniforms }
}

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera } = ctx
  const { uniforms: U } = await ctx.terrain()
  const drone = buildDrone(ctx)
  scene.add(drone.g)
  const cloud = buildCloud(ctx)
  scene.add(cloud.pts)
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(7 * Math.SQRT2, 1, 4, 1, true),
    new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  )
  cone.rotation.y = Math.PI / 4
  const coneEdges = new THREE.LineSegments(new THREE.EdgesGeometry(cone.geometry), new THREE.LineBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.55 }))
  cone.add(coneEdges)
  scene.add(cone)
  U.uAccent.value.set(C.cyan)

  const ALT = 24
  const target = new THREE.Vector3()
  let yaw = 0
  return (p, t) => {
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
    ;(cone.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.1 * scanning
    ;(coneEdges.material as InstanceType<typeof THREE.LineBasicMaterial>).opacity = 0.55 * scanning
    U.uScanOn.value = scanning
    U.uScan.value.set(x, 0, at.z)
    cloud.uniforms.uProg.value = fly
    cloud.uniforms.uLive.value = 1 - seg(p, 0.68, 0.72)
    cloud.uniforms.uFade.value = 1 - seg(p, 0.84, 0.97) * 0.8
    U.uPhoto.value = 1 - ease(seg(p, 0.7, 0.8))
    U.uContour.value = ease(seg(p, 0.82, 0.95))
    const a = -0.75 + p * 1.15
    const R = (ctx.portrait() ? 190 : 138) - p * 14
    camera.position.set(Math.sin(a) * R, 86 - p * 14, Math.cos(a) * R)
    target.set(x * 0.3 * (1 - leave), 0, at.z * 0.3 * (1 - leave))
    camera.lookAt(target)
  }
}
