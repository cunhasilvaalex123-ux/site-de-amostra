import * as THREE from 'three';
import { webglOk, loadEnv, materials, buildAlternatorParts, shadowTexture } from './parts3d.js';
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
  loadEnv(renderer).then(({ env }) => { scene.environment = env; needs = true; start(); }).catch(() => {});
  scene.environmentIntensity = 0.75;
  scene.environmentRotation.y = 1.2;
  const key = new THREE.DirectionalLight(0xfff3e6, 1.7); key.position.set(-3, 5, 6); scene.add(key);
  const rimLight = new THREE.PointLight(0xff2a33, 22, 14, 1.6); rimLight.position.set(3.5, 1.5, -3); scene.add(rimLight);
  const fill = new THREE.DirectionalLight(0x9fb4ff, 0.5); fill.position.set(4, -2, 3); scene.add(fill);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const M = materials();

  const root = new THREE.Group(); scene.add(root);           // gira para mostrar em 3/4
  const model = new THREE.Group(); root.add(model);          // eixo Y → X na tela

  const parts = buildAlternatorParts(M);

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
