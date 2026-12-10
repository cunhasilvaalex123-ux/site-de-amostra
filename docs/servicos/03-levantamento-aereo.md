# Serviço 3 — Levantamento Aéreo

> **Ficha de conhecimento para o site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG).** Versão de 10/12/2026.
> Construída sobre `reports/Base de conhecimento M3T topografia.md` (seção 5) e as notas `research_notes/Base de conhecimento M3T topografia/04_drones_lidar_laser_scanner.md`, com pesquisa nova para fechar lacunas: tabelas do PEC-PCD, texto do Decreto 89.817/1984, Resolução ANAC 806/2026, prova teórica, base legal do aerolevantamento, LiDAR (DJI Zenmuse L3), planejamento de voo (GSD e sobreposição), números de volumetria e tempo, INCRA e LGPD. Coerente com `docs/servicos/01-topografia.md` (SIRGAS2000, ART, NBR 13133:2021).
>
> **Como ler.** Os números entre colchetes [n] remetem à lista de **Fontes** no fim do arquivo. **[VERIFICAR]** marca o que não foi conferido na fonte primária ou tem divergência entre fontes. **[CONFIRMAR COM A M3T]** marca dado da empresa que só ela pode dar. Nada aqui afirma equipamento, frota, registros, equipe, prazo ou preço da M3T. **O site não mostra preços**: o orçamento é feito pelo profissional, pelo WhatsApp.
>
> **Limitação de rede nesta sessão.** Nenhuma página pôde ser aberta diretamente. Os hosts `www.gov.br`, `pergamum.anac.gov.br`, `mdlegis.defesa.gov.br`, `geoportal.eb.mil.br`, `www.legjur.com`, `agenciagov.ebc.com.br` e `mundogeo.com` não resolveram no ambiente. **Todo o conteúdo novo vem de trechos devolvidos pelo buscador**, inclusive trechos de PDFs oficiais (RBAC 100, Resolução 805, ICA 100-40, Portaria 3.703/2021, Decreto 89.817/1984) indexados. Por isso a coluna "verificado na fonte primária?" da seção 8 é "não" em quase tudo. Antes de publicar número de artigo ou item normativo, confira no texto oficial.

---

## Checklist de estudo

- [x] **Conceito (aerofotogrametria, RPA/VANT/drone, aerolevantamento)**: definição legal do Decreto-Lei 1.177/1971 confirmada por trecho do Senado/Câmara [18].
- [x] **ANAC, RBAC nº 100**: Resolução 805, de 15/06/2026, publicada em 16/06/2026; substitui por inteiro o RBAC-E 94; categorias Aberta/Específica/Certificada; Aberta até 25 kg e 120 m, em VLOS [1][2][4][5]. Texto integral não lido [VERIFICAR itens].
- [x] **ANAC, Resolução 806/2026 (até 250 g e aeromodelos)**: confirmada; drones de até 250 g dispensados de cadastro, voando até 120 m em linha de visada [6].
- [x] **Prova teórica do piloto**: item 100.13(b); dispensa até 31/12/2026; obrigatória a partir de 01/01/2027; exame on-line (20 questões, segundo imprensa) [7][8]. Menor de 18 anos só voa acompanhado de piloto adulto (100.13(c)) [8].
- [x] **Categoria Específica**: avaliação de risco (SORA ou cenário padrão) e exigências de licença do piloto (item 100.115) [4][8]; prazo de dois anos para operações antes autorizadas [1].
- [x] **Seguro**: item 100.37, responsabilidade civil contra terceiros, com exceções [7]. Texto literal [VERIFICAR].
- [ ] **SISANT** (parcial): obrigatório para Aberta e Específica acima de 250 g [10]; detalhes de prazo de validade e de identificação da aeronave não confirmados [VERIFICAR].
- [x] **DECEA, ICA 100-40/2026**: Portaria 2.094/DNOR8 (18/03/2026), BCA 058 (30/03/2026), vigência 01/07/2026; SARPAS para todos os pesos (art. 19, §4º) [11][12]; ICA 100-48 (UTM) na mesma data [14].
- [ ] **Antecedência no SARPAS** (parcial): 30 min para operações simples citado por imprensa; prazos para aerolevantamento e espaço aéreo controlado não confirmados [13] [VERIFICAR].
- [x] **ANATEL**: homologação obrigatória do drone e do controle (selos separados) [15][16][17].
- [x] **Ministério da Defesa, aerolevantamento**: DL 1.177/1971 → Decreto 2.278/1997 → Portaria GM-MD 3.703/2021; categorias A, B e C; AAFA ou dispensa (art. 38); metadados no SisCLATEN [18]–[27]. Base legal **confirmada** (dúvida das notas anteriores resolvida: é *Decreto* 2.278, não Decreto-Lei).
- [ ] **Dispensa de inscrição no MD para drones** (parcial): art. 14 dispensa casos de uso próprio, não comercial; texto ainda usa "classes 2 e 3" do extinto RBAC-E 94 [20][25][28]. Interpretação para serviço a terceiros [VERIFICAR].
- [x] **LGPD/privacidade**: não há guia da ANPD sobre drones; boas práticas derivadas da LGPD (finalidade, necessidade, anonimização) [30].
- [x] **Fluxo técnico** (planejamento, GSD, sobreposição, RTK/PPK, GCPs e checkpoints, SfM, controle de qualidade) [41][42][36]–[40].
- [x] **Produtos** (ortomosaico, MDS, MDT, curvas, nuvem, 3D, volumetria, inspeção, NDVI).
- [x] **PEC (Decreto 89.817/1984)**: classes A/B/C planimétricas (0,5/0,8/1,0 mm; EP 0,3/0,5/0,6 mm) e altimétricas (1/2, 3/5, 3/4 da equidistância; EP 1/3, 2/5, 1/2) confirmadas por trechos do decreto [31].
- [x] **PEC-PCD (ET-ADGV/ET-CQDG)**: Classe A planimétrica 0,28 mm / EP 0,17 mm e altimétrica 0,27 / EP 1/6 da equidistância confirmadas por trabalhos acadêmicos que reproduzem a tabela [33][34]. Classes B, C e D do PEC-PCD [VERIFICAR na ET-CQDG].
- [x] **Estudos brasileiros de acurácia com drone**: 7 estudos com números (planimetria 0,047 a 0,126 m; altimetria Classe A em 1:1.000; casos que falharam) [34]–[40].
- [x] **Fotogrametria × LiDAR**: estudo brasileiro (UFCA) confirma LiDAR superior sob vegetação densa [46]; specs DJI L2 e L3 [43][44].
- [x] **Quando o drone não serve**: vegetação, INCRA, espaço aéreo, clima, pontos discretos [38][46][54][55][63][64].
- [x] **Aplicações por setor**: mineração, obras, agro, loteamentos, meio ambiente, LT, barragens, rochas ornamentais.
- [ ] **Rochas ornamentais na região de Mantena/Barra de São Francisco** (parcial): achado um estudo com drone em pedreira de granito de Nova Venécia-ES [62]; nada específico de Barra de São Francisco.
- [x] **Números de valor (tempo, volume, segurança)**: volume com 0,6% de diferença (IFG) e 4,2% (TCC sul-mineiro); 80% menos tempo em um caso de construtora (Direcional); caso DJI com 58% menos tempo; contrapontos [51][52][56][57][55].
- [ ] **Número oficial e padronizado de economia de tempo**: inexistente; só estudos de caso.
- [ ] **CEMIG e LiDAR**: a CEMIG opera 99 drones de inspeção [61]; uso de LiDAR em faixas de servidão **não confirmado**.
- [ ] **Volume de busca de palavras-chave**: não medido.

---

## 1. Resumo para o site

**Sugestão de H1:** Levantamento aéreo com drone: o terreno inteiro, medido do alto, com precisão de engenharia

**Subtítulo:** Aerofotogrametria e LiDAR com drone para ortofotos, curvas de nível, modelos 3D e volumes, com pontos de controle em SIRGAS2000, acurácia comprovada e voos dentro das regras da ANAC, do DECEA e do Ministério da Defesa. Mantena e divisa MG–ES. [CONFIRMAR COM A M3T a área de atendimento e os registros]

**Parágrafo de abertura (cerca de 80 palavras):**
> Em poucas horas de voo, o drone fotografa áreas que levariam dias para medir ponto a ponto. As imagens, apoiadas em pontos medidos com GNSS no terreno, viram ortofoto em escala, modelo digital do terreno, curvas de nível, nuvem de pontos e cálculo de volumes. Na M3T, o levantamento aéreo é feito como engenharia: planejamento de voo, autorizações, pontos de controle e de verificação, relatório de acurácia e responsável técnico com ART. Imagem bonita é consequência; o que entregamos é medida.

*(Antes de publicar, confirmar com a M3T: uso de pontos de verificação, relatório de acurácia e ART em todo levantamento aéreo.)*

**3 bullets de benefício:**
- **Área grande, campo curto.** Milhões de pontos em vez de centenas, com cobertura contínua do terreno; estudos e casos relatam grande redução do tempo de campo [56][57].
- **Segurança para a equipe e para a operação.** Volumes de pilhas, cavas e taludes medidos sem gente sobre o material nem perto das máquinas [51][58][59].
- **Precisão que se prova.** Resultado avaliado por pontos de verificação independentes e classificado pelo padrão oficial brasileiro (PEC-PCD), como em estudos que chegaram à Classe A na escala 1:1.000 [33][34][36].

**CTA:** "Peça seu levantamento aéreo. Envie pelo WhatsApp a localização (link do Google Maps ou desenho da área no mapa), o tamanho aproximado e o que você precisa: ortofoto, curvas de nível, volume, inspeção ou modelo 3D." (Botão: **Solicitar orçamento**.)

---

## 2. O que é (aprofundado)

### 2.1 Definições
- **Aerolevantamento** (definição legal): "o conjunto das operações aéreas e/ou espaciais de medição, computação e registro de dados do terreno", conforme o Decreto-Lei nº 1.177/1971, que "dispõe sobre aerolevantamentos no território nacional" [18]. O regulamento atual (Decreto nº 2.278/1997) divide o aerolevantamento em **fase aeroespacial** (a captação, isto é, o voo) e **fase decorrente** (o processamento e os produtos) [19][21].
- **Aerofotogrametria**: técnica de medir a partir de fotografias aéreas sobrepostas. Cada ponto do terreno aparece em várias fotos tiradas de posições diferentes; com a geometria das fotos, o software calcula a posição 3D do ponto (como a visão estéreo dos nossos dois olhos).
- **Drone, VANT, RPA, UA**: nomes populares e técnicos para a aeronave sem piloto a bordo. A ANAC usa "aeronave não tripulada" (UA, *unmanned aircraft*) no RBAC nº 100, que se intitula "Requisitos gerais para aeronaves não tripuladas de uso civil" [4][5]. "RPA" (aeronave remotamente pilotada) e "VANT" (veículo aéreo não tripulado) são termos usados na literatura e em normas anteriores.
- **LiDAR embarcado**: sensor laser no drone que emite centenas de milhares a milhões de pulsos por segundo e mede a distância pelo tempo de retorno. Combinado com GNSS e sensor inercial (IMU), gera uma nuvem de pontos 3D. Como um mesmo pulso pode ter vários retornos (folhas, galhos, chão), o LiDAR "enxerga" parte do solo por entre a vegetação [43][44][46].

