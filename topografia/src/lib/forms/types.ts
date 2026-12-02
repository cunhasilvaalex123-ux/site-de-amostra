/**
 * Declarative form engine shared by the browser (rendering, progressive questions, draft)
 * and the server (validation of what actually arrives). Every service category is a config
 * object; nothing about a category is hard-coded in components or route handlers.
 */

export type Option = { value: string; label: string; help?: string };

export type Condition =
  | { field: string; equals: string }
  | { field: string; in: string[] }
  | { field: string; notIn: string[] }
  | { field: string; includes: string }
  | { all: Condition[] }
  | { any: Condition[] };

type Base = {
  id: string;
  label: string;
  /** One short line in plain language, shown under the label */
  help?: string;
  /** Example of how to fill it in */
  example?: string;
  required?: boolean;
  showIf?: Condition;
  /** Marks information that matters for the technical analysis (appears as pending in the checklist) */
  important?: boolean;
};

export type TextField = Base & {
  type: "text" | "email" | "tel" | "textarea" | "date";
  maxLength?: number;
  autoComplete?: string;
};
export type ChoiceField = Base & { type: "radio" | "select"; options: Option[] };
export type MultiField = Base & { type: "checkboxes"; options: Option[] };
/** Answers: "sim" | "nao" | "nao_sei" */
export type YesNoField = Base & { type: "yesno"; allowUnknown?: boolean };
/** Answer: { value: string; unit: AreaUnit } — unit "unknown" means "Não sei informar" */
export type AreaField = Base & { type: "area" };
/** Linear measure in metres; answer is a decimal string */
export type LengthField = Base & { type: "length" };
/** CPF or CNPJ, validated by check digits when present */
export type DocumentIdField = Base & { type: "cpfcnpj" };
export type UfField = Base & { type: "uf" };

export type Field =
  | TextField
  | ChoiceField
  | MultiField
  | YesNoField
  | AreaField
  | LengthField
  | DocumentIdField
  | UfField;

export type Step = {
  id: string;
  title: string;
  description?: string;
  fields: Field[];
};

export type AreaUnit = "m2" | "ha" | "km2" | "unknown";
export type AreaAnswer = { value: string; unit: AreaUnit };
export type AnswerValue = string | string[] | AreaAnswer;
export type Answers = Record<string, AnswerValue | undefined>;

export type ServiceGroup = "topografia" | "agrimensura" | "aereo" | "engenharia" | "orientacao";

export type ServiceDef = {
  slug: string;
  name: string;
  /** One line for lists */
  short: string;
  /** Plain-language explanation for someone who is not a surveyor */
  description: string;
  group: ServiceGroup;
  /** Category-specific steps, inserted between the shared location step and the documents step */
  steps: Step[];
  /** Document kinds the client may attach for this category */
  documents: Option[];
  /** Shown above the upload area */
  documentsNote?: string;
  /** Points the team should look at; never a verdict */
  attention: (a: Answers) => string[];
  /** A one-line, non-sensitive summary of the need (used in WhatsApp and lists) */
  summary: (a: Answers) => string;
};
