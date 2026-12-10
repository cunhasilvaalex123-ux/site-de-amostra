import { useState } from 'react'
import { TEXTOS } from '../config/textos'
import { CLIENTES } from '../config/clientes'
import { SERVICOS } from '../config/servicos'
import { EMPRESA, MSG_GERAL, linkWhats } from '../config/empresa'
import { asset } from '../lib/eventos'
import CurvasDeNivel from './CurvasDeNivel'
import { IcoEmail, IcoPino, IcoWhats } from './Icones'

/** COMO FUNCIONA: os passos são uma sequência de verdade, por isso numerados */
export function Processo() {
  const P = TEXTOS.processo
  return (
    <section className='processo' id='como-funciona'>
      <div className='wrap'>
        <h2 className='titulo-secao'>{P.titulo}</h2>
        <ol className='processo__lista'>
          {P.passos.map((p, i) => (
            <li key={p.t}>
              <span className='processo__n'>{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Clientes() {
  const C = TEXTOS.clientes
  return (
    <section className='clientes' id='clientes'>
      <div className='wrap'>
        <h2 className='titulo-secao'>{C.titulo}</h2>
        <p className='lead'>{C.lead}</p>
        <ul className='clientes__grade'>
          {CLIENTES.map(c => (
            <li key={c.nome}>
              <img src={asset(c.logo)} alt={c.nome} loading='lazy' />
              {c.nota && <small>{c.nota}</small>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** DÚVIDAS: abas por serviço, respostas em <details> (abrem sem JavaScript) */
export function Duvidas() {
  const D = TEXTOS.duvidas
  const [aba, setAba] = useState(0)
  const s = SERVICOS[aba]
  return (
    <section className='duvidas' id='duvidas'>
      <div className='wrap duvidas__grade'>
        <div>
          <h2 className='titulo-secao'>{D.titulo}</h2>
          <p className='lead'>{D.lead}</p>
          <div className='duvidas__abas' role='tablist' aria-label='Serviço'>
            {SERVICOS.map((sv, i) => (
              <button key={sv.slug} type='button' role='tab' aria-selected={i === aba} onClick={() => setAba(i)}>
                {sv.nome}
              </button>
            ))}
          </div>
        </div>
        <div role='tabpanel' aria-label={s.nome} className='duvidas__lista'>
          {s.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Rodape() {
  const C = TEXTOS.contato
  return (
    <footer className='rodape escuro' id='contato'>
      <CurvasDeNivel className='rodape__curvas' morros={[{ x: 1100, y: 300, r: 460, n: 18, seed: 2.4 }]} />
      <div className='wrap rodape__grade'>
        <div>
          <img className='rodape__logo' src={asset('img/logo-m3t-clara.webp')} alt={EMPRESA.nome} width={809} height={601} loading='lazy' />
          <p className='rodape__slogan'>{EMPRESA.slogan}</p>
        </div>
        <div>
          <h2 className='titulo-secao'>{C.titulo}</h2>
          <p className='lead'>{C.lead}</p>
          <ul className='rodape__contatos'>
            <li>
              <IcoWhats />
              <a href={linkWhats(MSG_GERAL)} target='_blank' rel='noopener noreferrer'>
                {EMPRESA.whatsappExibicao}
              </a>
            </li>
            <li>
              <IcoEmail />
              <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
            </li>
            <li>
              <IcoPino />
              <a href={EMPRESA.mapa} target='_blank' rel='noopener noreferrer'>
                {EMPRESA.endereco}, {EMPRESA.cidade} - {EMPRESA.uf}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className='wrap rodape__base'>
        <p>
          © {new Date().getFullYear()} {EMPRESA.nome}. Antiga {EMPRESA.nomeAntigo}.
        </p>
        <a href='#inicio'>Voltar ao início</a>
      </div>
    </footer>
  )
}
