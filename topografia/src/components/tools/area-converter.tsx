"use client";

import { useId, useState } from "react";
import { Input, Label, Select } from "@/components/ui/input";
import { AREA_UNITS, convertArea, formatNumber, parseDecimal, type AreaUnitKey } from "@/lib/units";

const KEYS = Object.keys(AREA_UNITS) as AreaUnitKey[];

export function AreaConverter() {
  const id = useId();
  const [value, setValue] = useState("1");
  const [unit, setUnit] = useState<AreaUnitKey>("ha");
  const n = parseDecimal(value);
  const valid = Number.isFinite(n) && n >= 0;

  return (
    <div className="rounded-[4px] border border-line bg-card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-[1fr_11rem]">
        <div>
          <Label htmlFor={`${id}-v`}>Área</Label>
          <Input
            id={`${id}-v`}
            inputMode="decimal"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="measure mt-2 text-lg"
            aria-invalid={!valid && value !== "" ? true : undefined}
            aria-describedby={`${id}-hint`}
          />
        </div>
        <div>
          <Label htmlFor={`${id}-u`}>Unidade</Label>
          <Select id={`${id}-u`} value={unit} onChange={(e) => setUnit(e.target.value as AreaUnitKey)} className="mt-2">
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {AREA_UNITS[k].name} ({AREA_UNITS[k].label})
              </option>
            ))}
          </Select>
        </div>
      </div>
      <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
        {!valid && value !== "" ? "Digite um número, como 2,5 ou 10.000." : "Aceita vírgula ou ponto como separador decimal."}
      </p>
      <dl className="mt-6 divide-y divide-line border-y border-line" aria-live="polite">
        {KEYS.filter((k) => k !== unit).map((k) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-muted">{AREA_UNITS[k].name}</dt>
            <dd className="measure text-right text-xl text-ink">
              {valid ? formatNumber(convertArea(n, unit, k)) : "—"} <span className="text-base text-muted">{AREA_UNITS[k].label}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-muted">1 ha = 10.000 m² · 1 km² = 100 ha</p>
    </div>
  );
}
