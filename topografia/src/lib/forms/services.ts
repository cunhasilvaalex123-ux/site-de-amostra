import type { Answers, Option, ServiceDef } from "./types";

const YN = { type: "yesno" as const };

const v = (a: Answers, id: string) => (typeof a[id] === "string" ? (a[id] as string) : "");

const label = (opts: Option[], value: string) => opts.find((o) => o.value === value)?.label ?? "";

/* ========================= TOPOGRAFIA ========================= */

const TIPOS_LEVANTAMENTO: Option[] = [
  { value: "planimetrico", label: "Levantamento planimétrico", help: "Mede formas, dimensões e limites no plano, sem as alturas." },
  { value: "altimetrico", label: "Levantamento altimétrico", help: "Mede as alturas e desníveis do terreno." },
  { value: "planialtimetrico", label: "Levantamento planialtimétrico", help: "Junta os dois: limites, dimensões e alturas, com curvas de nível." },
  { value: "cadastral", label: "Levantamento cadastral", help: "Registra construções, redes e elementos existentes no local." },
  { value: "projeto", label: "Levantamento de terreno para projeto", help: "A base para arquiteto ou engenheiro desenhar o projeto." },
  { value: "construcao", label: "Levantamento para construção", help: "Apoia a locação e a execução da obra no terreno." },
  { value: "terraplenagem", label: "Levantamento para terraplenagem", help: "Mede o terreno antes e durante cortes e aterros." },
  { value: "areas_volumes", label: "Levantamento de áreas e volumes", help: "Calcula áreas e volumes de material com base em medições." },
  { value: "nao_sei", label: "Outro / Não sei qual preciso", help: "Sem problema: a equipe indica o tipo adequado." },
];

const OBJETIVOS_TOPO: Option[] = [
  { value: "construcao", label: "Construção de imóvel" },
  { value: "arquitetonico", label: "Projeto arquitetônico" },
  { value: "engenharia", label: "Projeto de engenharia" },
  { value: "regularizacao", label: "Regularização de terreno" },
  { value: "loteamento", label: "Loteamento" },
  { value: "terraplenagem", label: "Terraplenagem" },
  { value: "volumes", label: "Cálculo de volumes" },
  { value: "compra_venda", label: "Compra ou venda de imóvel" },
  { value: "planejamento", label: "Planejamento de empreendimento" },
  { value: "outro", label: "Outro" },
];

