import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { enabledCategories } from "@/lib/server/requests";
import { PageIntro } from "../page-intro";

export const metadata: Metadata = { title: "Solicitar orçamento", description: "Escolha o serviço e preencha o checklist técnico para receber um orçamento." };
export const dynamic = "force-dynamic";

const GROUP_LABEL: Record<string, string> = {
  topografia: "Topografia",
  agrimensura: "Agrimensura",
  "aerolevantamento": "Aerolevantamento",
  "modelagem-volumes": "Engenharia",
  "monitoramento-obras": "Engenharia",
  "nao-sei": "Orientação",
};

export default function SolicitarPage() {
  const cats = enabledCategories();
  return (
    <>
      <PageIntro title="Qual serviço você precisa?">
        Cada serviço tem um checklist próprio, com perguntas simples. Leva poucos minutos e você recebe um protocolo para acompanhar.
      </PageIntro>
      <div className="wrap py-14">
        <ul className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-2">
          {cats.map((c) => (
            <li key={c.slug} className="bg-card">
              <Link href={`/solicitar/${c.slug}`} className="group flex h-full min-h-44 flex-col p-7 transition-colors hover:bg-[#fffdf9]">
                <span className="text-sm text-muted">{GROUP_LABEL[c.slug] ?? "Serviço"}</span>
                <span className="mt-3 flex items-start justify-between gap-4">
                  <span className="text-2xl font-semibold leading-tight">{c.name}</span>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-3 max-w-[48ch] leading-relaxed text-muted">{c.short}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted">
          Em dúvida? O <Link href="/diagnostico" className="font-semibold text-ink underline underline-offset-4">Diagnóstico Inicial do Terreno</Link> ajuda a descobrir.
        </p>
      </div>
    </>
  );
}
