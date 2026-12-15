import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GroundedSkybox } from 'three/examples/jsm/objects/GroundedSkybox.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { gsap } from 'gsap';
import { webglOk, loadEnv, materials, buildAlternatorParts, shadowTexture } from './parts3d.js';

/*
  Filme em loop renderizado em tempo real (three.js), sem vídeo e sem IA.
  Carro 3D (CC0) dentro de uma oficina real (HDRI do Poly Haven, CC0, projetado no chão).
  O carro entra, a câmera aproxima com descargas elétricas vermelhas, o capô abre,
  a chave aciona o motor de partida (corrente da bateria pelo cabo positivo), o motor pega
  e o alternador manda corrente pelo B+ de volta para a bateria, que sobe para 14,2 V.
  O carro nunca sai da oficina: o loop escurece e recomeça com o carro chegando.

  Unidades: metros. O carro olha para +Z. Coordenadas do cofre = coordenadas do mundo
  quando o carro está parado na origem.
*/

const CAR_URL = '/3d/carro.glb';
const CAR_SCALE = 2.1;          // o modelo vem com ~1,9 de comprimento
const CAR_LIFT = 0.365;         // base dos pneus no modelo original

// ---------- separação do capô e das rodas (o modelo vem em uma malha só) ----------
const WHEEL = { cy: -0.21, z: [0.532, -0.638], r: 0.16, xin: 0.27 };
const HOOD = { z: 0.48, x: 0.4, y: -0.02, ny: 0.5, hinge: new THREE.Vector3(0, 0.15, 0.47) };

function splitCar(root) {
  let mesh = null;
  root.traverse((o) => { if (o.isMesh && !mesh) mesh = o; });
  const geo = mesh.geometry;
  const P = geo.attributes.position, N = geo.attributes.normal, I = geo.index;
  const body = [], hood = [], wheels = [[], [], [], []];
  const v = new THREE.Vector3();
  for (let t = 0; t < I.count; t += 3) {
    const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2);
    let wheel = true, isHood = true, ny = 0, cx = 0, cz = 0;
    for (const k of [a, b, c]) {
      v.fromBufferAttribute(P, k);
      ny += N.getY(k) / 3; cx += v.x / 3; cz += v.z / 3;
      const dz = Math.min(Math.abs(v.z - WHEEL.z[0]), Math.abs(v.z - WHEEL.z[1]));
      if (!(Math.abs(v.x) > WHEEL.xin && Math.hypot(v.y - WHEEL.cy, dz) < WHEEL.r)) wheel = false;
      if (!(v.z > HOOD.z && Math.abs(v.x) < HOOD.x && v.y > HOOD.y)) isHood = false;
    }
    if (ny < HOOD.ny) isHood = false;
    if (wheel) wheels[(cx > 0 ? 0 : 1) + (cz > 0 ? 0 : 2)].push(a, b, c);
    else if (isHood) hood.push(a, b, c);
    else body.push(a, b, c);
  }
  const part = (idx) => {
    const g = new THREE.BufferGeometry();
    for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    g.setIndex(idx);
    g.computeBoundingSphere();
    return g;
  };
  return { material: mesh.material, body: part(body), hood: part(hood), wheels: wheels.map(part) };
}

// ---------- corrente elétrica: brilho que corre pelo cabo ----------
function flowMaterial(len, dir = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uOn: { value: 0 }, uLen: { value: len }, uDir: { value: dir } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform float uT, uOn, uLen, uDir; varying vec2 vUv;
      void main(){
        float x = vUv.x * uLen * uDir;
        float p = fract((x - uT * 0.55) / 0.09);
        float pulse = smoothstep(0.0, 0.12, p) * (1.0 - smoothstep(0.12, 0.55, p));
        float a = uOn * (0.22 + 1.1 * pulse);
        gl_FragColor = vec4(vec3(1.0, 0.07, 0.09) * 2.6 * a, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
}

function cable(points, r, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.3);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, r, 10), mat);
  mesh.castShadow = true;
  return { curve, mesh, len: curve.getLength() };
}

function glowCable(c, r, dir = 1) {
  const m = flowMaterial(c.len, dir);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(c.curve, 64, r, 10), m);
  mesh.renderOrder = 5;
  return { mesh, u: m.uniforms };
}

