import { useEffect, useState } from 'react'
import { TEXTOS } from '../config/textos'
import { EMPRESA, MSG_GERAL, linkWhats } from '../config/empresa'
import { asset } from '../lib/eventos'
import { IcoFechar, IcoMenu, IcoWhats } from './Icones'

export default function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])

  return (
    <header className='cabecalho' data-rolou={rolou || undefined} data-aberto={aberto || undefined}>
      <div className='cabecalho__barra wrap'>
        <a className='cabecalho__logo' href='#inicio' aria-label={`${EMPRESA.nome}, voltar ao início`}>
          <img src={asset('img/logo-m3t.webp')} alt='' width={809} height={601} />
        </a>
        <nav className='cabecalho__nav' aria-label='Seções do site'>
          {TEXTOS.menu.map(m => (
            <a key={m.href} href={m.href} onClick={() => setAberto(false)}>
              {m.rotulo}
            </a>
          ))}
        </nav>
        <a className='btn btn--whats cabecalho__whats' href={linkWhats(MSG_GERAL)} target='_blank' rel='noopener noreferrer'>
          <IcoWhats /> <span>{EMPRESA.whatsappExibicao}</span>
        </a>
        <button type='button' className='cabecalho__menu' aria-expanded={aberto} aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto(a => !a)}>
          {aberto ? <IcoFechar /> : <IcoMenu />}
        </button>
      </div>
    </header>
  )
}
