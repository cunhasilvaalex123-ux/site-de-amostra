import type { SceneCtx, Updater } from './core'
import { C, ease, lerp, seg } from './core'
import { LINE_SEGS, MAX_D, boatAt, depth, groundAt, shore, shoreline } from './batimetria.fundo'

/**
 * Batimetria (destaque da M3T): o barco percorre as linhas de sondagem; o ecobatímetro emite pulsos de som
 * que descem até o fundo e voltam; cada pulso acende pontos de profundidade; a água fica transparente e
 * revela o relevo submerso; por fim, as curvas batimétricas e o volume.
 */

// p: 0–0.2 linhas | 0.2–0.5 sondagem | 0.5–0.78 fundo revelado | 0.78–1 curvas e volume
const NAV0 = 0.2
const NAV1 = 0.5

const BED_VS = /* glsl */ `
attribute float aD;
varying float vD;
varying vec3 vN;
varying vec3 vW;
void main(){
  vD = aD; vN = normal; vW = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const BED_FS = /* glsl */ `
uniform float uReveal;
uniform float uContour;
uniform vec3 uBg;
uniform float uMaxD;
varying float vD;
varying vec3 vN;
varying vec3 vW;
vec3 ramp(float t){
  vec3 a = vec3(0.55, 0.92, 0.55);
  vec3 b = vec3(0.18, 0.72, 0.78);
  vec3 c = vec3(0.06, 0.28, 0.62);
  vec3 d = vec3(0.04, 0.08, 0.30);
  return t < 0.33 ? mix(a, b, t / 0.33) : t < 0.66 ? mix(b, c, (t - 0.33) / 0.33) : mix(c, d, (t - 0.66) / 0.34);
}
void main(){
  vec3 n = normalize(vN);
  float dif = max(dot(n, normalize(vec3(-0.5, 0.8, -0.4))), 0.0);
  vec3 col;
  if (vD <= 0.0) {
    float h = clamp(vW.y / 30.0, 0.0, 1.0);
    col = mix(vec3(0.025, 0.06, 0.04), vec3(0.06, 0.10, 0.06), h) * (0.4 + 1.0 * dif);
  } else {
    vec3 silt = vec3(0.07, 0.09, 0.10) * (0.4 + 0.8 * dif);
    vec3 depthCol = ramp(clamp(vD / uMaxD, 0.0, 1.0)) * (0.45 + 0.75 * dif);
    col = mix(silt, depthCol, uReveal);
    float w = fwidth(vD);
    float minor = 1.0 - smoothstep(0.0, w * 1.4, abs(fract(vD + 0.5) - 0.5));
    float major = 1.0 - smoothstep(0.0, w * 2.0, abs(fract(vD / 5.0 + 0.5) - 0.5) * 5.0);
    col = mix(col, vec3(0.85, 1.0, 0.95), minor * uContour * 0.45);
    col = mix(col, vec3(0.36, 0.82, 0.29) * 1.4, major * uContour);
  }
  float e = length(vW.xz / vec2(92.0, 60.0));
  col = mix(uBg, col, smoothstep(1.0, 0.72, e));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`

const WATER_VS = /* glsl */ `
uniform float uTime;
varying vec3 vW;
void main(){
  vec3 p = position;
  p.y += sin(p.x * 0.35 + uTime * 1.3) * 0.06 + sin(p.z * 0.5 - uTime * 0.9) * 0.05;
  vW = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`

const WATER_FS = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uCam;
varying vec3 vW;
void main(){
  vec3 v = normalize(uCam - vW);
  float fres = pow(1.0 - max(v.y, 0.0), 3.0);
  float ripple = sin(vW.x * 0.9 + vW.z * 0.4 + uTime * 1.4) + sin(vW.z * 1.1 - vW.x * 0.3 - uTime * 1.1);
  float glint = smoothstep(1.5, 2.0, ripple) * 0.08;
  vec3 deep = vec3(0.02, 0.10, 0.17);
  vec3 sky = vec3(0.30, 0.62, 0.72);
  vec3 col = mix(deep, sky, fres * 0.7) + vec3(0.31, 0.82, 0.91) * glint;
  gl_FragColor = vec4(col, uOpacity * (0.75 + fres * 0.25));
  #include <colorspace_fragment>
}`

const PTS_VS = /* glsl */ `
attribute float aT;
attribute float aD;
uniform float uProg;
uniform float uSize;
uniform float uLive;
uniform float uMaxD;
varying vec3 vC;
varying float vA;
void main(){
  float age = uProg - aT;
  float on = step(0.0, age);
  float fresh = exp(-max(age, 0.0) * 400.0) * uLive;
  vec4 mv = modelViewMatrix * vec4(position + vec3(0.0, 0.15, 0.0), 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = on * uSize * (1.0 + fresh * 2.5) * (200.0 / -mv.z);
  float t = clamp(aD / uMaxD, 0.0, 1.0);
  vec3 c = t < 0.5 ? mix(vec3(0.55, 1.0, 0.55), vec3(0.2, 0.85, 0.95), t * 2.0) : mix(vec3(0.2, 0.85, 0.95), vec3(0.15, 0.35, 1.0), (t - 0.5) * 2.0);
  vC = mix(c * 0.55, vec3(0.8, 1.0, 1.0), fresh * 0.8);
  vA = on;
}`

const PTS_FS = /* glsl */ `
varying vec3 vC;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > 0.25) discard;
  gl_FragColor = vec4(vC * vA, 1.0);
}`

const buildBoat = ({ THREE }: SceneCtx) => {
  const g = new THREE.Group()
  // casco: contorno visto de cima, com proa afinada, extrudado na vertical
  const s = new THREE.Shape()
  s.moveTo(-2.2, -0.9)
  s.lineTo(1.2, -0.9)
  s.quadraticCurveTo(2.6, -0.6, 3.1, 0)
  s.quadraticCurveTo(2.6, 0.6, 1.2, 0.9)
  s.lineTo(-2.2, 0.9)
  s.lineTo(-2.2, -0.9)
  const hullGeo = new THREE.ExtrudeGeometry(s, { depth: 0.75, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 })
  hullGeo.rotateX(-Math.PI / 2)
  hullGeo.translate(0, -0.35, 0)
  const alu = new THREE.MeshStandardMaterial({ color: '#c7d3dc', metalness: 0.75, roughness: 0.35 })
  g.add(new THREE.Mesh(hullGeo, alu))
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 1.86), new THREE.MeshStandardMaterial({ color: C.navy, roughness: 0.5 }))
  stripe.position.set(0.3, 0.12, 0)
  g.add(stripe)
  const bench = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 1.6), new THREE.MeshStandardMaterial({ color: '#3a4a58' }))
  bench.position.set(-0.4, 0.45, 0)
  g.add(bench)
  // motor de popa
  const motor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.45), new THREE.MeshStandardMaterial({ color: '#1b2128', roughness: 0.4 }))
  motor.position.set(-2.45, 0.35, 0)
  g.add(motor)
  // operador estilizado
  const op = new THREE.Group()
  const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.9, 10), new THREE.MeshStandardMaterial({ color: '#4f8fc8', roughness: 0.8 }))
  shirt.position.y = 0.95
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshStandardMaterial({ color: '#8a5a3c', roughness: 0.8 }))
  head.position.y = 1.6
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 12), new THREE.MeshStandardMaterial({ color: '#2a3440' }))
  cap.position.y = 1.75
  op.add(shirt, head, cap)
  op.position.set(-1.6, 0, 0)
  g.add(op)
  // mastro com antena GNSS (sobre o transdutor)
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), new THREE.MeshStandardMaterial({ color: '#d6d2ca', metalness: 0.6, roughness: 0.3 }))
  mast.position.set(0.6, 1.9, 1.05)
  g.add(mast)
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.24, 20), new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: 0.5 }))
  ant.position.set(0.6, 3.55, 1.05)
  g.add(ant)
  // haste do transdutor, descendo pela lateral até dentro da água
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.8, 8), new THREE.MeshStandardMaterial({ color: '#9aa7b2', metalness: 0.6 }))
  pole.position.set(0.6, -0.4, 1.05)
  g.add(pole)
  const head2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.2, 12), new THREE.MeshBasicMaterial({ color: C.cyan }))
  head2.position.set(0.6, -1.3, 1.05)
  g.add(head2)
  // coletora no banco
  const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.36), new THREE.MeshBasicMaterial({ color: C.greenLit }))
  tablet.position.set(0.1, 0.6, 0.3)
  tablet.rotation.z = 0.5
  g.add(tablet)
  g.scale.setScalar(1.7)
  return { g, transducer: new THREE.Vector3(0.6, -1.3, 1.05) }
}

