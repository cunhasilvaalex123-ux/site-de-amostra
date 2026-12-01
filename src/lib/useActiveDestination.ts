import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

/** Tracks which [data-dest] region crosses the viewport's centre line. */
export function useActiveDestination() {
  const { pathname } = useLocation()
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    let io: IntersectionObserver | null = null
    const t = window.setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-dest]'))
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setActive(e.target.getAttribute('data-dest'))
        },
        { rootMargin: '-50% 0px -50% 0px' },
      )
      els.forEach((el) => io!.observe(el))
    }, 120)
    return () => {
      window.clearTimeout(t)
      io?.disconnect()
    }
  }, [pathname])
  return active
}
