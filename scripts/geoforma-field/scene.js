/**
 * GEOFORMA field: the landscapes behind the scroll story, rendered from one Three.js setup.
 *
 *   hero   the open sky over a hazy range of hills and meadows (opaque) and, through the same camera,
 *          the tall grass right in front of the viewer on a transparent background, so the card can
 *          climb out from between the two layers
 *   pic    a mountain massif drawn with survey contour lines in low sun (opaque), and a foreground
 *          band of grass (transparent) that sits over the cards in that panel
 *
 * Terrain is real geometry with heights from fractal noise; the contour lines are drawn in the
 * fragment shader from the world height, every 4 m with a heavier line every 20 m, like a topographic map.
 */
import * as THREE from 'three'

/* ---------------------------------------------------------------- noise (JS, for heights) */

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

const fbm = (x, y, oct = 6) => {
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

// Ridged noise: sharp crests, for mountains
const ridged = (x, y, oct = 6) => {
  let v = 0
  let a = 0.5
  let w = 1
  for (let i = 0; i < oct; i++) {
    let n = 1 - Math.abs(noise(x, y) * 2 - 1)
    n *= n * w
    w = Math.min(1, n * 2)
    v += a * n
    x = x * 2.07 + 3.1
    y = y * 2.07 + 5.3
    a *= 0.5
  }
  return v
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

let seed = 1
const rand = () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

/* ---------------------------------------------------------------- shaders */

const GLSL_NOISE = /* glsl */ `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++){ v += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
`

const skyMaterial = o =>
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      zenith: { value: new THREE.Color(o.zenith) },
      horizon: { value: new THREE.Color(o.horizon) },
      sunDir: { value: o.sunDir.clone().normalize() },
      sunColor: { value: new THREE.Color(o.sunColor) },
      cloud: { value: o.cloud },
      cloudShade: { value: new THREE.Color(o.cloudShade) }
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main(){
        vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
        gl_Position.z = gl_Position.w;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 zenith, horizon, sunDir, sunColor, cloudShade;
      uniform float cloud;
      varying vec3 vDir;
      ${GLSL_NOISE}
      void main(){
        vec3 d = normalize(vDir);
        float up = max(d.y, 0.0);
        vec3 col = mix(horizon, zenith, pow(smoothstep(-0.02, 0.55, up), 0.75));
        float s = max(dot(d, sunDir), 0.0);
        col += sunColor * (pow(s, 6.0) * 0.18 + pow(s, 300.0) * 0.6);
        // cumulus on a plane above: soft, sparse, thinning towards the horizon
        vec2 uv = d.xz / (d.y + 0.06) * 0.55 + vec2(3.0, 1.0);
        float n = fbm(uv * 1.4) * 0.65 + fbm(uv * 4.1 + 7.0) * 0.35;
        float c = smoothstep(0.55 - cloud * 0.18, 0.78, n) * smoothstep(0.0, 0.18, d.y);
        float lit = smoothstep(0.5, 0.95, fbm(uv * 1.4 + sunDir.xz * 0.12));
        vec3 cc = mix(cloudShade, vec3(1.0), 0.65 + 0.35 * lit);
        col = mix(col, cc, c * 0.9);
        // a band of haze right on the horizon
        col = mix(col, horizon * 1.03, (1.0 - smoothstep(0.0, 0.07, abs(d.y))) * 0.5);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  })

const terrainMaterial = o =>
  new THREE.ShaderMaterial({
    uniforms: {
      sunDir: { value: o.sunDir.clone().normalize() },
      sunColor: { value: new THREE.Color(o.sunColor).multiplyScalar(o.sunPower ?? 1) },
      skyAmb: { value: new THREE.Color(o.skyAmb) },
      groundAmb: { value: new THREE.Color(o.groundAmb) },
      fogColor: { value: new THREE.Color(o.fogColor) },
      fogDensity: { value: o.fogDensity },
      low: { value: new THREE.Color(o.low) },
      mid: { value: new THREE.Color(o.mid) },
      rock: { value: new THREE.Color(o.rock) },
      high: { value: new THREE.Color(o.high) },
      heights: { value: new THREE.Vector3(...o.heights) },
      contour: { value: new THREE.Vector4(...o.contour) }, // step, alpha, major alpha, fade distance
      minorColor: { value: new THREE.Color(o.minorColor) },
      majorColor: { value: new THREE.Color(o.majorColor) }
    },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      varying vec3 vNormal;
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        vPos = w.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 sunDir, sunColor, skyAmb, groundAmb, fogColor, low, mid, rock, high, minorColor, majorColor;
      uniform float fogDensity;
      uniform vec3 heights;
      uniform vec4 contour;
      varying vec3 vPos;
      varying vec3 vNormal;
      ${GLSL_NOISE}
      float iso(float v){
        float w = fwidth(v);
        float d = abs(fract(v - 0.5) - 0.5);
        return 1.0 - smoothstep(0.0, w * 1.15, d);
      }
      void main(){
        vec3 n = normalize(vNormal);
        float h = vPos.y;
        float slope = 1.0 - n.y;
        float grain = fbm(vPos.xz * 0.045) - 0.5;
        float speck = vnoise(vPos.xz * 0.9) - 0.5;
        vec3 base = mix(low, mid, smoothstep(heights.x, heights.y, h + grain * 18.0));
        base = mix(base, rock, smoothstep(0.32, 0.6, slope + grain * 0.25));
        base = mix(base, high, smoothstep(heights.z, heights.z + 40.0, h + grain * 30.0) * 0.85);
        float field = fbm(vPos.xz * 0.014 + 11.0);
        base = mix(base, base * vec3(1.12, 1.06, 0.78), smoothstep(0.5, 0.62, field) * 0.6);
        base = mix(base, base * vec3(0.72, 0.82, 0.7), smoothstep(0.42, 0.3, field) * 0.55);
        base *= 1.0 + grain * 0.35 + speck * 0.08;
        float diff = max(dot(n, sunDir), 0.0);
        vec3 amb = mix(groundAmb, skyAmb, n.y * 0.5 + 0.5);
        vec3 col = base * (amb + sunColor * diff);
        float dist = distance(cameraPosition, vPos);
        // survey contours: thin every step, heavy every fifth, fading with distance
        float fade = 1.0 - smoothstep(contour.w * 0.35, contour.w, dist);
        float minor = iso(h / contour.x);
        float major = iso(h / (contour.x * 5.0));
        col = mix(col, minorColor, minor * contour.y * fade);
        col = mix(col, majorColor, major * contour.z * fade);
        float fog = 1.0 - exp(-pow(dist * fogDensity, 1.6));
        col = mix(col, fogColor, fog);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  })

const grassMaterial = o =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      base: { value: new THREE.Color(o.base) },
      tip: { value: new THREE.Color(o.tip) },
      sunDir: { value: o.sunDir.clone().normalize() },
      sunColor: { value: new THREE.Color(o.sunColor) },
      fogColor: { value: new THREE.Color(o.fogColor) },
      fogDensity: { value: o.fogDensity ?? 0 }
    },
    vertexShader: /* glsl */ `
      attribute vec3 aTint;
      attribute vec2 aBend;
      varying float vY;
      varying vec3 vTint;
      varying vec3 vN;
      varying float vDist;
      void main(){
        vec3 p = position;
        float y = uv.y;
        p.x *= (1.0 - y * 0.92);
        p.z += aBend.x * y * y;
        p.x += aBend.y * y * y;
        vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vY = y;
        vTint = aTint;
        vN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.25, 1.0));
        vDist = distance(cameraPosition, w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 base, tip, sunDir, sunColor, fogColor;
      uniform float fogDensity;
      varying float vY;
      varying vec3 vTint;
      varying vec3 vN;
      varying float vDist;
      void main(){
        vec3 col = mix(base, tip, pow(vY, 0.8)) * vTint;
        float l = abs(dot(normalize(vN), sunDir));
        col *= 0.42 + 0.58 * vY + 0.25 * l;
        col += sunColor * pow(vY, 3.0) * 0.18;  // light through the tips
        col = mix(col, fogColor, 1.0 - exp(-vDist * fogDensity));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  })

/* ---------------------------------------------------------------- builders */

const terrain = (size, seg, height, mat) => {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)))
  geo.computeVertexNormals()
  return new THREE.Mesh(geo, mat)
}

// Grass blades scattered over a region of the ground, each one a tapered, bent strip
const grass = ({ count, place, height, width, tint, bend, mat }) => {
  const geo = new THREE.PlaneGeometry(1, 1, 1, 6)
  geo.translate(0, 0.5, 0)
  const mesh = new THREE.InstancedMesh(geo, mat, count)
  const tints = new Float32Array(count * 3)
  const bends = new Float32Array(count * 2)
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  for (let i = 0; i < count; i++) {
    const [x, y, z] = place()
    const h = height(x, z)
    const w = width()
    e.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25)
    q.setFromEuler(e)
    m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(w, h, w))
    mesh.setMatrixAt(i, m)
    const t = tint()
    tints.set(t, i * 3)
    const [bz, bx] = bend()
    bends.set([bz / w, bx / w], i * 2)
  }
  geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3))
  geo.setAttribute('aBend', new THREE.InstancedBufferAttribute(bends, 2))
  mesh.frustumCulled = false
  return mesh
}

const tintOf = (...cols) => {
  const cs = cols.map(c => new THREE.Color(c))
  return () => {
    const c = cs[Math.floor(rand() * cs.length)].clone()
    const k = 0.82 + rand() * 0.32
    return [c.r * k, c.g * k, c.b * k]
  }
}

/* ---------------------------------------------------------------- renderer */

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true })
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.setPixelRatio(1)
document.body.appendChild(renderer.domElement)

// Render at 2x the asked size and halve, for clean edges on the fine blades and contour lines
const shoot = (scene, camera, w, h, clear) => {
  renderer.setSize(w * 2, h * 2, false)
  renderer.setClearColor(0x000000, clear ? 0 : 1)
  renderer.render(scene, camera)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(renderer.domElement, 0, 0, w, h)
  return c
}

const crop = (src, y, h) => {
  const c = document.createElement('canvas')
  c.width = src.width
  c.height = h
  c.getContext('2d').drawImage(src, 0, y, src.width, h, 0, 0, src.width, h)
  return c
}

/* ---------------------------------------------------------------- the hero field */

const hero = (k = 1.5) => {
  const W = Math.round(1412 * k)
  const H = Math.round(1001 * k)
  const sun = new THREE.Vector3(-0.45, 0.62, -0.62)
  const fogColor = '#cfdde3'

  const camera = new THREE.PerspectiveCamera(34, 1412 / 1001, 0.1, 9000)
  camera.position.set(0, 1.25, 0)
  camera.rotation.set(THREE.MathUtils.degToRad(3.5), 0, 0)
  camera.updateMatrixWorld()

  // Meadows rolling away, then a hazy range of hills on the horizon
  const height = (x, z) => {
    const d = Math.hypot(x, z)
    const meadow = (fbm(x / 110, z / 110, 5) - 0.5) * 16 * smooth(8, 160, d)
    const range = smooth(700, 1900, d) * (ridged(x / 900 + 4, z / 900 + 2, 6) * 230 + fbm(x / 400, z / 400, 4) * 60)
    return meadow + range
  }

  const scene = new THREE.Scene()
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(8000, 64, 32),
    skyMaterial({ zenith: '#8fb6d3', horizon: '#e3ebec', sunDir: sun, sunColor: '#fff3dc', cloud: 0.6, cloudShade: '#c9d6e0' })
  )
  scene.add(sky)
  const ground = terrain(
    7000,
    700,
    height,
    terrainMaterial({
      sunDir: sun,
      sunColor: '#fff1d6',
      skyAmb: '#93a9b8',
      groundAmb: '#5c6248',
      fogColor,
      fogDensity: 1 / 2300,
      low: '#7f8f45',
      mid: '#a2a862',
      rock: '#a39a78',
      high: '#bdb7a0',
      heights: [-4, 40, 220],
      contour: [4, 0, 0, 900],
      minorColor: '#e9efdc',
      majorColor: '#fff6e6'
    })
  )
  scene.add(ground)

  // Clumps of trees scattered over the meadows: dark rounded canopies, lit from the sun's side
  seed = 3
  const treeMat = new THREE.ShaderMaterial({
    uniforms: { sunDir: { value: sun.clone().normalize() }, fogColor: { value: new THREE.Color(fogColor) } },
    vertexShader: `
      attribute vec3 aTint;
      varying vec3 vN; varying vec3 vTint; varying float vDist;
      void main(){
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        vTint = aTint; vDist = distance(cameraPosition, w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform vec3 sunDir, fogColor;
      varying vec3 vN; varying vec3 vTint; varying float vDist;
      void main(){
        float d = max(dot(normalize(vN), sunDir), 0.0);
        vec3 col = vTint * (0.45 + 0.75 * d);
        col = mix(col, fogColor, 1.0 - exp(-pow(vDist / 2300.0, 1.6)));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  })
  const crowns = []
  for (let c = 0; c < 60; c++) {
    const d = 260 + Math.pow(rand(), 1.2) * 900
    const a = (rand() - 0.5) * 1.3
    const cx = Math.sin(a) * d
    const cz = -Math.cos(a) * d
    const n = 3 + Math.floor(rand() * 9)
    for (let i = 0; i < n; i++) {
      const x = cx + (rand() - 0.5) * 40
      const z = cz + (rand() - 0.5) * 18
      const r = 1.8 + rand() * 2.2
      crowns.push([x, height(x, z) + r * 1.1, z, r])
    }
  }
  const treeGeo = new THREE.IcosahedronGeometry(1, 3)
  const trees = new THREE.InstancedMesh(treeGeo, treeMat, crowns.length)
  const tint = new Float32Array(crowns.length * 3)
  const tm = new THREE.Matrix4()
  crowns.forEach(([x, y, z, r], i) => {
    tm.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(r, r * 1.15, r))
    trees.setMatrixAt(i, tm)
    const k = 0.8 + rand() * 0.35
    tint.set([0.24 * k, 0.33 * k, 0.16 * k], i * 3)
  })
  treeGeo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3))
  scene.add(trees)
  const sky0 = shoot(scene, camera, W, H, false)
  scene.remove(trees)

  // The grass right in front of the viewer, alone on a transparent background
  scene.remove(sky)
  scene.remove(ground)
  seed = 7
  const blades = grass({
    count: 70000,
    place: () => {
      const d = 1.8 + Math.pow(rand(), 0.85) * 4.6
      const x = (rand() - 0.5) * 2 * (d * 0.47 + 0.4)
      return [x, 0, -d]
    },
    height: (x, z) => {
      const clump = fbm(x * 0.9 + 3, z * 0.9, 3)
      return 0.14 + rand() * 0.24 + clump * 0.3
    },
    width: () => 0.012 + rand() * 0.016,
    tint: tintOf('#8a9a4c', '#a1ac5e', '#7a8a3f', '#b6b26e', '#93a457'),
    bend: () => [(rand() - 0.35) * 0.25, (rand() - 0.5) * 0.22],
    mat: grassMaterial({ base: '#2f3a17', tip: '#d2cf8c', sunDir: sun, sunColor: '#fff2cf', fogColor, fogDensity: 1 / 140 })
  })
  scene.add(blades)
  const blade0 = shoot(scene, camera, W, H, true)
  const top = Math.round(600 * k)
  return { sky: sky0, grass: crop(blade0, top, H - top) }
}

