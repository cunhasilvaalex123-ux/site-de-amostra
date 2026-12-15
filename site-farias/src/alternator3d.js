import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/*
  Alternador modelado por código (peças reais de um alternador automotivo),
  desmontado e montado pela rolagem. Eixo do alternador = Y local; a polia fica em -Y.
*/

const CAPTIONS = [
  { from: 0, to: 0.1, t: 'Montado, como chega na oficina', d: 'Role a página para desmontar peça por peça. Volte para montar de novo.' },
  { from: 0.1, to: 0.3, t: 'Polia', d: 'A correia do motor gira a polia, e a polia gira o eixo do alternador.', part: 'pulley' },
  { from: 0.3, to: 0.48, t: 'Rotor', d: 'Um eletroímã que gira. As escovas levam corrente até ele pelos anéis coletores.', part: 'rotor' },
  { from: 0.48, to: 0.62, t: 'Estator', d: 'Bobinas de cobre fixas. O rotor girando dentro delas gera corrente alternada, em três fases.', part: 'stator' },
  { from: 0.62, to: 0.76, t: 'Placa retificadora', d: 'Os diodos transformam a corrente alternada em contínua, que é a que a bateria aceita.', part: 'rectifier' },
  { from: 0.76, to: 0.9, t: 'Regulador e porta-escovas', d: 'Controla a tensão perto de 14 V para carregar a bateria sem sobrecarregar.', part: 'regulator' },
  { from: 0.9, to: 1.01, t: 'Na Farias', d: 'O alternador é desmontado, limpo, e as peças gastas são trocadas: rolamento, placa retificadora, porta-escovas.' },
];

const LABELS = {
  pulley: 'Polia', front: 'Tampa dianteira', rotor: 'Rotor', stator: 'Estator',
  rear: 'Tampa traseira', rectifier: 'Placa retificadora', regulator: 'Regulador', cover: 'Capa traseira',
};

