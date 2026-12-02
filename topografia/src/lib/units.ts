/**
 * Unit conversions. Areas and lengths are different quantities and are never mixed:
 * area units convert through m², lengths through metres.
 *   1 ha  = 10 000 m²
 *   1 km² = 1 000 000 m² = 100 ha
 */

export const AREA_UNITS = {
  m2: { label: "m²", name: "metros quadrados", toM2: 1 },
  ha: { label: "ha", name: "hectares", toM2: 10_000 },
  km2: { label: "km²", name: "quilômetros quadrados", toM2: 1_000_000 },
} as const;
export type AreaUnitKey = keyof typeof AREA_UNITS;

export const LENGTH_UNITS = {
  mm: { label: "mm", name: "milímetros", toM: 0.001 },
  cm: { label: "cm", name: "centímetros", toM: 0.01 },
  m: { label: "m", name: "metros", toM: 1 },
  km: { label: "km", name: "quilômetros", toM: 1000 },
} as const;
export type LengthUnitKey = keyof typeof LENGTH_UNITS;

/** Parses "1.234,56", "1234,56" or "1234.56" into a number. Returns NaN when not a number. */
export function parseDecimal(input: string | number | undefined | null): number {
  if (input === undefined || input === null) return NaN;
  if (typeof input === "number") return input;
  let s = input.trim().replace(/\s/g, "");
  if (!s) return NaN;
  const hasComma = s.includes(",");
  const hasDot = s.includes(".");
  if (hasComma && hasDot) {
    // the last separator is the decimal one
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(/,/g, "");
  } else if (hasComma) {
    s = s.replace(",", ".");
  } else if (hasDot && /^\d{1,3}(\.\d{3})+$/.test(s)) {
    // "10.000" written the Brazilian way
    s = s.replace(/\./g, "");
  }
  if (!/^-?\d*(\.\d+)?$/.test(s)) return NaN;
  return Number(s);
}

export function convertArea(value: number, from: AreaUnitKey, to: AreaUnitKey): number {
  return (value * AREA_UNITS[from].toM2) / AREA_UNITS[to].toM2;
}

export function convertLength(value: number, from: LengthUnitKey, to: LengthUnitKey): number {
  return (value * LENGTH_UNITS[from].toM) / LENGTH_UNITS[to].toM;
}

/** Formats with pt-BR separators and only the precision that is meaningful. */
export function formatNumber(n: number, maxFractionDigits = 4): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  const digits = abs !== 0 && abs < 0.01 ? Math.min(8, maxFractionDigits + 4) : maxFractionDigits;
  return n.toLocaleString("pt-BR", { maximumFractionDigits: digits });
}

export function formatArea(value: number, unit: AreaUnitKey): string {
  return `${formatNumber(value)} ${AREA_UNITS[unit].label}`;
}