### 2.2 Texto atual da M3T, mantido e expandido
"A aerofotogrametria com drones e VANTs é uma técnica que utiliza imagens capturadas por esses dispositivos para criar modelos tridimensionais e mapas precisos de áreas terrestres." Continua correto. O que falta dizer ao cliente:
1. **A precisão não vem do drone, vem do método.** Sem pontos medidos no chão (pontos de controle) ou correção RTK/PPK, e sem pontos de verificação, um ortomosaico pode parecer perfeito e estar deslocado. Estudos mostram que a acurácia depende da quantidade e da distribuição dos pontos de controle e da sobreposição das fotos [38][39].
2. **É amarrado ao sistema oficial (SIRGAS2000)**, como toda topografia (ver Serviço 1), e por isso "conversa" com projetos, prefeitura e outros levantamentos.
3. **Tem padrão de qualidade oficial**: o PEC do Decreto 89.817/1984 e o PEC-PCD da ET-ADGV/ET-CQDG (seção 6) [31][32][33].
4. **Tem regras para voar e para mapear**: ANAC (aeronave e piloto), DECEA (espaço aéreo), ANATEL (rádio) e Ministério da Defesa (aerolevantamento) (seção 8).
5. **Não faz tudo**: sob mata fechada a fotogrametria não vê o chão, e o georreferenciamento de imóvel rural para o INCRA continua exigindo vértices medidos conforme a norma do INCRA (seção 3.9).

### 2.3 Como a fotogrametria vira medida (explicação para o site/blog)
1. **Fotos com sobreposição.** O drone voa em faixas paralelas, como um cortador de grama, tirando fotos que se sobrepõem bastante na frente e nos lados. A Pix4D recomenda pelo menos **75% de sobreposição frontal e 60% lateral** em geral, **80%** em campos agrícolas planos e **85%** em floresta ou vegetação densa [41].
2. **Pontos em comum.** O software encontra milhares de pontos iguais em fotos vizinhas (processo chamado *Structure-from-Motion*, SfM) e calcula a posição de cada câmera e de cada ponto.
3. **Amarração ao chão.** Pontos de controle (alvos no terreno medidos com GNSS) ou a posição RTK/PPK das fotos colocam o modelo nas coordenadas oficiais e na escala certa [39][40].
4. **Nuvem densa e modelos.** Do alinhamento saem a nuvem de pontos densa, o modelo digital de superfície (MDS), o ortomosaico e a malha 3D.
5. **Prova.** Pontos de verificação, medidos no campo e **não usados** no processamento, comparam o produto com a realidade e dão o erro real, que é classificado pelo PEC-PCD [33][36].

### 2.4 GSD: o "tamanho do pixel no chão"
O **GSD** (*ground sample distance*) é quanto terreno cada pixel da foto representa, por exemplo 2 cm/pixel. Quanto mais alto o voo, maior o GSD (menos detalhe) e maior a área por voo. A relação é geométrica: **GSD = (largura do sensor × altura de voo) ÷ (distância focal × largura da imagem em pixels)** [42].
*Exemplo ilustrativo (cálculo nosso):* câmera com sensor de 13,2 mm, lente de 8,8 mm e imagem de 5.472 px, a 100 m de altura → GSD ≈ 2,7 cm/pixel. O GSD não é a acurácia: a acurácia final costuma ser algumas vezes o GSD e só se conhece com pontos de verificação.

### 2.5 Conceitos que o cliente costuma confundir
- **Ortofoto × foto aérea comum.** A foto comum tem distorção de perspectiva e de relevo; a **ortofoto** (ortomosaico) é corrigida para que se possa medir distâncias e áreas nela, como num mapa.
- **MDS × MDT.** O **MDS** (superfície) inclui árvores, casas e máquinas; o **MDT** (terreno) é só o chão. Para curvas de nível e terraplenagem, o que interessa é o MDT. A fotogrametria gera MDS; o MDT sai por filtragem, e onde há mata densa o chão simplesmente não aparece nas fotos [46].
- **Resolução × acurácia.** Uma imagem com GSD de 1 cm pode estar deslocada metros se não tiver controle. Resolução é nitidez; acurácia é estar no lugar certo.
- **Drone "com RTK" dispensa tudo?** Reduz muito ou até elimina pontos de controle, e há método publicado com um único ponto de controle [40]. Mas o próprio mercado lembra que, sem pontos de verificação, não se conhece a acurácia absoluta do produto [VERIFICAR fonte primária; prática recomendada].

---

## 3. Quando o cliente precisa

> Situações concretas por perfil. Regras legais com fonte; o restante é prática de mercado.

### 3.1 Mineradora e pedreira (CSN, Toledo Mineração; brita, granito e rochas ornamentais da divisa MG–ES)
- **Volumetria de pilhas e estoques** para inventário mensal ou trimestral, sem gente sobre a pilha. Um TCC do IFG em pedreira de Goiás encontrou **0,6% de diferença** de volume entre o drone (melhor configuração, com pontos de controle) e o levantamento topográfico de referência; a configuração sem apoio foi a menos precisa [51].
- **Cava e avanço de lavra**: volume extraído entre duas datas (MDT de antes × depois), bancadas, bermas, acessos e taludes.
- **Rochas ornamentais**: uma dissertação usou levantamento com drone para gerar modelos digitais do terreno numa pedreira de granito ornamental em **Nova Venécia-ES**, vizinha da região de Mantena e Barra de São Francisco, numa reavaliação de reserva [62]. Usos práticos: planta de lavra atualizada, cubagem de praça de blocos e de rejeito, frentes de lavra e drenagem [VERIFICAR com a M3T se já atende pedreiras da região].
- **Barragens e pilhas de rejeito**: a ANM usa drones, inclusive com câmera térmica, na fiscalização de barragens, especialmente onde o acesso é restrito [59]. A Resolução ANM nº 220/2025 substitui a 95/2022 (revogação desta a partir de 02/08/2027) e prevê revisão periódica de segurança por equipes independentes [60]. O levantamento aéreo pode apoiar inspeções e mapas, mas **não substitui** o instrumental de monitoramento exigido [VERIFICAR exigências específicas na Res. 220/2025].
- Comparação de métodos citada no Serviço 1: estudo do *Boletim de Ciências Geodésicas* concluiu que o VANT teve desempenho superior ao GNSS na volumetria de pilha de rejeito (ver `01-topografia.md`, ref. [39] daquele arquivo).

### 3.2 Construtora, empreiteira e obras de terraplenagem/rodovias (foto do folder: operador com drone em obra de terraplenagem)
- **Medição de terraplenagem**: volumes de corte e aterro por comparação de superfícies (terreno primitivo × atual), base para boletim de medição.
- **Acompanhamento de avanço físico**: ortofotos periódicas (semanal, quinzenal, mensal) para cronograma, fiscalização e comunicação com o contratante.
- **Projeto × executado**: sobrepor o projeto em CAD à ortofoto e ao MDT.
- **Antes de começar**: planialtimetria de áreas grandes para estudo de implantação e de platôs.
- Um caso relatado pela imprensa mineira: na construtora Direcional, o drone reduziu em cerca de **80%** o tempo dos levantamentos topográficos [56] (dado de uma empresa, não média do setor).

### 3.3 Loteadora, incorporadora e imobiliária (ex.: Imobiliária São Bernardo)
- Base cartográfica de **glebas inteiras** para estudo de loteamento (curvas de nível, drenagem, matas, construções existentes), complementada por GNSS e estação total nas divisas.
- Ortofoto atualizada para vender lotes (com o traçado das quadras sobreposto) e acompanhar a infraestrutura.
- **Regularização fundiária (Reurb)**: drone para a base de núcleos urbanos inteiros, apoiado em pontos de controle; vértices de lotes conforme a NBR 17047:2022 (ver Serviço 2).

### 3.4 Prefeitura e órgão público
- Base cartográfica urbana e cadastro (telhados, ocupações, vias), apoio ao Cadastro Territorial Multifinalitário.
- Projetos de pavimentação, drenagem, estradas vicinais e pontes.
- Atenção: editais públicos de 2025–2026 têm exigido inscrição no Ministério da Defesa "Categoria A" para serviços de aerolevantamento, e há decisões de impugnação que consideraram a exigência restritiva quando o objeto era só imageamento [29]. Confira o edital.

### 3.5 Produtor rural e agronegócio
- **Planialtimetria** para sistematização, terraceamento, drenagem, açudes e estradas internas.
- **Ortofoto de gestão**: área real de talhões, APP, reserva legal, estradas, apoio ao CAR.
- **Índices de vegetação (NDVI)** com câmera multiespectral, para ver falhas de plantio e estresse da lavoura. *É um serviço de agricultura de precisão; só oferecer se a M3T tiver o sensor e a competência [CONFIRMAR COM A M3T].*
- **Não serve sozinho** para georreferenciamento no INCRA (ver 3.9).

### 3.6 Meio ambiente e consultorias (ex.: Ello Ambiental; reparação no Rio Doce)
- Mapeamento de APPs, nascentes, áreas degradadas e em recuperação, com comparação multitemporal.
- Na bacia do Rio Doce, a Fundação Renova (cliente histórico da M3T, extinta em 2025) divulgou sobrevoos com drones para registrar a recuperação de afluentes [45]; a modelagem da cheia de 2020 usou um MDT de **LiDAR aerotransportado**, "considerado a melhor tecnologia existente atualmente" [49].
- Apoio a licenciamento: planta de uso do solo, áreas de intervenção, supressão de vegetação.

### 3.7 Energia e linhas de transmissão (ex.: CEMIG)
- A CEMIG informou operar **99 drones** em inspeções de redes de distribuição e linhas de alta e média tensão, com visão computacional e câmeras térmicas [61].
- Usos de levantamento aéreo: cadastro de torres, acessos e faixa de servidão; perfil do terreno ao longo da linha; LiDAR para a distância entre cabos e vegetação (aplicação usual do setor; uso pela CEMIG **não confirmado** [VERIFICAR]).
- Não afirmar que a CEMIG contrata a M3T para esses serviços [CONFIRMAR COM A M3T].

### 3.8 Saneamento (ex.: COPASA) e Judiciário (ex.: TJMG)
- **Saneamento**: base de projeto de ETAs, ETEs, reservatórios e traçado de adutoras; ortofoto de lagoas de estabilização e de margens de represas, combinável com batimetria (Serviço 4). Redes enterradas e cotas de PV continuam sendo topografia de solo (nivelamento).
- **Perícia**: ortofotos atuais e comparação com imagens históricas para invasões, desmatamento, erosão e danos; o laudo e a medição de divisas seguem as regras da agrimensura legal (Serviço 1).

