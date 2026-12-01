import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import type { ServiceDef } from '../../content/services/types'
import { buildMessage, stepErrors } from '../../lib/quote'
import { gsap, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'
import { useSmoothScroll } from '../../lib/smooth-scroll'
import { useQuoteState } from './useQuoteState'
import { FieldView } from './Fields'
import { WizardProgress } from './WizardProgress'
import { QuotationSummary } from './QuotationSummary'
import { WhatsAppQuotationButton } from './WhatsAppQuotationButton'
import { ProjectPreview } from './previews/ProjectPreview'
import s from './QuotationWizard.module.css'

/**
 * Generic multi-step engine. All questions, conditions and validation come
 * from the ServiceDef; state is isolated per service.
 */
export function QuotationWizard({ service }: { service: ServiceDef }) {
  const { answers, step, reached, set, toggle, goto, reset } = useQuoteState(service.id)
  const [showErrors, setShowErrors] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [armReset, setArmReset] = useState(false)
  const root = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const scroll = useSmoothScroll()
  const firstRender = useRef(true)

  const reviewIndex = service.steps.length
  const isReview = step >= reviewIndex
  const current = service.steps[Math.min(step, reviewIndex - 1)]
  const errors = isReview ? {} : stepErrors(current, answers)
  const labels = [...service.steps.map((x) => x.title), 'Revisão']
  const message = buildMessage(service, answers)

  // Step transition + focus management
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    setShowErrors(false)
    scroll.scrollTo(root.current!, { offset: -70 })
    heading.current?.focus({ preventScroll: true })
    if (!panel.current || prefersReducedMotion()) return
    const tw = gsap.fromTo(panel.current.children, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.out, stagger: 0.05 })
    return () => {
      tw.kill()
    }
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setConfirmed(false), [answers])

  const next = (e?: FormEvent) => {
    e?.preventDefault()
    if (Object.keys(errors).length) {
      setShowErrors(true)
      requestAnimationFrame(() => {
        const bad = panel.current?.querySelector<HTMLElement>('[aria-invalid="true"] input, [aria-invalid="true"], input[aria-invalid="true"]')
        const focusable = bad?.matches('input, textarea, select') ? bad : bad?.querySelector<HTMLElement>('input, textarea, select')
        focusable?.focus()
        bad?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      })
      return
    }
    goto(step + 1)
  }

  return (
    <section ref={root} className={`paper ${s.wiz}`} aria-labelledby="wiz-title" id="configurador">
      <div className={s.top}>
        <div>
          <p className="mono">{service.kicker}</p>
          <h2 id="wiz-title" className={`display ${s.name}`}>
            Configurador · <em>{service.name}</em>
          </h2>
        </div>
        {/* Two-step confirmation built into the page (no window.confirm) */}
        {armReset ? (
          <div className={s.resetAsk} role="group" aria-label="Confirmar recomeço">
            <span className="mono">Apagar as respostas deste serviço?</span>
            <button
              type="button"
              className={`mono ${s.reset} ${s.resetYes}`}
              onClick={() => {
                reset()
                setShowErrors(false)
                setArmReset(false)
              }}
            >
              Apagar
            </button>
            <button type="button" className={`mono ${s.reset}`} onClick={() => setArmReset(false)} autoFocus>
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" className={`mono ${s.reset}`} onClick={() => setArmReset(true)}>
            Recomeçar
          </button>
        )}
      </div>

      <WizardProgress labels={labels} current={step} reached={reached} onGo={goto} />

      <div className={s.grid}>
        <form className={s.form} onSubmit={next} noValidate>
          <div ref={panel} className={s.panel}>
            <h3 ref={heading} tabIndex={-1} className={`display ${s.stepTitle}`}>
              {isReview ? 'Revise seu projeto' : current.title}
            </h3>
            {isReview ? (
              <>
                <p className={s.lede}>
                  Confira as informações. Nosso time técnico vai analisar os requisitos e preparar um orçamento de acordo com as características do seu projeto — nenhum valor é calculado automaticamente.
                </p>
                <QuotationSummary service={service} answers={answers} onEdit={goto} />
                <label className={s.confirm}>
                  <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
                  <span>Revisei as informações e quero enviar esta solicitação de orçamento.</span>
                </label>
                <WhatsAppQuotationButton message={message} subject={`Solicitação de orçamento — ${service.name}`} disabled={!confirmed} />
              </>
            ) : (
              <>
                {current.lede && <p className={s.lede}>{current.lede}</p>}
                <div className={s.fields}>
                  {current.fields.map((f) =>
                    f.showIf && !f.showIf(answers) ? null : (
                      <div key={f.id} className={`${s.fieldWrap} ${f.half ? s.half : ''}`}>
                        <FieldView field={f} answers={answers} error={errors[f.id]} showError={showErrors} set={set} toggle={toggle} />
                      </div>
                    ),
                  )}
                </div>
                {showErrors && Object.keys(errors).length > 0 && (
                  <p className={`mono ${s.errSum}`} role="alert">
                    {Object.keys(errors).length} campo{Object.keys(errors).length > 1 ? 's precisam' : ' precisa'} de atenção.
                  </p>
                )}
              </>
            )}
          </div>

          <div className={s.nav}>
            <button type="button" className={s.back} onClick={() => goto(step - 1)} disabled={step === 0}>
              ← Voltar
            </button>
            {!isReview && (
              <button type="submit" className={s.next}>
                {step === reviewIndex - 1 ? 'Revisar projeto' : 'Continuar'} →
              </button>
            )}
          </div>
        </form>

        <aside className={s.aside} aria-label="Prévia do projeto">
          <ProjectPreview kind={service.preview} answers={answers} serviceName={service.name} />
        </aside>
      </div>
    </section>
  )
}
