import { clips, stills } from '../media'
import { areaField, contactStep, deadline, locationFields, yesNoUnknown } from './common'
import { has, type ServiceDef } from './types'

export const topografia: ServiceDef = {
  id: 'topografia', slug: 'topografia', index: 'A', name: 'Topografia', short: 'Levantamentos planialtimétricos, cotas e relevo',
  kicker: 'Serviço A · Levantamento topográfico',
  headline: ['Conhecer o relevo', 'antes de mover', 'a primeira pedra.'], emphasis: 0,
  intro: 'O levantamento topográfico descreve a forma do terreno — posições, alturas, declividades e elementos existentes — em uma base técnica para projetar, construir e decidir.',
  facts: [
    { label: 'O que é', text: 'Medição de pontos no terreno para representar sua forma e seus elementos em planta, com ou sem cotas de altura.' },
    { label: 'Quando é necessário', text: 'Antes de projetos de arquitetura e engenharia, terraplenagem, loteamentos, obras e estudos de viabilidade.' },
    { label: 'O que ajuda na conversa', text: 'Localização exata, área aproximada, documentos do imóvel e a finalidade do levantamento.' },
  ],
  media: stills.valleyContours,
  clip: clips.valley,
  preview: 'terrain',
  steps: [
    {
      id: 'imovel', title: 'O imóvel', lede: 'Onde fica e qual o tamanho aproximado da área a ser levantada.',
      fields: [
        { id: 'nome_imovel', kind: 'text', group: 'location', label: 'Nome do imóvel ou do projeto (opcional)', placeholder: 'Ex.: Sítio Boa Vista, Lote 14' },
        ...locationFields(),
        {
          id: 'tipo_imovel', kind: 'single', group: 'characteristics', label: 'Tipo de imóvel', required: true,
          options: [
            { value: 'lote-urbano', label: 'Lote urbano' },
            { value: 'chacara', label: 'Chácara ou sítio' },
            { value: 'fazenda', label: 'Fazenda' },
            { value: 'gleba', label: 'Gleba para loteamento' },
            { value: 'industrial', label: 'Área industrial ou comercial' },
            { value: 'outro', label: 'Outro' },
          ],
        },
        areaField(),
      ],
    },
    {
      id: 'terreno', title: 'Características do terreno', lede: 'Marque tudo o que se aplica. Na dúvida, use "Não sei".',
      fields: [
        {
          id: 'relevo', kind: 'multi', group: 'characteristics', label: 'Como é o terreno?', required: true, exclusive: ['nao-sei'],
          options: [
            { value: 'plano', label: 'Plano' },
            { value: 'suave', label: 'Levemente inclinado' },
            { value: 'ingreme', label: 'Íngreme' },
            { value: 'irregular', label: 'Irregular' },
            { value: 'vegetacao', label: 'Com vegetação' },
            { value: 'vegetacao-densa', label: 'Vegetação densa' },
            { value: 'agricola', label: 'Área agrícola aberta' },
            { value: 'urbano', label: 'Área urbana' },
            { value: 'rural', label: 'Área rural' },
            { value: 'obra', label: 'Canteiro de obras' },
            { value: 'nao-sei', label: 'Não sei' },
          ],
        },
        { id: 'relevo_obs', kind: 'textarea', group: 'notes', label: 'Algo mais sobre o terreno? (opcional)', placeholder: 'Ex.: há um córrego na divisa do fundo, área com pedras' },
      ],
    },
    {
      id: 'trabalho', title: 'Tipo de levantamento', lede: 'Se não souber qual escolher, marque "Não sei" — a equipe orienta.',
      fields: [
        {
          id: 'levantamento', kind: 'multi', group: 'services', label: 'Qual trabalho você precisa?', required: true, exclusive: ['nao-sei'],
          options: [
            { value: 'planialtimetrico', label: 'Levantamento planialtimétrico', hint: 'Posições e alturas (cotas) do terreno em uma mesma planta.' },
            { value: 'altimetrico', label: 'Levantamento altimétrico', hint: 'Somente as alturas e o relevo.' },
            { value: 'planimetrico', label: 'Levantamento planimétrico', hint: 'Posições, limites e elementos, sem cotas de altura.' },
            { value: 'mapeamento', label: 'Mapeamento topográfico' },
            { value: 'elevacao', label: 'Análise de elevação do terreno' },
            { value: 'obra', label: 'Levantamento para obra' },
            { value: 'parcelamento', label: 'Apoio a parcelamento do solo' },
            { value: 'nao-sei', label: 'Não sei / outro' },
          ],
        },
      ],
    },
    {
      id: 'finalidade', title: 'Finalidade',
      fields: [
        {
          id: 'objetivo', kind: 'single', group: 'details', label: 'O que você pretende fazer com o terreno?', required: true, tiles: true,
          options: [
            { value: 'casa', label: 'Construir uma casa' },
            { value: 'loteamento', label: 'Desenvolver um loteamento' },
            { value: 'obra', label: 'Preparar um canteiro de obras' },
            { value: 'agricola', label: 'Uso agrícola' },
            { value: 'infraestrutura', label: 'Planejar infraestrutura' },
            { value: 'limites', label: 'Analisar limites do imóvel' },
            { value: 'arquitetura', label: 'Desenvolver projeto arquitetônico' },
            { value: 'outro', label: 'Outro' },
          ],
        },
        { id: 'objetivo_outro', kind: 'text', group: 'details', label: 'Qual a finalidade?', required: true, showIf: (a) => a.objetivo === 'outro' },
        {
          id: 'aviso_limites', kind: 'notice', group: 'details', label: 'Questões de divisas e limites costumam ser tratadas como agrimensura. Se esse é o foco, o configurador de agrimensura faz perguntas mais adequadas.',
          showIf: (a) => a.objetivo === 'limites', link: { to: '/servicos/agrimensura', label: 'Ir para agrimensura' },
        },
      ],
    },
    {
      id: 'documentos', title: 'Documentação disponível',
      fields: [
        {
          id: 'docs', kind: 'multi', group: 'documents', label: 'O que você já tem?', exclusive: ['nenhum'], required: true,
          options: [
            { value: 'escritura', label: 'Escritura ou documento de propriedade' },
            { value: 'planta', label: 'Planta do imóvel' },
            { value: 'levantamento', label: 'Levantamento topográfico anterior' },
            { value: 'projeto', label: 'Projeto arquitetônico' },
            { value: 'mapa', label: 'Mapa ou referência de localização' },
            { value: 'fotos', label: 'Fotos do terreno' },
            { value: 'outro', label: 'Outro' },
            { value: 'nenhum', label: 'Nenhum documento' },
          ],
        },
        { id: 'docs_outro', kind: 'text', group: 'documents', label: 'Qual outro documento?', showIf: (a) => has(a, 'docs', 'outro') },
      ],
    },
    {
      id: 'condicoes', title: 'Acesso e condições', lede: 'Ajuda a planejar a equipe e o tempo de campo.',
      fields: [
        { id: 'acesso', kind: 'single', group: 'conditions', label: 'É possível chegar ao imóvel de carro?', options: [{ value: 'sim', label: 'Sim' }, { value: 'parcial', label: 'Só em parte do caminho' }, { value: 'nao', label: 'Não' }, { value: 'nao-sei', label: 'Não sei' }] },
        { id: 'ocupacao', kind: 'single', group: 'conditions', label: 'Situação atual do terreno', options: [{ value: 'vazio', label: 'Vazio' }, { value: 'edificado', label: 'Ocupado / com construções' }, { value: 'em-obra', label: 'Em obra' }, { value: 'nao-sei', label: 'Não sei' }] },
        { id: 'veg_afeta', kind: 'single', group: 'conditions', label: 'Há vegetação que possa dificultar o levantamento?', options: yesNoUnknown },
        { id: 'restricao', kind: 'single', group: 'conditions', label: 'Existe alguma restrição de acesso conhecida?', help: 'Portaria, autorização de vizinhos, horários, animais etc.', options: yesNoUnknown },
        { id: 'restricao_obs', kind: 'textarea', group: 'conditions', label: 'Descreva a restrição', showIf: (a) => a.restricao === 'sim' },
        ...deadline(),
      ],
    },
    contactStep,
  ],
}
