import { gsap } from 'gsap';
import logoSvg from './logo-farias.svg?raw';

/*
  Filme em loop desenhado em SVG e animado por GSAP.
  Cena 1: o carro entra na oficina, a câmera aproxima com raios vermelhos e o capô abre.
  Cena 2: motor em corte. Chave → relé → solenoide → pinhão engata no volante → motor gira →
  motor pega → pinhão volta → correia gira o alternador → corrente sai pelo B+ e recarrega a bateria.
  Nada é vídeo: não há arquivo para travar, o loop é exato e pausa sozinho fora da tela.
*/

const W = 1600, H = 900;
const TAU = Math.PI * 2;
const FONT = "'Inter Tight Variable','Inter Tight',system-ui,sans-serif";

// ---------- utilidades ----------
function jagged(x0, y0, x1, y1, seg = 9, amp = 34) {
  const pts = [[x0, y0]];
  for (let i = 1; i < seg; i++) {
    const t = i / seg;
    const nx = -(y1 - y0), ny = x1 - x0; const nl = Math.hypot(nx, ny) || 1;
    const o = (Math.random() - 0.5) * 2 * amp;
    pts.push([x0 + (x1 - x0) * t + (nx / nl) * o, y0 + (y1 - y0) * t + (ny / nl) * o]);
  }
  pts.push([x1, y1]);
  return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
}

function gearPath(cx, cy, r, teeth, depth) {
  let d = '';
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU;
    const k = i % 4;
    const rr = k === 1 || k === 2 ? r : r - depth;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + 'Z';
}

function beltPath(c1, c2) {
  // correia por fora das duas polias (amostrada em pontos, sem ambiguidade de arco)
  const dx = c2.x - c1.x, dy = c2.y - c1.y, d = Math.hypot(dx, dy);
  const th = Math.atan2(dy, dx), al = Math.acos((c1.r - c2.r) / d);
  const pts = [];
  const arc = (c, a0, a1, steps) => { for (let i = 0; i <= steps; i++) { const a = a0 + (a1 - a0) * (i / steps); pts.push([c.x + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r]); } };
  arc(c2, th - al, th + al, 24);                 // abraça a polia do alternador (lado de fora)
  arc(c1, th + al, th + TAU - al, 48);           // abraça a polia do virabrequim (lado de fora)
  return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + 'Z';
}

// ---------- desenho ----------
function carSvg() {
  const body = 'M14 -34 C2 -52 -2 -70 6 -86 C18 -104 40 -112 70 -118 L270 -150 C300 -180 330 -215 380 -232 C430 -246 520 -246 570 -236 C620 -226 660 -190 690 -164 C720 -158 748 -152 754 -128 L752 -44 L680 -38 A70 70 0 0 0 540 -38 L220 -38 A70 70 0 0 0 80 -38 Z';
  const wheel = (cx, id) => `
    <g transform="translate(${cx} -38)">
      <circle r="62" fill="#0a0a0b"/><circle r="58" fill="none" stroke="#24262a" stroke-width="4"/>
      <g id="${id}">
        <circle r="40" fill="url(#rim)"/>
        ${[0, 72, 144, 216, 288].map((a) => `<path d="M-6 -8 L-11 -37 L11 -37 L6 -8Z" fill="#2a2d31" transform="rotate(${a})"/>`).join('')}
        <circle r="10" fill="#3a3d42"/><circle r="4" fill="#9aa0a7"/>
      </g>
    </g>`;
  return `
  <g id="car">
    <ellipse cx="380" cy="-6" rx="400" ry="16" fill="#000" opacity=".55"/>
    <path d="${body}" fill="url(#paint)" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
    <path d="M300 -152 C325 -182 350 -210 388 -222 L470 -226 L470 -152 Z" fill="url(#glass)"/>
    <path d="M482 -226 L560 -224 C600 -218 630 -190 655 -160 L482 -152 Z" fill="url(#glass)"/>
    <path d="M40 -110 L270 -148 C330 -150 600 -150 700 -158" fill="none" stroke="#f5f5f2" stroke-width="3" opacity=".85"/>
    <path d="M110 -70 L700 -70" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
    <path d="M476 -150 L476 -48 M300 -150 L292 -48" stroke="rgba(0,0,0,.55)" stroke-width="2"/>
    <rect x="420" y="-128" width="30" height="6" rx="3" fill="#3a3d42"/>
    <path d="M8 -96 C14 -104 34 -110 60 -112 L58 -96 Z" fill="#e8f2ff"/>
    <ellipse id="beam" cx="-40" cy="-92" rx="70" ry="16" fill="url(#beamG)"/>
    <path d="M742 -146 L754 -130 L752 -112 L736 -118 Z" fill="#e3101b"/>
    <path d="M90 -80 L 210 -90" stroke="#e3101b" stroke-width="4" opacity=".9"/>
    <g id="hood"><path d="M64 -117 L270 -150 L266 -140 L70 -108 Z" fill="url(#paint)" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/></g>
    <ellipse id="bayGlow" cx="170" cy="-128" rx="130" ry="40" fill="url(#redGlow)" opacity="0"/>
    ${wheel(150, 'wheelF')}${wheel(610, 'wheelR')}
  </g>`;
}

