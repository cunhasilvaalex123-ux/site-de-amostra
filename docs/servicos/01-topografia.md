# Serviço 1 — Topografia

> **Ficha de conhecimento para o site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG).** Versão de 10/12/2026.
> Construída sobre `reports/Base de conhecimento M3T topografia.md` e as notas `01_topografia_marcos_regulamentacao.md` e `06_setores_obras_saneamento_transmissao_mineracao.md`, com pesquisa nova para fechar lacunas (NBR 13133:2021, normas correlatas, Confea/ART, precisão de equipamentos, entregáveis, história).
>
> **Como ler.** Os números entre colchetes [n] remetem à lista de **Fontes** no fim do arquivo. **[VERIFICAR]** marca o que não foi conferido na fonte primária ou tem divergência entre fontes. **[CONFIRMAR COM A M3T]** marca dado da empresa que só ela pode dar. Nada aqui afirma equipamento, equipe, número de obras, prazo ou preço da M3T.
>
> **Limitação de rede nesta sessão.** Foi possível ler na íntegra páginas de `www.confea.org.br`, `www.gov.br` e `mundogeo.com`. O texto da NBR 13133:2021 (cópia em `arquivos.ufrrj.br`), `planalto.gov.br`, `ibge.gov.br`, `ojs.sites.ufsc.br`, `periodicos.ufc.br` e `normativos.confea.org.br` foram bloqueados. O `scielo.br` respondeu com desafio anti-robô. Para esses, usei trechos de busca, sinalizados na lista de fontes.

---

## Checklist de estudo

- [x] **Conceito e etimologia de topografia**: definição consolidada com fonte técnica e Confea [3][41].
- [x] **NBR 13133:2021, situação**: vigente; errata e edição com errata incorporada publicadas em 03/2025 (achado novo) [14]. Texto oficial não lido [VERIFICAR].
- [x] **NBR 13133:2021, conteúdo mínimo do relatório técnico (item 5.8)**: lista reconstituída por trechos de busca [12]. Redação literal [VERIFICAR].
- [ ] **NBR 13133:2021, classes e tolerâncias** (parcial): nivelamento com 3 classes (6, 8 e 12 mm·√K) obtido em trechos coerentes [12][13]. Classes e coeficientes de poligonal **não confirmados**.
- [x] **NBR 17047:2022**: escopo, peças técnicas e substituição da NBR 14645-2 confirmados por artigo acadêmico [20][21].
- [ ] **NBR 14645-1 (as built)** (parcial): existe (2001, versão corrigida) [23]; situação vigente não confirmada [VERIFICAR].
- [ ] **NBR 15777:2009** (parcial): catálogo indica "Substituída" e as convenções estão no Anexo M da 13133:2021 [18][19]. Vínculo formal [VERIFICAR].
- [x] **NBR 14166:2022**: 2ª edição, rede de referência cadastral municipal [22].
- [x] **Confea: Res. 218/1973 art. 4º, Res. 1.073/2016, Res. 1.095/2017**: conteúdo confirmado em documento oficial do Confea e em trechos de legislação [3][6][7][8]. Texto integral no portal normativo bloqueado.
- [x] **ART**: página oficial do Confea lida na íntegra. Res. 1.137/2023 atualizada em 11/12/2025 [1][2].
- [x] **CFT/técnicos e TRT**: Lei 13.639/2018 e Res. CFT 089/2019 e 159/2021, com base nas notas anteriores [9][10][11].
- [x] **Tipos de levantamento e usos**: planimétrico, altimétrico, planialtimétrico, cadastral, locação, volumes, perfis, as built, monitoramento [3][13][41].
- [x] **Tecnologia e precisão**: GNSS RTK e estático, estação total, nível digital, RBMC-IP e IBGE-PPP [25][26][27][31][32][33][34].
- [x] **Como o RTK chega ao centímetro**: explicação com fontes acadêmicas, por trechos [35][36][37][38].
- [x] **Entregáveis e formatos**: termos de referência públicos e NBR 13133/17047 [12][20][56].
- [x] **Base legal de situações do cliente**: loteamento (Lei 6.766), usucapião (Prov. CNJ 65), retificação (Lei 6.015 art. 213), Reurb (Lei 13.465 art. 35), obra pública (Lei 14.133), tapagem/demarcação (CC art. 1.297), CTM (Portaria MDR 3.242/2022). Quase tudo por trechos [47]–[53].
- [x] **O que influencia preço e prazo**: fatores técnicos levantados. **Não há tabela pública confiável de preço por região**. Uma referência de orçamento público foi encontrada só para uso interno [57].
- [x] **Documentos que o cliente deve enviar**: lista por tipo de cliente (síntese de exigências legais e prática).
- [x] **Aplicações por tipo de cliente**: 9 perfis.
- [x] **História e curiosidades**: harpedonaptas, Lei 3.144/1957, Carta do Brasil ao Milionésimo (1922), SAD69 → SIRGAS2000 (~65 m), GPS (1978/1995), Dia do Engenheiro Agrimensor (4 de junho) [4][28][42][43][44][45].
- [ ] **Preços e prazos médios de mercado em MG/ES**: sem fonte pública confiável. Precisa vir da M3T.
- [ ] **Exigências da Prefeitura de Mantena e do cartório local** para levantamento planialtimétrico (aprovação de projeto, desmembramento): não pesquisadas em fonte local [VERIFICAR].
- [ ] **Texto literal da NBR 13133:2021 (classes de poligonal, densidade de pontos por escala)**: exige cópia licenciada da ABNT.
- [ ] **Volume de busca de palavras-chave**: não medido (requer Google Keyword Planner ou Search Console).
- [ ] **Papel de Mantena na antiga disputa de limites MG–ES (Contestado)**: há fontes gerais [58][59], sem confirmação específica de Mantena [VERIFICAR].

---

## 1. Resumo para o site

**Sugestão de H1:** Topografia com precisão de engenharia, do lote urbano à grande obra

**Subtítulo:** Levantamentos planialtimétricos, cadastrais, locação de obras, volumes e as built, com responsável técnico, ART e coordenadas no sistema oficial brasileiro (SIRGAS2000). Atendimento em Mantena e na divisa MG–ES. [CONFIRMAR COM A M3T a área de atendimento]

**Parágrafo de abertura (cerca de 80 palavras):**
> Todo projeto começa pelo terreno. A topografia mede e descreve com precisão os limites, o relevo, as construções, as redes e os acidentes naturais de uma área, e transforma isso em plantas, coordenadas e modelos 3D que arquitetos, engenheiros, cartórios, prefeituras e concessionárias usam para decidir. Na M3T, cada levantamento segue a ABNT NBR 13133:2021, é amarrado ao sistema geodésico oficial e sai com relatório técnico e Anotação de Responsabilidade Técnica. Medida certa, decisão segura.

*(Antes de publicar, confirmar com a M3T que toda entrega sai com relatório técnico, ART e coordenadas SIRGAS2000.)*

**3 bullets de benefício:**
- **Projeto e obra sem surpresa.** Curvas de nível, cotas e interferências medidas evitam erro de implantação, retrabalho e aditivo de terraplenagem.
- **Documento que vale em cartório, prefeitura e concessionária.** Planta, memorial e relatório assinados por profissional habilitado, com ART, conforme as normas ABNT [1][12][20].
- **Dados prontos para usar.** Arquivos em DWG, PDF, coordenadas e modelo de terreno, compatíveis com CAD, BIM e GIS [56].

**CTA:** "Peça seu orçamento de topografia. Envie pelo WhatsApp a localização (ou o link do Google Maps), a matrícula do imóvel e o que você pretende fazer no terreno." (Botão: **Solicitar orçamento**.)

---

## 2. O que é (aprofundado)

### 2.1 Definição
A palavra "topografia" vem do grego *topos* (lugar) e *graphein* (descrever): é a descrição exata e minuciosa de um lugar [41]. Na engenharia, o **levantamento topográfico** é o conjunto de operações que determina a posição relativa de pontos da superfície terrestre. Ele mede ângulos, distâncias e desníveis, implanta e materializa pontos de apoio no terreno e liga a eles os detalhes, que são representados em planta (planimetria) e em relevo, por curvas de nível ou pontos cotados (altimetria) [41].

O Confea define levantamento topográfico como a "coleta de dados, processamento e representação gráfica representativa da conformação orográfica de uma determinada região identificada por curvas de nível e pontos cotados, vista em planta ou em corte", junto com a representação de feições naturais e artificiais [3].

**Texto atual da M3T, mantido e expandido.** "Topografia é a ciência que estuda e descreve as características naturais e artificiais de um terreno" continua correto. O que falta dizer ao cliente é que a topografia moderna:
1. **mede em três dimensões** (X, Y e altitude), e não só área;
2. **é amarrada a um referencial oficial**, o SIRGAS2000, adotado pelo IBGE em 2005 [28]. Com isso, o levantamento "conversa" com o INCRA, o cartório, a prefeitura e outros levantamentos;
3. **tem norma própria**, a ABNT NBR 13133:2021 [12][14], e **responsável técnico registrado**, com ART no Crea ou TRT no CRT [1][9];
4. **produz dados digitais**: CAD, modelo digital do terreno, nuvem de pontos e arquivos GIS [56].

### 2.2 Topografia, geodésia e agrimensura: diferenças em linguagem simples
- **Topografia**: mede áreas relativamente pequenas tratando a superfície como plana, com detalhe e precisão altos.
- **Geodésia**: estuda a forma e as dimensões da Terra e permite "a localização exata de pontos da superfície terrestre". É a base para amarrar a topografia ao sistema oficial. No Brasil, segue as normas do IBGE [3].
- **Agrimensura**: segundo o Confea, é "uma das mais antigas áreas da engenharia" e consiste "na arte do levantamento, medição, divisão e demarcação de terrenos" [4]. Inclui a **agrimensura legal**, isto é, perícia em questões de terras: retificação de área, ação demarcatória, divisão, usucapião, aviventação de limites [3].
- **"Topógrafo"**: o Confea o trata como "denominação comum a especialistas em Topografia", usada para todos os profissionais da área [3]. Quem assina e responde tecnicamente é o profissional registrado em conselho (ver seção 8).