### 3.9 Quando o drone **não** é a ferramenta certa (honestidade que vende)
| Situação | Por quê | O que fazer |
|---|---|---|
| **Mata fechada, cafezal denso, mata ciliar** | A fotogrametria representa o topo das árvores; o MDT fica errado [46] | LiDAR embarcado ou topografia com estação total sob a copa |
| **Georreferenciamento de imóvel rural (INCRA/SIGEF)** | O Manual Técnico do INCRA (2ª ed., Portaria 2.502/2022) admite aerofotogrametria e sensoriamento remoto, mas a norma exige precisão posicional de **0,50 m** para limites artificiais (cercas, muros, estradas) [63][64], e um ortomosaico avaliado em estudo **não atendeu** aos critérios do INCRA [38] | Vértices de cerca e marcos com GNSS. Pelo MTGIR 2ª ed. (lido na íntegra na ficha 02, seção 6.1), aerofotogrametria com drone gera só vértices tipo **V**, com avaliação de acurácia por pontos de checagem segundo o PEC-PCD, e exige habilitação no Ministério da Defesa; para limites artificiais a única observável aceita é a fase da portadora GNSS (ou topografia clássica equivalente). Drone como apoio e, se a precisão atender, em limites naturais |
| **Pontos discretos de alta precisão** (cotas de PV, pisos, recalques, locação) | A estação total coleta dados mais precisos que o drone [54] | Estação total e nível |
| **Áreas pequenas e simples** | Um estudo planimétrico encontrou o VANT **mais lento** que a estação total [55] | Topografia convencional |
| **Áreas próximas de aeródromos, áreas restritas, eventos, presídios** | Exigem análise do DECEA e às vezes não são autorizadas [11][12] | Planejar com antecedência ou usar outro método |
| **Água, areia uniforme, telhados lisos, sombras fortes** | Pouca textura para o SfM | LiDAR, batimetria (Serviço 4) ou topografia |
| **Chuva, vento forte, neblina** | Segurança e qualidade da imagem | Reprogramar o voo |
| **Redes enterradas e interiores** | O drone só vê a superfície | Cadastro com topografia, detector de redes, laser scanner (Serviço 6) |

---

## 4. Tipos / modalidades

| Modalidade | O que é | Para que serve | Entregável típico |
|---|---|---|---|
| **Aerofotogrametria (RGB, voo em grade)** | Fotos verticais com sobreposição, processadas por SfM, com pontos de controle ou RTK/PPK [39][41] | Plantas, curvas de nível em áreas abertas, base de projeto, cadastro | Ortomosaico GeoTIFF, MDS/MDT, curvas (DWG), nuvem LAS, relatório de acurácia |
| **Fotogrametria oblíqua / 3D** | Fotos inclinadas em várias direções (ou grade dupla) para registrar fachadas, taludes e paredes de cava | Modelo 3D texturizado, fachadas, taludes, patrimônio | Malha 3D (OBJ/OSGB/3D Tiles), visualizador web |
| **LiDAR embarcado** | Laser no drone com múltiplos retornos, GNSS e IMU; o L3 da DJI chega a 2 milhões de pontos/s e até 16 retornos [44] | MDT sob vegetação, faixas de LT, áreas florestadas, superfícies de pouca textura [46] | Nuvem classificada (solo/vegetação/edificação), MDT, curvas, perfis |
| **Volumetria** | Comparação de superfícies: pilha × base, ou levantamento atual × anterior [51][52] | Estoques, cavas, terraplenagem, assoreamento | Relatório de volumes com método, mapas de corte/aterro, planilha |
| **Monitoramento multitemporal** | Voos repetidos com o mesmo controle e os mesmos parâmetros | Avanço de obra, lavra, erosão, recuperação ambiental | Série de ortofotos, mapas de diferença, relatório |
| **Inspeção visual e térmica** | Fotos e vídeos de detalhe; câmera térmica opcional [59][61] | Taludes, barragens, telhados, estruturas, painéis, linhas | Relatório fotográfico georreferenciado, vídeos |
| **Multiespectral (NDVI)** | Câmera com bandas do vermelho e do infravermelho próximo | Vigor da lavoura, falhas de plantio, recuperação de vegetação | Mapas de índice (GeoTIFF), relatório [CONFIRMAR COM A M3T se oferece] |
| **Imagens para comunicação** | Fotos e vídeos aéreos sem finalidade métrica | Marketing de loteamento, registro de obra | Fotos e vídeos (não é aerolevantamento métrico) |

> **Ligações com as outras fichas.** Os pontos de controle e verificação são topografia (Serviço 1). O georreferenciamento rural usa o drone só como apoio (Serviço 2). Margens de represas se juntam à batimetria (Serviço 4). A combinação de drone, GNSS, estação total e laser num só referencial é o levantamento híbrido (Serviço 5). Estruturas e interiores ficam com o laser scanner (Serviço 6).

---

## 5. Como a M3T trabalha — passo a passo

> Fluxo **genérico do mercado**, coerente com as normas citadas. Confirmar com a M3T as etapas que de fato pratica [CONFIRMAR COM A M3T].

1. **Briefing.** Localização (pin ou polígono desenhado no mapa), área aproximada, finalidade (volume, curvas, ortofoto, inspeção, 3D), precisão ou escala exigida e prazo desejado. A finalidade define GSD, método (fotogrametria ou LiDAR) e produtos.
2. **Análise do local e do espaço aéreo.** Imagens de satélite, vegetação, relevo, proximidade de aeródromos e áreas restritas, presença de pessoas não envolvidas, acesso.
3. **Proposta e ART.** Escopo, produtos, formatos, acurácia esperada e classe PEC-PCD pretendida; ART registrada antes do início (ver Serviço 1).
4. **Planejamento de voo.** GSD e altura de voo [42]; sobreposição (≥ 75% frontal e ≥ 60% lateral em geral; mais em vegetação) [41]; faixas, velocidade, horário (sol alto reduz sombras), número de baterias e de voos; para LiDAR, altura, velocidade e sobreposição de faixas conforme o sensor [44].
5. **Autorizações e conformidade.** Aeronave cadastrada no SISANT e homologada pela ANATEL; piloto com a qualificação exigida pelo RBAC 100 (prova teórica obrigatória a partir de 01/01/2027); seguro de responsabilidade civil; solicitação no SARPAS/DECEA; regras do Ministério da Defesa para aerolevantamento (inscrição, AAFA ou dispensa, metadados no SisCLATEN) [4][7][10][11][15][20][24].
6. **Apoio de campo.** Implantação e medição de **pontos de controle** (alvos) e de **pontos de verificação** independentes, com GNSS RTK ou estático, em SIRGAS2000, com altitudes convertidas pelo modelo do IBGE (ver Serviço 1). Mesmo com drone RTK/PPK, os pontos de verificação provam a acurácia [39][40].
7. **Voo.** Checklist pré-voo, área isolada ou sem pessoas não envolvidas, linha de visada, registro do voo.
8. **Processamento.** Aerotriangulação (SfM), nuvem densa, MDS, ortomosaico, classificação do solo e MDT; para LiDAR, trajetória GNSS/IMU, ajuste de faixas e classificação da nuvem.
9. **Controle de qualidade.** Discrepâncias nos pontos de verificação; teste de tendência; enquadramento no **PEC-PCD** (90% dos pontos abaixo do PEC e erro médio quadrático abaixo do EP) [31][33].
10. **Produtos e relatório.** Curvas de nível, volumes, vetorização em CAD/SIG, relatório técnico com referencial, equipamentos, parâmetros de voo, GSD, número de pontos de controle e verificação, erros obtidos e classe alcançada.
11. **Entrega e metadados.** Arquivos e visualização para o cliente; cadastro dos metadados no SisCLATEN quando exigido pelo MD [20][24]; guarda dos dados brutos; baixa da ART.

**O que muda o tamanho do trabalho** (para o cliente entender o orçamento; sem preços no site):
- **Área e formato** (áreas longas, como estradas e linhas, exigem mais deslocamento de equipe).
- **GSD e acurácia exigidos** (voo mais baixo = mais fotos, mais voos, mais pontos de controle).
- **Vegetação** (exige LiDAR ou topografia complementar).
- **Relevo e desníveis** (cavas e encostas pedem voo adaptado ao terreno ou oblíquo).
- **Espaço aéreo** (perto de aeródromo ou área restrita: mais tempo de autorização).
- **Produtos pedidos** (só ortofoto; ou MDT, curvas, volumes, 3D, vetorização completa).
- **Recorrência** (campanhas mensais de volume ou de obra).
- **Clima e janela de voo**.
- **Logística** (distância da sede, acesso).

**Informações que o cliente deve mandar** (para o formulário do orçamento):

| Perfil | Informações |
|---|---|
| Todos | Localização (pin ou polígono no mapa), área aproximada (m², ha ou alqueire), finalidade, produtos desejados, contato de quem acompanha o campo |
| Mineração | Pilhas/cavas a medir, periodicidade, medição anterior (para comparação), regras de segurança da mina (integração, EPIs) |
| Obra | Projeto em DWG, superfície de referência (primitivo), frequência de voos, marcos da obra |
| Loteamento / Reurb | Matrícula, perímetro, levantamentos anteriores |
| Órgão público | Termo de referência, exigência de escala/classe PEC-PCD, exigência de inscrição no MD |

---

## 6. Tecnologia, equipamentos e precisão

> Valores de **fabricantes e literatura**, não da frota da M3T. No site, cite só os modelos que a M3T possui [CONFIRMAR COM A M3T].

### 6.1 Componentes de um levantamento aéreo
| Componente | Função | Observação |
|---|---|---|
| Drone multirrotor ou asa fixa | Plataforma | Multirrotor: decolagem vertical, áreas até algumas centenas de ha por dia; asa fixa: áreas maiores [conhecimento técnico geral] |
| Câmera RGB métrica (obturador mecânico desejável) | Fotogrametria | Define o GSD [42] |
| Módulo RTK/PPK no drone | Posição precisa de cada foto | Reduz pontos de controle; há método com um único ponto de controle [40] |
| Sensor LiDAR | Nuvem por laser, múltiplos retornos | Para vegetação, LT, baixa textura [43][44][46] |
| Receptor GNSS geodésico (base/rover) | Pontos de controle e verificação | Mesma tecnologia da topografia (Serviço 1) |
| Software SfM / LiDAR | Processamento | Ex.: Agisoft Metashape, Pix4D, DJI Terra [conhecimento técnico geral] |

### 6.2 Exemplos de sensores LiDAR (fabricante)
| Sensor | Dados declarados | Fonte |
|---|---|---|
| **DJI Zenmuse L2** (2023) | Precisão vertical de 4 cm e horizontal de 5 cm em ambiente controlado; 240.000 pontos/s efetivos; até 5 retornos; até 2,5 km² por voo | [43] |
| **DJI Zenmuse L3** (lançado em 04/11/2025) | Até **2 milhões de pontos/s** e até **16 retornos**; laser de 1.535 nm; alcance de 950 m em alvo de 10% de refletividade (dado de lançamento; a página de especificações cita 900 m como máximo padrão); acurácia do sistema de **3 cm vertical e 4 cm horizontal (RMSE) a 120 m** e 5 cm / 7,5 cm a 300 m, medida em laboratório DJI; 1,60 kg; compatível com o Matrice 400 | [44] |

*Esses números são de laboratório do fabricante. A acurácia real depende do controle de campo, da vegetação e do processamento, e deve ser comprovada por pontos de verificação.*

### 6.3 Padrão de qualidade oficial: PEC (Decreto 89.817/1984) e PEC-PCD (ET-ADGV/ET-CQDG)

