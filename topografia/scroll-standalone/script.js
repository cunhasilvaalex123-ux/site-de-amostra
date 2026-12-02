/*
 * Scroll-driven image sequence.
 * Frames live in ./frames/ named frame-0001.webp … frame-NNNN.webp (4 digits, zero padded).
 * Change FRAME_COUNT to the number of files (e.g. 300 for frame-0001 … frame-0300).
 */
(() => {
  const FRAME_COUNT = 50;
  const FRAME_PATH = (i) => `frames/frame-${String(i + 1).padStart(4, "0")}.webp`;
  const EASE = 0.2; // 0..1, how fast the shown frame catches up with the scroll target

  const track = document.getElementById("sequence");
  const canvas = document.getElementById("sequence-canvas");
  const poster = document.getElementById("sequence-poster");
  const bar = document.getElementById("sequence-bar");
  const status = document.getElementById("sequence-status");
  const ctx = canvas.getContext("2d", { alpha: false });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    status.classList.add("is-done");
    return; // the CSS shows the poster as a still
  }

  const images = new Array(FRAME_COUNT).fill(null);
  let loaded = 0;
  let width = 0;
  let height = 0;
  let target = 0;
  let current = 0;
  let lastDrawn = -1;

  function nearestLoaded(i) {
    if (images[i]) return images[i];
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (images[i - d]) return images[i - d];
      if (images[i + d]) return images[i + d];
    }
    return null;
  }

  // Cover-fit keeps the aspect ratio and fills the screen on any size
  function draw(i) {
    const img = nearestLoaded(Math.max(0, Math.min(FRAME_COUNT - 1, i)));
    if (!img) return;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = canvas.width = Math.max(1, Math.round(rect.width * dpr));
    height = canvas.height = Math.max(1, Math.round(rect.height * dpr));
    lastDrawn = -1;
    draw(Math.round(current));
  }

  function progress() {
    const rect = track.getBoundingClientRect();
    const span = rect.height - window.innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
  }

  function tick() {
    const p = progress();
    target = p * (FRAME_COUNT - 1);
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.01) current = target;
    const idx = Math.round(current);
    if (idx !== lastDrawn) {
      draw(idx);
      lastDrawn = idx;
    }
    bar.style.width = `${p * 100}%`;
    requestAnimationFrame(tick);
  }

  // Preload: first frame first, then the rest with limited concurrency
  function load(i) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        images[i] = img;
        loaded++;
        status.textContent = `Carregando imagens… ${Math.round((loaded / FRAME_COUNT) * 100)}%`;
        if (i === 0) {
          poster.classList.add("is-hidden");
          resize();
        }
        if (loaded === FRAME_COUNT) {
          status.textContent = "Pronto";
          status.classList.add("is-done");
        }
        resolve();
      };
      img.onerror = () => resolve();
      img.src = FRAME_PATH(i);
    });
  }

  async function preload() {
    await load(0);
    let next = 1;
    const worker = async () => {
      while (next < FRAME_COUNT) await load(next++);
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  }

  new ResizeObserver(resize).observe(canvas);
  preload();
  requestAnimationFrame(tick);
})();
