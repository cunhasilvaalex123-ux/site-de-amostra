import { gsap } from 'gsap';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};

// Raio irregular de cima até o ponto (x, y), com galhos
function boltPath(x0, y0, x1, y1, seg = 14, jitter = 60) {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i < seg; i++) {
    const t = i / seg;
    const x = x0 + (x1 - x0) * t + (Math.random() - 0.5) * jitter * (1 - t * 0.5);
    const y = y0 + (y1 - y0) * t + (Math.random() - 0.5) * jitter * 0.25;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L${x1} ${y1}`;
}

// Trajetória do rastro ao longo do teto do carro (coordenadas do logo)
const ROOF = [[50, 437], [275, 350], [462, 270], [825, 250], [1125, 150], [1400, 58], [1750, 62], [2150, 150], [2690, 212]];
function roofAt(x) {
  for (let i = 1; i < ROOF.length; i++) {
    const [ax, ay] = ROOF[i - 1]; const [bx, by] = ROOF[i];
    if (x <= bx) return ay + (by - ay) * ((x - ax) / (bx - ax));
  }
  return ROOF[ROOF.length - 1][1];
}

export function playIntro({ logoSvg, reduce, lenis }) {
  const intro = document.getElementById('intro');
  const holder = document.getElementById('introLogo');
  const boltSvg = document.getElementById('introBolt');
  const flash = document.getElementById('introFlash');
  const skipBtn = document.getElementById('introSkip');
  const headerLogo = document.querySelector('.top-logo');
  const heroLogo = document.querySelector('.hero-logo');
  if (!intro) return;

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    intro.remove();
    document.body.classList.remove('intro-on');
    gsap.set([headerLogo, heroLogo], { opacity: 1 });
    lenis?.start();
  };

  if (reduce) { finish(); return; }

  document.body.classList.add('intro-on');
  lenis?.stop();
  holder.innerHTML = logoSvg;
  const svg = holder.querySelector('svg');
  const car = svg.querySelector('#lg-car');
  const bolt = svg.querySelector('#lg-bolt');
  const farias = svg.querySelector('#lg-farias');
  const sub = svg.querySelector('#lg-sub');

  // máscara que revela o carro da esquerda para a direita
  const defs = el('defs', {}, svg);
  const mask = el('mask', { id: 'carMask', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 2800, height: 1300 }, defs);
  const maskRect = el('rect', { x: 0, y: 0, width: 0, height: 700, fill: '#fff' }, mask);
  car.setAttribute('mask', 'url(#carMask)');

  // rastro do raio sobre o teto
  const glow = el('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
  el('feGaussianBlur', { stdDeviation: 10, result: 'b' }, glow);
  const fm = el('feMerge', {}, glow);
  el('feMergeNode', { in: 'b' }, fm); el('feMergeNode', { in: 'SourceGraphic' }, fm);
  const trailD = `M${ROOF.map((p) => p.join(' ')).join(' L')}`;
  const trail = el('path', { d: trailD, fill: 'none', stroke: '#ff2a33', 'stroke-width': 10, 'stroke-linecap': 'round', filter: 'url(#glow)' }, svg);
  const trailLen = trail.getTotalLength();
  trail.style.strokeDasharray = `${trailLen}`;
  trail.style.strokeDashoffset = `${trailLen}`;
  const spark = el('g', { filter: 'url(#glow)' }, svg);
  el('circle', { r: 30, fill: '#ff3b3b', opacity: 0.55 }, spark);
  el('circle', { r: 13, fill: '#fff' }, spark);

  // brilho que passa por FARIAS
  const clip = el('clipPath', { id: 'fariasClip' }, defs);
  farias.querySelectorAll('path').forEach((p) => clip.appendChild(p.cloneNode()));
  const grad = el('linearGradient', { id: 'glare', x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
  el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0 }, grad);
  el('stop', { offset: 0.5, 'stop-color': '#fff', 'stop-opacity': 0.95 }, grad);
  el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, grad);
  const glareG = el('g', { 'clip-path': 'url(#fariasClip)' }, svg);
  const glare = el('rect', { x: -600, y: 560, width: 420, height: 700, fill: 'url(#glare)', transform: 'skewX(-20)' }, glareG);

  // faíscas vermelhas
  const sparksG = el('g', { filter: 'url(#glow)' }, svg);
  const sparks = [];
  const origins = [[125, 537], [2550, 330], [1380, 420]];
  for (let i = 0; i < 26; i++) {
    const [ox, oy] = origins[i % origins.length];
    const a = (i % origins.length === 0 ? Math.PI : i % origins.length === 1 ? 0 : -Math.PI / 2) + (Math.random() - 0.5) * 2.2;
    const len = 26 + Math.random() * 40;
    const line = el('line', { x1: 0, y1: 0, x2: Math.cos(a) * len, y2: Math.sin(a) * len, stroke: i % 3 ? '#ff2a33' : '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, sparksG);
    const dist = 140 + Math.random() * 260;
    sparks.push({ line, ox, oy, dx: Math.cos(a) * dist, dy: Math.sin(a) * dist });
  }

  // raio que cai na tela
  const bW = el('path', { d: boltPath(560, -20, 500, 470), fill: 'none', stroke: '#ff2a33', 'stroke-width': 14, opacity: 0.6, 'vector-effect': 'non-scaling-stroke', filter: 'blur(6px)' }, boltSvg);
  const bC = el('path', { d: bW.getAttribute('d'), fill: 'none', stroke: '#fff', 'stroke-width': 3, 'vector-effect': 'non-scaling-stroke' }, boltSvg);
  const branch = el('path', { d: boltPath(530, 220, 380, 360, 6, 40), fill: 'none', stroke: '#ff6a6f', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' }, boltSvg);
  [bW, bC, branch].forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; });

  gsap.set([headerLogo, heroLogo], { opacity: 0 });
  gsap.set([bolt, farias, sub], { opacity: 0 });
  gsap.set(farias, { x: -120, skewX: -12, transformOrigin: '50% 50%' });
  gsap.set(bolt, { scaleX: 0, transformOrigin: '100% 50%' });
  gsap.set(spark, { x: ROOF[0][0], y: ROOF[0][1], opacity: 0 });

  const seen = (() => { try { return sessionStorage.getItem('farias-intro') === '1'; } catch { return false; } })();
  try { sessionStorage.setItem('farias-intro', '1'); } catch { /* sem storage */ }

  const prog = { x: ROOF[0][0] };
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: finish });
  if (seen) tl.timeScale(1.8);

  // 1. raio cai e clarão
  tl.to([bW, bC], { strokeDashoffset: 0, duration: 0.16, ease: 'none' }, 0.15)
    .to(branch, { strokeDashoffset: 0, duration: 0.12, ease: 'none' }, 0.22)
    .to(flash, { opacity: 0.9, duration: 0.05 }, 0.3)
    .to(flash, { opacity: 0, duration: 0.5, ease: 'power2.in' }, 0.36)
    .to(boltSvg, { opacity: 0, duration: 0.35 }, 0.42)
  // 2. rastro de faísca desenha o carro
    .set(spark, { opacity: 1 }, 0.42)
    .to(prog, {
      x: ROOF[ROOF.length - 1][0], duration: 1.05, ease: 'power1.inOut',
      onUpdate() {
        const x = prog.x;
        gsap.set(spark, { x, y: roofAt(x) });
        maskRect.setAttribute('width', String(x + 40));
        const done = (x - ROOF[0][0]) / (ROOF[ROOF.length - 1][0] - ROOF[0][0]);
        trail.style.strokeDashoffset = `${trailLen * (1 - done)}`;
      },
    }, 0.42)
    .to(spark, { opacity: 0, scale: 2, duration: 0.25 }, 1.45)
    .to(trail, { opacity: 0, duration: 0.6 }, 1.45)
    .set(maskRect, { attr: { width: 2800 } }, 1.5)
  // 3. raio vermelho do logo atravessa e pisca
    .to(bolt, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'expo.out' }, 1.35)
    .to(bolt, { keyframes: [{ opacity: 0.25, duration: 0.05 }, { opacity: 1, duration: 0.05 }, { opacity: 0.5, duration: 0.05 }, { opacity: 1, duration: 0.08 }] }, 1.68)
  // 4. FARIAS entra inclinado, com brilho
    .to(farias, { opacity: 1, x: 0, skewX: 0, duration: 0.6, ease: 'expo.out' }, 1.6)
    .fromTo(glare, { attr: { x: -600 } }, { attr: { x: 3200 }, duration: 0.8, ease: 'power2.inOut' }, 1.95)
  // 5. AUTO ELÉTRICA acende como letreiro
    .to(sub, { keyframes: [{ opacity: 0.8, duration: 0.05 }, { opacity: 0.1, duration: 0.06 }, { opacity: 1, duration: 0.05 }, { opacity: 0.4, duration: 0.05 }, { opacity: 1, duration: 0.1 }] }, 2.0);

  // 6. faíscas
  sparks.forEach((s, i) => {
    tl.fromTo(s.line, { x: s.ox, y: s.oy, opacity: 1 }, { x: s.ox + s.dx, y: s.oy + s.dy, opacity: 0, duration: 0.55 + Math.random() * 0.35, ease: 'power3.out' }, 1.62 + (i % 9) * 0.03);
  });

  // 7. logo vai para o topo do site
  tl.addLabel('out', 2.9)
    .add(() => {
      const from = holder.getBoundingClientRect();
      const to = headerLogo.getBoundingClientRect();
      const s = to.width / from.width;
      gsap.to(holder, {
        x: to.left + to.width / 2 - (from.left + from.width / 2),
        y: to.top + to.height / 2 - (from.top + from.height / 2),
        scale: s, duration: 0.75, ease: 'expo.inOut',
      });
    }, 'out')
    .to(intro, { backgroundColor: 'rgba(5,5,6,0)', duration: 0.7, ease: 'power2.inOut' }, 'out+=0.05')
    .to(skipBtn, { opacity: 0, duration: 0.2 }, 'out')
    .set(headerLogo, { opacity: 1 }, 'out+=0.75')
    .to(holder, { opacity: 0, duration: 0.15 }, 'out+=0.72')
    .to(heroLogo, { opacity: 1, duration: 0.6 }, 'out+=0.5')
    .set({}, {}, 'out+=0.8');

  const skip = () => { tl.kill(); gsap.to(intro, { opacity: 0, duration: 0.25, onComplete: finish }); };
  skipBtn.addEventListener('click', skip);
  intro.addEventListener('click', (e) => { if (e.target !== skipBtn) skip(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !finished) skip(); }, { once: true });
  // nunca prende: se algo der errado, some sozinha
  setTimeout(() => { if (!finished) skip(); }, 7000);
}
