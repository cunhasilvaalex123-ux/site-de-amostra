import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/*
  Alternador montado pela rolagem, a partir da imagem em vista explodida enviada pela oficina.
  Cada peça foi recortada da própria imagem e desliza pelo eixo até o lugar.
  Rolar para baixo monta; rolar para cima desmonta.
*/

// recorte da cena (coordenadas da imagem de 1470 × 980)
const VIEW = { x: 120, y: 165, w: 1280, h: 660 };
const AXIS = [0.9475, -0.3198];
// ordem de desenho: de trás para a frente
const PARTS = [
  { k: 'cover', x: 1117, y: 201.5, w: 246, h: 318, shift: -178.5, a: 0.62, b: 0.76, label: 'Capa traseira' },
  { k: 'rect', x: 1005, y: 258.5, w: 260, h: 288, shift: -97.5, a: 0.5, b: 0.64, label: 'Retificador e regulador' },
  { k: 'rear', x: 812.5, y: 216, w: 283, h: 425, shift: -32, a: 0.4, b: 0.52, label: 'Tampa traseira' },
  { k: 'stator', x: 677.5, y: 320, w: 296, h: 369, shift: 0, a: 0, b: 1, label: 'Estator' },
  { k: 'rotor', x: 507, y: 391, w: 334, h: 331, shift: 186, a: 0.08, b: 0.28, label: 'Rotor' },
  { k: 'front', x: 226, y: 381.5, w: 385, h: 466, shift: 308.5, a: 0.24, b: 0.4, label: 'Tampa dianteira' },
  { k: 'pulley', x: 155.5, y: 529, w: 206, h: 257, shift: 308.5, a: 0.24, b: 0.4, shift2: 58, a2: 0.76, b2: 0.9, label: 'Polia' },
];

const CAPTIONS = [
  { from: 0, to: 0.08, t: 'Desmontado, peça por peça', d: 'É assim que o alternador fica na bancada. Role a página para montar.' },
  { from: 0.08, to: 0.24, t: 'Rotor', d: 'O eletroímã que gira entra no estator. As escovas levam corrente até ele pelos anéis coletores.', part: 'rotor' },
  { from: 0.24, to: 0.4, t: 'Tampa dianteira', d: 'Segura o rolamento da frente e fecha o rotor dentro do estator. A polia vem junto, ainda solta.', part: 'front' },
  { from: 0.4, to: 0.5, t: 'Tampa traseira', d: 'Fecha o outro lado e prende o estator, as bobinas de cobre que geram a corrente.', part: 'rear' },
  { from: 0.5, to: 0.62, t: 'Retificador e regulador', d: 'Os diodos transformam a corrente alternada em contínua, e o regulador segura a tensão perto de 14 V.', part: 'rect' },
  { from: 0.62, to: 0.76, t: 'Capa traseira', d: 'Protege o retificador e o regulador da sujeira e da água.', part: 'cover' },
  { from: 0.76, to: 0.9, t: 'Polia', d: 'Por último a polia é apertada no eixo. É ela que recebe a correia do motor.', part: 'pulley' },
  { from: 0.9, to: 1.01, t: 'Montado e testado', d: 'Na Farias o alternador é desmontado, limpo, as peças gastas são trocadas e ele só volta para o carro depois de testado.' },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pct = (v, total) => `${((v / total) * 100).toFixed(4)}%`;

export function initAltScroll({ reduce }) {
  const sec = document.getElementById('alternador');
  const stage = document.getElementById('altStage');
  const capBox = document.getElementById('altCaptions');
  const bar = document.getElementById('altBar');
  const hint = document.getElementById('altHint');
  const chip = document.getElementById('altChip');
  if (!sec || !stage) return;

  capBox.innerHTML = CAPTIONS.map((c) => `<p><b>${c.t}</b>${c.d}</p>`).join('');
  const caps = [...capBox.children];

  const els = PARTS.map((p) => {
    const img = new Image();
    img.src = `/img/alt/${p.k}.webp`;
    img.alt = '';
    img.decoding = 'async';
    img.draggable = false;
    img.className = `alt-part alt-${p.k}`;
    Object.assign(img.style, { left: pct(p.x - VIEW.x, VIEW.w), top: pct(p.y - VIEW.y, VIEW.h), width: pct(p.w, VIEW.w) });
    stage.appendChild(img);
    return img;
  });

  let lastCap = -2;
  function apply(pr) {
    const sw = stage.clientWidth / VIEW.w;
    PARTS.forEach((p, i) => {
      const t = ease(clamp01((pr - p.a) / (p.b - p.a)));
      const s = (p.shift * t + (p.shift2 ? p.shift2 * ease(clamp01((pr - p.a2) / (p.b2 - p.a2))) : 0)) * sw;
      els[i].style.transform = `translate3d(${(AXIS[0] * s).toFixed(2)}px, ${(AXIS[1] * s).toFixed(2)}px, 0)`;
      // o rotor some para dentro do estator
      if (p.k === 'rotor') els[i].style.opacity = String(1 - clamp01((t - 0.45) / 0.5));
    });
    if (bar) bar.style.transform = `scaleX(${pr})`;
    if (hint) hint.style.opacity = pr > 0.03 ? '0' : '1';
    const ci = CAPTIONS.findIndex((c) => pr >= c.from && pr < c.to);
    if (ci !== lastCap) {
      lastCap = ci;
      caps.forEach((c, i) => c.classList.toggle('on', i === ci));
    }
    // etiqueta acompanha a peça que está se movendo
    const part = PARTS.find((p) => p.k === CAPTIONS[ci]?.part);
    if (chip) {
      if (part) {
        const t = ease(clamp01((pr - part.a) / (part.b - part.a)));
        const s = part.shift * t + (part.shift2 ? part.shift2 * ease(clamp01((pr - part.a2) / (part.b2 - part.a2))) : 0);
        const cx = part.x + part.w / 2 + AXIS[0] * s - VIEW.x, cy = part.y + AXIS[1] * s - VIEW.y;
        chip.textContent = part.label;
        chip.style.left = pct(cx, VIEW.w); chip.style.top = pct(Math.max(cy, 10), VIEW.h);
        chip.style.opacity = '1';
      } else chip.style.opacity = '0';
    }
  }

  if (reduce) {
    sec.classList.add('is-static');
    apply(1);
    return;
  }

  let target = 0, cur = 0, raf = 0;
  const loop = () => {
    raf = 0;
    const d = target - cur;
    cur += Math.abs(d) < 0.0005 ? d : d * 0.16;
    apply(cur);
    if (cur !== target) raf = requestAnimationFrame(loop);
  };
  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { target = self.progress; if (!raf) raf = requestAnimationFrame(loop); },
  });
  new ResizeObserver(() => apply(cur)).observe(stage);
  apply(0);
  window.__alt = { apply };
}