// correia em volta de duas polias (no plano YZ), extrudada em X
function beltGeometry(c1, c2, w) {
  const dy = c2.y - c1.y, dz = c2.z - c1.z, d = Math.hypot(dy, dz);
  const th = Math.atan2(dz, dy), al = Math.acos((c1.r - c2.r) / d);
  const loop = (off) => {
    const pts = [];
    const arc = (c, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push(new THREE.Vector2(c.y + Math.cos(a) * (c.r + off), c.z + Math.sin(a) * (c.r + off))); } };
    arc(c2, th - al, th + al, 24);
    arc(c1, th + al, th + Math.PI * 2 - al, 48);
    return pts;
  };
  const shape = new THREE.Shape(loop(0.008));
  shape.holes.push(new THREE.Path(loop(0).reverse()));
  const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false, curveSegments: 1 });
  // forma: x = Y do mundo, y = Z do mundo; extrusão vira X
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getZ(i), pos.getX(i), pos.getY(i));
  g.computeVertexNormals();
  return g;
}

function pulleyMesh(r, w, M) {
  const pts = [[0.012, -w / 2], [r, -w / 2], [r, -w / 2 + 0.004]];
  for (let i = 0; i < 5; i++) { const y = -w / 2 + 0.006 + i * (w - 0.012) / 5; pts.push([r - 0.004, y], [r, y + (w - 0.012) / 10]); }
  pts.push([r, w / 2], [0.012, w / 2]);
  const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 48);
  g.rotateZ(Math.PI / 2); // eixo Y → X
  const m = new THREE.Mesh(g, M.steel);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, w * 1.15, 6).rotateZ(Math.PI / 2), M.alu);
  const grp = new THREE.Group(); grp.add(m, hub);
  m.castShadow = true;
  return grp;
}

// ---------- cofre do motor ----------
// contorno interno da carroceria (vista de cima, lado +x), em metros
const BAY_OUTLINE = [[0.78, 1.0], [0.78, 1.42], [0.75, 1.56], [0.69, 1.67], [0.6, 1.76], [0.45, 1.82], [0, 1.85]];

function bayShape(inset = 0) {
  const pts = BAY_OUTLINE.map(([x, z]) => [Math.max(0, x - inset), Math.min(z, 1.85 - inset)]);
  const all = [...pts.slice().reverse().map(([x, z]) => [-x, z]), ...pts];
  const uniq = all.filter((p, i) => i === 0 || p[0] !== all[i - 1][0] || p[1] !== all[i - 1][1]);
  return new THREE.Shape(uniq.map(([x, z]) => new THREE.Vector2(x, z)));
}

