import { useRef, useState } from 'react'
import { Link } from '../components/nav/Link'
import { Lines } from '../components/ui/Lines'
import { Picture } from '../components/ui/Picture'
import { guidance, services } from '../content/services'
import { gsap } from '../lib/gsap'
import { useFinePointer } from '../lib/motion'
import s from './Sections.module.css'

/** Typographic service index; on desktop the hovered row's image follows the cursor. */
export function ServicesIndex() {
  const fine = useFinePointer()
  const [hover, setHover] = useState<number | null>(null)
  const float = useRef<HTMLDivElement>(null)
  const list = [...services, guidance]

  const onMove = (e: React.PointerEvent) => {
    if (!fine || !float.current) return
    gsap.to(float.current, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power3' })
  }

  return (
    <section id="servicos-home" className={`${s.section} ${s.services}`} aria-labelledby="svc-title" onPointerMove={onMove}>
      <header className={`${s.head} ${s.headSplit}`}>
        <div>
          <p className="mono">
            <span className={s.idx}>10</span> Serviços
          </p>
          <Lines id="svc-title" className={`display ${s.h2}`} lines={['Escolha o ponto', 'de partida.']} emphasis={1} />
        </div>
        <p className={s.lede}>Cada serviço tem seu próprio configurador: perguntas específicas, uma prévia visual e uma solicitação de orçamento estruturada.</p>
      </header>
      <ol className={s.svcList} onPointerLeave={() => setHover(null)}>
        {list.map((sv, i) => (
          <li key={sv.id} onPointerEnter={() => setHover(i)}>
            <Link to={`/servicos/${sv.slug}`} className={s.svcRow} data-cursor="Configurar">
              <span className={`mono ${s.svcIdx}`}>{sv.index}</span>
              <span className={`display ${s.svcName}`}>{sv.name}</span>
              <span className={s.svcShort}>{sv.short}</span>
              {!fine && (
                <span className={s.svcThumb} aria-hidden="true">
                  <Picture still={sv.media} sizes="120px" />
                </span>
              )}
              <span className={s.svcArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {fine && (
        <div ref={float} className={`${s.float} ${hover !== null ? s.floatOn : ''}`} aria-hidden="true">
          {list.map((sv, i) => (
            <div key={sv.id} className={s.floatImg} style={{ opacity: hover === i ? 1 : 0 }}>
              <Picture still={sv.media} sizes="360px" />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
