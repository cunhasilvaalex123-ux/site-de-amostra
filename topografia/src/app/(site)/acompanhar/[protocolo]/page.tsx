import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Download, MessageCircle } from "lucide-react";
import { hasClientAccess } from "@/lib/server/auth";
import { checklistOf, documentsOf, getRequestByProtocol, historyOf, pendingOf, presentAnswers, quotesOf } from "@/lib/server/requests";
import { getService } from "@/lib/forms/services";
import { StatusChip } from "@/components/ui/status-chip";
import { buttonClass } from "@/components/ui/button";
import { statusClientLabel, STATUSES } from "@/lib/status";
import { whatsappLink } from "@/lib/site";
import { QuoteDecision, UploadMore } from "../client-widgets";

export const metadata: Metadata = { title: "Sua solicitação", robots: { index: false } };
export const dynamic = "force-dynamic";

const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const date = (s: string) => new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z").toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
const day = (s: string) => new Date(s + "T12:00:00").toLocaleDateString("pt-BR");

// The client-facing path through the statuses (cancel is shown only when it happens)
const PATH = STATUSES.filter((s) => s.value !== "cancelado" && s.value !== "aguardando_cliente" && s.value !== "orcamento_enviado");

export default async function ProtocoloPage({ params }: { params: Promise<{ protocolo: string }> }) {
  const { protocolo } = await params;
  const protocol = decodeURIComponent(protocolo).toUpperCase();
  // Authorisation happens here on the server: without the signed access cookie for THIS protocol, nothing is read.
  if (!(await hasClientAccess(protocol))) redirect(`/acompanhar?protocolo=${encodeURIComponent(protocol)}`);
  const row = getRequestByProtocol(protocol);
  if (!row) redirect("/acompanhar");

  const def = getService(row.category_slug);
  const docs = documentsOf(row.id);
  const quotes = quotesOf(row.id).filter((q) => q.status !== "rascunho");
  const pending = pendingOf(row.id).filter((p) => !p.resolved_at);
  const history = historyOf(row.id);
  const { groups } = presentAnswers(row);
  const checklist = checklistOf(row);
  const idx = PATH.findIndex((s) => s.value === row.status);
  const closed = row.status === "concluido" || row.status === "cancelado";

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <p className="text-muted">{row.category_name}</p>
          <h1 className="measure mt-1 text-[clamp(1.8rem,4vw,2.6rem)]">{row.protocol}</h1>
          <p className="mt-2 text-sm text-muted">Enviada em {date(row.created_at)} · {row.municipality}/{row.state}</p>
        </div>
        <StatusChip status={row.status} audience="cliente" className="text-base" />
      </div>

      {/* status path */}
      {row.status !== "cancelado" && (
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7" aria-label="Andamento">
          {PATH.map((s, i) => {
            const state = idx === -1 ? (i <= 2 ? "done" : "todo") : i < idx ? "done" : i === idx ? "now" : "todo";
            return (
              <li key={s.value} aria-current={state === "now" ? "step" : undefined} className="text-sm">
                <span className={`block h-1 rounded-full ${state === "todo" ? "bg-line" : state === "now" ? "bg-stake" : "bg-ink"}`} />
                <span className={`mt-2 block ${state === "todo" ? "text-muted" : "font-medium"}`}>{s.client}</span>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-12">
          {pending.length > 0 && (
            <section aria-labelledby="pend" className="rounded-md border border-[#e8cf98] bg-[#fdf6e7] p-6">
              <h2 id="pend" className="text-xl font-semibold">A equipe precisa de informações</h2>
              <ul className="mt-3 space-y-2">
                {pending.map((p) => (
                  <li key={p.id} className="flex gap-2.5">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-warn" />
                    {p.description}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-soft">Envie os documentos abaixo ou responda pelo WhatsApp informando o protocolo.</p>
            </section>
          )}

          {quotes.length > 0 && (
            <section aria-labelledby="orc">
              <h2 id="orc" className="text-2xl font-semibold">Orçamento</h2>
              <div className="mt-5 space-y-5">
                {quotes.map((q) => (
                  <article key={q.id} className="rounded-[4px] border border-line bg-card p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <p className="measure text-3xl">{brl(q.value_cents)}</p>
                      <span className="text-sm text-muted">
                        {q.status === "enviado" ? `Válida até ${day(q.valid_until)}` : q.status === "aprovado" ? `Aprovada em ${date(q.decided_at!)}` : `Recusada em ${date(q.decided_at!)}`}
                      </span>
                    </div>
                    <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-semibold">Serviços incluídos</dt>
                        <dd className="mt-1 whitespace-pre-line text-ink-soft">{q.included}</dd>
                      </div>
                      {q.excluded && (
                        <div className="sm:col-span-2">
                          <dt className="text-sm font-semibold">Não incluído</dt>
                          <dd className="mt-1 whitespace-pre-line text-ink-soft">{q.excluded}</dd>
                        </div>
                      )}
                      {q.estimated_deadline && (
                        <div>
                          <dt className="text-sm font-semibold">Prazo estimado</dt>
                          <dd className="mt-1 text-ink-soft">{q.estimated_deadline}</dd>
                        </div>
                      )}
                      {q.payment_terms && (
                        <div>
                          <dt className="text-sm font-semibold">Condições de pagamento</dt>
                          <dd className="mt-1 whitespace-pre-line text-ink-soft">{q.payment_terms}</dd>
                        </div>
                      )}
                    </dl>
                    {q.status === "enviado" && !closed && <QuoteDecision protocol={row.protocol} quoteId={q.id} />}
                  </article>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="docs">
            <h2 id="docs" className="text-2xl font-semibold">Documentos</h2>
            {docs.length ? (
              <ul className="mt-4 divide-y divide-line rounded-md border border-line bg-card">
                {docs.map((d) => (
                  <li key={d.id} className="flex items-center gap-3 px-4 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{d.original_name}</span>
                      <span className="text-sm text-muted">
                        {def?.documents.find((k) => k.value === d.kind)?.label ?? d.kind} · {d.uploaded_by === "equipe" ? "enviado pela equipe" : "enviado por você"} · {date(d.created_at)}
                      </span>
                    </span>
                    <a href={`/api/documentos/${d.id}`} className="grid size-11 place-items-center rounded-md hover:bg-paper" aria-label={`Baixar ${d.original_name}`}>
                      <Download className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-muted">Nenhum documento ainda.</p>
            )}
            {!closed && def && (
              <div className="mt-5">
                <UploadMore protocol={row.protocol} kinds={def.documents} />
              </div>
            )}
          </section>

          <section aria-labelledby="resp">
            <h2 id="resp" className="text-2xl font-semibold">Suas respostas</h2>
            <div className="mt-5 space-y-8">
              {groups.map((g) => (
                <div key={g.title}>
                  <h3 className="border-b border-line pb-2 font-semibold">{g.title}</h3>
                  <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {g.items.map((it) => (
                      <div key={it.label}>
                        <dt className="text-sm text-muted">{it.label}</dt>
                        <dd className="mt-0.5 break-words">{it.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {checklist && checklist.pending.length > 0 && (
            <section aria-labelledby="ck" className="rounded-md border border-line bg-card p-5">
              <h2 id="ck" className="font-semibold">Informações em aberto</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {checklist.pending.map((p) => <li key={p.label}>{p.label}</li>)}
              </ul>
            </section>
          )}
          <section aria-labelledby="hist">
            <h2 id="hist" className="font-semibold">Histórico</h2>
            <ol className="mt-4 space-y-4 border-l border-line pl-5">
              {history.map((h) => (
                <li key={h.id} className="relative">
                  <span aria-hidden className="absolute top-1.5 -left-[1.42rem] size-2.5 rotate-45 bg-ink" />
                  <p className="font-medium">{statusClientLabel(h.to_status)}</p>
                  <p className="text-sm text-muted">{date(h.created_at)}</p>
                </li>
              ))}
            </ol>
          </section>
          <a href={whatsappLink(`Olá! Tenho uma dúvida sobre a solicitação ${row.protocol}.`)} target="_blank" rel="noreferrer" className={buttonClass("outline", "md", "w-full")}>
            <MessageCircle /> Falar sobre este protocolo
          </a>
          <Link href="/acompanhar" className="block text-sm text-muted underline underline-offset-4">Ver outro protocolo</Link>
        </aside>
      </div>
    </div>
  );
}
