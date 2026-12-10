import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { PERGUNTAS_COMUNS, SERVICOS, type Pergunta } from '../config/servicos'
import { TEXTOS } from '../config/textos'
import { EMPRESA, linkWhats } from '../config/empresa'
import { aoAbrirOrcamento } from '../lib/eventos'
import { fmtArea, type ResultadoMapa } from '../lib/area'
import MiniCena from './MiniCena'
import { IcoCheck, IcoMapa, IcoWhats } from './Icones'

const MapaArea = lazy(() => import('./MapaArea'))

/**
 * ORÇAMENTO (fluxo do GeoMarco, SEM PREÇO): o cliente marca o serviço e as opções; digita só nome, WhatsApp e
 * localização; a mensagem sai pronta para o WhatsApp da M3T. As perguntas vêm de src/config/servicos.ts.
 */
type Respostas = Record<string, string[]>

const mascaraFone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export default function Orcamento() {
  const O = TEXTOS.orcamento
  const [slug, setSlug] = useState<string | null>(null)
  const [resp, setResp] = useState<Respostas>({})
  const [nome, setNome] = useState('')
  const [fone, setFone] = useState('')
  const [local, setLocal] = useState('')
  const [mapaAberto, setMapaAberto] = useState(false)
  const [mapa, setMapa] = useState<ResultadoMapa>({})
  const [tentou, setTentou] = useState(false)

  useEffect(
    () =>
      aoAbrirOrcamento(s => {
        if (s && SERVICOS.some(x => x.slug === s)) {
          setSlug(s)
          setResp({})
        }
      }),
    []
  )

  const servico = SERVICOS.find(s => s.slug === slug) ?? null
  const perguntas: Pergunta[] = servico ? [servico.tamanho, ...servico.perguntas, ...PERGUNTAS_COMUNS] : []

  const marcar = (q: Pergunta, op: string) =>
    setResp(r => {
      const atual = r[q.id] ?? []
      if (q.tipo === 'uma') return { ...r, [q.id]: atual[0] === op ? [] : [op] }
      return { ...r, [q.id]: atual.includes(op) ? atual.filter(x => x !== op) : [...atual, op] }
    })

  const digitos = fone.replace(/\D/g, '')
  const temLocal = local.trim().length >= 3 || !!mapa.ponto
  const erros = {
    servico: !servico,
    nome: nome.trim().length < 2,
    fone: digitos.length < 10,
    local: !temLocal
  }
  const valido = !Object.values(erros).some(Boolean)

  const mensagem = useMemo(() => {
    if (!servico) return ''
    const linhas = [`Olá, ${EMPRESA.atendente}! Vim pelo site da M3T e quero um orçamento.`, '', `*Serviço:* ${servico.nome}`]
    perguntas.forEach(q => {
      const r = resp[q.id]
      if (r?.length) linhas.push(`*${q.texto.replace(/\?$/, '')}:* ${r.join(', ')}`)
    })
    if (mapa.areaM2) linhas.push(`*Área desenhada no mapa:* ${fmtArea(mapa.areaM2)} (${mapa.vertices} vértices)`)
    linhas.push('')
    if (local.trim()) linhas.push(`*Localização:* ${local.trim()}`)
    if (mapa.ponto) linhas.push(`*Ponto no mapa:* https://maps.google.com/?q=${mapa.ponto[0].toFixed(6)},${mapa.ponto[1].toFixed(6)}`)
    linhas.push(`*Nome:* ${nome.trim()}`, `*WhatsApp:* ${fone}`)
    return linhas.join('\n')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [servico, resp, mapa, local, nome, fone])

  const enviar = () => {
    setTentou(true)
    if (!valido) {
      const alvo = erros.servico ? 'orc-servicos' : erros.nome ? 'orc-nome' : erros.fone ? 'orc-fone' : 'orc-local'
      document.getElementById(alvo)?.focus()
      return
    }
    window.open(linkWhats(mensagem), '_blank', 'noopener')
  }

  const respondidas = perguntas.filter(q => resp[q.id]?.length).length

  return (
    <section className='orcamento' id='orcamento'>
      <div className='wrap'>
        <h2 className='titulo-secao'>{O.titulo}</h2>
        <p className='lead'>{O.lead}</p>
      </div>
      <div className='wrap orcamento__grade'>
        <div className='orcamento__form'>
          {/* 1. serviço */}
          <fieldset className='orc-bloco'>
            <legend>
              <span className='orc-bloco__n'>1</span> Qual serviço?
            </legend>
            <div className='orc-servicos' id='orc-servicos' tabIndex={-1} role='radiogroup' aria-label='Serviço'>
              {SERVICOS.map(s => (
                <button
                  key={s.slug}
                  type='button'
                  role='radio'
                  aria-checked={slug === s.slug}
                  className='orc-servico'
                  onClick={() => {
                    setSlug(s.slug)
                    setResp({})
                  }}
                >
                  <span>{s.nome}</span>
                  {s.destaque && <small>Destaque</small>}
                </button>
              ))}
            </div>
            {tentou && erros.servico && <p className='orc-erro'>Escolha o serviço para continuar.</p>}
          </fieldset>

          {/* 2. checklist do serviço */}
          {servico && (
            <fieldset className='orc-bloco' key={servico.slug}>
              <legend>
                <span className='orc-bloco__n'>2</span> Marque o que se aplica
              </legend>
              <p className='orc-dica'>Tudo é opcional nesta parte: quanto mais você marcar, mais rápida e certa fica a resposta.</p>
              {perguntas.map(q => (
                <div className='orc-pergunta' key={q.id} role='group' aria-label={q.texto}>
                  <p className='orc-pergunta__t'>
                    {q.texto}
                    {q.tipo === 'varias' && <small>pode marcar mais de uma</small>}
                  </p>
                  <div className='orc-opcoes'>
                    {q.opcoes.map(op => {
                      const on = resp[q.id]?.includes(op) ?? false
                      return (
                        <button key={op} type='button' className='orc-opcao' aria-pressed={on} onClick={() => marcar(q, op)}>
                          {on && <IcoCheck />}
                          {op}
                        </button>
                      )
                    })}
                  </div>
                  {q.ajuda && <p className='orc-dica'>{q.ajuda}</p>}
                </div>
              ))}
              <div className='orc-pergunta'>
                <p className='orc-pergunta__t'>Quer desenhar a área no mapa?</p>
                {!mapaAberto ? (
                  <button type='button' className='orc-opcao orc-opcao--mapa' onClick={() => setMapaAberto(true)}>
                    <IcoMapa /> Abrir o mapa
                  </button>
                ) : (
                  <Suspense fallback={<p className='orc-dica'>Carregando o mapa…</p>}>
                    <MapaArea onChange={setMapa} />
                  </Suspense>
                )}
              </div>
            </fieldset>
          )}

          {/* 3. dados */}
          <fieldset className='orc-bloco'>
            <legend>
              <span className='orc-bloco__n'>{servico ? 3 : 2}</span> Seus dados
            </legend>
            <div className='orc-campos'>
              <label>
                <span>Seu nome</span>
                <input id='orc-nome' value={nome} onChange={e => setNome(e.target.value)} autoComplete='name' aria-invalid={tentou && erros.nome} />
                {tentou && erros.nome && <em className='orc-erro'>Escreva seu nome.</em>}
              </label>
              <label>
                <span>Seu WhatsApp</span>
                <input
                  id='orc-fone'
                  value={fone}
                  onChange={e => setFone(mascaraFone(e.target.value))}
                  inputMode='tel'
                  autoComplete='tel-national'
                  placeholder='(33) 99999-9999'
                  aria-invalid={tentou && erros.fone}
                />
                {tentou && erros.fone && <em className='orc-erro'>Escreva o número com DDD.</em>}
              </label>
              <label className='orc-campos__largo'>
                <span>Onde fica?</span>
                <input
                  id='orc-local'
                  value={local}
                  onChange={e => setLocal(e.target.value)}
                  placeholder='Endereço, nome da fazenda e cidade, ou link do Google Maps'
                  aria-invalid={tentou && erros.local}
                />
                {tentou && erros.local && <em className='orc-erro'>Informe a localização ou marque o ponto no mapa.</em>}
              </label>
            </div>
          </fieldset>
        </div>

        {/* resumo: a mensagem que vai para o WhatsApp */}
        <aside className='orcamento__resumo'>
          <div className='orc-resumo'>
            <MiniCena kind={servico?.cena.kind ?? null} />
            <div className='orc-resumo__corpo'>
              <p className='orc-resumo__t'>{servico ? servico.nome : 'Escolha um serviço'}</p>
              <p className='orc-resumo__sub'>{servico ? `${respondidas} de ${perguntas.length} perguntas marcadas` : O.semPreco}</p>
              {servico && <pre className='orc-resumo__msg'>{mensagem}</pre>}
              <button type='button' className='btn btn--whats orc-enviar' onClick={enviar}>
                <IcoWhats /> Enviar pelo WhatsApp
              </button>
              <p className='orc-resumo__nota'>
                Vai para {EMPRESA.whatsappExibicao}. {O.semPreco}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
