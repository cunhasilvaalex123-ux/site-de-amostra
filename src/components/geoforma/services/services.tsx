import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import beforeSrc from '../field/before.webp'
import type { SceneHandle, SceneMode } from './scene3d'
import { drawLotes, drawObra, LOTES_DURATION, LOTES_STEPS, OBRA_DURATION, OBRA_STEPS, shakeAt } from './videos'

gsap.registerPlugin(ScrollTrigger)

/**
 * Serviços em ação: the four services most hired, two of topography and two of land surveying, each shown at
 * work. The two 3D scenes pin and are played by the scroll; the two films loop on their own, with a player.
 */

const WA = (s: string) => `https://wa.me/5533998433621?text=${encodeURIComponent(`Olá! Vim pelo site da GEOFORMA e quero um orçamento de ${s}.`)}`

type Svc = { n: string; area: string; title: string; lead: string; gear: string[]; steps: { t: string; d: string }[] }

const DRONE: Svc = {
  n: '01',
  area: 'Topografia',
  title: 'Levantamento planialti\u00ADmétrico',
  lead: 'O retrato completo do terreno: medidas, desníveis e curvas de nível. É o ponto de partida de qualquer projeto.',
  gear: ['Drone RTK', 'Câmera 45 MP', 'Fotogrametria'],
  steps: [
    { t: 'Plano de voo', d: 'Rota automática em faixas, com 80% de sobreposição entre fotos.' },
    { t: 'Voo e captura', d: 'O drone varre o terreno e cada foto sai com coordenada de precisão.' },
    { t: 'Nuvem de pontos', d: 'Milhões de pontos com altitude, coloridos do mais baixo ao mais alto.' },
    { t: 'Curvas de nível', d: 'O relevo vira desenho técnico: uma curva a cada metro, pronta para o projeto.' }
  ]
}
const OBRA: Svc = {
  n: '02',
  area: 'Topografia',
  title: 'Locação de obra',
  lead: 'O projeto sai do papel e vai para o chão no lugar exato, para a obra nascer no prumo e na medida.',
  gear: ['Estação total', 'Prisma', 'Piquetes e gabarito'],
  steps: [
    { t: 'Projeto no computador', d: 'Coordenadas de cada canto tiradas direto do arquivo do projeto.' },
    { t: 'Estação total mira o prisma', d: 'Laser mede ângulo e distância, ponto por ponto.' },
    { t: 'Gabarito', d: 'Linhas esticadas entre os piquetes mostram as paredes no chão.' },
    { t: 'Obra no lugar certo', d: 'As paredes sobem exatamente onde o projeto mandou.' }
  ]
}
const GNSS: Svc = {
  n: '03',
  area: 'Agrimensura',
  title: 'Georreferen\u00ADciamento',
  lead: 'Os limites do imóvel medidos por satélite e certificados no INCRA. Sem isso, cartório não registra venda nem divisão de imóvel rural.',
  gear: ['GNSS RTK', 'Marcos de concreto', 'SIGEF / INCRA'],
  steps: [
    { t: 'Rastreio de satélites', d: 'O receptor conversa com dezenas de satélites ao mesmo tempo.' },
    { t: 'Marco a marco', d: 'Em cada vértice da divisa, a posição é fixada com precisão de milímetros.' },
    { t: 'Perímetro fechado', d: 'Os marcos se ligam e a área do imóvel fica definida.' },
    { t: 'Certificação SIGEF', d: 'As coordenadas vão para o INCRA e o imóvel sai certificado.' }
  ]
}
const LOTES: Svc = {
  n: '04',
  area: 'Agrimensura',
  title: 'Desmembra\u00ADmento de área',
  lead: 'Dividir um terreno para vender, partilhar uma herança ou lotear, com medição, memorial e registro.',
  gear: ['Medição de campo', 'Memorial descritivo', 'Cartório'],
  steps: [
    { t: 'Área original', d: 'Partimos da matrícula e da foto aérea do imóvel.' },
    { t: 'Medição do perímetro', d: 'Cada lado medido e a área total calculada.' },
    { t: 'Linha de divisão', d: 'Novos marcos definem onde um lote termina e o outro começa.' },
    { t: 'Memorial e registro', d: 'Cada lote ganha seu memorial descritivo e sua nova matrícula.' }
  ]
}

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const fmtN = (v: number, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })

