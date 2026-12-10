import { TEXTOS } from '../config/textos'
import { asset } from '../lib/eventos'

export default function Sobre() {
  const S = TEXTOS.sobre
  return (
    <section className='sobre' id='quem-somos'>
      <div className='wrap sobre__grade'>
        <div>
          <h2 className='titulo-secao'>{S.titulo}</h2>
          <div className='sobre__texto'>
            {S.paragrafos.map(p => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
        <aside className='sobre__lado'>
          <dl className='sobre__fatos'>
            {S.fatos.map(f => (
              <div key={f.valor}>
                <dt>{f.valor}</dt>
                <dd>{f.rotulo}</dd>
              </div>
            ))}
          </dl>
          <figure className='sobre__marcos'>
            <img src={asset('img/marcos-m3t.webp')} alt='Dois marcos de metal da M3T, com o nome da empresa e o código do ponto' width={420} height={439} loading='lazy' />
            <figcaption>{S.legendaMarcos}</figcaption>
          </figure>
        </aside>
      </div>
    </section>
  )
}