export async function build(ctx: SceneCtx): Promise<Updater> {
  const { THREE, scene, camera, lowPower } = ctx

  // ---------- leito + margens
  const W = 190, H = 124
  const geo = new THREE.PlaneGeometry(W, H, lowPower ? 190 : 300, lowPower ? 124 : 196)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as InstanceType<typeof THREE.BufferAttribute>
  const aD = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const y = groundAt(x, z)
    pos.setY(i, y)
    aD[i] = shore(x, z) < 1 ? depth(x, z) : -1
  }
  geo.setAttribute('aD', new THREE.BufferAttribute(aD, 1))
  geo.computeVertexNormals()
  const bedU = { uReveal: { value: 0 }, uContour: { value: 0 }, uBg: { value: new THREE.Color(C.bg) }, uMaxD: { value: MAX_D } }
  scene.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: BED_VS, fragmentShader: BED_FS, uniforms: bedU })))

  // ---------- água
  const waterU = { uTime: { value: 0 }, uOpacity: { value: 0.92 }, uCam: { value: new THREE.Vector3() } }
  const water = new THREE.Mesh(
    new THREE.ShapeGeometry(new THREE.Shape(shoreline(200, 1.03).map(([x, z]) => new THREE.Vector2(x, -z))), 1).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({ vertexShader: WATER_VS, fragmentShader: WATER_FS, uniforms: waterU, transparent: true, depthWrite: false })
  )
  water.renderOrder = 2
  scene.add(water)

  // ---------- linhas de sondagem (tracejadas, verdes)
  const lines = LINE_SEGS.map(l => {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(l.x0, 0.12, l.z), new THREE.Vector3(l.x1, 0.12, l.z)])
    const line = new THREE.Line(g, new THREE.LineDashedMaterial({ color: C.greenLit, dashSize: 1.4, gapSize: 0.9, transparent: true, opacity: 0.9 }))
    line.computeLineDistances()
    line.renderOrder = 3
    scene.add(line)
    return line
  })

  // ---------- barco
  const boat = buildBoat(ctx)
  scene.add(boat.g)
  const boatMats: { opacity: number; transparent: boolean }[] = []
  boat.g.traverse(o => {
    const m = (o as InstanceType<typeof THREE.Mesh>).material as InstanceType<typeof THREE.MeshStandardMaterial> | undefined
    if (m && !boatMats.includes(m)) {
      m.transparent = true
      boatMats.push(m)
    }
  })

  // ---------- pontos de profundidade (gerados ao longo do percurso, num leque transversal)
  const N = lowPower ? 14000 : 30000
  const pPos = new Float32Array(N * 3)
  const pT = new Float32Array(N)
  const pD = new Float32Array(N)
  let sd = 5
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < N; i++) {
    const s = rnd()
    const b = boatAt(s)
    const len = Math.hypot(b.dx, b.dz) || 1
    const across = (rnd() * 2 - 1) * 2.6
    const x = b.x + (-b.dz / len) * across
    const z = b.z + (b.dx / len) * across
    const d = depth(x, z)
    pPos.set([x, -d, z], i * 3)
    pT[i] = s
    pD[i] = d
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  pGeo.setAttribute('aT', new THREE.BufferAttribute(pT, 1))
  pGeo.setAttribute('aD', new THREE.BufferAttribute(pD, 1))
  const ptsU = { uProg: { value: 0 }, uSize: { value: lowPower ? 1.5 : 1.15 }, uLive: { value: 1 }, uMaxD: { value: MAX_D } }
  const pts = new THREE.Points(pGeo, new THREE.ShaderMaterial({ vertexShader: PTS_VS, fragmentShader: PTS_FS, uniforms: ptsU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  pts.renderOrder = 4
  scene.add(pts)

  // ---------- sonar: cone tênue + anéis que descem até o fundo
  const coneMat = new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 32, 1, true), coneMat)
  cone.renderOrder = 5
  scene.add(cone)
  const RINGS = 5
  const rings = Array.from({ length: RINGS }, () => {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
    )
    m.renderOrder = 5
    scene.add(m)
    return m
  })
  const echo = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#bff6ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  )
  echo.renderOrder = 5
  scene.add(echo)

  // ---------- esteira (espuma atrás do barco)
  const WAKE = 140
  const wPos = new Float32Array(WAKE * 3)
  const wAge = new Float32Array(WAKE)
  const wGeo = new THREE.BufferGeometry()
  wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3))
  wGeo.setAttribute('aAge', new THREE.BufferAttribute(wAge, 1))
  const wake = new THREE.Points(
    wGeo,
    new THREE.ShaderMaterial({
      vertexShader: `attribute float aAge; varying float vA; void main(){ vA = 1.0 - aAge; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (2.0 + aAge * 6.0) * (160.0 / -mv.z); }`,
      fragmentShader: `varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; if (dot(d,d) > 0.25) discard; gl_FragColor = vec4(vec3(0.85, 0.97, 1.0) * vA * 0.55, 1.0); }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  )
  wake.frustumCulled = false
  wake.renderOrder = 4
  scene.add(wake)
  let wHead = 0
  let wLastX = 1e9, wLastZ = 1e9

  // ---------- sinal GNSS do céu até a antena
  const sigGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()])
  const sigMat = new THREE.LineBasicMaterial({ color: C.greenLit, transparent: true, opacity: 0.5 })
  const sig = new THREE.Line(sigGeo, sigMat)
  sig.frustumCulled = false
  scene.add(sig)
  const sigArr = sigGeo.attributes.position as InstanceType<typeof THREE.BufferAttribute>

  const target = new THREE.Vector3()
  const tdc = new THREE.Vector3()
  let yaw = 0
  const startX = LINE_SEGS[0].x0 - 14
  const startZ = LINE_SEGS[0].z - 4

  return (p, t, dt) => {
    const nav = seg(p, NAV0, NAV1)
    const enter = ease(seg(p, 0.1, NAV0))
    const b = boatAt(nav)
    const bx = nav > 0 ? b.x : lerp(startX, b.x, enter)
    const bz = nav > 0 ? b.z : lerp(startZ, b.z, enter)
    const bob = Math.sin(t * 2.2) * 0.08
    boat.g.position.set(bx, 0.15 + bob, bz)
    const want = nav > 0 ? Math.atan2(-b.dz, b.dx) : Math.atan2(-(b.z - startZ), b.x - startX)
    let dyaw = want - yaw
    while (dyaw > Math.PI) dyaw -= Math.PI * 2
    while (dyaw < -Math.PI) dyaw += Math.PI * 2
    yaw += dyaw * Math.min(1, dt * 6 + (dt === 0 ? 1 : 0))
    boat.g.rotation.set(Math.sin(t * 1.7) * 0.03, yaw, Math.sin(t * 2.2 + 1) * 0.04)

    // linhas se desenham, uma a uma, da margem para dentro
    lines.forEach((l, i) => {
      const f = ease(seg(p, 0.02 + i * 0.022, 0.06 + i * 0.022))
      const L = LINE_SEGS[i]
      const posA = l.geometry.attributes.position as InstanceType<typeof THREE.BufferAttribute>
      posA.setX(1, lerp(L.x0, L.x1, Math.max(0.001, f)))
      posA.needsUpdate = true
      l.computeLineDistances()
      l.visible = f > 0.01
      ;(l.material as InstanceType<typeof THREE.LineDashedMaterial>).opacity = 0.9 * (1 - 0.75 * seg(p, 0.55, 0.7))
    })

    // sonar
    const sounding = seg(p, NAV0 - 0.01, NAV0 + 0.01) * (1 - seg(p, NAV1 - 0.01, NAV1 + 0.01))
    tdc.copy(boat.transducer).applyMatrix4(boat.g.matrixWorld)
    if (dt === 0) boat.g.updateMatrixWorld(), tdc.copy(boat.transducer).applyMatrix4(boat.g.matrixWorld)
    const floor = -depth(tdc.x, tdc.z)
    const span = Math.max(0.5, tdc.y - floor)
    cone.visible = sounding > 0.01
    cone.scale.set(span * 0.22, span, span * 0.22)
    cone.position.set(tdc.x, (tdc.y + floor) / 2, tdc.z)
    coneMat.opacity = 0.13 * sounding
    rings.forEach((r, i) => {
      const k = (t * 1.6 + i / RINGS) % 1
      r.visible = sounding > 0.01
      r.position.set(tdc.x, lerp(tdc.y, floor + 0.2, k), tdc.z)
      const rad = 0.3 + span * 0.22 * k
      r.scale.set(rad, 1, rad)
      ;(r.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = sounding * (1 - k * 0.6) * 0.85
    })
    const ek = (t * 1.6) % (1 / RINGS) * RINGS
    echo.visible = sounding > 0.01
    echo.position.set(tdc.x, floor + 0.25, tdc.z)
    echo.scale.setScalar(0.6 + span * 0.2 * (0.6 + ek * 0.6))
    ;(echo.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = sounding * (1 - ek) * 0.7

    // pontos
    ptsU.uProg.value = nav
    ptsU.uLive.value = 1 - seg(p, NAV1, NAV1 + 0.04)
    ptsU.uSize.value = (lowPower ? 1.5 : 1.15) * (1 - 0.35 * seg(p, 0.55, 0.75))

    // esteira
    if (Math.hypot(bx - wLastX, bz - wLastZ) > 0.5 && p > 0.1 && p < NAV1 + 0.02) {
      const back = -2.6
      wPos.set([bx + Math.cos(yaw) * back + (Math.random() - 0.5) * 0.5, 0.1, bz - Math.sin(yaw) * back + (Math.random() - 0.5) * 0.5], wHead * 3)
      wAge[wHead] = 0
      wHead = (wHead + 1) % WAKE
      wLastX = bx
      wLastZ = bz
    }
    for (let i = 0; i < WAKE; i++) wAge[i] = Math.min(1, wAge[i] + dt * 0.35)
    wGeo.attributes.position.needsUpdate = true
    wGeo.attributes.aAge.needsUpdate = true
    wake.visible = p < 0.6

    // GNSS
    sigArr.setXYZ(0, bx - 30, 90, bz - 40)
    sigArr.setXYZ(1, boat.g.position.x, boat.g.position.y + 3.6, boat.g.position.z)
    sigArr.needsUpdate = true
    sigMat.opacity = 0.18 + 0.4 * sounding * (0.5 + 0.5 * Math.sin(t * 8))
    sig.visible = p > 0.12 && p < NAV1 + 0.03

    // água some, fundo aparece, curvas
    const reveal = ease(seg(p, NAV1 + 0.02, 0.72))
    waterU.uOpacity.value = 0.92 - reveal * 0.8
    waterU.uTime.value = t
    bedU.uReveal.value = Math.max(reveal, 0.08 * sounding)
    bedU.uContour.value = ease(seg(p, 0.8, 0.94))
    boat.g.visible = p < 0.7
    const fadeBoat = 1 - seg(p, 0.6, 0.7)
    boatMats.forEach(m => (m.opacity = fadeBoat))

    // câmera: vista aérea → acompanha o barco → desce para ver o fundo → abre para a planta
    const portrait = ctx.portrait()
    const follow = ease(seg(p, 0.14, 0.24) * (1 - seg(p, 0.46, 0.56)))
    const a = -0.5 + p * 0.9
    const R = lerp(portrait ? 250 : 140, portrait ? 120 : 72, follow) - reveal * 8 + seg(p, 0.85, 1) * 10
    const y = lerp(105, 46, follow) - reveal * 22 + seg(p, 0.82, 1) * 34
    camera.position.set(Math.sin(a) * R + bx * follow, y, Math.cos(a) * R + bz * follow)
    target.set(bx * follow, -reveal * 7, bz * follow)
    camera.lookAt(target)
    waterU.uCam.value.copy(camera.position)
  }
}
