'use client'

import { useState } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

const PORTRAIT_SRC = '/images/engineer-field-portrait.webp'

const BOOKS: NonNullable< EliasProps['books'] > = [
  {
    label: 'Caderno técnico 01',
    title: 'Levantamento Topográfico',
    coverLines: ['Topo-', 'grafia'],
    topics: ['Planimetria', 'Altimetria', 'GNSS'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Etapa 01',
    chapterTitle: 'Conhecer o terreno',
    text: 'Um levantamento topográfico reúne informações do terreno para representar suas características, dimensões e níveis. É a base técnica para estudos, projetos e planejamento de obras.'
  },
  {
    label: 'Caderno técnico 02',
    title: 'Agrimensura & Georreferenciamento',
    coverLines: ['Agri-', 'mensura'],
    topics: ['Coordenadas', 'Limites', 'Precisão'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Etapa 02',
    chapterTitle: 'Referenciar com precisão',
    text: 'A agrimensura trabalha com a medição, definição e representação de áreas e limites. O georreferenciamento relaciona essas informações a um sistema de referência espacial.'
  },
  {
    label: 'Caderno técnico 03',
    title: 'Engenharia & Terraplenagem',
    coverLines: ['Obras &', 'volumes'],
    topics: ['Modelagem', 'Volumes', 'Obras'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'Etapa 03',
    chapterTitle: 'Do projeto ao campo',
    text: 'A informação do terreno contribui para o planejamento de obras, análise de cortes e aterros, modelagem de superfície e acompanhamento técnico das etapas de execução.'
  },
  {
    label: 'Caderno técnico 04',
    title: 'Drones & Modelagem 3D',
    coverLines: ['Drones', '& 3D'],
    topics: ['VANT', 'Ortomosaico', 'Terreno 3D'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Etapa 04',
    chapterTitle: 'Visualizar em novas dimensões',
    text: 'O levantamento com drones pode apoiar a geração de imagens aéreas, ortomosaicos e modelos digitais, ampliando a visualização e a análise de áreas e terrenos.'
  }
]

// The preview renderer photographs the page right after load with ?capture=1; it gets the settled hero (no splash, no entrance)
const isCapture = () => typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

/** The 21st.dev Elias hero with the topography/agrimensura demo content (component untouched). */
export default function Hero() {
  const [capture] = useState(isCapture)

  return (
    <>
      <Elias
        className='topo-hero'
        reducedMotion={capture ? true : undefined}
        brand={{ name: 'TOPOGRAFIA', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Início', href: '#top', active: true },
            { label: 'Serviços', href: '#services' }
          ],
          right: [
            { label: 'Projetos', href: '#projects' },
            { label: 'Atuação', href: '#about' }
          ]
        }}
        navCta={{ label: 'Solicitar orçamento', href: '/solicitar' }}
        navStatus={{ label: 'Campo', detail: 'e escritório' }}
        name={{ first: 'TOPOGRAFIA\u00A0E', last: 'AGRIMENSURA' }}
        intro={{
          roles: ['Topografia', 'Agrimensura', 'Georreferenciamento'],
          headline: ['Precisão que transforma', 'terrenos em projetos', 'e projetos em realidade.'],
          description:
            'Topografia, agrimensura e georreferenciamento para obras e regularização de imóveis.'
        }}
        portrait={{
          src: PORTRAIT_SRC,
          width: 1072,
          height: 1336,
          alt: 'Engenheiro de campo usando capacete de segurança e colete refletivo de trabalho'
        }}
        books={BOOKS}
        bookCard={{ href: '#projects', open: 'Explorar', close: 'Fechar e ver o próximo caderno', folio: '1' }}
        letter={{
          eyebrow: 'Notas de campo',
          greeting: 'Do campo ao projeto,',
          stamp: 'Registro técnico',
          postmark: 'Levantamento',
          seal: 'T',
          sealing: 'Registro concluído',
          messages: [
            'Cada projeto começa com a compreensão precisa das características do terreno.',
            'A topografia mede o terreno; a agrimensura define seus limites e confrontações.',
            'GNSS, estação total e drones ligam cada divisa a coordenadas georreferenciadas.',
            'Dados bem levantados conectam planejamento, regularização e execução.'
          ],
          counter: 'Registro'
        }}
        socialLinks={[
          { label: 'Serviços', href: '#services' },
          { label: 'Projetos', href: '#projects' },
          { label: 'Contato', href: '#contact' }
        ]}
      />
    </>
  )
}