const topografia: ServiceDef = {
  slug: "topografia",
  name: "Levantamento topográfico",
  short: "Medição do terreno: limites, dimensões, níveis e curvas de nível.",
  description:
    "Representa o terreno como ele é: dimensões, limites, desníveis e o que existe sobre ele. É a base para projetos, obras, terraplenagem e cálculo de volumes.",
  group: "topografia",
  steps: [
    {
      id: "terreno",
      title: "Como é o terreno",
      description: "Responda o que souber. “Não sei” também é uma resposta válida.",
      fields: [
        {
          id: "tipo_terreno",
          type: "radio",
          label: "Qual é o tipo de terreno?",
          required: true,
          options: [
            { value: "lote", label: "Lote urbano" },
            { value: "gleba", label: "Gleba ou área rural" },
            { value: "industrial", label: "Área industrial ou comercial" },
            { value: "faixa", label: "Faixa (estrada, rede, canal)" },
            { value: "outro", label: "Outro" },
          ],
        },
        {
          id: "relevo",
          type: "radio",
          label: "Como é o relevo?",
          required: true,
          important: true,
          options: [
            { value: "plano", label: "Plano" },
            { value: "inclinado", label: "Inclinado" },
            { value: "acidentado", label: "Acidentado" },
            { value: "niveis", label: "Tem diferentes níveis" },
            { value: "nao_sei", label: "Não sei" },
          ],
        },
        {
          id: "vegetacao",
          type: "radio",
          label: "Existe vegetação?",
          required: true,
          options: [
            { value: "nenhuma", label: "Não, área limpa" },
            { value: "rasteira", label: "Mato baixo ou grama" },
            { value: "arbustiva", label: "Arbustos e árvores esparsas" },
            { value: "densa", label: "Mata fechada" },
            { value: "nao_sei", label: "Não sei" },
          ],
        },
        { id: "construcoes", ...YN, label: "Existem construções no local?", required: true },
        { id: "acesso_veiculos", ...YN, label: "Há acesso para veículos até a área?", required: true, important: true },
        { id: "cercado", ...YN, label: "O terreno está cercado ou delimitado?", required: true },
        { id: "conhece_limites", ...YN, label: "Você conhece os limites do terreno?", required: true, important: true },
        { id: "obstaculos", ...YN, label: "Existe algo que possa dificultar o levantamento?", help: "Rio, barranco, mata fechada, animais, área alagada, portão trancado.", required: true },
        { id: "obstaculos_desc", type: "textarea", label: "Quais dificuldades?", maxLength: 600, showIf: { field: "obstaculos", equals: "sim" }, required: true },
        { id: "frente", type: "length", label: "Medida de frente ou perímetro, se souber (em metros)", help: "Medida linear, diferente da área. Opcional.", example: "12 ou 35,5" },
      ],
    },
    {
      id: "levantamento",
      title: "O que você precisa",
      fields: [
        { id: "tipo_levantamento", type: "radio", label: "Qual levantamento?", required: true, options: TIPOS_LEVANTAMENTO },
        { id: "objetivo", type: "radio", label: "Para que você precisa do serviço?", required: true, options: OBJETIVOS_TOPO },
        { id: "objetivo_outro", type: "text", label: "Descreva o objetivo", maxLength: 200, required: true, showIf: { field: "objetivo", equals: "outro" } },
        { id: "tem_projetista", ...YN, label: "Já existe arquiteto ou engenheiro responsável pelo projeto?" },
      ],
    },
  ],
  documents: [
    { value: "planta", label: "Planta do terreno" },
    { value: "matricula", label: "Matrícula do imóvel" },
    { value: "croqui", label: "Croqui ou desenho à mão" },
    { value: "projeto", label: "Projetos existentes" },
    { value: "arquivo_topografico", label: "Arquivos topográficos (DWG, DXF, KML, KMZ)" },
    { value: "fotos", label: "Fotografias do local" },
    { value: "outros", label: "Outros documentos" },
  ],
  attention: (a) => {
    const out: string[] = [];
    if (v(a, "acesso_veiculos") === "nao") out.push("Sem acesso de veículos: planejar transporte de equipamento a pé.");
    if (v(a, "conhece_limites") !== "sim") out.push("Cliente não confirma os limites do terreno.");
    if (v(a, "vegetacao") === "densa") out.push("Vegetação densa declarada: pode exigir abertura de picada ou método alternativo.");
    if (v(a, "obstaculos") === "sim") out.push("Dificuldades de campo informadas pelo cliente.");
    if (v(a, "tipo_levantamento") === "nao_sei") out.push("Cliente não sabe o tipo de levantamento: indicar o adequado ao objetivo.");
    return out;
  },
  summary: (a) => {
    const tipo = label(TIPOS_LEVANTAMENTO, v(a, "tipo_levantamento"));
    const obj = label(OBJETIVOS_TOPO, v(a, "objetivo"));
    return [tipo, obj && `para ${obj.toLowerCase()}`].filter(Boolean).join(" ");
  },
};

/* ===================== AGRIMENSURA / GEORREF ===================== */

const NECESSIDADES: Option[] = [
  { value: "georref_rural", label: "Georreferenciamento de imóvel rural", help: "Coordenadas dos limites ligadas ao sistema oficial, para certificação no SIGEF." },
  { value: "limites", label: "Levantamento de limites e confrontações", help: "Identifica onde estão as divisas e quem são os vizinhos de cada lado." },
  { value: "retificacao", label: "Retificação de área", help: "Corrige a área ou as medidas que constam na matrícula." },
  { value: "desmembramento", label: "Desmembramento", help: "Divide um imóvel em dois ou mais." },
  { value: "unificacao", label: "Unificação de áreas", help: "Junta dois ou mais imóveis em um só." },
  { value: "divisao", label: "Divisão de propriedades", help: "Separa a parte de cada proprietário, como em herança ou sociedade." },
  { value: "demarcacao", label: "Demarcação de terreno", help: "Implanta marcos físicos nas divisas." },
  { value: "regularizacao", label: "Regularização de imóvel", help: "Organiza a parte técnica para regularizar a documentação." },
  { value: "cadastral", label: "Levantamento cadastral", help: "Registra o imóvel e suas benfeitorias." },
  { value: "identificacao_limites", label: "Identificação de limites", help: "Localiza no campo os limites descritos nos documentos." },
  { value: "nao_sei", label: "Outro / Não sei qual serviço preciso", help: "Descreva a situação e a equipe orienta." },
];