**Como funciona o teste.** O padrão é estatístico: **90% dos pontos de verificação** devem ter erro abaixo do PEC, e o **erro padrão (EP)**, o erro médio quadrático, deve ficar abaixo do valor da classe. Pelo decreto, a probabilidade de 90% corresponde a **PEC = 1,6449 × EP** [31]. Os valores planimétricos são dados em milímetros **na escala** do produto: multiplique pelo denominador da escala para ter o valor no terreno (0,28 mm × 1.000 = 0,28 m) [33].

**Decreto 89.817/1984 (cartas convencionais)** [31]:

| Classe | Planimetria: PEC | Planimetria: EP | Altimetria: PEC | Altimetria: EP |
|---|---|---|---|---|
| A | 0,5 mm | 0,3 mm | 1/2 da equidistância | 1/3 da equidistância |
| B | 0,8 mm | 0,5 mm | 3/5 da equidistância | 2/5 da equidistância |
| C | 1,0 mm | 0,6 mm | 3/4 da equidistância | 1/2 da equidistância |

*Valores confirmados por trechos de cópias do decreto (Câmara, Geoportal do Exército). Uma cópia mistura os trechos das classes B e C [VERIFICAR no texto oficial do Planalto].*

**PEC-PCD (produtos cartográficos digitais; ET-ADGV 2ª ed. 2016 e ET-CQDG da DSG/Exército)** [32][33][34]:

| Classe | Planimetria: PEC | Planimetria: EP | Valor em 1:1.000 (PEC / EP) | Altimetria: PEC | Altimetria: EP |
|---|---|---|---|---|---|
| **A** | **0,28 mm** | **0,17 mm** | **0,28 m / 0,17 m** | **0,27 × equidistância** | **1/6 × equidistância** |
| B | 0,5 mm | 0,3 mm | 0,50 m / 0,30 m | 1/2 | 1/3 |
| C | 0,8 mm | 0,5 mm | 0,80 m / 0,50 m | 3/5 | 2/5 |
| D | 1,0 mm | 0,6 mm | 1,00 m / 0,60 m | 3/4 | 1/2 |

*Classe A confirmada por trabalhos acadêmicos que reproduzem a tabela da ET-ADGV (ex.: "1:1000 … A 0,28 0,17"; "PEC-PCD = 0,27 (equidistância) e EP = 1/6 (equidistância)") [33][34]. As classes B, C e D do PEC-PCD equivalem às classes A, B e C do decreto, deslocadas; isso vem das notas anteriores e do conhecimento do pesquisador [VERIFICAR na ET-CQDG antes de publicar].* A escala 1:1.000 é a mais detalhada da tabela do PEC-PCD [33].

*Exemplo de leitura altimétrica:* curvas de nível de 1 m na Classe A exigem EP ≤ 0,1667 m (1/6 de 1 m) e 90% dos pontos com erro ≤ 0,27 m [34].

**Atenção técnica.** Os estudos também recomendam verificar **tendência** (erro sistemático): há trabalhos com VANT em que os resultados "apresentaram tendências nas coordenadas e altimetria" [33].

### 6.4 Estudos brasileiros com drone (resultados publicados)

| Estudo | Configuração | Resultado | Fonte |
|---|---|---|---|
| IFES (TCC) | Ortofoto com 15 pontos de controle | Discrepância de **0,047 m**; **Classe A em 1:1.000** | [36] |
| Amazônia (Confins) | UAS de baixo custo + GNSS | REMQ **0,099 m**; Classe A em 1:1.000 e **Classe B em 1:500** | [37] |
| Acurácia planimétrica de ortomosaico de RPA | Pontos de controle mal distribuídos | Discrepância média ~**0,121 m**; Classe A em 1:1.000, mas **não atendeu ao INCRA** | [38] |
| Geografares | Drone com PPK e 20 pontos de checagem | Planimetria **0,126 m**, altimetria **0,066 m**; Classe A | [39] |
| UFU (MDE de VANT) | Modelos de elevação | **Classe A do PEC-PCD em 1:1.000**, 90% de confiança | [34] |
| UFRB (TCC, altimetria) | VANT em três faixas de declividade | **Classe A** em 1:1.000 (equidistância de 1 m) nas três faixas | [35] |
| Mapeamento costeiro com RPA | Área costeira | **Não** atingiu acurácia para curvas de 1 m | [34] |

**Leitura para o cliente:** com bom planejamento e apoio de campo, drone chega à Classe A na escala 1:1.000 (erros de poucos centímetros a pouco mais de 10 cm). Sem apoio, ou com pontos mal distribuídos, pode falhar. Por isso a frase do site deve ser "acurácia comprovada por pontos de verificação", e não "precisão centimétrica" genérica.

### 6.5 Volumes: quanto o drone erra?
- **0,6%** de diferença entre a melhor configuração de voo (com pontos de controle) e o levantamento topográfico, em pilha de filler de pedreira (IFG). Sem apoio, o resultado piorou [51].
- **4,2%** de diferença média entre drone e laser scanner terrestre em pilhas de areia (TCC do IF Sul de Minas) [52].
- Dissertação da UFPE em pedreira: o método aéreo superou a topografia convencional "em qualidade, tempo e representatividade", com resultados aéreos "sistematicamente mais grosseiros" que os terrestres em detalhe [53].
- Estudo COBRAC/UFSC: drone e laser scanner diferiram entre si em centímetros, e ambos diferiram da estação total em metros na área calculada, o que mostra que a estação total, com poucos pontos, simplifica a superfície [50].

### 6.6 Fotogrametria × LiDAR: quando usar cada um

| Critério | Fotogrametria | LiDAR embarcado |
|---|---|---|
| Solo sob vegetação | Não vê; o modelo representa o topo das árvores [46] | Vê parte do solo por múltiplos retornos; mais acurado sob vegetação densa [46] |
| Cabos e objetos finos (LT) | Fraco | Bom |
| Ortofoto de alta resolução | Excelente | Precisa de câmera RGB junto (L2/L3 já trazem) [43][44] |
| Superfícies sem textura (água, areia, telhado liso) | Fraco | Melhor (exceto água, que absorve o laser) |
| Pilhas, terraplenagem, cava a céu aberto, cadastro urbano | Indicado, menor custo | Funciona, custo maior |
| Densidade de pontos de solo em floresta | — | Dosséis mais densos exigem mais retornos ou MDT de menor resolução [48] |
| Custo do equipamento | Menor | Maior [conhecimento de mercado] |

- **Estudo brasileiro (UFCA, Juazeiro do Norte-CE):** com DJI Matrice 300 RTK e Zenmuse L1, o LiDAR "apresentou maior acurácia altimétrica na representação do terreno, sobretudo em áreas com vegetação densa"; na fotogrametria, em vegetação densa os modelos "representam predominantemente o topo das árvores" [46].
- **Exemplo regional:** a modelagem da cheia do Rio Doce (2020) usou LiDAR aerotransportado tripulado, perfilado entre 2018 e 2019 [49].

---

## 7. Entregáveis

| Item | Formato | Quando | Base |
|---|---|---|---|
| **Ortomosaico georreferenciado** (SIRGAS2000, UTM) | GeoTIFF/COG; JPG/ECW leve; KMZ para Google Earth | Sempre que houver fotogrametria | Prática de mercado; TR municipal (ver Serviço 1, ref. [56]) |
| **MDS** e **MDT** | GeoTIFF; TIN/LandXML | Projeto, volumes, drenagem | — |
| **Curvas de nível** (equidistância compatível com a classe PEC-PCD) | DWG/DXF, SHP | Projeto, loteamento, terraplenagem | [33][34] |
| **Nuvem de pontos** (classificada quando LiDAR) | LAS/LAZ | Projeto, BIM, LiDAR | — |
| **Modelo 3D texturizado** | OBJ, 3D Tiles, link de visualizador | Taludes, fachadas, cavas, comunicação | — |
| **Relatório de volumes** | PDF + planilha + mapas de corte/aterro | Mineração, obra | [51][52] |
| **Planta vetorizada** (edificações, vias, cercas, drenagem) | DWG + PDF assinado | Cadastro, projeto | NBR 13133:2021 (ver Serviço 1) |
| **Relatório técnico e de acurácia** (referencial, equipamentos, parâmetros de voo, GSD, pontos de controle e verificação, erros, classe PEC-PCD) | PDF | Sempre | [31][33]; NBR 13133:2021, item 5.8 (Serviço 1) |
| **Relatório fotográfico de inspeção** | PDF georreferenciado + vídeos | Inspeções | — |
| **ART** | PDF | Sempre | Lei 6.496/1977 (Serviço 1) |
| **Metadados do aerolevantamento** | Cadastro no SisCLATEN | Quando exigido pelo MD | [20][24] |
| Dados brutos (fotos, logs GNSS) | Arquivos | Rastreabilidade, se contratado | — |

**Dica de site:** um visualizador de ortofoto antes/depois (slider) é ótimo, mas deve carregar sob demanda para não pesar a página (ver relatório principal, seção de Core Web Vitals).

---

## 8. Base legal e normativa

