import { useEffect, useRef, useState } from 'react'

/**
 * Numbers: on the brand orange, each figure rolls into place digit by digit like an odometer, with an overshoot,
 * while a band of services races across the top and leans into the direction of the scroll.
 */

type Stat = { value: string; unit: string; label: string }

const STATS: Stat[] = [
  { value: '1.200', unit: 'ha', label: 'Hectares medidos em campo' },
  { value: '±8', unit: 'mm', label: 'De precisão linear por ponto' },
  { value: '340', unit: '+', label: 'Plantas e memoriais entregues' },
  { value: '100', unit: '%', label: 'Dos trabalhos com ART registrada' }
]

const SERVICES = ['Levantamento planialtimétrico', 'Georreferenciamento', 'Locação de obras', 'Mapeamento com drone', 'Curvas de nível', 'Usucapião', 'Desmembramento', 'Scanner 3D']

const Odometer = ({ value, run, delay }: { value: string; run: boolean; delay: number }) => (
  <span className='gf-st-odo' aria-label={value}>
    {value.split('').map((ch, i) =>
      /\d/.test(ch) ? (
        <span key={i} className='gf-st-col' aria-hidden>
          <span
            className='gf-st-reel'
            style={{
              transform: run ? `translateY(-${(Number(ch) + 10) * 5}%)` : 'translateY(0)',
              transitionDelay: `${delay + i * 0.09}s`
            }}
          >
            {Array.from({ length: 20 }, (_, d) => (
              <span key={d}>{d % 10}</span>
            ))}
          </span>
        </span>
      ) : (
        <span key={i} className='gf-st-sym' aria-hidden style={{ transitionDelay: `${delay}s` }}>
          {ch}
        </span>
      )
    )}
  </span>
)

export default function Stats() {
  const rootRef = useRef<HTMLElement>(null)
  const bandRef = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)

  useEffect(() => {
    const root = rootRef.current!
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    io.observe(root)

    // The band runs on its own and is thrown faster, and leaning, by the scroll
    const band = bandRef.current!
    let x = 0
    let v = 0
    let lastY = window.scrollY
    let raf = 0
    let visible = false
    const vis = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    vis.observe(band)
    function tick() {
      raf = 0
      const y = window.scrollY
      v += (y - lastY) * 0.06
      lastY = y
      v *= 0.9
      x -= 1.2 + Math.abs(v) * 1.4
      const half = band.scrollWidth / 2
      if (-x > half) x += half
      band.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-14, Math.min(14, -v * 1.6))}deg)`
      if (visible) raf = requestAnimationFrame(tick)
    }
    return () => {
      io.disconnect()
      vis.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={rootRef} data-run={run || undefined} className='gf-st relative overflow-hidden bg-[#ff814d] text-[#141414]'>
      <style>{ST_CSS}</style>
      <div className='overflow-hidden border-y-2 border-[#141414] bg-[#141414] py-4'>
        <div ref={bandRef} className='gf-st-band'>
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span key={i}>
              {s}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className='mx-auto max-w-[1380px] px-5 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28'>
        <div className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
          <h2 className='gf-st-title'>
            <span><span>Números que</span></span>
            <span><span>sustentam obras.</span></span>
          </h2>
          <p className='gf-st-lead'>Cada ponto medido vira segurança para quem constrói, compra, divide ou regulariza um terreno.</p>
        </div>

        <div className='mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border-2 border-[#141414] bg-[#141414] sm:grid-cols-2 lg:grid-cols-4'>
          {STATS.map((s, i) => (
            <div key={s.label} className='gf-st-card' style={{ transitionDelay: `${0.1 + i * 0.12}s` }}>
              <div className='gf-st-num'>
                <Odometer value={s.value} run={run} delay={0.25 + i * 0.16} />
                <span className='gf-st-unit'>{s.unit}</span>
              </div>
              <p className='gf-st-label'>{s.label}</p>
              <span className='gf-st-idx'>{String(i + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ST_CSS = `
.gf-st-band{display:flex;width:max-content;will-change:transform;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;font-size:clamp(22px,3vw,40px);letter-spacing:-.01em;color:#f5f1e8;white-space:nowrap}
.gf-st-band span{display:inline-flex;align-items:center;gap:28px;padding-right:28px}
.gf-st-band i{font-style:normal;color:#ff814d;font-size:.7em}
.gf-st-title{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;letter-spacing:-.03em;font-size:clamp(40px,7vw,112px);line-height:.88}
.gf-st-title>span{display:block;overflow:hidden}
.gf-st-title>span>span{display:inline-block;transform:translateY(110%);transition:transform 1s cubic-bezier(.16,1,.3,1)}
.gf-st-title>span:nth-child(2)>span{transition-delay:.1s}
.gf-st-lead{max-width:360px;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.5;opacity:0;transform:translateY(14px);transition:all .9s cubic-bezier(.16,1,.3,1) .3s}
.gf-st[data-run] .gf-st-title>span>span{transform:none}
.gf-st[data-run] .gf-st-lead{opacity:1;transform:none}
.gf-st-card{position:relative;background:#ff814d;padding:28px 24px 30px;min-height:250px;display:flex;flex-direction:column;justify-content:space-between;transform:translateY(60px);opacity:0;transition:transform 1s cubic-bezier(.16,1,.3,1),opacity .6s ease,background .3s}
.gf-st[data-run] .gf-st-card{transform:none;opacity:1}
.gf-st-card:hover{background:#141414;color:#ff814d}
.gf-st-num{display:flex;align-items:flex-start;gap:6px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;letter-spacing:-.04em;font-size:clamp(60px,5.4vw,96px);line-height:1}
.gf-st-odo{display:inline-flex}
.gf-st-col{display:inline-block;height:1em;overflow:hidden}
.gf-st-reel{display:flex;flex-direction:column;transition:transform 2.2s cubic-bezier(.22,1.25,.36,1)}
.gf-st-reel span{height:1em;line-height:1}
.gf-st-sym{display:inline-block;opacity:0;transform:scale(.4);transition:all .6s cubic-bezier(.34,1.56,.64,1)}
.gf-st[data-run] .gf-st-sym{opacity:1;transform:none}
.gf-st-unit{margin-top:.12em;font-size:.32em;letter-spacing:0}
.gf-st-label{margin-top:22px;font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;max-width:220px}
.gf-st-idx{position:absolute;right:20px;top:22px;font-family:'Geist Mono',monospace;font-size:11px;opacity:.6}
`
