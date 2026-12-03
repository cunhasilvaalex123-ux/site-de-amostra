import { useEffect, useRef, useState } from 'react'
import { SITE, height, LOT } from './terrain/height.js'
import beforeSrc from './field/before.webp'
import afterSrc from './field/after.webp'

/**
 * The surveyed estate as a live 3D block model. The section pins while it is scrolled through: the camera flies
 * down from the satellite view, circles the block, and the terrain changes layer at each quarter (aerial photo,
 * hypsometric relief, glowing contours, the final plan) with a shockwave that sweeps the new layer across it.
 * Drag to turn it; the cursor reads the ground's coordinates and elevation; two clicks measure a distance on the
 * terrain. Three.js loads only when the section comes near, renders only while it is on screen.
 */

const LAYERS = [
  { id: 'foto', label: 'Foto aérea', note: 'O terreno como ele é hoje' },
  { id: 'relevo', label: 'Relevo', note: 'Altitudes em cores, sombras do sol' },
  { id: 'curvas', label: 'Curvas de nível', note: 'Uma linha a cada metro de altura' },
  { id: 'planta', label: 'Planta final', note: 'A entrega: divisas, marcos e cotas' }
]

const fmt = (v: number, d = 1) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })

// World units: 1 unit = 10 m, heights exaggerated so the relief reads at a glance
const SX = 10
const EXAG = 2.4
const BASE = 810
const toWorld = (xm: number, ym: number, h: number) => [(xm - SITE.w / 2) / SX, ((h - BASE) / SX) * EXAG, (ym - SITE.h / 2) / SX] as const

