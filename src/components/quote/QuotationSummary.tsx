import { buildSummary, type SummaryRow } from '../../lib/quote'
import type { Answers, ServiceDef } from '../../content/services/types'
import s from './QuotationSummary.module.css'

/** Clean, grouped review of every visible answer, with per-step edit links. */
export function QuotationSummary({ service, answers, onEdit }: { service: ServiceDef; answers: Answers; onEdit: (step: number) => void }) {
  const rows = buildSummary(service, answers)
  const byStep = new Map<number, SummaryRow[]>()
  rows.forEach((r) => byStep.set(r.stepIndex, [...(byStep.get(r.stepIndex) ?? []), r]))
  return (
    <div className={s.sum}>
      <div className={s.head}>
        <p className="mono">Serviço</p>
        <p className={`display ${s.svc}`}>{service.name}</p>
      </div>
      {service.steps.map((st, i) => {
        const rs = byStep.get(i)
        return (
          <section key={st.id} className={s.block} aria-labelledby={`sum-${st.id}`}>
            <header>
              <h4 id={`sum-${st.id}`} className="mono">
                <span>{String(i + 1).padStart(2, '0')}</span> {st.title}
              </h4>
              <button type="button" className={`mono ${s.edit}`} onClick={() => onEdit(i)} aria-label={`Editar etapa ${st.title}`}>
                Editar
              </button>
            </header>
            {rs ? (
              <dl>
                {rs.map((r) => (
                  <div key={r.label} className={s.row}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className={s.empty}>Nada informado nesta etapa.</p>
            )}
          </section>
        )
      })}
    </div>
  )
}