### 2.3 Para que serve, em uma frase por área
- **Arquitetura e construção**: dá a base real (relevo, divisas, árvores, redes) para o projeto e para implantar a obra no lugar certo.
- **Engenharia de infraestrutura**: perfis, seções, volumes de corte e aterro, controle geométrico e as built. A Lei 14.133/2021 inclui "levantamentos topográficos e cadastrais" entre os elementos do projeto básico de obra pública [47].
- **Saneamento**: redes de esgoto funcionam por gravidade, então cotas e declividades precisas são críticas (ver seção 3).
- **Energia**: perfil e planta de linhas, faixa de servidão e memoriais georreferenciados exigidos pela CEMIG [60].
- **Mineração**: medição de pilhas, cavas e estoques. Um estudo de caso da mineração Casa de Pedra (CSN) mostra que "para que se possa quantificar o volume de material que se desloca, é fundamental que seja feito o levantamento topográfico dessas pilhas com precisão" [41].
- **Imóveis e Direito**: planta e memorial para usucapião, retificação, desmembramento, Reurb e perícia [49][50][51].

### 2.4 Conceitos que o cliente costuma confundir
- **Cota × altitude.** A *altitude* é a distância vertical ao nível médio do mar (geoide). A *cota* é medida a partir de uma referência arbitrária [41]. A altitude que sai "direto do GPS" é **geométrica (elipsoidal)** e precisa ser convertida para altitude normal com o modelo oficial do IBGE, o **hgeoHNOR2020** [29].
- **Área "da escritura" × área real.** Descrições antigas (rumos, "cerca de", pontos naturais) muitas vezes não batem com o terreno medido. É aí que entram a retificação e o georreferenciamento [50].
- **Coordenadas antigas (SAD69 / Córrego Alegre) × SIRGAS2000.** Entre SAD69 e SIRGAS2000, o mesmo ponto pode estar deslocado em média **cerca de 65 m** [28]. Planta antiga sem indicação de referencial pode "cair" no lugar errado do mapa.

---

## 3. Quando o cliente precisa

> Situações concretas por perfil. As obrigações legais citadas têm fonte. O restante é prática de mercado.

### 3.1 Pessoa física: comprando, vendendo ou construindo em lote/terreno
- **Antes de comprar**: conferir se as medidas e os limites do terreno batem com a matrícula, se não há invasão (ou se o próprio terreno invade o vizinho) e qual é o desnível real (impacto no custo da fundação e do muro de arrimo).
- **Para construir**: o arquiteto precisa do levantamento planialtimétrico cadastral (relevo, divisas, árvores, postes, meio-fio, redes) para projetar. Muitas prefeituras pedem esse levantamento na aprovação [VERIFICAR exigência da Prefeitura de Mantena].
- **Demarcar e cercar**: o Código Civil (art. 1.297) garante ao proprietário o direito de cercar e de exigir do vizinho a demarcação, com despesas repartidas entre os confrontantes [52]. A topografia materializa os limites com marcos.
- **Regularizar**: retificação de área na matrícula (Lei 6.015, art. 213, II, com planta e memorial assinados por profissional habilitado e anuência dos confrontantes) [50]; usucapião extrajudicial (planta e memorial com ART ou RRT, Provimento CNJ 65/2017) [49].
- **Dividir herança ou desmembrar lote**: exige planta e memorial das novas parcelas.

### 3.2 Construtora e incorporadora
- **Viabilidade**: planialtimetria, curvas de nível e MDT para estudar implantação, platôs e volumes.
- **Loteamento**: a Lei 6.766/1979 exige, já na fase de diretrizes, a planta do imóvel com divisas e **curvas de nível "à distância adequada, quando exigidas por lei estadual ou municipal"**, além de cursos d'água, bosques e construções existentes (art. 6º) [48]. Depois vêm projeto, memorial e locação de quadras e lotes.
- **Obra**: locação de eixos, gabaritos e fundações; controle de prumo, nível e alinhamento; medição de terraplenagem (volumes "antes × depois" que viram boletim de medição); as built ao final.
- **Risco evitado**: o próprio Confea registra que, na locação, "muitas vezes [...] verifica-se incoerência do projeto ocorrida por descaso na contratação de um levantamento topográfico de qualidade compatível". Esse é um dos motivos para fazer as built ao final, evitando "acúmulos de problemas para registro de imóveis, que muitas vezes só é resolvido através de ações judiciais" [3].

### 3.3 Arquiteto e engenheiro projetista
- Levantamento planialtimétrico cadastral em **DWG georreferenciado**, com layers organizados, para servir de base do projeto e do modelo BIM [56].
- Cadastro de edificação existente (fachadas, cotas de piso) para reforma ou ampliação.
- Pontos de apoio (marcos) deixados no terreno para que a obra seja locada com o mesmo referencial do projeto.

### 3.4 Prefeitura e órgão público
- **Projeto básico de obra pública**: levantamentos topográficos e cadastrais são elemento obrigatório do projeto básico (Lei 14.133/2021, art. 6º, XXV, "a") [47]. Topografia deficiente gera aditivo e paralisação.
- **Pavimentação, drenagem, estradas vicinais, pontes**: perfis, seções, cadastro de interferências.
- **Regularização fundiária (Reurb)**: o projeto exige "levantamento planialtimétrico e cadastral, com georreferenciamento, subscrito por profissional competente, acompanhado de ART ou RRT" (Lei 13.465/2017, art. 35, I) [51].
- **Cadastro Territorial Multifinalitário (CTM)**: diretrizes atualizadas pela Portaria MDR 3.242/2022, que substituiu a Portaria 511/2009, articulada com a NBR 17047:2022 [53]. A rede de marcos municipal segue a NBR 14166:2022 [22].

### 3.5 Mineradora e pedreira (granito e rochas ornamentais na divisa MG–ES)
- Medição periódica de **pilhas e estoques** e de **cavas** (volume extraído), com relatório comparável mês a mês [41].
- Planta de lavra, avanço de frente, bancadas e acessos; controle de taludes e de deslocamentos por marcos.
- Base para relatórios a órgãos ambientais e minerários [VERIFICAR exigências específicas de ANM e órgão ambiental, tratadas em outras fichas].
- Comparação de métodos: estudo publicado no *Boletim de Ciências Geodésicas* avaliou o volume de pilha de rejeito por VANT, GNSS e LiDAR e concluiu que o GNSS foi "satisfatório", mas teve desempenho inferior ao do VANT [39]. Isso reforça o argumento do levantamento híbrido.

### 3.6 Concessionária de saneamento (ex.: COPASA) e prefeituras com SAAE
- **Projeto de redes de água e esgoto, adutoras, interceptores, ETAs e ETEs**: o esgoto por gravidade depende de cotas e declividades; o nivelamento geométrico é o método de maior precisão altimétrica [34].
- **Cadastro técnico georreferenciado das redes existentes**: a COPASA já fez levantamentos de redes e adutoras para atualizar o cadastro técnico (exemplo em Montes Claros) [61].
- **Contexto**: o Marco Legal do Saneamento (Lei 14.026/2020) fixa a universalização até 31/12/2033 (99% água; 90% esgoto) [62]. Isso gera demanda contínua por topografia.
- **Faixas de servidão** de adutoras e emissários: levantamento das propriedades atingidas e memoriais.
- Não afirmar no site que a COPASA contrata a M3T para esses serviços. O logo indica apenas "empresas e instituições atendidas" [CONFIRMAR COM A M3T].

### 3.7 Concessionária de energia (ex.: CEMIG) e transmissoras
- **Perfil e planta de linhas** (base para posicionar torres e postes).
- **Faixa de servidão**: os documentos de anuência da CEMIG pedem planta georreferenciada com a faixa e **memoriais descritivos georreferenciados** de cada faixa que atinja o imóvel [60].
- **Locação de estruturas e as built**.

### 3.8 Produtor rural
- Planta planialtimétrica para **projeto de barragem e açude, terraceamento, irrigação, estradas internas** e locação de curvas de nível.
- **Divisas e cercas**: aviventação de limites e implantação de marcos.
- **Desmembramento, venda, partilha e financiamento**: a topografia é a etapa de campo. O georreferenciamento INCRA/SIGEF tem ficha própria (Serviço 2).
- Cálculo de área real (que difere da área "da escritura") para negociação e para o CAR.

### 3.9 Advogado, perito e Judiciário (ex.: TJMG)
- **Agrimensura legal**: ações de retificação de área, demarcatória, divisão, aviventação de limites, usucapião e reintegração de posse, que exigem "laudo técnico de mensuração", planta e memorial, com ART, segundo as diretrizes do Confea [3].
- **Assistência técnica** à parte: quesitos, acompanhamento da perícia e parecer sobre o laudo do perito do juízo.
- **Prova técnica**: localização de marcos, sobreposição de matrículas, invasões. Remover ou deslocar marco de divisa para se apropriar de imóvel alheio é crime (Código Penal, art. 161) [55].
- Não afirmar tipo, comarca ou volume de perícias da M3T [CONFIRMAR COM A M3T].

### 3.10 Imobiliária e loteadora (ex.: Imobiliária São Bernardo)
- Conferência de lotes antes de anunciar; desmembramento e unificação; levantamento para regularizar loteamentos antigos; locação de lotes vendidos (para o comprador construir no lugar certo).

---

## 4. Tipos de levantamento / modalidades

> Terminologia da NBR 13133:2021 e de material técnico. As definições abaixo são redação didática nossa, coerente com as fontes [3][13][41]. A NBR 13133:2021 trata o levantamento de forma genérica e remete finalidades específicas a normas próprias [13].

