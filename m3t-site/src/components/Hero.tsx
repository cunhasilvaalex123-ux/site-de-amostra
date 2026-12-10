import { TEXTOS } from '../config/textos'
import { MSG_GERAL, linkWhats } from '../config/empresa'
import { abrirOrcamento, asset } from '../lib/eventos'
import CurvasDeNivel from './CurvasDeNivel'
import { IcoWhats } from './Icones'

/**
 * TOPO: o título gigante TOPOGRAFIA E AGRIMENSURA atrás, o Renato recortado na frente,
 * o H1, o slogan e os dois botões. `pronto` liga a entrada depois da abertura.
 */
export default function Hero({ pronto }: { pronto: boolean }) {
  const H = TEXTOS.hero
  return (
    <section className='hero' id='inicio' data-pronto={pronto || undefined}>
      <CurvasDeNivel className='hero__curvas' />
      <div className='hero__titulo' aria-hidden='true'>
        {H.tituloGrande.map((l, i) => (
          <span key={l} style={{ transitionDelay: `${0.08 + i * 0.12}s` }}>
            {l}
          </span>
        ))}
      </div>
      <figure className='hero__foto'>
        <picture>
          <source media='(max-width: 700px)' srcSet={asset('img/renato-560.webp')} />
          <img src={asset('img/renato.webp')} alt={H.fotoAlt} width={780} height={1540} fetchPriority='high' />
        </picture>
        <figcaption>{H.legendaFoto}</figcaption>
      </figure>
      <div className='hero__texto wrap'>
        <p className='hero__local'>{H.local}</p>
        <h1>{H.h1}</h1>
        <p className='hero__slogan'>{H.slogan}</p>
        <div className='hero__acoes'>
          <button type='button' className='btn btn--verde' onClick={() => abrirOrcamento()}>
            Pedir orçamento
          </button>
          <a className='btn btn--contorno' href={linkWhats(MSG_GERAL)} target='_blank' rel='noopener noreferrer'>
            <IcoWhats /> Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
