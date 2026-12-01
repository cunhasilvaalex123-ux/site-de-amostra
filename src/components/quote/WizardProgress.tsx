import s from './WizardProgress.module.css'

interface Props {
  labels: string[]
  current: number
  reached: number
  onGo: (i: number) => void
}

/** Progress drawn as a survey traverse: stations connected by a measured line. */
export function WizardProgress({ labels, current, reached, onGo }: Props) {
  const pct = labels.length > 1 ? (current / (labels.length - 1)) * 100 : 0
  return (
    <nav className={s.wrap} aria-label="Etapas do orçamento">
      <p className={`mono ${s.count}`}>
        Etapa <b>{String(current + 1).padStart(2, '0')}</b> de {String(labels.length).padStart(2, '0')}
      </p>
      <ol className={s.list} style={{ ['--pct' as string]: `${pct}%` }}>
        {labels.map((l, i) => {
          const state = i === current ? s.current : i <= reached ? s.done : ''
          return (
            <li key={l} className={state}>
              <button type="button" disabled={i > reached} onClick={() => onGo(i)} aria-current={i === current ? 'step' : undefined} aria-label={`Etapa ${i + 1}: ${l}${i > reached ? ' (ainda não disponível)' : ''}`}>
                <span className={s.station} aria-hidden="true" />
                <span className={s.label}>{l}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