// [parte, deslocamento no eixo ao desmontar, início, fim (em progresso da rolagem), deslocamento radial]
const EXPLODE = {
  bolts: [-2.25, 0.08, 0.18, 0],
  pulley: [-1.95, 0.12, 0.26, 0],
  front: [-1.3, 0.2, 0.34, 0],
  rotor: [-0.62, 0.3, 0.46, 0],
  stator: [0, 0, 1, 0],
  cover: [2.35, 0.5, 0.6, 0],
  regulator: [1.85, 0.56, 0.7, 0.32],
  rectifier: [1.42, 0.62, 0.76, 0],
  rear: [0.78, 0.7, 0.84, 0],
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

// ---------- materiais ----------
function materials() {
  const M = (o) => new THREE.MeshStandardMaterial(o);
  return {
    alu: M({ color: 0xc9ccd1, metalness: 0.88, roughness: 0.34 }),
    cast: M({ color: 0x9a9fa6, metalness: 0.78, roughness: 0.55 }),
    inside: new THREE.MeshStandardMaterial({ color: 0x0d0e10, metalness: 0.2, roughness: 0.9, side: THREE.DoubleSide }),
    steel: M({ color: 0x44484e, metalness: 0.85, roughness: 0.32 }),
    dark: M({ color: 0x24272b, metalness: 0.7, roughness: 0.45 }),
    copper: M({ color: 0xc27a3e, metalness: 1, roughness: 0.3 }),
    plastic: M({ color: 0x161719, metalness: 0.05, roughness: 0.55 }),
    carbon: M({ color: 0x2b2b2b, metalness: 0.1, roughness: 0.8 }),
    red: M({ color: 0xe3101b, metalness: 0.1, roughness: 0.4 }),
    lam: M({ color: 0x3a3e44, metalness: 0.9, roughness: 0.38 }),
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

function housing(M, { side, windows, ribs, ears }) {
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

function buildPulley(M) {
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

function buildRotor(M) {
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

function buildStator(M) {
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

function buildRectifier(M) {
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

function buildRegulator(M) {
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

function buildCover(M) {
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

function buildBolts(M) {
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

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- montagem ----------
export function initAlternator() {
  const sec = document.getElementById('alternador');
  const canvas = document.getElementById('alt3d');
  const capBox = document.getElementById('alt3dCaptions');
  const labelBox = document.getElementById('alt3dLabels');
  const bar = document.getElementById('alt3dBar');
  const hint = document.getElementById('alt3dHint');

  capBox.innerHTML = CAPTIONS.map((c) => `<p><b>${c.t}</b>${c.d}</p>`).join('');
  const caps = [...capBox.children];

  if (!webglOk()) { sec.classList.add('no-webgl'); return; }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 6); scene.add(key);
  const rimLight = new THREE.PointLight(0xff2a33, 22, 14, 1.6); rimLight.position.set(3.5, 1.5, -3); scene.add(rimLight);
  const fill = new THREE.DirectionalLight(0x9fb4ff, 0.5); fill.position.set(4, -2, 3); scene.add(fill);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const M = materials();

  const root = new THREE.Group(); scene.add(root);           // gira para mostrar em 3/4
  const model = new THREE.Group(); root.add(model);          // eixo Y → X na tela

  const parts = {
    bolts: buildBolts(M), pulley: buildPulley(M),
    front: housing(M, { side: -1, windows: 6, ribs: 30, ears: [Math.PI] }),
    rotor: buildRotor(M), stator: buildStator(M),
    rear: housing(M, { side: 1, windows: 8, ribs: 30, ears: [Math.PI, 0] }),
    rectifier: buildRectifier(M), regulator: buildRegulator(M), cover: buildCover(M),
  };
  const holders = {};
  for (const k in parts) { const h = new THREE.Group(); h.add(parts[k]); model.add(h); holders[k] = h; }

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.95; scene.add(shadow);

  // âncoras das etiquetas (no topo de cada peça)
  const anchors = { pulley: [0, -1.02, 0.36], front: [0, -0.5, 0.72], rotor: [0, 0, 0.45], stator: [0, 0, 0.66], rear: [0, 0.45, 0.72], rectifier: [0, 0.8, 0.56], regulator: [0.3, 0.95, 0.25], cover: [0, 0.97, 0.64] };
  const labels = {};
  for (const k in anchors) {
    const el = document.createElement('span'); el.className = 'alt3d-label'; el.textContent = LABELS[k];
    labelBox.appendChild(el); labels[k] = { el, v: new THREE.Vector3(...anchors[k]) };
  }

  let portrait = false;
  let target = 0, p = 0, needs = true, visible = false, raf = 0;
  const tmp = new THREE.Vector3();

  function layout() {
    const w = sec.clientWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    portrait = w / h < 0.95;
    model.rotation.set(0, 0, portrait ? Math.PI : -Math.PI / 2);
    // distância para caber a peça desmontada inteira
    const span = portrait ? 10.4 : 8.6;
    const vfov = (camera.fov * Math.PI) / 180;
    const fitH = portrait ? span / 2 / Math.tan(vfov / 2) : 0;
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const fitW = portrait ? 0 : span / 2 / Math.tan(hfov / 2);
    const dist = Math.max(fitH, fitW, 6) * 1.04;
    camera.position.set(0, dist * 0.2, dist);
    camera.lookAt(0, 0, 0);
    root.position.set(portrait ? 0 : Math.min(1.1, dist * 0.08), portrait ? -1.9 : -0.35, 0);
    shadow.visible = !portrait;
    camera.updateProjectionMatrix();
    needs = true;
  }

  function apply(pr) {
    for (const k in EXPLODE) {
      const [off, a, b, rad] = EXPLODE[k];
      const t = ease(clamp01((pr - a) / (b - a)));
      holders[k].position.set(rad * t, off * t, 0);
    }
    parts.rotor.rotation.y = pr * Math.PI * 3;
    parts.pulley.rotation.y = pr * Math.PI * 3;
    root.rotation.y = portrait ? 0.35 - pr * 0.2 : 0.42 - pr * 0.24;
    root.rotation.x = portrait ? 0.12 : 0.16 - pr * 0.06;
    bar.style.transform = `scaleX(${pr})`;
    if (hint) hint.style.opacity = pr > 0.04 ? '0' : '1';

    const ci = CAPTIONS.findIndex((c) => pr >= c.from && pr < c.to);
    caps.forEach((c, i) => c.classList.toggle('on', i === ci));
    const activePart = CAPTIONS[ci]?.part;

    root.updateMatrixWorld(true);
    const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
    for (const k in labels) {
      const L = labels[k];
      const ex = EXPLODE[k];
      const shown = k === 'stator' ? pr > 0.46 : clamp01((pr - ex[2]) / 0.05);
      tmp.copy(L.v); holders[k].localToWorld(tmp); tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * w, y = (-tmp.y * 0.5 + 0.5) * h;
      L.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -140%)`;
      L.el.style.opacity = String(portrait && k !== activePart ? 0 : +shown);
      L.el.classList.toggle('on', k === activePart);
    }
  }

  function frame() {
    raf = 0;
    if (!visible) return;
    const d = target - p;
    p += Math.abs(d) < 0.0005 ? d : d * 0.12;
    if (needs || Math.abs(d) > 0.00005) {
      apply(p);
      renderer.render(scene, camera);
      needs = false;
    }
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(frame); };

  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { target = self.progress; start(); },
  });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) { needs = true; start(); } }, { rootMargin: '10% 0px' }).observe(sec);
  new ResizeObserver(() => { layout(); start(); }).observe(sec);
  window.addEventListener('resize', layout);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); sec.classList.add('no-webgl'); });

  layout();
  apply(0);
  renderer.render(scene, camera);
  ScrollTrigger.refresh();
}
