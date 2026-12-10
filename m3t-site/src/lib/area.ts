/** Tipos e formato de área do mapa do orçamento (fora do MapaArea para o Leaflet só carregar quando o mapa for aberto). */
export type ResultadoMapa = { ponto?: [number, number]; areaM2?: number; vertices?: number }

export const fmtArea = (m2: number) => {
  const ha = m2 / 10000
  const alq = m2 / 48400
  const n = (v: number, d: number) => v.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d })
  return m2 < 10000 ? `${n(m2, 0)} m²` : `${n(ha, 2)} ha (≈ ${n(alq, 2)} alqueires mineiros)`
}