// ------------------------------------------------------------------ text column
const Info = ({ svc, active, frac, compact }: { svc: Svc; active: number; frac: number; compact?: boolean }) => (
  <div className='gf-sv-info'>
    <div className='gf-sv-kick'>
      <span className='gf-sv-n'>{svc.n}</span>
      <span>{svc.area}</span>
    </div>
    <h3 className='gf-sv-title'>{svc.title}</h3>
    {!compact && <p className='gf-sv-lead'>{svc.lead}</p>}
    <ol className='gf-sv-steps'>
      {svc.steps.map((s, i) => (
        <li key={s.t} data-on={i === active || undefined} data-done={i < active || undefined}>
          <span className='gf-sv-si'>{String(i + 1).padStart(2, '0')}</span>
          <div>
            <b>{s.t}</b>
            <p>{s.d}</p>
          </div>
          <i style={{ transform: `scaleX(${i < active ? 1 : i === active ? frac : 0})` }} />
        </li>
      ))}
    </ol>
    {!compact && (
      <div className='gf-sv-foot'>
        <div className='gf-sv-gear'>
          {svc.gear.map(g => (
            <span key={g}>{g}</span>
          ))}
        </div>
        <a className='gf-sv-cta' href={WA(svc.title.replace(/\u00AD/g, '').toLowerCase())} target='_blank' rel='noopener noreferrer'>
          Quero esse serviço <span>→</span>
        </a>
      </div>
    )}
  </div>
)

