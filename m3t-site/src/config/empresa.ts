/**
 * DADOS DA EMPRESA — fonte única. Mudou telefone, e-mail ou endereço? Troque aqui e o site inteiro acompanha.
 */
export const EMPRESA = {
  nome: 'M3T Engenharia e Agrimensura',
  nomeCurto: 'M3T',
  nomeAntigo: 'Mensur',
  desde: 2013,
  slogan: 'A medida certa para avanços precisos',

  /** Número que recebe TODOS os botões de WhatsApp do site (só dígitos: 55 + DDD + número) */
  whatsapp: '5531991745368',
  whatsappExibicao: '(31) 99174-5368',
  /** Nome de quem atende, usado no balão do mascote e nas mensagens */
  atendente: 'Renato',

  email: 'renato@m3t.com.br',
  endereco: 'Rua Hayda de Souza, 195, Santos Prates I',
  cidade: 'Mantena',
  uf: 'MG',
  /** Link do endereço no Google Maps */
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Hayda+de+Souza+195+Santos+Prates+Mantena+MG',
  dominio: 'm3t.com.br'
}

/** Monta o link do WhatsApp com a mensagem já escrita */
export const linkWhats = (texto: string) => `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`

/** Mensagem padrão dos botões gerais (sem serviço escolhido) */
export const MSG_GERAL = `Olá, ${EMPRESA.atendente}! Vim pelo site da M3T e quero falar sobre um serviço.`
