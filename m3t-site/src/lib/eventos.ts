/** Pequeno canal entre seções: qualquer botão pode abrir o orçamento já com um serviço escolhido */
const EV = 'm3t:orcamento'

export const abrirOrcamento = (slug?: string) => {
  window.dispatchEvent(new CustomEvent(EV, { detail: slug }))
  document.getElementById('orcamento')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

export const aoAbrirOrcamento = (fn: (slug?: string) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<string | undefined>).detail)
  window.addEventListener(EV, h)
  return () => window.removeEventListener(EV, h)
}

export const reduzMovimento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Caminho de arquivo em public/ respeitando a base do site */
export const asset = (p: string) => (p.startsWith("data:") ? p : `${import.meta.env.BASE_URL}${p}`)
