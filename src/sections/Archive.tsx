import { useState } from 'react'
import { Lightbox } from '../components/media/Lightbox'
import { Lines } from '../components/ui/Lines'
import { Picture } from '../components/ui/Picture'
import { stills, timecode } from '../content/media'
import s from './Sections.module.css'

const ITEMS = [
  { still: stills.lensContours, title: 'O terreno refletido no instrumento' },
  { still: stills.surveyorRidge, title: 'Estação em encosta, primeira luz' },
  { still: stills.contourModel, title: 'Relevo descrito em curvas' },
  { still: stills.dtmDesert, title: 'Modelo digital de terreno' },
  { still: stills.droneDesert, title: 'Levantamento aéreo' },
  { still: stills.architectureDesert, title: 'Implantação concluída' },
]

/** Editorial index of frames from the films, each openable in the zoomable viewer. */
export function Archive() {
  const [open, setOpen] = useState<number | null>(null)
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
      <ul className={s.mosaic}>
        {ITEMS.map((it, i) => (
          <li key={it.still.id} className={s[`m${i}`]}>
            <button className={s.tile} onClick={() => setOpen(i)} data-cursor="Ampliar" aria-label={`Ampliar: ${it.title}`}>
              <span className={s.tileImg}>
                <Picture still={it.still} sizes="(max-width: 760px) 100vw, 50vw" />
              </span>
              <span className={s.tileMeta}>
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
