import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * The service from first call to registry, as a survey traverse: a line is drawn down the page with the scroll,
 * a surveyor's mark rides its tip, and each station slams in from the side as the line reaches it, its number
 * filling with the brand orange.
 */

const STEPS = [
  { title: 'Visita técnica', text: 'Entendemos o terreno, a documentação e o que você precisa aprovar. Sem achismo: com mapa e matrícula na mão.', tag: '1 a 2 dias' },
  { title: 'Medição em campo', text: 'Estação total, GNSS RTK e drone. Cada marco implantado, conferido e fotografado.', tag: 'Precisão milimétrica' },
  { title: 'Processamento', text: 'Ajuste da poligonal, nuvem de pontos e modelo digital do terreno, conferidos duas vezes.', tag: 'Modelo 3D' },
  { title: 'Planta e memorial', text: 'Planta planialtimétrica, curvas de nível e memorial descritivo assinados, com ART.', tag: 'DWG · PDF · KML' },
  { title: 'Cartório e órgãos', text: 'Protocolo no SIGEF/INCRA, prefeitura e cartório. Acompanhamos até o registro sair.', tag: 'Até o registro' }
]

export default function Timeline() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Entrances are driven by the browser's own visibility observer, so they fire whatever the page height does
    // above (the scroll story and the 3D section settle their heights after load): content is never left hidden
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-on')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -18% 0px' }
    )
    root.querySelectorAll('.gf-tl-head, .gf-tl-step').forEach(el => io.observe(el))

    // The traverse line is drawn by the scroll; positions are re-measured whenever the page changes height
    const ctx = gsap.context(() => {
      if (reduced) return
      const trigger = { trigger: '.gf-tl-list', start: 'top 70%', end: 'bottom 65%', scrub: 0.6 }
      gsap.fromTo('.gf-tl-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: trigger })
      gsap.fromTo('.gf-tl-mark', { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: { ...trigger } })
    }, root)
    const ro = new ResizeObserver(() => ScrollTrigger.refresh())
    ro.observe(document.body)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={rootRef} className='gf-tl relative overflow-hidden bg-[#141414] px-5 py-24 text-[#f2ede4] md:px-12 md:py-36'>
      <style>{TL_CSS}</style>
      <div className='mx-auto max-w-[1240px]'>
        <p className='gf-tl-eyebrow'>Como trabalhamos</p>
        <h2 className='gf-tl-head'>
          <span><span>Do primeiro contato</span></span>
          <span><span className='text-[#ff814d]'>ao registro.</span></span>
        </h2>

        <div className='gf-tl-list relative mt-20 md:mt-28'>
          <div className='gf-tl-line'>
            <i />
          </div>
          <div className='gf-tl-mark'>
            <span />
          </div>
          {STEPS.map((s, i) => (
            <article key={s.title} className='gf-tl-step'>
              <div className='gf-tl-num'>{String(i + 1).padStart(2, '0')}</div>
              <div className='gf-tl-body'>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <span className='gf-tl-tag'>{s.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const TL_CSS = `
.gf-tl-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#ff814d}
.gf-tl-head{margin-top:14px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;letter-spacing:-.03em;font-size:clamp(38px,6.6vw,104px);line-height:.9}
.gf-tl-head>span{display:block;overflow:hidden}
.gf-tl-head>span>span{display:inline-block;transform:translateY(115%) skewY(7deg);transition:transform 1.1s cubic-bezier(.16,1,.3,1)}
.gf-tl-head>span:nth-child(2)>span{transition-delay:.1s}
.gf-tl-head.is-on>span>span{transform:none}
.gf-tl-num{opacity:0;transform:translateX(-40%) scale(.6)}
.gf-tl-body{opacity:0;transform:translateX(160px) skewX(-14deg);clip-path:inset(0 100% 0 0)}
.gf-tl-tag{opacity:0;transform:translateY(20px) rotate(-6deg)}
.gf-tl-step .gf-tl-num{transition:opacity .5s ease,transform .9s cubic-bezier(.34,1.56,.64,1),color .6s ease .3s,-webkit-text-stroke-color .6s ease .3s}
.gf-tl-step .gf-tl-body{transition:opacity .6s ease .05s,transform 1s cubic-bezier(.16,1,.3,1) .05s,clip-path 1s cubic-bezier(.16,1,.3,1) .05s}
.gf-tl-step .gf-tl-tag{transition:opacity .5s ease .35s,transform .7s cubic-bezier(.34,1.56,.64,1) .35s}
.gf-tl-step.is-on .gf-tl-num,.gf-tl-step.is-on .gf-tl-body,.gf-tl-step.is-on .gf-tl-tag{opacity:1;transform:none;clip-path:inset(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.gf-tl-line i{transform:scaleY(1)}.gf-tl-mark{display:none}}
.gf-tl-line{position:absolute;left:30px;top:0;bottom:0;width:2px;background:rgba(242,237,228,.1)}
@media (min-width:768px){.gf-tl-line{left:78px}}
.gf-tl-line i{position:absolute;inset:0;background:linear-gradient(#ff814d,#ffb08a);transform-origin:top;transform:scaleY(0)}
.gf-tl-mark{position:absolute;left:30px;width:0;height:0;z-index:2}
@media (min-width:768px){.gf-tl-mark{left:78px}}
.gf-tl-mark span{position:absolute;left:1px;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid #ff814d;background:#141414;box-shadow:0 0 0 6px rgba(255,129,77,.18),0 0 30px rgba(255,129,77,.6)}
.gf-tl-mark span::before,.gf-tl-mark span::after{content:"";position:absolute;background:#ff814d}
.gf-tl-mark span::before{left:50%;top:-8px;bottom:-8px;width:2px;margin-left:-1px}
.gf-tl-mark span::after{top:50%;left:-8px;right:-8px;height:2px;margin-top:-1px}
.gf-tl-step{position:relative;display:grid;grid-template-columns:60px 1fr;gap:18px 22px;align-items:start;padding:34px 0 46px}
@media (min-width:768px){.gf-tl-step{grid-template-columns:156px 1fr auto;gap:40px;padding:48px 0 64px}}
.gf-tl-step+.gf-tl-step{border-top:1px solid rgba(242,237,228,.08)}
.gf-tl-num{position:relative;z-index:1;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;font-size:clamp(44px,7vw,110px);line-height:.85;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px rgba(242,237,228,.35);background:#141414;padding-bottom:6px}
.gf-tl-step.is-on .gf-tl-num{color:#ff814d;-webkit-text-stroke-color:#ff814d}
.gf-tl-body h3{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:112%;text-transform:uppercase;letter-spacing:-.02em;font-size:clamp(24px,3vw,42px);line-height:1}
.gf-tl-body p{margin-top:14px;max-width:520px;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.6;color:rgba(242,237,228,.68)}
.gf-tl-tag{grid-column:2;justify-self:start;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,129,77,.5);color:#ff814d;font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap}
@media (min-width:768px){.gf-tl-tag{grid-column:3;margin-top:8px}}
`
