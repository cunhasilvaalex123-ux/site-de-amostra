import * as THREE from 'three'
import { SITE, height, LOT } from './height.js'
import aereoSrc from '../assets/terreno-aereo.webp'

/**
 * Núcleo das cenas 3D "Veja a medição acontecer".
 *
 * Cada serviço tem um módulo em src/scenes/<cena>.ts que exporta `build(ctx)`: monta os objetos na cena e
 * devolve uma função chamada a cada quadro com o progresso da rolagem (0 a 1), o tempo e o delta.
 * Este arquivo cuida do resto: renderer, câmera, luz, redimensionamento, pausa fora da tela e descarte.
 *
 * Para criar uma cena nova: copie uma das existentes, registre em SCENES (abaixo) e em src/scenes/hud.ts.
 */

export type SceneKind = 'topografia' | 'georreferenciamento' | 'aereo' | 'batimetria' | 'hibrido' | 'laser'
export type SceneHandle = { setProgress: (p: number) => void; dispose: () => void }
export type Updater = (p: number, t: number, dt: number) => void

export type SceneCtx = {
  THREE: typeof THREE
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  host: HTMLElement
  /** Camada HTML sobre o canvas, para etiquetas (coordenadas, cotas) projetadas da cena */
  labels: HTMLElement
  /** Tela em pé (celular): afaste a câmera */
  portrait: () => boolean
  /** Celular ou aparelho fraco: use menos pontos e partículas */
  lowPower: boolean
  /** Registra algo para ser descartado quando a cena sair */
  track: <T extends { dispose: () => void }>(d: T) => T
  /** Terreno ilustrativo compartilhado (foto aérea + relevo + curvas de nível), carregado sob demanda */
  terrain: () => Promise<Terrain>
}

// ---------------------------------------------------------------- paleta (cores da M3T no escuro)
export const C = {
  bg: '#061726',
  navy: '#033968',
  green: '#258d19',
  greenLit: '#5bd14a',
  cyan: '#4fd1e8',
  white: '#eef5f7',
  steel: '#9fb3c3'
}

