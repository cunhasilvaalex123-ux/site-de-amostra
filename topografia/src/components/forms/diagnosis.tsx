"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonClass } from "@/components/ui/button";
import { DIAG_QUESTIONS, diagnose, diagnosisSummary, diagnosisToAnswers } from "@/lib/diagnostico";
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/site";

export function Diagnosis() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [a, setA] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const q = DIAG_QUESTIONS[i];
  const focusTitle = () => requestAnimationFrame(() => titleRef.current?.focus());

  const choose = (v: string) => {
    const next = { ...a, [q.id]: v };
    setA(next);
    if (i < DIAG_QUESTIONS.length - 1) setI(i + 1);
    else setDone(true);
    focusTitle();
  };

  const toRequest = (slug: string) => {
    try {
      sessionStorage.setItem("topografia:diagnostico", JSON.stringify({ slug, answers: diagnosisToAnswers(slug, a) }));
    } catch {}
    router.push(`/solicitar/${slug}?origem=diagnostico`);
  };

  if (done) {
    const suggestions = diagnose(a);
    return (
      <div aria-live="polite">
        <h2 ref={titleRef} tabIndex={-1} className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold outline-none">
          O que vale conversar com a equipe
        </h2>
        <p className="mt-3 max-w-[64ch] leading-relaxed text-ink-soft">
          Estas indicações são orientativas, a partir das suas respostas. Elas não dizem que um serviço é obrigatório nem substituem a análise de um profissional, que pode indicar outro caminho depois de ver o terreno e os documentos.
        </p>
        <ol className="mt-8 space-y-4">
          {suggestions.map((s, idx) => (
            <li key={s.slug} className={cn("rounded-[4px] border bg-card p-6", idx === 0 ? "border-ink" : "border-line")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                {idx === 0 && suggestions.length > 1 && <span className="rounded-full bg-stake/15 px-3 py-1 text-sm font-medium text-stake-deep">Mais relacionado às respostas</span>}
              </div>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {s.reasons.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-stake" />
                    {r}
                  </li>
                ))}
              </ul>
              <Button className="mt-5" variant={idx === 0 ? "primary" : "outline"} onClick={() => toRequest(s.slug)}>
                Transformar em solicitação <ArrowRight />
              </Button>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(WHATSAPP_MESSAGES.diagnosis(diagnosisSummary(a)))} target="_blank" rel="noreferrer" className={buttonClass("ghost", "md")}>
            <MessageCircle /> Enviar respostas pelo WhatsApp
          </a>
          <Button
            variant="ghost"
            onClick={() => {
              setA({});
              setI(0);
              setDone(false);
              focusTitle();
            }}
          >
            <RotateCcw /> Refazer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-muted">
        Pergunta <span className="font-semibold text-ink">{i + 1}</span> de {DIAG_QUESTIONS.length}
      </p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Progresso do diagnóstico" aria-valuemin={1} aria-valuemax={DIAG_QUESTIONS.length} aria-valuenow={i + 1}>
        <div className="h-full bg-stake transition-[width] duration-500" style={{ width: `${((i + 1) / DIAG_QUESTIONS.length) * 100}%` }} />
      </div>
      <fieldset className="mt-10">
        <legend>
          <h2 ref={titleRef} tabIndex={-1} className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight outline-none">
            {q.label}
          </h2>
        </legend>
        {q.help && <p className="mt-2 text-muted">{q.help}</p>}
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {q.options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => choose(o.value)}
              aria-pressed={a[q.id] === o.value}
              className={cn(
                "flex min-h-14 items-center justify-between gap-3 rounded-md border bg-card px-5 text-left font-medium transition-[border-color,transform] duration-150 hover:-translate-y-px hover:border-ink",
                a[q.id] === o.value ? "border-ink shadow-[inset_0_0_0_1px_var(--ink)]" : "border-line",
              )}
            >
              {o.label}
              <ArrowRight className="size-4 text-muted" />
            </button>
          ))}
        </div>
      </fieldset>
      {i > 0 && (
        <Button variant="ghost" className="mt-8" onClick={() => setI(i - 1)}>
          <ArrowLeft /> Pergunta anterior
        </Button>
      )}
    </div>
  );
}
