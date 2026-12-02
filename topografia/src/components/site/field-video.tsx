"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The client's loop video, in its own section after the hero.
 * It plays whenever the section is on screen and never stalls: it restarts on `ended`
 * (belt and braces with `loop`), resumes after `pause`/`stalled` while visible, and pauses
 * off-screen or in a hidden tab to save battery. Under reduced motion it stays on the poster
 * with a visible play control.
 */
const INSTRUMENTS = [
  { name: "Estação total", what: "Mede ângulos e distâncias até cada ponto, com a precisão que a locação de obra pede." },
  { name: "Receptor GNSS", what: "Posiciona os pontos em coordenadas geográficas, base do georreferenciamento." },
  { name: "Drone", what: "Fotografa a área inteira para gerar ortomosaico, modelo digital e curvas de nível." },
];

function useLoopWhileVisible(video: React.RefObject<HTMLVideoElement | null>, enabled: boolean) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [video]);

  useEffect(() => {
    const v = video.current;
    if (!v || !enabled) return;
    const shouldPlay = () => visible && !document.hidden;
    const tryPlay = () => {
      if (!shouldPlay()) return;
      const p = v.play();
      if (p) p.catch(() => {});
    };
    const onEnded = () => {
      v.currentTime = 0;
      tryPlay();
    };
    const onPause = () => {
      if (shouldPlay()) requestAnimationFrame(tryPlay);
    };
    const onStall = () => {
      if (!shouldPlay()) return;
      // nudge the decoder and resume
      const t = v.currentTime;
      v.currentTime = t + 0.001;
      tryPlay();
    };
    const onVisibility = () => (document.hidden ? v.pause() : tryPlay());

    if (shouldPlay()) tryPlay();
    else v.pause();

    v.addEventListener("ended", onEnded);
    v.addEventListener("pause", onPause);
    v.addEventListener("stalled", onStall);
    v.addEventListener("waiting", onStall);
    v.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("stalled", onStall);
      v.removeEventListener("waiting", onStall);
      v.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [video, visible, enabled]);

  return visible;
}

export function FieldVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [userPlay, setUserPlay] = useState(false);
  const [entered, setEntered] = useState(false);
  const [clock, setClock] = useState("00:00");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const autoplay = !reduced || userPlay;
  useLoopWhileVisible(videoRef, autoplay);

  // one entrance, the first time the section is reached
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // a field-recorder style timecode read from the real playhead
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      const s = Math.floor(v.currentTime);
      setClock(`00:${String(s).padStart(2, "0")}`);
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="campo"
      aria-labelledby="campo-title"
      className="relative overflow-hidden bg-terrain text-page"
      data-entered={entered || undefined}
    >
      <div className="wrap grid min-h-[100svh] grid-cols-1 content-center gap-10 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div
          className={cn(
            "flex flex-col justify-center lg:col-span-4",
            "transition-[opacity,transform] duration-[900ms] ease-[var(--ease-field)] motion-reduce:transition-none",
            entered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
          )}
        >
          <h2 id="campo-title" className="display text-[clamp(2.4rem,4.6vw,4.4rem)]">
            Medição em campo, entrega em projeto.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-relaxed text-page/75">
            O que sai do terreno vira planta, modelo digital e coordenadas prontas para o arquiteto, o engenheiro e o cartório.
          </p>
          <dl className="mt-10 divide-y divide-terrain-line border-y border-terrain-line">
            {INSTRUMENTS.map((i) => (
              <div key={i.name} className="grid grid-cols-[8.5rem_1fr] gap-4 py-4 max-sm:grid-cols-1 max-sm:gap-1">
                <dt className="font-semibold text-page">{i.name}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-page/70">{i.what}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-8">
          <figure
            className={cn(
              "reticle relative overflow-hidden rounded-[2px] bg-black",
              "transition-[clip-path] duration-[1200ms] ease-[var(--ease-field)] motion-reduce:transition-none",
              entered ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(8%_6%_8%_6%)] motion-reduce:[clip-path:inset(0_0_0_0)]",
            )}
            style={{ aspectRatio: "624 / 352" }}
          >
            <video
              ref={videoRef}
              className="absolute inset-0 size-full object-cover [filter:saturate(0.9)_contrast(1.04)]"
              muted
              loop
              playsInline
              preload="metadata"
              poster="/video/campo-loop-poster.webp"
              aria-label="Equipe de campo trabalhando com estação total, drone, receptor GNSS e modelo digital do terreno"
              disablePictureInPicture
              controls={false}
            >
              <source src="/video/campo-loop.webm" type="video/webm" />
              <source src="/video/campo-loop.mp4" type="video/mp4" />
            </video>
            {/* graded edge so the frame sits in the terrain band instead of floating on it */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_60%,rgba(24,32,27,0.55))]" />
            {/* instrument read-out drawn from the real playhead */}
            <div aria-hidden className="measure pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[0.72rem] text-page/85 sm:px-5">
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-stake motion-safe:animate-pulse" />
                CAMPO
              </span>
              <span>{clock}</span>
            </div>
            <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 opacity-60">
              <span className="absolute top-1/2 left-0 h-px w-full bg-page/70" />
              <span className="absolute top-0 left-1/2 h-full w-px bg-page/70" />
            </div>
            {reduced && !userPlay && (
              <button
                type="button"
                onClick={() => setUserPlay(true)}
                className="absolute bottom-4 left-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-md bg-page px-4 text-sm font-semibold text-ink"
              >
                Reproduzir vídeo
              </button>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
