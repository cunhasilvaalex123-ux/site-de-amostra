"use client";

import { useRouter } from "next/navigation";
import { useActionState, useRef, useState } from "react";
import { Check, FileUp, Loader2, X } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/input";
import { decideQuoteAction, type ActionState } from "./actions";

export function UploadMore({ protocol, kinds }: { protocol: string; kinds: { value: string; label: string }[] }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState(kinds[0]?.value ?? "outros");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const send = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.set("protocolo", protocol);
    fd.set("kind", kind);
    [...files].forEach((f) => fd.append("files", f));
    try {
      const res = await fetch("/api/acompanhar/documentos", { method: "POST", body: fd });
      const data = (await res.json()) as { ok: boolean; message?: string };
      setMsg({ ok: data.ok, text: data.ok ? `${files.length} arquivo(s) enviado(s). A equipe foi avisada.` : data.message ?? "Falha no envio." });
      if (data.ok) router.refresh();
    } catch {
      setMsg({ ok: false, text: "Sem conexão. Tente de novo." });
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div className="rounded-md border border-dashed border-ink/30 bg-card p-5">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <Label htmlFor="more-kind">Tipo de documento</Label>
          <Select id="more-kind" value={kind} onChange={(e) => setKind(e.target.value)} className="mt-2">
            {kinds.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
          </Select>
        </div>
        <div>
          <input ref={input} id="more-files" type="file" multiple className="sr-only" accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg,.dxf,.kml,.kmz" onChange={(e) => send(e.target.files)} disabled={busy} />
          <label htmlFor="more-files" className={buttonClass("primary", "md", "w-full cursor-pointer")} aria-disabled={busy}>
            {busy ? <Loader2 className="animate-spin" /> : <FileUp />} {busy ? "Enviando…" : "Enviar documentos"}
          </label>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">PDF, JPG, PNG, WEBP, DWG, DXF, KML ou KMZ, até 15 MB cada.</p>
      {msg && <p role="status" className={msg.ok ? "mt-3 font-medium text-ok" : "mt-3 font-medium text-danger"}>{msg.text}</p>}
    </div>
  );
}

export function QuoteDecision({ protocol, quoteId }: { protocol: string; quoteId: number }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(decideQuoteAction, {});
  const [refusing, setRefusing] = useState(false);
  if (state.ok) return <p role="status" className="mt-4 font-medium text-ok">{state.message}</p>;
  return (
    <form action={action} className="mt-5 space-y-4">
      <input type="hidden" name="protocolo" value={protocol} />
      <input type="hidden" name="quoteId" value={quoteId} />
      {refusing && (
        <div>
          <Label htmlFor={`obs-${quoteId}`}>Quer contar o motivo? (opcional)</Label>
          <Textarea id={`obs-${quoteId}`} name="observacao" maxLength={1000} className="mt-2 min-h-20" />
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {!refusing ? (
          <>
            <Button type="submit" name="decisao" value="aprovado" variant="stake" disabled={pending}>
              {pending ? <Loader2 className="animate-spin" /> : <Check />} Aprovar proposta
            </Button>
            <Button type="button" variant="outline" onClick={() => setRefusing(true)}>
              <X /> Recusar
            </Button>
          </>
        ) : (
          <>
            <Button type="submit" name="decisao" value="recusado" variant="danger" disabled={pending}>
              Confirmar recusa
            </Button>
            <Button type="button" variant="ghost" onClick={() => setRefusing(false)}>
              Voltar
            </Button>
          </>
        )}
      </div>
      {state.message && <p role="alert" className="font-medium text-danger">{state.message}</p>}
    </form>
  );
}
