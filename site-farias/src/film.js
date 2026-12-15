/*
  Filme "da chave na ignição à bateria carregada".
  É um vídeo comum (renderizado da cena 3D da oficina), para rodar leve em qualquer celular.
  Os passos embaixo do vídeo acendem conforme o tempo do vídeo.
*/
const STEPS = [6.8, 7.9, 10.0, 11.2]; // segundos em que cada passo começa
const END = 15.4; // depois disso a cena escurece e recomeça

export function initFilm({ reduce }) {
  const screen = document.querySelector('.film-screen');
  const video = document.getElementById('filmVideo');
  const steps = [...document.querySelectorAll('#filmSteps li')];
  const btn = document.getElementById('filmToggle');
  if (!screen || !video) return;

  const tall = matchMedia('(max-width: 760px)').matches;
  const base = tall ? '/video/filme-vertical' : '/video/filme';
  video.poster = `${base}.webp`;
  const poster = screen.querySelector('.film-poster');
  if (poster) poster.src = `${base}.webp`;

  let last = -2;
  const setStep = (i) => {
    if (i === last) return;
    last = i;
    steps.forEach((li, k) => li.classList.toggle('on', k === i));
  };
  const stepAt = (t) => {
    if (t >= END) return 3;
    let i = -1;
    STEPS.forEach((s, k) => { if (t >= s) i = k; });
    return i;
  };

  if (reduce) {
    // sem movimento: mostra o quadro final, com os 4 passos explicados
    screen.classList.add('ready');
    btn?.remove();
    setStep(3);
    return;
  }

  let loaded = false; let visible = false; let userPaused = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    video.innerHTML = `<source src="${base}.mp4" type="video/mp4">`;
    video.load();
  };
  const sync = () => {
    const run = visible && !userPaused && !document.hidden;
    if (run) { load(); const p = video.play(); if (p) p.catch(() => {}); } else video.pause();
  };
  video.addEventListener('playing', () => screen.classList.add('ready'));
  video.addEventListener('timeupdate', () => setStep(stepAt(video.currentTime)));

  // começa a baixar um pouco antes de aparecer na tela
  new IntersectionObserver((es) => { if (es[0].isIntersecting) load(); }, { rootMargin: '60% 0px' }).observe(screen);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; sync(); }, { threshold: 0.2 }).observe(screen);
  document.addEventListener('visibilitychange', sync);
  // celulares que bloqueiam vídeo automático: tenta de novo no primeiro toque
  window.addEventListener('touchstart', () => { if (visible && !userPaused) sync(); }, { passive: true });

  btn?.addEventListener('click', () => {
    userPaused = !userPaused;
    btn.setAttribute('aria-pressed', String(userPaused));
    btn.setAttribute('aria-label', userPaused ? 'Continuar vídeo' : 'Pausar vídeo');
    sync();
  });
}
