import type { Answers, AreaAnswer, Condition, Field, ServiceDef, Step } from "./types";
import { AREA_UNITS, parseDecimal, type AreaUnitKey } from "../units";

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

/* ------------------------------------------------------------------ */
/* Shared steps: every category starts with contact + location and     */
/* ends with documents + deadline/consent.                              */
/* ------------------------------------------------------------------ */

export const CONTACT_STEP: Step = {
  id: "contato",
  title: "Seus dados de contato",
  description: "Usamos estes dados apenas para responder esta solicitação.",
  fields: [
    { id: "nome", type: "text", label: "Nome completo", required: true, autoComplete: "name", maxLength: 120 },
    { id: "telefone", type: "tel", label: "Telefone / WhatsApp", required: true, autoComplete: "tel", example: "(33) 99999-0000", maxLength: 20 },
    { id: "email", type: "email", label: "E-mail", required: true, autoComplete: "email", maxLength: 160 },
    {
      id: "documento",
      type: "cpfcnpj",
      label: "CPF ou CNPJ (opcional)",
      help: "Só é necessário quando a proposta for emitida em seu nome. Pode deixar em branco agora.",
    },
    { id: "empreendimento", type: "text", label: "Nome do empreendimento, se houver", maxLength: 120, example: "Loteamento Vale Verde" },
  ],
};

export const LOCATION_STEP: Step = {
  id: "local",
  title: "Onde fica a área",
  description: "Uma referência aproximada já ajuda a equipe a planejar a visita.",
  fields: [
    { id: "municipio", type: "text", label: "Município", required: true, maxLength: 80, autoComplete: "address-level2" },
    { id: "uf", type: "uf", label: "Estado", required: true },
    {
      id: "endereco",
      type: "textarea",
      label: "Endereço ou referência de localização",
      help: "Rua, estrada, comunidade, ponto de referência ou um link de localização.",
      example: "Estrada da Serra, km 4, depois da ponte, porteira azul",
      maxLength: 500,
      important: true,
    },
    {
      id: "zona",
      type: "radio",
      label: "O imóvel fica em área urbana ou rural?",
      required: true,
      options: [
        { value: "urbana", label: "Urbana", help: "Dentro da cidade, em bairro ou loteamento." },
        { value: "rural", label: "Rural", help: "Sítio, fazenda, chácara ou gleba fora do perímetro urbano." },
        { value: "nao_sei", label: "Não sei" },
      ],
    },
    {
      id: "area",
      type: "area",
      label: "Área aproximada",
      help: "Informe a unidade que você conhece. Se não souber, marque “Não sei informar”.",
      required: true,
      important: true,
    },
  ],
};

export function documentsStep(def: ServiceDef): Step {
  return {
    id: "documentos",
    title: "Documentos e arquivos",
    description:
      def.documentsNote ??
      "Anexe o que você já tiver. Nenhum documento é obrigatório para enviar a solicitação.",
    fields: [],
  };
}

export const CLOSING_STEP: Step = {
  id: "prazo",
  title: "Prazo e forma de contato",
  fields: [
    {
      id: "prazo_desejado",
      type: "radio",
      label: "Quando você precisa do serviço?",
      required: true,
      options: [
        { value: "urgente", label: "O quanto antes" },
        { value: "30_dias", label: "Nos próximos 30 dias" },
        { value: "90_dias", label: "Nos próximos 3 meses" },
        { value: "sem_prazo", label: "Ainda estou planejando" },
      ],
    },
    {
      id: "contato_preferido",
      type: "radio",
      label: "Como prefere ser contatado?",
      required: true,
      options: [
        { value: "whatsapp", label: "WhatsApp" },
        { value: "telefone", label: "Telefone" },
        { value: "email", label: "E-mail" },
      ],
    },
    {
      id: "observacoes",
      type: "textarea",
      label: "Observações",
      help: "Qualquer detalhe que ajude a entender sua necessidade.",
      maxLength: 2000,
    },
  ],
};

export const REVIEW_STEP: Step = { id: "revisao", title: "Revisão", fields: [] };

export function allSteps(def: ServiceDef): Step[] {
  return [CONTACT_STEP, LOCATION_STEP, ...def.steps, documentsStep(def), CLOSING_STEP, REVIEW_STEP];
}

export function allFields(def: ServiceDef): Field[] {
  return allSteps(def).flatMap((s) => s.fields);
}

