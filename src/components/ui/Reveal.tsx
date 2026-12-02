import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'

/** Shutter reveal for large images: the frame opens upward while the picture settles from a slight zoom. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' })
        .fromTo(el.firstElementChild, { scale: 1.18 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0.1)
    }, el)
    return () => ctx.revert()
  }, [])
  return (
    // overflow clip: the inner zoom (scale 1.18) must never widen the page
    <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
      {children}
    </div>
  )
}
