"use client";

import { cn } from "@/lib/utils";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { UFS } from "@/lib/forms/engine";
import type { AnswerValue, AreaAnswer, Field } from "@/lib/forms/types";

type Props = {
  field: Field;
  value: AnswerValue | undefined;
  error?: string;
  onChange: (v: AnswerValue | undefined) => void;
};

const YESNO = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Não" },
  { value: "nao_sei", label: "Não sei" },
];

function Choice({
  name,
  type,
  checked,
  onChange,
  label,
  help,
  compact,
  invalid,
  describedBy,
}: {
  name: string;
  type: "radio" | "checkbox";
  checked: boolean;
  onChange: () => void;
  label: string;
  help?: string;
  compact?: boolean;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <label
      className={cn(
        "group relative flex cursor-pointer gap-3 rounded-md border bg-card transition-[border-color,background-color,box-shadow] duration-150",
        compact ? "min-h-12 items-center px-4 py-2.5" : "items-start p-4",
        checked ? "border-ink bg-[#fffdf9] shadow-[inset_0_0_0_1px_var(--ink)]" : "border-line hover:border-ink/40",
        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-stake/50",
      )}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center border-2 transition-colors",
          type === "radio" ? "rounded-full" : "rounded-[4px]",
          checked ? "border-ink bg-ink" : "border-ink/35 bg-card",
          compact && "mt-0",
        )}
      >
        {checked && (type === "radio" ? <span className="size-2 rounded-full bg-page" /> : (
          <svg viewBox="0 0 24 24" className="size-3.5 text-page" fill="none" stroke="currentColor" strokeWidth="3.5"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        ))}
      </span>
      <span className="min-w-0">
        <span className="block font-medium leading-snug">{label}</span>
        {help && <span className="mt-1 block text-sm leading-relaxed text-muted">{help}</span>}
      </span>
    </label>
  );
}

export function FieldInput({ field: f, value, error, onChange }: Props) {
  const id = `f-${f.id}`;
  const helpId = f.help || f.example ? `${id}-help` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [helpId, errId].filter(Boolean).join(" ") || undefined;
  const isGroup = f.type === "radio" || f.type === "checkboxes" || f.type === "yesno" || f.type === "area";

  const label = (
    <>
      {f.label}
      {!f.required && f.type !== "cpfcnpj" && !/opcional/i.test(f.label) && <span className="ml-1.5 text-sm font-normal text-muted">(opcional)</span>}
    </>
  );

  const help = (f.help || f.example) && (
    <p id={helpId} className="mt-1.5 text-sm leading-relaxed text-muted">
      {f.help}
      {f.example && <span className="block">Exemplo: {f.example}</span>}
    </p>
  );

  const err = error && (
    <p id={errId} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-danger" role="alert">
      <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" /></svg>
      {error}
    </p>
  );

  let control: React.ReactNode = null;
  const str = typeof value === "string" ? value : "";

  switch (f.type) {
    case "text":
    case "email":
    case "tel":
    case "date":
      control = (
        <Input
          id={id}
          type={f.type}
          value={str}
          autoComplete={f.autoComplete}
          maxLength={f.maxLength}
          inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
          spellCheck={f.type === "email" ? false : undefined}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={f.required || undefined}
          className="mt-2"
        />
      );
      break;
    case "cpfcnpj":
      control = (
        <Input
          id={id}
          value={str}
          inputMode="numeric"
          maxLength={18}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="measure mt-2"
        />
      );
      break;
    case "length":
      control = (
        <div className="relative mt-2 max-w-xs">
          <Input
            id={id}
            value={str}
            inputMode="decimal"
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className="measure pr-10"
          />
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted">m</span>
        </div>
      );
      break;
    case "textarea":
      control = (
        <Textarea
          id={id}
          value={str}
          maxLength={f.maxLength}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          aria-required={f.required || undefined}
          className="mt-2"
        />
      );
      break;
    case "select":
      control = (
        <Select id={id} value={str} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className="mt-2">
          <option value="">Escolha…</option>
          {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Select>
      );
      break;
    case "uf":
      control = (
        <Select id={id} value={str} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={describedBy} autoComplete="address-level1" className="mt-2 max-w-[12rem]">
          <option value="">UF</option>
          {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
        </Select>
      );
      break;
    case "radio":
      control = (
        <div className={cn("mt-3 grid gap-2", f.options.some((o) => o.help) ? "sm:grid-cols-2" : "sm:grid-cols-[repeat(auto-fill,minmax(11rem,1fr))]")}>
          {f.options.map((o) => (
            <Choice key={o.value} name={id} type="radio" checked={value === o.value} onChange={() => onChange(o.value)} label={o.label} help={o.help} compact={!o.help} invalid={!!error} describedBy={describedBy} />
          ))}
        </div>
      );
      break;
    case "checkboxes": {
      const arr = Array.isArray(value) ? value : [];
      control = (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {f.options.map((o) => (
            <Choice
              key={o.value}
              name={id}
              type="checkbox"
              checked={arr.includes(o.value)}
              onChange={() => onChange(arr.includes(o.value) ? arr.filter((x) => x !== o.value) : [...arr, o.value])}
              label={o.label}
              help={o.help}
              compact={!o.help}
              invalid={!!error}
              describedBy={describedBy}
            />
          ))}
        </div>
      );
      break;
    }
    case "yesno":
      control = (
        <div className="mt-3 flex flex-wrap gap-2">
          {YESNO.filter((o) => f.allowUnknown !== false || o.value !== "nao_sei").map((o) => (
            <div key={o.value} className="min-w-[7.5rem]">
              <Choice name={id} type="radio" checked={value === o.value} onChange={() => onChange(o.value)} label={o.label} compact invalid={!!error} describedBy={describedBy} />
            </div>
          ))}
        </div>
      );
      break;
    case "area": {
      const av = (value as AreaAnswer | undefined) ?? { value: "", unit: "m2" };
      const unknown = av.unit === "unknown";
      control = (
        <div className="mt-3 space-y-3">
          <div className={cn("flex max-w-md gap-2", unknown && "opacity-50")}>
            <Input
              id={id}
              value={unknown ? "" : av.value}
              disabled={unknown}
              inputMode="decimal"
              onChange={(e) => onChange({ value: e.target.value, unit: av.unit === "unknown" ? "m2" : av.unit })}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
              className="measure flex-1"
              aria-label="Valor da área"
            />
            <Select
              value={unknown ? "m2" : av.unit}
              disabled={unknown}
              onChange={(e) => onChange({ value: av.value, unit: e.target.value as AreaAnswer["unit"] })}
              className="w-40"
              aria-label="Unidade da área"
            >
              <option value="m2">m² (metros quadrados)</option>
              <option value="ha">ha (hectares)</option>
              <option value="km2">km² (quilômetros quadrados)</option>
            </Select>
          </div>
          <div className="max-w-xs">
            <Choice
              name={`${id}-unknown`}
              type="checkbox"
              checked={unknown}
              onChange={() => onChange(unknown ? { value: "", unit: "m2" } : { value: "", unit: "unknown" })}
              label="Não sei informar"
              compact
            />
          </div>
        </div>
      );
      break;
    }
  }

  if (isGroup) {
    return (
      <fieldset aria-describedby={describedBy} data-field={f.id}>
        <legend className="text-[0.95rem] font-semibold">{label}</legend>
        {help}
        {control}
        {err}
      </fieldset>
    );
  }
  return (
    <div data-field={f.id}>
      <Label htmlFor={id}>{label}</Label>
      {help}
      {control}
      {err}
    </div>
  );
}