// ---------------------------------------------------------------- escala e utilitários
// 1 unidade = 10 m; alturas exageradas para o relevo ler bem
export const SX = 10
export const EXAG = 2.4
export const BASE = 810
export const wx = (xm: number) => (xm - SITE.w / 2) / SX
export const wz = (ym: number) => (ym - SITE.h / 2) / SX
export const wy = (h: number) => ((h - BASE) / SX) * EXAG
export const groundY = (x: number, z: number) =>
  wy(height(clamp(x * SX + SITE.w / 2, 0, SITE.w), clamp(z * SX + SITE.h / 2, 0, SITE.h)))

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Gerador pseudoaleatório com semente: a cena é igual em toda visita */
export const rng = (seed = 7) => {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

// ---------------------------------------------------------------- terreno compartilhado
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
uniform float uScanR;
uniform vec3 uBg;
uniform vec3 uAccent;
uniform vec3 uLine;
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
  vec3 relief = mix(vec3(0.012, 0.035, 0.065), vec3(0.03, 0.075, 0.11), t) * (0.45 + 1.1 * dif);
  vec3 col = mix(relief, photo, uPhoto);
  float w = fwidth(vH);
  float minor = 1.0 - smoothstep(0.0, w * 1.4, abs(fract(vH + 0.5) - 0.5));
  float major = 1.0 - smoothstep(0.0, w * 2.0, abs(fract(vH / 5.0 + 0.5) - 0.5) * 5.0);
  col = mix(col, uLine * 0.5, minor * uContour * 0.6);
  col = mix(col, uLine * 1.25, major * uContour);
  if (uScanOn > 0.0) {
    vec2 d = abs(vW.xz - uScan.xz);
    float m = max(d.x, d.y);
    float inside = step(m, uScanR);
    float edge = inside * smoothstep(uScanR * 0.88, uScanR, m);
    float sweep = inside * smoothstep(0.6, 0.0, abs(fract(vW.z * 0.12 - uTime * 0.9) - 0.5));
    col += uAccent * (inside * 0.08 + edge * 0.9 + sweep * 0.12) * uScanOn;
  }
  float lot = inLot(vW.xz);
  float pulse = 0.75 + 0.25 * sin(uTime * 3.0);
  col = mix(col, col * 0.55 + uAccent * 0.3 * pulse, lot * uFill);
  vec2 e = abs(vW.xz) / vec2(80.0, 50.0);
  col = mix(uBg, col, smoothstep(1.0, 0.8, max(e.x, e.y)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`

export type Terrain = {
  mesh: THREE.Mesh
  /** uPhoto (foto 0–1), uContour (curvas 0–1), uFill (lote aceso 0–1), uScanOn/uScan/uScanR (quadro de varredura) */
  uniforms: Record<string, THREE.IUniform>
}

const buildTerrain = (tex: THREE.Texture, lowPower: boolean): Terrain => {
  const geo = new THREE.PlaneGeometry(160, 100, lowPower ? 160 : 260, lowPower ? 100 : 162)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const aH = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const xm = pos.getX(i) * SX + SITE.w / 2
    const ym = pos.getZ(i) * SX + SITE.h / 2
    const h = height(clamp(xm, 0, SITE.w), clamp(ym, 0, SITE.h))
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
    uScanR: { value: 7 },
    uTime: { value: 0 },
    uScan: { value: new THREE.Vector3() },
    uBg: { value: new THREE.Color(C.bg) },
    uAccent: { value: new THREE.Color(C.greenLit) },
    uLine: { value: new THREE.Color(C.greenLit) },
    uLot: { value: LOT.map(([x, y]) => new THREE.Vector2(wx(x), wz(y))) }
  }
  const mat = new THREE.ShaderMaterial({ vertexShader: TERRAIN_VS, fragmentShader: TERRAIN_FS, uniforms })
  return { mesh: new THREE.Mesh(geo, mat), uniforms }
}

// ---------------------------------------------------------------- registro das cenas
const SCENES: Record<SceneKind, () => Promise<{ build: (ctx: SceneCtx) => Promise<Updater> | Updater }>> = {
  topografia: () => import('./topografia'),
  georreferenciamento: () => import('./georreferenciamento'),
  aereo: () => import('./aereo'),
  batimetria: () => import('./batimetria'),
  hibrido: () => import('./hibrido'),
  laser: () => import('./laser')
}

export async function mountScene(host: HTMLElement, kind: SceneKind, labels: HTMLElement): Promise<SceneHandle> {
  const lowPower = window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4
  const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(C.bg, 1)
  renderer.domElement.className = 'scene-canvas'
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(C.bg, 170, 340)
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 1200)
  scene.add(new THREE.HemisphereLight('#e6f2ff', '#0b2238', 1.5))
  const sun = new THREE.DirectionalLight('#fff6e8', 2.3)
  sun.position.set(-60, 90, -40)
  scene.add(sun)

  const disposables: { dispose: () => void }[] = []
  let terrainP: Promise<Terrain> | null = null
  let terrainU: Terrain['uniforms'] | null = null

  const ctx: SceneCtx = {
    THREE,
    scene,
    camera,
    renderer,
    host,
    labels,
    lowPower,
    portrait: () => host.clientWidth / Math.max(1, host.clientHeight) < 1,
    track: d => (disposables.push(d), d),
    terrain: () =>
      (terrainP ??= new THREE.TextureLoader().loadAsync(aereoSrc).then(tex => {
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = 8
        disposables.push(tex)
        const t = buildTerrain(tex, lowPower)
        scene.add(t.mesh)
        terrainU = t.uniforms
        return t
      }))
  }

  const mod = await SCENES[kind]()
  const update = await mod.build(ctx)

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

  let p = 0
  let time = 0
  let raf = 0
  let visible = false
  let last = performance.now()
  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    if (terrainU) terrainU.uTime.value = time
    update(p, time, dt)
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
  update(p, time, 0)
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
        m.geometry?.dispose()
        const mat = m.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach(x => x.dispose())
        else mat?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
      labels.replaceChildren()
    }
  }
}