const agrimensura: ServiceDef = {
  slug: "agrimensura",
  name: "Agrimensura e georreferenciamento",
  short: "Limites, confrontações, georreferenciamento e regularização de imóveis.",
  description:
    "Mede, define e representa áreas e limites de imóveis, relacionando-os a um sistema de coordenadas. Apoia regularização, divisão, unificação e certificação de imóveis rurais.",
  group: "agrimensura",
  steps: [
    {
      id: "imovel",
      title: "Sobre o imóvel",
      fields: [
        { id: "proprietario", type: "text", label: "Nome do proprietário ou responsável pelo imóvel", required: true, maxLength: 120, help: "Pode ser você mesmo." },
        {
          id: "situacao_documental",
          type: "radio",
          label: "Como está a documentação do imóvel hoje?",
          required: true,
          important: true,
          options: [
            { value: "regular", label: "Acredito que está em ordem" },
            { value: "pendencias", label: "Sei que tem pendências" },
            { value: "sem_documento", label: "O imóvel não tem documento" },
            { value: "nao_sei", label: "Não sei" },
          ],
        },
      ],
    },
    {
      id: "necessidade",
      title: "Qual é a necessidade",
      fields: [
        { id: "necessidade", type: "radio", label: "O que você precisa resolver?", required: true, options: NECESSIDADES },
        { id: "qtd_partes", type: "text", label: "Em quantas partes o imóvel será dividido?", maxLength: 20, showIf: { field: "necessidade", in: ["desmembramento", "divisao"] }, important: true },
        { id: "qtd_matriculas", type: "text", label: "Quantas matrículas serão unificadas?", maxLength: 20, showIf: { field: "necessidade", equals: "unificacao" }, important: true },
        { id: "motivo_retificacao", type: "textarea", label: "O que está diferente entre o documento e a realidade?", maxLength: 800, showIf: { field: "necessidade", equals: "retificacao" }, important: true },
        { id: "exigencia_cartorio", ...YN, label: "Existe exigência de cartório, banco ou órgão público?", showIf: { field: "necessidade", in: ["georref_rural", "regularizacao", "retificacao", "desmembramento", "unificacao"] } },
        { id: "descricao_necessidade", type: "textarea", label: "Descreva a situação com suas palavras", maxLength: 1500, required: true, showIf: { field: "necessidade", equals: "nao_sei" } },
      ],
    },
    {
      id: "documentacao",
      title: "Documentos que o imóvel possui",
      description: "Marque o que existe. Você não precisa ter todos.",
      fields: [
        { id: "possui_matricula", ...YN, label: "O imóvel possui matrícula?", required: true, important: true },
        { id: "matricula_atualizada", ...YN, label: "A matrícula está atualizada (certidão recente)?", showIf: { field: "possui_matricula", equals: "sim" } },
        { id: "possui_escritura", ...YN, label: "Existe escritura?" },
        { id: "possui_planta", ...YN, label: "O imóvel possui planta?" },
        { id: "possui_memorial", ...YN, label: "Existe memorial descritivo?" },
        { id: "ja_georreferenciado", ...YN, label: "A área já foi georreferenciada?", showIf: { field: "zona", in: ["rural", "nao_sei"] } },
        { id: "certificado_sigef", ...YN, label: "Existe certificação no SIGEF?", help: "Sistema do INCRA onde ficam os imóveis rurais certificados.", showIf: { field: "ja_georreferenciado", equals: "sim" } },
        { id: "possui_car", ...YN, label: "O imóvel possui CAR (Cadastro Ambiental Rural)?", showIf: { field: "zona", equals: "rural" } },
        { id: "possui_ccir", ...YN, label: "O imóvel possui CCIR?", help: "Certificado de Cadastro de Imóvel Rural, emitido pelo INCRA.", showIf: { field: "zona", equals: "rural" } },
      ],
    },
    {
      id: "limites",
      title: "Limites e vizinhos",
      fields: [
        { id: "duvidas_limites", ...YN, label: "Existem dúvidas ou divergências sobre os limites?", required: true, important: true },
        { id: "confrontantes_conhecidos", ...YN, label: "Você conhece os vizinhos (confrontantes)?", required: true },
        { id: "conflito_sobreposicao", ...YN, label: "Há conflito ou sobreposição com outra área?", required: true, important: true },
        { id: "marcos_fisicos", ...YN, label: "Existem marcos físicos nas divisas?", help: "Marcos de concreto, piquetes, cercas antigas.", required: true },
        {
          id: "descricao_limites",
          type: "textarea",
          label: "Conte o que acontece nos limites",
          maxLength: 1500,
          showIf: { any: [{ field: "duvidas_limites", equals: "sim" }, { field: "conflito_sobreposicao", equals: "sim" }] },
        },
      ],
    },
  ],
  documents: [
    { value: "matricula", label: "Matrícula" },
    { value: "escritura", label: "Escritura" },
    { value: "planta", label: "Planta" },
    { value: "memorial", label: "Memorial descritivo" },
    { value: "ccir", label: "CCIR" },
    { value: "car", label: "CAR" },
    { value: "identificacao", label: "Documento de identificação (somente se a equipe pedir)" },
    { value: "levantamento_anterior", label: "Levantamentos anteriores" },
    { value: "outros", label: "Outros documentos do imóvel" },
  ],
  documentsNote:
    "A lista de documentos varia conforme o serviço, a situação do imóvel e as exigências do cartório ou órgão. Anexe o que tiver; a equipe pede o restante se for preciso.",
  attention: (a) => {
    const out: string[] = [];
    if (v(a, "possui_matricula") !== "sim") out.push("Matrícula não confirmada pelo cliente.");
    if (v(a, "matricula_atualizada") === "nao") out.push("Matrícula desatualizada: pode ser necessária certidão recente.");
    if (v(a, "duvidas_limites") === "sim") out.push("Dúvidas ou divergências de limites declaradas.");
    if (v(a, "conflito_sobreposicao") === "sim") out.push("Conflito ou sobreposição de área declarado.");
    if (v(a, "zona") === "rural" && v(a, "certificado_sigef") !== "sim") out.push("Imóvel rural sem certificação SIGEF informada.");
    if (v(a, "confrontantes_conhecidos") === "nao") out.push("Confrontantes desconhecidos: pode dificultar anuências.");
    if (v(a, "situacao_documental") === "sem_documento") out.push("Imóvel sem documento declarado.");
    return out;
  },
  summary: (a) => label(NECESSIDADES, v(a, "necessidade")),
};

