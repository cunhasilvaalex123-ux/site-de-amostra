import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Abertura from './components/Abertura'
import Cabecalho from './components/Cabecalho'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Servicos from './components/Servicos'
import EmAcao from './components/EmAcao'
import Orcamento from './components/Orcamento'
import Mascote from './components/Mascote'
import { Clientes, Duvidas, Processo, Rodape } from './components/Secoes'
import { reduzMovimento } from './lib/eventos'

/**
 * ORDEM DAS SEÇÕES DA PÁGINA. Para mudar a ordem, mova as linhas abaixo.
 */
export default function App() {
  const [pronto, setPronto] = useState(false)

  // rolagem suave (desligada para quem pediu menos movimento)
  useEffect(() => {
    if (reduzMovimento()) return
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -64 } })
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <a className='pular-link' href='#conteudo'>
        Pular para o conteúdo
      </a>
      <Abertura onFim={() => setPronto(true)} />
      <Cabecalho />
      <main id='conteudo'>
        <Hero pronto={pronto} />
        <Sobre />
        <Servicos />
        <EmAcao />
        <Processo />
        <Orcamento />
        <Clientes />
        <Duvidas />
      </main>
      <Rodape />
      <Mascote pronto={pronto} />
    </>
  )
}
