/*
  Vídeo automático que funciona em qualquer celular.
  Alguns aparelhos (iPhone em economia de bateria, Android com economia de dados, navegador
  dentro do Instagram/WhatsApp) bloqueiam vídeo automático. Nesses casos:
  - tenta de novo no primeiro toque em qualquer lugar da página (toque conta como permissão);
  - mostra o botão "Toque para ver" em cima do vídeo.
*/
const wanting = new Set();

function retryAll() { wanting.forEach((c) => c.tryPlay()); }
['touchend', 'click', 'pointerup', 'keydown'].forEach((ev) => document.addEventListener(ev, retryAll, { passive: true, capture: true }));

export function controlVideo(video) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.controls = false;
  const tap = document.querySelector(`[data-tap-play="${video.id}"]`);

  let want = false; let check = 0;
  const ctl = {
    tryPlay() {
      if (!want || !video.paused) return;
      const p = video.play();
      if (p) p.catch(() => { if (want && tap) tap.hidden = false; });
    },
    play() {
      want = true; wanting.add(ctl);
      ctl.tryPlay();
      clearTimeout(check);
      // se depois de um tempo ainda estiver parado, mostra o botão
      check = setTimeout(() => { if (want && video.paused && tap) tap.hidden = false; }, 2500);
    },
    pause() { want = false; wanting.delete(ctl); clearTimeout(check); video.pause(); },
  };
  video.addEventListener('playing', () => { if (tap) tap.hidden = true; });
  tap?.addEventListener('click', (e) => { e.stopPropagation(); want = true; wanting.add(ctl); const p = video.play(); if (p) p.catch(() => {}); });
  return ctl;
}
