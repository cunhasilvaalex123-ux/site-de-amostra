import { useEffect, useRef, useState } from 'react'
import beforeSrc from './field/before.webp'
import afterSrc from './field/after.webp'

/**
 * Before / after: the aerial photo of the estate and the survey plan made from it, rendered from the same terrain
 * so every contour and boundary lands on its feature. Drag (or use the arrow keys) to move the split. When the
 * section arrives the scanner sweeps across on its own: all plan, all photo, then settles in the middle.
 */
export default function BeforeAfter() {
  const rootRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(100)
  const [shown, setShown] = useState(false)
  const [dragging, setDragging] = useState(false)
  const intro = useRef<number>(0)
  const touched = useRef(false)

  // The automatic sweep when the section is first seen
  useEffect(() => {
    const root = rootRef.current!
    const keys = [
      [0, 100],
      [900, 4],
      [1700, 96],
      [2500, 50]
    ]
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setShown(true)
        const t0 = performance.now() + 450
        const tick = (now: number) => {
          if (touched.current) return
          const t = now - t0
          if (t < 0) {
            intro.current = requestAnimationFrame(tick)
            return
          }
          let i = 0
          while (i < keys.length - 2 && t > keys[i + 1][0]) i++
          const [ta, va] = keys[i]
          const [tb, vb] = keys[i + 1]
          const k = Math.min(1, (t - ta) / (tb - ta))
          setSplit(va + (vb - va) * ease(k))
          if (t < keys[keys.length - 1][0]) intro.current = requestAnimationFrame(tick)
        }
        intro.current = requestAnimationFrame(tick)
      },
      { threshold: 0.45 }
    )
    io.observe(root.querySelector('[data-frame]')!)
    return () => {
      io.disconnect()
      cancelAnimationFrame(intro.current)
    }
  }, [])

  const fromEvent = (clientX: number) => {
    const r = frameRef.current!.getBoundingClientRect()
    setSplit(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }

  const onDown = (e: React.PointerEvent) => {
    touched.current = true
    cancelAnimationFrame(intro.current)
    setDragging(true)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    fromEvent(e.clientX)
  }

  return (
    <section ref={rootRef} data-shown={shown || undefined} className='gf-ba relative overflow-hidden bg-[#f5f1e8] px-4 py-24 text-[#141414] md:px-12 md:py-32'>
      <style>{BA_CSS}</style>
      <div className='mx-auto max-w-[1380px]'>
        <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
          <div>
            <p className='gf-ba-eyebrow'>Antes · Depois</p>
            <h2 className='gf-ba-title'>
              <span><span>Da foto aérea</span></span>
              <span><span>à planta <em>final.</em></span></span>
            </h2>
          </div>
          <p className='gf-ba-lead'>
            O mesmo terreno, ponto por ponto. Arraste a linha e veja cada curva de nível, cada marco e cada divisa nascerem em cima da foto.
          </p>
        </div>

        <div
          ref={frameRef}
          data-frame
          data-dragging={dragging || undefined}
          className='gf-ba-frame'
          onPointerDown={onDown}
          onPointerMove={e => dragging && fromEvent(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          role='slider'
          tabIndex={0}
          aria-label='Comparar foto aérea e planta'
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
          onKeyDown={e => {
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
            touched.current = true
            cancelAnimationFrame(intro.current)
            setSplit(s => Math.max(0, Math.min(100, s + (e.key === 'ArrowLeft' ? -5 : 5))))
            e.preventDefault()
          }}
          style={{ ['--split' as string]: `${split}%` }}
        >
          <img src={beforeSrc} alt='Foto aérea da Fazenda Boa Vista: pasto, lavouras, mata ciliar, o córrego e a estrada' className='gf-ba-img' draggable={false} />
          <div className='gf-ba-after'>
            <img src={afterSrc} alt='Planta planialtimétrica da Fazenda Boa Vista com curvas de nível, marcos e divisas' className='gf-ba-img' draggable={false} />
          </div>
          <div className='gf-ba-scan' />
          <div className='gf-ba-handle'>
            <span className='gf-ba-knob'>
              <svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round'>
                <path d='m9 6-6 6 6 6M15 6l6 6-6 6' />
              </svg>
            </span>
          </div>
          <span className='gf-ba-tag gf-ba-tag-l' style={{ opacity: split > 14 ? 1 : 0 }}>Depois<span className='hidden md:inline'> · Planta planialtimétrica</span></span>
          <span className='gf-ba-tag gf-ba-tag-r' style={{ opacity: split < 86 ? 1 : 0 }}>Antes<span className='hidden md:inline'> · Foto aérea</span></span>
        </div>
      </div>
    </section>
  )
}

const BA_CSS = `
.gf-ba-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#d65a24;opacity:0;transform:translateY(10px);transition:all .8s cubic-bezier(.16,1,.3,1)}
.gf-ba-title{margin-top:14px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;letter-spacing:-.03em;font-size:clamp(38px,6.6vw,104px);line-height:.9}
.gf-ba-title em{font-style:normal;color:#ff6a2b}
.gf-ba-title>span{display:block;overflow:hidden}
.gf-ba-title>span>span{display:inline-block;transform:translateY(115%) rotate(4deg);transform-origin:left bottom;transition:transform 1.15s cubic-bezier(.16,1,.3,1)}
.gf-ba-title>span:nth-child(2)>span{transition-delay:.1s}
.gf-ba-lead{max-width:380px;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.55;color:rgba(20,20,20,.72);opacity:0;transform:translateY(16px);transition:all 1s cubic-bezier(.16,1,.3,1) .25s}
.gf-ba[data-shown] .gf-ba-eyebrow,.gf-ba[data-shown] .gf-ba-lead{opacity:1;transform:none}
.gf-ba[data-shown] .gf-ba-title>span>span{transform:none}
.gf-ba-frame{position:relative;margin-top:48px;aspect-ratio:16/10;border-radius:28px;overflow:hidden;cursor:ew-resize;touch-action:pan-y;user-select:none;outline:none;box-shadow:0 50px 100px -40px rgba(40,30,20,.45);clip-path:inset(10% 6% 10% 6% round 28px);transform:scale(.96);transition:clip-path 1.4s cubic-bezier(.16,1,.3,1),transform 1.4s cubic-bezier(.16,1,.3,1)}
.gf-ba[data-shown] .gf-ba-frame{clip-path:inset(0 0 0 0 round 28px);transform:none}
.gf-ba-frame:focus-visible{box-shadow:0 0 0 3px #ff814d,0 50px 100px -40px rgba(40,30,20,.45)}
@media (max-width:767px){.gf-ba-frame{aspect-ratio:4/5;border-radius:20px}.gf-ba-img{object-position:42% 50%}}
.gf-ba-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.gf-ba-after{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--split)) 0 0)}
.gf-ba-scan{position:absolute;top:0;bottom:0;left:var(--split);width:140px;margin-left:-140px;background:linear-gradient(90deg,rgba(255,129,77,0),rgba(255,129,77,.28));mix-blend-mode:screen;pointer-events:none}
.gf-ba-handle{position:absolute;top:0;bottom:0;left:var(--split);width:3px;margin-left:-1.5px;background:#ff814d;box-shadow:0 0 24px 4px rgba(255,129,77,.75);pointer-events:none}
.gf-ba-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;display:grid;place-items:center;background:#ff814d;color:#141414;box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 0 8px rgba(255,129,77,.22);transition:transform .3s cubic-bezier(.16,1,.3,1)}
.gf-ba-frame[data-dragging] .gf-ba-knob{transform:scale(1.18)}
.gf-ba-knob::after{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(255,129,77,.7);animation:gf-ba-ping 1.8s cubic-bezier(.2,.7,.2,1) infinite}
@keyframes gf-ba-ping{from{transform:scale(1);opacity:1}to{transform:scale(1.7);opacity:0}}
.gf-ba-tag{position:absolute;top:18px;padding:7px 12px;border-radius:999px;font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;transition:opacity .3s;pointer-events:none}
.gf-ba-tag-l{left:18px;background:#141414;color:#f5f1e8}
.gf-ba-tag-r{right:18px;background:rgba(245,241,232,.92);color:#141414}
`
