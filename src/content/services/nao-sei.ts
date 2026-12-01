import { clips, stills } from '../media'
import { areaField, contactStep, UF } from './common'
import type { ServiceDef } from './types'

export const naoSei: ServiceDef = {
  id: 'nao-sei', slug: 'nao-sei', index: '?', name: 'Não sei qual serviço', short: 'Descreva o projeto — a equipe indica o caminho',
  kicker: 'Orientação',
  headline: ['Conte o que', 'você quer fazer.', 'Nós traduzimos.'], emphasis: 2,
  intro: 'Não é preciso conhecer termos técnicos. Descreva o projeto com suas palavras e a equipe indica qual levantamento ou serviço faz sentido.',
  facts: [
    { label: 'Como funciona', text: 'Você descreve a situação; a equipe técnica avalia e responde com a recomendação e o orçamento.' },
    { label: 'Tempo', text: 'Leva cerca de dois minutos para preencher.' },
    { label: 'Dica', text: 'Fotos e a localização exata ajudam muito na primeira análise.' },
  ],
  media: stills.surveyorRidge,
  clip: clips.surveyor,
  preview: 'brief',
  steps: [
    {
      id: 'projeto', title: 'O seu projeto',
      fields: [
        { id: 'descricao', kind: 'textarea', group: 'details', label: 'Descreva o que você pretende fazer', required: true, placeholder: 'Ex.: comprei um terreno inclinado e quero construir uma casa, mas não sei por onde começar' },
        { id: 'local', kind: 'text', group: 'location', label: 'Onde fica? (opcional)', placeholder: 'Endereço ou referência' },
        { id: 'cidade', kind: 'text', group: 'location', label: 'Cidade', required: true, half: true },
        { id: 'uf', kind: 'select', group: 'location', label: 'Estado', required: true, half: true, options: UF },
        areaField(false),
        {
          id: 'tem', kind: 'multi', group: 'documents', label: 'O que você já tem? (opcional)', exclusive: ['nada'],
          options: [{ value: 'documentos', label: 'Documentos do imóvel' }, { value: 'planta', label: 'Planta ou levantamento' }, { value: 'projeto', label: 'Projeto' }, { value: 'fotos', label: 'Fotos' }, { value: 'nada', label: 'Nada ainda' }],
        },
      ],
    },
    contactStep,
  ],
}