export default function Terrain3D() {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const hudRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const [layer, setLayer] = useState(0)
  const [shown, setShown] = useState(false)
  const [failed, setFailed] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const root = rootRef.current!
    const stage = stageRef.current!
    let disposed = false
    let cleanup = () => {}

    const boot = async () => {
      const THREE = await import('three')
      if (disposed) return

      let renderer: import('three').WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
      } catch {
        setFailed(true)
        return
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 1.75))
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.setClearColor(0x0e0e0e, 1)
      renderer.domElement.className = 'absolute inset-0 h-full w-full'
      renderer.domElement.style.touchAction = 'pan-y'
      stage.prepend(renderer.domElement)

      const scene = new THREE.Scene()
      scene.fog = new THREE.Fog(0x0e0e0e, 260, 520)
      const camera = new THREE.PerspectiveCamera(34, 1, 1, 2000)

      /* ---------------- terrain */
      const SEG_X = 320
      const SEG_Z = 200
      const geo = new THREE.PlaneGeometry(SITE.w / SX, SITE.h / SX, SEG_X, SEG_Z)
      geo.rotateX(-Math.PI / 2)
      const pos = geo.attributes.position as import('three').BufferAttribute
      const heightAttr = new Float32Array(pos.count)
      for (let i = 0; i < pos.count; i++) {
        const xm = pos.getX(i) * SX + SITE.w / 2
        const ym = pos.getZ(i) * SX + SITE.h / 2
        const h = height(xm, ym)
        heightAttr[i] = h
        pos.setY(i, ((h - BASE) / SX) * EXAG)
      }
      geo.setAttribute('aHeight', new THREE.BufferAttribute(heightAttr, 1))
      geo.computeVertexNormals()

      const loader = new THREE.TextureLoader()
      const texBefore = loader.load(beforeSrc)
      const texAfter = loader.load(afterSrc)
      for (const t of [texBefore, texAfter]) {
        t.colorSpace = THREE.SRGBColorSpace
        t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      }

      const uniforms = {
        uBefore: { value: texBefore },
        uAfter: { value: texAfter },
        uFrom: { value: 0 },
        uTo: { value: 0 },
        uReveal: { value: 999 },
        uCenter: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
        uHover: { value: new THREE.Vector3(0, 0, 0) },
        uHoverOn: { value: 0 },
        uScan: { value: 0 }
      }

      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: /* glsl */ `
          attribute float aHeight;
          varying vec2 vUv;
          varying vec3 vPos;
          varying vec3 vN;
          varying float vH;
          void main(){
            vUv = uv;
            vH = aHeight;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vPos = w.xyz;
            vN = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D uBefore, uAfter;
          uniform float uFrom, uTo, uReveal, uTime, uHoverOn, uScan;
          uniform vec2 uCenter;
          uniform vec3 uHover;
          varying vec2 vUv;
          varying vec3 vPos;
          varying vec3 vN;
          varying float vH;

          float iso(float v, float w){
            float d = abs(fract(v - 0.5) - 0.5);
            return 1.0 - smoothstep(0.0, fwidth(v) * w, d);
          }
          vec3 ramp(float t){
            vec3 a = vec3(0.13, 0.32, 0.27), b = vec3(0.36, 0.55, 0.30), c = vec3(0.86, 0.80, 0.45), d = vec3(0.93, 0.55, 0.30), e = vec3(0.98, 0.92, 0.84);
            t = clamp(t, 0.0, 1.0);
            if (t < 0.25) return mix(a, b, t / 0.25);
            if (t < 0.55) return mix(b, c, (t - 0.25) / 0.3);
            if (t < 0.8) return mix(c, d, (t - 0.55) / 0.25);
            return mix(d, e, (t - 0.8) / 0.2);
          }
          vec3 layer(float id, float light){
            if (id < 0.5) return texture2D(uBefore, vUv).rgb * (0.78 + 0.32 * light);
            if (id < 1.5) return ramp((vH - 774.0) / 73.0) * (0.35 + 0.85 * light);
            if (id < 2.5) {
              vec3 base = vec3(0.07) + vec3(0.05) * light;
              float minor = iso(vH, 1.2);
              float major = iso(vH / 5.0, 1.6);
              float pulse = 0.55 + 0.45 * sin(vH * 0.9 - uTime * 3.2);
              base += vec3(0.95, 0.9, 0.82) * minor * 0.32 * pulse;
              base += vec3(1.0, 0.5, 0.3) * major * (0.75 + 0.25 * pulse);
              return base;
            }
            return texture2D(uAfter, vUv).rgb * (0.86 + 0.18 * light);
          }
          void main(){
            vec3 n = normalize(vN);
            float light = clamp(dot(n, normalize(vec3(-0.5, 0.8, -0.35))), 0.0, 1.0);
            float d = distance(vPos.xz, uCenter);
            vec3 col = d < uReveal ? layer(uTo, light) : layer(uFrom, light);
            // The shockwave front of a layer change
            float ring = 1.0 - smoothstep(0.0, 2.2, abs(d - uReveal));
            col += vec3(1.0, 0.45, 0.2) * ring * 1.4;
            // A survey scan line sweeping the block
            float scan = 1.0 - smoothstep(0.0, 0.5, abs(vPos.x - uScan));
            col += vec3(1.0, 0.55, 0.3) * scan * 0.35;
            // The cursor: a ring and a crosshair on the ground
            float hd = distance(vPos.xz, uHover.xz);
            float hr = (1.0 - smoothstep(0.0, 0.35, abs(hd - 3.2))) + (1.0 - smoothstep(0.0, 0.25, abs(hd - 1.2)));
            float cross = (1.0 - smoothstep(0.0, 0.18, min(abs(vPos.x - uHover.x), abs(vPos.z - uHover.z)))) * (1.0 - smoothstep(3.0, 6.0, hd));
            col = mix(col, vec3(1.0, 0.55, 0.3), clamp(hr + cross * 0.8, 0.0, 1.0) * uHoverOn);
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`
      })
      mat.extensions = { ...(mat.extensions ?? {}), derivatives: true } as never
      const terrain = new THREE.Mesh(geo, mat)
      scene.add(terrain)

      /* ---------------- the block's cut sides: soil strata down to a base */
      const BOTTOM = -14
      const sideGeo = new THREE.BufferGeometry()
      const sv: number[] = []
      const sd: number[] = []
      const edge = (pts: [number, number][]) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const [ax, az] = pts[i]
          const [bx, bz] = pts[i + 1]
          const ay = ((height(ax * SX + SITE.w / 2, az * SX + SITE.h / 2) - BASE) / SX) * EXAG
          const by = ((height(bx * SX + SITE.w / 2, bz * SX + SITE.h / 2) - BASE) / SX) * EXAG
          sv.push(ax, ay, az, bx, by, bz, ax, BOTTOM, az, bx, by, bz, bx, BOTTOM, bz, ax, BOTTOM, az)
          sd.push(0, 0, ay - BOTTOM, 0, 0, ay - BOTTOM)
        }
      }
      const hw = SITE.w / SX / 2
      const hd = SITE.h / SX / 2
      const line = (x0: number, z0: number, x1: number, z1: number, n: number) =>
        Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n] as [number, number])
      edge(line(-hw, hd, hw, hd, 160))
      edge(line(hw, hd, hw, -hd, 100))
      edge(line(hw, -hd, -hw, -hd, 160))
      edge(line(-hw, -hd, -hw, hd, 100))
      sideGeo.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3))
      sideGeo.computeVertexNormals()
      const sideMat = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        vertexShader: /* glsl */ `
          varying float vY; varying vec3 vN;
          void main(){ vY = position.y; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          varying float vY; varying vec3 vN;
          void main(){
            float t = vY;
            vec3 top = vec3(0.32, 0.22, 0.14), mid = vec3(0.55, 0.33, 0.2), deep = vec3(0.2, 0.16, 0.14);
            vec3 col = mix(deep, mix(mid, top, smoothstep(-2.0, 8.0, t)), smoothstep(-14.0, -4.0, t));
            col *= 0.85 + 0.15 * sin(t * 2.4) ;
            col *= 0.55 + 0.45 * abs(normalize(vN).x * 0.6 + normalize(vN).z * 0.8);
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`
      })
      scene.add(new THREE.Mesh(sideGeo, sideMat))

      // A dark floor grid under the block
      const grid = new THREE.GridHelper(600, 60, 0x3a2a22, 0x1f1f1f)
      grid.position.y = BOTTOM - 0.05
      scene.add(grid)

      /* ---------------- the estate boundary, draped over the ground and glowing */
      const lotPts: import('three').Vector3[] = []
      for (let i = 0; i < LOT.length; i++) {
        const [ax, ay] = LOT[i]
        const [bx, by] = LOT[(i + 1) % LOT.length]
        for (let k = 0; k < 30; k++) {
          const xm = ax + ((bx - ax) * k) / 30
          const ym = ay + ((by - ay) * k) / 30
          const [x, y, z] = toWorld(xm, ym, height(xm, ym))
          lotPts.push(new THREE.Vector3(x, y + 0.6, z))
        }
      }
      lotPts.push(lotPts[0].clone())
      const lotLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(lotPts), new THREE.LineBasicMaterial({ color: 0xff814d, transparent: true, opacity: 0.95 }))
      scene.add(lotLine)
      const markGeo = new THREE.CylinderGeometry(0.35, 0.35, 4, 12)
      markGeo.translate(0, 2, 0)
      const markMat = new THREE.MeshBasicMaterial({ color: 0xff814d })
      const marks = LOT.map(([xm, ym]) => {
        const [x, y, z] = toWorld(xm, ym, height(xm, ym))
        const m = new THREE.Mesh(markGeo, markMat)
        m.position.set(x, y, z)
        scene.add(m)
        return m
      })

      /* ---------------- measuring pins */
      const pinGeo = new THREE.CylinderGeometry(0.12, 0.12, 6, 8)
      pinGeo.translate(0, 3, 0)
      const headGeo = new THREE.SphereGeometry(0.75, 20, 14)
      headGeo.translate(0, 6.4, 0)
      const pinMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
      const headMat = new THREE.MeshBasicMaterial({ color: 0xff814d })
      type Pin = { group: import('three').Group; xm: number; ym: number; h: number }
      const pins: Pin[] = []
      let measureLine: import('three').Line | null = null

      const clearMeasure = () => {
        for (const p of pins) scene.remove(p.group)
        pins.length = 0
        if (measureLine) scene.remove(measureLine)
        measureLine = null
        measureRef.current!.style.opacity = '0'
      }

      const addPin = (xm: number, ym: number) => {
        if (pins.length >= 2) clearMeasure()
        const h = height(xm, ym)
        const [x, y, z] = toWorld(xm, ym, h)
        const g = new THREE.Group()
        g.add(new THREE.Mesh(pinGeo, pinMat), new THREE.Mesh(headGeo, headMat))
        g.position.set(x, y, z)
        g.scale.setScalar(0.01)
        scene.add(g)
        pins.push({ group: g, xm, ym, h })
        if (pins.length === 2) {
          const [a, b] = pins
          const pts: import('three').Vector3[] = []
          let ground = 0
          let prev: [number, number, number] | null = null
          for (let k = 0; k <= 80; k++) {
            const pxm = a.xm + ((b.xm - a.xm) * k) / 80
            const pym = a.ym + ((b.ym - a.ym) * k) / 80
            const ph = height(pxm, pym)
            if (prev) ground += Math.hypot(pxm - prev[0], pym - prev[1], ph - prev[2])
            prev = [pxm, pym, ph]
            const [wx, wy, wz] = toWorld(pxm, pym, ph)
            pts.push(new THREE.Vector3(wx, wy + 0.5, wz))
          }
          measureLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 1.2, gapSize: 0.7 }))
          measureLine.computeLineDistances()
          scene.add(measureLine)
          const flat = Math.hypot(b.xm - a.xm, b.ym - a.ym)
          const el = measureRef.current!
          el.innerHTML = `<b>${fmt(flat, 1)} m</b><span>no plano</span><b>${fmt(ground, 1)} m</b><span>sobre o terreno</span><b>${b.h - a.h >= 0 ? '+' : ''}${fmt(b.h - a.h, 2)} m</b><span>desnível</span>`
          el.style.opacity = '1'
        }
      }

      /* ---------------- camera, scroll and interaction */
      const state = {
        p: 0, // scroll progress through the section
        intro: 0, // 0 satellite view -> 1 oblique view
        introT: -1,
        az: -0.6,
        drag: 0,
        dragEl: 0,
        layer: 0,
        hover: null as null | { xm: number; ym: number; h: number }
      }

      const raycaster = new THREE.Raycaster()
      const ndc = new THREE.Vector2()
      let pointerDirty = false
      let pointerOn = false
      let down: { x: number; y: number; az: number; el: number; moved: boolean; touch: boolean } | null = null

      const pick = () => {
        raycaster.setFromCamera(ndc, camera)
        const hit = raycaster.intersectObject(terrain, false)[0]
        if (!hit) return null
        const xm = hit.point.x * SX + SITE.w / 2
        const ym = hit.point.z * SX + SITE.h / 2
        return { xm, ym, h: height(xm, ym), point: hit.point }
      }

      const onMove = (e: PointerEvent) => {
        const r = stage.getBoundingClientRect()
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        pointerDirty = true
        pointerOn = true
        if (down) {
          const dx = e.clientX - down.x
          const dy = e.clientY - down.y
          if (Math.hypot(dx, dy) > 6) down.moved = true
          state.drag = down.az + dx * 0.006
          if (!down.touch) state.dragEl = Math.max(-0.35, Math.min(0.45, down.el + dy * 0.003))
        }
        wake()
      }
      const onDown = (e: PointerEvent) => {
        down = { x: e.clientX, y: e.clientY, az: state.drag, el: state.dragEl, moved: false, touch: e.pointerType === 'touch' }
        onMove(e)
      }
      const onUp = (e: PointerEvent) => {
        if (down && !down.moved) {
          const r = stage.getBoundingClientRect()
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
          const hit = pick()
          if (hit) addPin(hit.xm, hit.ym)
        }
        down = null
        wake()
      }
      const onLeave = () => {
        pointerOn = false
        down = null
        uniforms.uHoverOn.value = 0
        hudRef.current!.dataset.on = ''
        wake()
      }
      renderer.domElement.addEventListener('pointermove', onMove)
      renderer.domElement.addEventListener('pointerdown', onDown)
      window.addEventListener('pointerup', onUp)
      renderer.domElement.addEventListener('pointerleave', onLeave)

      // Layer changes: a shockwave from the centre of the block sweeps the new layer in
      let reveal = { from: 0, to: 0, t0: -1 }
      const setLayerIdx = (i: number) => {
        if (i === state.layer) return
        uniforms.uFrom.value = reveal.t0 >= 0 ? uniforms.uTo.value : state.layer
        uniforms.uTo.value = i
        reveal = { from: state.layer, to: i, t0: performance.now() }
        uniforms.uReveal.value = 0
        state.layer = i
        setLayer(i)
      }

      const resize = () => {
        const r = stage.getBoundingClientRect()
        renderer.setSize(r.width, r.height, false)
        camera.aspect = r.width / r.height
        camera.fov = r.width / r.height < 1 ? 52 : 34
        camera.updateProjectionMatrix()
        wake()
      }

      const readScroll = () => {
        const r = root.getBoundingClientRect()
        const max = Math.max(1, r.height - window.innerHeight)
        state.p = Math.max(0, Math.min(1, -r.top / max))
        setProgress(state.p)
        const idx = Math.min(3, Math.floor(Math.max(0, state.p - 0.04) / 0.24))
        setLayerIdx(idx)
      }

      let raf = 0
      let visible = false
      let last = performance.now()
      const tmp = new THREE.Vector3()
      const frame = (now: number) => {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        uniforms.uTime.value += dt
        if (state.introT < 0) state.introT = now
        state.intro = Math.min(1, (now - state.introT) / 2600)
        const ease = 1 - Math.pow(1 - state.intro, 4)

        // Camera: from straight down and far to an oblique orbit; the scroll turns it, the drag adds to it
        const az = state.az + state.p * 1.9 + state.drag + (1 - ease) * 1.2
        const el = THREE.MathUtils.lerp(1.45, 0.62 + state.p * 0.12, ease) + state.dragEl
        const portrait = camera.aspect < 1
        const radius = THREE.MathUtils.lerp(460, portrait ? 330 : 232, ease) - state.p * 18
        camera.position.set(Math.sin(az) * Math.cos(el) * radius, Math.sin(el) * radius, Math.cos(az) * Math.cos(el) * radius)
        camera.lookAt(0, -2, 0)

        if (reveal.t0 >= 0) {
          const k = Math.min(1, (now - reveal.t0) / 1100)
          uniforms.uReveal.value = (1 - Math.pow(1 - k, 3)) * 110
          if (k >= 1) {
            uniforms.uFrom.value = uniforms.uTo.value
            uniforms.uReveal.value = 999
            reveal.t0 = -1
          }
        }

        uniforms.uScan.value = ((uniforms.uTime.value * 22) % 220) - 110
        marks.forEach((m, i) => m.scale.setScalar(0.6 + 0.4 * (0.5 + 0.5 * Math.sin(uniforms.uTime.value * 3 + i))))
        for (const p of pins) p.group.scale.setScalar(Math.min(1, p.group.scale.x + dt * 5))
        ;(lotLine.material as import('three').LineBasicMaterial).opacity = state.layer === 0 || state.layer === 2 ? 0.95 : 0.55

        if (pointerDirty && pointerOn) {
          pointerDirty = false
          const hit = pick()
          const hud = hudRef.current!
          if (hit) {
            uniforms.uHover.value.copy(hit.point)
            uniforms.uHoverOn.value = 1
            hud.dataset.on = '1'
            hud.querySelector('[data-e]')!.textContent = fmt(SITE.east0 + hit.xm, 1)
            hud.querySelector('[data-n]')!.textContent = fmt(SITE.north0 + SITE.h - hit.ym, 1)
            hud.querySelector('[data-h]')!.textContent = `${fmt(hit.h, 2)} m`
          } else {
            uniforms.uHoverOn.value = 0
            hud.dataset.on = ''
          }
        }

        // Pin labels follow their pins on screen
        const labels = labelsRef.current!
        const r = stage.getBoundingClientRect()
        labels.innerHTML = ''
        pins.forEach((p, i) => {
          tmp.copy(p.group.position)
          tmp.y += 8
          tmp.project(camera)
          const x = ((tmp.x + 1) / 2) * r.width
          const y = ((1 - tmp.y) / 2) * r.height
          const el = document.createElement('div')
          el.className = 'gf-t3-pin'
          el.style.transform = `translate(${x}px, ${y}px)`
          el.innerHTML = `<b>P${i + 1}</b> ${fmt(p.h, 2)} m`
          labels.appendChild(el)
        })

        renderer.render(scene, camera)
        if (visible) raf = requestAnimationFrame(frame)
      }
      const wake = () => {
        if (!raf && visible) raf = requestAnimationFrame(frame)
      }

      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting
          if (visible) {
            setShown(true)
            last = performance.now()
            wake()
          } else {
            cancelAnimationFrame(raf)
            raf = 0
          }
        },
        { threshold: 0 }
      )
      io.observe(stage)
      const ro = new ResizeObserver(resize)
      ro.observe(stage)
      const onScroll = () => {
        readScroll()
        wake()
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      resize()
      readScroll()

      cleanup = () => {
        cancelAnimationFrame(raf)
        io.disconnect()
        ro.disconnect()
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('pointerup', onUp)
        renderer.dispose()
        geo.dispose()
        mat.dispose()
        texBefore.dispose()
        texAfter.dispose()
        renderer.domElement.remove()
      }
    }

    // Load three.js only when the section is about to be seen
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        boot().catch(() => setFailed(true))
      },
      { rootMargin: '900px 0px' }
    )
    near.observe(root)

    return () => {
      disposed = true
      near.disconnect()
      cleanup()
    }
  }, [])

  const goTo = (i: number) => {
    const root = rootRef.current!
    const r = root.getBoundingClientRect()
    const max = r.height - window.innerHeight
    window.scrollTo({ top: window.scrollY + r.top + (0.05 + i * 0.24 + 0.08) * max, behavior: 'smooth' })
  }

  return (
    <section ref={rootRef} data-shown={shown || undefined} className='gf-t3 relative h-[420vh] bg-[#0e0e0e] text-[#f2ede4]'>
      <style>{T3_CSS}</style>
      <div ref={stageRef} className='sticky top-0 h-[100svh] w-full overflow-hidden'>
        {failed && (
          <div className='absolute inset-0'>
            <img src={afterSrc} alt='' className='h-full w-full object-cover opacity-70' />
          </div>
        )}
        <div ref={labelsRef} className='pointer-events-none absolute inset-0' />

        <div className='pointer-events-none absolute left-0 right-0 top-0 px-6 pt-20 md:px-12 md:pt-24'>
          <p className='gf-t3-eyebrow'>Modelo digital do terreno · 3D interativo</p>
          <h2 className='gf-t3-title'>
            <span><span>O seu terreno,</span></span>
            <span><span className='text-[#ff814d]'>em três dimensões.</span></span>
          </h2>
        </div>

        <div className='absolute bottom-0 left-0 right-0 flex flex-col gap-4 px-6 pb-6 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10'>
          <div ref={hudRef} className='gf-t3-hud'>
            <div className='gf-t3-hud-title'>Leitura do cursor</div>
            <div className='gf-t3-hud-grid'>
              <span>E</span><b data-e>—</b>
              <span>N</span><b data-n>—</b>
              <span>Cota</span><b data-h>—</b>
            </div>
            <div className='gf-t3-hint'>Arraste para girar · clique em dois pontos para medir</div>
          </div>
          <div className='gf-t3-layers'>
            {LAYERS.map((l, i) => (
              <button key={l.id} type='button' onClick={() => goTo(i)} data-active={layer === i || undefined} className='gf-t3-chip'>
                <span className='gf-t3-chip-n'>{String(i + 1).padStart(2, '0')}</span>
                <span className='gf-t3-chip-l'>{l.label}</span>
                <span className='gf-t3-chip-bar'>
                  <i style={{ transform: `scaleX(${Math.max(0, Math.min(1, (progress - 0.04 - i * 0.24) / 0.24))})` }} />
                </span>
              </button>
            ))}
            <p className='gf-t3-note' key={layer}>{LAYERS[layer].note}</p>
            <p className='gf-t3-mhint col-span-full'>Arraste para girar · toque em dois pontos para medir</p>
          </div>
        </div>

        <div ref={measureRef} className='gf-t3-measure' />
      </div>
    </section>
  )
}

