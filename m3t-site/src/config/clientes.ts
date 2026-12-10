/**
 * CLIENTES (seção "Quem já confiou na M3T"). Uso das logos autorizado pelo dono do projeto em 10/12/2026.
 * Para incluir um cliente: coloque a logo em public/img/clientes/ e acrescente uma linha.
 * `nota` aparece pequena embaixo da logo (ex.: cliente histórico).
 */
export type Cliente = { nome: string; logo: string; nota?: string }

export const CLIENTES: Cliente[] = [
  { nome: 'COPASA', logo: 'img/clientes/copasa.webp' },
  { nome: 'CEMIG', logo: 'img/clientes/cemig.webp' },
  { nome: 'CSN', logo: 'img/clientes/csn.webp' },
  { nome: 'Tribunal de Justiça de Minas Gerais', logo: 'img/clientes/tjmg.webp' },
  { nome: 'Fundação Renova', logo: 'img/clientes/fundacao-renova.webp', nota: 'Cliente histórico' },
  { nome: 'Ster Engenharia', logo: 'img/clientes/ster-engenharia.webp' },
  { nome: 'Toledo Mineração', logo: 'img/clientes/toledo-mineracao.webp' },
  { nome: 'Ello Ambiental', logo: 'img/clientes/ello-ambiental.webp' },
  { nome: 'Imobiliária São Bernardo', logo: 'img/clientes/imobiliaria-sao-bernardo.webp' }
]
