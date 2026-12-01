import { ContourField } from '../components/topo/ContourField'
import { Lines } from '../components/ui/Lines'
import { ServiceSelector } from '../components/services/ServiceSelector'
import { Footer } from '../sections/Footer'
import { usePageMeta } from '../lib/usePageMeta'
import s from './Pages.module.css'

export default function Services() {
  usePageMeta('Serviços e orçamentos', 'Explore os serviços técnicos, configure os requisitos do seu projeto e envie uma solicitação de orçamento detalhada.')
  return (
    <main id="main" data-dest="servicos">
      <section className={s.opening} aria-labelledby="svc-h1">
        <ContourField seed={64} levels={30} draw className={s.openField} />
        <p className={`mono ${s.kicker}`}>
          <span>10</span> Serviços e orçamentos
        </p>
        <Lines as="h1" id="svc-h1" play className={`display ${s.h1}`} lines={['Todo projeto começa', 'pela leitura', 'do terreno.']} emphasis={1} delay={0.3} />
        <p className={s.openLede}>Explore nossos serviços técnicos, defina os requisitos do seu projeto e envie uma solicitação de orçamento detalhada diretamente para a equipe.</p>
        <ol className={`mono ${s.how}`} aria-label="Como funciona">
          <li><span>01</span> Escolha o serviço</li>
          <li><span>02</span> Responda às perguntas do configurador</li>
          <li><span>03</span> Revise e envie pelo WhatsApp</li>
        </ol>
      </section>
      <section className={s.selector} aria-label="Escolha do serviço">
        <ServiceSelector />
      </section>
      <Footer />
    </main>
  )
}
