import { clips, stills } from '../media'
import { areaField, contactStep, deadline, locationFields } from './common'
import { has, type ServiceDef } from './types'

export const agrimensura: ServiceDef = {
  id: 'agrimensura', slug: 'agrimensura', index: 'B', name: 'Agrimensura', short: 'Divisas, georreferenciamento e medição de áreas',
  kicker: 'Serviço B · Agrimensura',
  headline: ['Onde termina', 'um imóvel', 'e começa o outro.'], emphasis: 2,
  intro: 'A agrimensura trata da medição e da definição dos limites de um imóvel: perímetro, área, marcos e coordenadas que descrevem a propriedade com clareza técnica.',
  facts: [
    { label: 'O que é', text: 'Medição de perímetros e áreas, identificação e demarcação de divisas e vinculação do imóvel a coordenadas de referência.' },
    { label: 'Quando é necessário', text: 'Compra e venda, divisão de áreas, dúvidas de divisa, regularização e preparação de documentação técnica.' },
    { label: 'O que ajuda na conversa', text: 'Matrícula ou escritura, plantas anteriores e a situação atual das divisas no campo.' },
  ],
  scopeNote: 'Procedimentos de registro, cartório ou certificação dependem de análise de cada caso e não são confirmados por este formulário.',
  media: stills.dtmDesert,
  clip: clips.dtm,
  preview: 'boundary',
  steps: [
    {
      id: 'imovel', title: 'O imóvel',
      fields: [
        { id: 'nome_imovel', kind: 'text', group: 'location', label: 'Nome ou identificação do imóvel (opcional)', placeholder: 'Ex.: Fazenda Santa Luzia, matrícula nº…' },
        ...locationFields(),
        { id: 'zona', kind: 'single', group: 'characteristics', label: 'O imóvel é', required: true, options: [{ value: 'rural', label: 'Rural' }, { value: 'urbano', label: 'Urbano' }, { value: 'nao-sei', label: 'Não sei' }] },
        areaField(),
      ],
    },
    {
      id: 'servico', title: 'Serviço necessário', lede: 'Pode marcar mais de um.',
      fields: [
        {
          id: 'servicos', kind: 'multi', group: 'services', label: 'O que você precisa?', required: true,
          options: [
            { value: 'perimetro', label: 'Levantamento de divisas e perímetro' },
            { value: 'identificacao', label: 'Identificação de limites' },
            { value: 'georref', label: 'Georreferenciamento', hint: 'Vincular os vértices do imóvel a coordenadas de um sistema geodésico de referência.' },
            { value: 'demarcacao', label: 'Demarcação com marcos' },
            { value: 'verificacao', label: 'Verificação de divisas' },
            { value: 'desmembramento', label: 'Divisão ou desmembramento de área' },
            { value: 'area', label: 'Medição de área' },
            { value: 'documentacao', label: 'Documentação técnica (plantas e memoriais)' },
            { value: 'outro', label: 'Outro' },
          ],
        },
        { id: 'servicos_outro', kind: 'text', group: 'services', label: 'Descreva o serviço', required: true, showIf: (a) => has(a, 'servicos', 'outro') },
        {
          id: 'georref_motivo', kind: 'single', group: 'details', label: 'Por que o georreferenciamento é necessário?', showIf: (a) => has(a, 'servicos', 'georref'),
          options: [
            { value: 'exigencia', label: 'Exigência de cartório ou registro' },
            { value: 'negocio', label: 'Compra, venda ou financiamento' },
            { value: 'regularizacao', label: 'Regularização do imóvel' },
            { value: 'nao-sei', label: 'Não sei' },
          ],
        },
        { id: 'partes', kind: 'number', group: 'details', label: 'Em quantas partes pretende dividir?', min: 2, max: 500, showIf: (a) => has(a, 'servicos', 'desmembramento'), suffix: 'partes' },
      ],
    },
    {
      id: 'situacao', title: 'Situação das divisas',
      fields: [
        {
          id: 'divisas', kind: 'single', group: 'characteristics', label: 'Como estão as divisas hoje?', required: true, tiles: true,
          options: [
            { value: 'marcadas', label: 'Marcadas', hint: 'Cercas, muros ou marcos visíveis' },
            { value: 'parciais', label: 'Parcialmente marcadas' },
            { value: 'sem-marcacao', label: 'Sem marcação' },
            { value: 'divergencia', label: 'Há divergência ou dúvida' },
            { value: 'nao-sei', label: 'Não sei' },
          ],
        },
        { id: 'divergencia_obs', kind: 'textarea', group: 'notes', label: 'Descreva a divergência', help: 'Com quem, em qual trecho, o que dizem os documentos.', showIf: (a) => a.divisas === 'divergencia' },
        { id: 'levant_anterior', kind: 'single', group: 'characteristics', label: 'O imóvel já foi medido antes?', options: [{ value: 'sim', label: 'Sim' }, { value: 'nao', label: 'Não' }, { value: 'nao-sei', label: 'Não sei' }] },
      ],
    },
    {
      id: 'documentos', title: 'Documentação',
      fields: [
        {
          id: 'docs', kind: 'multi', group: 'documents', label: 'Documentos disponíveis', required: true, exclusive: ['nenhum'],
          options: [
            { value: 'escritura', label: 'Escritura' },
            { value: 'matricula', label: 'Matrícula ou certidão do imóvel' },
            { value: 'planta', label: 'Planta do imóvel' },
            { value: 'levantamento', label: 'Levantamento anterior' },
            { value: 'coordenadas', label: 'Coordenadas ou pontos de referência' },
            { value: 'cadastro', label: 'Dados cadastrais do imóvel' },
            { value: 'fotos', label: 'Fotos' },
            { value: 'nenhum', label: 'Nenhum documento' },
          ],
        },
      ],
    },
    {
      id: 'detalhes', title: 'Detalhes do pedido',
      fields: [
        { id: 'motivo', kind: 'textarea', group: 'details', label: 'Qual o motivo da solicitação?', required: true, placeholder: 'Ex.: vou vender parte da área e preciso saber a medida exata' },
        ...deadline(),
        { id: 'obs', kind: 'textarea', group: 'notes', label: 'Observações adicionais (opcional)' },
      ],
    },
    contactStep,
  ],
}