function scene1() {
  const logo = logoSvg.replace(/ id="[^"]*"/g, '').replace('<svg ', '<svg x="1000" y="150" width="420" height="177" ');
  return `
  <g id="s1">
    <rect width="${W}" height="${H}" fill="url(#wall)"/>
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${-40 + i * 250}" y="0" width="210" height="96" fill="#0d0e10" opacity="${0.6 - i * 0.04}" transform="skewX(-6)"/>`).join('')}
    <rect x="0" y="96" width="${W}" height="6" fill="#1d1f23"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 140}" y="102" width="1" height="500" fill="rgba(255,255,255,.035)"/>`).join('')}
    <rect x="0" y="560" width="${W}" height="18" fill="#a10c14"/>
    <rect x="0" y="578" width="${W}" height="56" fill="#26282c"/>
    <rect x="960" y="140" width="500" height="200" rx="6" fill="#050506" stroke="rgba(255,255,255,.08)"/>
    ${logo}
    <rect x="0" y="634" width="${W}" height="${H - 634}" fill="url(#floor)"/>
    <path d="M0 760 L${W} 740 M0 850 L${W} 820" stroke="rgba(255,255,255,.04)" stroke-width="2"/>
    <g id="cam"><g id="carPos">${carSvg()}</g></g>
    <g id="arcs" fill="none" stroke-linecap="round"></g>
  </g>`;
}

function scene2() {
  const fly = { x: 520, y: 590, r: 112 };
  const crank = { x: 1080, y: 590, r: 50 };
  const altP = { x: 1250, y: 330, r: 34 };
  const bores = [620, 715, 810, 905];
  const label = (x, y, t, a = 'start') => `<text x="${x}" y="${y}" fill="#c4c7cc" font-family="${FONT}" font-size="24" font-weight="600" text-anchor="${a}">${t}</text>`;
  const wire = (id, d, w, color) => `
    <path d="${d}" fill="none" stroke="#3a1a1c" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <g id="${id}" opacity="0">
      <path d="${d}" fill="none" stroke="#ff2a33" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round" opacity=".25"/>
      <path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="${Math.max(2, w - 3)}" stroke-dasharray="14 30" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  const W1 = 'M180 232 L180 196 Q180 176 160 176 L92 176 Q72 176 72 196 L72 620 Q72 640 92 640 L238 640';
  const W2 = 'M470 196 L470 254 M470 300 L470 330 Q470 350 450 350 L330 350 Q310 350 310 370 L310 612';
  const W3 = 'M1330 262 L1330 140 Q1330 120 1310 120 L200 120 Q180 120 180 140 L180 232';
  const W4 = 'M1330 140 L1430 140 Q1450 140 1450 160 L1450 214';

  return `
  <g id="s2" opacity="0">
    <rect width="${W}" height="${H}" fill="#07080a"/>
    <rect width="${W}" height="${H}" fill="url(#grid)"/>
    <rect width="${W}" height="${H}" fill="url(#vig)"/>

    ${wire('fW1', W1, 12, '#c8874e')}
    ${wire('fW2', W2, 4, '#e0b84a')}
    ${wire('fW3', W3, 12, '#c8874e')}
    ${wire('fW4', W4, 5, '#c8874e')}

    <!-- bateria -->
    <g>
      <rect x="120" y="232" width="250" height="150" rx="10" fill="#1b1d21" stroke="#3a3d42" stroke-width="2"/>
      <rect x="120" y="232" width="250" height="30" rx="10" fill="#26292e"/>
      <rect x="160" y="216" width="40" height="20" rx="4" fill="#e3101b"/>
      <rect x="300" y="216" width="40" height="20" rx="4" fill="#5a5f66"/>
      <text x="180" y="256" fill="#fff" font-family="${FONT}" font-size="22" font-weight="800" text-anchor="middle">+</text>
      <text x="320" y="256" fill="#fff" font-family="${FONT}" font-size="22" font-weight="800" text-anchor="middle">−</text>
      <text id="volt" x="245" y="322" fill="#f5f5f2" font-family="${FONT}" font-size="40" font-weight="800" text-anchor="middle">12,4 V</text>
      <rect x="148" y="342" width="194" height="14" rx="7" fill="#2a2d31"/>
      <rect id="charge" x="148" y="342" width="120" height="14" rx="7" fill="#e3101b"/>
    </g>
    ${label(120, 412, 'Bateria')}

    <!-- chave e relé -->
    <g transform="translate(470 150)">
      <circle r="44" fill="#16181b" stroke="#3a3d42" stroke-width="2"/>
      <g fill="#8f949b" font-family="${FONT}" font-size="15" font-weight="700" text-anchor="middle">
        <text x="-58" y="-26">OFF</text><text x="0" y="-54">ON</text><text x="60" y="-26">START</text>
      </g>
      <g id="key"><rect x="-6" y="-34" width="12" height="68" rx="5" fill="#d9dce0"/><circle r="10" fill="#2a2d31"/></g>
    </g>
    ${label(540, 160, 'Chave')}
    <rect x="440" y="254" width="60" height="46" rx="6" fill="#1b1d21" stroke="#3a3d42" stroke-width="2"/>
    <text x="470" y="284" fill="#8f949b" font-family="${FONT}" font-size="15" font-weight="700" text-anchor="middle">relé</text>

    <!-- motor (bloco em corte) -->
    <g id="engine">
      <rect x="575" y="262" width="390" height="44" rx="8" fill="#2a2d31"/>
      <path d="M560 300 L980 300 L1000 640 L560 640 Z" fill="url(#block)" stroke="#3a3d42" stroke-width="2"/>
      ${bores.map((x, i) => `
        <rect x="${x - 38}" y="318" width="76" height="210" rx="4" fill="#0b0c0e"/>
        <circle class="burn" cx="${x}" cy="336" r="26" fill="url(#fire)" opacity="0"/>
        <line class="rod" x1="${x}" y1="420" x2="${x}" y2="590" stroke="#6b7079" stroke-width="10" stroke-linecap="round"/>
        <rect class="piston" x="${x - 34}" y="400" width="68" height="54" rx="6" fill="#9aa0a7" data-i="${i}"/>`).join('')}
      <rect x="575" y="580" width="420" height="20" rx="10" fill="#3a3d42"/>
    </g>
    ${label(700, 690, 'Motor')}

    <!-- volante com cremalheira -->
    <g id="fly" transform="translate(${fly.x} ${fly.y})">
      <path d="${gearPath(0, 0, fly.r, 54, 9)}" fill="#5a5f66"/>
      <circle r="${fly.r - 12}" fill="#2f3237"/>
      ${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${Math.cos(a * Math.PI / 180) * 58}" cy="${Math.sin(a * Math.PI / 180) * 58}" r="11" fill="#1b1d21"/>`).join('')}
      <circle r="24" fill="#8f949b"/>
    </g>
    ${label(380, 470, 'Volante')}

    <!-- motor de partida -->
    <g>
      <rect x="190" y="652" width="214" height="96" rx="14" fill="url(#steel)" stroke="#4a4f56" stroke-width="2"/>
      <clipPath id="armClip"><rect x="222" y="666" width="120" height="68" rx="6"/></clipPath>
      <g clip-path="url(#armClip)"><rect x="222" y="666" width="120" height="68" fill="#4a2e17"/><g id="arm">${Array.from({ length: 12 }, (_, i) => `<rect x="222" y="${626 + i * 14}" width="120" height="7" fill="#c8874e"/>`).join('')}</g></g>
      <rect x="226" y="606" width="158" height="46" rx="10" fill="#c9ccd1" stroke="#5a5f66" stroke-width="2"/>
      <g id="plunger"><rect x="384" y="618" width="34" height="22" rx="4" fill="#8f949b"/></g>
      <rect x="400" y="694" width="60" height="12" rx="4" fill="#8f949b"/>
      <g id="pinion" transform="translate(420 700)"><path d="${gearPath(0, 0, 22, 11, 6)}" fill="#c9ccd1" stroke="#5a5f66" stroke-width="1.5"/><circle r="6" fill="#2a2d31"/></g>
    </g>
    ${label(190, 790, 'Motor de partida')}

    <!-- correia, polias e alternador -->
    <path id="belt" d="${beltPath(crank, altP)}" fill="none" stroke="#2f3237" stroke-width="13" stroke-linejoin="round"/>
    <path id="beltRibs" d="${beltPath(crank, altP)}" fill="none" stroke="#6b7079" stroke-width="9" stroke-dasharray="4 10"/>
    <g id="crank" transform="translate(${crank.x} ${crank.y})">
      <circle r="${crank.r - 4}" fill="#3a3d42" stroke="#5a5f66" stroke-width="3"/>
      <circle r="30" fill="#2a2d31"/><rect x="-4" y="-30" width="8" height="24" fill="#8f949b"/><circle r="8" fill="#8f949b"/>
    </g>
    ${label(1140, 668, 'Polia do motor')}
    ${label(1105, 455, 'Correia', 'end')}

    <g transform="translate(${altP.x} ${altP.y})">
      <circle r="104" fill="url(#alu)" stroke="#5a5f66" stroke-width="2"/>
      <g id="altFan">${Array.from({ length: 10 }, (_, i) => `<path d="M0 -40 L14 -88 L-6 -90 Z" fill="#1b1d21" transform="rotate(${i * 36})"/>`).join('')}</g>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="-5" y="-98" width="10" height="44" rx="4" fill="#c9ccd1" transform="rotate(${i * 30 + 15})"/>`).join('')}
      <g id="altPulley"><circle r="${altP.r - 4}" fill="#2a2d31" stroke="#5a5f66" stroke-width="3"/><rect x="-3" y="-28" width="6" height="18" fill="#8f949b"/><circle r="7" fill="#8f949b"/></g>
      <rect x="66" y="-80" width="24" height="18" rx="4" fill="#e3101b"/>
    </g>
    <text x="1342" y="250" fill="#ff5a60" font-family="${FONT}" font-size="18" font-weight="800">B+</text>
    ${label(1250, 470, 'Alternador', 'middle')}
    <g id="wave" opacity="0" transform="translate(1250 330)">
      <path d="M-60 0 C-45 -24 -30 -24 -15 0 S15 24 30 0 S45 -24 60 0" fill="none" stroke="#ff2a33" stroke-width="4"/>
    </g>

    <!-- consumo: faróis -->
    <g transform="translate(1450 250)">
      <path d="M-26 -36 C-62 -36 -62 36 -26 36 L0 36 L0 -36 Z" fill="#1b1d21" stroke="#5a5f66" stroke-width="2"/>
      <g id="lamp" opacity=".15" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"><path d="M14 -22 L60 -30 M14 0 L66 0 M14 22 L60 30"/></g>
    </g>
    ${label(1404, 318, 'Faróis')}

    <rect id="s2flash" width="${W}" height="${H}" fill="#fff" opacity="0"/>
  </g>`;
}

