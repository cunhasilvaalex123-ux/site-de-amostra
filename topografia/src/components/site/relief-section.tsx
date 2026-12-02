"use client";

import Link from "next/link";
import { ArrowUpRight, Hand, MousePointer2 } from "lucide-react";
import { TopographyBackground } from "@/components/ui/backgrounds-topography";
import { buttonClass } from "@/components/ui/button";

/**
 * Interactive section built on the 21st.dev topography background: the visitor raises a hill
 * with the pointer and sends ripples with a click or tap, which shows how contour lines behave.
 * Content sits inside the background so pointer events anywhere in the section reach it.
 */
const READINGS = [
  { title: "Linhas próximas", text: "O terreno sobe ou desce rápido. Ali a obra pede mais corte, aterro ou contenção." },
  { title: "Linhas espaçadas", text: "Relevo suave, quase plano. Costuma ser o trecho mais simples de ocupar." },
  { title: "Linhas mais fortes", text: "Curvas mestras: uma a cada cinco, para ler a altitude de relance." },
];

export function ReliefSection() {
  return (
    <section id="relevo" aria-labelledby="relevo-title" className="relative bg-page">
      <TopographyBackground
        className="min-h-[100svh] bg-[radial-gradient(ellipse_at_70%_45%,#fbf9f5_0%,#efe9df_100%)] text-[#8c7f70]"
        levels={18}
        speed={0.8}
        scale={1.1}
        peak={1.2}
      >
        <div className="wrap relative grid min-h-[100svh] content-between gap-10 py-20 lg:grid-cols-12 lg:py-24">
          <div className="pointer-events-none lg:col-span-6">
            <h2 id="relevo-title" className="display text-[clamp(2.6rem,5.6vw,5rem)] text-ink">
              Leia o relevo pelas curvas de nível
            </h2>
            <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-ink-soft">
              Cada linha liga pontos de mesma altitude. É assim que o levantamento planialtimétrico mostra o terreno para quem vai projetar.
            </p>
            <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-page/80 px-4 py-2 text-sm font-medium text-ink backdrop-blur-sm">
              <MousePointer2 className="size-4 text-stake-deep max-md:hidden" aria-hidden />
              <Hand className="size-4 text-stake-deep md:hidden" aria-hidden />
              <span className="max-md:hidden">Passe o cursor para erguer um morro. Clique para o terreno ondular.</span>
              <span className="md:hidden">Toque no mapa para o terreno ondular.</span>
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <dl className="pointer-events-none grid gap-px overflow-hidden rounded-[4px] border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-1">
              {READINGS.map((r) => (
                <div key={r.title} className="bg-page/85 p-5 backdrop-blur-sm">
                  <dt className="font-semibold text-ink">{r.title}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{r.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/solicitar/topografia" className={buttonClass("primary", "lg", "mt-5 w-full sm:w-auto")}>
              Solicitar levantamento planialtimétrico <ArrowUpRight />
            </Link>
          </div>
        </div>
      </TopographyBackground>
    </section>
  );
}
