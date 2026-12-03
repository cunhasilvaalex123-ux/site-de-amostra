import { useEffect, useRef, useState } from 'react'
import { createNoise3D } from 'simplex-noise'

/**
 * GEOFORMA closing section: a fluid of particles that flows along the contour lines of a slowly moving terrain.
 * Each particle moves across the slope (perpendicular to the height gradient), so the trails draw the isolines
 * the way a surveyor would; the pointer is a hill pushed into that terrain, and the flow bends around it and is
 * stirred by its movement. Canvas 2D, so it runs on any device. It loops for as long as the section is on screen
 * (slower under reduced motion, never frozen) and pauses only once it is scrolled away.
 */

type Props = {
  eyebrow: string
  lines: string[]
  accent: number // which line is set in the accent colour
  caption: string
}

const BG = [20, 20, 20]
const PALETTE = ['#ff814d', '#ffb08a', '#f2ede4', '#8fb3c9']

export default function ContourFlow({ eyebrow, lines, accent, caption }: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = rootRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d', { alpha: false })!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const noise = createNoise3D(() => 0.42)

    let w = 0
    let h = 0
    let dpr = 1
    let px: Float32Array, py: Float32Array, life: Float32Array, band: Uint8Array
    let count = 0
    let raf = 0
    let visible = false
    let t = 0
    let last = 0

    // The pointer is a hill pushed into the terrain; its motion stirs the flow
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, k: 0, target: 0 }

    const SCALE = 0.0013
    const height = (x: number, y: number) => {
      const n = noise(x * SCALE, y * SCALE, t * 0.06) + 0.5 * noise(x * SCALE * 2.1 + 7, y * SCALE * 2.1, t * 0.09)
      const dx = x - pointer.x
      const dy = y - pointer.y
      const r = Math.min(w, h) * 0.16 + 60
      return n + pointer.k * 1.6 * Math.exp(-(dx * dx + dy * dy) / (r * r))
    }

    const spawn = (i: number) => {
      px[i] = Math.random() * w
      py[i] = Math.random() * h
      life[i] = 60 + Math.random() * 220
      const v = height(px[i], py[i])
      band[i] = v > 0.55 ? 0 : v > 0.1 ? 1 : v > -0.45 ? 2 : 3
    }

    const resize = () => {
      const r = root.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = `rgb(${BG.join(',')})`
      ctx.fillRect(0, 0, w, h)
      count = Math.round(Math.min(5200, Math.max(1400, (w * h) / 260)))
      px = new Float32Array(count)
      py = new Float32Array(count)
      life = new Float32Array(count)
      band = new Uint8Array(count)
      for (let i = 0; i < count; i++) spawn(i)
    }

    const step = (dt: number) => {
      t += dt
      pointer.k += (pointer.target - pointer.k) * Math.min(1, dt * 4)
      pointer.vx *= 0.9
      pointer.vy *= 0.9

      // Trails: the previous frame fades into the background instead of being cleared
      ctx.fillStyle = `rgba(${BG.join(',')},0.07)`
      ctx.fillRect(0, 0, w, h)
      ctx.lineWidth = 1.1
      ctx.lineCap = 'round'

      const e = 1.5
      // A calmer drift when the visitor asked for reduced motion, but the field never stops while it is on screen
      const speed = 70 * Math.min(dt, 0.05) * 60 * (reduced ? 0.45 : 1)
      const reach = Math.min(w, h) * 0.22 + 80

      for (let b = 0; b < 4; b++) {
        ctx.strokeStyle = PALETTE[b]
        ctx.globalAlpha = b === 0 ? 0.85 : b === 3 ? 0.55 : 0.7
        ctx.beginPath()
        for (let i = 0; i < count; i++) {
          if (band[i] !== b) continue
          const x = px[i]
          const y = py[i]
          const gx = (height(x + e, y) - height(x - e, y)) / (2 * e)
          const gy = (height(x, y + e) - height(x, y - e)) / (2 * e)
          const g = Math.hypot(gx, gy) + 1e-6
          // Along the contour: perpendicular to the gradient
          let vx = (-gy / g) * speed * 0.016
          let vy = (gx / g) * speed * 0.016
          const dx = x - pointer.x
          const dy = y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < reach * reach) {
            const f = 1 - Math.sqrt(d2) / reach
            vx += pointer.vx * f * 0.35
            vy += pointer.vy * f * 0.35
          }
          const nx = x + vx
          const ny = y + vy
          ctx.moveTo(x, y)
          ctx.lineTo(nx, ny)
          px[i] = nx
          py[i] = ny
          life[i] -= 1
          if (life[i] <= 0 || nx < -10 || ny < -10 || nx > w + 10 || ny > h + 10) spawn(i)
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const frame = (now: number) => {
      raf = 0
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016
      last = now
      step(dt)
      if (visible) raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (raf) return
      last = 0
      raf = requestAnimationFrame(frame)
    }

    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    // The field is pre-drawn, so the section never opens on an empty canvas
    const warm = () => {
      for (let k = 0; k < 90; k++) step(0.016)
    }

    // Backup for embedded viewers where the observer is late or never fires: measure on scroll as well
    const check = () => {
      const r = root.getBoundingClientRect()
      const on = r.bottom > 0 && r.top < window.innerHeight
      if (on === visible) return
      visible = on
      if (on) {
        setShown(true)
        start()
      } else stop()
    }

    // Watchdog: if the browser dropped the loop (tab switch, webview pause), pick it up again
    const watchdog = window.setInterval(() => {
      check()
      if (visible && !raf) start()
    }, 1000)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) {
          setShown(true)
          start()
        } else stop()
      },
      { threshold: 0.12 }
    )

    const move = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (pointer.x > -9000) {
        pointer.vx = pointer.vx * 0.5 + (x - pointer.x) * 0.5
        pointer.vy = pointer.vy * 0.5 + (y - pointer.y) * 0.5
      }
      pointer.x = x
      pointer.y = y
      pointer.target = 1
    }
    const leave = () => {
      pointer.target = 0
    }

    resize()
    warm()
    io.observe(root)
    window.addEventListener('scroll', check, { passive: true })
    check()
    const ro = new ResizeObserver(() => {
      resize()
      warm()
    })
    ro.observe(root)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerdown', move)
    root.addEventListener('pointerleave', leave)
    root.addEventListener('pointercancel', leave)

    return () => {
      stop()
      window.clearInterval(watchdog)
      window.removeEventListener('scroll', check)
      io.disconnect()
      ro.disconnect()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerdown', move)
      root.removeEventListener('pointerleave', leave)
      root.removeEventListener('pointercancel', leave)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      data-shown={shown || undefined}
      className='gf-flow relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#141414] px-6 py-24 text-[#f2ede4]'
      style={{ touchAction: 'pan-y' }}
    >
      <style>{FLOW_CSS}</style>
      <canvas ref={canvasRef} aria-hidden className='absolute inset-0 -z-10 h-full w-full' />
      <div aria-hidden className='gf-flow-vignette pointer-events-none absolute inset-0 -z-10' />
      <div className='pointer-events-none relative mx-auto max-w-[1240px] text-center'>
        <p className='gf-flow-eyebrow'>{eyebrow}</p>
        <h2 className='gf-flow-title'>
          {lines.map((line, i) => (
            <span key={line} className='gf-flow-line' style={{ ['--i' as string]: i }}>
              <span className={i === accent ? 'gf-flow-accent' : undefined}>{line}</span>
            </span>
          ))}
        </h2>
        <p className='gf-flow-caption' style={{ ['--i' as string]: lines.length }}>
          {caption}
        </p>
      </div>
    </section>
  )
}