/* ------------------------------ Logic ------------------------------ */

export function matches(cond: Condition | undefined, a: Answers): boolean {
  if (!cond) return true;
  if ("all" in cond) return cond.all.every((c) => matches(c, a));
  if ("any" in cond) return cond.any.some((c) => matches(c, a));
  const v = a[cond.field];
  if ("equals" in cond) return v === cond.equals;
  if ("in" in cond) return typeof v === "string" && cond.in.includes(v);
  if ("notIn" in cond) return typeof v === "string" && v !== "" && !cond.notIn.includes(v);
  if ("includes" in cond) return Array.isArray(v) && v.includes(cond.includes);
  return true;
}

export const isVisible = (f: Field, a: Answers) => matches(f.showIf, a);

export function isFilled(f: Field, v: Answers[string]): boolean {
  if (v === undefined || v === null) return false;
  if (f.type === "area") {
    const av = v as AreaAnswer;
    return av.unit === "unknown" || (Number.isFinite(parseDecimal(av.value)) && parseDecimal(av.value) > 0);
  }
  if (Array.isArray(v)) return v.length > 0;
  return typeof v === "string" && v.trim() !== "";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validCpf(d: string): boolean {
  if (!/^\d{11}$/.test(d) || /^(\d)\1+$/.test(d)) return false;
  const calc = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

export function validCnpj(d: string): boolean {
  if (!/^\d{14}$/.test(d) || /^(\d)\1+$/.test(d)) return false;
  const calc = (len: number) => {
    const w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = w.reduce((acc, wi, i) => acc + Number(d[i]) * wi, 0);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === Number(d[12]) && calc(13) === Number(d[13]);
}

/** Validates one field; returns an error message in plain Portuguese, or null. */
export function validateField(f: Field, v: Answers[string]): string | null {
  const filled = isFilled(f, v);
  if (!filled) {
    if (!f.required) return null;
    if (f.type === "area") return "Informe a área ou marque “Não sei informar”.";
    if (f.type === "radio" || f.type === "select" || f.type === "yesno" || f.type === "uf") return "Escolha uma opção.";
    return "Preencha este campo.";
  }
  switch (f.type) {
    case "email":
      return typeof v === "string" && EMAIL.test(v.trim()) ? null : "Digite um e-mail válido, como nome@provedor.com.";
    case "tel": {
      const digits = String(v).replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 13 ? null : "Digite o telefone com DDD, como (33) 99999-0000.";
    }
    case "cpfcnpj": {
      const digits = String(v).replace(/\D/g, "");
      if (digits.length === 11) return validCpf(digits) ? null : "Este CPF não é válido. Confira os números.";
      if (digits.length === 14) return validCnpj(digits) ? null : "Este CNPJ não é válido. Confira os números.";
      return "Digite um CPF (11 dígitos) ou CNPJ (14 dígitos), ou deixe em branco.";
    }
    case "area": {
      const av = v as AreaAnswer;
      if (av.unit === "unknown") return null;
      if (!(av.unit in AREA_UNITS)) return "Escolha a unidade da área.";
      const n = parseDecimal(av.value);
      if (!Number.isFinite(n) || n <= 0) return "Digite um número maior que zero.";
      if (n * AREA_UNITS[av.unit as AreaUnitKey].toM2 > 1e11) return "Esse valor parece grande demais. Confira a unidade.";
      return null;
    }
    case "length": {
      const n = parseDecimal(String(v));
      return Number.isFinite(n) && n > 0 && n < 1e7 ? null : "Digite a medida em metros, como 120 ou 35,5.";
    }
    case "radio":
    case "select":
      return f.options.some((o) => o.value === v) ? null : "Escolha uma das opções.";
    case "checkboxes":
      return Array.isArray(v) && v.every((x) => f.options.some((o) => o.value === x)) ? null : "Escolha opções da lista.";
    case "yesno": {
      const allowed = f.allowUnknown === false ? ["sim", "nao"] : ["sim", "nao", "nao_sei"];
      return allowed.includes(String(v)) ? null : "Escolha uma opção.";
    }
    case "uf":
      return (UFS as readonly string[]).includes(String(v)) ? null : "Escolha o estado.";
    case "date":
      return /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? null : "Use uma data válida.";
    case "text":
    case "textarea":
      if (f.maxLength && String(v).length > f.maxLength) return `Use no máximo ${f.maxLength} caracteres.`;
      return null;
  }
  return null;
}

export function validateStep(step: Step, a: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of step.fields) {
    if (!isVisible(f, a)) continue;
    const e = validateField(f, a[f.id]);
    if (e) errors[f.id] = e;
  }
  return errors;
}

/**
 * Server-side: keeps only known, visible fields with values of the expected shape,
 * so hidden branches and injected keys never reach the database.
 */
export function sanitizeAnswers(def: ServiceDef, raw: unknown): { clean: Answers; errors: Record<string, string> } {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const typed: Answers = {};
  for (const f of allFields(def)) {
    const v = input[f.id];
    if (v === undefined || v === null || v === "") continue;
    if (f.type === "area") {
      if (typeof v === "object" && v && "unit" in v) {
        const o = v as Record<string, unknown>;
        typed[f.id] = { value: String(o.value ?? "").slice(0, 32), unit: String(o.unit) as AreaAnswer["unit"] };
      }
    } else if (f.type === "checkboxes") {
      if (Array.isArray(v)) typed[f.id] = v.map(String).slice(0, 30);
    } else if (typeof v === "string" || typeof v === "number") {
      typed[f.id] = String(v).slice(0, (f as { maxLength?: number }).maxLength ?? 2000);
    }
  }
  const clean: Answers = {};
  const errors: Record<string, string> = {};
  for (const f of allFields(def)) {
    if (!isVisible(f, typed)) continue;
    const e = validateField(f, typed[f.id]);
    if (e) errors[f.id] = e;
    else if (typed[f.id] !== undefined) clean[f.id] = typed[f.id];
  }
  return { clean, errors };
}

/* ---------------------------- Presentation ---------------------------- */

export function displayValue(f: Field, v: Answers[string]): string {
  if (!isFilled(f, v)) return "";
  switch (f.type) {
    case "radio":
    case "select":
      return f.options.find((o) => o.value === v)?.label ?? String(v);
    case "checkboxes":
      return (v as string[]).map((x) => f.options.find((o) => o.value === x)?.label ?? x).join(", ");
    case "yesno":
      return v === "sim" ? "Sim" : v === "nao" ? "Não" : "Não sei";
    case "area": {
      const av = v as AreaAnswer;
      if (av.unit === "unknown") return "Não sei informar";
      return `${parseDecimal(av.value).toLocaleString("pt-BR", { maximumFractionDigits: 4 })} ${AREA_UNITS[av.unit as AreaUnitKey].label}`;
    }
    case "length":
      return `${parseDecimal(String(v)).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} m`;
    default:
      return String(v);
  }
}

/** Area normalised to m² for sorting and dashboards; null when unknown. */
export function areaInM2(a: Answers): number | null {
  const av = a.area as AreaAnswer | undefined;
  if (!av || av.unit === "unknown") return null;
  const n = parseDecimal(av.value);
  if (!Number.isFinite(n)) return null;
  return n * AREA_UNITS[av.unit as AreaUnitKey].toM2;
}

export type ChecklistItem = { label: string; value: string; status: "ok" | "pending" | "optional" };

/** Dynamic checklist: what was given, what is still missing and matters for the analysis. */
export function buildChecklist(def: ServiceDef, a: Answers, attachedKinds: string[]) {
  const answered: ChecklistItem[] = [];
  const pending: ChecklistItem[] = [];
  for (const s of allSteps(def)) {
    for (const f of s.fields) {
      if (!isVisible(f, a)) continue;
      const v = a[f.id];
      const filled = isFilled(f, v);
      const unknownArea = f.type === "area" && (v as AreaAnswer | undefined)?.unit === "unknown";
      if (filled && !unknownArea && v !== "nao_sei") {
        answered.push({ label: f.label, value: displayValue(f, v), status: "ok" });
      } else if (f.important || unknownArea || v === "nao_sei") {
        pending.push({ label: f.label, value: filled ? displayValue(f, v) : "Não informado", status: "pending" });
      }
    }
  }
  const documents = def.documents.map((d) => ({
    label: d.label,
    value: attachedKinds.includes(d.value) ? "Anexado" : "Não anexado",
    status: attachedKinds.includes(d.value) ? ("ok" as const) : ("optional" as const),
  }));
  return { answered, pending, documents, attention: def.attention(a) };
}
