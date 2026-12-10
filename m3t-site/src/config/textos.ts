import { EMPRESA } from './empresa'

/**
 * TEXTOS DAS SEÇÕES — edite aqui o que aparece no site (fora os serviços, que ficam em servicos.ts).
 */
export const TEXTOS = {
  abertura: {
    /** false = o site abre direto, sem a animação de entrada */
    ativa: true
  },

  menu: [
    { rotulo: 'Quem somos', href: '#quem-somos' },
    { rotulo: 'Serviços', href: '#servicos' },
    { rotulo: 'Em ação', href: '#em-acao' },
    { rotulo: 'Clientes', href: '#clientes' },
    { rotulo: 'Dúvidas', href: '#duvidas' },
    { rotulo: 'Contato', href: '#contato' }
  ],

  hero: {
    /** Título gigante atrás do Renato (duas linhas) */
    tituloGrande: ['TOPOGRAFIA', 'E AGRIMENSURA'],
    /** H1 de verdade (o que o Google lê) */
    h1: 'Topografia, georreferenciamento e batimetria em Mantena e região',
    slogan: EMPRESA.slogan,
    fotoAlt: 'Renato, da M3T Engenharia e Agrimensura, com o boné da empresa',
    legendaFoto: `${EMPRESA.atendente} · M3T`,
    local: 'Mantena · Minas Gerais'
  },

  sobre: {
    titulo: 'Medida certa desde 2013',
    /** Texto oficial do site atual da M3T */
    paragrafos: [
      'Desde 2013, a M3T, que nasceu se chamando Mensur, evoluiu e se dedica mais do que nunca a entregar projetos de engenharia, topografia, aerofotogrametria, batimetria, georreferenciamento, consultoria técnica em obras civis e pesadas, saneamento, transmissões e parcelamento de solos.',
      'O comprometimento, a atenção e a precisão dos dados estão no alicerce das nossas ações. Na M3T entendemos que informações exatas geram rapidez e segurança na tomada de decisões.',
      'Aplicamos juntos alta tecnologia, padrão nas soluções e transparência nas relações com parceiros, o que garante ações coordenadas, agilidade e a entrega perfeita do que foi contratado.'
    ],
    /** Fatos curtos ao lado do texto (só coisas confirmadas) */
    fatos: [
      { valor: '2013', rotulo: 'ano em que a empresa começou, ainda como Mensur' },
      { valor: '6', rotulo: 'tipos de levantamento, do lote urbano ao fundo da represa' },
      { valor: 'Mantena', rotulo: 'base da equipe, na divisa de Minas com o Espírito Santo' }
    ],
    legendaMarcos: 'Marcos de concreto da M3T: cada um identifica o ponto medido e quem mediu.'
  },

  servicos: {
    titulo: 'Nossos serviços',
    lead: 'Arraste para o lado e toque no serviço do meio para pedir orçamento dele.'
  },

  emAcao: {
    titulo: 'Veja a medição acontecer',
    lead: 'Cada serviço, do campo à planta. Role a página e acompanhe o equipamento trabalhando, com as leituras ao vivo.',
    aviso: 'Cena ilustrativa: terreno e números são exemplos.'
  },

  destaqueBatimetria: {
    selo: 'Destaque da região',
    titulo: 'Medimos o que está debaixo d’água',
    texto:
      'Represas, reservatórios de usina, rios e lagoas de tratamento: a M3T é uma das poucas empresas da região que fazem batimetria. A equipe sai de Mantena com barco, ecobatímetro e GNSS, sem você precisar trazer gente da capital.',
    botao: 'Pedir orçamento de batimetria'
  },

  processo: {
    titulo: 'Como funciona',
    passos: [
      { t: 'Você conta o que precisa', d: 'Marque as opções do orçamento ou chame no WhatsApp. Mande a localização e o que tiver em mãos.' },
      { t: 'O profissional responde', d: 'A M3T analisa o local e o objetivo e responde pelo WhatsApp com a proposta e o prazo.' },
      { t: 'Medição em campo', d: 'A equipe vai ao local com o equipamento certo para cada parte do terreno.' },
      { t: 'Processamento', d: 'Os dados viram planta, memorial, modelo 3D ou relatório, conforme o serviço.' },
      { t: 'Entrega com responsabilidade técnica', d: 'Você recebe os arquivos e os documentos assinados para usar no cartório, na prefeitura ou na obra.' }
    ]
  },

  clientes: {
    titulo: 'Quem já confiou na M3T',
    lead: 'Empresas, órgãos públicos e proprietários que contrataram nossos levantamentos.'
  },

  duvidas: {
    titulo: 'Dúvidas frequentes',
    lead: 'Respostas curtas, escolhidas a partir das perguntas que mais chegam para cada serviço.'
  },

  orcamento: {
    titulo: 'Peça seu orçamento',
    lead: 'Marque as opções, informe onde fica e mande pelo WhatsApp. Quem passa o valor e o prazo é o profissional da M3T, depois de entender o seu caso.',
    semPreco: 'Sem preço automático: cada levantamento depende do local e do objetivo.'
  },

  contato: {
    titulo: 'Fale com a M3T',
    lead: 'Atendemos Mantena, o Vale do Rio Doce e o noroeste do Espírito Santo.'
  },

  mascote: {
    /** Frases que o balão da formiguinha alterna */
    baloes: [`Fale com o ${EMPRESA.atendente}!`, 'Pede seu orçamento aqui?', 'Entre em contato com a gente!'],
    nome: 'Formiguinha da M3T'
  }
}