| Modalidade | O que é | Para que serve | Entregável típico |
|---|---|---|---|
| **Levantamento planimétrico** | Posição horizontal (X, Y) de divisas, cercas, edificações, vias e redes, projetada num plano horizontal [41]. | Planta de situação, cálculo de área e perímetro, conferência de divisas, desmembramento. | Planta planimétrica (PDF + DWG), quadro de área, lista de coordenadas, ART. |
| **Levantamento altimétrico (nivelamento)** | Diferenças de nível e transporte de cota ou altitude a partir de uma RN [41]. **Geométrico**: nível e mira, o mais preciso; **trigonométrico**: estação total, ângulos verticais e distâncias [41]. | Redes de esgoto e drenagem, pisos, recalques, transporte de RN para a obra. | Caderneta e relatório de nivelamento, cotas dos pontos, perfil. |
| **Levantamento planialtimétrico** | X, Y e Z juntos; relevo por curvas de nível e pontos cotados [3][41]. | Projeto arquitetônico e urbanístico, terraplenagem, loteamento, barragem, estradas. | Planta com curvas de nível, MDT, pontos cotados, DWG, PDF, ART. |
| **Planialtimétrico cadastral** | O planialtimétrico mais o cadastro de tudo o que existe: edificações, árvores, postes, bocas de lobo, PVs, meio-fio, cercas, redes aparentes. O as built de áreas urbanizadas de até 25.000 m² é objeto da NBR 14645-1 [24]. | Base de projeto de edificação, reforma, pavimentação, saneamento. | Planta cadastral com layers por feição, DWG, PDF, fotos [56]. |
| **Levantamento cadastral territorial** | Na NBR 13133:2021, a determinação das coordenadas dos vértices de imóveis e parcelas [13]. Para registro público, segue a **NBR 17047:2022** [20][21]. | Retificação de matrícula, usucapião, unificação, desmembramento, Reurb. | Planta, **memorial descritivo** (tabela de coordenadas) e relatório técnico [21]. |
| **Locação de obra** | O inverso do levantamento: implantar no terreno os pontos do projeto (eixos, gabaritos, estacas, fundações, quadras e lotes) [3]. | Construção, loteamento, estradas, redes, torres. | Notas de serviço, croquis de locação, marcos e piquetes, relatório. |
| **Perfis longitudinais e seções transversais** | Corte do terreno ao longo de um eixo e perpendicular a ele. | Estradas, adutoras, canais, emissários, linhas de transmissão. | Perfis e seções em DWG e PDF, planilha de cotas. |
| **Cálculo de volumes (corte, aterro, pilhas, cavas)** | Comparação entre superfícies: terreno primitivo × projeto, ou medição atual × anterior [39][41]. | Terraplenagem e medição de obra, mineração, estoques, assoreamento. | Relatório de volumes com método, MDTs e mapas de diferença (corte/aterro). |
| **As built ("como construído")** | Registro do que foi efetivamente executado (NBR 14645-1 para edificações e áreas urbanizadas) [23][24]. O Confea recomenda as built logo após a demarcação de loteamentos [3]. | Recebimento de obra por concessionária ou prefeitura, cadastro, registro. | Planta as built, cadastro de redes, relatório. |
| **Rede de apoio / implantação de marcos** | Pontos materializados (marcos) com coordenadas precisas, amarrados ao SIRGAS2000 via RBMC/IBGE-PPP [25][26]. Para municípios, a NBR 14166:2022 [22]. | Referência para todos os levantamentos e para a obra; reconstituir divisas no futuro. | Monografia de marcos (a NBR 13133:2021 traz o Anexo A, "Monografia") [12]; lista de coordenadas. |
| **Monitoramento de recalques e deslocamentos** | Leituras periódicas em marcos e pinos com nivelamento de precisão e estação total. | Barragens, taludes, edificações vizinhas a escavações, pontes. | Série temporal de deslocamentos, gráficos, relatório de alerta. Não há norma ABNT específica identificada [VERIFICAR]. |
| **Levantamento para perícia (agrimensura legal)** | Mensuração para processo judicial ou extrajudicial: deslinde, colindância, cadeia dominial [3]. | Demarcatória, divisória, usucapião, retificação, reintegração de posse. | Laudo de mensuração, planta, memorial, ART [3]. |

> **Ligações com as outras fichas.** Georreferenciamento rural/urbano (Serviço 2), drones (Serviço 3), batimetria (Serviço 4), levantamento híbrido (Serviço 5) e laser scanner (Serviço 6) são modalidades ou métodos que se apoiam nesta base. A NBR 13133:2021 aceita o laser scanner para levantamento de detalhes, **desde que o registro das cenas seja apoiado em pontos GNSS ou de poligonal** [13].

---

## 5. Como a M3T trabalha — passo a passo

> Fluxo **genérico do mercado**, coerente com a NBR 13133:2021 (relatório técnico, monografias, referencial) [12] e com a exigência de ART antes do início do serviço [1]. Confirmar com a M3T as etapas que de fato pratica [CONFIRMAR COM A M3T].

1. **Contato e briefing.** O cliente informa a localização, a finalidade (comprar, construir, lotear, regularizar, perícia, obra) e os documentos disponíveis. A finalidade define o tipo de levantamento, a precisão e os produtos. A própria norma pede que o relatório registre objeto e finalidade [12].
2. **Análise documental.** Matrícula, projetos, levantamentos antigos e referencial usado (SAD69 × SIRGAS2000 [28]), confrontantes e marcos existentes.
3. **Proposta técnica e comercial.** Escopo, produtos, formatos, prazo e preço. **Registro da ART** (ou TRT), que deve ser feito **antes do início da execução** do serviço [1].
4. **Reconhecimento de campo e planejamento.** Acesso, vegetação, visibilidade de satélites, interferências; escolha do método por trecho (GNSS, estação total, nível, drone).
5. **Rede de apoio.** Implantação de marcos e determinação de coordenadas no **SIRGAS2000**, por GNSS (RBMC/RTK ou estático com pós-processamento, por exemplo no IBGE-PPP, serviço gratuito) [25][26]. Conversão de altitudes pelo **hgeoHNOR2020** ou amarração a RN do IBGE [29].
6. **Levantamento de detalhes.** RTK em áreas abertas; estação total sob árvores, junto a edificações e em detalhes finos; nivelamento geométrico onde a cota é crítica; drone e laser scanner em áreas grandes ou complexas.
7. **Processamento, ajustamento e controle de qualidade.** Fechamentos e tolerâncias conforme a classe exigida; comparação com pontos de checagem.
8. **Desenho e modelagem.** Planta segundo as convenções topográficas (Anexo M da NBR 13133:2021) [18]; MDT, curvas de nível, perfis, volumes.
9. **Relatório técnico e memorial.** Conteúdo mínimo da NBR 13133:2021, item 5.8 (ver seção 7) [12]; memorial descritivo quando houver fins de registro (NBR 17047) [21].
10. **Entrega e suporte.** Arquivos digitais e PDF assinado, explicação ao cliente ou projetista, **baixa da ART** ao término [1] e guarda dos dados.

**O que costuma aumentar prazo e custo** (para o cliente entender o orçamento):
- **Área e perímetro**, e **número de vértices e confrontantes** (divisas irregulares exigem mais pontos).
- **Vegetação e relevo**: mata fechada e encostas impedem o RTK e pedem estação total, que é mais lenta.
- **Nível de detalhe**: só divisas, ou também árvores, redes, PVs e fachadas? Qual escala e qual equidistância de curvas?
- **Precisão e classe exigidas**: nivelamento de rede de esgoto ou de recalque é mais exigente que planta de situação [12].
- **Finalidade registral** (memorial e anuência de confrontantes) ou **pericial** (laudo, quesitos, diligências).
- **Marcos a implantar** e transporte de RN distante.
- **Deslocamento e logística** (distância da sede, acesso, alojamento).
- **Produtos extras**: MDT, volumes, perfis, as built, drone, nuvem de pontos.
- **Taxas de terceiros**: ART/TRT (valor fixado anualmente pelo Confea [1]), cartório e prefeitura.
- **Clima e janela de campo** (chuva, cheias).

**Documentos que o cliente deve enviar** (lista para o formulário de orçamento):

| Perfil | Documentos |
|---|---|
| Todos | Localização (pin do Google Maps ou endereço), finalidade, contato de quem acompanha o campo, fotos do terreno |
| Imóvel urbano | Matrícula atualizada (certidão de inteiro teor), IPTU/cadastro municipal, planta aprovada ou de loteamento, projetos existentes |
| Imóvel rural | Matrícula, CCIR, ITR, CAR, levantamentos anteriores, contato dos confrontantes |
| Obra / projeto | Projeto em DWG, especificação de precisão e escala, RN ou marcos da obra, cronograma |
| Concessionária / órgão público | Termo de referência, padrão de cadastro/GIS da contratante, layers e formatos exigidos |
| Perícia | Número do processo, decisão de nomeação ou quesitos, documentos dominiais, laudos anteriores |

---

## 6. Tecnologia, equipamentos e precisão

> Valores típicos **de fabricantes e literatura**, não da frota da M3T. No site, cite só modelos que a M3T possui [CONFIRMAR COM A M3T].

### 6.1 Tabela de precisões típicas

| Tecnologia | Precisão típica declarada | Observação | Fonte |
|---|---|---|---|
| GPS de celular / navegação (código C/A) | Metros | O código C/A tem "comprimento de onda" de cerca de 300 m, contra cerca de 19 cm da portadora L1 | [35] |
| GNSS RTK (ex.: Leica GS14, linha de base < 30 km) | 8 mm + 1 ppm (H); 15 mm + 1 ppm (V), rms | O "ppm" cresce com a distância à base: a 10 km, H ≈ 8 + 10 = 18 mm | [31] |
| GNSS estático pós-processado (ex.: CHC i83) | 2,5 mm + 0,5 ppm (H); 5 mm + 0,5 ppm (V) | Usado para marcos e rede de apoio | [32] |
| Estação total (ex.: Leica TS16) | Distância com prisma 1 mm + 1,5 ppm; ângulos de 1" a 5", conforme o modelo | Funciona sob árvores, junto a prédios e em locação fina | [33] |
| Nível digital de precisão (ex.: Leica LS15; Trimble DiNi) | 0,2 a 0,3 mm por km de duplo nivelamento (ISO 17123-2) | Método de maior precisão altimétrica | [34][63] |
| Tolerância de nivelamento da NBR 13133:2021 | 3 classes: 6 mm·√K (transporte de altitude/cota), 8 mm·√K (rede urbana), 12 mm·√K (poligonal principal); K = extensão em km | Valores de trechos de cópias da norma [VERIFICAR no texto oficial] | [12][13] |

**Leitura para o cliente:** "precisão de centímetros" com RTK e "milímetros" com estação total e nível são afirmações sustentadas pelas fichas técnicas. A precisão **do produto final** depende do método, da rede de apoio, das condições de campo e do controle de qualidade. Por isso a NBR 13133:2021 exige que o relatório informe as **precisões obtidas** [12].