function defs() {
  return `<defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0b0d"/><stop offset=".6" stop-color="#17191d"/><stop offset="1" stop-color="#101114"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2c30"/><stop offset="1" stop-color="#0c0d0f"/></linearGradient>
    <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4047"/><stop offset=".45" stop-color="#1c1e22"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c6670"/><stop offset="1" stop-color="#121417"/></linearGradient>
    <radialGradient id="rim"><stop offset="0" stop-color="#d2d6db"/><stop offset="1" stop-color="#6b7079"/></radialGradient>
    <radialGradient id="beamG"><stop offset="0" stop-color="#fffbe8" stop-opacity=".55"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient>
    <radialGradient id="redGlow"><stop offset="0" stop-color="#ff2a33" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a33" stop-opacity="0"/></radialGradient>
    <radialGradient id="fire"><stop offset="0" stop-color="#fff2c0"/><stop offset=".4" stop-color="#ff6a2a"/><stop offset="1" stop-color="#e3101b" stop-opacity="0"/></radialGradient>
    <linearGradient id="block" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d42"/><stop offset="1" stop-color="#1b1d21"/></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5f66"/><stop offset=".4" stop-color="#2f3237"/><stop offset="1" stop-color="#16181b"/></linearGradient>
    <radialGradient id="alu" cx=".4" cy=".35"><stop offset="0" stop-color="#e4e7ea"/><stop offset=".7" stop-color="#9aa0a7"/><stop offset="1" stop-color="#5a5f66"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.035)"/></pattern>
    <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  </defs>`;
}

