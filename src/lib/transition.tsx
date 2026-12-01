import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, ScrollTrigger, ease } from './gsap'
import { prefersReducedMotion } from './motion'
import { useSmoothScroll } from './smooth-scroll'
import s from './transition.module.css'

type Go = (to: string) => void
const Ctx = createContext<Go>(() => undefined)

/**
 * One page-transition gesture for the whole site: a contour sheet rises,
 * the route changes underneath, the sheet lifts away.
 * `to` may be '/path', '#section' (home section) or '/path#section'.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const scroll = useSmoothScroll()
  const sheet = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const go = useCallback<Go>(
    (to) => {
      const [rawPath, hash] = to.split('#')
      const path = rawPath || '/'
      const samePage = path === location.pathname
      if (samePage) {
        if (hash) scroll.scrollTo(`#${hash}`)
        else scroll.scrollTo(0)
        return
      }
      if (busy.current) return
      const el = sheet.current
      const finish = () => {
        navigate(path, { state: hash ? { scrollTo: hash } : null })
      }
      if (!el || prefersReducedMotion()) {
        finish()
        if (!hash) window.scrollTo(0, 0)
        return
      }
      busy.current = true
      scroll.stop()
      gsap
        .timeline()
        .set(el, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)' })
        .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: ease.inOut })
        .add(() => {
          finish()
          if (!hash) {
            scroll.start()
            scroll.scrollTo(0, { immediate: true })
            window.scrollTo(0, 0)
          }
        })
        .to({}, { duration: 0.18 })
        .add(() => {
          scroll.start()
          ScrollTrigger.refresh()
        })
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: ease.inOut })
        .set(el, { visibility: 'hidden' })
        .add(() => (busy.current = false))
    },
    [location.pathname, navigate, scroll],
  )

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={sheet} className={s.sheet} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M0 ${20 + i * 5} C 30 ${10 + i * 5.4}, 60 ${30 + i * 4.6}, 100 ${14 + i * 5.2}`} />
          ))}
        </svg>
      </div>
    </Ctx.Provider>
  )
}

export const useGo = () => useContext(Ctx)
