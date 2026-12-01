import type { Field, Option, Step } from './types'

export const UF: Option[] = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'].map((v) => ({ value: v, label: v }))

export const yesNoUnknown: Option[] = [
  { value: 'sim', label: 'Sim' },
  { value: 'nao', label: 'Não' },
  { value: 'nao-sei', label: 'Não sei' },
]

export const deadline = (id = 'prazo'): Field[] => [
  {
    id, kind: 'single', group: 'conditions', label: 'Existe prazo ou data desejada?',
    options: [
      { value: 'sem-urgencia', label: 'Sem urgência' },
      { value: '30-dias', label: 'Nos próximos 30 dias' },
      { value: '15-dias', label: 'Nos próximos 15 dias' },
      { value: 'data', label: 'Tenho uma data específica' },
      { value: 'nao-sei', label: 'Ainda não sei' },
    ],
  },
  { id: `${id}_data`, kind: 'date', group: 'conditions', label: 'Data desejada', showIf: (a) => a[id] === 'data', required: true },
]

export const locationFields = (prefix = ''): Field[] => [
  { id: `${prefix}local`, kind: 'text', group: 'location', label: 'Localização do imóvel', help: 'Endereço, estrada, ponto de referência ou link de mapa.', required: true, placeholder: 'Ex.: Estrada municipal, km 4 — próximo à ponte' },
  { id: `${prefix}cidade`, kind: 'text', group: 'location', label: 'Cidade', required: true, half: true, autoComplete: 'address-level2' },
  { id: `${prefix}uf`, kind: 'select', group: 'location', label: 'Estado', required: true, half: true, options: UF },
]

export const areaField = (required = true): Field => ({
  id: 'area', kind: 'area', group: 'area', label: 'Área total aproximada', required,
  help: 'Se não souber o valor exato, escolha "Não sei a área exata" e indique uma faixa.',
})

/** Contact step — same fields, but answers live in each service's own state. */
export const contactStep: Step = {
  id: 'contato',
  title: 'Seus dados de contato',
  lede: 'Para a equipe técnica retornar com o orçamento. Nada é armazenado por este site: as informações seguem apenas na mensagem que você enviar.',
  fields: [
    { id: 'nome', kind: 'text', group: 'contact', label: 'Nome completo', required: true, autoComplete: 'name' },
    {
      id: 'telefone', kind: 'text', group: 'contact', label: 'Telefone / WhatsApp', required: true, half: true, inputMode: 'tel', autoComplete: 'tel',
      placeholder: '(00) 00000-0000', pattern: /^[\d\s()+-]{10,20}$/, patternMsg: 'Informe um telefone com DDD.',
    },
    { id: 'email', kind: 'text', group: 'contact', label: 'E-mail (opcional)', half: true, inputMode: 'email', autoComplete: 'email', pattern: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'E-mail inválido.' },
    {
      id: 'preferencia', kind: 'single', group: 'contact', label: 'Como prefere ser contatado?',
      options: [
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'ligacao', label: 'Ligação' },
        { value: 'email', label: 'E-mail' },
      ],
    },
  ],
}
