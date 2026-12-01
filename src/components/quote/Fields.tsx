import { useId } from 'react'
import { AREA_RANGES, AREA_UNITS, describeArea } from '../../lib/quote'
import type { Answers, Field, Value } from '../../content/services/types'
import { Link } from '../nav/Link'
import s from './Fields.module.css'

interface Props {
  field: Field
  answers: Answers
  error?: string
  showError: boolean
  set: (id: string, v: Value) => void
  toggle: (f: Extract<Field, { kind: 'multi' }>, v: string) => void
}

function Shell({ field, error, showError, children, labelFor, asGroup }: { field: Field; error?: string; showError: boolean; children: React.ReactNode; labelFor?: string; asGroup?: boolean }) {
  const errId = `${field.id}-err`
  const helpId = `${field.id}-help`
  const label = (
    <>
      {field.label}
      {field.required && <span className={s.req} aria-hidden="true"> *</span>}
      {field.required && <span className="sr-only"> (obrigatório)</span>}
    </>
  )
  const body = (
    <>
      {field.help && (
        <p id={helpId} className={s.help}>
          {field.help}
        </p>
      )}
      {children}
      <p id={errId} className={s.err} role={showError && error ? 'alert' : undefined}>
        {showError && error ? error : ''}
      </p>
    </>
  )
  if (asGroup)
    return (
      <fieldset className={`${s.field} ${field.half ? s.half : ''}`} aria-describedby={`${field.help ? helpId : ''} ${errId}`.trim()} aria-invalid={showError && !!error}>
        <legend className={s.label}>{label}</legend>
        {body}
      </fieldset>
    )
  return (
    <div className={`${s.field} ${field.half ? s.half : ''}`}>
      <label className={s.label} htmlFor={labelFor}>
        {label}
      </label>
      {body}
    </div>
  )
}

