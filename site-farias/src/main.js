import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/archivo/wdth-italic.css';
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

// Mascote: balão "Entre em contato com a gente!"
const mascot = document.getElementById('mascot');
const bubble = document.getElementById('mascotBubble');
if (mascot && bubble) {
  let closed = false;
  try { closed = sessionStorage.getItem('farias-balao') === '0'; } catch { /* sem armazenamento */ }
  if (closed) mascot.classList.add('bubble-off');
  else if (window.matchMedia('(max-width: 760px)').matches && !reduce) {
    // No celular o balão aparece por alguns segundos e volta de tempos em tempos,
    // para não ficar por cima dos botões enquanto a pessoa lê.
    const show = () => { bubble.classList.add('on'); setTimeout(() => bubble.classList.remove('on'), 6500); };
    setTimeout(show, 2500);
    setInterval(show, 28000);
  } else setTimeout(() => bubble.classList.add('on'), reduce ? 0 : 2200);
  document.getElementById('mascotClose')?.addEventListener('click', () => {
    mascot.classList.add('bubble-off');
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
