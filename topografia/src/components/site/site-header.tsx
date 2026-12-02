"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";

const LINKS = [
  { label: "Serviços", href: "/#services" },
  { label: "Projetos", href: "/#projects" },
  { label: "Áreas de atuação", href: "/#about" },
  { label: "Diagnóstico", href: "/diagnostico" },
  { label: "Ferramentas", href: "/ferramentas" },
  { label: "Acompanhar", href: "/acompanhar" },
];

/**
 * The same navigation as the hero's own nav, condensed. On the home page it appears only after
 * the hero has scrolled away (so there is never a second bar on screen); on inner pages it is always shown.
 */
export function SiteHeader({ mode = "page" }: { mode?: "landing" | "page" }) {
  const [show, setShow] = useState(mode === "page");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (mode !== "landing") return;
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0, rootMargin: "-80px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "z-40 w-full border-b border-line bg-page/92 backdrop-blur-md transition-transform duration-300 ease-[var(--ease-field)]",
        mode === "landing" ? "fixed top-0 left-0" : "sticky top-0",
        show ? "translate-y-0" : "-translate-y-full",
      )}
      inert={!show}
    >
      <div className="wrap flex h-16 items-center gap-6">
        <Link href="/" className="display text-[1.15rem] tracking-[-0.03em]" aria-label="Topografia & Agrimensura, página inicial">
          TOPOGRAFIA<span className="text-stake">.</span>
        </Link>
        <nav aria-label="Principal" className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 text-[0.92rem] font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/solicitar" className={buttonClass("stake", "sm", "ml-auto hidden sm:inline-flex lg:ml-2")}>
          Solicitar orçamento
        </Link>
        <button
          type="button"
          className="ml-auto grid size-11 place-items-center rounded-md hover:bg-paper sm:ml-0 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 h-[calc(100dvh-4rem)] overflow-y-auto bg-page lg:hidden">
          <nav aria-label="Menu" className="wrap flex flex-col py-6">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line py-4 text-xl font-semibold">
                {l.label}
              </Link>
            ))}
            <Link href="/solicitar" onClick={() => setOpen(false)} className={buttonClass("stake", "lg", "mt-8")}>
              Solicitar orçamento
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
