import { company, hasWhatsApp } from '../config/company'
import { isVisible, type Answers, type Field, type Group, type ServiceDef, type Step } from '../content/services/types'

/* ---------- Area ---------- */
export type AreaUnit = 'ha' | 'm2' | 'km2' | 'desconhecida'
export const AREA_UNITS: { value: AreaUnit; label: string; short: string }[] = [
  { value: 'ha', label: 'Hectares', short: 'ha' },
  { value: 'm2', label: 'Metros quadrados', short: 'm²' },
  { value: 'km2', label: 'Quilômetros quadrados', short: 'km²' },
  { value: 'desconhecida', label: 'Não sei a área exata', short: '' },
]
export const AREA_RANGES = [
  { value: 'ate-1000', label: 'Até 1.000 m²', m2: [0, 1000] },
  { value: '1000-1ha', label: '1.000 m² a 1 ha', m2: [1000, 10000] },
  { value: '1-10ha', label: '1 a 10 ha', m2: [10000, 100000] },
  { value: '10-100ha', label: '10 a 100 ha', m2: [100000, 1000000] },
  { value: '100ha+', label: 'Mais de 100 ha', m2: [1000000, 10000000] },
  { value: 'sem-ideia', label: 'Não faço ideia', m2: null },
] as const

const toM2: Record<Exclude<AreaUnit, 'desconhecida'>, number> = { m2: 1, ha: 10_000, km2: 1_000_000 }
const nf = (n: number, d = 2) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })

export const parseNum = (v: unknown) => {
  if (typeof v !== 'string' || !v.trim()) return NaN
  return Number(v.replace(/\./g, '').replace(',', '.'))
}

/** Area in m² (or a representative value for a range), or null if unknown. */
export function areaM2(a: Answers, id = 'area'): number | null {
  const unit = a[`${id}_unit`] as AreaUnit | undefined
  if (!unit) return null
  if (unit === 'desconhecida') {
    const r = AREA_RANGES.find((x) => x.value === a[`${id}_range`])
    return r?.m2 ? Math.sqrt(Math.max(r.m2[0], 1) * r.m2[1]) : null
  }
  const n = parseNum(a[id])
  return Number.isFinite(n) && n > 0 ? n * toM2[unit] : null
}

export function describeArea(a: Answers, id = 'area'): string {
  const unit = a[`${id}_unit`] as AreaUnit | undefined
  if (!unit) return ''
  if (unit === 'desconhecida') {
    const r = AREA_RANGES.find((x) => x.value === a[`${id}_range`])
    return r ? `Aproximada: ${r.label.toLowerCase()} (valor exato desconhecido)` : 'Área desconhecida'
  }
  const n = parseNum(a[id])
  if (!Number.isFinite(n) || n <= 0) return ''
  const m2 = n * toM2[unit]
  const main = `${nf(n, 4)} ${AREA_UNITS.find((u) => u.value === unit)!.short}`
  const conv = [unit !== 'm2' && `${nf(m2, 0)} m²`, unit !== 'ha' && `${nf(m2 / 10_000, 4)} ha`].filter(Boolean).join(' · ')
  return conv ? `${main} (${conv})` : main
}

