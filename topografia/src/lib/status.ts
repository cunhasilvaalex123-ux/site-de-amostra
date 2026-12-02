export const STATUSES = [
  { value: "nova", label: "Nova solicitação", client: "Recebida" },
  { value: "em_analise", label: "Em análise técnica", client: "Em análise técnica" },
  { value: "aguardando_cliente", label: "Aguardando informações do cliente", client: "Aguardando suas informações" },
  { value: "orcamento_elaboracao", label: "Orçamento em elaboração", client: "Orçamento em elaboração" },
  { value: "orcamento_enviado", label: "Orçamento enviado", client: "Orçamento disponível" },
  { value: "aguardando_aprovacao", label: "Aguardando aprovação", client: "Aguardando sua aprovação" },
  { value: "aprovado", label: "Aprovado", client: "Aprovado" },
  { value: "em_execucao", label: "Em execução", client: "Em execução" },
  { value: "concluido", label: "Concluído", client: "Concluído" },
  { value: "cancelado", label: "Cancelado", client: "Cancelado" },
] as const;

export type Status = (typeof STATUSES)[number]["value"];

export const STATUS_VALUES = STATUSES.map((s) => s.value) as Status[];

export const statusLabel = (s: string) => STATUSES.find((x) => x.value === s)?.label ?? s;
export const statusClientLabel = (s: string) => STATUSES.find((x) => x.value === s)?.client ?? s;

export const isStatus = (s: unknown): s is Status => typeof s === "string" && (STATUS_VALUES as string[]).includes(s);

/** Visual tone for chips; reading never depends on colour alone (the label is always printed). */
export function statusTone(s: string): "new" | "work" | "wait" | "done" | "off" {
  if (s === "nova") return "new";
  if (s === "aguardando_cliente" || s === "aguardando_aprovacao" || s === "orcamento_enviado") return "wait";
  if (s === "concluido" || s === "aprovado") return "done";
  if (s === "cancelado") return "off";
  return "work";
}

export const QUOTE_STATUSES = {
  rascunho: "Rascunho",
  enviado: "Enviado",
  aprovado: "Aprovado",
  recusado: "Recusado",
} as const;
export type QuoteStatus = keyof typeof QUOTE_STATUSES;
