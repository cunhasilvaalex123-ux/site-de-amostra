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
import { playIntro } from './intro.js';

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

// Intro primeiro; o resto começa logo em seguida (sem esperar a intro)
playIntro({ logoSvg, reduce, lenis });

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

// O alternador 3D (three.js) só é carregado quando a seção se aproxima
const altSec = document.getElementById('alternador');
const altObs = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  altObs.disconnect();
  import('./alternator3d.js')
    .then((m) => m.initAlternator({ reduce }))
    .catch(() => altSec.classList.add('no-webgl'));
}, { rootMargin: '150% 0px' });
altObs.observe(altSec);