/* ========================= AEROLEVANTAMENTO ========================= */

const PRODUTOS_AEREO: Option[] = [
  { value: "ortomosaico", label: "Ortomosaico", help: "Imagem aérea única, corrigida e em escala." },
  { value: "mds", label: "Modelo digital de superfície (MDS)", help: "Inclui tudo que está sobre o terreno: árvores, construções." },
  { value: "mdt", label: "Modelo digital de terreno (MDT)", help: "Só o chão, sem vegetação e construções." },
  { value: "curvas", label: "Curvas de nível" },
  { value: "modelo3d", label: "Modelo tridimensional" },
  { value: "nao_sei", label: "Não sei, quero orientação" },
];

const aerolevantamento: ServiceDef = {
  slug: "aerolevantamento",
  name: "Aerolevantamento com drones",
  short: "Fotogrametria, ortomosaico, modelos digitais e curvas de nível.",
  description:
    "Fotografa a área com drone e transforma as imagens em ortomosaico, modelos digitais de superfície e terreno, curvas de nível e modelos 3D.",
  group: "aereo",
  steps: [
    {
      id: "voo",
      title: "Sobre o levantamento aéreo",
      fields: [
        {
          id: "finalidade",
          type: "radio",
          label: "Qual é a finalidade?",
          required: true,
          options: [
            { value: "projeto", label: "Base para projeto" },
            { value: "obra", label: "Acompanhamento de obra" },
            { value: "rural", label: "Planejamento rural" },
            { value: "volumes", label: "Medição de volumes" },
            { value: "documentacao", label: "Registro visual da área" },
            { value: "outro", label: "Outro" },
          ],
        },
        { id: "produtos", type: "checkboxes", label: "Quais produtos você precisa?", options: PRODUTOS_AEREO, required: true },
        { id: "construcoes", ...YN, label: "Existem construções na área?", required: true },
        {
          id: "vegetacao",
          type: "radio",
          label: "Como é a vegetação?",
          required: true,
          options: [
            { value: "aberta", label: "Área aberta" },
            { value: "mista", label: "Mista" },
            { value: "densa", label: "Mata densa" },
            { value: "nao_sei", label: "Não sei" },
          ],
        },
        { id: "proximo_aeroporto", ...YN, label: "A área fica perto de aeroporto, heliponto ou área militar?", help: "Pode exigir autorização especial de voo.", important: true },
      ],
    },
  ],
  documents: [
    { value: "kml", label: "Perímetro da área (KML, KMZ)" },
    { value: "planta", label: "Planta ou croqui" },
    { value: "fotos", label: "Fotografias" },
    { value: "outros", label: "Outros arquivos" },
  ],
  attention: (a) => {
    const out: string[] = [];
    if (v(a, "proximo_aeroporto") !== "nao") out.push("Verificar restrições de espaço aéreo antes de programar o voo.");
    if (v(a, "vegetacao") === "densa" && Array.isArray(a.produtos) && a.produtos.includes("mdt"))
      out.push("MDT pedido em mata densa: avaliar método (fotogrametria tem limitação sob copa).");
    return out;
  },
  summary: (a) => {
    const p = Array.isArray(a.produtos) ? a.produtos.map((x) => label(PRODUTOS_AEREO, x)).filter(Boolean).join(", ") : "";
    return p ? `Aerolevantamento: ${p}` : "Aerolevantamento";
  },
};

