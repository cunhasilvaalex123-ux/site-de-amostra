import { BeforeAfter } from '../components/media/BeforeAfter'
import { Lines } from '../components/ui/Lines'
import { Reveal } from '../components/ui/Reveal'
import { stills, timecode } from '../content/media'
import s from './Sections.module.css'

export function Layers() {
  return (
    <section id="camadas" data-dest="camadas" className={`${s.section} ${s.layers}`} aria-labelledby="layers-title">
      <header className={`${s.head} ${s.headSplit}`}>
        <div>
          <p className="mono">
            <span className={s.idx}>08</span> Antes e depois
          </p>
          <Lines id="layers-title" className={`display ${s.h2}`} lines={['A paisagem,', 'e a leitura dela.']} emphasis={1} />
        </div>
        <p className={s.lede}>
          Arraste a divisória: à esquerda, o vale como a câmera o vê; à direita, o mesmo enquadramento com o relevo descrito em curvas de nível — a linguagem com que o terreno passa a ser medido e projetado.
        </p>
      </header>
      <Reveal>
        <BeforeAfter before={stills.valleyRaw} after={stills.valleyContours} beforeLabel="imagem aérea" afterLabel="curvas de nível" />
      </Reveal>
      <p className={`mono ${s.caption}`}>
        Dois quadros do mesmo plano com câmera estática — filme 3a94, {timecode(stills.valleyRaw.time)} e {timecode(stills.valleyContours.time)}. As curvas fazem parte da filmagem e são ilustrativas; não representam um levantamento real.
      </p>
    </section>
  )
}
