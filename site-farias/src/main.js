import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/inter-tight';
import './styles.css';
import logoSvg from './logo-farias.svg?raw';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { WA_NUMBER, waLink } from './contact.js';
import { initHours } from './hours.js';
import { initQuote } from './quote.js';
import { initAltScroll } from './altscroll.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Logo em todos os lugares marcados (sem ids, para não duplicar)
const plainLogo = logoSvg.replace(/ id="[^"]*"/g, '');
document.querySelectorAll('[data-logo]').forEach((el) => { el.innerHTML = plainLogo; });

// Links do WhatsApp com mensagem pronta
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});
void WA_NUMBER;

// Rolagem suave (uma única instância, no relógio do GSAP)
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === '#inicio' ? 0 : -20 });
    history.replaceState(null, '', id);
  });
}

// Topo some ao descer e volta ao subir
const top = document.getElementById('top');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  top.classList.toggle('is-hidden', y > 400 && y > lastY + 4);
  if (y < lastY - 4 || y < 400) top.classList.remove('is-hidden');
  lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });

initHours();
initQuote();

// Vídeo de abertura: roda em loop enquanto a primeira tela está à vista
const video = document.getElementById('openingVideo');
if (video) {
  if (reduce) { video.removeAttribute('autoplay'); video.pause(); }
  else {
    const tryPlay = () => { const p = video.play(); if (p) p.catch(() => {}); };
    new IntersectionObserver((es) => { if (es[0].isIntersecting) tryPlay(); else video.pause(); }, { threshold: 0.05 }).observe(video);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && video.getBoundingClientRect().bottom > 0) tryPlay(); });
    // aparelhos que bloqueiam autoplay: começa no primeiro toque
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
  }
}

// Mascote: robô da Farias que muda de canto conforme a seção da página
const bot = document.getElementById('bot');
if (bot) {
  const small = matchMedia('(max-width: 760px)');
  const body = bot.querySelector('.bot-body');
  let quiet = false;
  try { quiet = sessionStorage.getItem('farias-balao') === '0'; } catch { /* sem armazenamento */ }
  if (quiet) bot.classList.add('quiet');

  // Sequência de cantos: no celular só os de baixo, para não cobrir os títulos
  const ROUTE_WIDE = ['br', 'tr', 'bl', 'tl', 'br', 'bl', 'tr', 'tl', 'br'];
  const ROUTE_SMALL = ['br', 'bl', 'br', 'bl', 'br', 'bl', 'br', 'bl', 'br'];
  const sections = ['inicio', 'profissional', 'como-funciona', 'alternador', 'servicos', 'antes-e-depois', 'premio', 'orcamento', 'contato']
    .map((id) => document.getElementById(id)).filter(Boolean);

  let corner = null; let x = 0; let timer = 0; let hush = 0;
  // No celular o balão fala por alguns segundos em cada canto e some, para não tampar o texto
  const say = () => {
    bot.classList.add('talk');
    clearTimeout(hush);
    if (small.matches) hush = setTimeout(() => bot.classList.remove('talk'), 5500);
  };
  const target = (c) => {
    const vw = document.documentElement.clientWidth; const vh = window.innerHeight;
    const w = bot.offsetWidth; const h = body.offsetHeight;
    const m = small.matches ? 10 : 22;
    const left = c[1] === 'l';
    const nx = left ? m + (small.matches ? 0 : 6) : vw - w - m;
    let ny;
    if (c[0] === 't') ny = (small.matches ? 70 : 92) + 70;
    else ny = vh - h - m - (left ? 0 : 56 * 2 + 10 + 16);
    return [Math.round(nx), Math.round(ny), left];
  };
  const go = (c, animate) => {
    const [nx, ny, left] = target(c);
    bot.dataset.side = left ? 'left' : 'right';
    bot.classList.toggle('no-anim', !animate || reduce);
    if (animate && !reduce && corner && c !== corner) {
      bot.classList.remove('talk');
      bot.classList.add('flying');
      bot.classList.toggle('to-left', nx < x);
      bot.classList.toggle('to-right', nx >= x);
      clearTimeout(timer);
      timer = setTimeout(() => { bot.classList.remove('flying'); say(); }, 1300);
    } else say();
    bot.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    corner = c; x = nx;
  };
  const route = () => (small.matches ? ROUTE_SMALL : ROUTE_WIDE);
  let current = 0;
  go(route()[0], false);
  requestAnimationFrame(() => bot.classList.add('ready'));
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = sections.indexOf(e.target);
      if (i !== current) { current = i; go(route()[i], true); }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  sections.forEach((s) => secObs.observe(s));
  // Barra de endereço do celular muda a altura ao rolar: só reposiciona, sem cortar o voo
  let rz = 0; let lastW = document.documentElement.clientWidth;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => {
      const w = document.documentElement.clientWidth;
      if (w !== lastW) { lastW = w; go(route()[current], false); return; }
      const [nx, ny] = target(corner);
      bot.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    });
  });

  document.getElementById('botClose')?.addEventListener('click', () => {
    bot.classList.add('quiet');
    try { sessionStorage.setItem('farias-balao', '0'); } catch { /* sem armazenamento */ }
  });
}

// Filme 3D (carro na oficina): carregado quando a seção se aproxima
const filmSec = document.getElementById('como-funciona');
const filmObs = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  filmObs.disconnect();
  import('./film3d.js')
    .then((m) => m.initFilm3d({ reduce }))
    .catch(() => filmSec.querySelector('.film-screen')?.classList.add('no-webgl'));
}, { rootMargin: '120% 0px' });
filmObs.observe(filmSec);

// Alternador montado pela rolagem (peças recortadas da imagem da oficina)
initAltScroll({ reduce });