| Norma | O que diz (resumo) | Status 2026 | Fonte | Verificado na fonte primária? |
|---|---|---|---|---|
| **RBAC nº 100 (ANAC), Emenda 00** — "Requisitos gerais para aeronaves não tripuladas de uso civil" | Operações por risco: **Aberta** (até 25 kg, até 120 m, linha de visada, longe de terceiros), **Específica** (fora dos limites da Aberta; avaliação de risco SORA ou cenário padrão; piloto com licença/habilitação, licença comercial IFR ou cenário padrão — item 100.115) e **Certificada**. Prova teórica (100.13(b)); menor de 18 anos acompanhado de adulto (100.13(c)); seguro contra terceiros (100.37) | **Vigente desde 16/06/2026**; substituiu por inteiro o RBAC-E 94 (2017) | [1][2][3][4][7][8][9] | Não (trechos do PDF oficial e de imprensa) |
| **Resolução ANAC nº 805, de 15/06/2026** | Aprova o RBAC 100; dispensa a prova teórica até **31/12/2026**; operações autorizadas até 15/06/2026 fora da Aberta têm **dois anos** para obter autorização operacional | Vigente (DOU 16/06/2026) | [1][5][7] | Não |
| **Resolução ANAC nº 806, de 15/06/2026** | Drones de **até 250 g** e aeromodelos, em VLOS/EVLOS; dispensa de cadastro para até 250 g voando até 120 m em linha de visada | Vigente | [6] | Não |
| **SISANT** (cadastro de aeronaves não tripuladas na ANAC) | Categorias Aberta e Específica devem observar o cadastro; até 250 g dispensado | Vigente | [6][10] | Não |
| **Exame teórico da ANAC** | Obrigatório para todo piloto remoto (exceto ≤ 250 g); on-line no Portal de Capacitação da ANAC, 20 questões, segundo imprensa | **Obrigatório a partir de 01/01/2027** | [7][8] | Não |
| **ICA 100-40 (DECEA)** — "Aeronaves Não Tripuladas e o Acesso ao Espaço Aéreo Brasileiro" | Portaria DECEA 2.094/DNOR8 (18/03/2026), BCA 058 (30/03/2026). Autorização prévia no **SARPAS** para todos os pesos (art. 19, §4º), exceto recreação em espaço próprio. Revoga a edição de 2023 (Portaria 928/DNOR8) | **Vigente desde 01/07/2026** | [11][12][13] | Não (PDF oficial só por trecho) |
| **ICA 100-48 (DECEA)** — regras UTM | Portaria 2.093/DNOR8 | Vigente desde 01/07/2026 | [14] | Não |
| **Lei 9.472/1997 (LGT) + homologação ANATEL** | Produto de telecomunicação só pode ser usado e vendido com homologação; drone e controle têm selos distintos | Vigente | [15][16][17] | Não |
| **Decreto-Lei nº 1.177, de 21/06/1971** | "Dispõe sobre aerolevantamentos no território nacional"; define aerolevantamento; controle originalmente do EMFA (hoje MD) | Vigente | [18] | Não (trecho Senado/Câmara) |
| **Decreto nº 2.278, de 17/07/1997** | Regulamenta o DL 1.177; fase aeroespacial e fase decorrente | Vigente (cópia de 2010 no Planalto; alterações posteriores [VERIFICAR]) | [19] | Não |
| **Portaria GM-MD nº 3.703/2021** | Procedimentos do aerolevantamento: inscrição de entidades (**A**: fases aeroespacial e decorrente; **B**: só aeroespacial; **C**: só decorrente), autorização de projeto (**AAFA**) ou dispensa (art. 38), metadados no **SisCLATEN**; art. 14: dispensa de inscrição para uso próprio, não comercial, com "classes 2 ou 3" (do extinto RBAC-E 94); art. 17: isenção da categoria C para quem só produz derivados para geoprocessamento comum | Vigente; terminologia de classes desatualizada após o RBAC 100 [25] | [20][21][22][23][24][25][26] | Não |
| Portaria MD 3.648 (DOU 06/07/2026) | Inscrições *ex officio*: não precisam renovar, mas seguem a Portaria 3.703 | Vigente | [27] | Não |
| **Decreto 89.817/1984** | Instruções reguladoras das normas técnicas da cartografia nacional; PEC classes A, B, C; PEC = 1,6449 × EP | Vigente | [31] | Não (trechos de cópias) |
| **ET-ADGV 2ª ed. (2016) / ET-CQDG (DSG/Exército)** | PEC-PCD para produtos digitais (classes A–D); controle de qualidade de dados geoespaciais | Vigentes (ET-CQDG publicada no Geoportal EB, 2024) | [32][33] | Não |
| **Manual Técnico para Georreferenciamento de Imóveis Rurais, 2ª ed. (INCRA)** | Portaria Incra 2.502/2022; inclui aerofotogrametria e sensoriamento remoto entre os métodos; precisão de 0,50 m para limites artificiais | Vigente | [63][64] | Não |
| **NBR 13133:2021** | Levantamento topográfico; apoio de campo e relatório técnico | Vigente (errata 03/2025) | Ver Serviço 1 | Não |
| **Lei 13.709/2018 (LGPD)** | Imagens de pessoas identificáveis são dados pessoais; princípios de finalidade, adequação e necessidade (art. 6º) | Vigente; **sem guia específico da ANPD sobre drones** | [30] | Não |
| **Resolução ANM nº 220/2025** | Segurança de barragens de mineração; substitui a 95/2022 (revogada a partir de 02/08/2027) | Vigente, em transição | [60] | Não |
| **Lei 6.496/1977 + Res. Confea 1.137/2023** | ART obrigatória; aerofotogrametria está entre as atividades do engenheiro agrimensor (Res. 218/1973, art. 4º) | Vigentes | Ver Serviço 1 | Sim (Confea, no Serviço 1) |

**Na copy do site:** cite "RBAC 100 (ANAC)", "categorias Aberta, Específica e Certificada", "SARPAS (DECEA)" e "Ministério da Defesa (aerolevantamento)". **Não** cite "RBAC-E 94" nem "classes 1, 2 e 3" (soam desatualizados). Os registros da própria M3T só entram depois de confirmados.

---

## 9. Argumentos de venda e diferenciais

### 9.1 O que o cliente ganha (com fonte)
1. **Cobertura total em vez de amostra.** Milhões de pontos descrevem a superfície inteira; com poucos pontos de estação total, a superfície fica simplificada, o que gerou diferenças de metros em área num estudo [50].
2. **Volumes confiáveis.** 0,6% de diferença em relação à topografia em pilha de pedreira, com pontos de controle [51].
3. **Menos tempo de campo.** Caso brasileiro de construtora com cerca de 80% menos tempo [56]; caso internacional relatado pela DJI com 58% menos tempo e 41% menos custo (7 dias contra 12) [57]. *São casos; o ganho real depende da área e da vegetação, e em áreas pequenas pode não haver ganho [55].*
4. **Segurança.** Levantamento convencional expõe mais a equipe a riscos [58]; com o drone, ninguém precisa subir em pilha, andar na borda da cava ou na pista com máquinas. A ANM usa drones em barragens justamente onde o acesso é restrito [59].
5. **Histórico visual.** Ortofotos datadas viram prova do estado da obra, da lavra ou da área ambiental em cada data.
6. **Dados prontos para projeto.** Curvas, MDT e nuvem em formatos de CAD, SIG e BIM.

### 9.2 Riscos de contratar mal (seção "Antes de contratar um serviço de drone")
- **Ortofoto "bonita" sem controle**: pode estar deslocada; sem pontos de verificação, ninguém sabe o erro [38].
- **Curvas de nível em área com mata, geradas por fotogrametria**: representam o topo das árvores, não o terreno [46].
- **Operação irregular**: sem SISANT, seguro, piloto qualificado (prova obrigatória a partir de 2027) ou autorização no SARPAS, o voo descumpre normas da ANAC e do DECEA [4][7][11]; equipamento sem selo ANATEL não pode ser usado [15].
- **Aerolevantamento sem observar o Ministério da Defesa**: em licitações, a falta de inscrição pode inabilitar a empresa [29]; a regra exige inscrição e AAFA ou dispensa, e metadados no SisCLATEN [20][24]. Uma consultoria estima que só **1 em cada 6** empresas do ramo está inscrita no MD [25] (dado secundário, não verificado).
- **Drone usado para georreferenciamento INCRA** sem atender ao manual: a certificação pode ser recusada [38][63].
- **Sem ART e sem relatório**: impossível auditar o volume medido ou a acurácia.
- **Imagens com pessoas e propriedades de terceiros** divulgadas sem cuidado: risco de LGPD e de direito de imagem [30].

### 9.3 Diferenciais da M3T (só publicar após confirmação)
- Integração com a topografia da casa: pontos de controle com GNSS em SIRGAS2000 e estação total onde o drone não vê (levantamento híbrido, Serviço 5) [CONFIRMAR COM A M3T].
- Equipamentos (modelo de drone, RTK/PPK, LiDAR, câmera térmica/multiespectral): **não citar sem lista da M3T**.
- Registros: SISANT, ANATEL, seguro, pilotos aprovados na prova da ANAC, inscrição no MD (categoria): **[CONFIRMAR COM A M3T]**.
- Clientes exibidos (COPASA, CEMIG, CSN, TJMG, Toledo Mineração, Ster Engenharia, Ello Ambiental, Imobiliária São Bernardo; Fundação Renova como cliente histórico, extinta em 2025), sob "Empresas e instituições atendidas" (logos autorizados em 10/12/2026), sem afirmar que contrataram levantamento aéreo [CONFIRMAR COM A M3T].
- Localização na divisa MG–ES, perto da região de rochas ornamentais do noroeste capixaba [VERIFICAR atuação no ES].

> **Ética na publicidade.** Evitar "o drone mais preciso", "precisão milimétrica" (não é o caso da fotogrametria) e promessas de prazo. Preferir "acurácia comprovada por pontos de verificação e relatório".

---

## 10. Perguntas frequentes

**1. O que é levantamento aéreo com drone?**
É medir o terreno a partir de fotos (ou de laser) tiradas por um drone em voo planejado. O computador junta as fotos e gera um mapa em escala (ortofoto), o relevo (curvas de nível e modelo 3D) e permite calcular áreas e volumes. Para ter precisão, o voo é amarrado a pontos medidos no chão com GPS geodésico [39][41].

**2. Qual a precisão do drone?**
Depende do método. Com pontos de controle bem distribuídos, estudos brasileiros chegaram à Classe A do padrão oficial (PEC-PCD) na escala 1:1.000, com erros de alguns centímetros a pouco mais de 10 cm [34][36][37][39]. A precisão de cada trabalho é provada com pontos de verificação e informada no relatório.

**3. Drone substitui a topografia convencional?**
Não; complementa. O drone cobre áreas grandes com milhões de pontos. Os pontos de controle continuam sendo medidos com GNSS, e onde é preciso precisão pontual (cotas de esgoto, pisos, locação) a estação total e o nível são melhores [54].

**4. O drone enxerga o terreno embaixo da mata?**
As fotos, não: elas mostram o topo das árvores. O LiDAR (laser) consegue chegar ao solo por entre as folhas e é o indicado para áreas com vegetação densa [46].

**5. Serve para georreferenciamento no INCRA?**
Em geral, não sozinho. O INCRA exige precisão de 0,50 m nos limites artificiais, e os vértices de cerca e os marcos são medidos com GNSS conforme o manual do INCRA. O drone ajuda como base e em limites naturais, se atender ao manual [38][63][64].

**6. Precisa de autorização para voar?**
Sim. Em 2026 valem o RBAC 100 da ANAC (cadastro da aeronave, piloto qualificado, seguro), a ICA 100-40 do DECEA (pedido no SARPAS para cada voo), a homologação ANATEL do drone e do controle e, para aerolevantamento, as regras do Ministério da Defesa [4][11][15][20].

**7. O piloto precisa de prova?**
A partir de 1º de janeiro de 2027, todo piloto remoto (exceto de drones de até 250 g) precisa de aprovação no exame teórico da ANAC [7][8].

**8. Dá para medir volume de pilha de minério, brita ou areia?**
Sim. É uma das melhores aplicações: ninguém sobe na pilha, e as campanhas mensais são comparáveis. Um estudo em pedreira encontrou 0,6% de diferença em relação à topografia [51].

**9. Dá para medir a terraplenagem da minha obra?**
Sim. Compara-se o modelo do terreno antes e depois (ou com o projeto) e saem os volumes de corte e aterro, com mapas coloridos e planilha.

**10. Quanto tempo leva?**
O voo em si é rápido; o tempo total depende da área, das autorizações, da colocação dos pontos de controle e do processamento. O prazo é informado no orçamento. [CONFIRMAR COM A M3T prazos típicos]

**11. Quanto custa?**
Depende da área, do nível de detalhe, da vegetação, dos produtos pedidos e da distância. Envie a localização e o que você precisa pelo WhatsApp; o profissional da M3T responde com o orçamento.

**12. Pode voar com chuva ou vento?**
Não é recomendado: compromete a segurança e a qualidade das fotos. O voo é remarcado.

**13. E a privacidade dos vizinhos?**
O voo tem finalidade técnica e o planejamento evita captar pessoas. Imagens com pessoas identificáveis podem ser tratadas ou desfocadas antes de qualquer divulgação, seguindo os princípios da LGPD [30]. [CONFIRMAR COM A M3T a política adotada]

**14. Que arquivos eu recebo?**
O padrão de mercado é ortofoto (GeoTIFF, KMZ), curvas de nível e planta em DWG e PDF, modelo do terreno, nuvem de pontos e relatório técnico com ART. [CONFIRMAR COM A M3T formatos entregues]

