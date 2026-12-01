import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../../lib/gsap'
import s from './Altimeter.module.css'

/** Vertical scroll-progress scale on the right edge, read like an elevation staff. */
export function Altimeter() {
  const marker = useRef<HTMLDivElement>(null)
  const value = useRef<HTMLSpanElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        marker.current!.style.setProperty('--p', String(self.progress))
        if (value.current) value.current.textContent = String(Math.round(self.progress * 100)).padStart(3, '0')
      },
    })
    return () => st.kill()
  }, [pathname])

  return (
    <div className={s.alt} aria-hidden="true">
      <div className={s.scale}>
        {Array.from({ length: 21 }, (_, i) => (
          <i key={i} className={i % 5 === 0 ? s.major : undefined} />
        ))}
      </div>
      <div ref={marker} className={s.marker}>
        <span ref={value} className="mono">
          000
        </span>
      </div>
    </div>
  )
}
