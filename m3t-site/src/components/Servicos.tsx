import { useCallback, useEffect, useRef, useState } from 'react'
import { SERVICOS } from '../config/servicos'
import { TEXTOS } from '../config/textos'
import { abrirOrcamento, asset, reduzMovimento } from '../lib/eventos'
import { IcoSeta } from './Icones'

/**
 * CARROSSEL DE SERVIÇOS (coverflow do GeoMarco, em React): arraste para o lado; tocar no card do centro abre o
 * orçamento daquele serviço; tocar num card lateral traz ele para o centro. Teclado: setas e Enter.
 * Sem preço e sem "a partir de".
 */
const O = { rotate: 44, depth: 0.6, falloff: 0.56, fade: 0.12, gap: 0.05 }

export default function Servicos() {
  const count = SERVICOS.length
  const frameRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const st = useRef({ pos: 0, target: 0, width: 0, raf: 0, drag: null as null | { id: number; x: number; x0: number; pos: number; v: number; t: number } })
  const [sel, setSel] = useState(0)

  const indexAt = (p: number) => ((Math.round(p) % count) + count) % count

  const paint = useCallback(() => {
    const s = st.current
    if (!s.width) return
    const pitch = s.width * (1 + O.gap)
    cardsRef.current.forEach((card, index) => {
      if (!card) return
      let offset = index - s.pos
      offset = ((offset % count) + count) % count
      if (offset > count / 2) offset -= count
      const distance = Math.abs(offset)
      const ramp = Math.pow(distance, O.falloff)
      const tilt = Math.min(O.rotate * ramp, 82) * Math.sign(offset)
      card.style.transform = `translateX(calc(-50% + ${offset * pitch}px)) translateZ(${-O.depth * s.width * ramp}px) rotateY(${-tilt}deg)`
      const edge = Math.min(1, Math.max(0, count / 2 - distance))
      card.style.opacity = String(Math.max(0, 1 - O.fade * distance) * edge)
      card.style.zIndex = String(100 - Math.round(distance))
    })
  }, [count])

  const settle = useCallback(
    (t: number) => {
      const s = st.current
      cancelAnimationFrame(s.raf)
      s.target = t
      setSel(indexAt(t))
      if (reduzMovimento()) {
        s.pos = t
        paint()
        return
      }
      const step = () => {
        const rem = s.target - s.pos
        if (Math.abs(rem) < 0.0004) {
          s.pos = s.target
          paint()
          return
        }
        s.pos += rem * 0.16
        paint()
        s.raf = requestAnimationFrame(step)
      }
      s.raf = requestAnimationFrame(step)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [paint]
  )
  const goTo = (i: number) => settle(i + Math.round((st.current.target - i) / count) * count)
  const nudge = (by: number) => settle(Math.round(st.current.target) + by)

  useEffect(() => {
    const frame = frameRef.current!
    const medir = () => {
      st.current.width = cardsRef.current[0]?.offsetWidth ?? 0
      paint()
    }
    const ro = new ResizeObserver(medir)
    ro.observe(frame)
    medir()
    return () => {
      ro.disconnect()
      cancelAnimationFrame(st.current.raf)
    }
  }, [paint])

  const onDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const s = st.current
    cancelAnimationFrame(s.raf)
    frameRef.current!.setPointerCapture(e.pointerId)
    s.target = s.pos
    s.drag = { id: e.pointerId, x: e.clientX, x0: e.clientX, pos: s.pos, v: 0, t: performance.now() }
  }
  const onMove = (e: React.PointerEvent) => {
    const s = st.current
    if (!s.drag || s.drag.id !== e.pointerId) return
    const pitch = s.width * (1 + O.gap)
    if (!pitch) return
    const now = performance.now()
    const prev = s.pos
    s.pos = s.drag.pos - (e.clientX - s.drag.x) / pitch
    s.drag.v = ((s.pos - prev) / Math.max(now - s.drag.t, 1)) * 1000
    s.drag.t = now
    setSel(indexAt(s.pos))
    paint()
  }
  const onUp = (e: React.PointerEvent) => {
    const s = st.current
    if (!s.drag || s.drag.id !== e.pointerId) return
    const moved = Math.abs(e.clientX - s.drag.x0)
    const v = s.drag.v
    s.drag = null
    if (moved < 6 && e.type === 'pointerup') {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const card = el?.closest<HTMLElement>('.cf-card')
      if (card) {
        const i = Number(card.dataset.i)
        settle(Math.round(s.pos))
        if (i === indexAt(s.pos)) abrirOrcamento(SERVICOS[i].slug)
        else goTo(i)
        return
      }
    }
    settle(Math.round(s.pos + Math.max(-2, Math.min(2, v * 0.18))))
  }

  const s = SERVICOS[sel]
  return (
    <section className='servicos escuro' id='servicos'>
      <div className='wrap servicos__topo'>
        <h2 className='titulo-secao'>{TEXTOS.servicos.titulo}</h2>
        <p className='lead'>{TEXTOS.servicos.lead}</p>
      </div>
      <div className='coverflow'>
        <div
          ref={frameRef}
          className='coverflow__frame'
          tabIndex={0}
          role='region'
          aria-roledescription='carrossel'
          aria-label='Serviços da M3T'
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') e.preventDefault(), nudge(-1)
            else if (e.key === 'ArrowRight') e.preventDefault(), nudge(1)
            else if (e.key === 'Enter') e.preventDefault(), abrirOrcamento(SERVICOS[sel].slug)
          }}
        >
          <div className='coverflow__trilho'>
            {SERVICOS.map((sv, i) => (
              <div
                key={sv.slug}
                ref={el => {
                  cardsRef.current[i] = el
                }}
                className='cf-card'
                data-ativo={i === sel || undefined}
                data-destaque={sv.destaque ? true : undefined}
                data-i={i}
                role='group'
                aria-roledescription='slide'
                aria-label={`${i + 1} de ${count}: ${sv.nome}`}
              >
                <img src={asset(sv.foto)} alt={sv.fotoAlt} draggable={false} loading={i < 2 ? 'eager' : 'lazy'} />
                {sv.destaque && <span className='cf-card__selo'>{sv.destaque}</span>}
                <div className='cf-card__sobre'>
                  <span className='cf-card__num'>{String(i + 1).padStart(2, '0')}</span>
                  <div className='cf-card__nome'>{sv.nome}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button type='button' className='coverflow__nav coverflow__nav--prev' aria-label='Serviço anterior' onClick={() => nudge(-1)}>
          <IcoSeta />
        </button>
        <button type='button' className='coverflow__nav coverflow__nav--next' aria-label='Próximo serviço' onClick={() => nudge(1)}>
          <IcoSeta />
        </button>
      </div>
      <div className='coverflow__legenda wrap' aria-live='polite'>
        <p className='cf-leg__titulo'>{s.nome}</p>
        <p className='cf-leg__sub'>{s.card}</p>
        <div className='cf-leg__acoes'>
          <button type='button' className='btn btn--verde' onClick={() => abrirOrcamento(s.slug)}>
            Pedir orçamento de {s.nome.toLowerCase()}
          </button>
          <a className='btn btn--contorno' href={`#cena-${s.cena.kind}`}>
            Ver como funciona
          </a>
        </div>
        <div className='coverflow__pontos'>
          {SERVICOS.map((sv, i) => (
            <button key={sv.slug} type='button' aria-label={`Ir para ${sv.nome}`} aria-current={i === sel} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
