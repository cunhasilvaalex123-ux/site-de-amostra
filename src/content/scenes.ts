import type { Still } from './media'
import { stills } from './media'

/**
 * Storyboard for the pinned, scroll-scrubbed sequence ("Engenharia revelada").
 * Times are in the ORIGINAL film; the player converts to derivative time.
 */
export interface Chapter {
  id: string
  index: string
  name: string
  source: 'seqMain' | 'seqFinale'
  from: number
  to: number
  /** scroll length in viewport heights */
  length: number
  title: string[] // controlled line breaks
  emphasis?: number // which line is set in italic ember
  body: string
  layout: 'bl' | 'tr' | 'ml' | 'br' | 'tl'
  overlay: 'reticle' | 'lens' | 'grid' | 'frame' | 'north'
  poster: Still
  note?: string
}

export const chapters: Chapter[] = [
  {
    id: 'campo', index: '02', name: 'Campo', source: 'seqMain', from: 2.2, to: 3.95, length: 1.3,
    title: ['Tudo começa', 'no campo.'], emphasis: 1,
    body: 'Estação total, receptor GNSS e uma equipe que lê o terreno antes de medi-lo. Cada ponto coletado sustenta tudo o que vem depois.',
    layout: 'bl', overlay: 'reticle', poster: stills.fieldCrew,
  },
  {
    id: 'precisao', index: '03', name: 'Precisão', source: 'seqMain', from: 3.95, to: 6.6, length: 1.5,
    title: ['Precisão é', 'método,', 'não acaso.'], emphasis: 1,
    body: 'Ângulos, distâncias e cotas lidos pelo instrumento se tornam coordenadas: referenciadas, verificáveis e prontas para o projeto.',
    layout: 'tr', overlay: 'lens', poster: stills.lensHud,
    note: 'Valores exibidos na lente fazem parte da filmagem e são ilustrativos.',
  },
  {
    id: 'modelo', index: '04', name: 'Modelo', source: 'seqMain', from: 6.6, to: 8.45, length: 1.3,
    title: ['O terreno', 'vira dado.'], emphasis: 1,
    body: 'Os pontos se organizam em curvas de nível e modelos digitais de terreno — a superfície real descrita em linguagem técnica.',
    layout: 'ml', overlay: 'grid', poster: stills.contourModel,
    note: 'Curvas e anotações da filmagem são ilustrativas, não um levantamento real.',
  },
  {
    id: 'projeto', index: '05', name: 'Projeto', source: 'seqMain', from: 8.45, to: 10.0, length: 1.4,
    title: ['E o dado', 'vira', 'arquitetura.'], emphasis: 2,
    body: 'Com o terreno compreendido, o projeto nasce assentado na topografia: implantação, acessos e níveis pensados desde o primeiro traço.',
    layout: 'br', overlay: 'frame', poster: stills.architectureHills,
  },
  {
    id: 'territorio', index: '06', name: 'Território', source: 'seqFinale', from: 6.75, to: 10.0, length: 1.4,
    title: ['Uma só leitura', 'do lugar.'], emphasis: 0,
    body: 'Levantamento, modelo e projeto conectados por uma mesma base técnica — do primeiro ponto ao último detalhe.',
    layout: 'tl', overlay: 'north', poster: stills.houseGnss,
  },
]

/** Site-wide "map" destinations, used by the map menu and the location indicator. */
export interface Destination {
  id: string
  label: string
  index: string
  kind: 'section' | 'page'
  to: string // '#id' for home sections, '/path' for pages
  /** responsive map coordinates in % of the map plate (x, y) */
  map: [number, number]
  blurb: string
}

export const destinations: Destination[] = [
  { id: 'abertura', label: 'Abertura', index: '01', kind: 'section', to: '#abertura', map: [14, 22], blurb: 'Leitura aérea' },
  { id: 'campo', label: 'Campo', index: '02', kind: 'section', to: '#campo', map: [30, 44], blurb: 'Levantamento em campo' },
  { id: 'precisao', label: 'Precisão', index: '03', kind: 'section', to: '#precisao', map: [22, 70], blurb: 'Instrumento e medição' },
  { id: 'modelo', label: 'Modelo', index: '04', kind: 'section', to: '#modelo', map: [44, 62], blurb: 'Curvas e MDT' },
  { id: 'projeto', label: 'Projeto', index: '05', kind: 'section', to: '#projeto', map: [52, 30], blurb: 'Arquitetura no terreno' },
  { id: 'territorio', label: 'Território', index: '06', kind: 'section', to: '#territorio', map: [66, 50], blurb: 'Síntese' },
  { id: 'instrumento', label: 'Instrumento', index: '07', kind: 'section', to: '#instrumento', map: [74, 24], blurb: 'Equipamento explicado' },
  { id: 'camadas', label: 'Antes e depois', index: '08', kind: 'section', to: '#camadas', map: [62, 78], blurb: 'Imagem e curvas' },
  { id: 'arquivo', label: 'Arquivo', index: '09', kind: 'section', to: '#arquivo', map: [84, 66], blurb: 'Quadros do filme' },
  { id: 'servicos', label: 'Serviços', index: '10', kind: 'page', to: '/servicos', map: [88, 36], blurb: 'Serviços e orçamento' },
  { id: 'laboratorio', label: 'Laboratório', index: '11', kind: 'page', to: '/laboratorio', map: [38, 86], blurb: 'Terreno interativo' },
  { id: 'contato', label: 'Contato', index: '12', kind: 'section', to: '#contato', map: [90, 86], blurb: 'Fale com a equipe' },
]
