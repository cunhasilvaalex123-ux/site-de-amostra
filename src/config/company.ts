/**
 * SINGLE SOURCE OF TRUTH for company/contact data.
 *
 * ⚠ No real company data was supplied for this project. Every value marked
 * `PENDING` must be filled in by the company before publication. The UI
 * reads ONLY from here — never hardcode names/phones in components.
 */
export interface CompanyConfig {
  /** Brand / trading name shown in the wordmark. */
  name: string
  /** Short descriptor shown under the wordmark. */
  descriptor: string
  /** WhatsApp number in international format, digits only (e.g. 5511999999999). Empty = not configured. */
  whatsapp: string
  /** Public e-mail. Empty = not configured. */
  email: string
  /** City / region of operation. Empty = not configured. */
  region: string
  /** True while the values above are placeholders. Shows a discreet notice in the footer. */
  isPlaceholder: boolean
  /** Demonstration site: shows a discreet notice in the footer. */
  isDemo: boolean
}

export const company: CompanyConfig = {
  name: 'VORTEX ESPERIMENT',
  descriptor: 'Topografia · Agrimensura · Arquitetura',
  whatsapp: '5533998433621', // +55 33 99843-3621
  email: '', // PENDING
  region: '', // PENDING
  isPlaceholder: false,
  isDemo: true,
}

export const hasWhatsApp = () => /^\d{10,15}$/.test(company.whatsapp)
export const hasEmail = () => /.+@.+\..+/.test(company.email)
