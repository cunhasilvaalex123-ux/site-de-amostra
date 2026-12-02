"use client";

import { useId, useState } from "react";
import { Input, Label, Select } from "@/components/ui/input";
import { convertLength, formatNumber, LENGTH_UNITS, parseDecimal, type LengthUnitKey } from "@/lib/units";

const Card = ({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) => (
  <section className="rounded-[4px] border border-line bg-card p-6 sm:p-8" aria-label={title}>
    <h2 className="text-xl font-semibold">{title}</h2>
    <div className="mt-5">{children}</div>
    {note && <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">{note}</p>}
  </section>
);

const Result = ({ label, value, unit }: { label: string; value: string; unit: string }) => (
  <div className="flex items-baseline justify-between gap-4 py-3">
    <dt className="text-muted">{label}</dt>
    <dd className="measure text-right text-xl">
      {value} <span className="text-base text-muted">{unit}</span>
    </dd>
  </div>
);

function useNumber(initial: string) {
  const [raw, setRaw] = useState(initial);
  const n = parseDecimal(raw);
  return { raw, setRaw, n, valid: Number.isFinite(n) && n >= 0 };
}

export function LengthConverter() {
  const id = useId();
  const v = useNumber("150");
  const [unit, setUnit] = useState<LengthUnitKey>("m");
  const keys = Object.keys(LENGTH_UNITS) as LengthUnitKey[];
  return (
    <Card title="Conversor de medidas lineares">
      <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
        <div>
          <Label htmlFor={`${id}-v`}>Medida</Label>
          <Input id={`${id}-v`} inputMode="decimal" value={v.raw} onChange={(e) => v.setRaw(e.target.value)} className="measure mt-2" aria-invalid={!v.valid ? true : undefined} />
        </div>
        <div>
          <Label htmlFor={`${id}-u`}>Unidade</Label>
          <Select id={`${id}-u`} value={unit} onChange={(e) => setUnit(e.target.value as LengthUnitKey)} className="mt-2">
            {keys.map((k) => <option key={k} value={k}>{LENGTH_UNITS[k].name}</option>)}
          </Select>
        </div>
      </div>
      <dl className="mt-5 divide-y divide-line border-y border-line" aria-live="polite">
        {keys.filter((k) => k !== unit).map((k) => (
          <Result key={k} label={LENGTH_UNITS[k].name} value={v.valid ? formatNumber(convertLength(v.n, unit, k)) : "—"} unit={LENGTH_UNITS[k].label} />
        ))}
      </dl>
    </Card>
  );
}

export function RectangleArea() {
  const id = useId();
  const c = useNumber("12");
  const l = useNumber("30");
  const area = c.valid && l.valid ? c.n * l.n : NaN;
  return (
    <Card
      title="Área de um terreno retangular"
      note="Estimativa geométrica a partir das medidas informadas, considerando um retângulo perfeito. Não substitui um levantamento topográfico: terrenos reais raramente têm ângulos retos e lados exatos."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-c`}>Comprimento (m)</Label>
          <Input id={`${id}-c`} inputMode="decimal" value={c.raw} onChange={(e) => c.setRaw(e.target.value)} className="measure mt-2" />
        </div>
        <div>
          <Label htmlFor={`${id}-l`}>Largura (m)</Label>
          <Input id={`${id}-l`} inputMode="decimal" value={l.raw} onChange={(e) => l.setRaw(e.target.value)} className="measure mt-2" />
        </div>
      </div>
      <dl className="mt-5 divide-y divide-line border-y border-line" aria-live="polite">
        <Result label="Área" value={Number.isFinite(area) ? formatNumber(area, 2) : "—"} unit="m²" />
        <Result label="Em hectares" value={Number.isFinite(area) ? formatNumber(area / 10_000) : "—"} unit="ha" />
        <Result label="Perímetro" value={Number.isFinite(area) ? formatNumber(2 * (c.n + l.n), 2) : "—"} unit="m" />
      </dl>
    </Card>
  );
}

/**
 * Preliminary volume: area × average thickness. Deliberately simple and labelled as an order of magnitude.
 * Real cut-and-fill needs a surveyed terrain model, the project surface and a proper method.
 */
export function VolumeEstimate() {
  const id = useId();
  const a = useNumber("500");
  const e = useNumber("0,3");
  const vol = a.valid && e.valid ? a.n * e.n : NaN;
  return (
    <Card
      title="Estimativa preliminar de volume"
      note="Ordem de grandeza: área multiplicada por uma espessura média que você estima. Não é cálculo de terraplenagem. Corte e aterro de verdade dependem do levantamento do terreno, do projeto e de método técnico adequado."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-a`}>Área (m²)</Label>
          <Input id={`${id}-a`} inputMode="decimal" value={a.raw} onChange={(ev) => a.setRaw(ev.target.value)} className="measure mt-2" />
        </div>
        <div>
          <Label htmlFor={`${id}-e`}>Espessura média (m)</Label>
          <Input id={`${id}-e`} inputMode="decimal" value={e.raw} onChange={(ev) => e.setRaw(ev.target.value)} className="measure mt-2" />
        </div>
      </div>
      <dl className="mt-5 divide-y divide-line border-y border-line" aria-live="polite">
        <Result label="Volume aproximado" value={Number.isFinite(vol) ? formatNumber(vol, 1) : "—"} unit="m³" />
      </dl>
    </Card>
  );
}
