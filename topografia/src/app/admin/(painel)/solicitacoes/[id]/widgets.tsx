"use client";

import { Loader2 } from "lucide-react";
import { ActionForm, FieldError } from "@/components/admin/action-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { STATUSES } from "@/lib/status";
import { isoDateInDays } from "@/lib/dates";
import {
  assignAction, noteAction, pendingAction, quoteAction, recordDecisionAction, sendDraftAction, staffUploadAction, statusAction,
} from "@/app/admin/actions";

const Spin = ({ on }: { on: boolean }) => (on ? <Loader2 className="animate-spin" /> : null);

export function StatusForm({ id, status }: { id: number; status: string }) {
  return (
    <ActionForm action={statusAction} className="space-y-3" resetOnSuccess>
      {({ pending }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <Label htmlFor="st">Novo status</Label>
          <Select id="st" name="status" defaultValue={status}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
          <Label htmlFor="st-note" className="text-sm font-medium">Observação interna (opcional)</Label>
          <Textarea id="st-note" name="note" className="min-h-20" maxLength={500} />
          <Button type="submit" disabled={pending} className="w-full"><Spin on={pending} /> Atualizar status</Button>
        </>
      )}
    </ActionForm>
  );
}

export function AssignForm({ id, current, staff }: { id: number; current: number | null; staff: { id: number; name: string }[] }) {
  return (
    <ActionForm action={assignAction} className="space-y-3">
      {({ pending }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <Label htmlFor="as">Responsável</Label>
          <div className="flex gap-2">
            <Select id="as" name="assignee" defaultValue={current ?? ""}>
              <option value="">Ninguém</option>
              {staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </Select>
            <Button type="submit" variant="outline" disabled={pending}>Salvar</Button>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function NoteForm({ id }: { id: number }) {
  return (
    <ActionForm action={noteAction} className="space-y-3" resetOnSuccess>
      {({ pending, state }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <Label htmlFor="note" className="sr-only">Observação interna</Label>
          <Textarea id="note" name="body" placeholder="Visível só para a equipe" maxLength={4000} className="min-h-20" />
          <FieldError state={state} name="body" />
          <Button type="submit" variant="outline" size="sm" disabled={pending}><Spin on={pending} /> Registrar observação</Button>
        </>
      )}
    </ActionForm>
  );
}

export function PendingForm({ id }: { id: number }) {
  return (
    <ActionForm action={pendingAction} className="space-y-3" resetOnSuccess>
      {({ pending, state }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <Label htmlFor="pd">O que o cliente precisa enviar ou responder?</Label>
          <Textarea id="pd" name="description" maxLength={1000} className="min-h-20" placeholder="Ex.: certidão de matrícula atualizada (últimos 30 dias)" />
          <FieldError state={state} name="description" />
          <Button type="submit" variant="outline" size="sm" disabled={pending}><Spin on={pending} /> Pedir ao cliente</Button>
        </>
      )}
    </ActionForm>
  );
}

export type QuoteDraft = { id: number; value: string; included: string; excluded: string; validUntil: string; deadline: string; paymentTerms: string };

export function QuoteForm({ id, draft }: { id: number; draft?: QuoteDraft }) {
  const in30 = isoDateInDays(30);
  return (
    <ActionForm action={quoteAction} className="space-y-4" resetOnSuccess={!draft}>
      {({ pending, state }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          {draft && <input type="hidden" name="quoteId" value={draft.id} />}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor={`qv-${draft?.id ?? "n"}`}>Valor (R$)</Label>
              <Input id={`qv-${draft?.id ?? "n"}`} name="value" inputMode="decimal" defaultValue={draft?.value} placeholder="3.500,00" className="measure mt-2" />
              <FieldError state={state} name="value" />
            </div>
            <div>
              <Label htmlFor={`qd-${draft?.id ?? "n"}`}>Validade da proposta</Label>
              <Input id={`qd-${draft?.id ?? "n"}`} name="validUntil" type="date" defaultValue={draft?.validUntil ?? in30} className="mt-2" />
              <FieldError state={state} name="validUntil" />
            </div>
          </div>
          <div>
            <Label htmlFor={`qi-${draft?.id ?? "n"}`}>Serviços incluídos</Label>
            <Textarea id={`qi-${draft?.id ?? "n"}`} name="included" defaultValue={draft?.included} className="mt-2" />
            <FieldError state={state} name="included" />
          </div>
          <div>
            <Label htmlFor={`qe-${draft?.id ?? "n"}`}>Não incluído (opcional)</Label>
            <Textarea id={`qe-${draft?.id ?? "n"}`} name="excluded" defaultValue={draft?.excluded} className="mt-2 min-h-20" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor={`qp-${draft?.id ?? "n"}`}>Prazo estimado (opcional)</Label>
              <Input id={`qp-${draft?.id ?? "n"}`} name="deadline" defaultValue={draft?.deadline} placeholder="Ex.: 10 dias úteis após o campo" className="mt-2" />
            </div>
            <div>
              <Label htmlFor={`qc-${draft?.id ?? "n"}`}>Condições de pagamento</Label>
              <Input id={`qc-${draft?.id ?? "n"}`} name="paymentTerms" defaultValue={draft?.paymentTerms} placeholder="Ex.: 50% na aprovação, 50% na entrega" className="mt-2" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" name="intent" value="salvar" variant="outline" disabled={pending}>Salvar rascunho</Button>
            <Button type="submit" name="intent" value="enviar" disabled={pending}><Spin on={pending} /> Salvar e enviar ao cliente</Button>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function SendDraft({ id, quoteId }: { id: number; quoteId: number }) {
  return (
    <ActionForm action={sendDraftAction}>
      {({ pending }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <input type="hidden" name="quoteId" value={quoteId} />
          <Button type="submit" size="sm" disabled={pending}>Enviar ao cliente</Button>
        </>
      )}
    </ActionForm>
  );
}

export function RecordDecision({ id, quoteId }: { id: number; quoteId: number }) {
  return (
    <ActionForm action={recordDecisionAction} className="space-y-2">
      {({ pending }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <input type="hidden" name="quoteId" value={quoteId} />
          <Label htmlFor={`dn-${quoteId}`} className="text-sm font-medium">Decisão recebida fora do site (telefone, e-mail)</Label>
          <Input id={`dn-${quoteId}`} name="note" placeholder="Como o cliente confirmou" maxLength={300} />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" name="decision" value="aprovado" size="sm" variant="stake" disabled={pending}>Registrar aprovação</Button>
            <Button type="submit" name="decision" value="recusado" size="sm" variant="outline" disabled={pending}>Registrar recusa</Button>
          </div>
        </>
      )}
    </ActionForm>
  );
}

export function StaffUpload({ id, kinds }: { id: number; kinds: { value: string; label: string }[] }) {
  return (
    <ActionForm action={staffUploadAction} className="space-y-3" resetOnSuccess>
      {({ pending }) => (
        <>
          <input type="hidden" name="requestId" value={id} />
          <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <Select name="kind" aria-label="Tipo de documento">
              {kinds.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
            </Select>
            <Input type="file" name="files" multiple aria-label="Arquivos" className="py-2.5" accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg,.dxf,.kml,.kmz" />
            <Button type="submit" variant="outline" disabled={pending}><Spin on={pending} /> Anexar</Button>
          </div>
        </>
      )}
    </ActionForm>
  );
}
