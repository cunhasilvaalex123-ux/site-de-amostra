import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';

/*
  Peças e materiais compartilhados pelas cenas 3D: alternador modelado por código,
  materiais com textura de rugosidade (metal fundido, aço, plástico) e iluminação
  de uma oficina real (HDRI do Poly Haven, CC0).
*/

export const ENV_URL = '/3d/oficina.hdr';

export function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

let envPromise = null;
/** Luz da oficina real como mapa de ambiente (PMREM), carregada uma vez por renderer. */
export function loadEnv(renderer) {
  const cache = (renderer.__env ??= {});
  if (cache.p) return cache.p;
  envPromise = envPromise || new HDRLoader().loadAsync(ENV_URL);
  cache.p = envPromise.then((hdr) => {
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(renderer);
    const env = pm.fromEquirectangular(hdr).texture;
    pm.dispose();
    return { hdr, env };
  });
  return cache.p;
}

// ---------- texturas procedurais (rugosidade e sujeira leve) ----------
function noiseCanvas(size, { base, amp, blobs = 0, streaks = 0, seed = 1 }) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d');
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  x.fillStyle = `rgb(${base},${base},${base})`; x.fillRect(0, 0, size, size);
  const img = x.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = base + (rnd() - 0.5) * amp;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
  }
  x.putImageData(img, 0, 0);
  for (let i = 0; i < blobs; i++) {
    const r = 4 + rnd() * size * 0.08, px = rnd() * size, py = rnd() * size;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    const v = rnd() > 0.5 ? 255 : 0;
    g.addColorStop(0, `rgba(${v},${v},${v},${0.08 + rnd() * 0.12})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  for (let i = 0; i < streaks; i++) {
    x.strokeStyle = `rgba(255,255,255,${0.03 + rnd() * 0.05})`; x.lineWidth = 1;
    const y = rnd() * size; x.beginPath(); x.moveTo(0, y); x.lineTo(size, y + (rnd() - 0.5) * 6); x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

let texCache = null;
function textures() {
  if (texCache) return texCache;
  texCache = {
    cast: noiseCanvas(256, { base: 150, amp: 70, blobs: 60, seed: 7 }),
    brushed: noiseCanvas(256, { base: 90, amp: 30, streaks: 160, seed: 3 }),
    plastic: noiseCanvas(128, { base: 140, amp: 40, blobs: 20, seed: 11 }),
  };
  texCache.cast.repeat.set(2, 2);
  return texCache;
}

// ---------- materiais ----------
export function materials() {
  const T = textures();
  const M = (o) => new THREE.MeshStandardMaterial(o);
  return {
    alu: M({ color: 0xb4b8be, metalness: 0.9, roughness: 0.4, roughnessMap: T.brushed }),
    cast: M({ color: 0x80858c, metalness: 0.72, roughness: 0.68, roughnessMap: T.cast, bumpMap: T.cast, bumpScale: 1.4 }),
    inside: new THREE.MeshStandardMaterial({ color: 0x0d0e10, metalness: 0.2, roughness: 0.9, side: THREE.DoubleSide }),
    steel: M({ color: 0x4a4e55, metalness: 0.88, roughness: 0.4, roughnessMap: T.brushed }),
    dark: M({ color: 0x1e2024, metalness: 0.5, roughness: 0.55, roughnessMap: T.plastic }),
    copper: M({ color: 0xc27a3e, metalness: 1, roughness: 0.32, roughnessMap: T.brushed }),
    plastic: M({ color: 0x141517, metalness: 0.02, roughness: 0.62, roughnessMap: T.plastic, bumpMap: T.plastic, bumpScale: 0.3 }),
    carbon: M({ color: 0x2b2b2b, metalness: 0.1, roughness: 0.85 }),
    red: M({ color: 0xc80d17, metalness: 0.05, roughness: 0.45 }),
    lam: M({ color: 0x3a3e44, metalness: 0.9, roughness: 0.45, roughnessMap: T.brushed }),
    rubber: M({ color: 0x111214, metalness: 0, roughness: 0.82, roughnessMap: T.plastic }),
    paint: M({ color: 0x1a1b1e, metalness: 0.3, roughness: 0.5, roughnessMap: T.plastic }),
  };
}

// ---------- geometrias ----------
const lathe = (pts, seg = 72) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

function plate(shape, depth, bevel = 0.01) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 48 });
  g.rotateX(-Math.PI / 2); // plano XY → XZ, espessura em +Y
  return g;
}

function sectorHole(r0, r1, a0, a1) {
  const p = new THREE.Path();
  p.absarc(0, 0, r1, a0, a1, false);
  p.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0);
  p.absarc(0, 0, r0, a1, a0, true);
  p.closePath();
  return p;
}

function addAround(group, n, make, radius, y, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * Math.PI * 2;
    const m = make(i);
    m.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
    m.rotation.y = -a;
    group.add(m);
  }
}

export function housing(M, { side, windows, ribs, ears }) {
  // side = -1 (dianteira) ou +1 (traseira). Face externa em y = side*0.72
  const g = new THREE.Group();
  const s = side;
  const face = new THREE.Shape(); face.absarc(0, 0, 0.66, 0, Math.PI * 2, false);
  for (let i = 0; i < windows; i++) {
    const c = (i / windows) * Math.PI * 2 + Math.PI / windows;
    const half = (Math.PI / windows) * 0.62;
    face.holes.push(sectorHole(0.22, 0.54, c - half, c + half));
  }
  const center = new THREE.Path(); center.absarc(0, 0, 0.085, 0, Math.PI * 2, true); face.holes.push(center);
  const faceMesh = new THREE.Mesh(plate(face, 0.04), M.cast);
  faceMesh.position.y = s > 0 ? 0.69 : -0.73;
  g.add(faceMesh);
  // cubo do rolamento
  const boss = new THREE.Mesh(lathe([[0.085, 0], [0.17, 0], [0.17, 0.1], [0.085, 0.1]], 48), M.alu);
  boss.position.y = s > 0 ? 0.73 : -0.83;
  g.add(boss);
  // nervuras (com frestas de ventilação entre elas)
  const ribGeo = new THREE.BoxGeometry(0.045, 0.5, 0.1);
  addAround(g, ribs, () => new THREE.Mesh(ribGeo, M.cast), 0.635, s * 0.44);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.5, 48, 1, true), M.inside);
  inner.position.y = s * 0.44; g.add(inner);
  // anéis de borda
  const rim = new THREE.Mesh(lathe([[0.6, 0], [0.665, 0], [0.665, 0.05], [0.6, 0.05]], 72), M.alu);
  rim.position.y = s > 0 ? 0.17 : -0.22;
  g.add(rim);
  const rim2 = new THREE.Mesh(lathe([[0.6, 0], [0.67, 0], [0.67, 0.035], [0.6, 0.035]], 72), M.alu);
  rim2.position.y = s > 0 ? 0.655 : -0.69;
  g.add(rim2);
  // orelhas de fixação
  ears.forEach((ang) => {
    const sh = new THREE.Shape();
    sh.moveTo(0.58, -0.11); sh.lineTo(0.8, -0.09); sh.absarc(0.82, 0, 0.09, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(0.58, 0.11); sh.closePath();
    const hole = new THREE.Path(); hole.absarc(0.83, 0, 0.042, 0, Math.PI * 2, true); sh.holes.push(hole);
    const ear = new THREE.Mesh(plate(sh, 0.13, 0.008), M.cast);
    ear.rotation.y = -ang;
    ear.position.y = s > 0 ? 0.5 : -0.63;
    g.add(ear);
  });
  return g;
}

export function buildPulley(M) {
  const g = new THREE.Group();
  const pts = [[0.07, -0.17], [0.33, -0.17], [0.33, -0.15]];
  for (let i = 0; i < 6; i++) { const y = -0.13 + i * 0.05; pts.push([0.28, y], [0.315, y + 0.025]); }
  pts.push([0.28, 0.17], [0.33, 0.17], [0.33, 0.19], [0.13, 0.19], [0.13, 0.24], [0.07, 0.24]);
  g.add(new THREE.Mesh(lathe(pts, 96), M.steel));
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), M.alu);
  nut.position.y = -0.21; g.add(nut);
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 32), M.alu);
  washer.position.y = -0.175; g.add(washer);
  g.position.y = -1.02;
  return g;
}

export function buildRotor(M) {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.05, 24), M.alu);
  shaft.position.y = -0.27; g.add(shaft);
  const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.3, 48), M.copper);
  g.add(coil);
  [-1, 1].forEach((s) => {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 48), M.steel);
    disc.position.y = s * 0.2; g.add(disc);
    const claw = new THREE.Shape();
    claw.moveTo(-0.12, 0); claw.lineTo(0.12, 0); claw.lineTo(0.04, 0.36); claw.lineTo(-0.04, 0.36); claw.closePath();
    const cg = new THREE.ExtrudeGeometry(claw, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + (s > 0 ? Math.PI / 6 : 0);
      const m = new THREE.Mesh(cg, M.steel);
      // garra deitada na superfície do cilindro, apontando para o outro lado
      m.position.set(Math.cos(a) * 0.335, s * 0.2, Math.sin(a) * 0.335);
      m.lookAt(Math.cos(a) * 2, s * 0.2, Math.sin(a) * 2);
      m.rotateZ(s > 0 ? Math.PI : 0);
      m.rotateX(0);
      g.add(m);
    }
    // ventoinha interna
    const blade = new THREE.BoxGeometry(0.2, 0.09, 0.022);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const b = new THREE.Mesh(blade, M.alu);
      b.position.set(Math.cos(a) * 0.27, s * 0.29, Math.sin(a) * 0.27);
      b.rotation.y = -a + 0.5;
      g.add(b);
    }
    const fanDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.015, 48), M.alu);
    fanDisc.position.y = s * 0.245; g.add(fanDisc);
  });
  // anéis coletores
  [0.55, 0.62].forEach((y) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.045, 32), M.copper); r.position.y = y; g.add(r); });
  const insul = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 24), M.plastic); insul.position.y = 0.585; g.add(insul);
  // rolamentos
  [-0.78, 0.7].forEach((y) => {
    const b = new THREE.Mesh(lathe([[0.06, -0.035], [0.15, -0.035], [0.15, 0.035], [0.06, 0.035]], 48), M.alu);
    b.position.y = y; g.add(b);
  });
  return g;
}

export function buildStator(M) {
  const g = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const y = -0.16 + i * 0.02;
    const ring = new THREE.Mesh(lathe([[0.455, 0], [0.63, 0], [0.63, 0.017], [0.455, 0.017]], 72), M.lam);
    ring.position.y = y; g.add(ring);
  }
  const tor = new THREE.TorusGeometry(0.045, 0.017, 8, 14, Math.PI);
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const t = new THREE.Mesh(tor, M.copper);
      t.position.set(Math.cos(a) * 0.54, s * 0.165, Math.sin(a) * 0.54);
      t.rotation.y = -a + Math.PI / 2;
      if (s < 0) t.rotation.x = Math.PI;
      g.add(t);
    }
  });
  // saídas das três fases
  for (let i = 0; i < 3; i++) {
    const a = Math.PI * 0.5 + (i - 1) * 0.3;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.54, 0.2, Math.sin(a) * 0.54),
      new THREE.Vector3(Math.cos(a) * 0.5, 0.34, Math.sin(a) * 0.5),
      new THREE.Vector3(Math.cos(a) * 0.44, 0.44, Math.sin(a) * 0.44),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.014, 6), M.copper));
  }
  return g;
}

export function buildRectifier(M) {
  const g = new THREE.Group();
  const horse = (r0, r1) => {
    const s = new THREE.Shape();
    const a0 = Math.PI * 0.62, a1 = Math.PI * 2.38;
    s.absarc(0, 0, r1, a0, a1, false);
    s.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0);
    s.absarc(0, 0, r0, a1, a0, true);
    s.closePath();
    return s;
  };
  const p1 = new THREE.Mesh(plate(horse(0.27, 0.53), 0.03, 0.006), M.alu); p1.position.y = 0.78; g.add(p1);
  const p2 = new THREE.Mesh(plate(horse(0.16, 0.36), 0.03, 0.006), M.cast); p2.position.y = 0.84; g.add(p2);
  const diode = new THREE.CylinderGeometry(0.042, 0.042, 0.05, 20);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * 0.75 + (i / 5) * Math.PI * 1.5;
    const r = i % 2 ? 0.44 : 0.3;
    const d = new THREE.Mesh(diode, M.dark);
    d.position.set(Math.cos(a) * r, i % 2 ? 0.83 : 0.89, -Math.sin(a) * r);
    g.add(d);
  }
  const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.34, 16), M.copper);
  stud.position.set(-0.45, 0.95, 0); g.add(stud);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 20), M.red);
  cap.position.set(-0.45, 1.1, 0); g.add(cap);
  return g;
}

export function buildRegulator(M) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.18), M.plastic);
  g.add(body);
  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.08, 0.16), M.alu);
    fin.position.set(-0.11 + i * 0.044, 0.09, 0); g.add(fin);
  }
  [-0.04, 0.04].forEach((z) => {
    const brush = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.03), M.carbon);
    brush.position.set(0.12, -0.08, z); g.add(brush);
  });
  g.position.set(0.3, 0.86, 0.12);
  return g;
}

export function buildCover(M) {
  const g = new THREE.Group();
  const face = new THREE.Shape(); face.absarc(0, 0, 0.6, 0, Math.PI * 2, false);
  for (let ring = 0; ring < 3; ring++) {
    const r0 = 0.16 + ring * 0.13, r1 = r0 + 0.09;
    const n = 10 + ring * 6;
    for (let i = 0; i < n; i++) {
      const c = (i / n) * Math.PI * 2;
      const half = (Math.PI / n) * 0.55;
      face.holes.push(sectorHole(r0, r1, c - half, c + half));
    }
  }
  const f = new THREE.Mesh(plate(face, 0.025, 0.006), M.plastic);
  f.position.y = 1.02; g.add(f);
  const rim = new THREE.Mesh(lathe([[0.57, 0], [0.61, 0], [0.61, 0.13], [0.57, 0.13]], 72), M.plastic);
  rim.position.y = 0.9; g.add(rim);
  return g;
}

export function buildBolts(M) {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i / 4) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 12), M.alu);
    b.position.set(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6), M.alu);
    h.position.set(Math.cos(a) * 0.6, -0.77, Math.sin(a) * 0.6);
    g.add(b, h);
  }
  return g;
}

export function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}


/** Todas as peças do alternador, montadas. Eixo = Y local; polia em -Y. */
export function buildAlternatorParts(M) {
  return {
    bolts: buildBolts(M), pulley: buildPulley(M),
    front: housing(M, { side: -1, windows: 6, ribs: 30, ears: [Math.PI] }),
    rotor: buildRotor(M), stator: buildStator(M),
    rear: housing(M, { side: 1, windows: 8, ribs: 30, ears: [Math.PI, 0] }),
    rectifier: buildRectifier(M), regulator: buildRegulator(M), cover: buildCover(M),
  };
}