/* ---------- Validation ---------- */
export function fieldError(f: Field, a: Answers): string | null {
  if (!isVisible(f, a) || f.kind === 'notice') return null
  const v = a[f.id]
  const empty = v === undefined || v === '' || (Array.isArray(v) && v.length === 0)
  if (f.kind === 'area') {
    const unit = a[`${f.id}_unit`]
    if (!unit) return f.required ? 'Escolha a unidade ou "Não sei a área exata".' : null
    if (unit === 'desconhecida') return f.required && !a[`${f.id}_range`] ? 'Escolha uma faixa aproximada.' : null
    const n = parseNum(v)
    if (empty) return f.required ? 'Informe a área.' : null
    return Number.isFinite(n) && n > 0 ? null : 'Use apenas números (ex.: 12,5).'
  }
  if (empty) return f.required ? (f.kind === 'multi' ? 'Selecione ao menos uma opção.' : 'Campo obrigatório.') : null
  if (f.kind === 'number') {
    const n = parseNum(v)
    if (!Number.isFinite(n)) return 'Use apenas números.'
    if (f.min !== undefined && n < f.min) return `Mínimo: ${f.min}.`
    if (f.max !== undefined && n > f.max) return `Máximo: ${f.max}.`
  }
  if (f.kind === 'text' && f.pattern && typeof v === 'string' && !f.pattern.test(v.trim())) return f.patternMsg ?? 'Formato inválido.'
  if (f.kind === 'date' && typeof v === 'string') {
    const d = new Date(`${v}T12:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (Number.isNaN(d.getTime()) || d < today) return 'Escolha uma data futura.'
  }
  return null
}

export function stepErrors(step: Step, a: Answers) {
  const out: Record<string, string> = {}
  for (const f of step.fields) {
    const e = fieldError(f, a)
    if (e) out[f.id] = e
  }
  return out
}

/* ---------- Summary ---------- */
export function formatValue(f: Field, a: Answers): string {
  const v = a[f.id]
  switch (f.kind) {
    case 'area':
      return describeArea(a, f.id)
    case 'single':
    case 'select':
      return f.options.find((o) => o.value === v)?.label ?? ''
    case 'multi':
      return Array.isArray(v) ? v.map((x) => f.options.find((o) => o.value === x)?.label ?? x).join(', ') : ''
    case 'number':
      return typeof v === 'string' && v ? `${v}${f.suffix ? ` ${f.suffix}` : ''}` : ''
    case 'date':
      return typeof v === 'string' && v ? new Date(`${v}T12:00:00`).toLocaleDateString('pt-BR') : ''
    case 'notice':
      return ''
    default:
      return typeof v === 'string' ? v.trim() : ''
  }
}

export interface SummaryRow {
  stepId: string
  stepIndex: number
  stepTitle: string
  group: Group
  label: string
  value: string
}

export function buildSummary(svc: ServiceDef, a: Answers): SummaryRow[] {
  const rows: SummaryRow[] = []
  svc.steps.forEach((st, i) =>
    st.fields.forEach((f) => {
      if (f.kind === 'notice' || !isVisible(f, a)) return
      const value = formatValue(f, a)
      if (value) rows.push({ stepId: st.id, stepIndex: i, stepTitle: st.title, group: f.group, label: f.label.replace(/\s*\(opcional\)\s*/i, '').replace(/\?$/, ''), value })
    }),
  )
  return rows
}

/* ---------- WhatsApp ---------- */
const GROUP_TITLES: [Group, string][] = [
  ['location', 'LOCALIZAÇÃO'],
  ['area', 'ÁREA DO PROJETO'],
  ['characteristics', 'CARACTERÍSTICAS'],
  ['services', 'SERVIÇOS SOLICITADOS'],
  ['documents', 'DOCUMENTAÇÃO DISPONÍVEL'],
  ['conditions', 'CONDIÇÕES E PRAZO'],
  ['details', 'DETALHES DO PROJETO'],
  ['notes', 'INFORMAÇÕES ADICIONAIS'],
]

export function buildMessage(svc: ServiceDef, a: Answers): string {
  const rows = buildSummary(svc, a)
  const get = (id: string) => (typeof a[id] === 'string' ? (a[id] as string).trim() : '')
  const out: string[] = ['*NOVA SOLICITAÇÃO DE ORÇAMENTO*', '', `*SERVIÇO:* ${svc.name}`, `*CLIENTE:* ${get('nome')}`, `*TELEFONE:* ${get('telefone')}`]
  if (get('email')) out.push(`*E-MAIL:* ${get('email')}`)
  const pref = rows.find((r) => r.group === 'contact' && r.label.startsWith('Como prefere'))
  if (pref) out.push(`*CONTATO PREFERIDO:* ${pref.value}`)
  for (const [g, title] of GROUP_TITLES) {
    const rs = rows.filter((r) => r.group === g)
    if (!rs.length) continue
    out.push('', `*${title}*`)
    rs.forEach((r) => out.push(`• ${r.label}: ${r.value}`))
  }
  out.push('', '_Enviado pelo configurador de projetos do site. Sem valores — orçamento a ser elaborado pela equipe técnica._')
  return out.join('\n')
}

export function whatsappUrl(message: string): string | null {
  if (!hasWhatsApp()) return null
  // wa.me resolves to the app on Android/iOS and to WhatsApp Web / Desktop on computers.
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`
}