### 6.2 Como o GNSS RTK chega ao centímetro (explicação para o site/blog)
1. **Dois receptores ao mesmo tempo.** Uma **base**, sobre ponto de coordenadas conhecidas (ou uma estação da rede do IBGE), e um **rover**, que percorre os pontos. O RTK é um posicionamento **relativo**: a base calcula os erros do momento (atmosfera, órbitas, relógios) e envia correções ao rover em tempo real [36].
2. **Medir a "onda", não só o código.** O GPS comum usa o código do sinal, cujo "comprimento" equivale a cerca de 300 m. O RTK mede a **fase da onda portadora**, com comprimento de cerca de **19 cm** na frequência L1 [35]. Medir frações dessa onda permite chegar ao centímetro.
3. **Resolver a ambiguidade.** O receptor precisa descobrir quantas ondas inteiras existem entre o satélite e a antena (a "ambiguidade inteira"). Quando ela é resolvida (solução **"fixa"**), a precisão é centimétrica. Por isso a equipe só registra pontos em solução fixa [40].
4. **A distância à base importa.** Com o aumento da linha de base, os erros de ionosfera, troposfera e órbita deixam de se cancelar e a qualidade cai [38]. Um estudo da UFSM considerou o RTK via internet (NTRIP) confiável em linhas de base de até 54 km [37].
5. **Correções pela internet, de graça.** O IBGE oferece a **RBMC-IP**: correções RTK via protocolo NTRIP, gratuitas, mediante cadastro, com limite de cinco estações por usuário e até 1.000 acessos simultâneos [25]. A RBMC passou a ter **153 estações ativas** com a inauguração de três novas em 09/12/2025 [27].
6. **Pós-processamento gratuito.** O **IBGE-PPP** recebe arquivos RINEX de até 48 h e 20 MB e devolve coordenadas em SIRGAS2000 [26]. Desde 11/01/2026 usa órbitas no IGc20/ITRF2020-u2024 [30].
7. **Onde o RTK não funciona bem.** Sob copa de árvores, junto a prédios e encostas ("cânions"), em galpões e túneis. Aí entram a estação total e o nível. Daí o valor do **levantamento híbrido** (Serviço 5).

### 6.3 Referenciais oficiais (o "endereço" das coordenadas)
- **SIRGAS2000**: referencial oficial do Brasil desde a R.PR 1/2005 do IBGE (25/02/2005), com transição de 10 anos em que SAD69 e Córrego Alegre ainda podiam ser usados. Hoje é o único referencial oficial [28].
- **Diferença SAD69 → SIRGAS2000**: em média cerca de **65 m** para o mesmo ponto [28].
- **Altitudes**: o modelo hgeoHNOR2020 (05/08/2021) converte altitude geométrica (GNSS) em altitude normal e reduziu a incerteza "a menos da metade" em relação ao MAPGEO2015 [29].

### 6.4 Software e formatos (genérico)
CAD (DWG/DXF), GIS (SHP, GeoPackage, KML/KMZ), modelos de terreno (MDT/TIN), nuvens de pontos (LAS/LAZ, E57) e arquivos GNSS brutos (RINEX). Quais softwares e formatos a M3T usa e entrega: [CONFIRMAR COM A M3T].

---

## 7. Entregáveis

### 7.1 Conteúdo mínimo do relatório técnico (NBR 13133:2021, item 5.8)
Pelos trechos da norma obtidos em busca [12], o relatório técnico emitido ao fim do levantamento deve conter, no mínimo:
- a) **objeto**;
- b) **finalidade**;
- c) **período de execução**;
- d) **localização**;
- e) **Sistema Geodésico de Referência**, com o **nível altimétrico de referência**;
- f) **memorial descritivo dos serviços executados**, com no mínimo: **precisões obtidas, quantidades executadas, relação dos instrumentos utilizados, equipe técnica, identificação do responsável técnico e documentos produzidos (incluindo as monografias)**.

A redação literal e a eventual existência de itens adicionais (conclusões, recomendações) não foram confirmadas no texto oficial [VERIFICAR]. A edição de 1994 tinha lista própria (item 5.25), com "datum" no lugar do Sistema Geodésico de Referência [16].

### 7.2 Pacote de entrega típico (por finalidade)

| Item | Formato | Quando | Base |
|---|---|---|---|
| Planta topográfica (planimétrica / planialtimétrica / cadastral) | **PDF assinado** + **DWG/DXF** com layers por feição | Sempre | TRs públicos [56]; convenções do Anexo M da NBR 13133:2021 [18] |
| Relatório técnico | PDF | Sempre | NBR 13133:2021, 5.8 [12] |
| Lista de coordenadas (SIRGAS2000, UTM ou geodésicas, altitudes normais) | CSV/TXT/XLSX + PDF | Sempre | [12][26][29] |
| Monografia dos marcos implantados | PDF | Quando há marcos | NBR 13133:2021, Anexo A [12] |
| **Memorial descritivo** (tabela de coordenadas dos vértices, confrontantes, área e perímetro) | PDF/DOC | Fins de registro, retificação, usucapião, desmembramento, Reurb, servidão | NBR 17047:2022 [21]; Prov. CNJ 65/2017 [49]; CEMIG [60] |
| **ART** (ou TRT) | PDF | Sempre | Lei 6.496/1977 [1] |
| MDT, curvas de nível, perfis e seções | DWG, LandXML ou TIN | Projeto e obra | Prática de mercado |
| Relatório de volumes | PDF + planilha | Terraplenagem, mineração | [39][41] |
| Visualização no Google Earth | **KMZ** | Para o cliente leigo localizar a área | Prática de mercado (nenhum TR consultado exigiu KMZ [56]) |
| Arquivos GNSS brutos e relatórios de processamento | RINEX, relatório IBGE-PPP | Rastreabilidade, auditoria | [26] |
| Fotos e croquis de campo | PDF/JPG | Cadastro, perícia | TR municipal [56] |
| Nuvem de pontos, ortomosaico | LAS/LAZ, GeoTIFF | Quando houver drone ou laser scanner | TR municipal [56] |

**Validação pelo cliente:** a ART pode ser consultada no Crea (há certidão de ART) [1]. Recomenda-se que o site ensine isso, porque aumenta a confiança.

---

## 8. Base legal e normativa

| Norma | O que diz (resumo) | Status 2026 | Fonte | Verificado na fonte primária? |
|---|---|---|---|---|
| **ABNT NBR 13133:2021** — Execução de levantamento topográfico — Procedimento | Norma geral do levantamento topográfico. 2ª edição (24/08/2021, 57 p.), substitui a de 1994. Troca "exatidão" por "acurácia". Cria o "levantamento cadastral territorial". Aceita laser scanner apoiado em GNSS ou poligonal. Exige relatório técnico (5.8). Anexo A (Monografia) e Anexo M (Convenções). Nivelamento em 3 classes [VERIFICAR] | **Vigente**. Errata e edição com errata incorporada publicadas em **03/2025** | [12][13][14] | **Não** (catálogo e cópias por trechos; texto ABNT não lido) |
| ABNT NBR 13133:1994 | Edição anterior (35 p.) | **Cancelada/substituída** pela de 2021 | [14][16] | Não |
| **ABNT NBR 17047:2022** — Levantamento cadastral territorial para registro público | Vértices em coordenadas geodésicas no SGR vigente; peças técnicas: planta, memorial (tabela de coordenadas) e relatório técnico; precisão posicional citada de 8 cm para vértice de parcela urbana [VERIFICAR]. Aplica-se a usucapião, parcelamento, unificação e retificação | **Vigente** (publicada em 30/06/2022). Cancelou a NBR 14645-2:2005 | [20][21] | Não (artigo acadêmico e cópia, por trechos) |
| ABNT NBR 14645-1:2001 — As built de edificações, Parte 1 | Levantamento planialtimétrico cadastral de áreas urbanizadas de até 25.000 m² | Existe no catálogo (versão corrigida, 2001). Status atual [VERIFICAR] | [23][24] | Não |
| ABNT NBR 14645-2:2005 | Levantamento planimétrico para registro público (retificação de imóvel urbano) | **Cancelada**, substituída pela NBR 17047:2022 | [21] | Não |
| **ABNT NBR 14166:2022** — Rede de referência cadastral municipal | Requisitos para implantar e densificar a rede de marcos municipal | **Vigente** (2ª edição, 2022) | [22] | Não |
| ABNT NBR 15777:2009 — Convenções topográficas (1:10.000 a 1:1.000) | Símbolos para cartas e plantas cadastrais | Listada como **"Substituída"** em catálogo; convenções presentes no Anexo M da NBR 13133:2021 [VERIFICAR vínculo] | [18][19] | Não |
| **Lei 6.496/1977** | Institui a **ART** para obras e serviços de Engenharia, Agronomia e Geociências | Vigente | [1] | **Sim** (página oficial do Confea) |
| **Res. Confea 1.137/2023** | Regras de ART e acervo técnico. Revogou a Res. 1.025/2009. ART registrada **antes do início** do serviço; baixa ao término | Vigente; **atualizada pelo Plenário em 11/12/2025** (modelos do Anexo I) | [1][2] | **Sim** (notícia e página oficiais do Confea) |
| **Res. Confea 218/1973, art. 4º** | Engenheiro agrimensor: atividades 01 a 12 e 14 a 18 do art. 1º, referentes a "levantamentos topográficos, batimétricos, geodésicos e aerofotogramétricos", locação de loteamentos, sistemas de saneamento, irrigação e drenagem e traçados de cidades | Vigente (há proposta de 2026 para alterar outro artigo) | [3][6] | Parcial (citada em documento oficial do Confea [3]; texto por trechos [6]) |
| **Res. Confea 1.073/2016** | Atribuição inicial, extensão e revisão de atribuições (inclusive para outros engenheiros atuarem em agrimensura conforme formação) | Vigente | [3][8] | Parcial (citada em documento oficial [3]) |
| **Res. Confea 1.095/2017** | Atividades e competências do **engenheiro agrimensor e cartógrafo** (atividades 1 a 18); modalidade Agrimensura | Vigente | [3][7] | Parcial (citada em documento oficial [3]; texto por trechos) |
| Lei 3.144/1957 | Cria o curso superior de Agrimensura e o título de engenheiro-agrimensor | Vigente (histórica) | [4][45] | Parcial (citada pelo Confea [4]) |
| **Lei 13.639/2018** | Cria o CFT e os CRTs (técnicos industriais) e o **TRT** | Vigente | [9] | Não (trecho) |
| Res. CFT 089/2019, alterada pela 159/2021 | Atribuições dos técnicos em agrimensura e geomensura; georreferenciamento exige especialização, ressalvados os já credenciados | Vigente | [10][11] | Não (notas anteriores) |
| **Lei 14.133/2021, art. 6º, XXV, "a"** | Projeto básico de obra pública inclui "levantamentos topográficos e cadastrais" | Vigente | [47] | Não (TCU, secundária oficial) |
| Lei 6.766/1979, art. 6º | Diretrizes de loteamento: planta do imóvel com divisas e curvas de nível (quando exigidas por lei estadual ou municipal) | Vigente | [48] | Não (trecho) |
| Lei 6.015/1973, art. 213, II | Retificação de área com planta e memorial assinados por profissional habilitado e confrontantes | Vigente | [50] | Não (trecho) |
| Lei 6.015/1973, art. 216-A + Prov. CNJ 65/2017 | Usucapião extrajudicial: planta e memorial com ART/RRT | Vigente (Prov. 65 incorporado ao Código Nacional de Normas) [VERIFICAR numeração atual] | [49] | Não (trecho) |
| Lei 13.465/2017, art. 35, I | Reurb: levantamento planialtimétrico e cadastral georreferenciado, com ART/RRT | Vigente | [51] | Não (trecho) |
| Código Civil, art. 1.297 | Direito de cercar e de exigir demarcação; despesas repartidas | Vigente | [52] | Não (trecho) |
| Portaria MDR 3.242/2022 | Diretrizes do Cadastro Territorial Multifinalitário (substitui a Portaria 511/2009) | Vigente | [53] | Não (trecho, IRIB) |
| Decreto-Lei 243/1967, art. 13 | Marcos geodésicos são obras públicas; advertência "Protegido por Lei" | Vigente | [54] | Não (notas anteriores) |
| Código Penal, art. 161 | Suprimir ou deslocar marco de divisa para se apropriar de imóvel alheio: detenção de 1 a 6 meses e multa | Vigente | [55] | Não (notas anteriores) |
| IBGE R.PR 1/2005 | Adota o SIRGAS2000; transição até 25/02/2015 | Vigente | [28] | Não (trecho; ibge.gov.br bloqueado) |
| ISO 17123-2:2001 | Procedimentos de campo para testar níveis (desvio padrão de 1 km de duplo nivelamento) | Vigente (confirmada em 2021) | [63] | Não (trecho) |