---

## 11. SEO

> Volumes de busca **não medidos**. Validar no Google Keyword Planner ou no Search Console.

**Palavra-chave principal:** levantamento com drone em Mantena (variações: aerofotogrametria Mantena MG; mapeamento com drone Mantena)

**Secundárias:** levantamento aéreo; aerofotogrametria; mapeamento com drone; topografia com drone; ortofoto; ortomosaico; modelo digital de terreno; curvas de nível com drone; volumetria com drone; LiDAR com drone; aerolevantamento.

**Cauda longa (por intenção):**
- Local: "levantamento com drone Barra de São Francisco", "aerofotogrametria noroeste do Espírito Santo", "mapeamento com drone Governador Valadares", "drone topografia Vale do Rio Doce", "levantamento aéreo Mantenópolis".
- Transacional: "orçamento levantamento com drone", "empresa de aerofotogrametria com ART", "medição de pilha com drone", "medição de terraplenagem com drone", "levantamento planialtimétrico com drone".
- Informacional (blog): "qual a precisão do drone na topografia", "drone ou estação total", "LiDAR ou fotogrametria", "o que é ortofoto", "o que é GSD", "PEC-PCD classe A o que significa", "drone serve para georreferenciamento INCRA", "RBAC 100 o que muda", "prova da ANAC para piloto de drone 2027", "precisa de autorização do Ministério da Defesa para mapear com drone".
- Setorial: "volumetria de pilhas de minério drone", "drone para pedreira de granito", "levantamento aéreo de linha de transmissão", "mapeamento de APP com drone", "drone para loteamento".

**Title tag (≤ 60 caracteres):** `Levantamento Aéreo com Drone em Mantena-MG | M3T` (48)
Alternativa: `Aerofotogrametria e LiDAR com Drone | M3T Mantena-MG` (51)

**Meta description (≤ 155 caracteres):**
`Aerofotogrametria e LiDAR com drone: ortofoto, curvas de nível, MDT, volumes e 3D com pontos de controle e ART. M3T, Mantena-MG e divisa MG–ES.` (≈146)

**URL:** `/servicos/levantamento-aereo-drone` (coerente com a estrutura do relatório principal). Posts: `/blog/drone-ou-estacao-total`, `/blog/lidar-ou-fotogrametria`, `/blog/o-que-e-pec-pcd`, `/blog/rbac-100-drones-2026`, `/blog/volume-de-pilha-com-drone`.

**Estrutura de headings sugerida para a página:**
- H1: Levantamento aéreo com drone: o terreno inteiro, medido do alto
- H2: O que é aerofotogrametria e LiDAR com drone
- H2: Para que serve
  - H3: Mineração e pedreiras
  - H3: Obras e terraplenagem
  - H3: Loteamentos e prefeituras
  - H3: Agro e meio ambiente
  - H3: Energia e saneamento
- H2: Fotogrametria ou LiDAR?
- H2: Quando o drone não é a melhor opção
- H2: Como funciona: do planejamento ao relatório
- H2: Precisão comprovada (PEC-PCD)
- H2: O que você recebe
- H2: Voo dentro das regras (ANAC, DECEA, ANATEL, Ministério da Defesa)
- H2: Perguntas frequentes (com marcação `FAQPage`)
- H2: Solicite seu orçamento

**Dados estruturados:** `Service` (serviceType "Levantamento aéreo com drone / aerofotogrametria", provider → `ProfessionalService` M3T, `areaServed` com as cidades confirmadas), `FAQPage`, `BreadcrumbList`; `VideoObject` se houver vídeo real.

**Texto alternativo de imagens:** descrever a cena real. Ex.: "Piloto da M3T opera drone em obra de terraplenagem" (foto do folder, só se confirmada como da M3T); "Ortofoto de pedreira com curvas de nível sobrepostas" (só com material real e autorizado).

---

## 12. Conteúdo extra interessante

### 12.1 Curiosidades e dados que chamam atenção (com fonte)
- **Lei de 1971 para drones de 2026.** A definição legal de aerolevantamento é de um decreto-lei de **1971**, criado para aviões e satélites, e ainda vale para o drone que mapeia uma pedreira hoje [18][19].
- **Até 16 ecos por pulso.** O LiDAR DJI Zenmuse L3 registra até 16 retornos de um mesmo pulso laser e dispara até 2 milhões de pulsos por segundo [44]. É assim que ele "atravessa" a copa das árvores.
- **0,28 metro.** É o erro-limite da Classe A do PEC-PCD na escala 1:1.000 para 90% dos pontos [33].
- **Fotos 75% iguais.** Para o mapa funcionar, cada foto repete cerca de três quartos da anterior [41].
- **CEMIG tem 99 drones** inspecionando redes e linhas em Minas Gerais [61].
- **Rio Doce mapeado por laser.** A modelagem da cheia de 2020 usou um MDT de LiDAR aerotransportado, "considerado a melhor tecnologia existente atualmente" [49].
- **Só 1 em cada 6.** Estimativa de consultoria sobre empresas de drone inscritas no Ministério da Defesa [25] (dado secundário; usar com cautela).
- **Prova obrigatória em 2027.** A partir de 01/01/2027, piloto de drone sem aprovação no exame da ANAC descumpre o RBAC 100 [7].
- **Até os minidrones pedem autorização ao DECEA.** A ICA 100-40 de 2026 passou a exigir o SARPAS também para drones de até 250 g; houve petição pública contra a regra [12].

### 12.2 Ideias de posts (blog) e carrosséis
1. **"Drone ou estação total? Quando usar cada um"** (tabela da seção 3.9) [54][55].
2. **"Fotogrametria ou LiDAR: o drone vê embaixo da mata?"** (antes/depois MDS × MDT) [46].
3. **"O que é PEC-PCD e por que você deve exigir no relatório"** [31][33].
4. **"RBAC 100: o que mudou nas regras de drones em 2026"** (Aberta/Específica/Certificada) [1][4].
5. **"Prova da ANAC para piloto de drone: obrigatória a partir de 2027"** [7][8].
6. **"5 perguntas para fazer antes de contratar um serviço de drone"** (controle, verificação, ART, registros, LiDAR).
7. **"Como medimos uma pilha de brita sem subir nela"** (volumetria, 0,6%) [51].
8. **"O que é GSD e por que ele não é a precisão"** [42].
9. **"Drone para georreferenciamento no INCRA: pode ou não pode?"** [38][63][64].
10. **"Do alto da pedreira: drones nas rochas ornamentais do noroeste capixaba"** [62] [VERIFICAR com casos reais].
11. **Reels**: timelapse de voo, alvo de ponto de controle sendo medido, slider ortofoto antes/depois, nuvem LiDAR girando (só com material real da M3T).

### 12.3 Referências de mercado para uso interno (não publicar como dado da M3T)
- Fontes comerciais afirmam que drones de mapeamento atuais com RTK fazem ortofotos com GSD abaixo de 3 cm a 120 m e acurácia absoluta abaixo de 5 cm sem pontos de controle; são alegações de revendedor e não substituem pontos de verificação [VERIFICAR; fonte de varejo, não listada como referência].

---

## 13. Pendências a confirmar com a M3T

1. **Drones e sensores**: marcas e modelos; tem RTK/PPK? LiDAR? câmera térmica ou multiespectral? asa fixa? Só publicar o que for confirmado.
2. **Cadastro SISANT** de cada aeronave (números) e **homologação ANATEL** (drone e controle).
3. **Pilotos**: quem são; já fizeram a **prova teórica da ANAC** (obrigatória a partir de 01/01/2027)? Têm licença/habilitação para a categoria Específica, se operam fora da Aberta?
4. **Seguro** de responsabilidade civil contra terceiros (item 100.37): seguradora e vigência.
5. **Uso do SARPAS** e experiência com áreas próximas de aeródromos (há aeródromos na região? [VERIFICAR]).
6. **Ministério da Defesa**: a M3T é inscrita no SisCLATEN? Em qual categoria (A, B ou C)? Como trata AAFA, dispensa e metadados? Isso é decisivo para licitações [29].
7. **Responsável técnico** e ART para aerolevantamento (engenheiro agrimensor ou cartógrafo?).
8. **Método padrão**: quantos pontos de controle e de verificação usa; entrega relatório de acurácia com classe PEC-PCD?
9. **Softwares** de processamento e **formatos** entregues (GeoTIFF, KMZ, DWG, LAS, 3D).
10. **Serviços oferecidos de fato**: volumetria recorrente? inspeção térmica? NDVI? modelos 3D? vídeos institucionais?
11. **Cases publicáveis**: pedreiras e rochas ornamentais da região, obras de terraplenagem (a foto do folder é de obra da M3T? onde?), loteamentos, Rio Doce (com cuidado, Renova extinta).
12. **Política de privacidade de imagens** (LGPD): desfoque de pessoas e placas em material divulgado.
13. **Área de atendimento** e atuação no Espírito Santo.
14. **Fotos e vídeos reais** em alta resolução, com autorização de imagem e dos clientes.
15. **Prazos típicos** (sem preços no site).

**Pendências de pesquisa (não dependem da M3T):**
- Ler o texto oficial do **RBAC 100** (pergamum.anac.gov.br) e das **Resoluções 805 e 806**: itens 100.13, 100.37, 100.115, regras do SISANT e de identificação da aeronave.
- Ler a **ICA 100-40/2026**: prazos de antecedência no SARPAS por tipo de operação e regras para aerolevantamento.
- Ler na íntegra os arts. 14, 17, 20 e 38 da **Portaria GM-MD 3.703/2021** (MDLegis) e verificar se houve atualização após o RBAC 100.
- Confirmar as classes B, C e D do **PEC-PCD** na **ET-CQDG** (geoportal.eb.mil.br) e o texto oficial do **Decreto 89.817/1984**.
- ~~Ler o **Manual Técnico do INCRA (2ª ed.)** quanto aos métodos admitidos~~: **resolvido na revisão cruzada** pela ficha 02 (MTGIR lido na íntegra, seção 6.1): drone/aerofotogrametria gera vértice tipo V, com PEC-PCD e habilitação no MD.
- Confirmar se a **CEMIG** usa LiDAR em faixas de servidão.
- Liberar no ambiente os hosts `www.gov.br`, `pergamum.anac.gov.br`, `mdlegis.defesa.gov.br`, `geoportal.eb.mil.br` para leitura direta.

---

## Fontes

> Datas de acesso: **10/12/2026**. Nesta sessão **nenhuma página foi aberta diretamente** (hosts bloqueados); todas as fontes abaixo são **trecho** (resumo ou trecho devolvido pela busca, inclusive de PDFs oficiais indexados), salvo indicação "notas anteriores" (consultadas em 09/12/2026 e herdadas de `04_drones_lidar_laser_scanner.md`).