/* ===================== MODELAGEM E VOLUMES ===================== */

const modelagem: ServiceDef = {
  slug: "modelagem-volumes",
  name: "Modelagem 3D e cálculo de volumes",
  short: "Modelos de terreno, corte e aterro, pilhas de material e comparação com projeto.",
  description:
    "Transforma levantamentos em modelos digitais para calcular volumes de material, comparar terreno original e projeto e apoiar decisões de terraplenagem.",
  group: "engenharia",
  steps: [
    {
      id: "modelo",
      title: "Sobre a modelagem",
      fields: [
        {
          id: "objetivo_modelagem",
          type: "radio",
          label: "O que você precisa calcular ou modelar?",
          required: true,
          options: [
            { value: "pilha", label: "Volume de pilha ou estoque de material" },
            { value: "corte_aterro", label: "Corte e aterro de terraplenagem" },
            { value: "comparacao", label: "Comparar terreno original com o projeto" },
            { value: "modelo3d", label: "Modelo 3D do terreno" },
            { value: "nao_sei", label: "Não sei, quero orientação" },
          ],
        },
        { id: "tipo_material", type: "text", label: "Qual material?", example: "Areia, brita, minério, terra", maxLength: 120, showIf: { field: "objetivo_modelagem", equals: "pilha" } },
        { id: "levantamento_anterior", ...YN, label: "Existe levantamento anterior da área?", required: true, important: true },
        { id: "tem_projeto", ...YN, label: "Existe projeto (greide, plataformas) para comparar?", showIf: { field: "objetivo_modelagem", in: ["corte_aterro", "comparacao"] }, important: true },
      ],
    },
  ],
  documents: [
    { value: "levantamento_anterior", label: "Levantamento anterior" },
    { value: "projeto", label: "Projeto de terraplenagem ou greide" },
    { value: "arquivo_topografico", label: "Arquivos de referência (DWG, DXF, KML)" },
    { value: "outros", label: "Outros arquivos" },
  ],
  attention: (a) => {
    const out: string[] = [];
    if (v(a, "levantamento_anterior") !== "sim") out.push("Sem levantamento anterior: volume histórico não pode ser reconstituído.");
    if (v(a, "tem_projeto") === "nao") out.push("Comparação pedida sem projeto informado.");
    return out;
  },
  summary: (a) => {
    const map: Record<string, string> = {
      pilha: "Volume de pilha", corte_aterro: "Corte e aterro", comparacao: "Terreno x projeto", modelo3d: "Modelo 3D", nao_sei: "Modelagem",
    };
    return map[v(a, "objetivo_modelagem")] ?? "Modelagem e volumes";
  },
};

/* ===================== MONITORAMENTO DE OBRAS ===================== */