---

## 9. Argumentos de venda e diferenciais

### 9.1 O que o cliente ganha (argumentos com base em fonte)
1. **Segurança jurídica e técnica.** A ART "identifica o profissional legalmente habilitado responsável pelo serviço" e "delimita a responsabilidade civil e criminal" [1]. Cartórios exigem planta e memorial assinados por profissional habilitado, com ART/RRT, em usucapião e retificação [49][50].
2. **Projeto que cabe no terreno.** O Confea associa a incoerência de projeto na locação ao "descaso na contratação de um levantamento topográfico de qualidade compatível" [3].
3. **Obra pública sem aditivo por base ruim.** Sem levantamento topográfico e cadastral, o projeto básico não atende à Lei 14.133/2021 [47].
4. **Dados que duram.** Coordenadas em SIRGAS2000 e marcos materializados permitem reaproveitar o levantamento, integrar com INCRA, cartório, prefeitura e GIS, e reconstituir divisas no futuro [26][28].
5. **Medição de volume auditável.** Relatórios comparáveis entre medições reduzem a disputa em boletins de medição de terraplenagem e no controle de estoque de mineração [39][41].
6. **Método certo para cada trecho.** GNSS, estação total, nível e drone têm forças diferentes (seção 6). Combiná-los dá a melhor relação precisão × prazo × custo.

### 9.2 Riscos de contratar mal (para a seção "Por que contratar um profissional habilitado")
- **Levantamento sem ART** (ou TRT): sujeita o profissional ou a empresa a multa [1], e o documento pode ser recusado em cartório e prefeitura [49][50][51].
- **Coordenadas sem referencial declarado ou em SAD69**: deslocamentos da ordem de dezenas de metros, em média ~65 m [28].
- **Altitude "do GPS" usada como cota**: erro sistemático. É preciso converter com o hgeoHNOR2020 [29].
- **GPS de navegação ou de celular** para divisa: erro de metros [35].
- **Profissional sem atribuição** para a atividade: o Crea fiscaliza e notifica leigos e profissionais sem a habilitação devida [3].
- **Marcos removidos**: perda da referência e possível crime (CP art. 161) [55].
- **Relatório sem precisões e métodos**: impossível auditar. A NBR 13133:2021 exige isso [12].

### 9.3 Diferenciais da M3T (só publicar após confirmação)
- Desde 2013, a empresa "nasceu com o nome Mensur" (texto do site atual) [CONFIRMAR COM A M3T: data e vínculo jurídico].
- Clientes exibidos (COPASA, CEMIG, CSN, TJMG, Toledo Mineração, Ster Engenharia, Ello Ambiental, Imobiliária São Bernardo; Fundação Renova como cliente histórico, já extinta). Usar sob o título **"Empresas e instituições atendidas"** (uso dos logos autorizado pelo dono do projeto em 10/12/2026), sem afirmar que contrataram topografia [CONFIRMAR COM A M3T o serviço prestado a cada um].
- Marcos próprios codificados ("M3T – GIX – Protegido por lei – M 0208") como prova de método. Hipótese (ver `02-georreferenciamento.md`, seção 2.6): "GIX" seria um código de credenciado INCRA de três caracteres, formato anterior ao SIGEF (antes de 23/11/2013), e "M 0208" o vértice tipo marco nº 0208 desse credenciado [CONFIRMAR COM A M3T].
- Responsável técnico, registro no CREA-MG, ART em todo serviço [CONFIRMAR COM A M3T].
- Equipamentos (GNSS, estação total, nível, drone, laser scanner): **não citar modelos nem quantidades** sem lista da M3T.
- Localização na divisa MG–ES (Mantena, a cerca de 9 km de Barra de São Francisco-ES, segundo o relatório anterior) como vantagem logística para atender os dois estados [CONFIRMAR COM A M3T: se atua no ES e se o RT tem visto no CREA-ES].

> **Ética na publicidade.** Por cautela com o Código de Ética do Sistema Confea/Crea, evite superlativos não comprováveis ("a melhor", "a mais precisa"), comparações depreciativas e promessa de prazo ou resultado.

---

## 10. Perguntas frequentes

**1. O que é um levantamento topográfico?**
É a medição do terreno para saber com precisão limites, área, relevo, construções e redes existentes. O resultado é uma planta (em papel e em arquivo digital) com coordenadas e, quando necessário, curvas de nível. Ela serve de base para projeto, obra e documentação do imóvel [3][41].

**2. Qual a diferença entre levantamento planimétrico e planialtimétrico?**
O planimétrico mostra o terreno "visto de cima": divisas, área e construções. O planialtimétrico acrescenta o relevo (altitudes e curvas de nível) e é o exigido para projeto de casa, prédio, loteamento e terraplenagem [41][48].

**3. Preciso de topografia para construir minha casa?**
Na prática, sim. O arquiteto precisa conhecer divisas, desnível, árvores, postes e redes para projetar, e a obra precisa ser locada no lugar certo. Muitas prefeituras pedem o levantamento na aprovação do projeto. Confirme com a prefeitura do seu município [VERIFICAR regra local].

**4. O GPS do celular ou um aplicativo não resolve?**
Não para divisa, projeto ou cartório. GPS de celular e de navegação erram metros. Receptores geodésicos com RTK chegam a centímetros, e a estação total e o nível, a milímetros [31][33][34][35].

**5. O levantamento vale para cartório e prefeitura?**
Vale quando é feito por profissional habilitado, com ART (Crea) ou TRT (CRT), segue as normas técnicas e está amarrado ao sistema oficial SIRGAS2000. Para usucapião e retificação, o cartório exige planta e memorial assinados por profissional habilitado, com ART [1][49][50].

**6. O que é ART e por que pedir?**
É a Anotação de Responsabilidade Técnica, criada pela Lei 6.496/1977. Ela identifica o profissional responsável e delimita a responsabilidade civil e criminal. Deve ser registrada antes do início do serviço, e você pode conferi-la no Crea [1].

**7. Quem pode fazer topografia?**
Profissionais registrados com atribuição para a atividade: engenheiros agrimensores e cartógrafos (Confea, Res. 218/1973 art. 4º e Res. 1.095/2017), outros engenheiros e tecnólogos com atribuição reconhecida pelo Crea (Res. 1.073/2016) e técnicos em agrimensura registrados no CRT (Lei 13.639/2018) [3][6][7][9]. Para georreferenciamento rural, também é preciso credenciamento no INCRA (ver Serviço 2).

**8. Quanto custa um levantamento topográfico?**
Depende do tamanho da área, do relevo e da vegetação, do nível de detalhe, da finalidade (projeto, cartório, perícia), da precisão exigida, da distância e dos produtos pedidos (curvas de nível, volumes, as built). Envie pelo WhatsApp a localização e a finalidade: o profissional da M3T analisa e responde com o orçamento. *(Sem valores no site: decisão do projeto, ver `CLAUDE.md`.)*

**9. Quanto tempo demora?**
Lotes urbanos simples costumam ter campo rápido. Áreas grandes, com mata fechada, muitos confrontantes ou finalidade registral levam mais tempo, e os trâmites de cartório e prefeitura não dependem da empresa. O prazo é informado na proposta. [CONFIRMAR COM A M3T: prazos típicos]

**10. Que documentos devo enviar?**
Localização (pin do Google Maps), matrícula atualizada, IPTU ou CCIR/ITR/CAR, projetos e levantamentos anteriores, e o contato dos vizinhos (confrontantes) quando o serviço for para cartório.

**11. Por que a altitude do meu levantamento é diferente da do GPS?**
O GPS mede a altitude em relação a um modelo matemático da Terra (elipsoide). Para obras, usa-se a altitude em relação ao nível médio do mar, obtida com o modelo oficial do IBGE (hgeoHNOR2020) ou a partir de uma referência de nível. Misturar as duas causa erro sistemático na obra. Por isso o levantamento informa qual altitude foi usada e como foi convertida [12][29].

