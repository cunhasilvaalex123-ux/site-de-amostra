import { Fragment, useEffect, useRef, useState } from 'react'
import { SERVICOS, type Servico } from '../config/servicos'
import { TEXTOS } from '../config/textos'
import { HUDS, seg, type Hud } from '../scenes/hud'
import type { SceneHandle } from '../scenes/core'
import { abrirOrcamento, asset, reduzMovimento } from '../lib/eventos'

/**
 * "VEJA A MEDIÇÃO ACONTECER": para cada serviço, uma cena 3D presa na tela que avança com a rolagem.
 * O three.js só é baixado quando a cena chega perto da tela. Sem WebGL ou com "menos movimento", aparece a
 * foto real do serviço com os passos.
 */
export default function EmAcao() {
  const E = TEXTOS.emAcao
  return (
    <section className='em-acao escuro' id='em-acao'>
      <div className='wrap em-acao__topo'>
        <h2 className='titulo-secao'>{E.titulo}</h2>
        <p className='lead'>{E.lead}</p>
      </div>
      {SERVICOS.map((s, i) => (
        <Fragment key={s.slug}>
          {s.cena.kind === 'batimetria' && <DestaqueBatimetria />}
          <Cena3D servico={s} n={i + 1} />
        </Fragment>
      ))}
    </section>
  )
}

function DestaqueBatimetria() {
  const D = TEXTOS.destaqueBatimetria
  return (
    <div className='destaque wrap'>
      <span className='destaque__selo'>{D.selo}</span>
      <h3>{D.titulo}</h3>
      <p>{D.texto}</p>
      <button type='button' className='btn btn--claro' onClick={() => abrirOrcamento('batimetria')}>
        {D.botao}
      </button>
    </div>
  )
}

const temWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function Cena3D({ servico: s, n }: { servico: Servico; n: number }) {
  const wrapRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const handle = useRef<SceneHandle | null>(null)
  const [p, setP] = useState(0)
  const [modo, setModo] = useState<'carregando' | '3d' | 'foto'>('carregando')
  const kind = s.cena.kind
  const { STOPS, hud } = HUDS[kind]

  useEffect(() => {
    if (reduzMovimento() || !temWebGL()) {
      setModo('foto')
      return
    }
    const wrap = wrapRef.current!
    let raf = 0
    const read = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      const v = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)))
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
        import('../scenes/core')
          .then(m => m.mountScene(stageRef.current!, kind, labelsRef.current!))
          .then(h => {
            if (disposed) return h.dispose()
            handle.current = h
            setModo('3d')
            read()
          })
          .catch(() => setModo('foto'))
      },
      { rootMargin: '800px 0px' }
    )
    near.observe(wrap)
    return () => {
      disposed = true
      near.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      handle.current?.dispose()
      handle.current = null
    }
  }, [kind])

  let ativo = 0
  STOPS.forEach((v, i) => p >= v && (ativo = i))
  const frac = seg(p, STOPS[ativo], STOPS[ativo + 1] ?? 1)
  const h: Hud = modo === 'foto' ? { readouts: [], stamp: '' } : hud(p)

  if (modo === 'foto')
    return (
      <article className='cena cena--foto' id={`cena-${kind}`}>
        <div className='wrap cena__foto-grade'>
          <Info s={s} n={n} ativo={-1} frac={0} />
          <img src={asset(s.foto)} alt={s.fotoAlt} loading='lazy' />
        </div>
      </article>
    )

  return (
    <article ref={wrapRef} className='cena' id={`cena-${kind}`} data-kind={kind}>
      <div className='cena__fixa'>
        <Info s={s} n={n} ativo={ativo} frac={frac} />
        <div className='cena__palco'>
          <div ref={stageRef} className='cena__canvas' />
          <div ref={labelsRef} className='cena__etiquetas' />
          {modo === 'carregando' && <img className='cena__poster' src={asset(s.foto)} alt='' />}
          <div className='cena__hud' aria-hidden='true'>
            {h.readouts.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <div className='cena__selo' data-on={h.stamp ? true : undefined} aria-live='polite'>
            {h.stamp}
          </div>
          <p className='cena__aviso'>{TEXTOS.emAcao.aviso}</p>
          <div className='cena__barra' aria-hidden='true'>
            <i style={{ transform: `scaleX(${p})` }} />
          </div>
        </div>
      </div>
    </article>
  )
}

function Info({ s, n, ativo, frac }: { s: Servico; n: number; ativo: number; frac: number }) {
  return (
    <div className='cena__info'>
      <p className='cena__num'>
        {String(n).padStart(2, '0')} <span>de 06</span>
      </p>
      <h3>{s.nome}</h3>
      <p className='cena__lead'>{s.abertura.split('. ').slice(0, 2).join('. ')}.</p>
      <ol className='cena__passos'>
        {s.cena.passos.map((ps, i) => (
          <li key={ps.t} data-on={i === ativo || undefined} data-feito={i < ativo || undefined}>
            <b>{ps.t}</b>
            <p>{ps.d}</p>
            <i style={{ transform: `scaleX(${i < ativo ? 1 : i === ativo ? frac : 0})` }} />
          </li>
        ))}
      </ol>
      <div className='cena__pe'>
        <ul className='cena__equip' aria-label='Equipamentos'>
          {s.cena.equipamentos.map(e => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        <button type='button' className='btn btn--verde' onClick={() => abrirOrcamento(s.slug)}>
          Quero esse serviço
        </button>
      </div>
    </div>
  )
}