function buildBay(M, labelAnchors) {
  const bay = new THREE.Group();
  const add = (geo, mat, x, y, z, parent = bay) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const rbox = (w, h, d, r, mat, x, y, z, parent) => add(new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z, parent);
  const cyl = (r, l, mat, x, y, z, axis = 'x', parent, seg = 32) => {
    const g = new THREE.CylinderGeometry(r, r, l, seg);
    if (axis === 'x') g.rotateZ(Math.PI / 2); else if (axis === 'z') g.rotateX(Math.PI / 2);
    return add(g, mat, x, y, z, parent);
  };
  const tube = (pts, r, mat, parent = bay) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return add(new THREE.TubeGeometry(c, 40, r, 12), mat, 0, 0, 0, parent);
  };

  const tubMat = new THREE.MeshStandardMaterial({ color: 0x101114, metalness: 0.3, roughness: 0.75, side: THREE.DoubleSide });
  const castDark = M.cast.clone(); castDark.color.set(0x5b5f66);
  const plasticTex = M.plastic;

  // caixa do cofre que acompanha a carroceria
  const floor = new THREE.Mesh(new THREE.ShapeGeometry(bayShape(0)).rotateX(Math.PI / 2), tubMat);
  floor.position.y = 0.32; floor.receiveShadow = true; bay.add(floor);
  const outer = bayShape(0); outer.holes.push(new THREE.Path(bayShape(0.015).getPoints().reverse()));
  const walls = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.42, bevelEnabled: false }).rotateX(-Math.PI / 2), tubMat);
  walls.position.y = 0.32; walls.scale.z = -1; walls.receiveShadow = true; bay.add(walls);
  // torres da suspensão
  [-0.66, 0.66].forEach((x) => { cyl(0.085, 0.42, M.paint, x, 0.55, 1.16, 'y'); cyl(0.05, 0.04, M.steel, x, 0.78, 1.16, 'y'); cyl(0.014, 0.05, M.alu, x, 0.81, 1.16, 'y'); });

  // radiador, mangueiras e ventoinha
  const radMat = new THREE.MeshStandardMaterial({ color: 0x17181b, metalness: 0.65, roughness: 0.5, roughnessMap: M.alu.roughnessMap });
  rbox(1.0, 0.34, 0.035, 0.008, radMat, 0, 0.58, 1.77);
  rbox(1.06, 0.045, 0.06, 0.012, plasticTex, 0, 0.77, 1.77);
  tube([[-0.36, 0.73, 1.75], [-0.34, 0.8, 1.66], [-0.2, 0.8, 1.6], [-0.12, 0.76, 1.52]], 0.021, M.rubber);
  const fan = new THREE.Group(); fan.position.set(0.22, 0.58, 1.72); bay.add(fan);
  add(new THREE.TorusGeometry(0.15, 0.014, 10, 48), plasticTex, 0, 0, 0, fan);
  const blades = new THREE.Group(); fan.add(blades);
  for (let i = 0; i < 7; i++) {
    const p = new THREE.Group(); p.rotation.z = (i / 7) * Math.PI * 2; blades.add(p);
    const bl = add(new THREE.BoxGeometry(0.045, 0.12, 0.006), plasticTex, 0, 0.075, 0, p); bl.rotation.y = 0.5;
  }
  add(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 24).rotateX(Math.PI / 2), M.dark, 0, 0, 0, fan);

  // motor transversal com capa plástica
  const engine = new THREE.Group(); bay.add(engine);
  rbox(0.5, 0.32, 0.28, 0.02, castDark, 0.08, 0.6, 1.36, engine);
  rbox(0.5, 0.05, 0.28, 0.012, castDark, 0.08, 0.78, 1.36, engine);
  rbox(0.46, 0.07, 0.24, 0.03, plasticTex, 0.08, 0.84, 1.35, engine);
  for (let i = 0; i < 5; i++) rbox(0.38, 0.012, 0.016, 0.005, plasticTex, 0.08, 0.878, 1.27 + i * 0.04, engine);
  cyl(0.026, 0.03, M.dark, -0.1, 0.885, 1.44, 'y', engine);
  cyl(0.045, 0.42, plasticTex, 0.08, 0.79, 1.15, 'x', engine);
  for (let i = 0; i < 4; i++) { const x = -0.07 + i * 0.1; tube([[x, 0.79, 1.17], [x, 0.84, 1.2], [x, 0.82, 1.25]], 0.019, plasticTex, engine); }
  rbox(0.4, 0.16, 0.02, 0.006, castDark, 0.08, 0.6, 1.515, engine);
  // filtro de ar sobre o câmbio
  rbox(0.24, 0.12, 0.2, 0.03, plasticTex, -0.48, 0.82, 1.22);
  tube([[-0.36, 0.82, 1.22], [-0.24, 0.84, 1.2], [-0.16, 0.8, 1.17]], 0.035, M.rubber);
  // câmbio
  add(new THREE.CylinderGeometry(0.17, 0.2, 0.3, 40).rotateZ(Math.PI / 2), castDark, -0.34, 0.55, 1.36);
  rbox(0.18, 0.2, 0.24, 0.03, castDark, -0.56, 0.52, 1.36);
  // reservatórios
  const fluid = new THREE.MeshPhysicalMaterial({ color: 0xe7e2d6, roughness: 0.3, transmission: 0, transparent: true, opacity: 0.9 });
  rbox(0.12, 0.12, 0.1, 0.02, fluid, 0.6, 0.72, 1.3);
  cyl(0.03, 0.02, M.dark, 0.6, 0.79, 1.3, 'y');
  rbox(0.08, 0.07, 0.06, 0.015, fluid, -0.62, 0.8, 1.06);
  cyl(0.022, 0.02, new THREE.MeshStandardMaterial({ color: 0xc8a000, roughness: 0.5 }), -0.62, 0.845, 1.06, 'y');
  // caixa de fusíveis
  rbox(0.18, 0.1, 0.14, 0.015, plasticTex, -0.36, 0.84, 1.08);

  // motor de partida (preso ao câmbio, de frente)
  const starterMat = new THREE.MeshStandardMaterial({ color: 0x3b3e44, metalness: 0.6, roughness: 0.4, roughnessMap: M.alu.roughnessMap });
  const starter = new THREE.Group(); starter.position.set(-0.3, 0.67, 1.6); bay.add(starter);
  cyl(0.048, 0.19, starterMat, 0, 0, 0, 'x', starter);
  add(new THREE.CylinderGeometry(0.042, 0.05, 0.07, 32).rotateZ(Math.PI / 2), M.alu, 0.12, 0, 0, starter);
  cyl(0.05, 0.02, M.alu, -0.1, 0, 0, 'x', starter);
  cyl(0.032, 0.13, M.alu, 0.02, 0.075, 0, 'x', starter);
  cyl(0.008, 0.03, M.copper, -0.055, 0.075, 0, 'x', starter);
  add(new THREE.CylinderGeometry(0.016, 0.012, 0.03, 16).rotateZ(Math.PI / 2), M.red, -0.07, 0.075, 0, starter);
  [-0.04, 0.04].forEach((x) => add(new THREE.TorusGeometry(0.049, 0.004, 8, 32).rotateY(Math.PI / 2), M.alu, x, 0, 0, starter));

  // bateria
  const battery = new THREE.Group(); battery.position.set(-0.5, 0.68, 1.55); bay.add(battery);
  const caseMat = new THREE.MeshStandardMaterial({ color: 0x2a2c31, roughness: 0.42, metalness: 0.05 });
  rbox(0.18, 0.19, 0.26, 0.012, caseMat, 0, 0, 0, battery);
  rbox(0.185, 0.022, 0.265, 0.008, new THREE.MeshStandardMaterial({ color: 0x3a3d44, roughness: 0.5 }), 0, 0.104, 0, battery);
  const label = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#16171a'; x.fillRect(0, 0, 512, 256);
    x.fillStyle = '#e3101b'; x.fillRect(0, 200, 512, 18);
    x.fillStyle = '#dcdcdc'; x.font = 'bold 92px sans-serif'; x.fillText('12V', 34, 120);
    x.font = '44px sans-serif'; x.fillText('60Ah   450A', 34, 178);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  const lab = add(new THREE.PlaneGeometry(0.22, 0.11), new THREE.MeshStandardMaterial({ map: label, roughness: 0.55 }), 0.0915, 0, 0, battery);
  lab.rotation.y = Math.PI / 2; lab.castShadow = false;
  const top = add(new THREE.PlaneGeometry(0.2, 0.1), lab.material, -0.03, 0.1155, 0, battery); top.rotation.set(-Math.PI / 2, 0, Math.PI / 2); top.castShadow = false;
  const post = (z, mat) => { cyl(0.014, 0.03, M.alu, 0.04, 0.125, z, 'y', battery); rbox(0.045, 0.03, 0.05, 0.008, mat, 0.04, 0.132, z, battery); };
  post(0.09, M.red); post(-0.09, M.dark);
  rbox(0.2, 0.012, 0.03, 0.004, M.steel, 0, 0.118, 0, battery);

  // alternador (o mesmo modelo da seção de rolagem, montado)
  const alt = new THREE.Group(); alt.position.set(0.44, 0.74, 1.6); alt.scale.setScalar(0.11); alt.rotation.z = Math.PI / 2; bay.add(alt);
  const ap = buildAlternatorParts(M);
  for (const k in ap) { ap[k].traverse((o) => { if (o.isMesh) o.castShadow = true; }); alt.add(ap[k]); }
  rbox(0.05, 0.18, 0.05, 0.01, castDark, 0.4, 0.66, 1.5);

  // polias e correia (plano x = 0.555)
  const crank = pulleyMesh(0.07, 0.03, M); crank.position.set(0.555, 0.42, 1.42); engine.add(crank);
  const idler = pulleyMesh(0.035, 0.03, M); idler.position.set(0.555, 0.62, 1.44); engine.add(idler);
  const belt = new THREE.Mesh(beltGeometry({ y: 0.42, z: 1.42, r: 0.07 }, { y: 0.74, z: 1.6, r: 0.037 }, 0.024), M.rubber);
  belt.position.x = 0.543; belt.castShadow = true; engine.add(belt);

  // cabos
  const red = new THREE.MeshStandardMaterial({ color: 0xb30f18, roughness: 0.45, metalness: 0.05 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: 0.5 });
  const sig = new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.5 });
  const cStarter = cable([[-0.46, 0.815, 1.64], [-0.43, 0.86, 1.7], [-0.37, 0.82, 1.68], [-0.36, 0.77, 1.63], [-0.37, 0.751, 1.6]], 0.011, red);
  const cAlt = cable([[0.33, 0.69, 1.6], [0.28, 0.79, 1.68], [0.12, 0.82, 1.73], [-0.2, 0.82, 1.74], [-0.4, 0.84, 1.71], [-0.46, 0.815, 1.65]], 0.007, red);
  const cKey = cable([[-0.2, 0.72, 1.03], [-0.26, 0.73, 1.25], [-0.33, 0.76, 1.5], [-0.345, 0.75, 1.59]], 0.004, sig);
  const cGnd = cable([[-0.46, 0.815, 1.46], [-0.55, 0.83, 1.4], [-0.66, 0.7, 1.36], [-0.74, 0.6, 1.34]], 0.009, black);
  [cStarter, cAlt, cKey, cGnd].forEach((c) => bay.add(c.mesh));
  const gStarter = glowCable(cStarter, 0.0145, 1);
  const gAlt = glowCable(cAlt, 0.0105, 1);
  const gKey = glowCable(cKey, 0.0075, 1);
  [gStarter, gAlt, gKey].forEach((g) => bay.add(g.mesh));

  const spark = (x, y, z) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.016, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.25, 0.25), transparent: true, opacity: 0, toneMapped: false, depthWrite: false }));
    s.position.set(x, y, z); bay.add(s); return s;
  };
  const sparkAlt = spark(0.33, 0.69, 1.6), sparkBat = spark(-0.46, 0.815, 1.64), sparkSt = spark(-0.37, 0.751, 1.6);

  labelAnchors.push(
    ['Bateria', new THREE.Vector3(-0.5, 0.84, 1.5)],
    ['Motor de partida', new THREE.Vector3(-0.3, 0.73, 1.62)],
    ['Alternador', new THREE.Vector3(0.44, 0.84, 1.6)],
    ['Correia', new THREE.Vector3(0.56, 0.52, 1.5)],
  );

  return { bay, engine, starter, alt: ap, crank, idler, blades, flows: { starter: gStarter.u, alt: gAlt.u, key: gKey.u }, sparks: { alt: sparkAlt, bat: sparkBat, st: sparkSt } };
}

