/* =====================================================================
   GeoMarco Topografia & Engenharia — CONFIGURAÇÃO EDITÁVEL
   Empresa FICTÍCIA. Todos os preços são VALORES DE EXEMPLO.
   Troque aqui textos, preços, número do WhatsApp e protocolos de teste.
   ===================================================================== */
window.GEO_CONFIG = {
  empresa: {
    nome: "GeoMarco Topografia & Engenharia",
    curto: "GeoMarco",
    whatsapp: "5533998433621", // só dígitos: DDI + DDD + número
    telefoneExibicao: "(33) 99843-3621",
    email: "contato@geomarco.exemplo",
    endereco: "Rua dos Agrimensores, 120 — Centro, Teófilo Otoni – MG (endereço fictício)",
    horario: ["Seg a sex: 8h às 18h", "Sábado: 8h às 12h"],
    redes: [
      { nome: "Instagram", url: "#" },
      { nome: "Facebook", url: "#" },
      { nome: "LinkedIn", url: "#" }
    ],
    sede: { lat: -17.8575, lng: -41.5053 }, // Teófilo Otoni – MG
    creditos: "Site demonstrativo desenvolvido por Vortex Digital"
  },

  /* ---------- Unidades de área (m² por unidade) ---------- */
  unidades: {
    m2: { nome: "m²", m2: 1 },
    ha: { nome: "hectare (ha)", m2: 10000 },
    alqMG: { nome: "alqueire mineiro", m2: 48400 },
    alqSP: { nome: "alqueire paulista", m2: 24200 }
  },

  /* ---------- Serviços e tabela de preços DE EXEMPLO ----------
     cobranca.tipo:
       "m2"  → fixo + taxa × m²
       "ha"  → fixo + taxa × hectares
       "m2min" → taxa × m², com valor mínimo
  -------------------------------------------------------------- */
  servicos: [
    {
      id: "planialtimetrico",
      nome: "Levantamento planialtimétrico",
      rotulo: "Urbano",
      img: "img/servico-planialtimetrico.webp",
      alt: "Topógrafo operando estação total em rua de paralelepípedo de cidade mineira",
      icone: "estacao",
      descricao: "Mede o terreno em planta e em altura: divisas, construções, árvores, postes e curvas de nível. É a base de qualquer projeto.",
      paraQuem: "Quem vai construir, reformar, comprar ou aprovar projeto na prefeitura.",
      cobranca: { tipo: "m2", fixo: 900, taxa: 0.6 },
      unidadeArea: "área do terreno",
      prazo: [5, 10]
    },
    {
      id: "rural",
      nome: "Levantamento topográfico rural",
      rotulo: "Rural",
      img: "img/servico-rural.webp",
      alt: "Dois topógrafos com receptor GNSS caminhando em pasto com afloramentos de granito",
      icone: "gnss",
      descricao: "Levantamento de sítios e fazendas com GNSS: perímetro, estradas, cursos d'água, sedes, cercas e relevo.",
      paraQuem: "Produtores rurais, compra e venda de terras, planejamento de cercas, açudes e estradas.",
      cobranca: { tipo: "ha", fixo: 1500, taxa: 45 },
      unidadeArea: "área do imóvel",
      prazo: [10, 20]
    },
    {
      id: "georreferenciamento",
      nome: "Georreferenciamento rural (INCRA/SIGEF)",
      rotulo: "Rural · Cartório",
      img: "img/servico-georreferenciamento.webp",
      alt: "Receptor GNSS sobre marco de concreto ao lado de cerca de arame farpado",
      icone: "marco",
      descricao: "Define os limites do imóvel rural com coordenadas oficiais, certificadas no SIGEF/INCRA, para averbar na matrícula.",
      paraQuem: "Quem vai vender, desmembrar, fazer inventário ou financiar um imóvel rural.",
      cobranca: { tipo: "ha", fixo: 3000, taxa: 60 },
      unidadeArea: "área do imóvel",
      prazo: [30, 90]
    },
    {
      id: "desmembramento",
      nome: "Desmembramento / unificação de lotes",
      rotulo: "Urbano · Cartório",
      img: "img/servico-desmembramento.webp",
      alt: "Topógrafo cravando estaca com linha de demarcação dividindo um lote de terra",
      icone: "regua",
      descricao: "Divide um lote em dois ou mais (ou junta lotes vizinhos) com planta, memorial e aprovação na prefeitura e no cartório.",
      paraQuem: "Herdeiros, quem quer vender parte do terreno ou juntar lotes para construir.",
      cobranca: { tipo: "m2", fixo: 1800, taxa: 0.5 },
      unidadeArea: "área total dos lotes",
      prazo: [15, 30]
    },
    {
      id: "usucapiao",
      nome: "Planta e memorial para usucapião",
      rotulo: "Regularização",
      img: null, // foto pendente: salve img/servico-usucapiao.webp e troque null pelo caminho
      alt: "Casa antiga com receptor GNSS posicionado na calçada em frente",
      icone: "documento",
      descricao: "Planta e memorial descritivo técnicos exigidos para usucapião judicial ou extrajudicial (em cartório).",
      paraQuem: "Quem mora ou usa o imóvel há anos e não tem escritura no próprio nome.",
      cobranca: { tipo: "m2", fixo: 2500, taxa: 0.7 },
      unidadeArea: "área do terreno",
      prazo: [15, 30]
    },
    {
      id: "locacao",
      nome: "Locação de obra",
      rotulo: "Construção",
      img: null, // foto pendente: salve img/servico-locacao.webp e troque null pelo caminho
      alt: "Gabarito de madeira com linhas de nylon marcando a fundação de uma obra",
      icone: "estacao",
      descricao: "Marca no chão, com precisão de estação total, onde ficam as fundações, pilares e paredes conforme o projeto.",
      paraQuem: "Construtoras, mestres de obras e quem vai começar a construir.",
      cobranca: { tipo: "m2", fixo: 800, taxa: 1.2 },
      unidadeArea: "área construída",
      prazo: [2, 5]
    },
    {
      id: "drone",
      nome: "Levantamento aéreo com drone",
      rotulo: "Aerofotogrametria",
      img: null, // foto pendente: salve img/servico-drone.webp e troque null pelo caminho
      alt: "Drone de mapeamento sobrevoando propriedade rural com montanhas de granito",
      icone: "drone",
      descricao: "Ortofoto de alta resolução, modelo 3D e curvas de nível de grandes áreas em poucas horas de voo.",
      paraQuem: "Fazendas, loteamentos, mineração, obras e áreas de difícil acesso.",
      cobranca: { tipo: "ha", fixo: 2000, taxa: 90 },
      unidadeArea: "área a sobrevoar",
      prazo: [7, 15]
    },
    {
      id: "arquitetonico",
      nome: "Projeto arquitetônico",
      rotulo: "Arquitetura",
      img: null, // foto pendente: salve img/servico-arquitetonico.webp e troque null pelo caminho
      alt: "Mesa de arquiteto com planta impressa e maquete branca de casa",
      icone: "predio",
      descricao: "Projeto da casa ou comercial: estudo, plantas, cortes, fachadas e aprovação na prefeitura, já sobre o levantamento do terreno.",
      paraQuem: "Quem vai construir ou ampliar e quer um projeto que cabe no terreno e no bolso.",
      cobranca: { tipo: "m2min", taxa: 35, minimo: 3000 },
      unidadeArea: "área construída",
      prazo: [20, 45]
    },
    {
      id: "asbuilt",
      nome: "As built / regularização de construção",
      rotulo: "Regularização",
      img: null, // foto pendente: salve img/servico-asbuilt.webp e troque null pelo caminho
      alt: "Casa contemporânea recém-construída com scanner a laser em tripé à frente",
      icone: "predio",
      descricao: "Mede a construção como ela está e gera as plantas para averbar, regularizar na prefeitura ou conseguir o habite-se.",
      paraQuem: "Quem construiu sem projeto aprovado, ampliou ou precisa averbar a construção.",
      cobranca: { tipo: "m2", fixo: 1500, taxa: 8 },
      unidadeArea: "área construída",
      prazo: [15, 30]
    }
  ],

  /* ---------- Multiplicadores e extras do orçamento (EXEMPLO) ---------- */
  orcamento: {
    pedidoMinimo: 800,
    faixa: { menos: 0.10, mais: 0.15 },
    relevo: [
      { id: "plano", nome: "Plano", fator: 1.0 },
      { id: "ondulado", nome: "Ondulado", fator: 1.2 },
      { id: "acidentado", nome: "Acidentado", fator: 1.45 }
    ],
    vegetacao: [
      { id: "limpo", nome: "Limpo", fator: 1.0 },
      { id: "pasto", nome: "Pasto / vegetação baixa", fator: 1.1 },
      { id: "mata", nome: "Mata fechada", fator: 1.3 }
    ],
    deslocamento: { kmIsento: 30, valorKm: 2.5, idaEVolta: true },
    urgencia: { acrescimo: 0.30, reducaoPrazo: 0.30 },
    extras: [
      { id: "drone", nome: "Levantamento com drone", valor: 900 },
      { id: "3d", nome: "Planta em 3D / maquete digital", valor: 600 },
      { id: "cartorio", nome: "Acompanhamento no cartório", valor: 450 },
      { id: "art", nome: "ART / RRT", valor: 120 }
    ]
  },

  /* ---------- Checklist de documentos por serviço ---------- */
  documentos: {
    _pessoais: ["RG e CPF do proprietário (e do cônjuge, se casado)", "Comprovante de endereço atualizado"],
    planialtimetrico: ["Matrícula ou escritura do imóvel", "Carnê do IPTU (página com a inscrição)", "Planta antiga ou croqui do lote, se tiver", "Contato de quem vai abrir o terreno no dia"],
    rural: ["Matrícula ou escritura do imóvel", "CCIR (Certificado de Cadastro de Imóvel Rural)", "ITR do último exercício", "Recibo do CAR (Cadastro Ambiental Rural)", "Contatos dos vizinhos confrontantes"],
    georreferenciamento: ["Matrícula atualizada (certidão de inteiro teor)", "CCIR quitado", "ITR dos últimos 5 anos", "Recibo do CAR", "Nome e CPF de todos os confrontantes", "Procuração, se o processo for por representante"],
    desmembramento: ["Matrícula atualizada de cada lote", "Carnê do IPTU", "Certidão negativa de débitos municipais", "Croqui de como quer dividir ou unir", "Procuração, se houver mais de um proprietário"],
    usucapiao: ["Documento que comprove a posse (contrato de compra, recibos, cessão de direitos)", "Contas de luz/água antigas no endereço", "Carnês de IPTU pagos", "Certidão do imóvel no cartório (se houver matrícula)", "Nome e endereço dos vizinhos confrontantes", "Contato do advogado responsável"],
    locacao: ["Projeto arquitetônico aprovado", "Projeto estrutural / de fundações", "Levantamento planialtimétrico do terreno", "Alvará de construção"],
    drone: ["Matrícula ou documento da área", "Limites aproximados (KML, croqui ou desenho no mapa)", "Autorização de acesso à propriedade"],
    arquitetonico: ["Matrícula ou escritura", "Levantamento planialtimétrico (ou contratar junto)", "Consulta prévia / parâmetros da prefeitura, se tiver", "Lista de ambientes e referências do que você quer"],
    asbuilt: ["Matrícula ou escritura", "Carnê do IPTU", "Projeto antigo aprovado, se existir", "Alvará ou habite-se anteriores, se existirem"]
  },

  /* ---------- Etapas do processo ---------- */
  etapas: [
    { nome: "Contato", prazo: "no mesmo dia", texto: "Você manda o que precisa pelo WhatsApp ou pelas ferramentas do site." },
    { nome: "Visita técnica", prazo: "1 a 3 dias", texto: "Vamos ao terreno, conferimos documentos e confirmamos o orçamento." },
    { nome: "Trabalho de campo", prazo: "1 a 10 dias", texto: "Medição com GNSS, estação total e/ou drone, conforme o serviço." },
    { nome: "Escritório", prazo: "3 a 20 dias", texto: "Processamento, desenho técnico, memorial descritivo e ART/RRT." },
    { nome: "Entrega / registro", prazo: "conforme o órgão", texto: "Entregamos os arquivos e acompanhamos prefeitura, INCRA ou cartório." }
  ],

  /* ---------- Protocolos de DEMONSTRAÇÃO ----------
     diasEntrega e dias das atualizações são relativos a hoje. */
  protocolos: {
    "GEO-2026-001": {
      cliente: "Sítio Boa Vista (exemplo)",
      servico: "georreferenciamento",
      local: "Zona rural de Teófilo Otoni – MG",
      etapaAtual: 1,
      diasEntrega: 62,
      atualizacoes: [
        { dias: -1, texto: "Visita técnica agendada. Equipe confirma o horário pelo WhatsApp." },
        { dias: -3, texto: "Documentos recebidos: matrícula, CCIR e ITR conferidos." },
        { dias: -4, texto: "Contato inicial e orçamento aprovado." }
      ]
    },
    "GEO-2026-002": {
      cliente: "Lote 14, Bairro Grão-Pará (exemplo)",
      servico: "desmembramento",
      local: "Teófilo Otoni – MG",
      etapaAtual: 3,
      diasEntrega: 9,
      atualizacoes: [
        { dias: 0, texto: "Planta do desmembramento em revisão final pelo engenheiro." },
        { dias: -5, texto: "Campo concluído: 4 marcos implantados nos novos vértices." },
        { dias: -9, texto: "Visita técnica realizada com os herdeiros." }
      ]
    },
    "GEO-2026-003": {
      cliente: "Residência R. Minas (exemplo)",
      servico: "asbuilt",
      local: "Itambacuri – MG",
      etapaAtual: 4,
      diasEntrega: -2,
      atualizacoes: [
        { dias: -2, texto: "Plantas e ART entregues. Protocolo enviado à prefeitura." },
        { dias: -8, texto: "Desenho do as built aprovado pelo cliente." },
        { dias: -15, texto: "Medição da construção concluída." }
      ]
    }
  },

  /* ---------- Portfólio ILUSTRATIVO ---------- */
  portfolio: [
    { titulo: "Loteamento em encosta", servico: "Planialtimétrico", area: "3,2 ha", cidade: "Teófilo Otoni – MG", arte: "curvas" },
    { titulo: "Fazenda com 4 matrículas", servico: "Georreferenciamento", area: "312 ha", cidade: "Itambacuri – MG", arte: "georef" },
    { titulo: "Divisão entre herdeiros", servico: "Desmembramento", area: "1.240 m²", cidade: "Teófilo Otoni – MG", arte: "lotes" },
    { titulo: "Residência térrea", servico: "Projeto arquitetônico", area: "186 m²", cidade: "Novo Oriente de Minas – MG", arte: "planta" },
    { titulo: "Pedreira e acessos", servico: "Drone / aerofotogrametria", area: "48 ha", cidade: "Ataléia – MG", arte: "drone" },
    { titulo: "Casa sem escritura", servico: "Usucapião", area: "420 m²", cidade: "Carlos Chagas – MG", arte: "lote" }
  ],

  /* ---------- Perguntas frequentes ---------- */
  faq: [
    { p: "O que é georreferenciamento?", r: "É a medição dos limites de um imóvel rural com coordenadas no Sistema Geodésico Brasileiro, feita por profissional credenciado no INCRA e certificada no SIGEF. Depois de certificada, a área e o desenho do imóvel são averbados na matrícula. A lei exige o georreferenciamento para vender, desmembrar, unificar ou transferir imóveis rurais, conforme os prazos por tamanho de área." },
    { p: "Quanto tempo demora um levantamento?", r: "Um planialtimétrico de lote urbano costuma levar de 5 a 10 dias, contando campo e escritório. Serviços que dependem de órgãos externos (SIGEF, prefeitura, cartório) variam com a fila de cada órgão; o georreferenciamento, por exemplo, leva de 30 a 90 dias no total." },
    { p: "O que é memorial descritivo?", r: "É o documento escrito que descreve o imóvel: ponto de partida, cada lado com rumo/azimute e distância, os confrontantes e a área total. Ele acompanha a planta e é o texto que o cartório usa na matrícula." },
    { p: "Preciso estar presente na medição?", r: "Não é obrigatório, mas é muito útil que alguém mostre as divisas e abra o acesso no início do trabalho. Em georreferenciamento e usucapião, os vizinhos confrontantes também precisam assinar a concordância com os limites." },
    { p: "Qual a diferença entre topografia e agrimensura?", r: "Na prática se misturam. A topografia mede e representa o terreno (relevo, construções, detalhes). A agrimensura cuida dos limites e da parte legal: divisas, divisões, demarcações, georreferenciamento e documentação para cartório." },
    { p: "A medida pelo satélite do site vale como oficial?", r: "Não. A ferramenta de desenho no mapa dá uma área aproximada para você ter uma ideia e pedir orçamento. A medição oficial é feita em campo com receptor GNSS e/ou estação total, e é assinada por profissional com ART ou RRT." },
    { p: "Meu terreno não tem escritura. Dá para regularizar?", r: "Muitas vezes, sim. Dependendo do caso, o caminho pode ser usucapião (judicial ou em cartório), adjudicação ou programas de regularização fundiária (Reurb). Em todos eles é necessária uma planta e um memorial descritivo técnicos, que é a parte que fazemos." },
    { p: "O valor do orçamento do site é o valor final?", r: "Não. Os valores do site são exemplos para você ter uma estimativa. O valor final depende da visita técnica: acesso, documentação, vegetação real, número de vértices e exigências do órgão onde o trabalho será registrado." }
  ]
};