const monitoramento: ServiceDef = {
  slug: "monitoramento-obras",
  name: "Acompanhamento de obras",
  short: "Locação, conferência de níveis, as built e acompanhamento de terraplenagem.",
  description:
    "Apoio topográfico durante a obra: locação de eixos e fundações, conferência de níveis, medições periódicas e registro do que foi executado.",
  group: "engenharia",
  steps: [
    {
      id: "obra",
      title: "Sobre a obra",
      fields: [
        { id: "tipo_obra", type: "text", label: "Que tipo de obra?", example: "Galpão, residência, loteamento, estrada", required: true, maxLength: 160 },
        {
          id: "atividades",
          type: "checkboxes",
          label: "Quais atividades?",
          required: true,
          options: [
            { value: "locacao", label: "Locação de obra" },
            { value: "nivelamento", label: "Conferência de nivelamento" },
            { value: "terraplenagem", label: "Acompanhamento de terraplenagem" },
            { value: "volumes", label: "Medição de volumes" },
            { value: "as_built", label: "As built (registro do executado)" },
          ],
        },
        {
          id: "frequencia",
          type: "radio",
          label: "Com que frequência?",
          required: true,
          options: [
            { value: "unica", label: "Uma visita" },
            { value: "semanal", label: "Semanal" },
            { value: "quinzenal", label: "Quinzenal" },
            { value: "mensal", label: "Mensal" },
            { value: "a_definir", label: "A definir" },
          ],
        },
        { id: "obra_iniciada", ...YN, label: "A obra já começou?", required: true },
      ],
    },
  ],
  documents: [
    { value: "projeto", label: "Projeto da obra" },
    { value: "arquivo_topografico", label: "Levantamento existente" },
    { value: "cronograma", label: "Cronograma" },
    { value: "outros", label: "Outros arquivos" },
  ],
  attention: (a) => (v(a, "obra_iniciada") === "sim" ? ["Obra em andamento: verificar urgência e referências já implantadas."] : []),
  summary: (a) => (v(a, "tipo_obra") ? `Acompanhamento de obra: ${v(a, "tipo_obra")}` : "Acompanhamento de obra"),
};

/* ===================== NÃO SEI QUAL SERVIÇO ===================== */

const naoSei: ServiceDef = {
  slug: "nao-sei",
  name: "Não sei qual serviço preciso",
  short: "Conte a situação e a equipe indica o caminho.",
  description: "Para quem ainda não sabe o nome técnico do serviço. Algumas perguntas simples e a equipe avalia o que se aplica.",
  group: "orientacao",
  steps: [
    {
      id: "situacao",
      title: "Sua situação",
      fields: [
        {
          id: "objetivo_geral",
          type: "radio",
          label: "O que você quer fazer com o terreno ou imóvel?",
          required: true,
          options: [
            { value: "construir", label: "Construir" },
            { value: "regularizar", label: "Regularizar documentação" },
            { value: "dividir", label: "Dividir ou desmembrar" },
            { value: "vender", label: "Vender ou comprar" },
            { value: "projeto", label: "Desenvolver um projeto" },
            { value: "outro", label: "Outra coisa" },
          ],
        },
        { id: "limites_definidos", ...YN, label: "Os limites do terreno estão definidos?", required: true },
        { id: "possui_documentos", ...YN, label: "O imóvel tem documentação (matrícula ou escritura)?", required: true },
        { id: "descricao_livre", type: "textarea", label: "Descreva a situação com suas palavras", required: true, maxLength: 2000, example: "Comprei um terreno e quero construir, mas não sei se as medidas batem com a escritura." },
      ],
    },
  ],
  documents: [
    { value: "documento_imovel", label: "Documento do imóvel" },
    { value: "fotos", label: "Fotografias" },
    { value: "outros", label: "Outros" },
  ],
  attention: () => ["Cliente não sabe qual serviço: requer triagem técnica."],
  summary: () => "Orientação sobre o serviço adequado",
};

export const SERVICES: ServiceDef[] = [topografia, agrimensura, aerolevantamento, modelagem, monitoramento, naoSei];

export const SERVICE_BY_SLUG: Record<string, ServiceDef> = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

export function getService(slug: string): ServiceDef | undefined {
  return SERVICE_BY_SLUG[slug];
}
