import { useEffect, useRef, useState } from 'react'
import type { Clip, Still } from '../../content/media'
import { useReducedMotion } from '../../lib/motion'
import { Picture } from '../ui/Picture'
import s from './LoopClip.module.css'

const DIP = 0.32 // seconds of dip-to-dark at each end of the loop

/**
 * "Living image": the still renders first; the short clip loads only near the
 * viewport, plays only while visible, and hides its loop seam with a brief dip.
 * Reduced motion or any playback failure leaves the still in place.
 */
export function LoopClip({ still, clip, sizes = '100vw', priority, className = '', rate = 1 }: { still: Still; clip: Clip; sizes?: string; priority?: boolean; className?: string; rate?: number }) {
  const reduced = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const dip = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (reduced || !box.current) return
    const el = box.current
    const loadIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '60% 0px' })
    const playIo = new IntersectionObserver(
      ([e]) => {
        const v = vid.current
        if (!v) return
        if (e.isIntersecting) v.play().catch(() => undefined)
        else v.pause()
      },
      { threshold: 0.15 },
    )
    loadIo.observe(el)
    playIo.observe(el)
    return () => {
      loadIo.disconnect()
      playIo.disconnect()
    }
  }, [reduced, near])

  useEffect(() => {
    const v = vid.current
    if (!v || !playing) return
    let raf = 0
    const tick = () => {
      const d = Number.isFinite(v.duration) ? Math.min(v.currentTime, v.duration - v.currentTime) : 1
      const running = !v.paused && v.readyState >= 3 && v.currentTime > 0
      if (dip.current) dip.current.style.opacity = String(running && d < DIP ? (1 - d / DIP) * 0.9 : 0)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  return (
    <div ref={box} className={`${s.clip} ${className}`}>
      <Picture still={still} sizes={sizes} priority={priority} />
      {!reduced && near && !failed && (
        <video
          ref={vid}
          className={s.video}
          style={{ opacity: playing ? 1 : 0 }}
          src={clip.src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onLoadedMetadata={(e) => (e.currentTarget.playbackRate = rate)}
          onError={() => setFailed(true)}
        />
      )}
      <div ref={dip} className={s.dip} aria-hidden="true" />
    </div>
  )
}
