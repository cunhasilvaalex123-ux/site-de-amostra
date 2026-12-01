import type { Clip, Still } from '../media'

export type Value = string | string[] | undefined
export type Answers = Record<string, Value>

export interface Option {
  value: string
  label: string
  hint?: string
}

/** Where a field lands in the structured WhatsApp message / summary. */
export type Group = 'location' | 'area' | 'characteristics' | 'services' | 'documents' | 'conditions' | 'details' | 'notes' | 'contact'

interface Base {
  id: string
  label: string
  help?: string
  required?: boolean
  group: Group
  /** Conditional display — hidden fields are excluded from validation, summary and message. */
  showIf?: (a: Answers) => boolean
  half?: boolean
}

export type Field =
  | (Base & { kind: 'text'; placeholder?: string; inputMode?: 'text' | 'tel' | 'email' | 'numeric'; autoComplete?: string; pattern?: RegExp; patternMsg?: string })
  | (Base & { kind: 'textarea'; placeholder?: string })
  | (Base & { kind: 'select'; options: Option[] })
  | (Base & { kind: 'single'; options: Option[]; tiles?: boolean })
  | (Base & { kind: 'multi'; options: Option[]; exclusive?: string[] })
  | (Base & { kind: 'number'; min?: number; max?: number; suffix?: string; placeholder?: string })
  | (Base & { kind: 'date' })
  | (Base & { kind: 'area' })
  | (Base & { kind: 'notice'; tone?: 'info' | 'warn'; link?: { to: string; label: string } })

export interface Step {
  id: string
  title: string
  lede?: string
  fields: Field[]
}

export type PreviewKind = 'terrain' | 'boundary' | 'architecture' | 'geo' | 'brief'

export interface ServiceDef {
  id: string
  slug: string
  index: string
  name: string
  short: string
  kicker: string
  headline: string[]
  emphasis?: number
  intro: string
  facts: { label: string; text: string }[]
  media: Still
  /** Optional looping clip shown over the still. */
  clip?: Clip
  preview: PreviewKind
  steps: Step[]
  /** Disclaimer shown on the service page. */
  scopeNote?: string
}

export const isVisible = (f: Field, a: Answers) => !f.showIf || f.showIf(a)
export const has = (a: Answers, id: string, v: string) => {
  const x = a[id]
  return Array.isArray(x) ? x.includes(v) : x === v
}
