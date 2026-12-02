import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Check, Download, MessageCircle } from "lucide-react";
import { currentStaff } from "@/lib/server/auth";
import {
  checklistOf, documentsOf, getRequestById, historyOf, notesOf, notificationsOf, pendingOf, presentAnswers, quotesOf, staffList,
} from "@/lib/server/requests";
import { statusLabel, QUOTE_STATUSES } from "@/lib/status";
import { StatusChip } from "@/components/ui/status-chip";
import { buttonClass } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { deleteRequestAction, resolvePendingAction } from "@/app/admin/actions";
import { AssignForm, NoteForm, PendingForm, QuoteForm, RecordDecision, SendDraft, StaffUpload, StatusForm } from "./widgets";

const when = (s: string) => new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z").toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
const brl = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

function Card({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="rounded-[4px] border border-line bg-card p-5 sm:p-6">
      <h2 id={id} className="text-lg font-semibold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function Detalhe({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string }> }) {
  const { id: raw } = await params;
  const { erro } = await searchParams;
  const user = (await currentStaff())!;
  const row = getRequestById(Number(raw));
  if (!row) notFound();
  const { def, groups } = presentAnswers(row);
  const checklist = checklistOf(row);
  const docs = documentsOf(row.id);
  const quotes = quotesOf(row.id);
  const pend = pendingOf(row.id);
  const hist = historyOf(row.id);
  const notes = notesOf(row.id);
  const notifs = notificationsOf(row.id);
  const staff = staffList().filter((s) => s.active);
  const phone = row.client_phone.replace(/\D/g, "");
  const waClient = `https://wa.me/${phone.startsWith("55") ? phone : `55${phone}`}?text=${encodeURIComponent(`Olá, ${row.client_name}! Aqui é da equipe de topografia, sobre a solicitação ${row.protocol}.`)}`;

  return (
    <div className="mx-auto max-w-7xl">
      <Link href="/admin/solicitacoes" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft className="size-4" /> Solicitações</Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="measure text-3xl">{row.protocol}</h1>
          <p className="mt-1 text-muted">{row.category_name} · enviada em {when(row.created_at)}{row.source === "diagnostico" && " · veio do diagnóstico"}</p>
        </div>
        <StatusChip status={row.status} className="text-base" />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-8">
          <Card title="Cliente" id="cli">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div><dt className="text-sm text-muted">Nome</dt><dd className="font-medium">{row.client_name}</dd></div>
              <div><dt className="text-sm text-muted">Contato preferido</dt><dd className="capitalize">{row.contact_pref ?? "—"}</dd></div>
              <div><dt className="text-sm text-muted">Telefone</dt><dd><a className="underline underline-offset-4" href={`tel:${phone}`}>{row.client_phone}</a></dd></div>
              <div><dt className="text-sm text-muted">E-mail</dt><dd className="break-all"><a className="underline underline-offset-4" href={`mailto:${row.client_email}`}>{row.client_email}</a></dd></div>
              {row.client_document && <div><dt className="text-sm text-muted">CPF/CNPJ</dt><dd className="measure">{row.client_document}</dd></div>}
              <div><dt className="text-sm text-muted">Localização</dt><dd>{row.municipality}/{row.state}{row.zone ? ` · ${row.zone}` : ""}</dd></div>
            </dl>
            <a href={waClient} target="_blank" rel="noreferrer" className={buttonClass("outline", "sm", "mt-5")}><MessageCircle /> Conversar no WhatsApp</a>
          </Card>

          {checklist && (
            <Card title="Checklist da análise" id="ck">
              {checklist.attention.length > 0 && (
                <div className="mb-5 rounded-md border border-[#e8cf98] bg-[#fdf6e7] p-4">
                  <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="size-4 text-warn" /> Pontos de atenção</p>
                  <ul className="mt-2 space-y-1 text-sm">{checklist.attention.map((a) => <li key={a}>{a}</li>)}</ul>
                  <p className="mt-2 text-xs text-muted">Gerado a partir das respostas do cliente. Não é parecer técnico nem jurídico.</p>
                </div>
              )}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold">Pendentes ({checklist.pending.length})</p>
                  <ul className="mt-2 space-y-1 text-sm text-ink-soft">{checklist.pending.length ? checklist.pending.map((p) => <li key={p.label}>{p.label} <span className="text-muted">— {p.value}</span></li>) : <li className="text-muted">Nada pendente.</li>}</ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">Documentos</p>
                  <ul className="mt-2 space-y-1 text-sm">{checklist.documents.map((d) => <li key={d.label} className={d.status === "ok" ? "" : "text-muted"}>{d.status === "ok" ? "✓ " : "· "}{d.label}</li>)}</ul>
                </div>
              </div>
            </Card>
          )}

          <Card title="Respostas" id="resp">
            <div className="space-y-6">
              {groups.map((g) => (
                <div key={g.title}>
                  <h3 className="border-b border-line pb-1.5 text-sm font-semibold text-ink-soft">{g.title}</h3>
                  <dl className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {g.items.map((it) => <div key={it.label}><dt className="text-sm text-muted">{it.label}</dt><dd className="break-words">{it.value}</dd></div>)}
                  </dl>
                </div>
              ))}
              {!def && <p className="text-muted">Categoria sem formulário configurado.</p>}
            </div>
          </Card>

          <Card title={`Documentos (${docs.length})`} id="docs">
            {docs.length ? (
              <ul className="divide-y divide-line">
                {docs.map((d) => (
                  <li key={d.id} className="flex items-center gap-3 py-2.5">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{d.original_name}</span>
                      <span className="text-sm text-muted">{def?.documents.find((k) => k.value === d.kind)?.label ?? d.kind} · {kb(d.size)} · {d.uploaded_by} · {when(d.created_at)}</span>
                    </span>
                    <a href={`/api/documentos/${d.id}`} className="grid size-10 place-items-center rounded-md hover:bg-paper" aria-label={`Baixar ${d.original_name}`}><Download className="size-4" /></a>
                  </li>
                ))}
              </ul>
            ) : <p className="text-muted">Nenhum documento anexado.</p>}
            <div className="mt-4 border-t border-line pt-4">{def && <StaffUpload id={row.id} kinds={def.documents} />}</div>
          </Card>

          <Card title="Orçamentos" id="orc">
            <div className="space-y-5">
              {quotes.map((q) => (
                <article key={q.id} className="rounded-md border border-line p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="measure text-2xl">{brl(q.value_cents)}</p>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-sm">{QUOTE_STATUSES[q.status]}{q.decided_by ? ` (${q.decided_by})` : ""}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">Criado {when(q.created_at)} · válido até {new Date(q.valid_until + "T12:00:00").toLocaleDateString("pt-BR")}{q.sent_at && ` · enviado ${when(q.sent_at)}`}</p>
                  {q.status === "rascunho" ? (
                    <div className="mt-4 space-y-4">
                      <QuoteForm id={row.id} draft={{ id: q.id, value: (q.value_cents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 }), included: q.included, excluded: q.excluded, validUntil: q.valid_until, deadline: q.estimated_deadline ?? "", paymentTerms: q.payment_terms }} />
                      <SendDraft id={row.id} quoteId={q.id} />
                    </div>
                  ) : (
                    <>
                      <p className="mt-3 whitespace-pre-line text-sm">{q.included}</p>
                      {q.decision_note && <p className="mt-2 text-sm text-muted">Observação: {q.decision_note}</p>}
                      {q.status === "enviado" && <div className="mt-4 border-t border-line pt-4"><RecordDecision id={row.id} quoteId={q.id} /></div>}
                    </>
                  )}
                </article>
              ))}
              {!quotes.some((q) => q.status === "rascunho") && (
                <details className="rounded-md border border-dashed border-ink/30 p-4" open={quotes.length === 0}>
                  <summary className="min-h-10 font-semibold">Novo orçamento</summary>
                  <p className="mt-2 text-sm text-muted">Valores definidos pela equipe. O site não calcula preços.</p>
                  <div className="mt-4"><QuoteForm id={row.id} /></div>
                </details>
              )}
            </div>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card title="Atendimento" id="at">
            <StatusForm id={row.id} status={row.status} />
            <div className="mt-6 border-t border-line pt-5"><AssignForm id={row.id} current={row.assignee_id} staff={staff} /></div>
          </Card>
          <Card title="Pedir informação ao cliente" id="pi">
            {pend.length > 0 && (
              <ul className="mb-4 space-y-2">
                {pend.map((p) => (
                  <li key={p.id} className="flex items-start justify-between gap-3 text-sm">
                    <span className={p.resolved_at ? "text-muted line-through" : ""}>{p.description}</span>
                    {!p.resolved_at && (
                      <form action={resolvePendingAction}>
                        <input type="hidden" name="requestId" value={row.id} />
                        <input type="hidden" name="pendingId" value={p.id} />
                        <button className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs font-semibold hover:bg-paper"><Check className="size-3.5" /> Resolvido</button>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <PendingForm id={row.id} />
          </Card>
          <Card title="Observações internas" id="obs">
            <NoteForm id={row.id} />
            <ul className="mt-4 space-y-3">
              {notes.map((n) => <li key={n.id} className="border-l-2 border-line pl-3 text-sm"><p className="whitespace-pre-line">{n.body}</p><p className="mt-1 text-xs text-muted">{n.user_name ?? "—"} · {when(n.created_at)}</p></li>)}
            </ul>
          </Card>
          <Card title="Histórico" id="hi">
            <ol className="space-y-3 text-sm">
              {hist.map((h) => (
                <li key={h.id}>
                  <p className="font-medium">{h.from_status ? `${statusLabel(h.from_status)} → ` : ""}{statusLabel(h.to_status)}</p>
                  <p className="text-xs text-muted">{h.user_name ?? h.actor} · {when(h.created_at)}</p>
                  {h.note && <p className="mt-0.5 text-ink-soft">{h.note}</p>}
                </li>
              ))}
            </ol>
          </Card>
          <Card title="Notificações" id="nt">
            {notifs.length ? (
              <ul className="space-y-2 text-sm">
                {notifs.map((n) => (
                  <li key={n.id}>
                    <p>{n.subject}</p>
                    <p className="text-xs text-muted">{n.audience} · {n.status === "enviada" ? "enviada" : n.status === "falhou" ? "falhou" : "não enviada (e-mail não configurado)"} · {when(n.created_at)}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-muted">Nenhuma.</p>}
          </Card>
          {user.role === "admin" && (
            <Card title="Excluir solicitação" id="ex">
              <p className="text-sm text-muted">Remove a solicitação e todos os documentos (pedido do titular, LGPD). Não pode ser desfeito.</p>
              <form action={deleteRequestAction} className="mt-3 space-y-2">
                <input type="hidden" name="requestId" value={row.id} />
                <label htmlFor="cf" className="text-sm font-medium">Digite o protocolo para confirmar</label>
                <Input id="cf" name="confirm" autoComplete="off" className="measure" aria-invalid={erro === "confirmacao" || undefined} />
                {erro === "confirmacao" && <p role="alert" className="text-sm font-medium text-danger">O protocolo digitado não confere.</p>}
                <button className={buttonClass("danger", "sm")}>Excluir definitivamente</button>
              </form>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
