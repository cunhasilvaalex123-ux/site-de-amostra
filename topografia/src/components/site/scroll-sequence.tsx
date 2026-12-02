"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-driven frame sequence (the client's "vídeo para scroll", supplied as frames).
 * Plain canvas + requestAnimationFrame, no animation library, mirroring the standalone
 * index.html / styles.css / script.js delivered in /scroll-standalone.
 *
 * - The stage pins (position: sticky) for the height of the track and fills the viewport.
 * - Every frame is preloaded; the canvas draws the nearest loaded frame, so it never blanks.
 * - The displayed frame eases toward the scroll target, which smooths coarse wheel steps.
 * - Cover-fit at device pixel ratio keeps the aspect ratio on any screen.
 * - prefers-reduced-motion: no pinning, five still frames with the same chapters.
 */

const FRAME_COUNT = 50;
const frameSrc = (i: number) => `/frames/frame-${String(i + 1).padStart(4, "0")}.webp`;

type Chapter = { from: number; to: number; title: string; text: string; still: number };

const CHAPTERS: Chapter[] = [
  { from: 0, to: 0.2, title: "Reconhecimento aéreo", text: "O drone percorre a área e registra o relevo, os acessos e o que existe sobre o terreno.", still: 2 },
  { from: 0.2, to: 0.5, title: "Medição em campo", text: "Com a estação total sobre o tripé, a equipe mede ângulos e distâncias até cada ponto de interesse.", still: 18 },
  { from: 0.5, to: 0.68, title: "Coordenadas de cada ponto", text: "Cada visada vira um ponto com coordenadas e elevação, registrado no próprio equipamento.", still: 31 },
  { from: 0.68, to: 0.9, title: "Modelo digital do terreno", text: "Os pontos formam a superfície do terreno e as curvas de nível que o projeto vai usar.", still: 41 },
  { from: 0.9, to: 1.01, title: "Projeto sobre o terreno real", text: "Com a base levantada, o empreendimento é planejado sobre as medidas e os níveis verdadeiros.", still: 49 },
];

