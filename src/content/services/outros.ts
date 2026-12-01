import { clips, stills } from '../media'
import { areaField, contactStep, deadline, locationFields, yesNoUnknown } from './common'
import { type ServiceDef } from './types'

const is = (v: string) => (a: Record<string, unknown>) => a.servico === v

export const outros: ServiceDef = {
  id: 'outros', slug: 'geoespacial', index: 'D', name: 'Geoespacial e obras', short: 'Drone, fotogrametria, MDT, dados geoespaciais e obras',
  kicker: 'Serviço D · Engenharia geoespacial',
  headline: ['Do voo', 'ao modelo,', 'do modelo à obra.'], emphasis: 1,
  intro: 'Levantamentos aéreos, modelos digitais de terreno, processamento de dados geoespaciais e acompanhamento topográfico de obras — cada um com perguntas próprias.',
  facts: [
    { label: 'O que inclui', text: 'Mapeamento com drone, fotogrametria, modelos digitais de terreno, processamento de dados e topografia de obra.' },
    { label: 'Quando faz sentido', text: 'Áreas extensas, necessidade de imagens atualizadas, cálculo de volumes e acompanhamento de obras.' },
    { label: 'O que ajuda na conversa', text: 'Tamanho da área, produto esperado e dados que você já possui.' },
  ],
  scopeNote: 'Serviços listados a partir das áreas de atuação informadas. A disponibilidade de cada um é confirmada pela equipe no retorno.',
  media: stills.droneDesert,
  clip: clips.drone,
  preview: 'geo',
  steps: [
    {
      id: 'servico', title: 'Qual serviço?',
      fields: [
        {
          id: 'servico', kind: 'single', group: 'services', label: 'Escolha o serviço principal', required: true, tiles: true,
          options: [
            { value: 'drone', label: 'Mapeamento com drone', hint: 'Imagens aéreas georreferenciadas da área.' },
            { value: 'fotogrametria', label: 'Aerofotogrametria', hint: 'Medições e modelos a partir de fotografias aéreas.' },
            { value: 'mdt', label: 'Modelo digital de terreno', hint: 'Superfície 3D do relevo para análise e projeto.' },
            { value: 'processamento', label: 'Processamento de dados geoespaciais' },
            { value: 'obra', label: 'Topografia de obra', hint: 'Locação e acompanhamento durante a construção.' },
            { value: 'analise', label: 'Análise para desenvolvimento de área' },
          ],
        },
      ],
    },
    {
      id: 'local', title: 'Local e área',
      fields: [...locationFields(), areaField()],
    },
    {
      id: 'especificos', title: 'Detalhes do serviço', lede: 'As perguntas abaixo mudam conforme o serviço escolhido.',
      fields: [
        {
          id: 'produtos', kind: 'multi', group: 'services', label: 'Quais produtos você espera?', exclusive: ['nao-sei'], required: true,
          showIf: (a) => a.servico === 'drone' || a.servico === 'fotogrametria',
          options: [
            { value: 'ortomosaico', label: 'Ortomosaico', hint: 'Imagem aérea corrigida, utilizável como mapa.' },
            { value: 'nuvem', label: 'Nuvem de pontos / modelo 3D' },
            { value: 'mdt', label: 'MDT / MDS' },
            { value: 'curvas', label: 'Curvas de nível' },
            { value: 'volumes', label: 'Cálculo de volumes' },
            { value: 'nao-sei', label: 'Não sei' },
          ],
        },
        { id: 'restricao_voo', kind: 'single', group: 'conditions', label: 'Há restrições de voo conhecidas na região?', help: 'Proximidade de aeroportos, áreas militares ou urbanas densas.', options: yesNoUnknown, showIf: (a) => a.servico === 'drone' || a.servico === 'fotogrametria' },
        {
          id: 'dados_existentes', kind: 'single', group: 'documents', label: 'Você já possui dados da área?', showIf: is('mdt'),
          options: [{ value: 'levantamento', label: 'Sim, levantamento topográfico' }, { value: 'nuvem', label: 'Sim, nuvem de pontos ou imagens' }, { value: 'nao', label: 'Não' }, { value: 'nao-sei', label: 'Não sei' }],
        },
        { id: 'uso_mdt', kind: 'textarea', group: 'details', label: 'Para que o modelo será usado?', showIf: is('mdt'), required: true, placeholder: 'Ex.: estudo de drenagem, projeto de terraplenagem' },
        {
          id: 'tipo_dado', kind: 'multi', group: 'documents', label: 'Que tipo de dado precisa ser processado?', required: true, showIf: is('processamento'),
          options: [{ value: 'nuvem', label: 'Nuvem de pontos' }, { value: 'imagens', label: 'Imagens aéreas' }, { value: 'gnss', label: 'Dados GNSS' }, { value: 'cad', label: 'Arquivos CAD / SIG' }, { value: 'outro', label: 'Outro' }],
        },
        { id: 'volume_dado', kind: 'text', group: 'details', label: 'Volume aproximado dos dados (opcional)', placeholder: 'Ex.: 300 fotos, 4 GB', showIf: is('processamento') },
        {
          id: 'fase_obra', kind: 'single', group: 'characteristics', label: 'Em que fase está a obra?', required: true, showIf: is('obra'),
          options: [{ value: 'pre', label: 'Antes do início' }, { value: 'terraplenagem', label: 'Terraplenagem' }, { value: 'fundacoes', label: 'Fundações' }, { value: 'estrutura', label: 'Estrutura' }, { value: 'acabamento', label: 'Acabamento' }],
        },
        { id: 'frequencia', kind: 'single', group: 'conditions', label: 'Frequência esperada', showIf: is('obra'), options: [{ value: 'unica', label: 'Visita única' }, { value: 'recorrente', label: 'Acompanhamento recorrente' }, { value: 'nao-sei', label: 'Não sei' }] },
        { id: 'objetivo_analise', kind: 'textarea', group: 'details', label: 'O que precisa ser analisado?', required: true, showIf: is('analise'), placeholder: 'Ex.: viabilidade de ocupação, declividades, acessos' },
      ],
    },
    {
      id: 'prazo', title: 'Prazo e observações',
      fields: [...deadline(), { id: 'obs', kind: 'textarea', group: 'notes', label: 'Observações adicionais (opcional)' }],
    },
    contactStep,
  ],
}