export function FieldView({ field: f, answers, error, showError, set, toggle }: Props) {
  const uid = useId()
  const id = `${uid}-${f.id}`
  const v = answers[f.id]
  const str = typeof v === 'string' ? v : ''
  const describedBy = `${f.help ? `${f.id}-help ` : ''}${f.id}-err`
  const invalid = showError && !!error

  switch (f.kind) {
    case 'notice':
      return (
        <div className={`${s.notice} ${f.tone === 'warn' ? s.warn : ''}`} role="note">
          <p>{f.label}</p>
          {f.link && (
            <Link to={f.link.to} className={s.noticeLink}>
              {f.link.label} →
            </Link>
          )}
        </div>
      )
    case 'text':
      return (
        <Shell field={f} error={error} showError={showError} labelFor={id}>
          <input id={id} className={s.input} type={f.inputMode === 'email' ? 'email' : f.inputMode === 'tel' ? 'tel' : 'text'} inputMode={f.inputMode} autoComplete={f.autoComplete} placeholder={f.placeholder} value={str} onChange={(e) => set(f.id, e.target.value)} aria-invalid={invalid} aria-describedby={describedBy} />
        </Shell>
      )
    case 'textarea':
      return (
        <Shell field={f} error={error} showError={showError} labelFor={id}>
          <textarea id={id} className={`${s.input} ${s.area}`} rows={3} placeholder={f.placeholder} value={str} onChange={(e) => set(f.id, e.target.value)} aria-invalid={invalid} aria-describedby={describedBy} />
        </Shell>
      )
    case 'number':
      return (
        <Shell field={f} error={error} showError={showError} labelFor={id}>
          <div className={s.affix}>
            <input id={id} className={s.input} inputMode="decimal" placeholder={f.placeholder} value={str} onChange={(e) => set(f.id, e.target.value.replace(/[^\d.,]/g, ''))} aria-invalid={invalid} aria-describedby={describedBy} />
            {f.suffix && <span className="mono">{f.suffix}</span>}
          </div>
        </Shell>
      )
    case 'date':
      return (
        <Shell field={f} error={error} showError={showError} labelFor={id}>
          <input id={id} type="date" className={s.input} value={str} min={new Date().toISOString().slice(0, 10)} onChange={(e) => set(f.id, e.target.value)} aria-invalid={invalid} aria-describedby={describedBy} />
        </Shell>
      )
    case 'select':
      return (
        <Shell field={f} error={error} showError={showError} labelFor={id}>
          <select id={id} className={`${s.input} ${s.select}`} value={str} onChange={(e) => set(f.id, e.target.value)} aria-invalid={invalid} aria-describedby={describedBy}>
            <option value="">Selecione</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Shell>
      )
    case 'single':
      return (
        <Shell field={f} error={error} showError={showError} asGroup>
          <div className={`${s.choices} ${f.tiles ? s.tiles : ''}`} role="radiogroup" aria-required={f.required}>
            {f.options.map((o) => (
              <label key={o.value} className={`${s.choice} ${v === o.value ? s.on : ''}`}>
                <input type="radio" name={id} value={o.value} checked={v === o.value} onChange={() => set(f.id, o.value)} className="sr-only" />
                <span className={s.radio} aria-hidden="true" />
                <span className={s.choiceText}>
                  {o.label}
                  {o.hint && <small>{o.hint}</small>}
                </span>
              </label>
            ))}
          </div>
        </Shell>
      )
    case 'multi': {
      const arr = Array.isArray(v) ? v : []
      return (
        <Shell field={f} error={error} showError={showError} asGroup>
          <div className={`${s.choices} ${s.checks}`}>
            {f.options.map((o) => (
              <label key={o.value} className={`${s.choice} ${arr.includes(o.value) ? s.on : ''} ${f.exclusive?.includes(o.value) ? s.exclusive : ''}`}>
                <input type="checkbox" checked={arr.includes(o.value)} onChange={() => toggle(f, o.value)} className="sr-only" />
                <span className={s.check} aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2 6.5l2.6 2.5L10 3.5" />
                  </svg>
                </span>
                <span className={s.choiceText}>
                  {o.label}
                  {o.hint && <small>{o.hint}</small>}
                </span>
              </label>
            ))}
          </div>
          {arr.length > 0 && <p className={`mono ${s.count}`} aria-live="polite">{arr.length} selecionado{arr.length > 1 ? 's' : ''}</p>}
        </Shell>
      )
    }
    case 'area': {
      const unit = answers[`${f.id}_unit`] as string | undefined
      const desc = describeArea(answers, f.id)
      return (
        <Shell field={f} error={error} showError={showError} asGroup>
          <div className={s.units} role="radiogroup" aria-label="Unidade de área">
            {AREA_UNITS.map((u) => (
              <label key={u.value} className={`${s.unit} ${unit === u.value ? s.on : ''}`}>
                <input type="radio" className="sr-only" name={`${id}-unit`} checked={unit === u.value} onChange={() => set(`${f.id}_unit`, u.value)} />
                {u.label}
                {u.short && <span className="mono"> {u.short}</span>}
              </label>
            ))}
          </div>
          {unit && unit !== 'desconhecida' && (
            <div className={s.affix}>
              <input
                className={`${s.input} ${s.big}`}
                inputMode="decimal"
                aria-label={`Área em ${AREA_UNITS.find((u) => u.value === unit)?.label.toLowerCase()}`}
                placeholder={unit === 'ha' ? 'Ex.: 12,5' : unit === 'm2' ? 'Ex.: 450' : 'Ex.: 1,2'}
                value={str}
                onChange={(e) => set(f.id, e.target.value.replace(/[^\d.,]/g, ''))}
                aria-invalid={invalid}
                aria-describedby={describedBy}
              />
              <span className="mono">{AREA_UNITS.find((u) => u.value === unit)?.short}</span>
            </div>
          )}
          {unit === 'desconhecida' && (
            <div className={s.choices} role="radiogroup" aria-label="Faixa aproximada">
              {AREA_RANGES.map((r) => (
                <label key={r.value} className={`${s.choice} ${answers[`${f.id}_range`] === r.value ? s.on : ''}`}>
                  <input type="radio" className="sr-only" name={`${id}-range`} checked={answers[`${f.id}_range`] === r.value} onChange={() => set(`${f.id}_range`, r.value)} />
                  <span className={s.radio} aria-hidden="true" />
                  <span className={s.choiceText}>{r.label}</span>
                </label>
              ))}
            </div>
          )}
          {desc && (
            <p className={`mono ${s.areaOut}`} aria-live="polite">
              <span>Resumo da área</span> {desc}
            </p>
          )}
        </Shell>
      )
    }
  }
}
