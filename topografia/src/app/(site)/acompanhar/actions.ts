"use server";

import { revalidatePath } from "next/cache";
import { audit, hasClientAccess } from "@/lib/server/auth";
import { decideQuote, getRequestByProtocol } from "@/lib/server/requests";

export type ActionState = { ok?: boolean; message?: string };

/** The client approves or declines a quote with an explicit action; viewing never counts as approval. */
export async function decideQuoteAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const protocol = String(form.get("protocolo") ?? "");
  const quoteId = Number(form.get("quoteId"));
  const decision = form.get("decisao") === "aprovado" ? "aprovado" : "recusado";
  const note = String(form.get("observacao") ?? "");
  if (!(await hasClientAccess(protocol))) return { message: "Sua sessão expirou. Entre novamente com o código de acesso." };
  const row = getRequestByProtocol(protocol);
  if (!row) return { message: "Solicitação não encontrada." };
  try {
    await decideQuote(row.id, quoteId, decision, "cliente", { userId: null, label: row.client_name }, note);
  } catch (e) {
    return { message: e instanceof Error ? e.message : "Não foi possível registrar a decisão." };
  }
  audit({ label: "cliente" }, decision === "aprovado" ? "aprovar_orcamento" : "recusar_orcamento", "orcamento", quoteId);
  revalidatePath(`/acompanhar/${protocol}`);
  return { ok: true, message: decision === "aprovado" ? "Proposta aprovada. A equipe vai entrar em contato para agendar." : "Recusa registrada. A equipe foi avisada." };
}
