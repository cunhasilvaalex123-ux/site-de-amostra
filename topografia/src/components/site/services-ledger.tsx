"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/site";

/**
 * Services, adapted from the 21st.dev "Editorial service list" (ibrandify): the accordion rows,
 * the hover offset and the grid-rows expansion are kept; added for this client are a photograph
 * that follows the row in focus and two real actions per service. Numbering was dropped because
 * services are not a sequence.
 */

export type ServiceItem = { slug: string; name: string; short: string; description: string; image: string };

export function ServicesLedger({ services }: { services: ServiceItem[] }) {
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const id = useId();
  const shown = hover ?? Math.max(0, open);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-page">
      <div className="wrap grid min-h-[100svh] grid-cols-1 gap-12 py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 id="services-title" className="display text-[clamp(2.4rem,4.8vw,4.6rem)]">
              Serviços de campo e escritório
            </h2>
            <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">
              Cada serviço tem seu próprio checklist. Você responde só o que se aplica ao seu caso, anexa o que tiver e recebe um protocolo para acompanhar.
            </p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[2px] bg-paper lg:block">
              {services.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.slug}
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-field)]",
                    i === shown ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-b border-line">
            {services.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.slug} className="border-t border-line" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                  <button
                    type="button"
                    id={`${id}-b-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-p-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex min-h-[5.5rem] w-full items-center gap-6 py-6 text-left"
                  >
                    <span
                      className={cn(
                        "flex-1 text-[clamp(1.35rem,2.4vw,2rem)] font-semibold tracking-tight transition-transform duration-200",
                        isOpen ? "translate-x-2 text-stake-deep" : "group-hover:translate-x-2",
                      )}
                    >
                      {s.name}
                    </span>
                    <span className="hidden max-w-[16rem] text-right text-sm text-muted xl:block">{s.short}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,border-color] duration-300",
                        isOpen ? "rotate-45 border-stake bg-stake" : "group-hover:border-ink",
                      )}
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`${id}-p-${i}`}
                    role="region"
                    aria-labelledby={`${id}-b-${i}`}
                    className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
                    inert={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
                        <div>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.image} alt="" loading="lazy" className="mb-5 aspect-video w-full rounded-[2px] object-cover lg:hidden" />
                          <p className="max-w-[52ch] leading-relaxed text-ink-soft">{s.description}</p>
                        </div>
                        <div className="flex flex-col gap-2 sm:items-end">
                          <Link href={`/solicitar/${s.slug}`} className={buttonClass("primary", "md")}>
                            Solicitar orçamento <ArrowUpRight />
                          </Link>
                          <a href={whatsappLink(WHATSAPP_MESSAGES.doubt(s.name))} target="_blank" rel="noreferrer" className={buttonClass("ghost", "md")}>
                            <MessageCircle /> Tirar uma dúvida
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
