import { useLayoutEffect, useRef, useState } from 'react'
import { LoopClip } from '../components/media/LoopClip'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import { Lightbox } from '../components/media/Lightbox'
import { Lines } from '../components/ui/Lines'
import { Picture } from '../components/ui/Picture'
import { clips, stills, timecode, type Clip, type Still } from '../content/media'
import s from './Sections.module.css'

const ITEMS: { still: Still; title: string; clip?: Clip }[] = [
  { still: stills.lensContours, title: 'O terreno refletido no instrumento', clip: clips.lens },
  { still: stills.surveyorRidge, title: 'Estação em encosta, primeira luz', clip: clips.surveyor },
  { still: stills.contourModel, title: 'Relevo descrito em curvas', clip: clips.model },
  { still: stills.dtmDesert, title: 'Modelo digital de terreno', clip: clips.dtm },
  { still: stills.droneDesert, title: 'Levantamento aéreo' },
  { still: stills.architectureDesert, title: 'Implantação concluída', clip: clips.archDesert },
]

/** Editorial index of frames from the films, each openable in the zoomable viewer. */
export function Archive() {
  const [open, setOpen] = useState<number | null>(null)
  const list = useRef<HTMLUListElement>(null)

  // Each frame opens like a shutter as it enters, then drifts with a light parallax
  useLayoutEffect(() => {
    const el = list.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-tile]').forEach((tile) => {
        const img = tile.querySelector('[data-img]')
        gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: tile, start: 'top 85%', once: true } })
        gsap.fromTo(tile.querySelector('[data-inner]'), { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: tile, start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.fromTo(tile.querySelector('[data-meta]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, delay: 0.4, ease: 'power3.out', scrollTrigger: { trigger: tile, start: 'top 85%', once: true } })
      })
    }, el)
    return () => ctx.revert()
  }, [])
  return (
    <section id="arquivo" data-dest="arquivo" className={`${s.section} ${s.archive}`} aria-labelledby="arch-title">
      <header className={`${s.head} ${s.headSplit}`}>
        <div>
          <p className="mono">
            <span className={s.idx}>09</span> Arquivo de campo
          </p>
          <Lines id="arch-title" className={`display ${s.h2}`} lines={['Quadros', 'para ver de perto.']} emphasis={1} />
        </div>
        <p className={s.lede}>Seis quadros extraídos dos filmes, em resolução nativa. Abra qualquer um para ampliar e percorrer os detalhes.</p>
      </header>
      <ul ref={list} className={s.mosaic}>
        {ITEMS.map((it, i) => (
          <li key={it.still.id} className={s[`m${i}`]} data-tile>
            <button className={s.tile} onClick={() => setOpen(i)} data-cursor="Ampliar" aria-label={`Ampliar: ${it.title}`}>
              <span className={s.tileImg} data-img>
                <span className={s.tileInner} data-inner>
                  {it.clip ? <LoopClip still={it.still} clip={it.clip} sizes="(max-width: 760px) 100vw, 50vw" /> : <Picture still={it.still} sizes="(max-width: 760px) 100vw, 50vw" />}
                </span>
                {it.clip && <span className={`mono ${s.live}`}>● filme</span>}
              </span>
              <span className={s.tileMeta} data-meta>
                <span className="mono">
                  {String(i + 1).padStart(2, '0')} · {it.still.film} · {timecode(it.still.time)}
                </span>
                <span className={s.tileTitle}>{it.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={ITEMS} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}