**12. Meu terreno tem um marco de concreto com o nome de uma empresa. Posso tirar?**
Não. O marco é a referência física do levantamento e permite reconstituir as divisas. Suprimir ou deslocar marco de divisa para se apropriar de imóvel alheio é crime (Código Penal, art. 161), e os marcos geodésicos oficiais são protegidos por lei [54][55].

**13. Tenho uma planta antiga do terreno. Ela ainda serve?**
Talvez. Plantas antigas podem estar em referenciais abandonados (SAD69, Córrego Alegre) ou sem coordenadas. A diferença média entre SAD69 e SIRGAS2000 é de cerca de 65 metros [28]. Um profissional pode avaliar se dá para aproveitá-la ou se é preciso um novo levantamento.

**14. Vocês entregam o arquivo para o meu arquiteto?**
Sim, o padrão de mercado é entregar PDF assinado e arquivo CAD (DWG), além da lista de coordenadas [56]. [CONFIRMAR COM A M3T: formatos entregues]

*(Sobre a FAQ 11: a diferença entre altitude elipsoidal e altitude normal varia de região para região. O valor para Mantena não foi levantado nesta pesquisa [VERIFICAR antes de citar números].)*

---

## 11. SEO

> Volumes de busca **não medidos**. Validar no Google Keyword Planner ou no Search Console.

**Palavra-chave principal:** topografia em Mantena (variações: topografia Mantena MG; topógrafo em Mantena)

**Palavras-chave secundárias:** levantamento topográfico; levantamento planialtimétrico; empresa de topografia; topógrafo; serviço de topografia; locação de obra; curvas de nível; as built; cálculo de volume de terraplenagem; levantamento cadastral.

**Cauda longa (por intenção):**
- Local: "topografia Barra de São Francisco ES", "topógrafo Mendes Pimentel", "levantamento topográfico Central de Minas", "topografia Mantenópolis", "empresa de topografia Governador Valadares", "topografia noroeste do Espírito Santo", "topografia Vale do Rio Doce".
- Transacional: "orçamento levantamento topográfico", "quanto custa levantamento planialtimétrico", "levantamento topográfico para aprovação na prefeitura", "levantamento topográfico com ART".
- Informacional (blog): "diferença entre levantamento planimétrico e planialtimétrico", "o que é levantamento planialtimétrico cadastral", "o que deve ter em um relatório de topografia NBR 13133", "SAD69 para SIRGAS2000 diferença", "altitude do GPS está errada", "o que é as built", "como calcular volume de pilha de minério", "topografia para usucapião", "marco de divisa pode ser retirado".
- Setorial: "topografia para mineração de granito", "cadastro de rede de esgoto topografia", "levantamento de faixa de servidão linha de transmissão".

**Title tag (≤ 60 caracteres):** `Topografia em Mantena-MG e divisa com o ES | M3T` (48)
Alternativa: `Levantamento Topográfico com ART | M3T Mantena-MG`

**Meta description (≤ 155 caracteres):**
`Levantamento topográfico planialtimétrico, cadastral, locação de obras, volumes e as built com ART e SIRGAS2000. M3T, antiga Mensur, Mantena-MG. Orçamento.` (155 caracteres)

**URL:** `/servicos/topografia` (principal). Landing pages locais: `/atendimento/mantena`, `/atendimento/barra-de-sao-francisco` etc., com texto próprio (não duplicado). Posts: `/blog/planimetrico-x-planialtimetrico`, `/blog/sad69-sirgas2000-65-metros`, `/blog/como-o-rtk-mede-centimetros`.

**Estrutura de headings sugerida para a página:**
- H1: Topografia com precisão de engenharia, do lote urbano à grande obra
- H2: O que é topografia e para que serve
- H2: Quando você precisa de um levantamento topográfico
  - H3: Para comprar ou construir
  - H3: Para construtoras e arquitetos
  - H3: Para prefeituras e obras públicas
  - H3: Para mineração, saneamento e energia
  - H3: Para regularização e perícia
- H2: Tipos de levantamento topográfico
- H2: Como funciona: do orçamento à entrega
- H2: Tecnologia e precisão
- H2: O que você recebe
- H2: Normas e responsabilidade técnica (NBR 13133:2021, ART)
- H2: Perguntas frequentes (com marcação `FAQPage`)
- H2: Solicite seu orçamento

**Dados estruturados:** `Service` (serviceType "Levantamento topográfico", provider → `ProfessionalService` M3T, `areaServed` com as cidades confirmadas), `FAQPage`, `BreadcrumbList`.

**Texto alternativo de imagens:** descrever a cena real. Exemplo: "Topógrafo com receptor GNSS RTK sobre marco em terreno rural em Mantena-MG" (apenas se a foto for real e o local confirmado).

---

## 12. Conteúdo extra interessante

### 12.1 Curiosidades com fonte
- **Os "esticadores de corda" do Egito.** Os *harpedonaptas* demarcavam terras e fundações com cordas cheias de nós. As cheias anuais do Nilo apagavam os limites dos campos, e por isso a medição tinha de ser refeita todo ano. Eles usavam o triângulo 3-4-5 e o fio de prumo, recursos que os topógrafos ainda usam [44]. *(Fonte secundária: Wikipédia e artigo da FIG; tom de curiosidade.)*
- **"O primeiro que entra na obra e o último que sai."** Definição do engenheiro agrimensor dada por um engenheiro do Confea: ele começa no reconhecimento do local e termina com o as built [4].
- **4 de junho é o Dia do Engenheiro Agrimensor** [4]. Bom gancho para post.
- **Em 2008, o Brasil tinha cerca de 7.000 engenheiros agrimensores registrados**, segundo o Confea [4]. *(Dado antigo; usar com o ano.)*
- **O curso superior de Agrimensura nasceu por lei em 1957** (Lei 3.144), com o título de engenheiro-agrimensor e disciplinas como "Direito e Legislação de terras" [45]. Até o Império, o exercício da agrimensura no Brasil era livre [45].
- **O mapa do centenário.** Para o Centenário da Independência (1922), o Clube de Engenharia, presidido por Paulo de Frontin, publicou a Carta Geral do Brasil ao Milionésimo, com Francisco Bhering como relator. Segundo o livro do MAST, foi "o único mapa realizado pelo próprio país" na América Latina dentro do padrão da Carta Internacional do Mundo ao Milionésimo; o resto da região foi mapeado pela American Geographical Society [43].
- **O Brasil "mudou de lugar" 65 metros.** Ao trocar o referencial SAD69 pelo SIRGAS2000, as coordenadas de um mesmo ponto mudam em média cerca de 65 m [28]. Toda planta antiga precisa dessa atenção.
- **GPS: lançado em 1978, completo em 1995.** O primeiro satélite GPS subiu em 1978, mas a constelação só foi declarada plenamente operacional em 27/04/1995 [42].
- **O IBGE dá correção RTK de graça.** A RBMC-IP envia correções pela internet (NTRIP) sem custo, mediante cadastro [25]. Em dez/2025 a rede chegou a 153 estações [27].
- **Uma onda de 19 cm.** A precisão centimétrica do RTK vem de medir a fase de uma onda de rádio de cerca de 19 cm de comprimento (L1) [35].
- **Medir estoque de minério é contabilidade.** O artigo da Casa de Pedra (CSN) lembra que a mineração precisa "controlar a movimentação dos estoques" e que o cálculo de volume nem sempre é tão preciso quanto necessário. Por isso o método importa [41].
- **Divisa MG–ES já foi zona contestada.** A fronteira entre Minas e Espírito Santo, na região da Serra dos Aimorés e do Vale do Rio Doce, foi objeto de disputa entre 1911 e 1963, encerrada por acordo entre os governadores em 1963 [58][59]. Se e como Mantena e Barra de São Francisco foram afetadas: [VERIFICAR antes de publicar]. Potencial post local muito forte.

### 12.2 Ideias de posts (blog) e carrosséis (Instagram)
1. **"Planimétrico, altimétrico ou planialtimétrico? Qual você precisa"** (carrossel com 3 desenhos).
2. **"Sua planta antiga pode estar 65 metros fora do lugar"** (SAD69 × SIRGAS2000) [28].
3. **"Como um receptor geodésico chega ao centímetro"** (RTK explicado em 5 cards) [35][36].
4. **"5 erros que fazem o cartório devolver sua planta"** (sem ART, sem confrontantes, sem referencial, memorial fora do padrão, área divergente) [49][50].
5. **"Antes de comprar um lote, faça isto"** (checklist do comprador).
6. **"O que deve ter no relatório de topografia segundo a NBR 13133:2021"** (checklist do item 5.8) [12].
7. **"Por que a altitude do GPS não é a cota da sua obra"** (hgeoHNOR2020) [29].
8. **"Marco de concreto no terreno: o que é e por que não remover"** [54][55].
9. **"Dia do Engenheiro Agrimensor (4/6): quem mede o Brasil"** [4].
10. **"1922: o mapa do Brasil feito por engenheiros"** (Carta ao Milionésimo) [43].
11. **"Medição de pilhas: GNSS, drone ou laser?"** (estudo do BCG) [39].
12. **"Topografia na obra: da locação ao as built"** (linha do tempo) [3][4].
13. **Série local: "Medindo a divisa MG–ES"** (história do Contestado) [58] [VERIFICAR].
14. **Reels de bastidores**: um dia de campo, marco sendo implantado, estação total em mata, nivelamento de rede de esgoto. *(Só com material real da M3T.)*

### 12.3 Dados de referência para uso interno (não publicar como preço da M3T)
- Uma planilha orçamentária de referência da Justiça Federal da 6ª Região (MG), com base em jan/2025, traz o item "levantamento topográfico planialtimétrico e cadastral" de terreno até 2.000 m² a **R$ 1.500,49 por unidade** [57]. Serve como referência de mercado público. Não é tabela de honorários e não deve ir ao site [VERIFICAR no PDF].

---

## 13. Pendências a confirmar com a M3T

