import { useLayoutEffect, useRef } from 'react'
import type { ServiceDef } from '../../content/services/types'
import { Picture } from '../ui/Picture'
import { LoopClip } from '../media/LoopClip'
import { ContourField } from '../topo/ContourField'
import { gsap, ease } from '../../lib/gsap'
import { prefersReducedMotion } from '../../lib/motion'
import s from './ServiceVisual.module.css'

/** Service image + a discipline-specific technical overlay that draws itself in. */
export function ServiceVisual({ service, priority }: { service: ServiceDef; priority?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-img]', { clipPath: 'inset(0 0 100% 0)', scale: 1.08 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.3, ease: ease.inOut })
      gsap.fromTo('[data-ov] [data-d]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: ease.line, stagger: 0.05, delay: 0.5 })
      gsap.fromTo('[data-ov] [data-p]', { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.06, delay: 1.1, transformOrigin: 'center' })
    }, el)
    return () => ctx.revert()
  }, [service.id])

  return (
    <div ref={root} className={s.vis}>
      <div data-img className={s.img}>
        {service.clip ? (
          <LoopClip still={service.media} clip={service.clip} sizes="(max-width: 900px) 100vw, 55vw" priority={priority} />
        ) : (
          <Picture still={service.media} sizes="(max-width: 900px) 100vw, 55vw" priority={priority} />
        )}
      </div>
      <svg data-ov className={s.ov} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {service.preview === 'boundary' && (
          <>
            <polygon data-d pathLength={1} points="380,250 900,170 1230,330 1160,690 640,760 420,600" />
            {[[380, 250], [900, 170], [1230, 330], [1160, 690], [640, 760], [420, 600]].map(([x, y], i) => (
              <g key={i} data-p>
                <rect x={x - 9} y={y - 9} width="18" height="18" className={s.fill} />
                <text x={x + 18} y={y - 14}>V{i + 1}</text>
              </g>
            ))}
          </>
        )}
        {service.preview === 'architecture' && (
          <>
            <rect data-d pathLength={1} x="520" y="250" width="560" height="340" />
            <path data-d pathLength={1} d="M520 380H1080M760 250V590M900 380V590" />
            <path data-d pathLength={1} d="M520 210H1080M520 200V220M1080 200V220" />
          </>
        )}
        {service.preview === 'geo' && (
          <path data-d pathLength={1} d={Array.from({ length: 6 }, (_, i) => `${i ? 'L' : 'M'}${i % 2 ? 1400 : 200} ${200 + i * 100}L${i % 2 ? 200 : 1400} ${200 + i * 100}`).join('')} />
        )}
        {service.preview === 'brief' && (
          <>
            <circle data-d pathLength={1} cx="800" cy="450" r="90" />
            <path data-d pathLength={1} d="M800 320V400M800 500V580M670 450H750M850 450H930" />
          </>
        )}
      </svg>
      {service.preview === 'terrain' && <ContourField key={service.id} seed={17} levels={18} tone="ember" draw className={s.contours} />}
      <span className={`mono ${s.tag}`}>
        {service.index} · {service.name}
      </span>
    </div>
  )
}