// ------------------------------------------------------------------ pinned 3D service
const Scroll3D = ({ svc, mode, stops }: { svc: Svc; mode: SceneMode; stops: number[] }) => {
  const wrapRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const handle = useRef<SceneHandle | null>(null)
  const [p, setP] = useState(0)
  const [failed, setFailed] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current!
    const mq = window.matchMedia('(max-width: 899px)')
    const onMq = () => setMobile(mq.matches)
    onMq()
    mq.addEventListener('change', onMq)
    let raf = 0
    const read = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      const v = clamp(-r.top / Math.max(1, r.height - window.innerHeight))
      handle.current?.setProgress(v)
      setP(v)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    read()

    let disposed = false
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        import('./scene3d')
          .then(m => m.mountScene(stageRef.current!, mode, { map: beforeSrc, labels: labelsRef.current! }))
          .then(h => {
            if (disposed) return h.dispose()
            handle.current = h
            read()
          })
          .catch(() => setFailed(true))
      },
      { rootMargin: '900px 0px' }
    )
    near.observe(wrap)
    return () => {
      disposed = true
      near.disconnect()
      mq.removeEventListener('change', onMq)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      handle.current?.dispose()
      handle.current = null
    }
  }, [mode])

  let active = 0
  stops.forEach((s, i) => p >= s && (active = i))
  const frac = seg(p, stops[active], stops[active + 1] ?? 1)

  // HUD readings, computed from the same progress as the scene
  let hud: [string, string][] = []
  let stamp = ''
  if (mode === 'drone') {
    const fly = seg(p, 0.08, 0.7)
    hud = [
      ['Altitude', `${fmtN(p < 0.08 ? 120 * seg(p, 0, 0.08) : p > 0.84 ? 120 + 200 * seg(p, 0.84, 1) : 120)} m`],
      ['Pontos', fmtN(Math.floor(fly * 1284032))],
      ['Fotos', fmtN(Math.floor(fly * 412))],
      ['GSD', '2,1 cm/px']
    ]
    if (p > 0.95) stamp = 'Planta planialtimétrica pronta'
  } else {
    const k = (p - 0.04) / 0.1
    const u = k - Math.floor(k)
    const walking = p < 0.04 || (p <= 0.84 && u < 0.4)
    const prec = p > 0.84 ? 0.008 : walking ? 1.8 + Math.sin(p * 400) * 0.4 : Math.max(0.008, 2.2 * Math.pow(1 - seg(u, 0.4, 0.8), 3))
    const fixed = Array.from({ length: 8 }, (_, j) => (p - 0.04 - j * 0.1) / 0.1 > 0.85).filter(Boolean).length
    hud = [
      ['Satélites', String(17 + Math.round(Math.sin(p * 30) * 2 + 2))],
      ['Solução', walking ? 'FLOAT' : prec < 0.02 ? 'FIX RTK' : 'FIXANDO…'],
      ['Precisão', prec < 1 ? `${fmtN(prec * 1000)} mm` : `${fmtN(prec, 2)} m`],
      ['Marcos', `${fixed}/8`]
    ]
    if (p > 0.93) stamp = 'Imóvel certificado · SIGEF / INCRA'
  }

  return (
    <section ref={wrapRef} className='gf-sv-pin relative' style={{ height: mobile ? '420vh' : '460vh' }}>
      <div className='sticky top-0 flex h-[100svh] flex-col gap-4 overflow-hidden px-4 pb-4 pt-20 md:px-10 md:pt-24 min-[900px]:grid min-[900px]:grid-cols-[minmax(320px,0.36fr)_1fr] min-[900px]:gap-10 min-[900px]:pb-10'>
        <Info svc={svc} active={active} frac={frac} compact={mobile} />
        <div className='gf-sv-stage relative min-h-0 flex-1'>
          <div ref={stageRef} className='absolute inset-0' />
          <div ref={labelsRef} className='pointer-events-none absolute inset-0' />
          {failed && <img src={beforeSrc} alt='' className='absolute inset-0 h-full w-full object-cover opacity-70' />}
          <div className='gf-sv-live'>
            <i /> Cena 3D · role para avançar
          </div>
          <div className='gf-sv-hud'>
            {hud.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <div className='gf-sv-stamp' data-on={stamp ? true : undefined}>
            <span>✓</span> {stamp || ' '}
          </div>
          <div className='gf-sv-bar'>
            <i style={{ transform: `scaleX(${p})` }} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ------------------------------------------------------------------ the film with a player
const Film = ({ svc, kind, flip }: { svc: Svc; kind: 'obra' | 'lotes'; flip?: boolean }) => {
  const rootRef = useRef<HTMLElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const tRef = useRef(0)
  const playingRef = useRef(true)
  const [playing, setPlaying] = useState(true)
  const [active, setActive] = useState(0)
  const [frac, setFrac] = useState(0)
  const [shown, setShown] = useState(false)
  const D = kind === 'obra' ? OBRA_DURATION : LOTES_DURATION
  const stops = kind === 'obra' ? OBRA_STEPS : LOTES_STEPS

  useEffect(() => {
    const canvas = canvasRef.current!
    const box = boxRef.current!
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    img.src = beforeSrc
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      playingRef.current = false
      setPlaying(false)
      tRef.current = D - 1.6
    }
    let w = 0
    let h = 0
    const size = () => {
      const r = box.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint()
    }
    let lastStep = -1
    let lastFrac = -1
    const paint = () => {
      const t = tRef.current
      ctx.save()
      if (kind === 'lotes') ctx.translate(shakeAt(t), shakeAt(t) * 0.6)
      if (kind === 'obra') drawObra(ctx, w, h, t)
      else drawLotes(ctx, w, h, t, img)
      ctx.restore()
      if (barRef.current) barRef.current.style.transform = `scaleX(${t / D})`
      if (timeRef.current) timeRef.current.textContent = `00:${String(Math.floor(t)).padStart(2, '0')} / 00:${D}`
      let a = 0
      stops.forEach((s, i) => t >= s && (a = i))
      const f = Math.round(seg(t, stops[a], stops[a + 1] ?? D) * 20) / 20
      if (a !== lastStep) setActive((lastStep = a))
      if (f !== lastFrac) setFrac((lastFrac = f))
    }
    img.onload = paint
    const ro = new ResizeObserver(size)
    ro.observe(box)
    size()

    let raf = 0
    let visible = false
    let last = 0
    const loop = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (playingRef.current) tRef.current = (tRef.current + dt) % D
      paint()
      if (visible) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) {
        setShown(true)
        if (!raf) {
          last = 0
          raf = requestAnimationFrame(loop)
        }
      }
    })
    io.observe(box)
    return () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [kind, D, stops])

  const toggle = () => {
    playingRef.current = !playingRef.current
    setPlaying(playingRef.current)
  }
  const scrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    tRef.current = clamp((e.clientX - r.left) / r.width, 0, 0.999) * D
  }
  const jump = (i: number) => {
    tRef.current = stops[i] + 0.01
  }

  return (
    <section ref={rootRef} data-shown={shown || undefined} className='gf-sv-film relative px-4 py-20 md:px-10 md:py-28'>
      <div className={`mx-auto grid max-w-[1500px] items-center gap-8 min-[900px]:gap-12 ${flip ? 'min-[900px]:grid-cols-[1fr_minmax(320px,0.36fr)]' : 'min-[900px]:grid-cols-[minmax(320px,0.36fr)_1fr]'}`}>
        <div className={flip ? 'min-[900px]:order-2' : ''}>
          <Info svc={svc} active={active} frac={frac} />
        </div>
        <div className='gf-sv-player'>
          <div ref={boxRef} className='gf-sv-screen' onClick={toggle}>
            <canvas ref={canvasRef} className='absolute inset-0 h-full w-full' />
            <div className='gf-sv-rec'>
              <i data-on={playing || undefined} /> {playing ? 'REC' : 'PAUSA'} · GEOFORMA CAM {svc.n}
            </div>
          </div>
          <div className='gf-sv-ctrl'>
            <button type='button' onClick={toggle} aria-label={playing ? 'Pausar' : 'Reproduzir'}>
              {playing ? (
                <svg viewBox='0 0 24 24' width='16' height='16' fill='currentColor'>
                  <rect x='6' y='5' width='4' height='14' rx='1' />
                  <rect x='14' y='5' width='4' height='14' rx='1' />
                </svg>
              ) : (
                <svg viewBox='0 0 24 24' width='16' height='16' fill='currentColor'>
                  <path d='M7 5v14l12-7z' />
                </svg>
              )}
            </button>
            <div className='gf-sv-track' onPointerDown={e => (e.currentTarget.setPointerCapture(e.pointerId), scrub(e))} onPointerMove={e => e.buttons && scrub(e)}>
              <span ref={barRef} />
              {stops.map((s, i) => (
                <em key={s} style={{ left: `${(s / D) * 100}%` }} onClick={e => (e.stopPropagation(), jump(i))} />
              ))}
            </div>
            <span ref={timeRef} className='gf-sv-time'>
              00:00 / 00:{D}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ------------------------------------------------------------------ chapter title card
const Chapter = ({ word, n, line, sub }: { word: string; n: string; line: string; sub: string }) => {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = ref.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => e.isIntersecting && root.setAttribute('data-shown', ''), { rootMargin: '0px 0px -25% 0px' })
    io.observe(root)
    const ctx = gsap.context(() => {
      if (reduced) return
      const st = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
      gsap.fromTo('.gf-sv-word', { xPercent: 3 }, { xPercent: -3, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.gf-sv-word b', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: root, start: 'top 85%', end: 'center 40%', scrub: 0.5 } })
    }, root)
    return () => {
      io.disconnect()
      ctx.revert()
    }
  }, [])
  return (
    <section ref={ref} className='gf-sv-chap relative overflow-hidden py-24 md:py-36'>
      <div className='gf-sv-word' aria-hidden>
        <span>{word}</span>
        <b>{word}</b>
      </div>
      <div className='relative mx-auto mt-10 flex max-w-[1500px] flex-col gap-4 px-5 md:mt-14 md:flex-row md:items-end md:justify-between md:px-10'>
        <h3 className='gf-sv-chap-line'>
          <span>{n}</span> {line}
        </h3>
        <p className='gf-sv-chap-sub'>{sub}</p>
      </div>
    </section>
  )
}