1. **Responsável(is) técnico(s)**: nome, título (engenheiro agrimensor? técnico em agrimensura?), registro no CREA-MG ou CRT, e visto no CREA-ES ou CRT-ES se atua no Espírito Santo.
2. **ART em todo serviço?** E a empresa tem registro como pessoa jurídica no CREA-MG?
3. **Equipamentos próprios**: marcas e modelos de GNSS (RTK? quantos?), estação total (precisão angular), nível (óptico ou digital), drone, laser scanner. Só publicar o que for confirmado.
4. **Softwares e formatos entregues** (DWG, PDF, KMZ, LandXML, SHP, nuvem de pontos).
5. **Uso de RBMC-IP, base própria ou rede RTK privada**, e do IBGE-PPP.
6. **Prazos típicos** (lote urbano, gleba rural, obra), para o profissional informar no atendimento. Não publicar prazo sem confirmação da M3T.
7. ~~Preços~~: **resolvido na revisão cruzada** (decisão do projeto): nenhum preço, faixa ou "a partir de" no site; o orçamento é feito pelo profissional, pelo WhatsApp.
8. **Área de atendimento** (cidades MG e ES) para landing pages locais.
9. ~~Autorização de uso das marcas~~: **resolvido** (logos autorizados pelo dono do projeto em 10/12/2026, ver `CLAUDE.md`). Resta confirmar a redação para a Fundação Renova (cliente histórico, extinta em 2025): período e tipo de serviço.
10. **Cases publicáveis**: tipo de serviço, cidade, ano, foto, desafio e solução, sem dados sigilosos.
11. **Significado de "GIX" e "M 0208"** nos marcos.
12. **Vínculo jurídico Mensur → M3T** (CNPJ, data de fundação, razão social para a política de privacidade).
13. **Fluxo real de trabalho** (seção 5): confirmar as etapas e se há visita técnica prévia gratuita.
14. **Fotos reais** de campo e de equipe, em alta resolução, com autorização de imagem.
15. **Exigências locais**: o que a Prefeitura de Mantena (e de outras cidades atendidas) pede para aprovação de projeto e desmembramento, e o que o Registro de Imóveis de Mantena costuma exigir.
16. **Atuação em perícia judicial** (nomeações, assistência técnica) e como descrever sem expor processos.
17. **Monitoramento de recalques/taludes**: a M3T oferece? Com que periodicidade e equipamento?

**Pendências de pesquisa (não dependem da M3T):**
- Adquirir ou consultar cópia licenciada da **NBR 13133:2021 (com errata de 03/2025)** para confirmar o item 5.8, as tabelas de classes (poligonal e nivelamento) e o que a errata mudou.
- Confirmar no catálogo da ABNT a situação da **NBR 14645-1** e da **NBR 15777**.
- Confirmar o texto atual do **art. 216-A da Lei 6.015** e a numeração do Provimento 65/2017 no Código Nacional de Normas (CNJ).
- Medir os volumes de busca das palavras-chave.

---

## Fontes

> Datas de acesso: **10/12/2026** para todas as fontes desta pesquisa. Fontes herdadas das notas anteriores foram consultadas em **09/12/2026** e estão indicadas assim. "Íntegra" = página ou PDF lido por completo nesta sessão. "Trecho" = só o resumo ou trecho devolvido pela busca, ou citação herdada das notas.

