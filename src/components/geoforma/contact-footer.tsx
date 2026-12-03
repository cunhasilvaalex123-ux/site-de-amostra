import { useEffect, useRef, useState } from 'react'

/**
 * Contact and footer: the question slams in letter by letter, the WhatsApp button pulls toward the cursor and
 * opens a chat with a ready message, and a line of the services runs along the bottom.
 */

const PHONE = '5533998433621'
const PHONE_LABEL = '+55 33 99843-3621'
const WA = `https://wa.me/${PHONE}?text=${encodeURIComponent('Olá! Vim pelo site da GEOFORMA e quero um orçamento de levantamento.')}`

const Letters = ({ text, start }: { text: string; start: number }) => {
  let n = 0
  // Letters animate one by one, but a word never breaks across lines
  return (
    <>
      {text.split(' ').map((word, w) => (
        <span key={w} className='inline-block whitespace-nowrap'>
          {word.split('').map((ch, i) => (
            <span key={i} className='gf-cf-ch' style={{ transitionDelay: `${start + n++ * 0.035}s` }}>
              {ch}
            </span>
          ))}
          {w < text.split(' ').length - 1 && <span className='gf-cf-ch'>{'\u00a0'}</span>}
        </span>
      ))}
    </>
  )
}

export default function ContactFooter() {
  const rootRef = useRef<HTMLElement>(null)
  const btnRef = useRef<HTMLAnchorElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const root = rootRef.current!
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(root)

    // Magnetic button: within reach it leans toward the cursor, its label a little further
    const btn = btnRef.current!
    const label = btn.querySelector<HTMLElement>('[data-label]')!
    let raf = 0
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    const loop = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      btn.style.transform = `translate(${x}px, ${y}px)`
      label.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = btn.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const reach = Math.max(r.width, r.height) * 1.1
      const inside = Math.hypot(dx, dy) < reach
      tx = inside ? dx * 0.4 : 0
      ty = inside ? dy * 0.4 : 0
      if (!raf) raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <footer ref={rootRef} data-shown={shown || undefined} className='gf-cf relative overflow-hidden bg-[#0b0b0b] text-[#f2ede4]'>
      <style>{CF_CSS}</style>
      <div className='gf-cf-glow' aria-hidden />
      <div className='relative mx-auto max-w-[1380px] px-5 pb-10 pt-28 md:px-12 md:pt-40'>
        <p className='gf-cf-eyebrow'>Orçamento sem compromisso</p>
        <h2 className='gf-cf-title' aria-label='Vamos medir o seu terreno?'>
          <span className='block' aria-hidden>
            <Letters text='Vamos medir' start={0.1} />
          </span>
          <span className='block text-[#ff814d]' aria-hidden>
            <Letters text='o seu terreno?' start={0.5} />
          </span>
        </h2>

        <div className='mt-14 flex flex-col items-start gap-10 md:mt-20 md:flex-row md:items-center md:justify-between'>
          <a ref={btnRef} href={WA} target='_blank' rel='noopener noreferrer' className='gf-cf-btn'>
            <span data-label className='relative z-[1] flex items-center gap-3'>
              <svg viewBox='0 0 24 24' width='26' height='26' fill='currentColor' aria-hidden>
                <path d='M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z' />
              </svg>
              Chamar no WhatsApp
            </span>
          </a>
          <div className='gf-cf-contact'>
            <span>Atendimento direto</span>
            <a href={WA} target='_blank' rel='noopener noreferrer'>
              {PHONE_LABEL}
            </a>
            <small>Fale direto com a equipe técnica</small>
          </div>
        </div>

        <div className='gf-cf-bottom'>
          <a href='#' className='gf-cf-logo'>
            GEOFORMA<span>.</span>
          </a>
          <nav>
            <a href='#servicos'>Serviços</a>
            <a href='#projetos'>Projetos</a>
            <a href='#sobre'>Sobre</a>
            <a href={WA} target='_blank' rel='noopener noreferrer'>Contato</a>
          </nav>
          <button type='button' className='gf-cf-top' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Voltar ao topo ↑
          </button>
        </div>
        <p className='gf-cf-legal'>© 2026 GEOFORMA · Topografia, agrimensura e geotecnologia. Todos os direitos reservados.</p>
      </div>
      <div className='gf-cf-giant' aria-hidden>
        GEOFORMA
      </div>
    </footer>
  )
}