export default function Services() {
  const headRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = headRef.current!
    const io = new IntersectionObserver(([e]) => e.isIntersecting && el.setAttribute('data-shown', ''), { rootMargin: '0px 0px -20% 0px' })
    io.observe(el)
    const ro = new ResizeObserver(() => ScrollTrigger.refresh())
    ro.observe(document.body)
    return () => {
      io.disconnect()
      ro.disconnect()
    }
  }, [])
  return (
    <div id='servicos' className='gf-sv bg-[#0c0c0c] text-[#f2ede4]'>
      <style>{SV_CSS}</style>
      <div ref={headRef} className='gf-sv-head mx-auto max-w-[1500px] px-5 pb-6 pt-28 md:px-10 md:pt-40'>
        <p className='gf-sv-eyebrow'>Serviços em ação</p>
        <h2>
          <span>
            <span>Veja a medição</span>
          </span>
          <span>
            <span>
              <em>acontecer.</em>
            </span>
          </span>
        </h2>
        <p className='gf-sv-intro'>Os quatro serviços mais pedidos em topografia e agrimensura, do equipamento em campo ao documento final.</p>
      </div>

      <Chapter word='Topografia' n='A' line='Medir o relevo. Marcar a obra.' sub='Levantamento planialtimétrico e locação de obra: os serviços que abrem e guiam qualquer construção.' />
      <Scroll3D svc={DRONE} mode='drone' stops={[0, 0.08, 0.7, 0.82]} />
      <Film svc={OBRA} kind='obra' />

      <Chapter word='Agrimensura' n='B' line='Definir limites. Garantir o registro.' sub='Georreferenciamento e desmembramento: a segurança jurídica de quem compra, vende ou divide um imóvel.' />
      <Scroll3D svc={GNSS} mode='gnss' stops={[0, 0.04, 0.84, 0.9]} />
      <Film svc={LOTES} kind='lotes' flip />
    </div>
  )
}