const FLOW_CSS = `
.gf-flow-vignette{background:radial-gradient(ellipse 70% 60% at 50% 50%,rgba(20,20,20,.72),rgba(20,20,20,.25) 60%,rgba(20,20,20,0) 100%)}
.gf-flow-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#ff814d;margin-bottom:28px;opacity:0;transform:translateY(12px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
.gf-flow-title{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:112%;text-transform:uppercase;letter-spacing:-.02em;font-size:clamp(30px,6.1vw,96px);line-height:.95}
.gf-flow-line{display:block;overflow:hidden;padding:.04em 0}
.gf-flow-line>span{display:inline-block;transform:translateY(105%);filter:blur(10px);opacity:0;transition:transform 1.1s cubic-bezier(.16,1,.3,1),filter 1.1s ease,opacity .8s ease;transition-delay:calc(.25s + var(--i) * .16s)}
.gf-flow-accent{color:#ff814d}
.gf-flow-caption{margin:34px auto 0;max-width:560px;font-family:Inter,system-ui,sans-serif;font-size:clamp(15px,1.4vw,18px);line-height:1.55;color:rgba(242,237,228,.72);opacity:0;transform:translateY(14px);transition:opacity 1s ease,transform 1s cubic-bezier(.2,.7,.2,1);transition-delay:calc(.35s + var(--i) * .16s)}
.gf-flow[data-shown] .gf-flow-eyebrow,.gf-flow[data-shown] .gf-flow-caption{opacity:1;transform:none}
.gf-flow[data-shown] .gf-flow-line>span{transform:none;filter:none;opacity:1}
@media (prefers-reduced-motion:reduce){.gf-flow-eyebrow,.gf-flow-caption,.gf-flow-line>span{transition:none}}
`