// ---------- animação ----------
export function initFilm({ reduce }) {
  const svg = document.getElementById('film');
  if (!svg) return;
  svg.innerHTML = defs() + scene1() + scene2() + '<rect id="flash" width="1600" height="900" fill="#ff2a33" opacity="0" pointer-events="none"/>';
  const q = (s) => svg.querySelector(s);
  const steps = [...document.querySelectorAll('#filmSteps li')];
  const setStep = (n) => steps.forEach((li, i) => li.classList.toggle('on', i === n));

  const s1 = q('#s1'), s2 = q('#s2'), cam = q('#cam'), carPos = q('#carPos'), hood = q('#hood');
  const arcsG = q('#arcs'), flash = q('#flash'), bayGlow = q('#bayGlow');
  const wheels = [q('#wheelF'), q('#wheelR')];
  const key = q('#key'), plunger = q('#plunger'), pinion = q('#pinion'), arm = q('#arm');
  const fly = q('#fly'), crank = q('#crank'), altFan = q('#altFan'), altPulley = q('#altPulley');
  const beltRibs = q('#beltRibs'), engine = q('#engine');
  const pistons = [...svg.querySelectorAll('.piston')], rods = [...svg.querySelectorAll('.rod')], burns = [...svg.querySelectorAll('.burn')];
  const flows = ['#fW1', '#fW2', '#fW3', '#fW4'].map((s) => q(s));
  const volt = q('#volt'), charge = q('#charge'), lamp = q('#lamp'), wave = q('#wave');

  // estado contínuo (o timeline só muda velocidades; o relógio integra os ângulos)
  const st = { car: 0, starter: 0, engine: 0, v: 12.4, zoom: 1 };
  const ang = { wheel: 0, starter: 0, engine: 0, flow: 0 };
  const FOCUS = { x: 585, y: 582 };

  const setCam = () => {
    const z = st.zoom;
    const k = Math.min(1, (z - 1) / 2.1); // o ponto de foco desliza até o centro enquanto aproxima
    const sx = FOCUS.x + (800 - FOCUS.x) * k, sy = FOCUS.y + (450 - FOCUS.y) * k;
    cam.setAttribute('transform', `translate(${sx - FOCUS.x * z} ${sy - FOCUS.y * z}) scale(${z})`);
  };
  const resetCam = () => { st.zoom = 1; cam.setAttribute('transform', ''); };

  function newArcs() {
    arcsG.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const x0 = Math.random() * W, y0 = Math.random() * 200 - 50;
      const x1 = x0 + (Math.random() - 0.5) * 700, y1 = 300 + Math.random() * 500;
      const d = jagged(x0, y0, x1, y1, 10, 40);
      arcsG.insertAdjacentHTML('beforeend', `<g opacity="0"><path d="${d}" stroke="#ff2a33" stroke-width="9" opacity=".35"/><path d="${d}" stroke="#fff" stroke-width="2.5"/></g>`);
    }
    return [...arcsG.children];
  }

  const tick = (time, dt) => {
    const s = Math.min(dt, 50) / 1000;
    ang.wheel -= st.car * s * 6;
    ang.starter += st.starter * s * 22;
    ang.engine += (st.engine + st.starter * 0.35) * s * 9;
    ang.flow += s;
    const wd = (ang.wheel * 180) / Math.PI;
    wheels.forEach((w) => w.setAttribute('transform', `rotate(${wd})`));
    pinion.setAttribute('transform', `translate(${pinion.__x ?? 420} 700) rotate(${(ang.starter * 180) / Math.PI})`);
    arm.setAttribute('transform', `translate(0 ${(ang.starter * 9) % 14})`);
    const e = ang.engine;
    fly.setAttribute('transform', `translate(520 590) rotate(${(-e * 180) / Math.PI})`);
    crank.setAttribute('transform', `translate(1080 590) rotate(${(-e * 180) / Math.PI})`);
    const ae = -e * (50 / 34);
    altPulley.setAttribute('transform', `rotate(${(ae * 180) / Math.PI})`);
    altFan.setAttribute('transform', `rotate(${(ae * 180) / Math.PI})`);
    beltRibs.style.strokeDashoffset = String((e * 50) % 14);
    const running = st.engine > 0.3;
    pistons.forEach((p, i) => {
      const ph = i === 0 || i === 3 ? 0 : Math.PI;
      const y = 400 + Math.cos(e + ph) * 52;
      p.setAttribute('y', y.toFixed(1));
      rods[i].setAttribute('y1', (y + 27).toFixed(1));
      if (running) burns[i].setAttribute('opacity', Math.max(0, Math.cos(e + ph) - 0.82) * 5 * Math.min(1, st.engine) + '');
      else burns[i].setAttribute('opacity', '0');
    });
    flows.forEach((f) => { f.lastElementChild.style.strokeDashoffset = String(-(ang.flow * 180) % 44); });
    volt.textContent = `${st.v.toFixed(1).replace('.', ',')} V`;
    charge.setAttribute('width', String(194 * Math.min(1, Math.max(0.1, (st.v - 11.8) / 2.5))));
  };

  const pinX = { x: 420 };
  const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'power2.inOut' }, paused: true });

  tl.call(() => {
    setStep(-1); resetCam();
    gsap.set(s1, { opacity: 1 }); gsap.set(s2, { opacity: 0 });
    gsap.set(hood, { rotation: 0, svgOrigin: '270 -150' });
    gsap.set(bayGlow, { opacity: 0 });
    gsap.set(carPos, { attr: { transform: 'translate(1720 720)' } });
    gsap.set(key, { rotation: 0, svgOrigin: '0 0' });
    gsap.set(plunger, { x: 0 }); pinX.x = 420; pinion.__x = 420;
    gsap.set(flows, { opacity: 0 }); gsap.set([lamp], { opacity: 0.15 }); gsap.set(wave, { opacity: 0 });
    st.car = 0; st.starter = 0; st.engine = 0; st.v = 12.4;
    tl.__arcs = newArcs();
  }, null, 0);

  // cena 1: carro chega
  const carX = { x: 1720 };
  tl.fromTo(carX, { x: 1720 }, { x: 420, duration: 2.2, ease: 'power3.out', onUpdate: () => carPos.setAttribute('transform', `translate(${carX.x} 720)`) }, 0)
    .fromTo(st, { car: 1 }, { car: 0, duration: 2.2, ease: 'power3.out' }, 0)
    // aproxima com raios
    .to(st, { zoom: 3.1, duration: 1.4, onUpdate: setCam }, 2.1)
    .add(() => {
      tl.__arcs.forEach((g, i) => gsap.to(g, { keyframes: [{ opacity: 1, duration: 0.04 }, { opacity: 0.2, duration: 0.05 }, { opacity: 0.9, duration: 0.04 }, { opacity: 0, duration: 0.2 }], delay: i * 0.14 }));
    }, 2.2)
    .to(flash, { opacity: 0.18, duration: 0.06, yoyo: true, repeat: 3 }, 2.5)
    // capô abre com brilho vermelho
    .to(hood, { rotation: 58, svgOrigin: '270 -150', duration: 0.8, ease: 'back.out(1.4)' }, 3.3)
    .to(bayGlow, { opacity: 1, duration: 0.6 }, 3.4)
    // mergulho para dentro do capô
    .to(st, { zoom: 7, duration: 0.7, ease: 'power3.in', onUpdate: setCam }, 4.0)
    .to(flash, { opacity: 0.85, duration: 0.25, ease: 'power2.in' }, 4.35)
    .set(s1, { opacity: 0 }, 4.6).set(s2, { opacity: 1 }, 4.6)
    .to(flash, { opacity: 0, duration: 0.45 }, 4.62);

  // cena 2: partida
  const T = 4.9;
  tl.call(() => setStep(0), null, T)
    .to(key, { rotation: 52, svgOrigin: '0 0', duration: 0.35, ease: 'back.out(2)' }, T + 0.3)
    .to(flows[1], { opacity: 1, duration: 0.2 }, T + 0.6)
    .to(plunger, { x: -22, duration: 0.25, ease: 'power3.in' }, T + 1.1)
    .to(pinX, { x: 447, duration: 0.3, ease: 'power3.in', onUpdate: () => { pinion.__x = pinX.x; } }, T + 1.15)
    .call(() => setStep(1), null, T + 1.5)
    .to(flows[0], { opacity: 1, duration: 0.2 }, T + 1.5)
    .to(st, { starter: 1, duration: 0.6, ease: 'power2.out' }, T + 1.5)
    .to(st, { v: 11.9, duration: 0.8 }, T + 1.5)
    // motor pega
    .call(() => setStep(2), null, T + 4.4)
    .to(engine, { keyframes: [{ x: -3, duration: 0.05 }, { x: 3, duration: 0.05 }, { x: -2, duration: 0.05 }, { x: 0, duration: 0.05 }], repeat: 3 }, T + 4.4)
    .to(q('#s2flash'), { opacity: 0.12, duration: 0.08, yoyo: true, repeat: 1 }, T + 4.4)
    .to(st, { engine: 1.6, duration: 0.8, ease: 'power2.out' }, T + 4.4)
    .to(key, { rotation: 0, svgOrigin: '0 0', duration: 0.3 }, T + 4.7)
    .to([flows[0], flows[1]], { opacity: 0, duration: 0.3 }, T + 4.7)
    .to(st, { starter: 0, duration: 0.4 }, T + 4.7)
    .to(pinX, { x: 420, duration: 0.3, ease: 'power3.out', onUpdate: () => { pinion.__x = pinX.x; } }, T + 4.8)
    .to(plunger, { x: 0, duration: 0.3 }, T + 4.8)
    // alternador recarrega
    .call(() => setStep(3), null, T + 5.6)
    .to(wave, { opacity: 1, duration: 0.3 }, T + 5.6)
    .to(wave, { opacity: 0.35, duration: 0.4, yoyo: true, repeat: 5 }, T + 5.9)
    .to(flows[2], { opacity: 1, duration: 0.3 }, T + 6.0)
    .to(st, { v: 14.2, duration: 3.6, ease: 'power1.inOut' }, T + 6.1)
    .to(flows[3], { opacity: 1, duration: 0.3 }, T + 8.4)
    .to(lamp, { opacity: 1, duration: 0.3 }, T + 8.6)
    // fecha o loop: escurece e recomeça com o carro chegando
    .to(s2, { opacity: 0, duration: 0.6, ease: 'power2.in' }, T + 11.2)
    .set({}, {}, T + 11.9);

  gsap.ticker.add(tick);

  if (reduce) {
    gsap.ticker.remove(tick);
    tl.progress((T + 9.5) / tl.duration()).pause();
    st.v = 14.2; st.engine = 0; tick(0, 0);
    gsap.set(s1, { opacity: 0 }); gsap.set(s2, { opacity: 1 });
    gsap.set([flows[2], flows[3], lamp], { opacity: 1 });
    setStep(3);
    document.getElementById('filmToggle')?.remove();
    return;
  }

  // pausa fora da tela, com a aba oculta e pelo botão
  let visible = false, userPaused = false;
  const btn = document.getElementById('filmToggle');
  const sync = () => {
    const run = visible && !userPaused && !document.hidden;
    if (run) { tl.play(); gsap.ticker.add(tick); } else { tl.pause(); gsap.ticker.remove(tick); }
  };
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(svg);
  document.addEventListener('visibilitychange', sync);
  btn?.addEventListener('click', () => {
    userPaused = !userPaused;
    btn.setAttribute('aria-pressed', String(userPaused));
    btn.setAttribute('aria-label', userPaused ? 'Continuar animação' : 'Pausar animação');
    sync();
  });
  tick(0, 0);
}
