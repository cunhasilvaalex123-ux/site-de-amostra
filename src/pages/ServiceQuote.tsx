import { Navigate, useParams } from 'react-router-dom'
import { findService, allServices } from '../content/services'
import { Lines } from '../components/ui/Lines'
import { Link } from '../components/nav/Link'
import { ServiceVisual } from '../components/services/ServiceVisual'
import { QuotationWizard } from '../components/quote/QuotationWizard'
import { Footer } from '../sections/Footer'
import { usePageMeta } from '../lib/usePageMeta'
import s from './Pages.module.css'

export default function ServiceQuote() {
  const { slug } = useParams()
  const sv = findService(slug)
  usePageMeta(sv ? `Orçamento · ${sv.name}` : 'Serviços', sv?.intro ?? '')
  if (!sv) return <Navigate to="/servicos" replace />
  const others = allServices.filter((x) => x.id !== sv.id)

  return (
    <main id="main" data-dest="servicos" key={sv.id}>
      <section className={s.svcHero} aria-labelledby="sq-h1">
        <div className={s.svcHeroText}>
          <Link to="/servicos" className={`mono ${s.back}`}>
            ← Todos os serviços
          </Link>
          <p className={`mono ${s.kicker}`}>
            <span>{sv.index}</span> {sv.kicker}
          </p>
          <Lines as="h1" id="sq-h1" play className={`display ${s.h1sm}`} lines={sv.headline} emphasis={sv.emphasis} delay={0.25} />
          <p className={s.openLede}>{sv.intro}</p>
          <dl className={s.facts}>
            {sv.facts.map((f) => (
              <div key={f.label}>
                <dt className="mono">{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          {sv.scopeNote && <p className={`mono ${s.scope}`}>{sv.scopeNote}</p>}
        </div>
        <div className={s.svcHeroVis}>
          <ServiceVisual service={sv} priority />
        </div>
      </section>

      <QuotationWizard service={sv} />

      <nav className={s.others} aria-label="Outros serviços">
        <p className="mono muted">Outros configuradores</p>
        <ul>
          {others.map((o) => (
            <li key={o.id}>
              <Link to={`/servicos/${o.slug}`}>
                <span className="mono">{o.index}</span> {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Footer />
    </main>
  )
}