const CF_CSS = `
.gf-cf-glow{position:absolute;left:50%;top:-30%;width:120vw;height:90vh;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(255,129,77,.22),rgba(255,129,77,0));pointer-events:none;animation:gf-cf-breathe 6s ease-in-out infinite}
@keyframes gf-cf-breathe{50%{opacity:.55;transform:translateX(-50%) scale(1.08)}}
.gf-cf-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#ff814d}
.gf-cf-title{margin-top:16px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:118%;text-transform:uppercase;letter-spacing:-.035em;font-size:clamp(40px,8.2vw,140px);line-height:.88}
.gf-cf-ch{display:inline-block;opacity:0;transform:translateY(80%) rotate(14deg) scale(.6);filter:blur(8px);transition:transform .9s cubic-bezier(.34,1.56,.64,1),opacity .5s ease,filter .6s ease}
.gf-cf[data-shown] .gf-cf-ch{opacity:1;transform:none;filter:none}
.gf-cf-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;height:96px;padding:0 42px;border-radius:999px;background:#ff814d;color:#141414;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-size:clamp(18px,2vw,24px);text-transform:uppercase;letter-spacing:-.01em;text-decoration:none;overflow:hidden;will-change:transform;box-shadow:0 20px 60px -20px rgba(255,129,77,.8)}
.gf-cf-btn::before{content:"";position:absolute;inset:0;border-radius:inherit;background:#f2ede4;transform:translateY(101%);transition:transform .5s cubic-bezier(.16,1,.3,1)}
.gf-cf-btn:hover::before{transform:none}
.gf-cf-btn::after{content:"";position:absolute;inset:-6px;border-radius:inherit;border:2px solid #ff814d;animation:gf-cf-ping 2.2s cubic-bezier(.2,.7,.2,1) infinite;pointer-events:none}
@keyframes gf-cf-ping{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.25)}}
.gf-cf-contact{display:flex;flex-direction:column;gap:6px;font-family:'Geist Mono',ui-monospace,monospace}
.gf-cf-contact span{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:rgba(242,237,228,.5)}
.gf-cf-contact a{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-size:clamp(26px,3vw,40px);letter-spacing:-.02em;color:#f2ede4;text-decoration:none;transition:color .25s}
.gf-cf-contact a:hover{color:#ff814d}
.gf-cf-contact small{font-size:12px;color:rgba(242,237,228,.5)}
.gf-cf-bottom{margin-top:110px;padding-top:28px;border-top:1px solid rgba(242,237,228,.12);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px}
.gf-cf-logo{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:112%;font-size:22px;color:#f2ede4;text-decoration:none}
.gf-cf-logo span{color:#ff814d}
.gf-cf-bottom nav{display:flex;flex-wrap:wrap;gap:22px;font-family:'Geist Mono',monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase}
.gf-cf-bottom nav a{color:rgba(242,237,228,.65);text-decoration:none;transition:color .2s}
.gf-cf-bottom nav a:hover{color:#ff814d}
.gf-cf-top{font-family:'Geist Mono',monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#f2ede4;background:none;border:1px solid rgba(242,237,228,.25);border-radius:999px;padding:10px 16px;cursor:pointer;transition:all .25s}
.gf-cf-top:hover{background:#f2ede4;color:#141414}
.gf-cf-legal{margin-top:22px;font-family:Inter,system-ui,sans-serif;font-size:12px;color:rgba(242,237,228,.4)}
.gf-cf-giant{position:relative;margin-top:10px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:125%;font-size:21.5vw;line-height:.75;letter-spacing:-.05em;text-align:center;color:transparent;-webkit-text-stroke:1px rgba(242,237,228,.12);white-space:nowrap;user-select:none;transform:translateY(30%);transition:transform 1.6s cubic-bezier(.16,1,.3,1) .4s}
.gf-cf[data-shown] .gf-cf-giant{transform:translateY(12%)}
`
