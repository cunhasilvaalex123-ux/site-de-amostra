import type { SceneKind } from '../scenes/core'

/**
 * OS 6 SERVIÇOS DA M3T, na ordem oficial. Tudo o que o site mostra de cada serviço sai daqui:
 * carrossel, cena 3D, perguntas frequentes e as perguntas do orçamento.
 * Fonte dos textos: estudos em docs/servicos/0N-*.md. Nenhum preço, faixa de valor ou prazo aparece no site.
 *
 * Para mudar um texto, edite aqui. Para mudar uma pergunta do orçamento, edite `perguntas`:
 *   tipo 'uma'    → o cliente marca UMA opção
 *   tipo 'varias' → o cliente marca quantas quiser
 */

export type Pergunta = { id: string; texto: string; tipo: 'uma' | 'varias'; opcoes: string[]; ajuda?: string }
export type Passo = { t: string; d: string }
export type Faq = { q: string; a: string }

export type Servico = {
  slug: string
  nome: string
  /** Frase do card do carrossel */
  card: string
  foto: string
  /** Texto alternativo da foto (o que aparece nela) */
  fotoAlt: string
  titulo: string
  abertura: string
  beneficios: Passo[]
  cena: { kind: SceneKind; passos: Passo[]; equipamentos: string[] }
  faq: Faq[]
  /** Pergunta de tamanho (faixas para marcar; o mapa também calcula a área) */
  tamanho: Pergunta
  perguntas: Pergunta[]
  destaque?: string
}

const NAO_SEI = 'Não sei'

const TAMANHO_TERRENO: Pergunta = {
  id: 'tamanho',
  texto: 'Tamanho aproximado da área',
  tipo: 'uma',
  ajuda: '1 alqueire mineiro = 4,84 ha = 48.400 m². Se preferir, desenhe a área no mapa abaixo.',
  opcoes: ['Até 500 m²', '500 m² a 2.000 m²', '2.000 m² a 1 ha', '1 a 10 ha', '10 a 50 ha', '50 a 100 ha', 'Mais de 100 ha', NAO_SEI]
}

