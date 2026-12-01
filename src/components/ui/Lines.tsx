import { createElement, useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'

interface Props {
  lines: string[]
  emphasis?: number
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  /** 'scroll' = reveal when entering viewport; boolean = controlled */
  play?: 'scroll' | boolean
  delay?: number
  id?: string
}

/**
 * Editorial headline with authored line breaks. Each line rises from a mask —
 * the single text-entrance gesture used across the site.
 */
export function Lines({ lines, emphasis, as = 'h2', className = '', play = 'scroll', delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const spans = el.querySelectorAll('.line-mask > span')
    if (play === 'scroll') {
      gsap.set(spans, { yPercent: 108 })
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(spans, { yPercent: 0, duration: 1.25, ease: ease.out, stagger: 0.09, delay }),
      })
      return () => st.kill()
    }
    const tw = gsap.to(spans, { yPercent: play ? 0 : 108, duration: play ? 1.2 : 0.6, ease: play ? ease.out : 'power2.in', stagger: play ? 0.08 : 0.03, delay: play ? delay : 0 })
    return () => {
      tw.kill()
    }
  }, [play, delay])

  return createElement(
    as,
    { ref, className, id, 'aria-label': lines.join(' ') },
    lines.map((l, i) => (
      <span className="line-mask" key={i} aria-hidden="true">
        <span>{i === emphasis ? <em>{l}</em> : l}</span>
      </span>
    )),
  )
}
