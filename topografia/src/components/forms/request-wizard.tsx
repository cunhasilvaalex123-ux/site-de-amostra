"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, FileUp, Loader2, MessageCircle, Paperclip, Pencil, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonClass } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/input";
import { FieldInput } from "./field-input";
import { allSteps, buildChecklist, displayValue, isVisible, validateStep } from "@/lib/forms/engine";
import { getService } from "@/lib/forms/services";
import type { AnswerValue, Answers, AreaAnswer } from "@/lib/forms/types";
import { SITE, whatsappLink } from "@/lib/site";

const MAX_FILES = 10;
const MAX_BYTES = 15 * 1024 * 1024;
const EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "webp", "dwg", "dxf", "kml", "kmz"];

type PendingFile = { id: string; file: File; kind: string };
type Success = { protocol: string; code?: string; createdAt?: string };

const draftKey = (slug: string) => `topografia:rascunho:${slug}`;

function formatBytes(n: number) {
  return n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export function RequestWizard({ slug, title }: { slug: string; title: string }) {
  const def = getService(slug)!;
  const steps = useMemo(() => allSteps(def), [def]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<PendingFile[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [kind, setKind] = useState(def.documents[0]?.value ?? "outros");
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState<Success | null>(null);
  const [restored, setRestored] = useState(false);
  const [fromDiagnosis, setFromDiagnosis] = useState(false);
  const [copied, setCopied] = useState(false);
  const idem = useRef<string>("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const hydrated = useRef(false);

  // restore a draft, or prefill from the diagnosis. Browser storage only exists after hydration,
  // so this one-time read has to happen in an effect.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    idem.current = crypto.randomUUID();
    try {
      const params = new URLSearchParams(window.location.search);
      const prefill = params.get("origem") === "diagnostico" ? sessionStorage.getItem("topografia:diagnostico") : null;
      if (prefill) {
        const parsed = JSON.parse(prefill) as { slug: string; answers: Answers };
        if (parsed.slug === slug) {
          setAnswers(parsed.answers);
          setFromDiagnosis(true);
        }
      } else {
        const raw = localStorage.getItem(draftKey(slug));
        if (raw) {
          const d = JSON.parse(raw) as { answers: Answers; step: number };
          if (d.answers && Object.keys(d.answers).length) {
            setAnswers(d.answers);
            setStep(Math.min(d.step ?? 0, steps.length - 2));
            setRestored(true);
          }
        }
      }
    } catch {
      /* storage unavailable: start empty */
    }
    hydrated.current = true;
  }, [slug, steps.length]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // save the draft (answers only; files cannot be stored in the browser)
  useEffect(() => {
    if (!hydrated.current || success) return;
    try {
      localStorage.setItem(draftKey(slug), JSON.stringify({ answers, step, at: Date.now() }));
    } catch {
      /* ignore */
    }
  }, [answers, step, slug, success]);

  const current = steps[step];
  const isDocs = current.id === "documentos";
  const isReview = current.id === "revisao";
  const isClosing = current.id === "prazo";

  const setValue = useCallback((id: string, v: AnswerValue | undefined) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    setErrors((e) => {
      if (!e[id]) return e;
      const n = { ...e };
      delete n[id];
      return n;
    });
  }, []);

  const goTo = (i: number) => {
    setStep(i);
    setSubmitError(null);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const focusFirstError = (errs: Record<string, string>) => {
    const first = Object.keys(errs)[0];
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea, [data-field="${first}"] select`);
      el?.focus();
      el?.closest("[data-field]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const next = () => {
    const errs = validateStep(current, answers);
    if (isClosing && !consent) {
      setConsentError(true);
      if (!Object.keys(errs).length) {
        document.getElementById("consent")?.focus();
        return;
      }
    }
    if (Object.keys(errs).length) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    goTo(step + 1);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setFileError(null);
    const incoming = [...list];
    const problems: string[] = [];
    const ok: PendingFile[] = [];
    for (const f of incoming) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!EXTENSIONS.includes(ext)) problems.push(`“${f.name}”: formato não aceito.`);
      else if (f.size > MAX_BYTES) problems.push(`“${f.name}”: passa de 15 MB.`);
      else if (f.size === 0) problems.push(`“${f.name}” está vazio.`);
      else ok.push({ id: crypto.randomUUID(), file: f, kind });
    }
    setFiles((cur) => {
      const room = MAX_FILES - cur.length;
      if (ok.length > room) problems.push(`Limite de ${MAX_FILES} arquivos por solicitação.`);
      return [...cur, ...ok.slice(0, Math.max(0, room))];
    });
    if (problems.length) setFileError(problems.join(" "));
    if (fileInput.current) fileInput.current.value = "";
  };

  const submit = async () => {
    if (sending) return;
    if (!consent) {
      goTo(steps.findIndex((s) => s.id === "prazo"));
      setConsentError(true);
      return;
    }
    setSending(true);
    setSubmitError(null);
    const fd = new FormData();
    fd.set("categoria", slug);
    fd.set("idempotencyKey", idem.current);
    fd.set("consentimento", "sim");
    fd.set("origem", fromDiagnosis ? "diagnostico" : "formulario");
    fd.set("answers", JSON.stringify(answers));
    for (const f of files) {
      fd.append("files", f.file);
      fd.append("kinds", f.kind);
    }
    try {
      const res = await fetch("/api/solicitacoes", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; fields?: Record<string, string>; protocol?: string; code?: string; createdAt?: string; duplicate?: boolean };
      if (!res.ok || !data.ok) {
        setSubmitError(data.message ?? "Não foi possível enviar. Verifique sua conexão e tente novamente.");
        if (data.fields && Object.keys(data.fields).length) {
          const fields = data.fields;
          if (fields.arquivos) {
            setFileError(fields.arquivos);
            goTo(steps.findIndex((s) => s.id === "documentos"));
          } else {
            setErrors(fields);
            const idx = steps.findIndex((s) => s.fields.some((f) => fields[f.id]));
            if (idx >= 0) {
              goTo(idx);
              focusFirstError(fields);
            }
          }
        }
        return;
      }
      try {
        localStorage.removeItem(draftKey(slug));
        sessionStorage.removeItem("topografia:diagnostico");
      } catch {}
      setSuccess({ protocol: data.protocol!, code: data.code, createdAt: data.createdAt });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("Sem conexão com o servidor. Suas respostas continuam aqui; tente enviar de novo.");
    } finally {
      setSending(false);
    }
  };

  const startOver = () => {
    try {
      localStorage.removeItem(draftKey(slug));
    } catch {}
    setAnswers({});
    setFiles([]);
    setErrors({});
    setRestored(false);
    goTo(0);
  };

  /* ------------------------------ Success ------------------------------ */
  if (success) {
    const a = answers;
    const area = a.area as AreaAnswer | undefined;
    const areaText = area ? displayValue({ id: "area", type: "area", label: "" }, area) : "";
    const message = [
      `Olá! Acabei de enviar uma solicitação pelo site.`,
      `Nome: ${a.nome ?? ""}`,
      `Protocolo: ${success.protocol}`,
      `Serviço: ${title}`,
      `Município: ${a.municipio ?? ""}/${a.uf ?? ""}`,
      areaText && `Área informada: ${areaText}`,
      def.summary(a) && `Resumo: ${def.summary(a)}`,
    ]
      .filter(Boolean)
      .join("\n");
    const when = success.createdAt ? new Date(success.createdAt.replace(" ", "T") + "Z") : new Date();
    return (
      <div className="mx-auto max-w-2xl py-6" role="status" aria-live="polite">
        <div className="grid size-14 place-items-center rounded-full bg-ok text-page">
          <Check className="size-7" />
        </div>
        <h1 className="display mt-8 text-[clamp(2.2rem,5vw,3.4rem)]">Solicitação enviada</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          A equipe vai analisar as informações e entrar em contato. Guarde o protocolo e o código de acesso para acompanhar o andamento.
        </p>
        <dl className="mt-8 divide-y divide-line rounded-[4px] border border-line bg-card">
          <div className="flex flex-wrap items-baseline justify-between gap-2 p-5">
            <dt className="text-muted">Protocolo</dt>
            <dd className="measure text-2xl">{success.protocol}</dd>
          </div>
          {success.code && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <dt className="text-muted">
                Código de acesso
                <span className="block text-sm">Aparece só agora. Anote ou copie.</span>
              </dt>
              <dd className="flex items-center gap-2">
                <span className="measure text-2xl">{success.code}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    await navigator.clipboard.writeText(`Protocolo ${success.protocol} — código ${success.code}`).catch(() => {});
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                >
                  {copied ? <Check /> : <Copy />} {copied ? "Copiado" : "Copiar"}
                </Button>
              </dd>
            </div>
          )}
          <div className="flex flex-wrap items-baseline justify-between gap-2 p-5">
            <dt className="text-muted">Enviado em</dt>
            <dd>{when.toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" })}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/acompanhar/${success.protocol}`} className={buttonClass("primary", "lg")}>
            Acompanhar solicitação <ArrowRight />
          </Link>
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={buttonClass("outline", "lg")}>
            <MessageCircle /> Avisar pelo WhatsApp
          </a>
        </div>
        <p className="mt-4 text-sm text-muted">A mensagem do WhatsApp leva só o resumo e o protocolo, sem seus documentos.</p>
      </div>
    );
  }

  /* ------------------------------ Wizard ------------------------------ */
  const visibleFields = current.fields.filter((f) => isVisible(f, answers));
  const checklist = isReview ? buildChecklist(def, answers, files.map((f) => f.kind)) : null;

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-14">
      {/* progress */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-sm text-muted">
          Etapa <span className="font-semibold text-ink">{step + 1}</span> de {steps.length}
        </p>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step + 1} aria-label="Progresso">
          <div className="h-full bg-stake transition-[width] duration-500 ease-[var(--ease-field)]" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
        <ol className="mt-6 hidden space-y-1 lg:block">
          {steps.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => goTo(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "flex min-h-10 w-full items-center gap-3 rounded-md px-2 text-left text-[0.92rem] transition-colors",
                  i === step ? "bg-paper font-semibold text-ink" : i < step ? "text-ink-soft hover:bg-paper" : "text-muted/70",
                )}
              >
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full border text-xs", i < step ? "border-ink bg-ink text-page" : i === step ? "border-stake bg-stake text-ink" : "border-line")}>
                  {i < step ? <Check className="size-3.5" /> : i + 1}
                </span>
                {s.title}
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div className="min-w-0">
        {(restored || fromDiagnosis) && step === 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-md border border-line bg-paper px-4 py-3 text-sm">
            <span>{fromDiagnosis ? "Trouxemos as respostas do diagnóstico. Confira e complete." : "Recuperamos o rascunho que você deixou neste navegador."}</span>
            {restored && (
              <button type="button" onClick={startOver} className="min-h-10 font-semibold underline underline-offset-4">
                Começar do zero
              </button>
            )}
          </div>
        )}

        <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-28 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight outline-none">
          {current.title}
        </h2>
        {current.description && !isDocs && <p className="mt-2 max-w-[60ch] text-muted">{current.description}</p>}

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (isReview) submit();
            else next();
          }}
          className="mt-8"
        >
          {!isDocs && !isReview && (
            <div className="space-y-8">
              {visibleFields.map((f) => (
                <FieldInput key={f.id} field={f} value={answers[f.id]} error={errors[f.id]} onChange={(v) => setValue(f.id, v)} />
              ))}
            </div>
          )}

          {isClosing && (
            <div className="mt-10 rounded-md border border-line bg-paper p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setConsentError(false);
                  }}
                  aria-invalid={consentError || undefined}
                  aria-describedby={consentError ? "consent-err" : undefined}
                  className="mt-1 size-5 shrink-0 accent-[var(--ink)]"
                />
                <span className="leading-relaxed">
                  Autorizo o uso destes dados e documentos para análise técnica e elaboração de orçamento desta solicitação, conforme a{" "}
                  <Link href="/privacidade" target="_blank" className="font-semibold underline underline-offset-4">
                    política de privacidade
                  </Link>
                  .
                </span>
              </label>
              {consentError && (
                <p id="consent-err" role="alert" className="mt-2 text-sm font-medium text-danger">
                  Marque a autorização para continuar.
                </p>
              )}
            </div>
          )}

          {isDocs && (
            <div>
              <p className="max-w-[62ch] text-muted">{current.description}</p>
              <div className="mt-6 grid gap-3 rounded-md border border-dashed border-ink/30 bg-card p-5 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <Label htmlFor="doc-kind">Tipo de documento</Label>
                  <Select id="doc-kind" value={kind} onChange={(e) => setKind(e.target.value)} className="mt-2">
                    {def.documents.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                  </Select>
                </div>
                <div>
                  <input ref={fileInput} id="doc-file" type="file" multiple accept={EXTENSIONS.map((e) => `.${e}`).join(",")} className="sr-only" onChange={(e) => addFiles(e.target.files)} />
                  <label htmlFor="doc-file" className={buttonClass("primary", "md", "w-full cursor-pointer")}>
                    <FileUp /> Escolher arquivos
                  </label>
                </div>
                <p className="text-sm text-muted sm:col-span-2">PDF, JPG, PNG, WEBP, DWG, DXF, KML ou KMZ. Até 15 MB cada, no máximo {MAX_FILES} arquivos.</p>
              </div>
              {fileError && <p role="alert" className="mt-3 text-sm font-medium text-danger">{fileError}</p>}
              {files.length > 0 ? (
                <ul className="mt-6 divide-y divide-line rounded-md border border-line bg-card">
                  {files.map((f) => (
                    <li key={f.id} className="flex items-center gap-3 px-4 py-3">
                      <Paperclip className="size-4 shrink-0 text-muted" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{f.file.name}</span>
                        <span className="text-sm text-muted">
                          {def.documents.find((d) => d.value === f.kind)?.label} · {formatBytes(f.file.size)}
                        </span>
                      </span>
                      <button type="button" onClick={() => setFiles((c) => c.filter((x) => x.id !== f.id))} className="grid size-10 place-items-center rounded-md hover:bg-paper" aria-label={`Remover ${f.file.name}`}>
                        <X className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm text-muted">Nenhum arquivo escolhido. Você pode seguir sem anexos e enviar depois pela área de acompanhamento.</p>
              )}
            </div>
          )}

          {isReview && checklist && (
            <div className="space-y-10">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-md border border-line bg-card p-4">
                  <p className="measure text-3xl">{checklist.answered.length}</p>
                  <p className="text-sm text-muted">informações preenchidas</p>
                </div>
                <div className="rounded-md border border-line bg-card p-4">
                  <p className="measure text-3xl">{checklist.pending.length}</p>
                  <p className="text-sm text-muted">importantes ainda em aberto</p>
                </div>
                <div className="rounded-md border border-line bg-card p-4">
                  <p className="measure text-3xl">{files.length}</p>
                  <p className="text-sm text-muted">documentos anexados</p>
                </div>
              </div>

              {checklist.pending.length > 0 && (
                <section aria-labelledby="pend-t" className="rounded-md border border-[#e8cf98] bg-[#fdf6e7] p-5">
                  <h3 id="pend-t" className="font-semibold">Informações que ajudam a análise</h3>
                  <p className="mt-1 text-sm text-ink-soft">Você pode enviar assim mesmo. Se souber, completar agora agiliza o orçamento.</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {checklist.pending.map((p) => (
                      <li key={p.label} className="flex gap-2">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-warn" />
                        <span>
                          {p.label} <span className="text-muted">— {p.value}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {steps.slice(0, -1).map((s, i) =>
                s.id === "documentos" ? (
                  <section key={s.id} aria-labelledby={`rv-${s.id}`}>
                    <div className="flex items-center justify-between gap-4 border-b border-line pb-2">
                      <h3 id={`rv-${s.id}`} className="font-semibold">{s.title}</h3>
                      <button type="button" onClick={() => goTo(i)} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
                        <Pencil className="size-3.5" /> Editar
                      </button>
                    </div>
                    <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                      {checklist.documents.map((d) => (
                        <li key={d.label} className="flex items-center gap-2">
                          {d.status === "ok" ? <Check className="size-4 text-ok" /> : <span aria-hidden className="ml-1 mr-1 size-2 rounded-full border border-muted" />}
                          <span className={d.status === "ok" ? "" : "text-muted"}>{d.label}</span>
                          <span className="sr-only">{d.value}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : (
                  <section key={s.id} aria-labelledby={`rv-${s.id}`}>
                    <div className="flex items-center justify-between gap-4 border-b border-line pb-2">
                      <h3 id={`rv-${s.id}`} className="font-semibold">{s.title}</h3>
                      <button type="button" onClick={() => goTo(i)} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
                        <Pencil className="size-3.5" /> Editar
                      </button>
                    </div>
                    <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {s.fields
                        .filter((f) => isVisible(f, answers))
                        .map((f) => (
                          <div key={f.id}>
                            <dt className="text-sm text-muted">{f.label}</dt>
                            <dd className="mt-0.5 break-words">{displayValue(f, answers[f.id]) || <span className="text-muted">Não informado</span>}</dd>
                          </div>
                        ))}
                    </dl>
                  </section>
                ),
              )}
            </div>
          )}

          {submitError && (
            <p role="alert" className="mt-8 rounded-md border border-danger/40 bg-danger/5 px-4 py-3 font-medium text-danger">
              {submitError}
            </p>
          )}

          <div className="mt-12 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
            {step > 0 ? (
              <Button type="button" variant="ghost" size="lg" onClick={() => goTo(step - 1)}>
                <ArrowLeft /> Voltar
              </Button>
            ) : (
              <Link href="/solicitar" className={buttonClass("ghost", "lg")}>
                <ArrowLeft /> Trocar de serviço
              </Link>
            )}
            {isReview ? (
              <Button type="submit" variant="stake" size="lg" disabled={sending} aria-busy={sending}>
                {sending ? <Loader2 className="animate-spin" /> : <Check />} {sending ? "Enviando…" : "Enviar solicitação"}
              </Button>
            ) : (
              <Button type="submit" size="lg">
                {isClosing ? "Revisar respostas" : "Continuar"} <ArrowRight />
              </Button>
            )}
          </div>
          <p className="mt-4 text-sm text-muted">
            Prefere conversar? <a className="font-semibold underline underline-offset-4" href={whatsappLink(`Olá! Estou preenchendo a solicitação de ${title} e tenho uma dúvida.`)} target="_blank" rel="noreferrer">WhatsApp {SITE.whatsapp.display}</a>
          </p>
        </form>
      </div>
    </div>
  );
}