export const SERVICOS: Servico[] = [
  // ------------------------------------------------------------------ 1
  {
    slug: 'topografia',
    nome: 'Topografia',
    card: 'Medimos limites, relevo e construções do seu terreno para projeto, obra e cartório.',
    foto: 'img/servicos/topografia.webp',
    fotoAlt: 'Estação total da M3T montada no tripé ao lado de um canal, ao pôr do sol, em Barra de São Francisco',
    titulo: 'Topografia com precisão de engenharia, do lote urbano à grande obra',
    abertura:
      'Todo projeto começa pelo terreno. A topografia mede os limites, o relevo, as construções e as redes de uma área e transforma isso em plantas, coordenadas e modelos que arquitetos, engenheiros, cartórios e prefeituras usam para decidir. Cada levantamento segue a norma ABNT NBR 13133 e é amarrado ao sistema oficial de coordenadas do Brasil.',
    beneficios: [
      { t: 'Projeto e obra sem surpresa', d: 'Curvas de nível, cotas e interferências medidas evitam erro de implantação, retrabalho e terraplenagem a mais.' },
      { t: 'Documento aceito', d: 'Planta, memorial e relatório assinados por profissional habilitado, com ART, para cartório, prefeitura e concessionária.' },
      { t: 'Arquivos prontos para usar', d: 'DWG, PDF, coordenadas e modelo do terreno, abertos no CAD do seu arquiteto ou engenheiro.' }
    ],
    cena: {
      kind: 'topografia',
      equipamentos: ['Estação total', 'Prisma', 'GNSS RTK'],
      passos: [
        { t: 'Estação no ponto de apoio', d: 'O instrumento é nivelado sobre um ponto de coordenada conhecida.' },
        { t: 'Ponto a ponto', d: 'O laser mede ângulo e distância até o prisma: divisas, cercas, construções e o relevo.' },
        { t: 'Malha do terreno', d: 'Os pontos medidos se ligam e formam a superfície do terreno.' },
        { t: 'Planta pronta', d: 'Curvas de nível, divisas e construções desenhadas na planta planialtimétrica.' }
      ]
    },
    faq: [
      {
        q: 'O que é um levantamento topográfico?',
        a: 'É a medição do terreno para saber com precisão limites, área, relevo, construções e redes existentes. O resultado é uma planta, em papel e em arquivo digital, com coordenadas e, quando necessário, curvas de nível. Ela serve de base para projeto, obra e documentação do imóvel.'
      },
      {
        q: 'Preciso de topografia para construir minha casa?',
        a: 'Na prática, sim. O arquiteto precisa conhecer divisas, desnível, árvores, postes e redes para projetar, e a obra precisa ser locada no lugar certo. Muitas prefeituras pedem o levantamento na aprovação do projeto. Confirme a regra com a prefeitura do seu município.'
      },
      {
        q: 'O GPS do celular ou um aplicativo não resolve?',
        a: 'Não para divisa, projeto ou cartório. GPS de celular e de navegação erram metros. Receptores geodésicos com RTK chegam a centímetros, e a estação total e o nível, a milímetros.'
      },
      {
        q: 'O levantamento vale para cartório e prefeitura?',
        a: 'Vale quando é feito por profissional habilitado, com ART, segue as normas técnicas e está amarrado ao sistema oficial SIRGAS2000. Para usucapião e retificação, o cartório exige planta e memorial assinados por profissional habilitado.'
      },
      {
        q: 'Meu terreno tem um marco de concreto com o nome de uma empresa. Posso tirar?',
        a: 'Não. O marco é a referência física do levantamento e permite reconstituir as divisas. Suprimir ou deslocar marco de divisa para se apropriar de imóvel alheio é crime (Código Penal, art. 161).'
      }
    ],
    tamanho: TAMANHO_TERRENO,
    perguntas: [
      {
        id: 'finalidade',
        texto: 'Para que você precisa?',
        tipo: 'varias',
        opcoes: ['Comprar ou vender', 'Construir', 'Lotear ou desmembrar', 'Regularizar no cartório', 'Obra ou projeto', 'Medir volume', 'Perícia']
      },
      { id: 'tipo', texto: 'O imóvel é', tipo: 'uma', opcoes: ['Urbano', 'Rural'] },
      { id: 'matricula', texto: 'Tem matrícula no cartório?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'relevo', texto: 'Como é o relevo?', tipo: 'uma', opcoes: ['Plano', 'Ondulado', 'Montanhoso'] },
      { id: 'vegetacao', texto: 'E a vegetação?', tipo: 'uma', opcoes: ['Área aberta', 'Pasto', 'Mata'] },
      {
        id: 'produtos',
        texto: 'O que você quer receber?',
        tipo: 'varias',
        opcoes: ['Planta do terreno', 'Curvas de nível', 'Locação de obra', 'Cálculo de volume', 'As built', 'Memorial descritivo', 'Ainda não sei']
      },
      { id: 'dwg', texto: 'Já tem projeto em DWG?', tipo: 'uma', opcoes: ['Sim', 'Não'] }
    ]
  },

  // ------------------------------------------------------------------ 2
  {
    slug: 'georreferenciamento',
    nome: 'Georreferenciamento rural e urbano',
    card: 'Seu imóvel no mapa oficial: certificação INCRA/SIGEF, desmembramento, retificação, usucapião e regularização urbana.',
    foto: 'img/servicos/georreferenciamento.webp',
    fotoAlt: 'Bastão com receptor GNSS fincado no alto de um morro, com vista para pedras e vale da região',
    titulo: 'Georreferenciamento: seu imóvel no mapa oficial, pronto para o cartório',
    abertura:
      'Georreferenciar é dar ao imóvel um endereço exato: cada canto da divisa recebe coordenadas medidas com receptores GNSS geodésicos, ligadas ao sistema oficial do Brasil. No imóvel rural, o trabalho segue o manual técnico do INCRA e é certificado no SIGEF. No urbano, embasa retificação, desmembramento, usucapião e regularização.',
    beneficios: [
      { t: 'Negócio sem trava no cartório', d: 'Venda, partilha, desmembramento e remembramento de imóvel rural dependem do georreferenciamento certificado pelo INCRA, conforme os prazos legais.' },
      { t: 'Divisa que não se discute', d: 'Cada vértice recebe código único nacional e coordenada medida com a precisão exigida pelo INCRA.' },
      { t: 'Um levantamento, vários cadastros', d: 'O mesmo trabalho serve para matrícula, CCIR, CAR e crédito rural.' }
    ],
    cena: {
      kind: 'georreferenciamento',
      equipamentos: ['GNSS RTK', 'Marcos de concreto', 'SIGEF/INCRA'],
      passos: [
        { t: 'Rastreio de satélites', d: 'O receptor GNSS recebe sinal de dezenas de satélites ao mesmo tempo.' },
        { t: 'Marco a marco', d: 'Em cada vértice da divisa a posição é fixada e o marco é implantado.' },
        { t: 'Perímetro fechado', d: 'Os marcos se ligam e a área do imóvel fica definida.' },
        { t: 'Certificação', d: 'As coordenadas seguem para o SIGEF do INCRA e o memorial vai ao cartório.' }
      ]
    },
    faq: [
      {
        q: 'Meu imóvel rural precisa ser georreferenciado agora?',
        a: 'Depende do tamanho e do que você vai fazer. Em dezembro de 2026, imóveis com cerca de 100 hectares ou mais precisam da certificação para venda, partilha, desmembramento ou remembramento, por causa de uma decisão judicial de maio de 2026. Para os menores, o prazo está em 2029 pelo Decreto 12.689/2025. A situação é provisória e pode mudar; o cartório também pode exigir antes.'
      },
      {
        q: 'Preciso da assinatura dos vizinhos?',
        a: 'Na certificação do INCRA, não: a Lei 6.015 (art. 176, § 13) dispensa a anuência dos confrontantes em desmembramento, parcelamento, remembramento e transferência, bastando a sua declaração de que respeitou os limites. Na retificação de área os vizinhos assinam ou são notificados. Na medição em campo, a presença deles ajuda muito.'
      },
      {
        q: 'Posso dividir minha terra entre os filhos?',
        a: 'Sim, respeitando a fração mínima de parcelamento do município. Cada parte precisa ser georreferenciada; se o imóvel já for certificado e registrado, o desmembramento no SIGEF fica mais simples.'
      },
      {
        q: 'Meu imóvel é urbano. Também precisa de georreferenciamento?',
        a: 'Não há obrigação geral, mas o levantamento georreferenciado é usado para retificar a área da matrícula, desmembrar ou unificar lotes, fazer usucapião e regularizar bairros (Reurb).'
      },
      {
        q: 'Tem um marco de concreto com código na minha divisa. Posso tirar?',
        a: 'Não. Ele é um vértice com código único e pode estar certificado no INCRA, servindo para você e para o vizinho. Remover ou deslocar marco de divisa para se apropriar de área alheia é crime (Código Penal, art. 161).'
      }
    ],
    tamanho: TAMANHO_TERRENO,
    perguntas: [
      { id: 'tipo', texto: 'O imóvel é', tipo: 'uma', opcoes: ['Rural', 'Urbano'] },
      {
        id: 'finalidade',
        texto: 'Para que você precisa?',
        tipo: 'varias',
        opcoes: ['Venda', 'Inventário ou partilha', 'Desmembramento', 'Remembramento', 'Retificação de área', 'Usucapião', 'Crédito rural', 'Reurb', 'Outro']
      },
      { id: 'matricula', texto: 'Tem matrícula ou transcrição no cartório?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'ccir', texto: 'CCIR e cadastro no INCRA em dia?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'sigef', texto: 'O imóvel já é certificado no SIGEF?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'vizinhos', texto: 'Quantos vizinhos fazem divisa?', tipo: 'uma', opcoes: ['1 a 3', '4 a 8', 'Mais de 8', NAO_SEI] },
      { id: 'divisa', texto: 'Como é a divisa?', tipo: 'varias', opcoes: ['Cerca', 'Córrego ou rio', 'Espigão ou grota', 'Muro', 'Sem marcação'] },
      { id: 'conflito', texto: 'Existe conflito de divisa?', tipo: 'uma', opcoes: ['Sim', 'Não'] },
      { id: 'marcos', texto: 'Já existem marcos antigos na divisa?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] }
    ]
  },

  // ------------------------------------------------------------------ 3
  {
    slug: 'levantamento-aereo',
    nome: 'Levantamento aéreo',
    card: 'Drone com pontos de controle: ortofoto, curvas de nível, volumes e modelos 3D de áreas grandes.',
    foto: 'img/servicos/levantamento-aereo.webp',
    fotoAlt: 'Profissional da M3T operando o drone em uma obra de terraplenagem, com o drone no céu',
    titulo: 'Levantamento aéreo com drone: o terreno inteiro, medido do alto',
    abertura:
      'Em poucas horas de voo, o drone fotografa áreas que levariam dias para medir ponto a ponto. As imagens, apoiadas em pontos medidos com GNSS no terreno, viram ortofoto em escala, modelo digital do terreno, curvas de nível, nuvem de pontos e cálculo de volumes. Imagem bonita é consequência: o que entregamos é medida.',
    beneficios: [
      { t: 'Área grande, campo curto', d: 'Milhões de pontos em vez de centenas, com cobertura contínua do terreno.' },
      { t: 'Equipe longe do risco', d: 'Volumes de pilhas, cavas e taludes medidos sem gente sobre o material nem perto das máquinas.' },
      { t: 'Precisão que se prova', d: 'Resultado conferido com pontos de verificação independentes e informado no relatório.' }
    ],
    cena: {
      kind: 'aereo',
      equipamentos: ['Drone', 'Câmera de mapeamento', 'Pontos de controle GNSS'],
      passos: [
        { t: 'Plano de voo', d: 'Rota automática em faixas, com sobreposição entre as fotos.' },
        { t: 'Voo e captura', d: 'O drone varre o terreno e cada foto ganha posição.' },
        { t: 'Nuvem de pontos', d: 'Milhões de pontos com altitude, coloridos do mais baixo ao mais alto.' },
        { t: 'Curvas de nível', d: 'O relevo vira desenho técnico, pronto para o projeto.' }
      ]
    },
    faq: [
      {
        q: 'Qual a precisão do drone?',
        a: 'Depende do método. Com pontos de controle bem distribuídos, estudos brasileiros chegaram à Classe A do padrão oficial (PEC-PCD) na escala 1:1.000, com erros de alguns centímetros. A precisão de cada trabalho é provada com pontos de verificação e informada no relatório.'
      },
      {
        q: 'O drone enxerga o terreno embaixo da mata?',
        a: 'As fotos, não: elas mostram o topo das árvores. O LiDAR (laser) consegue chegar ao solo por entre as folhas e é o indicado para áreas com vegetação densa. Onde nenhum dos dois chega, completamos com medição em solo.'
      },
      {
        q: 'Precisa de autorização para voar?',
        a: 'Sim. Valem as regras da ANAC (cadastro da aeronave, piloto qualificado, seguro), do DECEA (pedido de voo no SARPAS), a homologação da ANATEL e, para aerolevantamento, as regras do Ministério da Defesa.'
      },
      {
        q: 'Dá para medir volume de pilha de minério, brita ou areia?',
        a: 'Sim. É uma das melhores aplicações: ninguém sobe na pilha, e as campanhas mensais podem ser comparadas entre si.'
      }
    ],
    tamanho: TAMANHO_TERRENO,
    perguntas: [
      {
        id: 'finalidade',
        texto: 'O que você precisa?',
        tipo: 'varias',
        opcoes: ['Ortofoto', 'Curvas de nível / modelo do terreno', 'Volume de pilha ou cava', 'Terraplenagem', 'Acompanhamento de obra', 'Inspeção', 'Modelo 3D']
      },
      { id: 'cobertura', texto: 'Como é a cobertura do terreno?', tipo: 'uma', opcoes: ['Aberto', 'Mata', 'Misto'], ajuda: 'Mata fechada pode pedir laser (LiDAR) ou medição em solo.' },
      { id: 'frequencia', texto: 'Quantas vezes voar?', tipo: 'uma', opcoes: ['Voo único', 'Mensal', 'Trimestral', 'Outra frequência'] },
      { id: 'exigencia', texto: 'Há exigência de escala, classe de precisão ou edital?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'restricao', texto: 'Fica perto de aeroporto, cidade ou área restrita?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'cliente', texto: 'Seu tipo de projeto', tipo: 'uma', opcoes: ['Mineração', 'Obra', 'Loteamento', 'Órgão público', 'Rural', 'Ambiental'] }
    ]
  },

  // ------------------------------------------------------------------ 4
  {
    slug: 'batimetria',
    nome: 'Levantamento batimétrico',
    card: 'Medimos o fundo de represas, rios e lagoas: volume, assoreamento e lodo.',
    foto: 'img/servicos/batimetria.webp',
    fotoAlt: 'Coletora do ecobatímetro a bordo do barco da M3T durante a batimetria de um rio',
    titulo: 'Batimetria: o relevo que está debaixo d’água, medido com precisão',
    abertura:
      'Quanto de água cabe de fato na sua represa? Quanto de lodo ou sedimento já ocupou o fundo? A batimetria responde com números. Com ecobatímetro integrado a GNSS RTK, medimos a profundidade ponto a ponto e geramos o mapa do fundo, curvas, seções e a curva cota-área-volume, tudo ligado às margens e ao sistema oficial de coordenadas.',
    destaque: 'Uma das poucas empresas da região que fazem batimetria',
    beneficios: [
      { t: 'Volume real, não estimado', d: 'Curva cota-área-volume e cálculo de assoreamento ou lodo para operar, outorgar, dragar ou atender o órgão fiscalizador.' },
      { t: 'Fundo e margem num só modelo', d: 'A batimetria se une à topografia e ao drone das margens num modelo contínuo terra–água.' },
      { t: 'Equipe da região', d: 'Saímos de Mantena para represas, rios e lagoas do Vale do Rio Doce e do noroeste capixaba, sem você precisar trazer equipe da capital.' }
    ],
    cena: {
      kind: 'batimetria',
      equipamentos: ['Ecobatímetro', 'GNSS RTK', 'Barco'],
      passos: [
        { t: 'Linhas planejadas', d: 'As linhas de sondagem são traçadas sobre o espelho d’água.' },
        { t: 'O barco sonda o fundo', d: 'O ecobatímetro emite pulsos de som que batem no fundo e voltam; o GNSS posiciona cada medida.' },
        { t: 'Fundo revelado', d: 'As profundidades viram o relevo submerso, do raso ao mais fundo.' },
        { t: 'Curvas e volume', d: 'Curvas batimétricas e a curva cota-área-volume da represa.' }
      ]
    },
    faq: [
      {
        q: 'O que é batimetria?',
        a: 'É o levantamento topográfico do fundo de represas, rios e lagoas. O ecobatímetro mede a profundidade com ondas sonoras, e um GNSS de precisão marca a posição de cada ponto. O resultado é um mapa do fundo com cotas e volumes.'
      },
      {
        q: 'O que é a curva cota-área-volume?',
        a: 'É a tabela que diz, para cada nível da água, qual a área alagada e o volume armazenado. Usinas, barragens e outorgas usam essa curva para operar e planejar.'
      },
      {
        q: 'Dá para medir o lodo de uma lagoa de esgoto?',
        a: 'Sim. Usa-se ecobatímetro de dupla frequência, de preferência conferido com amostras. O resultado é a espessura e o volume do lodo, para decidir a hora de limpar.'
      },
      {
        q: 'E se a represa for muito rasa ou tiver muita vegetação?',
        a: 'Água muito rasa fica abaixo do alcance do aparelho, e plantas aquáticas atrapalham o sinal. Nesses trechos, usa-se medição a pé com GNSS ou o levantamento na época de nível baixo.'
      },
      {
        q: 'A água barrenta atrapalha?',
        a: 'Não como atrapalha uma câmera: o som atravessa a água turva. O que exige cuidado é o fundo de lama mole, que muda o ponto onde o som reflete. Por isso existe a dupla frequência.'
      }
    ],
    tamanho: {
      id: 'tamanho',
      texto: 'Tamanho do espelho d’água',
      tipo: 'uma',
      ajuda: 'Para rio, marque "Trecho de rio" e conte a extensão na mensagem. Também dá para desenhar no mapa.',
      opcoes: ['Até 1 ha', '1 a 5 ha', '5 a 20 ha', '20 a 100 ha', 'Mais de 100 ha', 'Trecho de rio', NAO_SEI]
    },
    perguntas: [
      {
        id: 'agua',
        texto: 'Onde é a medição?',
        tipo: 'uma',
        opcoes: ['Represa ou açude', 'Reservatório de usina', 'Rio', 'Lagoa de tratamento (ETE)', 'Cava inundada ou bacia de decantação', 'Barragem de rejeito']
      },
      { id: 'profundidade', texto: 'Profundidade aproximada', tipo: 'uma', opcoes: ['Até 2 m', '2 a 10 m', 'Mais de 10 m', NAO_SEI] },
      {
        id: 'finalidade',
        texto: 'O que você precisa saber?',
        tipo: 'varias',
        opcoes: ['Volume / curva cota-área-volume', 'Assoreamento', 'Espessura de lodo', 'Dragagem (antes e depois)', 'Projeto de captação', 'Ponte ou travessia', 'Exigência de órgão (ANA/ANEEL, IGAM, ANM, ambiental)']
      },
      { id: 'margens', texto: 'Incluir as margens (topobatimetria)?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'acesso', texto: 'Tem rampa ou margem acessível para o barco?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'obstaculos', texto: 'Há plantas aquáticas, galhadas ou correnteza forte?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'anterior', texto: 'Existe levantamento anterior para comparar?', tipo: 'uma', opcoes: ['Sim', 'Não'] },
      { id: 'prazo', texto: 'Algum órgão definiu data-limite?', tipo: 'uma', opcoes: ['Sim', 'Não'], ajuda: 'Só para o profissional saber; o prazo é combinado com ele.' }
    ]
  },

  // ------------------------------------------------------------------ 5
  {
    slug: 'levantamento-hibrido',
    nome: 'Levantamento híbrido',
    card: 'GNSS, estação total, drone, laser e batimetria num só levantamento: o método certo para cada parte do terreno.',
    foto: 'img/servicos/levantamento-hibrido.webp',
    fotoAlt: 'Receptor GNSS diante de uma frente de lavra com escavadeira trabalhando',
    titulo: 'Levantamento híbrido: a tecnologia certa para cada parte do terreno',
    abertura:
      'Nenhum equipamento de topografia é o melhor em todo lugar. O GPS geodésico rende em área aberta, mas perde sinal sob árvores e junto a paredões. A estação total mede onde o satélite não chega. O drone cobre hectares em minutos, mas não vê o chão sob a mata. O levantamento híbrido combina essas tecnologias e junta tudo num só modelo, no mesmo sistema de coordenadas.',
    beneficios: [
      { t: 'Cobertura completa', d: 'O que o satélite ou o drone não alcança (mata, paredão, galpão, fundo d’água) é medido por outro método e entra no mesmo modelo.' },
      { t: 'Precisão comprovada', d: 'Cada parte é conferida com pontos de verificação independentes, e o relatório mostra o erro medido.' },
      { t: 'Menos gente em área de risco', d: 'Drone, laser e medição sem prisma tiram a equipe de cima de pilhas, taludes e frentes de lavra.' }
    ],
    cena: {
      kind: 'hibrido',
      equipamentos: ['GNSS', 'Estação total', 'Drone', 'Laser scanner', 'Ecobatímetro'],
      passos: [
        { t: 'Pontos de controle', d: 'Marcos medidos com GNSS amarram todo o trabalho ao mesmo sistema.' },
        { t: 'Cada técnica na sua parte', d: 'Drone na área aberta, estação total na mata, laser no paredão, barco no rio.' },
        { t: 'Tudo no mesmo sistema', d: 'As nuvens de pontos se encaixam pelos pontos de controle.' },
        { t: 'Um só modelo', d: 'Terreno, mata, talude e fundo do rio num modelo único, com curvas de nível.' }
      ]
    },
    faq: [
      {
        q: 'O que é levantamento híbrido?',
        a: 'É um levantamento que usa várias tecnologias juntas (GPS geodésico, estação total, nível, drone, laser scanner e, quando há água, batimetria), cada uma onde funciona melhor, e reúne tudo num único modelo, no mesmo sistema de coordenadas oficial.'
      },
      {
        q: 'Por que não fazer tudo só com drone?',
        a: 'Porque o drone com câmera não enxerga o chão sob as árvores e precisa de pontos medidos em campo para comprovar a precisão. O drone é ótimo para áreas abertas; o resto se completa com outros métodos.'
      },
      {
        q: 'Como sei que as partes encaixam?',
        a: 'Todos os equipamentos usam a mesma rede de marcos no sistema oficial (SIRGAS2000), e as faixas onde dois métodos se sobrepõem são comparadas. Pontos de verificação independentes medem o erro final.'
      },
      {
        q: 'Dá para medir junto o terreno e o fundo de um rio ou represa?',
        a: 'Dá. Isso se chama topobatimetria: a batimetria mede o fundo, o drone ou o GPS medem as margens, e tudo vira um modelo contínuo, útil para volume, assoreamento e projetos de travessia.'
      }
    ],
    tamanho: TAMANHO_TERRENO,
    perguntas: [
      {
        id: 'partes',
        texto: 'O que existe na área?',
        tipo: 'varias',
        opcoes: ['Área aberta', 'Mata', 'Paredão ou talude', 'Edificações', 'Galpões ou interiores', 'Rio, lagoa ou represa']
      },
      { id: 'finalidade', texto: 'Para que você precisa?', tipo: 'varias', opcoes: ['Projeto', 'Volume', 'Regularização', 'As built', 'Perícia', 'Monitoramento'] },
      {
        id: 'produtos',
        texto: 'O que você quer receber?',
        tipo: 'varias',
        opcoes: ['Planta', 'Modelo do terreno e curvas', 'Nuvem de pontos', 'Ortofoto', 'Volumes', 'Modelo BIM', 'Ainda não sei']
      },
      { id: 'especificacao', texto: 'O contratante exige precisão ou especificação?', tipo: 'uma', opcoes: ['Sim', 'Não', NAO_SEI] },
      { id: 'anterior', texto: 'Existem levantamentos anteriores?', tipo: 'uma', opcoes: ['Sim', 'Não'] },
      { id: 'restricoes', texto: 'Há restrições de acesso ou segurança?', tipo: 'uma', opcoes: ['Mina ou pedreira', 'Área industrial', 'Horário restrito', 'Nenhuma'] }
    ]
  },

  // ------------------------------------------------------------------ 6
  {
    slug: 'laser-scanner-3d',
    nome: 'Laser scanner 3D',
    card: 'Milhões de pontos medidos sem contato: as built, BIM, volumes e monitoramento de estruturas.',
    foto: 'img/servicos/laser-scanner-3d.webp',
    fotoAlt: 'Laser scanner 3D no tripé diante de uma barragem, com alvo de referência ao lado',
    titulo: 'Laser scanner 3D: a realidade medida em milhões de pontos',
    abertura:
      'O laser scanner 3D mede, sem tocar, milhões de pontos de uma estrutura, de um terreno ou de uma instalação e entrega uma cópia digital fiel do que existe: a nuvem de pontos. Dela saem plantas, cortes e fachadas as built, modelos BIM, volumes e a comparação entre projeto e executado. Barragens, usinas, indústrias e edificações são medidas sem parar a operação.',
    beneficios: [
      { t: 'Medir o que não se alcança', d: 'Taludes, paramentos de barragem, coberturas e tubulações em altura medidos a distância, sem andaime.' },
      { t: 'Projeto que encaixa na obra', d: 'As built com precisão de milímetros reduz incompatibilidades e retrabalho em reformas e ampliações.' },
      { t: 'Registro permanente', d: 'A nuvem guarda tudo o que foi visto: novas medidas saem no escritório, e campanhas repetidas mostram deformações.' }
    ],
    cena: {
      kind: 'laser',
      equipamentos: ['Laser scanner', 'Alvos de referência', 'Tripé'],
      passos: [
        { t: 'Scanner no tripé', d: 'O scanner é nivelado e os alvos de referência são espalhados.' },
        { t: 'Varredura 360°', d: 'Cada estação varre tudo em volta; as seguintes preenchem o que ficou escondido.' },
        { t: 'Registro das nuvens', d: 'Os alvos ligam as estações e as nuvens viram um conjunto só.' },
        { t: 'Modelo e mapa de desvios', d: 'A estrutura vira modelo 3D e as cores mostram onde ela difere do projeto.' }
      ]
    },
    faq: [
      {
        q: 'O que é laser scanner 3D?',
        a: 'É um equipamento que mede, com laser e sem contato, milhões de pontos de uma superfície e forma uma nuvem de pontos: uma cópia digital em 3D, com medidas reais, do que foi escaneado.'
      },
      {
        q: 'Laser scanner ou drone: qual escolher?',
        a: 'O drone é ideal para áreas grandes e abertas. O laser scanner terrestre é ideal para estruturas, fachadas, interiores e detalhes com precisão de milímetros. Muitas vezes os dois são combinados.'
      },
      {
        q: 'Precisa parar a obra ou a fábrica?',
        a: 'Em geral não. A medição é sem contato e feita de pontos seguros. Basta combinar o acesso e as regras de segurança da área.'
      },
      {
        q: 'Serve para barragem?',
        a: 'Sim, como ferramenta de levantamento e monitoramento geométrico, comparando campanhas ao longo do tempo. Ele complementa, e não substitui, a instrumentação prevista no Plano de Segurança da Barragem.'
      }
    ],
    tamanho: {
      id: 'tamanho',
      texto: 'Tamanho do que será escaneado',
      tipo: 'uma',
      opcoes: ['Um cômodo ou peça', 'Uma edificação ou fachada', 'Estrutura grande (barragem, usina, galpão)', 'Vários prédios ou uma planta industrial', NAO_SEI]
    },
    perguntas: [
      {
        id: 'objeto',
        texto: 'O que será escaneado?',
        tipo: 'varias',
        opcoes: ['Edificação ou fachada', 'Usina ou barragem', 'Planta industrial ou tubulação', 'Pilha ou silo', 'Ponte ou túnel', 'Patrimônio histórico', 'Local de perícia']
      },
      {
        id: 'entregavel',
        texto: 'O que você quer receber?',
        tipo: 'varias',
        opcoes: ['Nuvem de pontos', 'Plantas, cortes e fachadas', 'Modelo BIM', 'Volume', 'Mapa de desvios', 'Monitoramento periódico']
      },
      { id: 'coordenadas', texto: 'Sistema de coordenadas', tipo: 'uma', opcoes: ['Oficial (SIRGAS2000)', 'Sistema local da obra', NAO_SEI] },
      { id: 'software', texto: 'Seu programa', tipo: 'uma', opcoes: ['Revit', 'AutoCAD', 'Outro', NAO_SEI] },
      { id: 'seguranca', texto: 'Há regras de acesso e segurança?', tipo: 'varias', opcoes: ['Normas regulamentadoras (NR)', 'Permissão de trabalho', 'Horário restrito', 'Nenhuma'] }
    ]
  }
]

/** Perguntas que valem para todos os serviços (depois das específicas) */
export const PERGUNTAS_COMUNS: Pergunta[] = [
  { id: 'quando', texto: 'Quando você gostaria de começar?', tipo: 'uma', opcoes: ['O quanto antes', 'Nos próximos 30 dias', 'Daqui a alguns meses', 'Só estou pesquisando'] },
  { id: 'documentos', texto: 'O que você já tem em mãos?', tipo: 'varias', opcoes: ['Matrícula ou escritura', 'Planta antiga', 'Projeto', 'Fotos do local', 'Nada ainda'] }
]