// ---------- descargas elétricas ----------
function makeArcs(n) {
  const group = new THREE.Group();
  const lines = [];
  for (let i = 0; i < n; i++) {
    const g = new LineGeometry();
    g.setPositions(new Float32Array(16 * 3));
    const m = new LineMaterial({ color: 0xff3038, linewidth: i % 2 ? 2.2 : 3.4, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    m.color.setRGB(3.2, 0.25, 0.3);
    const l = new Line2(g, m);
    l.frustumCulled = false;
    group.add(l); lines.push(l);
  }
  const p = new THREE.Vector3();
  const buf = new Float32Array(16 * 3);
  function zap(l, from, to, amp) {
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      p.lerpVectors(from, to, t);
      if (i > 0 && i < 15) { const k = Math.sin(t * Math.PI); p.x += (Math.random() - 0.5) * amp * k; p.y += (Math.random() - 0.2) * amp * k; p.z += (Math.random() - 0.5) * amp * k; }
      buf[i * 3] = p.x; buf[i * 3 + 1] = p.y; buf[i * 3 + 2] = p.z;
    }
    l.geometry.setPositions(buf);
  }
  const setRes = (w, h) => lines.forEach((l) => l.material.resolution.set(w, h));
  return { group, lines, zap, setRes };
}

// ---------- cena ----------
export async function initFilm3d({ reduce }) {
  const screen = document.querySelector('.film-screen');
  const canvas = document.getElementById('film3d');
  const stepsEl = document.getElementById('filmSteps');
  const steps = stepsEl ? [...stepsEl.children] : [];
  const setStep = (i) => steps.forEach((li, k) => li.classList.toggle('on', k === i));
  const volt = document.getElementById('filmVolt');
  const voltBox = document.getElementById('filmHud');
  const fade = document.getElementById('filmFade');
  const labelBox = document.getElementById('filmLabels');

  if (!webglOk()) throw new Error('sem WebGL');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const small = Math.min(screen.clientWidth, window.innerWidth) < 700;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.05, 200);

  const [{ hdr, env }, gltf] = await Promise.all([loadEnv(renderer), new GLTFLoader().loadAsync(CAR_URL)]);
  scene.environment = env;
  scene.environmentIntensity = 1.0;
  const ENV_ROT = 1.9;
  scene.environmentRotation.y = ENV_ROT;
  const sky = new GroundedSkybox(hdr, 2.2, 60);
  sky.position.y = 2.2 - 0.01;
  sky.rotation.y = ENV_ROT;
  scene.add(sky);

  // luz principal (sombras) e luz de trabalho sobre o cofre
  const sun = new THREE.DirectionalLight(0xfff1e0, 1.6);
  sun.position.set(-4, 7, -6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 25 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.45 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = 0.002; catcher.receiveShadow = true; scene.add(catcher);
  const work = new THREE.PointLight(0xffe6c4, 0, 3, 1.6); work.position.set(0.1, 1.55, 1.55); work.castShadow = false; scene.add(work);
  const redLight = new THREE.PointLight(0xff1a24, 0, 6, 1.5); redLight.position.set(0.2, 1.3, 2.3); scene.add(redLight);

  // carro
  const M = materials();
  const split = splitCar(gltf.scene);
  const car = new THREE.Group(); scene.add(car);
  const model = new THREE.Group(); model.scale.setScalar(CAR_SCALE); model.position.y = CAR_LIFT * CAR_SCALE; car.add(model);
  const paint = split.material;
  const bodyMat = paint.clone(); bodyMat.side = THREE.DoubleSide;
  const body = new THREE.Mesh(split.body, bodyMat); body.castShadow = true; model.add(body);
  const hoodPivot = new THREE.Group(); hoodPivot.position.copy(HOOD.hinge); model.add(hoodPivot);
  const hood = new THREE.Mesh(split.hood, paint); hood.position.copy(HOOD.hinge).negate(); hood.castShadow = true; hoodPivot.add(hood);
  const hoodLiner = new THREE.Mesh(split.hood, new THREE.MeshStandardMaterial({ color: 0x1a1b1e, roughness: 0.85, side: THREE.BackSide }));
  hoodLiner.position.copy(hood.position); hoodPivot.add(hoodLiner);
  const wheels = split.wheels.map((g, i) => {
    const pivot = new THREE.Group(); pivot.position.set(0, WHEEL.cy, WHEEL.z[i < 2 ? 0 : 1]); model.add(pivot);
    const m = new THREE.Mesh(g, paint); m.position.set(0, -WHEEL.cy, -WHEEL.z[i < 2 ? 0 : 1]); m.castShadow = true; pivot.add(m);
    return pivot;
  });
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 4.6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, opacity: 0.9, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.004; car.add(blob);

  // faróis acesos
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,240,220,.5)'); g.addColorStop(1, 'rgba(255,240,220,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  })();
  const heads = [];
  [-0.33, 0.33].forEach((x) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.2, 2.1, 2), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    s.scale.setScalar(0.2); s.position.set(x * CAR_SCALE, (0.05 + CAR_LIFT) * CAR_SCALE, 0.875 * CAR_SCALE); car.add(s); heads.push(s);
    const sp = new THREE.SpotLight(0xfff2e0, 6, 12, 0.5, 0.6, 1.4);
    sp.position.copy(s.position); sp.target.position.set(x * 3, 0, 8); car.add(sp, sp.target);
  });

  // cofre
  const anchors = [];
  const B = buildBay(M, anchors);
  car.add(B.bay);

  // etiquetas
  const labels = anchors.map(([t, v]) => {
    const el = document.createElement('span'); el.className = 'film-label'; el.textContent = t; labelBox.appendChild(el);
    return { el, v };
  });

  // descargas
  const arcs = makeArcs(9);
  car.add(arcs.group);
  const hoodPts = [];
  {
    const P = split.hood.attributes.position, idx = split.hood.index;
    for (let i = 0; i < idx.count; i += 37) {
      const k = idx.getX(i);
      hoodPts.push(new THREE.Vector3(P.getX(k), P.getY(k) + 0.02, P.getZ(k)).multiplyScalar(CAR_SCALE).add(new THREE.Vector3(0, CAR_LIFT * CAR_SCALE, 0)));
    }
  }

  // pós-processamento: só o que é luz (corrente, faíscas, faróis) brilha
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 288), 0.75, 0.5, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- estado animado ----------
  const S = {
    carZ: -13, hood: 0, crank: 0, alt: 0, starter: 0, shake: 0, fan: 0,
    fStarter: 0, fAlt: 0, fKey: 0, arcs: 0, red: 0, work: 0, v: 12.4, labels: 0,
    px: 4.6, py: 1.35, pz: 7.2, lx: 0, ly: 0.6, lz: -1.2,
  };
  const ang = { wheel: 0, crank: 0, fan: 0, t: 0 };
  let portrait = false;
  const look = new THREE.Vector3(), tmp = new THREE.Vector3();

  function layout() {
    const w = screen.clientWidth, h = screen.clientHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    portrait = w / h < 1.1;
    camera.fov = portrait ? 46 : 32;
    arcs.setRes(w, h);
    camera.updateProjectionMatrix();
  }

  let lastArc = 0;
  function update(dt) {
    ang.t += dt;
    // carro andando: rodas giram pela distância percorrida
    const prevZ = car.position.z;
    car.position.z = S.carZ;
    ang.wheel += (S.carZ - prevZ) / (WHEEL.r * CAR_SCALE);
    wheels.forEach((w) => { w.rotation.x = ang.wheel; });
    hoodPivot.rotation.x = -S.hood;

    // motor: virabrequim, correia, alternador, ventoinha
    ang.crank += S.crank * dt * Math.PI * 2;
    B.crank.rotation.x = -ang.crank;
    B.idler.rotation.x = -ang.crank * 2;
    B.alt.pulley.rotation.y = ang.crank * 1.9;
    B.alt.rotor.rotation.y = ang.crank * 1.9;
    ang.fan += S.fan * dt * Math.PI * 2;
    B.blades.rotation.z = ang.fan;
    const sh = S.shake;
    B.engine.position.set(Math.sin(ang.t * 71) * 0.0025 * sh, Math.sin(ang.t * 53) * 0.002 * sh, 0);
    B.engine.rotation.x = Math.sin(ang.t * 37) * 0.004 * sh;
    B.starter.position.y = 0.67 + Math.sin(ang.t * 90) * 0.0015 * S.starter;

    // corrente
    B.flows.starter.uT.value = ang.t; B.flows.starter.uOn.value = S.fStarter;
    B.flows.alt.uT.value = ang.t; B.flows.alt.uOn.value = S.fAlt;
    B.flows.key.uT.value = ang.t; B.flows.key.uOn.value = S.fKey;
    const flick = 0.75 + Math.random() * 0.25;
    B.sparks.st.material.opacity = S.fStarter * flick;
    B.sparks.bat.material.opacity = Math.max(S.fStarter, S.fAlt) * flick;
    B.sparks.alt.material.opacity = S.fAlt * flick;

    // descargas vermelhas sobre o capô
    if (S.arcs > 0.01 && ang.t - lastArc > 0.06) {
      lastArc = ang.t;
      arcs.lines.forEach((l) => {
        if (Math.random() < 0.4) { l.material.opacity = 0; return; }
        const a = hoodPts[(Math.random() * hoodPts.length) | 0], b = hoodPts[(Math.random() * hoodPts.length) | 0];
        arcs.zap(l, a, b, 0.22);
        l.material.opacity = S.arcs;
      });
    } else if (S.arcs <= 0.01) arcs.lines.forEach((l) => { l.material.opacity = 0; });
    redLight.intensity = S.red * (S.arcs > 0.01 ? 4 + Math.random() * 10 : 6);
    work.intensity = S.work * 0.9;
    heads.forEach((h) => { h.material.opacity = Math.max(0, 1 - S.work * 1.6); h.visible = S.work < 0.6; });

    // câmera
    look.set(S.lx, S.ly, S.lz);
    camera.position.set(S.px, S.py, S.pz);
    if (portrait) camera.position.sub(look).multiplyScalar(1.12).add(look);
    camera.lookAt(look);

    // tensão e etiquetas
    if (volt) volt.textContent = S.v.toFixed(1).replace('.', ',');
    if (voltBox) voltBox.style.opacity = String(S.labels);
    const w = screen.clientWidth, h = screen.clientHeight;
    car.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    labels.forEach((L) => {
      tmp.copy(L.v); B.bay.localToWorld(tmp); tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * w, y = (-tmp.y * 0.5 + 0.5) * h;
      L.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -150%)`;
      L.el.style.opacity = tmp.z < 1 ? String(S.labels) : '0';
    });
  }

  // ---------- roteiro (≈16,6 s, repete para sempre) ----------
  const cam = (t, d, p, l, ease = 'power2.inOut') => tl.to(S, { px: p[0], py: p[1], pz: p[2], lx: l[0], ly: l[1], lz: l[2], duration: d, ease }, t);
  const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'power2.inOut' } });
  tl.call(() => {
    Object.assign(S, { carZ: -13, hood: 0, crank: 0, starter: 0, shake: 0, fan: 0, fStarter: 0, fAlt: 0, fKey: 0, arcs: 0, red: 0, work: 0, v: 12.4, labels: 0, px: 4.6, py: 1.35, pz: 7.2, lx: 0, ly: 0.6, lz: -1.2 });
    setStep(-1);
  }, null, 0)
    .fromTo(fade, { opacity: 1 }, { opacity: 0, duration: 0.7, ease: 'power1.out' }, 0)
    // 1. o carro entra na oficina e para
    .to(S, { carZ: 0, duration: 3.4, ease: 'power3.out' }, 0)
    .to(S, { lz: 0.4, duration: 3.4, ease: 'power3.out' }, 0);
  // 2. aproxima com descargas vermelhas
  cam(3.0, 1.8, [2.3, 1.55, 4.2], [0, 0.85, 1.3]);
  tl.to(S, { arcs: 1, red: 1, duration: 0.15 }, 3.5)
    .to(S, { arcs: 0, red: 0.35, duration: 0.3 }, 4.9)
    // 3. o capô abre
    .to(S, { hood: 1.0, duration: 1.1, ease: 'back.out(1.3)' }, 4.8)
    .to(S, { work: 1, duration: 0.8 }, 5.0)
    .to(S, { red: 0, duration: 0.8 }, 5.2);
  cam(5.2, 1.6, [0.3, 2.15, 3.0], [0, 0.62, 1.42]);
  tl.to(S, { labels: 1, duration: 0.5 }, 6.4)
    // 4. a chave: sinal para o solenoide
    .call(() => setStep(0), null, 6.8)
    .to(S, { fKey: 1, duration: 0.2 }, 6.9);
  cam(6.9, 1.4, [-0.2, 1.72, 2.35], [-0.38, 0.68, 1.58]);
  // 5. o motor de partida gira o motor (corrente forte da bateria)
  tl.call(() => setStep(1), null, 7.9)
    .to(S, { fStarter: 1, starter: 1, duration: 0.15 }, 7.9)
    .to(S, { crank: 2.6, shake: 0.8, duration: 0.4 }, 7.95)
    .to(S, { v: 10.8, duration: 0.5 }, 7.95)
    // 6. o motor pega
    .call(() => setStep(2), null, 10.0)
    .to(S, { shake: 2.4, duration: 0.08, yoyo: true, repeat: 3 }, 10.0)
    .to(S, { crank: 5.5, duration: 0.6, ease: 'power2.out' }, 10.0)
    .to(S, { fStarter: 0, fKey: 0, starter: 0, duration: 0.3 }, 10.3)
    .to(S, { shake: 0.45, duration: 0.4 }, 10.35)
    .to(S, { v: 12.6, duration: 0.6 }, 10.3)
    .to(S, { fan: 6, duration: 1.2 }, 10.4);
  cam(10.4, 1.5, [0.95, 1.62, 2.35], [0.32, 0.7, 1.6]);
  // 7. o alternador recarrega a bateria
  tl.call(() => setStep(3), null, 11.2)
    .to(S, { fAlt: 1, duration: 0.3 }, 11.4)
    .to(S, { v: 14.2, duration: 3.0, ease: 'power1.inOut' }, 11.5);
  cam(13.2, 2.2, [0.4, 2.0, 3.1], [-0.1, 0.62, 1.45]);
  // 8. escurece com o carro parado na oficina e recomeça
  tl.to(S, { labels: 0, duration: 0.4 }, 15.2)
    .to(fade, { opacity: 1, duration: 0.8, ease: 'power1.in' }, 15.6)
    .set({}, {}, 16.6);

  // ---------- render ----------
  let running = false;
  const tick = (_t, dms) => {
    update(Math.min(0.05, (dms || 16) / 1000));
    composer.render();
  };
  layout();
  // ganchos para testes visuais
  window.__film = { tl, S, render: () => tick(0, 16), step: (ms) => tick(0, ms), seek: (t) => { tl.seek(t, false); tick(0, 16); } };

  if (reduce) {
    tl.progress(14.3 / tl.duration()).pause();
    S.fAlt = 1; S.v = 14.2; S.labels = 1;
    gsap.set(fade, { opacity: 0 });
    setStep(3);
    tick(0, 16);
    new ResizeObserver(() => { layout(); tick(0, 16); }).observe(screen);
    document.getElementById('filmToggle')?.remove();
    screen.classList.add('ready');
    return;
  }

  let visible = false, userPaused = false;
  const btn = document.getElementById('filmToggle');
  const sync = () => {
    const run = visible && !userPaused && !document.hidden;
    if (run === running) return;
    running = run;
    if (run) { tl.play(); gsap.ticker.add(tick); } else { tl.pause(); gsap.ticker.remove(tick); }
  };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; sync(); }, { threshold: 0.1 }).observe(screen);
  document.addEventListener('visibilitychange', sync);
  btn?.addEventListener('click', () => {
    userPaused = !userPaused;
    btn.setAttribute('aria-pressed', String(userPaused));
    btn.setAttribute('aria-label', userPaused ? 'Continuar animação' : 'Pausar animação');
    sync();
  });
  new ResizeObserver(() => { layout(); if (!running) tick(0, 0); }).observe(screen);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); screen.classList.add('no-webgl'); gsap.ticker.remove(tick); tl.pause(); });
  tl.play(0); tl.pause();
  tick(0, 16);
  screen.classList.add('ready');

}
