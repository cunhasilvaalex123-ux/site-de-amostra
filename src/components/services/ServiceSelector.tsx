import { useRef, useState, type KeyboardEvent } from 'react'
import { guidance, services } from '../../content/services'
import { Link } from '../nav/Link'
import { ServiceVisual } from './ServiceVisual'
import s from './ServiceSelector.module.css'

/** Tabs (WAI-ARIA pattern) — each service explained before its configurator starts. */
export function ServiceSelector() {
  const [i, setI] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const sv = services[i]

  const onKey = (e: KeyboardEvent) => {
    const n = services.length
    const map: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next = i
    if (e.key in map) next = (i + map[e.key] + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setI(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className={s.sel}>
      <div role="tablist" aria-label="Serviços" aria-orientation="vertical" className={s.tabs} onKeyDown={onKey}>
        {services.map((x, k) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[k] = el
            }}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={k === i}
            aria-controls={`panel-${x.id}`}
            tabIndex={k === i ? 0 : -1}
            className={s.tab}
            onClick={() => setI(k)}
          >
            <span className="mono">{x.index}</span>
            <span className={`display ${s.tabName}`}>{x.name}</span>
            <span className={s.tabShort}>{x.short}</span>
          </button>
        ))}
        <Link to={`/servicos/${guidance.slug}`} className={s.unsure}>
          <span className="mono">?</span>
          <span>Não sei qual serviço é o certo para o meu projeto</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div role="tabpanel" id={`panel-${sv.id}`} aria-labelledby={`tab-${sv.id}`} className={s.panel}>
        <ServiceVisual service={sv} priority={i === 0} />
        <div className={s.detail} key={sv.id}>
          <p className={s.intro}>{sv.intro}</p>
          <dl className={s.facts}>
            {sv.facts.map((f) => (
              <div key={f.label}>
                <dt className="mono">{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          {sv.scopeNote && <p className={`mono ${s.scope}`}>{sv.scopeNote}</p>}
          <Link to={`/servicos/${sv.slug}`} className={s.start}>
            Iniciar configurador de {sv.name.toLowerCase()} →
          </Link>
        </div>
      </div>
    </div>
  )
}
