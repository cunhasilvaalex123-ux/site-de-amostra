import { useEffect, useState } from 'react'
import { TEXTOS } from '../config/textos'
import { EMPRESA, MSG_GERAL, linkWhats } from '../config/empresa'
import { asset } from '../lib/eventos'
import { IcoFechar, IcoWhats } from './Icones'

/**
 * MASCOTE: a formiguinha da M3T fica junto ao botão flutuante do WhatsApp, com um balão de fala que alterna
 * frases (TEXTOS.mascote.baloes). O balão pode ser fechado e não volta mais nesta visita. Tudo leva ao WhatsApp.
 * No celular ela fica menor. Ela some enquanto o orçamento está na tela, para não cobrir o resumo e o botão de enviar.
 */
const CHAVE = 'm3t-balao-fechado'

export default function Mascote({ pronto }: { pronto: boolean }) {
  const frases = TEXTOS.mascote.baloes
  const [i, setI] = useState(0)
  const [balao, setBalao] = useState(false)
  const [escondido, setEscondido] = useState(false)

  useEffect(() => {
    if (!pronto) return
    let fechado = false
    try {
      fechado = sessionStorage.getItem(CHAVE) === '1'
    } catch {
      /* ignora */
    }
    if (fechado) return
    // no celular o balão aparece por alguns segundos e sai sozinho, para não ficar sobre o texto
    const celular = window.innerWidth < 700
    const t = setTimeout(() => setBalao(true), 2200)
    const t2 = celular ? setTimeout(() => setBalao(false), 11000) : 0
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [pronto])

  useEffect(() => {
    if (!balao) return
    const t = setInterval(() => setI(v => (v + 1) % frases.length), 5200)
    return () => clearInterval(t)
  }, [balao, frases.length])

  useEffect(() => {
    const alvo = document.getElementById('orcamento')
    if (!alvo) return
    const io = new IntersectionObserver(([e]) => setEscondido(e.isIntersecting), { threshold: 0.15 })
    io.observe(alvo)
    return () => io.disconnect()
  }, [])

  const fechar = () => {
    setBalao(false)
    try {
      sessionStorage.setItem(CHAVE, '1')
    } catch {
      /* ignora */
    }
  }

  const href = linkWhats(MSG_GERAL)
  return (
    <div className='mascote' data-pronto={pronto || undefined} data-escondido={escondido || undefined}>
      {balao && (
        <div className='mascote__balao' role='status'>
          <a href={href} target='_blank' rel='noopener noreferrer' key={i}>
            {frases[i]}
          </a>
          <button type='button' onClick={fechar} aria-label='Fechar o balão'>
            <IcoFechar />
          </button>
        </div>
      )}
      <a className='mascote__link' href={href} target='_blank' rel='noopener noreferrer' aria-label={`Falar com a M3T pelo WhatsApp ${EMPRESA.whatsappExibicao}`}>
        <img className='mascote__formiga' src={asset('img/mascote.webp')} alt='' width={294} height={609} />
        <span className='mascote__botao'>
          <IcoWhats />
        </span>
      </a>
    </div>
  )
}
