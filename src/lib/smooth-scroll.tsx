import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { useReducedMotion } from './motion'

interface ScrollApi {
  /** Scroll to an element id, selector or pixel offset. Works with or without Lenis. */
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void
  stop: () => void
  start: () => void
}

const Ctx = createContext<ScrollApi | null>(null)

/**
 * The ONLY Lenis instance in the app. Driven by GSAP's ticker so Lenis and
 * ScrollTrigger share one rAF loop. Disabled under prefers-reduced-motion
 * (native scrolling is used instead). Touch devices keep native scrolling
 * (Lenis' default syncTouch=false).
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const [api] = useState<ScrollApi>(() => ({
    scrollTo(target, opts = {}) {
      const el: HTMLElement | null =
        typeof target === 'string'
          ? document.querySelector<HTMLElement>(target.startsWith('#') || target.startsWith('.') ? target : `#${target}`)
          : typeof target === 'number'
            ? null
            : target
      // Resolve to an absolute pixel offset ourselves: consistent whether the page
      // was last moved by Lenis, by the browser (focus, autofill) or by a link.
      const y = typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0) : 0
      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(Math.max(0, y), {
          immediate: opts.immediate,
          duration: 1.6,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
          force: true,
        })
        return
      }
      window.scrollTo({ top: Math.max(0, y), behavior: opts.immediate || reduced ? 'auto' : 'smooth' })
    },
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
  }))

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: false })
    lenisRef.current = lenis
    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    document.documentElement.classList.add('lenis-on')
    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove('lenis-on')
    }
  }, [reduced])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useSmoothScroll() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider')
  return v
}
