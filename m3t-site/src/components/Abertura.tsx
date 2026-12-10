import { useEffect, useState } from 'react'
import { reduzMovimento } from '../lib/eventos'
import { TEXTOS } from '../config/textos'

/**
 * ABERTURA (uma vez por visita):
 *  1. as letras M · 3 · T acendem uma a uma, com brilho (inspirada na abertura do GeoForma)
 *  2. TOPOGRAFIA / AGRIMENSURA aparecem em contorno e se preenchem (inspirada no site Topografia e Agrimensura)
 *  3. a cortina sobe e revela o topo do site, com o Renato na frente do título
 * Pula com clique, toque, tecla ou no botão. Quem pediu menos movimento no aparelho não vê a abertura.
 * Para desligar: TEXTOS.abertura.ativa = false (src/config/textos.ts).
 */
const CHAVE = 'm3t-abertura-vista'
const TEMPO = { palavras: 1850, sobe: 3700, fim: 4500 }

export default function Abertura({ onFim }: { onFim: () => void }) {
  const [fase, setFase] = useState<'marca' | 'palavras' | 'sobe' | 'fim'>(() => {
    if (!TEXTOS.abertura.ativa || reduzMovimento()) return 'fim'
    try {
      if (sessionStorage.getItem(CHAVE) === '1') return 'fim'
    } catch {
      /* armazenamento bloqueado: mostra a abertura */
    }
    return 'marca'
  })

  useEffect(() => {
    if (fase === 'fim') {
      onFim()
      return
    }
    document.documentElement.classList.add('abrindo')
    const t1 = setTimeout(() => setFase(f => (f === 'marca' ? 'palavras' : f)), TEMPO.palavras)
    const t2 = setTimeout(() => setFase(f => (f === 'fim' ? f : 'sobe')), TEMPO.sobe)
    const t3 = setTimeout(() => setFase('fim'), TEMPO.fim)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase === 'fim'])

  useEffect(() => {
    if (fase !== 'fim') return
    document.documentElement.classList.remove('abrindo')
    try {
      sessionStorage.setItem(CHAVE, '1')
    } catch {
      /* ignora */
    }
  }, [fase])

  useEffect(() => {
    if (fase === 'fim') return
    const pular = () => setFase(f => (f === 'fim' || f === 'sobe' ? f : 'sobe'))
    const tecla = (e: KeyboardEvent) => e.key !== 'Tab' && pular()
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [fase])

  useEffect(() => {
    if (fase !== 'sobe') return
    const t = setTimeout(() => setFase('fim'), 800)
    return () => clearTimeout(t)
  }, [fase])

  if (fase === 'fim') return null
  return (
    <div className='abertura' data-fase={fase} onPointerDown={() => setFase(f => (f === 'sobe' ? f : 'sobe'))}>
      <div className='abertura__marca' aria-hidden='true'>
        {['M', '3', 'T'].map((l, i) => (
          <span key={l} style={{ animationDelay: `${0.25 + i * 0.38}s` }}>
            {l}
          </span>
        ))}
        <small>Engenharia e Agrimensura</small>
      </div>
      <div className='abertura__palavras' aria-hidden='true'>
        <span data-texto='TOPOGRAFIA'>TOPOGRAFIA</span>
        <span data-texto='AGRIMENSURA'>AGRIMENSURA</span>
      </div>
      <button type='button' className='abertura__pular' onClick={() => setFase('sobe')}>
        Pular abertura
      </button>
    </div>
  )
}