const SV_CSS = `
.gf-sv-eyebrow{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#ff814d}
.gf-sv-head h2{margin-top:14px;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:115%;text-transform:uppercase;letter-spacing:-.035em;font-size:clamp(44px,8vw,136px);line-height:.88}
.gf-sv-head h2>span{display:block;overflow:hidden;padding-top:.14em;margin-top:-.14em}
.gf-sv-head h2>span>span{display:inline-block;transform:translateY(110%) rotate(5deg);transform-origin:left bottom;transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.gf-sv-head h2>span:nth-child(2)>span{transition-delay:.12s}
.gf-sv-head h2 em{font-style:normal;color:#ff814d}
.gf-sv-intro{margin-top:26px;max-width:520px;font-family:Inter,system-ui,sans-serif;font-size:17px;line-height:1.55;color:rgba(242,237,228,.66);opacity:0;transform:translateY(16px);transition:all 1s cubic-bezier(.16,1,.3,1) .3s}
.gf-sv-head[data-shown] h2>span>span{transform:none}
.gf-sv-head[data-shown] .gf-sv-intro{opacity:1;transform:none}

.gf-sv-chap{border-top:1px solid rgba(242,237,228,.08)}
.gf-sv-word{position:relative;white-space:nowrap;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:125%;text-transform:uppercase;letter-spacing:-.05em;font-size:clamp(34px,8vw,170px);line-height:.85;width:max-content;margin:0 auto;will-change:transform}
.gf-sv-word span{color:transparent;-webkit-text-stroke:1.5px rgba(242,237,228,.22)}
.gf-sv-word b{position:absolute;left:0;top:0;color:#ff814d;font-weight:inherit;clip-path:inset(0 100% 0 0)}
.gf-sv-chap-line{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:112%;text-transform:uppercase;font-size:clamp(24px,3vw,44px);letter-spacing:-.02em;line-height:1;text-wrap:balance;opacity:0;transform:translateY(30px);transition:all 1s cubic-bezier(.16,1,.3,1)}
.gf-sv-chap-line span{display:inline-grid;place-items:center;width:1.4em;height:1.4em;margin-right:.3em;border-radius:50%;background:#ff814d;color:#141414;font-size:.6em;vertical-align:middle}
.gf-sv-chap-sub{max-width:420px;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.55;color:rgba(242,237,228,.6);opacity:0;transform:translateY(30px);transition:all 1s cubic-bezier(.16,1,.3,1) .15s}
.gf-sv-chap[data-shown] .gf-sv-chap-line,.gf-sv-chap[data-shown] .gf-sv-chap-sub{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.gf-sv-word b{clip-path:none}}

.gf-sv-info{display:flex;flex-direction:column;min-width:0}
.gf-sv-kick{display:flex;align-items:center;gap:12px;font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#ff814d}
.gf-sv-n{font-family:Archivo,system-ui,sans-serif;font-weight:800;font-size:14px;letter-spacing:0;padding:4px 9px;border-radius:999px;background:#ff814d;color:#141414}
.gf-sv-title{margin-top:14px;hyphens:manual;font-family:Archivo,system-ui,sans-serif;font-weight:800;font-stretch:112%;text-transform:uppercase;letter-spacing:-.03em;font-size:clamp(26px,2.3vw,44px);line-height:.95}
.gf-sv-lead{margin-top:16px;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.55;color:rgba(242,237,228,.66)}
.gf-sv-steps{margin-top:26px;display:flex;flex-direction:column;gap:2px;counter-reset:s}
.gf-sv-steps li{position:relative;display:grid;grid-template-columns:34px 1fr;gap:10px;padding:13px 0 13px;border-top:1px solid rgba(242,237,228,.1);opacity:.38;transition:opacity .4s}
.gf-sv-steps li[data-on],.gf-sv-steps li[data-done]{opacity:1}
.gf-sv-steps li[data-done]{opacity:.62}
.gf-sv-si{font-family:'Geist Mono',monospace;font-size:12px;color:#ff814d;padding-top:3px}
.gf-sv-steps b{display:block;font-family:Archivo,system-ui,sans-serif;font-weight:700;font-size:17px;letter-spacing:-.01em}
.gf-sv-steps p{margin-top:4px;font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:rgba(242,237,228,.62);max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.16,1,.3,1)}
.gf-sv-steps li[data-on] p{max-height:80px}
.gf-sv-steps li i{position:absolute;left:0;right:0;top:-1px;height:2px;background:#ff814d;transform-origin:left;transform:scaleX(0);transition:transform .2s linear}
.gf-sv-foot{margin-top:24px;display:flex;flex-direction:column;gap:18px}
.gf-sv-gear{display:flex;flex-wrap:wrap;gap:8px}
.gf-sv-gear span{padding:6px 11px;border-radius:999px;border:1px solid rgba(242,237,228,.18);font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:rgba(242,237,228,.75)}
.gf-sv-cta{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;padding:15px 24px;border-radius:999px;background:#ff814d;color:#141414;font-family:Archivo,system-ui,sans-serif;font-weight:800;text-transform:uppercase;font-size:14px;text-decoration:none;transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .25s}
.gf-sv-cta span{transition:transform .3s}
.gf-sv-cta:hover{transform:scale(1.05);background:#f2ede4}
.gf-sv-cta:hover span{transform:translateX(5px)}
@media (max-width:899px){
  .gf-sv-pin .gf-sv-title{margin-top:8px;font-size:26px}
  .gf-sv-pin .gf-sv-steps{margin-top:10px}
  .gf-sv-pin .gf-sv-steps li{display:none;border-top:0;padding:4px 0}
  .gf-sv-pin .gf-sv-steps li[data-on]{display:grid}
  .gf-sv-pin .gf-sv-steps li i{display:none}
}

.gf-sv-stage{border-radius:26px;overflow:hidden;background:#0c0c0c;box-shadow:inset 0 0 0 1px rgba(242,237,228,.08)}
.gf-sv-live{position:absolute;left:16px;top:16px;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:rgba(12,12,12,.7);backdrop-filter:blur(8px);font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:rgba(242,237,228,.85)}
.gf-sv-live i{width:7px;height:7px;border-radius:50%;background:#ff814d;box-shadow:0 0 10px #ff814d;animation:gf-sv-blink 1.2s steps(2) infinite}
@keyframes gf-sv-blink{50%{opacity:.2}}
.gf-sv-hud{position:absolute;right:16px;top:16px;display:grid;grid-template-columns:repeat(2,auto);gap:1px;border-radius:14px;overflow:hidden;background:rgba(242,237,228,.1);backdrop-filter:blur(8px)}
.gf-sv-hud div{background:rgba(12,12,12,.72);padding:8px 14px;min-width:104px}
.gf-sv-hud span{display:block;font-family:'Geist Mono',monospace;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(242,237,228,.5)}
.gf-sv-hud b{display:block;margin-top:2px;font-family:'Geist Mono',monospace;font-weight:500;font-size:15px;color:#f2ede4;font-variant-numeric:tabular-nums}
@media (max-width:640px){.gf-sv-hud{left:12px;right:12px;top:auto;bottom:22px;grid-template-columns:repeat(4,1fr)}.gf-sv-hud div{min-width:0;padding:6px 8px}.gf-sv-hud b{font-size:12px}.gf-sv-hud span{font-size:8px;letter-spacing:.08em}.gf-sv-live{left:12px;top:12px}}
.gf-sv-stamp{position:absolute;left:50%;bottom:34px;display:flex;align-items:center;gap:10px;padding:13px 22px;border-radius:999px;background:#ff814d;color:#141414;font-family:Archivo,system-ui,sans-serif;font-weight:800;text-transform:uppercase;font-size:clamp(12px,1.3vw,16px);white-space:nowrap;transform:translate(-50%,40px) scale(.6);opacity:0;transition:transform .6s cubic-bezier(.34,1.56,.64,1),opacity .3s;box-shadow:0 20px 50px -10px rgba(255,129,77,.7)}
.gf-sv-stamp[data-on]{transform:translate(-50%,0) scale(1);opacity:1}
.gf-sv-stamp span{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#141414;color:#ff814d;font-size:12px}
@media (max-width:640px){.gf-sv-stamp{bottom:auto;top:56px}}
.gf-sv-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(242,237,228,.08)}
.gf-sv-bar i{position:absolute;inset:0;background:#ff814d;transform-origin:left}
.gf-sv-mk{position:absolute;left:0;top:0;margin:-58px 0 0 -10px;padding:6px 9px;border-radius:8px;background:rgba(12,12,12,.85);border:1px solid rgba(255,129,77,.55);font-family:'Geist Mono',monospace;font-size:10px;line-height:1.35;color:#f2ede4;white-space:nowrap;opacity:0;transition:opacity .4s}
.gf-sv-mk b{display:block;color:#ff814d;font-weight:600}
.gf-sv-mk span{color:rgba(242,237,228,.72)}
@media (max-width:640px){.gf-sv-mk span{display:none}.gf-sv-mk{margin:-34px 0 0 -16px}}

.gf-sv-player{position:relative;opacity:0;transform:translateY(60px) scale(.96);transition:all 1.2s cubic-bezier(.16,1,.3,1)}
.gf-sv-film[data-shown] .gf-sv-player{opacity:1;transform:none}
.gf-sv-screen{position:relative;aspect-ratio:16/10;border-radius:26px 26px 0 0;overflow:hidden;background:#0c0c0c;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(242,237,228,.08)}
@media (max-width:640px){.gf-sv-screen{aspect-ratio:4/5}}
.gf-sv-rec{position:absolute;left:16px;top:16px;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:rgba(12,12,12,.7);font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.1em;color:rgba(242,237,228,.85)}
.gf-sv-rec i{width:8px;height:8px;border-radius:50%;background:#777}
.gf-sv-rec i[data-on]{background:#ff3b1f;box-shadow:0 0 10px #ff3b1f;animation:gf-sv-blink 1s steps(2) infinite}
.gf-sv-ctrl{display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:0 0 26px 26px;background:#161616;border:1px solid rgba(242,237,228,.08);border-top:0}
.gf-sv-ctrl button{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:50%;background:#ff814d;color:#141414;cursor:pointer;transition:transform .25s}
.gf-sv-ctrl button:hover{transform:scale(1.1)}
.gf-sv-track{position:relative;flex:1;height:22px;cursor:pointer;touch-action:none}
.gf-sv-track::before{content:"";position:absolute;left:0;right:0;top:10px;height:3px;border-radius:2px;background:rgba(242,237,228,.14)}
.gf-sv-track span{position:absolute;left:0;right:0;top:10px;height:3px;border-radius:2px;background:#ff814d;transform-origin:left;transform:scaleX(0)}
.gf-sv-track em{position:absolute;top:6px;width:11px;height:11px;margin-left:-5px;border-radius:50%;background:#161616;border:2px solid rgba(242,237,228,.6);transition:transform .2s}
.gf-sv-track em:hover{transform:scale(1.4);border-color:#ff814d}
.gf-sv-time{font-family:'Geist Mono',monospace;font-size:12px;color:rgba(242,237,228,.6);font-variant-numeric:tabular-nums;white-space:nowrap}
`