export function ScrollSequence() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState<boolean | null>(null);
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (reduced !== false) return;
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let alive = true;
    let count = 0;

    // Load the first frame immediately, then the rest progressively (first, last, then fill in) so scrubbing works early.
    const order = [0, FRAME_COUNT - 1, ...Array.from({ length: FRAME_COUNT - 2 }, (_, i) => i + 1)];
    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (!alive) return resolve();
          images[i] = img;
          count += 1;
          setLoaded(count);
          if (i === Math.round(current)) draw(i);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameSrc(i);
      });

    let started = false;
    const startLoading = async () => {
      if (started) return;
      started = true;
      await load(order[0]);
      // limited concurrency keeps the network fair to the rest of the page
      let next = 1;
      const worker = async () => {
        while (next < order.length && alive) {
          const i = order[next++];
          await load(i);
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
    };

    // begin loading a screen before the section arrives
    const near = new IntersectionObserver(([e]) => e.isIntersecting && startLoading(), { rootMargin: "100% 0px" });
    near.observe(track);

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width * dpr));
      h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw(Math.round(current));
    };

    const nearestLoaded = (i: number) => {
      if (images[i]) return images[i];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (images[i - d]) return images[i - d];
        if (images[i + d]) return images[i + d];
      }
      return null;
    };

    function draw(i: number) {
      const img = nearestLoaded(Math.max(0, Math.min(FRAME_COUNT - 1, i)));
      if (!img || !ctx) return;
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    }

    let target = 0;
    let current = 0;
    let lastDrawn = -1;
    let raf = 0;
    let lastChapter = -1;
    let lastP = -1;

    const readScroll = () => {
      const rect = track.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      target = p * (FRAME_COUNT - 1);
      return p;
    };

    const tick = () => {
      const p = readScroll();
      current += (target - current) * 0.22;
      if (Math.abs(target - current) < 0.01) current = target;
      const idx = Math.round(current);
      if (idx !== lastDrawn) {
        draw(idx);
        lastDrawn = idx;
      }
      const shown = current / (FRAME_COUNT - 1);
      const c = CHAPTERS.findIndex((ch) => shown >= ch.from && shown < ch.to);
      if (c !== lastChapter && c >= 0) {
        lastChapter = c;
        setChapter(c);
      }
      const rounded = Math.round(p * 200) / 200;
      if (rounded !== lastP) {
        lastP = rounded;
        setProgress(rounded);
      }
      raf = requestAnimationFrame(tick);
    };

    // only run the loop while the track is on screen
    const onScreen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        readScroll();
        raf = requestAnimationFrame(tick);
      }
    });
    onScreen.observe(track);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      near.disconnect();
      onScreen.disconnect();
      ro.disconnect();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <section id="processo" aria-labelledby="processo-title" className="bg-terrain py-20 text-page">
        <div className="wrap">
          <h2 id="processo-title" className="display max-w-[16ch] text-[clamp(2.2rem,4.4vw,4rem)]">Do voo ao projeto</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS.map((c, i) => (
              <li key={c.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={frameSrc(c.still)} alt="" loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-[2px] object-cover" />
                <p className="measure mt-4 text-sm text-moss">Etapa {i + 1} de {CHAPTERS.length}</p>
                <h3 className="mt-1 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-page/75">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const ready = loaded > 0;

  return (
    <section id="processo" aria-labelledby="processo-title" className="relative bg-terrain text-page">
      <div ref={trackRef} className="relative h-[460vh] max-md:h-[360vh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            aria-hidden
            className={cn("absolute inset-0 size-full transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
          />
          {/* poster until the first frame decodes */}
          {!ready && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={frameSrc(0)} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,32,27,0.82)_0%,rgba(24,32,27,0.35)_38%,transparent_62%),linear-gradient(0deg,rgba(24,32,27,0.6),transparent_35%)] max-md:bg-[linear-gradient(0deg,rgba(24,32,27,0.92)_0%,rgba(24,32,27,0.55)_42%,transparent_70%)]" />

          <div className="wrap relative flex h-full flex-col justify-between py-24 max-md:justify-end max-md:pb-14">
            <h2 id="processo-title" className="display max-w-[12ch] text-[clamp(2.3rem,5vw,4.8rem)] max-md:hidden">
              Do voo ao projeto
            </h2>

            <div className="grid max-w-[34rem] gap-6 md:grid-cols-[auto_1fr]">
              {/* the survey line: one station per chapter, the run fills with progress */}
              <ol aria-label="Etapas" className="relative hidden w-4 md:block">
                <span aria-hidden className="absolute top-1 bottom-1 left-1/2 w-px -translate-x-1/2 bg-page/25" />
                <span aria-hidden className="absolute top-1 left-1/2 w-px -translate-x-1/2 bg-stake" style={{ height: `calc(${progress * 100}% - 0.5rem)` }} />
                {CHAPTERS.map((c, i) => (
                  <li
                    key={c.title}
                    className={cn(
                      "relative mb-6 size-3 rotate-45 border border-page/60 bg-terrain transition-colors duration-300 last:mb-0",
                      i <= chapter && "border-stake bg-stake",
                    )}
                    aria-current={i === chapter ? "step" : undefined}
                  >
                    <span className="sr-only">{c.title}</span>
                  </li>
                ))}
              </ol>

              <div aria-live="polite" className="min-h-[11rem] max-md:min-h-0">
                <p className="measure text-sm text-moss">
                  Etapa {chapter + 1} de {CHAPTERS.length}
                </p>
                <p className="md:hidden display mt-2 text-[2rem]">Do voo ao projeto</p>
                <h3 key={chapter} className="mt-2 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-tight motion-safe:animate-[chapter-in_500ms_var(--ease-field)]">
                  {CHAPTERS[chapter].title}
                </h3>
                <p key={`t${chapter}`} className="mt-3 max-w-[40ch] text-[1.05rem] leading-relaxed text-page/80 motion-safe:animate-[chapter-in_600ms_var(--ease-field)]">
                  {CHAPTERS[chapter].text}
                </p>
              </div>
            </div>
          </div>

          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-page/10">
            <div className="h-full bg-stake" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