1. CNN Brasil — "Anac lança normas para flexibilizar operações com drones; veja o que muda". https://www.cnnbrasil.com.br/economia/macroeconomia/anac-lanca-normas-para-flexibilizar-operacoes-com-drones-veja-o-que-muda/ — acesso 09/12/2026 (notas anteriores) — **trecho**.
2. Aeroflap — "ANAC publica nova regulamentação para drones e adota modelo baseado em risco operacional". https://www.aeroflap.com.br/anac-publica-nova-regulamentacao-para-drones-e-adota-modelo-baseado-em-risco-operacional/ — acesso 09/12/2026 (notas anteriores) — **trecho**.
3. ANAC — "Anac apresenta novo regulamento de drones na maior feira do segmento na América Latina" (2026). https://www.gov.br/anac/pt-br/noticias/2026/anac-apresenta-novo-regulamento-de-drones-na-maior-feira-do-segmento-na-america-latina — acesso 10/12/2026 — **trecho**.
4. ANAC — RBAC nº 100, Emenda 00, "Requisitos gerais para aeronaves não tripuladas de uso civil". https://pergamum.anac.gov.br/arquivos/RBAC100EMD00.pdf ; https://www.anac.gov.br/assuntos/legislacao/legislacao-1/boletim-de-pessoal/2026/bps-v-21-no-24-15-a-19-06-2026/rbac-100-emd-00/visualizar_ato_normativo ; página "Pilotos": https://www.gov.br/anac/pt-br/assuntos/regulados/aviacao-geral/drones/pilotos — acesso 10/12/2026 — **trecho** (host bloqueado).
5. ANAC — Resolução nº 805, de 15/06/2026. https://pergamum.anac.gov.br/arquivos/RA2026-0805.pdf ; Legismap: https://legismap.com.br/leis-e-normas/resolucao-anac-n-805-de-15-06-2026 ; Atlas Público: https://atlaspublico.com.br/noticias/anac-aprova-rbac-100-e-atualiza-normas-para-drones-civis-57807 — acesso 10/12/2026 — **trecho**.
6. Resolução ANAC nº 806/2026 (até 250 g e aeromodelos): Atlas Público https://atlaspublico.com.br/noticias/anac-publica-resolucao-806-2026-que-regula-drones-de-ate-57806 ; Campo Grande News https://www.campograndenews.com.br/brasil/cidades/anac-dispensa-cadastro-para-drones-leves-mas-limita-voo-a-120-metros ; gov.br "Cadastrar drone básico" https://www.gov.br/pt-br/servicos/cadastrar-drone-basico — acesso 10/12/2026 — **trecho**.
7. Revista Sociedade Militar — "Drone de trabalho: prova teórica da ANAC até 31 de dezembro (RBAC 100)" (out/2026). https://www.sociedademilitar.com.br/2026/10/drone-trabalho-prova-teorica-da-anac-ate-31-de-dezembro-rbac-100-ltrj.html — acesso 10/12/2026 — **trecho**.
8. Pickdrones — "Prova da ANAC para drone: prazo termina em 31 de dezembro". https://pickdrones.com/pt/prova-teorica-anac-drone-prazo-31-dezembro/ ; Mundo Conectado https://www.mundoconectado.com.br/drones/brasil-cria-novas-regras-para-drones-e-exige-prova-de-piloto/ ; Olhar Digital https://olhardigital.com.br/2026/06/21/carros-e-tecnologia/quem-tem-drone-no-brasil-tera-de-seguir-novas-regras-veja-o-que-muda/ — acesso 10/12/2026 — **trecho** (secundárias).
9. Irlen Menezes — categorias Aberta, Específica e Certificada (RBAC 100). https://irlenmenezes.com.br/categoria-aberta-especifica-certificada-drone-rbac-100/ ; Aerocopilot https://www.aerocopilot.ia.br/guias/regulamentacao-drones-brasil — acesso 10/12/2026 — **trecho** (secundárias).
10. ANAC — Consulta pública "Operação de drones: inovação nos céus" (CP 09/2025; SISANT para Aberta e Específica) e quadro comparativo. https://www.gov.br/anac/pt-br/assuntos/regulados/aviacao-geral/drones/consulta-publica-operacao-de-drones-inovacao-nos-ceus-modernizacao-das-normas ; https://www.gov.br/anac/pt-br/acesso-a-informacao/participacao-social/consultas-publicas/consultas/2025/cp-09-2025/cp-09-2025-quadro-comparativo-do-rbac-no-100.pdf — acesso 10/12/2026 — **trecho**.
11. DECEA — ICA 100-40/2026 (Portaria 2.094/DNOR8, BCA 058), PDFs hospedados pelo Ministério da Defesa. https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40-publicada-port-2094-dnor8-18-03-2026-bca-058-30-03-2026.pdf ; https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40_18_03_2026_-01_07_2026-vigencia.pdf — acesso 10/12/2026 — **trecho**.
12. Irlen Menezes — "O que é a ICA 100-40…" https://irlenmenezes.com.br/o-que-e-a-ica-100-40-e-por-que-todo-piloto-precisa-saber/ ; Pickdrones — "ICA 100-40: DECEA exige autorização para todos os drones" https://pickdrones.com/pt/decea-ica-100-40-drones-2026/ ; petição https://pickdrones.com/pt/peticao-drones-sub-250g-decea-sarpas/ — acesso 10/12/2026 — **trecho** (secundárias).
13. Revista Cultivar — "Disciplina no ar: nova legislação para uso de drones no Brasil" (antecedência de 30 min no SARPAS). https://revistacultivar.com.br/artigos/disciplina-no-ar-nova-legislacao-para-uso-de-drones-no-brasil ; Senado (nota técnica) https://legis.senado.leg.br/sdleg-getter/documento/download/7f0ac2c4-b54e-4552-bd73-d9c14052e025 — acesso 10/12/2026 — **trecho**.
14. DECEA — ICA 100-48 (Regras UTM; Portaria 2.093/DNOR8). https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-48-publicada-port-2093-dnor8-18-03-2026-bca-058-30-03-2026.pdf — acesso 10/12/2026 — **trecho**.
15. gov.br — "Homologar produtos de telecomunicações (Anatel)". https://www.gov.br/pt-br/servicos/homologar-produtos-de-telecomunicacoes-anatel — acesso 09/12/2026 (notas anteriores) — **trecho**.
16. Mundo Conectado — "Homologação de drone no Brasil (2026)". https://www.mundoconectado.com.br/drones/homologacao-drone-brasil-2026/ — acesso 10/12/2026 — **trecho**.
17. Teletime — "Anatel adota novos procedimentos para a certificação de drones" (01/02/2024). https://teletime.com.br/01/02/2024/anatel-adota-novos-procedimentos-para-a-certificacao-de-drones/ — acesso 10/12/2026 — **trecho**.
18. Decreto-Lei nº 1.177, de 21/06/1971 (aerolevantamentos). Senado: https://legis.senado.leg.br/norma/524975/publicacao/15643963 ; Câmara: https://www2.camara.leg.br/legin/fed/declei/1970-1979/decreto-lei-1177-21-junho-1971-375362-publicacaooriginal-1-pe.html — acesso 10/12/2026 — **trecho**.
19. Decreto nº 2.278, de 17/07/1997. Planalto: https://planalto.gov.br/ccivil_03/decreto/D2278.htm ; Câmara: https://www2.camara.leg.br/legin/fed/decret/1997/decreto-2278-17-julho-1997-445084-publicacaooriginal-1-pe.html — acesso 10/12/2026 — **trecho**.
20. Portaria GM-MD nº 3.703/2021. MDLegis: https://mdlegis.defesa.gov.br/norma_html/?NUM=3703&ANO=2021&SER=A ; PDF: https://www.gov.br/defesa/pt-br/arquivos/ajuste-01/cartografia/divcar/legislacao/portaria3703_aerolevantamento_sei_06_09_2021.pdf — acesso 10/12/2026 — **trecho** (host bloqueado).
21. gov.br — "Inscrever entidades executantes de aerolevantamento junto ao MD (SisCLATEN)" e carta de serviço; página de aerolevantamento do MD. https://www.gov.br/pt-br/servicos/inscrever-entidades-executantes-de-aerolevantamento-junto-ao-md-sisclaten ; https://www.gov.br/defesa/pt-br/carta-de-servico/inscrever-entidades-executantes-de-aerolevantamento-sisclaten ; https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento — acesso 10/12/2026 — **trecho**.
22. gov.br — "Obter autorização para realizar aerolevantamentos". https://www.gov.br/pt-br/servicos/obter-autorizacao-para-realizar-aerolevantamentos — acesso 10/12/2026 — **trecho**.
23. Ministério da Defesa — Compêndio de Referências para Aerolevantamento, v9 (out/2021). https://www.gov.br/defesa/pt-br/arquivos/ajuste-01/cartografia/divcar/2021/links-uteis/compendio-de-referencias-para-aerolevantamento_v9_01-out-21.pdf — acesso 10/12/2026 — **trecho**.
24. AGEHAB-GO — Pregão eletrônico 2025.002 (AAFA ou dispensa do art. 38 e metadados no SisCLATEN). https://static.agehab.go.gov.br/cpl/pregao.eletronico/2025.002/2025.002.p.020.pdf — acesso 10/12/2026 — **trecho**.
25. Irlen Menezes — "Aerolevantamento com drone precisa de inscrição no Ministério da Defesa? Só 1 em cada 6 empresas…" (2026); "Drone classe 1, 2 e 3 acabou?" https://irlenmenezes.com.br/aerolevantamento-drone-inscricao-ministerio-da-defesa-2026/ ; https://irlenmenezes.com.br/drone-classe-1-2-3-acabou-rbac-100-substituiu-rbac-e-94-2026/ — acesso 10/12/2026 — **trecho** (secundária).
26. Direto Legaliza — "Autorização para realização de aerolevantamentos no Brasil" (art. 17). https://diretolegaliza.com/autorizacao-aerolevantamento-sisclaten/ — acesso 10/12/2026 — **trecho** (secundária comercial).
27. Ministério da Defesa — Portaria 3.648 (inscrição *ex officio*, DOU 06/07/2026) e relação de empresas de aerolevantamento categoria C (31/07/2026). https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/portaria3-648_inscricaoex-oficcio_aerolevantamento_dou-2-_06_07_2026.pdf ; https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/relacao-de-empresas-de-aerolevantamento-categoria-c-31_07_2026.pdf — acesso 10/12/2026 — **trecho**.
28. SPU/MGI — "Legislação, Pilotagem e Aerolevantamento" (operação com drones na gestão do patrimônio da União; art. 14). https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao/fiscalizacao/operacao-com-drones-na-gestao-do-patrimonio-da-uniao.pdf — acesso 10/12/2026 — **trecho**.
29. Editais e impugnações sobre inscrição "Categoria A": Pref. São Paulo (DO), Porto do Itaqui (2022), CIS Grão Mogol (2025). https://www.portodoitaqui.com.br/public/_files/arquivos/DECIS%C3%83O%20IMPUGNA%C3%87%C3%83O%20EDITAL%20LRE%20ELETR%C3%94NICA%20005%202022%20-%20escaneamento%203D_64417757cf246.pdf ; https://cisgraomogol.mg.gov.br/wp-content/uploads/2025/11/8-CONTRARRAZOES-RECURSO-CIS-GM.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
30. LGPD e drones: Lex Legal "Quando o céu vigia demais…" https://lexlegal.com.br/?p=30630 ; Convergência Digital "Os drones estão prontos para a LGPD?" https://convergenciadigital.com.br/opiniao/os-drones-esto-prontos-para-a-lei-geral-de-proteo-de-dados ; AEPD (Espanha), guia de drones https://www.aepd.es/documento/guia-drones-en.pdf — acesso 10/12/2026 — **trecho** (secundárias; nenhuma da ANPD).
31. Decreto nº 89.817, de 20/06/1984 (PEC). Planalto: https://www.planalto.gov.br/ccivil_03/decreto/1980-1989/D89817.htm ; Câmara: https://www2.camara.leg.br/legin/fed/decret/1980-1987/decreto-89817-20-junho-1984-439814-publicacaooriginal-1-pe.html ; cópia Geoportal EB: https://geoportal.eb.mil.br/portal/images/Documentos/2024/D89817.pdf — acesso 10/12/2026 — **trecho**.
32. DSG/Exército — ET-CQDG (Especificação Técnica para Controle de Qualidade de Dados Geoespaciais). https://geoportal.eb.mil.br/portal/images/Documentos/2024/ETCQDG.pdf — acesso 10/12/2026 — **trecho** (host bloqueado; tabelas não extraídas).
33. Tabela PEC-PCD reproduzida em trabalhos acadêmicos: UTFPR (Ramalho, procedimentos com sensores imageadores em VANT) https://repositorio.utfpr.edu.br/jspui/bitstream/1/30308/1/procedimentosmetodologicossensoresimageadores.pdf ; UFU (ortofoto) https://repositorio.ufu.br/server/api/core/bitstreams/1de639b0-63b7-453f-aa16-c649472c06e5/content ; ResearchGate (acurácia planimétrica RPA) https://www.researchgate.net/publication/332666389 ; ET-ADGV 2ª ed. (cópia UFPR) https://docs.ufpr.br/~deni_ern/CD2020/A1/ET_ADGV_2a_Edicao_2016_Textual_Anexo_A_Assinado.pdf — acesso 10/12/2026 — **trecho**.
34. Acurácia altimétrica de MDE de VANT (PEC-PCD 0,27 / 1/6; Classe A em 1:1.000; caso costeiro não acurado): Caminhos de Geografia/UFU https://seer.ufu.br/index.php/caminhosdegeografia/article/download/48071/28325/220829 ; https://seer.ufu.br/index.php/caminhosdegeografia/article/download/42221/26614 — acesso 10/12/2026 — **trecho**.
35. UFRB — TCC "Avaliação da acurácia altimétrica de mapeamento topográfico usando VANT" (Pedreira, W. J. P., 2017). https://www2.ufrb.edu.br/bcet/components/com_chronoforms5/chronoforms/uploads/tcc/20190423153959_2017.1_-_TCC_Wllace_John_Pereira_Pedreira_-_Avaliao_da_Acurcia_Altimtrica_de_Mapeamento_Topogrfico_Usando_Vant.pdf — acesso 10/12/2026 — **trecho**.
36. IFES — TCC "Avaliação da qualidade e precisão posicional de ortofotos". https://repositorio.ifes.edu.br/xmlui/bitstream/handle/123456789/5692/TCC_Avalia%C3%A7%C3%A3o_Qualidade_Precis%C3%A3o_Posicional_Ortofotos.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
37. Confins — estudo com UAS de baixo custo na Amazônia. https://journals.openedition.org/confins/62062 — acesso 09/12/2026 (notas anteriores) — **trecho**.
38. ResearchGate — "Acurácia planimétrica de ortomosaico produzida com imagens obtidas por aeronave remotamente pilotada". https://www.researchgate.net/publication/376336568 — acesso 09/12/2026 (notas anteriores) — **trecho**.
39. Geografares/OpenEdition — drone com PPK e 20 pontos de checagem. https://journals.openedition.org/geografares/4002 — acesso 09/12/2026 (notas anteriores) — **trecho**.
40. Redalyc — "New methodology … single GCP". https://www.redalyc.org/journal/6953/695375056051/ — acesso 09/12/2026 (notas anteriores) — **trecho**.
41. Pix4D — recomendações de sobreposição (75% frontal / 60% lateral; 80% agrícola; 85% floresta). https://support.pix4d.com/hc/en-us/articles/202557459 ; https://support.pix4d.com/hc/best-practices-for-image-acquisition-and-photogrammetry — acesso 10/12/2026 — **trecho**.
42. Intel — "Compute flight height for ground sampling distance" (fórmula do GSD). https://intel.com/content/www/us/en/support/articles/000028551/drones/drone-software.html — acesso 10/12/2026 — **trecho**.
43. DJI Enterprise — Zenmuse L2. https://enterprise.dji.com/pt-br/zenmuse-l2 ; brochura PT (Embratop) https://www.embratop.com.br/wp-content/uploads/2023/11/Brochura-Zenmuse-L2-em-Portugues.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
44. DJI Enterprise — Zenmuse L3 (especificações e lançamento, 04/11/2025). https://enterprise.dji.com/zenmuse-l3/specs ; https://enterprise-insights.dji.com/blog/dji-zenmuse-l3-officially-released ; https://www.dji.com/enterprise/news/detail/zenmuse-l3-release — acesso 10/12/2026 — **trecho**.
45. Fundação Renova — sobrevoos com drones em áreas de recuperação de afluentes. https://fundacaorenova.org/en/news/overflying-drones-ensures-image-recording-of-tributary-recovery-areas — acesso 09/12/2026 (notas anteriores) — **trecho**.
46. UFCA — comparação entre fotogrametria e LiDAR com drone para MDT (Juazeiro do Norte-CE; Matrice 300 RTK + Zenmuse L1). https://repositorio.ufca.edu.br/bitstreams/7ba114c3-782c-4314-8bac-79f02c9b1706/download — acesso 10/12/2026 — **trecho**.
47. *(reservado)*
48. INPA — *Acta Amazonica*: densidade de pulsos LiDAR e qualidade do MDT em floresta. https://acta.inpa.gov.br/fasciculos/48-4/PDF/AA-2018-0013.pdf — acesso 10/12/2026 — **trecho**.
49. MPF/Lactec — Caso Samarco, Tomo I, contextualização parte 2 (MDT LiDAR do Rio Doce). https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
50. COBRAC 2018/UFSC — comparação estação total, laser scanner e drone. https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10750/9186/39710 — acesso 10/12/2026 — **trecho**.
51. IFG — TCC "Avaliação da precisão de levantamentos aerofotogramétricos para cubagem de pilha de filler" (pedreira Araguaia; 0,6%). https://repositorio.ifg.edu.br/bitstream/prefix/812/1/tcc_%20Antonio%20Carlos%20Vieira_Arthur%20Rodrigues.pdf — acesso 10/12/2026 — **trecho**.
52. IF Sul de Minas (Inconfidentes) — TCC de Doná e Melo, volumetria de pilhas de areia por drone × laser scanner (4,2%). https://portal.ifs.ifsuldeminas.edu.br/arquivos/paginas/menu_institucional/departamentos/Biblioteca/tcc/Gabriel_Guidi_Don%C3%A1_Jo%C3%A3o_Luiz_Trindade_Melo.pdf — acesso 10/12/2026 — **trecho**.
53. UFPE — Dissertação de Silas L. D. Vasconcelos (pedreira; aéreo × convencional). https://repositorio.ufpe.br/jspui/bitstream/123456789/39004/1/DISSERTA%c3%87%c3%83O%20Silas%20Leonardo%20Dias%20Vasconcelos.pdf — acesso 10/12/2026 — **trecho**.
54. Mackenzie/LabGeo — "Levantamentos topográficos utilizando drones e GNSS" (2021). https://www.mackenzie.br:443/fileadmin/ARQUIVOS/Public/1-mackenzie/universidade/laboratorios/labgeo/2021/ARTIGO_-LEVANTAMENTOS_TOPOGR%C3%81FICOS_UTILIZANDO_DRONES_E_GNSS.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
55. CONTECC 2021/Confea — "Comparação do desempenho de levantamentos topográficos planimétricos realizados sob o uso de VANT e estação total". https://confea.org.br/midias/uploads-imce/Contecc2021/Civil/COMPARA%C3%87%C3%83O%20DO%20DESEMPENHO%20DE%20LEVANTAMENTOS%20TOPOGR%C3%81FICOS%20PLANIM%C3%89TRICOS%20REALIZADOS%20SOB%20O%20USO%20DE%20VANT%20E%20ESTA%C3%87%C3%83O%20TOTAL.pdf — acesso 09/12/2026 (notas anteriores) — **trecho**.
56. Diário do Comércio (MG) — "Drones aceleram obras e reduzem em até 80% o tempo de levantamentos na construção civil" (caso Direcional). https://diariodocomercio.com.br/negocios/drones-construcao-civil-reducao-custos/ — acesso 10/12/2026 — **trecho**.
57. DJI Enterprise Insights — "¿Puede la fotogrametría con drones sustituir a la topografía terrestre clásica?" (caso: 58% menos tempo, 41% menos custo). https://enterprise-insights.dji.com/es/blog/fotogrametría-con-drones-para-topografía-terrestre — acesso 10/12/2026 — **trecho** (fonte de fabricante).
58. IFPB — TCC de Roniélisson R. Pereira (drone × convencional: tempo, custo, risco). https://repositorio.ifpb.edu.br/jspui/bitstream/177683/5039/1/TCC%20Roni%c3%a9lisson%20Rodrigues%20Pereira.pdf — acesso 10/12/2026 — **trecho**.
59. ANM — "Fiscalização de barragens com drone". https://www.gov.br/anm/pt-br/assuntos/noticias/fiscalizacao-de-barragens-com-drone — acesso 09/12/2026 (notas anteriores) — **trecho**.
60. ANM — "Nova resolução reforça segurança de barragens no país" (Res. 220/2025). https://www.gov.br/anm/pt-br/assuntos/noticias/nova-resolucao-reforca-seguranca-de-barragens-no-pais — acesso 09/12/2026 (notas anteriores) — **trecho**.
61. Agência Minas — CEMIG realiza inspeções na rede elétrica com drones (99 drones, jan/2026). https://www.agenciaminas.mg.gov.br/noticia/cemig-realiza-inspecoes-na-rede-eletrica-com-drones-em-todo-estado/ — acesso 10/12/2026 — **trecho**.
62. UNIPAMPA — Dissertação de Daniel Vale (2018), reavaliação de reserva de granito ornamental, Córrego Água Preta, Nova Venécia-ES (drone para MDT). https://dspace.unipampa.edu.br/bitstream/riu/3496/1/Daniel%20Vale%202018%20Disserta%c3%a7%c3%a3o.pdf — acesso 10/12/2026 — **trecho**.
63. INCRA — Manual Técnico para Georreferenciamento de Imóveis Rurais, 2ª ed. (Portaria 2.502/2022): Notícias Agrícolas https://www.noticiasagricolas.com.br/noticia/336964 ; página de certificação https://www.gov.br/incra/pt-br/assuntos/governanca-fundiaria/certificacao-imoveis ; UnB (limites naturais por sensoriamento remoto) https://repositorio.unb.br/bitstream/10482/34737/1/2018_WillemWilydePaulaBarbosa.pdf — acesso 10/12/2026 — **trecho**.
64. MundoGEO — "Incra apresenta 3ª edição da norma de georreferenciamento" (precisões 0,50 m / 3,00 m / 7,50 m). https://mundogeo.com/2013/08/26/incra-apresenta-3%C2%AA-edicao-da-norma-de-georreferenciamento/ — acesso 09/12/2026 (relatório principal) — **trecho**.