const T3_CSS = `
.gf-t3-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#ff814d;opacity:0;transform:translateX(-30px);transition:all .8s cubic-bezier(.16,1,.3,1) .1s}
.gf-t3-title{margin-top:14px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;letter-spacing:-.025em;font-size:clamp(34px,5.6vw,88px);line-height:.92}
.gf-t3-title>span{display:block;overflow:hidden}
.gf-t3-title>span>span{display:inline-block;transform:translateY(110%) skewY(8deg);transition:transform 1.1s cubic-bezier(.16,1,.3,1)}
.gf-t3-title>span:nth-child(2)>span{transition-delay:.12s}
.gf-t3[data-shown] .gf-t3-eyebrow{opacity:1;transform:none}
.gf-t3[data-shown] .gf-t3-title>span>span{transform:none}
.gf-t3-hud{pointer-events:none;width:min(100%,300px);padding:14px 16px;border:1px solid rgba(242,237,228,.14);background:rgba(14,14,14,.62);backdrop-filter:blur(10px);border-radius:14px;font-family:'Geist Mono',ui-monospace,monospace}
.gf-t3-hud-title{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:rgba(242,237,228,.5)}
.gf-t3-hud-grid{margin-top:10px;display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:13px}
.gf-t3-hud-grid span{color:rgba(242,237,228,.45)}
.gf-t3-hud-grid b{font-weight:500;color:#f2ede4;text-align:right;transition:color .2s}
.gf-t3-hud[data-on="1"] .gf-t3-hud-grid b{color:#ff814d}
.gf-t3-mhint{font-family:'Geist Mono',monospace;font-size:10.5px;color:rgba(242,237,228,.6)}
@media (max-width:767px){.gf-t3-hud{display:none}}
@media (min-width:768px){.gf-t3-mhint{display:none}}
.gf-t3-hint{margin-top:10px;font-size:10.5px;color:rgba(242,237,228,.55)}
.gf-t3-layers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:min(100%,560px)}
@media (min-width:768px){.gf-t3-layers{grid-template-columns:repeat(4,minmax(0,1fr))}}
.gf-t3-chip{position:relative;text-align:left;padding:10px 12px 14px;border-radius:12px;border:1px solid rgba(242,237,228,.14);background:rgba(14,14,14,.6);backdrop-filter:blur(10px);color:rgba(242,237,228,.6);cursor:pointer;transition:all .35s cubic-bezier(.16,1,.3,1)}
.gf-t3-chip:hover{border-color:rgba(255,129,77,.6);color:#f2ede4}
.gf-t3-chip[data-active]{background:#ff814d;border-color:#ff814d;color:#141414;transform:translateY(-4px)}
.gf-t3-chip-n{display:block;font-family:'Geist Mono',monospace;font-size:10px;letter-spacing:.14em}
.gf-t3-chip-l{display:block;margin-top:4px;font-family:Archivo,sans-serif;font-weight:700;font-size:13px}
.gf-t3-chip-bar{position:absolute;left:12px;right:12px;bottom:7px;height:2px;background:rgba(242,237,228,.12);overflow:hidden;border-radius:2px}
.gf-t3-chip-bar i{position:absolute;inset:0;background:#ff814d;transform-origin:left;transform:scaleX(0)}
.gf-t3-chip[data-active] .gf-t3-chip-bar{background:rgba(20,20,20,.2)}
.gf-t3-chip[data-active] .gf-t3-chip-bar i{background:#141414}
.gf-t3-note{grid-column:1/-1;font-family:'Geist Mono',monospace;font-size:11px;color:rgba(242,237,228,.7);animation:gf-t3-note .6s cubic-bezier(.16,1,.3,1)}
@keyframes gf-t3-note{from{opacity:0;transform:translateY(8px);filter:blur(4px)}}
.gf-t3-pin{position:absolute;left:0;top:0;margin:-28px 0 0 -10px;white-space:nowrap;padding:4px 8px;border-radius:7px;background:#f2ede4;color:#141414;font-family:'Geist Mono',monospace;font-size:11px}
.gf-t3-pin b{color:#ff6a2b;font-weight:500}
.gf-t3-measure{position:absolute;right:24px;top:96px;display:grid;grid-template-columns:auto auto;gap:2px 10px;align-items:baseline;padding:14px 16px;border-radius:14px;background:#f2ede4;color:#141414;font-family:'Geist Mono',monospace;opacity:0;transition:opacity .4s;pointer-events:none}
@media (min-width:768px){.gf-t3-measure{right:48px;top:120px}}
.gf-t3-measure b{font-family:Archivo,sans-serif;font-weight:800;font-size:20px}
.gf-t3-measure span{font-size:10.5px;color:rgba(20,20,20,.6)}
`