1. Confea — Anotação de Responsabilidade Técnica (ART). https://www.confea.org.br/servicos-prestados/anotacao-de-responsabilidade-tecnica-art — acesso 10/12/2026 — **íntegra**.
2. Confea — "Confea atualiza regras de ART e acervo técnico e moderniza o Sistema" (11/12/2025). https://www.confea.org.br/confea-atualiza-regras-de-art-e-acervo-tecnico-e-moderniza-o-sistema — acesso 10/12/2026 — **íntegra**. Complemento sobre a revogação da Res. 1.025/2009 por trechos: https://www.confea.org.br/node/227882.
3. Confea — Diretrizes de procedimentos para a verificação do exercício profissional da modalidade Agrimensura (2021), anexo da Proposta 013/2021 CCEEAGRI. https://www.confea.org.br/midias/uploads-imce/CCEEAGRI/SEI_CONFEA%20-%200489790%20-%20Proposta%20013%202021%20Manual%20Fiscal%20CCEEAGRI%20ANEXO.pdf — acesso 10/12/2026 — **íntegra** (PDF).
4. Confea — "4 de junho: Dia do Engenheiro Agrimensor" (04/06/2008). https://www.confea.org.br/node/106653 — acesso 10/12/2026 — **íntegra**.
5. Confea — "Plenário do Confea define habilitações para medir imóveis rurais" (27/02/2003). https://www.confea.org.br/node/100699 — acesso 10/12/2026 — **íntegra**.
6. Resolução Confea 218/1973 (art. 4º). https://www.legisweb.com.br/legislacao/?id=95475 ; cópia UFC Crateús: https://www.crateus.ufc.br/documentos/site/formularios/resolucao_218,%20DE%2029%20JUN%201973.pdf — acesso 10/12/2026 — **trecho**.
7. Resolução Confea 1.095/2017. https://www.legisweb.com.br/legislacao/?id=353147 ; https://normativos.confea.org.br/Ementas/Visualizar?id=64609 (bloqueado) — acesso 10/12/2026 — **trecho**.
8. Resolução Confea 1.073/2016. https://www.legisweb.com.br/legislacao/?id=319352 ; Manual Ceap: https://confea.org.br/midias/uploads-imce/Manual_Ceap.pdf — acesso 10/12/2026 — **trecho**.
9. Lei 13.639/2018 (CFT/CRT, TRT). https://legis.senado.leg.br/norma/26382128/publicacao/26382158 — acesso 09/12/2026 (notas anteriores) — **trecho**.
10. Resolução CFT 159/2021 (altera a 089/2019). https://cft.org.br/wp-content/uploads/2026/03/RESOLUCAO-no-159.2021-PLENARIA-Altera-a-Resolucao-89.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
11. CRT-SP — Técnicos e tecnologia a serviço da agrimensura (Res. CFT 089/2019). https://crtsp.gov.br/tecnicos-e-tecnologia-a-servico-da-agrimensura/ — acesso 09/12/2026 (notas anteriores) — **trecho**.
12. ABNT NBR 13133:2021, cópia hospedada pela UFRRJ (item 5.8, Anexo A, Anexo M, tabelas de nivelamento). https://arquivos.ufrrj.br/arquivos/20230102302b983573184b44fe6044133/ABNT_NBR_13133_2021-1-1.pdf — acesso 10/12/2026 — **trecho** (host bloqueado; conteúdo dos trechos de busca, inclusive de cópias espelhadas indexadas).
13. COBRAC 2022/UFSC — análise da NBR 13133:2021. https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10632/9068/39353 — acesso 10/12/2026 — **trecho**.
14. Target/normas.com.br — ficha da NBR 13133 (histórico: 03/2025 errata e nova edição com errata incorporada; 08/2021 nova edição). https://www.normas.com.br/visualizar/abnt-nbr-nm/6400/abnt-nbr13133-execucao-de-levantamento-topografico-procedimento — acesso 10/12/2026 — **trecho**.
15. Periódicos UFC — comparação NBR 13133 1994 × 2021. https://periodicos.ufc.br/eu/article/view/75690/209252 — acesso 10/12/2026 — **trecho** (host bloqueado).
16. NBR 13133:1994, cópia UERJ. https://www.carto.eng.uerj.br/cdecart/download/NBR13133.pdf — acesso 10/12/2026 — **trecho**.
17. Sinduscon-PR — "ABNT abre consulta nacional para projeto de revisão da norma de execução de levantamento topográfico" (2015). https://sindusconpr.com.br/abnt-abre-consulta-nacional-para-projeto-de-revisao-da-norma-de-execucao-de-levantamento-topografico/ — acesso 10/12/2026 — **trecho**.
18. normas.com.br — normas do CB-002 com a palavra-chave "Topografia" (NBR 15777 "Substituída"; NBR 13133:2021 com Anexo M). https://www.normas.com.br/produto/normas-brasileiras-e-mercosul/pesquisar/cb-002/construcao-civil/palavra/2196/1 — acesso 10/12/2026 — **trecho**.
19. Target — NBR 15777:2009. https://www.normas.com.br/visualizar/abnt-nbr-nm/28946/abnt-nbr15777-convencoes-topograficas-para-cartas-e-plantas-cadastrais-escalas-1-10000-1-5000-1-2000-e-1-1000-procedimento — acesso 10/12/2026 — **trecho**.
20. ABNT NBR 17047:2022, cópia CORI-MG (Janaúba). https://janauba.corimg.org/wp-content/uploads/sites/11/2022/07/ABNT-NBR-17047.pdf — acesso 10/12/2026 — **trecho**.
21. Lino, F. — análise da NBR 17047 (COBRAC 2022/UFSC; também em IFSC). https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10631/9067/39350 ; https://agrimensura.florianopolis.ifsc.edu.br/wp-content/uploads/2026/07/Cobrac-Flavio-Lino-2022.pdf — acesso 10/12/2026 — **trecho**.
22. Target — artigo técnico sobre a NBR 14166:2022 (RRCM). https://www.normas.com.br/visualizar/artigo-tecnico/4249/a-implantacao-e-a-densificacao-de-uma-rede-de-referencia-cadastral-municipal — acesso 09/12/2026 (notas anteriores) — **trecho**.
23. DIN Media — registro da ABNT NBR 14645-1 (2001-03-30, versão corrigida). https://din.de/de/wdc-beuth:din21:186305578 — acesso 10/12/2026 — **trecho**.
24. COBRAC/UFSC — as built (NBR 14645). https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10076/8554/37724 — acesso 09/12/2026 (notas anteriores) — **trecho**.
25. gov.br — "Obter acesso à RBMC-IP" (IBGE). https://www.gov.br/pt-br/servicos/obter-acesso-a-rbmc-ip — acesso 10/12/2026 — **íntegra**.
26. gov.br — "Obter coordenadas referenciadas ao SIRGAS2000" (IBGE-PPP). https://www.gov.br/pt-br/servicos/obter-coordenadas-referenciadas-ao-sirgas2000 — acesso 10/12/2026 — **íntegra**.
27. Agência IBGE — "IBGE inaugura três novas estações da RBMC..." (09/12/2025; 153 estações ativas). https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/45406-ibge-inaugura-tres-novas-estacoes-da-rede-brasileira-de-monitoramento-continuo-e-publica-series-temporais-de-redes-geodesicas — acesso 10/12/2026 — **trecho**.
28. IBGE — R.PR 1/2005 (adoção do SIRGAS2000) e página do PMRG (diferença média SAD69–SIRGAS2000 de cerca de 65 m; transição até 25/02/2015). https://anda.ibge.gov.br/images/inde/rpr_01_25fev2005.pdf ; https://www.ibge.gov.br/geociencias/informacoes-sobre-posicionamento-geodesico/sirgas/16691-projeto-mudanca-do-referencial-geodesico-pmrg.html — acesso 10/12/2026 — **trecho** (ibge.gov.br bloqueado).
29. Agência IBGE — hgeoHNOR2020. https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/31291-novo-aplicativo-do-ibge-para-conversao-de-altitudes-amplia-precisao-e-acelera-calculos.html?lang=pt-BR — acesso 09/12/2026 (notas anteriores) — **trecho**.
30. IBGE — página do IBGE-PPP (órbitas IGc20/ITRF2020-u2024 desde 11/01/2026). https://www.ibge.gov.br/geociencias/informacoes-sobre-posicionamento-geodesico/servicos-para-posicionamento-geodesico/16334-servico-online-para-pos-processamento-de-dados-gnss-ibge-ppp.html — acesso 09/12/2026 (notas anteriores) — **trecho**.
31. Leica GS14 — ficha técnica. https://dr.leica-geosystems.com/services-and-support/-/media/files/archived-files/33a04d9a-330a-48e5-9490-a4f41d35e124.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
32. CHCNAV i83 — ficha técnica. https://www.chcnav.com/dam/jcr:a4a2370e-f9d1-4e00-a4f4-6e2db6fdd28a/i83_DS_ES.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
33. Leica TS16 — ficha técnica (PT). https://cm-dr.leica-geosystems.com/-/media/files/leicageosystems/products/datasheets/leica-ts16/leica%20ts16%20ds%20939301%201120%20pt%20lr.ashx — acesso 09/12/2026 (notas anteriores) — **trecho**.
34. Fichas de níveis digitais: Leica LS10/LS15 https://gap-group.co.uk/media/f21ah5iq/sy0011-digital-engineers-level-leica.pdf ; Trimble DiNi https://frontierprecision.com/wp-content/uploads/2025/01/Frontier-Precision-Trimble-DiNi-Digital-Level-Datasheet.pdf — acesso 10/12/2026 — **trecho**.
35. Material didático sobre sinais GNSS (L1 ≈ 19 cm; código C/A ≈ 300 m): USP https://edisciplinas.usp.br/mod/resource/view.php?id=3197428 e COBRAC/UFSC https://ojs.sites.ufsc.br/index.php/cobrac/article/download/9061/7577/34215 — acesso 10/12/2026 — **trecho** (atribuição exata de cada número a cada documento [VERIFICAR]).
36. Souza et al. (2014), *Revista Brasileira de Cartografia* — RTK. https://seer.ufu.br/index.php/revistabrasileiracartografia/article/download/44706/23720/185138 — acesso 10/12/2026 — **trecho**.
37. UFSM — "Precisão do posicionamento RTK usando correções diferenciais transmitidas pelo sistema NTRIP (RBMC-IP)". https://bdtd.ibict.br/vufind/Record/UFSM_1a6c6d5a5fe6479cc62cd5c970cf8eec — acesso 10/12/2026 — **trecho**.
38. UFPE/VI SIMGEO (2016) — efeito da linha de base no RTK. https://www3.ufpe.br/visimgeo/includes/Anais_final_10_09_16/artigos/Todos_Artigos/033_3.pdf — acesso 10/12/2026 — **trecho**.
39. *Boletim de Ciências Geodésicas* (SciELO) — "Avaliação da acurácia do cálculo de volume de pilhas de rejeito utilizando VANT, GNSS e LiDAR". http://www.scielo.br/j/bcg/a/nZMq4VcDfDWVNnyqkKDRzRk/?lang=pt — acesso 10/12/2026 — **trecho** (página com desafio anti-robô).
40. *Boletim de Ciências Geodésicas* (SciELO) — "Integridade no posicionamento RTK e RTK em rede". https://www.scielo.br/j/bcg/a/B3Y8W9tjsq3kx9PmgtdxTVG/?lang=pt — acesso 10/12/2026 — **trecho** (a explicação da solução "fixa" é síntese didática [VERIFICAR redação]).
41. MundoGEO — Xavier, V. A. "Procedimento utilizado na medição de pilhas de minério da mineração Casa de Pedra" (2010). https://mundogeo.com/2010/05/05/procedimento-utilizado-na-medicao-de-pilhas-de-minerio-da-mineracao-casa-de-pedra/ — acesso 10/12/2026 — **íntegra**.
42. U.S. Space Force — "GPS celebrates 25th year of operation" (FOC em 27/04/1995; 1º satélite em 1978). https://www.spaceforce.mil/News/Article/2166101/gps-celebrates-25th-year-of-operation — acesso 10/12/2026 — **trecho**.
43. MAST/MCTI — *Um mapa para a República* (livro, 2024), cap. "O Clube de Engenharia & a Carta ao Milionésimo". https://www.gov.br/mast/pt-br/imagens/noticias/2024/novembro/um-mapa-para-a-republica-livro.pdf/@@display-file/file — acesso 10/12/2026 — **íntegra** (PDF).
44. Wikipedia — "Rope stretcher"; FIG, Paulson (2005). https://en.wikipedia.org/wiki/Rope_stretcher ; https://www.fig.net/resources/monthly_articles/2005/march_2005/brock_march_2005.pdf — acesso 10/12/2026 — **trecho** (fonte secundária).
45. Lei 3.144/1957 (Senado) e ABENGE (história da profissão). https://legis.senado.leg.br/norma/573374/publicacao/15639778 ; https://www.abenge.org.br/cobenge/legado/arquivos/19/artigos/049.pdf — acesso 10/12/2026 — **trecho**.
46. *(reservado; a Lei 6.496/1977 é citada pela fonte [1])*
47. TCU — Licitações e Contratos: Projeto Básico (Lei 14.133/2021, art. 6º, XXV). https://licitacoesecontratos.tcu.gov.br/4-4-3-projeto-basico-pb — acesso 09/12/2026 (notas anteriores) — **trecho**.
48. Lei 6.766/1979 (Câmara, norma atualizada), art. 6º. https://www2.camara.leg.br/legin/fed/lei/1970-1979/lei-6766-19-dezembro-1979-366130-normaatualizada-pl.pdf — acesso 10/12/2026 — **trecho**.
49. CNJ — Provimento 65/2017 (usucapião extrajudicial). https://atos.cnj.jus.br/atos/detalhar/2527 — acesso 10/12/2026 — **trecho**.
50. Lei 6.015/1973, art. 213 (LegJur) e Revista EMERJ n. 31. https://www.legjur.com/legislacao/art/LEI_00060151973-213 ; https://www.emerj.tjrj.jus.br/revistaemerj_online/edicoes/revista31/Revista31_124.pdf — acesso 10/12/2026 — **trecho**.
51. Lei 13.465/2017, art. 35 (LegJur). https://www.legjur.com/legislacao/art/LEI_00134652017-35 — acesso 10/12/2026 — **trecho**.
52. Código Civil, art. 1.297 (Modelo Inicial). https://modeloinicial.com.br/lei/CC/codigo-civil/art-1297 — acesso 10/12/2026 — **trecho**.
53. IRIB — Portaria MDR 3.242/2022 (CTM). https://www.irib.org.br/noticias/detalhes/portaria-mdr-n-3-242-de-9-de-novembro-de-2022 — acesso 10/12/2026 — **trecho**.
54. Decreto-Lei 243/1967 (Senado). https://legis.senado.leg.br/norma/523126/publicacao/15642251 — acesso 09/12/2026 (notas anteriores) — **trecho**.
55. Código Penal, art. 161. https://modeloinicial.com.br/lei/CP/codigo-penal/art-161 — acesso 09/12/2026 (notas anteriores) — **trecho**.
56. Termos de referência públicos de topografia (formatos DWG, PDF, DOC, ART, relatório fotográfico; nenhum exige KMZ): AGEHAB-GO https://goias.gov.br/agehab/wp-content/uploads/sites/18/2020/11/trdiversosbairros-a51.pdf ; Mauá-SP https://dom.maua.sp.gov.br/public/docs/563f0fd24a60c10bc2a910669fb5e07a.pdf ; São Bento do Sapucaí-SP https://saobentodosapucai.sp.gov.br/wp-content/uploads/2023/07/TR-e-Anexos-Topografia-Infraestrutura.pdf ; Mogi das Cruzes-SP https://licitacao-mgcon.mogidascruzes.sp.gov.br/arquivo/download?id=44910 — acesso 10/12/2026 — **trecho**.
57. TRF6 — Anexo V, Planilha Orçamentária de Referência (base jan/2025). https://portal.trf6.jus.br/wp-content/uploads/2026/03/05___ANEXO_V_Planilha_Orcamentaria___Referencia_e_Licitante_R04___jan25-1.pdf — acesso 10/12/2026 — **trecho**.
58. UFES — "Entre linhas e fronteiras: a histórica questão lindeira entre os estados do Espírito Santo e Minas Gerais (1911-1963)". https://dspace5.ufes.br/handle/10/10882 — acesso 10/12/2026 — **trecho**.
59. Wikipedia — Serra dos Aimorés (MG). https://en.wikipedia.org/wiki/Serra_dos_Aimor%C3%A9s,_Minas_Gerais — acesso 10/12/2026 — **trecho** (fonte secundária).
60. CEMIG — Documentação de anuência para propriedade (faixa de servidão; memoriais georreferenciados). https://www.cemig.com.br/wp-content/uploads/2020/09/documentacao-de-anuencia-para-propriedade-cemig-gt.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
61. Agência Minas — COPASA, levantamento de redes e adutoras (cadastro técnico). https://agenciaminas.mg.gov.br/news/pdf/117743.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
62. Agência Gov — cinco anos do Marco Legal do Saneamento (metas 2033). https://agenciagov.ebc.com.br/noticias/202507/cinco-anos-das-alteracoes-ao-marco-legal-do-saneamento-avancos-ajustes-e-metas-para-2033 — acesso 09/12/2026 (notas anteriores) — **trecho**.
63. ISO 17123-2:2001 — Optics and optical instruments — Field procedures for testing geodetic and surveying instruments — Part 2: Levels. https://www.iso.org/standard/30199.html — acesso 10/12/2026 — **trecho**.
