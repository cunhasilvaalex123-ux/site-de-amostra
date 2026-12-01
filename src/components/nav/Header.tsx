import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../../config/company'
import { destinations } from '../../content/scenes'
import { useActiveDestination } from '../../lib/useActiveDestination'
import { Link } from './Link'
import { MapMenu } from './MapMenu'
import s from './Header.module.css'

export function Header() {
  const active = useActiveDestination()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const current = destinations.find((d) => d.id === active)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header className={`${s.header} ${scrolled ? s.scrolled : ''}`}>
        <Link to="/" className={s.brand} aria-label={`${company.name} — início`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={s.mark}>
            <circle cx="12" cy="12" r="10.5" />
            <circle cx="12" cy="12" r="6.5" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 0v5M12 19v5M0 12h5M19 12h5" />
          </svg>
          <span>{company.name}</span>
        </Link>

        <div className={s.locator} aria-live="polite">
          <span className="mono muted">Você está em</span>
          <span key={current?.id ?? 'none'} className={`mono ${s.where}`}>
            {current ? (
              <>
                <b>{current.index}</b> {current.label}
              </>
            ) : (
              '—'
            )}
          </span>
        </div>

        <nav className={s.actions} aria-label="Principal">
          <Link to="/servicos" className={s.cta}>
            Orçamento
          </Link>
          <button ref={btn} className={s.menuBtn} aria-expanded={open} aria-controls="map-menu" onClick={() => setOpen((v) => !v)}>
            <span className={s.menuIcon} aria-hidden="true">
              <i />
              <i />
            </span>
            <span>{open ? 'Fechar' : 'Mapa'}</span>
          </button>
        </nav>
      </header>
      <MapMenu
        open={open}
        active={active}
        onClose={() => {
          setOpen(false)
          btn.current?.focus()
        }}
      />
    </>
  )
}
