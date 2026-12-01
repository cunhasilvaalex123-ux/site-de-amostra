import { useLayoutEffect, useRef } from 'react'
import { Picture } from '../components/ui/Picture'
import { stills } from '../content/media'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import s from './Sections.module.css'

/**
 * Scroll-scrubbed reveal: a schematic site plan opens into the finished
 * building (1f31 @ 00:07:19). The linework fades as the photograph takes over.
 */
export function Implantation() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
      tl.fromTo('[data-win]', { clipPath: 'inset(30% 34% 30% 34%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
        .fromTo('[data-win] img', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)
        .fromTo('[data-plan] path, [data-plan] rect', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 0.35 }, 0)
        .to('[data-plan]', { autoAlpha: 0, ease: 'none', duration: 0.3 }, 0.55)
        .fromTo('[data-cap]', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.7)
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className={s.implant} aria-labelledby="impl-title">
      <div className={s.implantStage}>
        <svg data-plan className={s.plan} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect x="560" y="290" width="480" height="300" pathLength={1} />
          <path d="M560 400H1040M760 290V590M900 400V590" pathLength={1} />
          <path d="M800 590V900M760 590V900" pathLength={1} />
          <path d="M120 140H1480M120 760H1480M120 140V760M1480 140V760" pathLength={1} className={s.planSoft} />
          <path d="M560 250H1040M560 240V260M1040 240V260" pathLength={1} />
        </svg>
        <div data-win className={s.win}>
          <Picture still={stills.architectureDesert} sizes="100vw" />
        </div>
        <div data-cap className={s.implantCap}>
          <p className="mono">Implantação</p>
          <h2 id="impl-title" className={`display ${s.h2}`}>
            Do traço <em>ao lugar.</em>
          </h2>
          <p className={`mono ${s.caption}`}>Esquema de implantação ilustrativo · quadro do filme 1f31</p>
        </div>
      </div>
    </section>
  )
}
