import { clips, stills } from '../media'
import { contactStep, deadline, yesNoUnknown } from './common'
import type { ServiceDef } from './types'

const building = (a: Record<string, unknown>) => ['residencial', 'comercial', 'industrial', 'ampliacao'].includes(String(a.tipo))

export const arquitetura: ServiceDef = {
  id: 'arquitetura', slug: 'arquitetura', index: 'C', name: 'Arquitetura', short: 'Projetos residenciais, comerciais, reformas e interiores',
  kicker: 'Serviço C · Projeto de arquitetura',
  headline: ['Projetar a partir', 'do terreno,', 'não apesar dele.'], emphasis: 1,
  intro: 'Projetos que nascem da leitura do lugar: implantação, níveis, acessos e orientação definidos com base no terreno real — e desenvolvidos até o nível de detalhe que a obra exige.',
  facts: [
    { label: 'O que é', text: 'Concepção e desenvolvimento de edificações e espaços internos, do estudo inicial à documentação para obra.' },
    { label: 'Quando começar', text: 'Assim que houver um terreno ou edificação definidos — idealmente com levantamento topográfico disponível.' },
    { label: 'O que ajuda na conversa', text: 'Área aproximada, programa de necessidades, referências de estilo e documentos do imóvel.' },
  ],
  media: stills.houseContours,
  clip: clips.house,
  preview: 'architecture',
  steps: [
    {
      id: 'tipo', title: 'Tipo de projeto',
      fields: [
        {
          id: 'tipo', kind: 'single', group: 'characteristics', label: 'Que tipo de projeto você tem em mente?', required: true, tiles: true,
          options: [
            { value: 'residencial', label: 'Residencial' },
            { value: 'comercial', label: 'Comercial' },
            { value: 'industrial', label: 'Industrial' },
            { value: 'interiores', label: 'Arquitetura de interiores' },
            { value: 'reforma', label: 'Reforma' },
            { value: 'ampliacao', label: 'Ampliação' },
            { value: 'planejamento', label: 'Planejamento arquitetônico' },
            { value: 'outro', label: 'Outro' },
          ],
        },
        { id: 'tipo_outro', kind: 'text', group: 'characteristics', label: 'Descreva o tipo de projeto', required: true, showIf: (a) => a.tipo === 'outro' },
      ],
    },
    {
      id: 'dimensoes', title: 'Dimensões', lede: 'Valores aproximados são suficientes.',
      fields: [
        { id: 'area_m2', kind: 'number', group: 'area', label: 'Área aproximada do projeto', suffix: 'm²', min: 1, max: 1000000, half: true, placeholder: 'Ex.: 220' },
        { id: 'area_definida', kind: 'single', group: 'area', label: 'Essa área já está definida?', half: true, options: [{ value: 'sim', label: 'Sim' }, { value: 'aproximada', label: 'É uma estimativa' }, { value: 'nao', label: 'Ainda não' }] },
        { id: 'pavimentos', kind: 'number', group: 'characteristics', label: 'Número de pavimentos', min: 1, max: 60, half: true, placeholder: 'Ex.: 2', showIf: (a) => a.tipo !== 'interiores' },
        { id: 'unidades', kind: 'number', group: 'characteristics', label: 'Número de edificações ou unidades', min: 1, max: 2000, half: true, showIf: building, help: 'Se for apenas uma, deixe 1.' },
        { id: 'dim_terreno', kind: 'text', group: 'area', label: 'Dimensões aproximadas do terreno (opcional)', placeholder: 'Ex.: 12 × 30 m', showIf: (a) => a.tipo !== 'interiores' },
      ],
    },
    {
      id: 'etapa', title: 'Estágio do projeto',
      fields: [
        {
          id: 'etapa', kind: 'single', group: 'details', label: 'Em que ponto você está?', required: true, tiles: true,
          options: [
            { value: 'ideia', label: 'Apenas uma ideia inicial' },
            { value: 'terreno', label: 'Terreno já adquirido' },
            { value: 'estudo', label: 'Existe um estudo preliminar' },
            { value: 'desenhos', label: 'Já existem desenhos de arquitetura' },
            { value: 'revisao', label: 'O projeto precisa de revisão' },
            { value: 'obra', label: 'A obra já começou' },
          ],
        },
      ],
    },
    {
      id: 'entregas', title: 'O que o projeto deve incluir',
      fields: [
        {
          id: 'entregas', kind: 'multi', group: 'services', label: 'Selecione o que você espera receber', required: true, exclusive: ['nao-sei'],
          options: [
            { value: 'plantas', label: 'Plantas baixas' },
            { value: 'projeto', label: 'Projeto arquitetônico' },
            { value: 'fachadas', label: 'Fachadas' },
            { value: '3d', label: 'Visualização 3D' },
            { value: 'interiores', label: 'Projeto de interiores' },
            { value: 'documentacao', label: 'Documentação para obra' },
            { value: 'reforma', label: 'Planejamento da reforma' },
            { value: 'implantacao', label: 'Implantação no terreno' },
            { value: 'nao-sei', label: 'Ainda não sei' },
          ],
        },
      ],
    },
    {
      id: 'terreno', title: 'Terreno e documentação',
      fields: [
        { id: 'terreno_def', kind: 'single', group: 'characteristics', label: 'O terreno ou imóvel já está definido?', options: [{ value: 'sim', label: 'Sim' }, { value: 'escolhendo', label: 'Estou escolhendo' }, { value: 'nao', label: 'Não' }] },
        { id: 'topo_disp', kind: 'single', group: 'documents', label: 'Existe levantamento topográfico do terreno?', options: yesNoUnknown, showIf: (a) => a.tipo !== 'interiores' },
        {
          id: 'aviso_topo', kind: 'notice', group: 'details', tone: 'info',
          label: 'Sem levantamento topográfico, cotas, inclinações e limites do terreno ficam estimados. Vale conversar com a equipe sobre a necessidade de um levantamento antes de desenvolver o projeto.',
          showIf: (a) => a.topo_disp === 'nao' || a.topo_disp === 'nao-sei',
          link: { to: '/servicos/topografia', label: 'Ver levantamento topográfico' },
        },
        { id: 'docs_imovel', kind: 'single', group: 'documents', label: 'Os documentos do imóvel estão disponíveis?', options: [{ value: 'sim', label: 'Sim' }, { value: 'parcial', label: 'Parcialmente' }, { value: 'nao', label: 'Não' }] },
        { id: 'existente', kind: 'single', group: 'characteristics', label: 'Há uma edificação existente no local?', options: [{ value: 'sim', label: 'Sim' }, { value: 'nao', label: 'Não' }], showIf: (a) => !['reforma', 'ampliacao', 'interiores'].includes(String(a.tipo)) },
        { id: 'restricoes', kind: 'textarea', group: 'notes', label: 'Restrições conhecidas do terreno (opcional)', placeholder: 'Ex.: forte declive, área de preservação, recuos do condomínio' },
      ],
    },
    {
      id: 'detalhes', title: 'Intenções do projeto',
      fields: [
        { id: 'estilo', kind: 'text', group: 'details', label: 'Estilo ou referências desejadas (opcional)', placeholder: 'Ex.: contemporâneo, materiais naturais, muita luz' },
        { id: 'objetivo', kind: 'textarea', group: 'details', label: 'Qual o principal objetivo do projeto?', required: true },
        ...deadline(),
        { id: 'obs', kind: 'textarea', group: 'notes', label: 'Observações adicionais (opcional)'},
      ],
    },
    contactStep,
  ],
}