/* ---------------------------------------------------------------- the contour massif */

const massif = (k = 2) => {
  const W = Math.round(698 * k)
  const H = Math.round(601 * k)
  const sun = new THREE.Vector3(0.78, 0.34, -0.2)
  const fogColor = '#d8e1e4'

  const camera = new THREE.PerspectiveCamera(38, 698 / 601, 1, 20000)
  camera.position.set(-80, 470, 980)
  camera.lookAt(10, 150, -380)

  const height = (x, z) => {
    const r = Math.hypot(x / 1.15, z)
    const peak = Math.exp(-(r * r) / (2 * 330 * 330)) * 360
    const crest = ridged(x / 520 + 1.3, z / 520 + 0.7, 6)
    const shoulders = fbm(x / 260, z / 260, 5)
    const far = smooth(900, 2600, Math.hypot(x, z + 900)) * ridged(x / 1100 + 7, z / 1100, 5) * 320
    return peak * (0.55 + crest * 0.75) + shoulders * 70 + far - 40
  }

  const scene = new THREE.Scene()
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(15000, 64, 32),
      skyMaterial({ zenith: '#93b7cf', horizon: '#e6ecea', sunDir: sun, sunColor: '#ffe2bc', cloud: 0.45, cloudShade: '#cdd6dc' })
    )
  )
  const ground = terrain(
    9000,
    900,
    height,
    terrainMaterial({
      sunDir: sun,
      sunColor: '#ffd9a8',
      sunPower: 1.45,
      skyAmb: '#6f8494',
      groundAmb: '#3f3a2e',
      fogColor,
      fogDensity: 1 / 3600,
      low: '#6f7f3e',
      mid: '#93975c',
      rock: '#b69a74',
      high: '#d9cfbb',
      heights: [10, 160, 330],
      contour: [8, 0.5, 0.92, 2600],
      minorColor: '#f6f1e3',
      majorColor: '#ff814d'
    })
  )
  ground.position.z = -500
  scene.add(ground)
  const rock = shoot(scene, camera, W, H, false)

  // Foreground grass for the bottom of the panel, through a camera at eye height
  const fg = new THREE.Scene()
  const eye = new THREE.PerspectiveCamera(38, 698 / 601, 0.05, 100)
  eye.position.set(0, 1.0, 0)
  eye.rotation.set(THREE.MathUtils.degToRad(4), 0, 0)
  eye.updateMatrixWorld()
  seed = 21
  fg.add(
    grass({
      count: 22000,
      place: () => {
        const d = 1.3 + Math.pow(rand(), 0.8) * 2.9
        return [(rand() - 0.5) * 2 * (d * 0.42 + 0.3), 0, -d]
      },
      height: (x, z) => 0.1 + rand() * 0.18 + fbm(x * 1.2, z * 1.2 + 5, 3) * 0.24,
      width: () => 0.01 + rand() * 0.013,
      tint: tintOf('#8a9a4c', '#a1ac5e', '#b8ad6a', '#93a457', '#c2b06e'),
      bend: () => [(rand() - 0.35) * 0.22, (rand() - 0.5) * 0.2],
      mat: grassMaterial({ base: '#3c4320', tip: '#e0c98f', sunDir: sun, sunColor: '#ffd9a6', fogColor, fogDensity: 1 / 90 })
    })
  )
  const fgFull = shoot(fg, eye, W, H, true)
  const top = Math.round(300 * k)
  return { rock, rockfg: crop(fgFull, top, H - top) }
}

window.renderField = async (which = 'all') => {
  const out = {}
  const webp = (c, q) => c.toDataURL('image/webp', q)
  if (which === 'all' || which === 'hero') {
    const h = hero()
    out.sky = webp(h.sky, 0.84)
    out.grass = webp(h.grass, 0.86)
  }
  if (which === 'all' || which === 'pic') {
    const p = massif()
    out.rock = webp(p.rock, 0.84)
    out.rockfg = webp(p.rockfg, 0.86)
  }
  return out
}

window.fieldReady = true
