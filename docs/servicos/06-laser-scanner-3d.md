# Serviço 6 — Laser Scanner 3D

> **Ficha de conhecimento para o site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG).** Versão de 10/12/2026.
> Construída sobre `reports/Base de conhecimento M3T topografia.md` (seção 8, "Laser scanner 3D") e as notas `04_drones_lidar_laser_scanner.md`, com pesquisa nova para fechar as lacunas: princípios de medição, tipos de scanner, especificações de fabricantes, acurácias obtidas em estudos, BIM no Brasil, normas e casos por setor. É coerente com `docs/servicos/01-topografia.md`.
>
> **Como ler.** Os números entre colchetes [n] remetem à lista de **Fontes** no fim do arquivo. **[VERIFICAR]** marca o que não foi conferido na fonte primária ou tem divergência entre fontes. **[CONFIRMAR COM A M3T]** marca dado da empresa que só ela pode dar. Nada aqui afirma equipamento, software, equipe, número de obras, prazo ou preço da M3T. A foto do folder mostra um scanner terrestre da linha **RIEGL VZ** (com antena GNSS e refletor) ao lado de uma estrutura de barragem ou usina. Que a M3T possui esse equipamento e qual é o modelo exato **não está confirmado**.
>
> **Limitação de rede nesta sessão.** Os sites dos fabricantes (riegl.com, rieglusa.com, leica-geosystems.com, faro.com, trimble.com, dji.com), gov.br, planalto.gov.br, câmara, ABNT/normas.com.br, ISO, ASTM e os portais acadêmicos (exceto scielo.br) estavam **bloqueados**. Quase todas as especificações vêm de **trechos de busca** de fichas técnicas oficiais, sinalizados na lista de fontes. Só o PDF de seminário hospedado em `mundogeo.com` [72] foi lido na íntegra. **Antes de publicar qualquer número de fabricante, conferir a ficha técnica atual.**

---

## Checklist de estudo

- [x] **Conceito e texto atual da M3T**: texto mantido e aprofundado (nuvem de pontos, registro, georreferenciamento).
- [x] **Princípios de medição (tempo de voo × diferença de fase)**: diferenças de alcance, velocidade e ruído, com fontes técnicas [25][26][27][76].
- [x] **Digitalização de forma de onda (waveform / multi-alvo)**: processamento online de ecos da linha RIEGL VZ e resolução multi-alvo de cerca de 0,8 m [4][8].
- [x] **Tipos: TLS, MLS, SLAM portátil/mochila, LiDAR aéreo/drone**: o que é, uso e entregável de cada um, com especificações de referência [9][17][19][22][24].
- [x] **Registro e georreferenciamento**: alvos, nuvem a nuvem, GNSS sobre o scanner, rede de controle. Exigência da NBR 13133:2021 por fonte secundária [43][71].
- [x] **Especificações de fabricantes**: RIEGL VZ-400i e VZ-600i, Leica RTC360 e ScanStation P50, FARO Focus, Trimble X7 e X9. Todas por **trechos**; há divergências anotadas [1]–[18].
- [x] **Acurácias reais obtidas (estudos brasileiros)**: < 6 mm com alvos e estação total [67]; diferenças de 2,2 a 2,8 cm entre métodos [66]; classe A em 1:50 com RIEGL VZ-400 [68]; volume de pilha 1,73% diferente da topografia convencional [72].
- [x] **Entregáveis e formatos**: E57 (ASTM E2807) [31][32], LAS, RCP, malhas, ortoimagens, plantas, cortes, fachadas, Scan-to-BIM, mapas de desvio, volumetria, gêmeo digital, tour 360°.
- [x] **LOD/LOI e precisão de modelagem**: BIMForum LOD Spec 2025 [33]; USIBD LOA v3.1 (sem a tabela numérica) [34].
- [x] **BIM no Brasil**: Decreto 10.306/2020 (fases 2021, 2024 e 2028) [35][36][39]; Decreto 11.888/2024 [37][38]; Lei 14.133/2021, art. 19, § 3º [38][40]; NBR ISO 19650 [42]; NBR 15965 [41]. Nada lido na fonte primária (Planalto bloqueado).
- [x] **Barragens: Lei 12.334/2010 alterada pela Lei 14.066/2020** (Plano de Segurança, inspeções, revisão periódica) [44]; Res. ANM 220/2025 [45]. A lei **não cita laser scanner**: ele é ferramenta de monitoramento, não exigência.
- [x] **Casos por setor**: barragens e usinas (UHE Mauá, Itaipu, Paulo Afonso IV) [46][47][48][50]; túneis [52][53]; pontes (NBR 9452:2023) [55][56]; patrimônio (Notre-Dame, IPHAN/UFRGS, Museu Paulista) [57][59][61]; perícia (PF, PCMG) [62][63][64]; tanques (ISO 7507-4) [65]; pilhas [72].
- [x] **Argumentos de valor com números**: retrabalho (5% a 35% do custo, faixa ampla) [70]; caso de fornecedor com 36% menos retrabalho [69]; medição sem acesso [72].
- [x] **Limitações**: superfícies escuras, espelhadas, vidro, translúcidas, ângulo de incidência e oclusões [27][28][29][30].
- [ ] **Efeito de chuva e superfície molhada**: não foi encontrada fonte quantitativa. Texto genérico marcado [VERIFICAR].
- [ ] **Tamanho típico de arquivos (GB por varredura ou projeto)**: sem fonte. Não publicar números.
- [ ] **Tabela numérica do USIBD LOA (LOA10 a LOA50)**: o PDF oficial não foi lido [34].
- [ ] **Texto literal da NBR 13133:2021 sobre laser scanner** (número do item): só há resumo secundário [43][71].
- [ ] **Se o Decreto 11.888/2024 alterou os prazos do 10.306/2020**: fontes secundárias dizem que o 10.306 segue em vigor [39]. Texto oficial não lido [VERIFICAR].
- [ ] **Caso brasileiro publicado de laser scanner em siderurgia (CSN) ou na COPASA/CEMIG**: não encontrado. Não afirmar.
- [ ] **Equipamento, software, formatos e trabalhos da M3T**: só a empresa pode informar (ver seção 13).

---

## 1. Resumo para o site

**Sugestão de H1:** Laser Scanner 3D: a realidade medida em milhões de pontos

**Subtítulo:** Escaneamento a laser terrestre para as built, Scan-to-BIM, monitoramento de estruturas, volumes e patrimônio, com nuvem de pontos georreferenciada no SIRGAS2000 e responsável técnico. [CONFIRMAR COM A M3T os serviços efetivamente oferecidos e o equipamento]

**Parágrafo de abertura (cerca de 80 palavras):**
> O laser scanner 3D mede, sem tocar, milhões de pontos de uma estrutura, de um terreno ou de uma instalação, e entrega uma "cópia digital" fiel do que existe: a nuvem de pontos. A partir dela produzimos plantas, cortes e fachadas as built, modelos BIM, cálculos de volume e comparações entre o projeto e o executado. Barragens, usinas, plantas industriais, fachadas e edificações históricas são medidas com segurança, sem parar a operação e sem expor a equipe a riscos. Acurácia declarada no relatório, decisão segura.

*(Antes de publicar, confirmar com a M3T o equipamento, os entregáveis oferecidos e se todo trabalho sai georreferenciado e com ART.)*

**3 bullets de benefício:**
- **Medir o que não se alcança.** Taludes, paramentos de barragem, coberturas, tubulações em altura e áreas de risco são medidos a distância, sem andaime e sem acesso de pessoas [72].
- **Projeto que encaixa na obra.** As built com precisão milimétrica (fichas de fabricante falam em 2 a 6 mm, conforme modelo e distância) reduz incompatibilidades e retrabalho em reformas, ampliações e retrofit [2][9][17][70].
- **Um registro completo e permanente.** A nuvem guarda tudo o que foi visto. Novas medidas podem ser tiradas no escritório sem voltar a campo, e campanhas repetidas mostram deformações ao longo do tempo [46].

**CTA:** "Fale com a M3T pelo WhatsApp. Envie a localização, fotos da estrutura ou da área e diga o que você precisa receber (planta, modelo BIM, volume ou monitoramento)." (Botão: **Solicitar orçamento**.)

---

## 2. O que é (aprofundado)

### 2.1 Definição
**Texto atual da M3T, mantido:** "O escaneamento a laser 3D é uma tecnologia avançada que captura digitalmente a forma e os contornos de objetos físicos usando luz laser. Ele gera uma nuvem de pontos altamente precisa, permitindo a criação de modelos tridimensionais detalhados." Está correto. O que falta dizer ao cliente:

1. **Cada ponto é uma medição.** O scanner emite um feixe laser, mede a distância até a superfície e registra os ângulos horizontal e vertical do feixe. Com distância e dois ângulos, calcula a coordenada X, Y, Z do ponto. Ao girar, repete isso centenas de milhares a milhões de vezes por segundo [4][9][18].
2. **Além da posição, cada ponto tem intensidade** (quanto do sinal voltou) e, com a câmera embutida, **cor real** (RGB) [16][31].
3. **Uma estação não basta.** O laser só "vê" o que está em linha reta. Por isso fazem-se várias estações de varredura, que depois são **registradas** (unidas) num só sistema de coordenadas [27].
4. **Georreferenciamento.** A nuvem registrada é amarrada a pontos de controle medidos com GNSS ou estação total, no referencial oficial (SIRGAS2000). A NBR 13133:2021 recomenda o laser scanner para levantamento de detalhes **desde que apoiado em pontos implantados com GNSS ou de poligonal** [43][71].
5. **Resultado.** Uma **nuvem de pontos**: um modelo 3D "fotográfico" e mensurável, base para todos os outros produtos (seção 7).

### 2.2 Como o scanner mede a distância: tempo de voo × diferença de fase
- **Tempo de voo (pulso, *time-of-flight*).** O scanner dispara um pulso curto e mede o tempo que ele leva para ir e voltar. Distância = velocidade da luz × tempo ÷ 2. É o princípio dos scanners de **longo alcance** (centenas de metros a quilômetros), como a linha RIEGL VZ [4][25][26].
- **Diferença de fase (*phase-shift*).** O scanner emite um laser contínuo modulado e compara a fase do sinal que volta com a do sinal emitido. Historicamente era o mais rápido e mais preciso a curta distância, mas tem um "intervalo de ambiguidade" que limita o alcance (fonte de 2013: em geral < 80 m ou 120 m) [25][26]. A FARO, por exemplo, publica um "unambiguity interval" de 614 m para o Focus Premium Max [14] [VERIFICAR].
- **Na prática, em 2026, a fronteira ficou menos nítida.** Scanners de pulso já passam de 1 milhão de medições por segundo (Trimble X9, até 1.000 kHz) [18], e a escolha se faz mais pela ficha técnica (alcance, ruído, velocidade, câmera, robustez) do que pelo princípio. As fontes divergem sobre qual princípio é "mais preciso". Leitura justa: fase tende a levar vantagem em ruído a curta distância, e tempo de voo em alcance [25][26][27].

### 2.3 Forma de onda (*waveform*) e múltiplos retornos
Um pulso laser pode bater em vários alvos no caminho (folhas, grade, cabo e, atrás deles, a parede ou o solo). Scanners com **digitalização de eco e processamento de forma de onda** analisam o formato do sinal de retorno e separam esses ecos. A RIEGL faz esse processamento **em tempo real** na linha VZ, e a distância mínima para separar dois alvos consecutivos é de cerca de **0,8 m** [8]. O catálogo do VZ-400i chama isso de "base para alta capacidade de penetração" [4]. Em linguagem simples: em áreas com vegetação, o scanner "enxerga" o terreno entre as folhas melhor do que um scanner de retorno único. Não substitui a limpeza da área quando se precisa do terreno sob mata fechada.

### 2.4 Precisão, acurácia e resolução: conceitos que o cliente confunde
- **Precisão (ruído):** quanto as medições repetidas do mesmo ponto concordam entre si. A RIEGL publica para o VZ-400i "precisão de 3 mm" [3].
- **Acurácia:** quanto a medição se aproxima do valor verdadeiro. A RIEGL publica "acurácia de 5 mm" para a distância do VZ-400i [3].
- **Acurácia 3D do ponto:** soma o erro de distância e o de ângulo e por isso **cresce com a distância**. Exemplo: Leica RTC360, 1,9 mm a 10 m, 2,9 mm a 20 m e 5,3 mm a 40 m [9]. Trimble X7, 2,4 mm a 10 m, 3,5 mm a 20 m e 6,0 mm a 40 m [17].
- **Acurácia do projeto (o que o cliente recebe):** depende também do registro, do georreferenciamento e da modelagem. Uma nuvem medida com 2 mm pode virar um modelo com tolerância de centímetros, se for isso que o objetivo pede. O USIBD lembra que a acurácia "na captura" pode ser diferente da acurácia "depois do processamento" [34].
- **Resolução (densidade):** o espaçamento entre pontos. Define o menor detalhe visível, não a acurácia.

> **Mensagem para o site:** "Milimétrico" é verdade para o equipamento a curta distância. Para o produto final, o correto é dizer "acurácia compatível com a finalidade, declarada no relatório técnico".

---

## 3. Quando o cliente precisa

> Situações concretas por perfil. As obrigações legais citadas têm fonte. O restante é prática de mercado. Os logos de clientes (uso autorizado em 10/12/2026) indicam apenas "empresas e instituições atendidas": **não afirmar que algum deles contratou laser scanner da M3T** [CONFIRMAR COM A M3T].

### 3.1 Concessionária de energia e dono de usina (ex.: CEMIG; PCHs e UHEs)
- **As built de casa de força, tomada d'água, vertedouro e subestação** para modernização. Exemplo real: a **Itaipu concluiu em maio de 2023** o escaneamento 3D de grande parte da usina (casa de força, barragem e vertedouro), como base dos projetos executivos da modernização [50].
- **Scan-to-BIM de usinas antigas sem projeto atualizado.** Uma dissertação da USP (2024) propõe diretrizes de digitalização Scan-to-BIM de hidrelétricas e cita a UHE **Paulo Afonso IV** (BA) como pioneira [48]. Um TCC da UFU trata da falta de as built em barragens antigas, com o caso da UHE **Mascarenhas de Moraes** (1957) [49].
- **Monitoramento de deformação do paramento** (face de jusante), comparando campanhas (ver 3.2).

### 3.2 Barragens (hidrelétricas, saneamento, rejeito) e segurança de barragens
- A Lei 12.334/2010 (PNSB), alterada pela **Lei 14.066/2020**, exige do empreendedor um **Plano de Segurança da Barragem** com roteiros de **inspeção e monitoramento**, relatórios de inspeção regular e especial e **revisões periódicas de segurança**. Desde 2020, o plano deve identificar as estruturas e os **equipamentos de monitoramento** da barragem [44].
- A lei **não exige laser scanner**. Ele entra como **ferramenta** de inspeção e monitoramento geométrico, complementar à instrumentação (marcos, piezômetros, inclinômetros).
- **Evidência brasileira:** pesquisadores da UFPR monitoraram a **face de jusante da UHE Mauá** (rio Tibagi, PR) com laser scanner terrestre em duas épocas (antes e depois do enchimento), integrando as nuvens a levantamento com estação total, e compararam com técnicas tradicionais [46][47]. Outro estudo do grupo planejou a rede de monitoramento a partir de um modelo 3D da barragem [46]. Os autores lembram que **detectar deslocamento não significa, por si só, risco** à segurança [47].
- **Mineração:** a Res. ANM 220/2025, publicada em 16/10/2025 (implementação em 2 anos), substitui a Res. 95/2022, que fica **revogada a partir de 02/08/2027** [45]. Não foi verificado se ela cita laser scanner [VERIFICAR].

### 3.3 Indústria, siderurgia e mineração (perfil CSN, Toledo Mineração)
- **As built de plantas industriais e tubulações** para ampliação, troca de equipamento e detecção de interferências antes da obra.
- **Volumetria de pilhas e estoques**, inclusive em galpões onde o drone não voa. Exemplo de seminário (2011, distribuidor RIEGL): volume de pilha por laser scanner 1,73% diferente do volume por topografia convencional (124.351 × 122.234 m³), diferença equivalente a cerca de 5.292 t com densidade 2,5 [72]. É material de fornecedor: usar como ilustração, não como prova.
- **Cava, taludes e minas subterrâneas**: o mesmo material cita cava, barragem de rejeito, monitoramento de taludes e minas subterrâneas [72].
- **Tanques e silos**: arqueação (calibração volumétrica) de tanques verticais por medição eletro-óptica interna é normalizada pela **ISO 7507-4:2010** (tanques com diâmetro > 5 m); o equivalente API é o **MPMS Cap. 2.2D** [65]. Arqueação com fins metrológicos legais no Brasil tem regras do Inmetro [VERIFICAR antes de oferecer].
- Não há caso público de laser scanner na CSN localizado nesta pesquisa. **Não afirmar.**

### 3.4 Saneamento (ex.: COPASA) e prefeituras
- As built de **ETAs, ETEs, reservatórios e estações elevatórias** para reforma e ampliação, com modelo BIM.
- Base para **obras públicas em BIM**: a Lei 14.133/2021, art. 19, § 3º, manda adotar preferencialmente o BIM nas licitações de obras e serviços de engenharia quando adequado ao objeto [38][40].
- Órgãos públicos já licitam "escaneamento 3D" a laser (ex.: Porto do Itaqui, 2022) [73], e o DNIT mantém documentação técnica BIM própria (CRTBIM 2023) [74].

### 3.5 Construtoras, arquitetos e projetistas (fachadas e retrofit)
- **Levantamento de fachadas e interiores** de prédios existentes para reforma, retrofit, ampliação ou troca de uso.
- **Scan-to-BIM** em Revit/IFC como ponto de partida do projeto [33].
- **Controle de obra**: comparação nuvem × projeto (mapa de desvios) em estrutura, alvenaria e instalações. Um fornecedor de escaneamento relata um caso de construtora com 36% menos retrabalho [69] (fonte comercial).

### 3.6 Infraestrutura: pontes, viadutos e túneis
- **Pontes e viadutos:** a **ABNT NBR 9452:2023** define as inspeções (cadastral, rotineira, especial e extraordinária) de pontes, viadutos e passarelas [55]. Material do IPT indica o scanner para levantar dados geométricos na inspeção cadastral [55]. Na Ponte Eusébio Matoso (SP), nuvem e fotos 360° serviram para modelagem BIM. O estudo notou que a densidade não bastou para guarda-corpos e que as fundações não foram modeladas [56].
- **Túneis:** seções transversais, overbreak e underbreak (escavação a mais ou a menos) e volume de concreto de revestimento [52][53]. Caso brasileiro: levantamento de **túnel de adutora escavado em rocha** com laser scanner terrestre (USP, *Boletim de Ciências Geodésicas*, 2017) [52]. O DNIT tem o manual IPR-753 de projeto de túneis [54].

### 3.7 Patrimônio histórico (igrejas, casarões, monumentos)
- **Documentação métrica** antes de restauro, para inventário ou como "seguro" em caso de sinistro.
- **IPHAN:** levantamento das ruínas de **São Miguel Arcanjo e São Nicolau** (RS) com laser scanner FARO, feito pelo laboratório da UFRGS [59].
- **Museu Paulista (Ipiranga):** a nuvem de pontos de todo o edifício foi obtida por escaneamento a laser 3D [61].
- **Minas Gerais:** trabalhos acadêmicos com escaneamento e HBIM em igrejas de Mariana, Ouro Preto e São João del-Rei [60] [VERIFICAR referência exata].
- A Pesquisa FAPESP observa que o escaneamento 3D ainda é "pouco utilizado no Brasil" no patrimônio [58]. Isso é oportunidade.

### 3.8 Judiciário, seguradoras, advogados e peritos (ex.: TJMG)
- **Perícia de acidentes e sinistros** (colapso, incêndio, acidente de trânsito ou de trabalho): o local fica "congelado" em 3D e pode ser medido depois.
- A **Polícia Federal** usa scanners 3D em casos de repercussão nacional, acidentes aéreos e desabamentos [62]. Um perito federal usou um Leica RTC360 para analisar trajetórias de tiros no caso Roberto Jefferson [63]. A **Polícia Civil de MG** adquiriu dois laser scanners 3D [64].
- **Perícias de engenharia** em ações de vizinhança (trinca, recalque), em que a comparação de campanhas mostra evolução.

### 3.9 Imobiliárias e incorporadoras
- **Tour virtual 360° e plantas exatas** de imóveis existentes [VERIFICAR se a M3T oferecerá esse produto].
- Medição de **área construída real** para regularização e avaliação.

---

## 4. Tipos / modalidades

| Tipo | O que é | Para que serve | Precisão de referência (fabricante) | Entregável típico |
|---|---|---|---|---|
| **TLS — laser scanner terrestre (estático, em tripé)** | Scanner fixo em tripé, uma estação por vez, registradas depois. É o equipamento da foto do folder (linha RIEGL VZ) | As built de alta precisão, barragens, usinas, indústria, fachadas, patrimônio, monitoramento de deformação, volumes | Milímetros: 1,9 mm a 10 m (RTC360) [9]; 2,4 mm a 10 m (X7) [17]; 3 mm a 50 m e 5 mm a 100 m (RIEGL VZ-600i e VZ-400i) [2][5] | Nuvem colorida registrada e georreferenciada (E57, LAS, RCP), plantas, cortes, BIM, mapas de desvio |
| **MLS — mapeamento móvel (veículo, trem, barco)** | Scanners, câmeras, GNSS e inercial montados em veículo em movimento | Rodovias, ferrovias, ruas, túneis longos, cadastro urbano, faixa de domínio | Centímetro: Leica Pegasus TRK300, 11 mm (XY) / 11 mm (Z) pós-processado sem perda de GNSS, 14/16 mm com 60 s sem GNSS [22]; Trimble MX90, trajetória < 1 cm pós-processada [23] | Nuvem de corredor, imagens 360°, cadastro de elementos (placas, postes, meio-fio), seções |
| **SLAM — portátil ou mochila** | Scanner na mão ou nas costas que calcula a própria trajetória (*Simultaneous Localization and Mapping*) enquanto o operador caminha | Interiores, galerias, minas subterrâneas, áreas sem GNSS, levantamentos rápidos | Centímetro: GeoSLAM ZEB Horizon, "até 6 mm de precisão relativa" em condições ideais [19]; modelo anterior 1 a 3 cm conforme o ambiente [20]. A acurácia **absoluta** depende de pontos de controle [VERIFICAR] | Nuvem para plantas, volumes e cadastro, geralmente menos densa e precisa que TLS |
| **LiDAR aéreo / drone (ALS/ULS)** | Scanner a bordo de avião, helicóptero ou drone, com GNSS e inercial | Grandes áreas, terreno sob vegetação, corredores de linhas de transmissão, MDT | Centímetros: DJI Zenmuse L2, 5 cm horizontal e 4 cm vertical a 150 m, em condições de teste do fabricante [24] | MDT/MDS, curvas de nível, nuvem classificada (LAS/LAZ). Detalhado no **Serviço 3 (Levantamento aéreo)** |

**Como escolher (regra prática):**
- Estrutura, detalhe e precisão milimétrica → **TLS**.
- Quilômetros de via ou rua → **MLS**.
- Interior complexo, rapidez, sem GNSS → **SLAM** (aceitando precisão menor, com controle).
- Área grande aberta ou com vegetação → **drone/LiDAR aéreo**.
- Muitas vezes o melhor é **combinar** (ver o **Serviço 5, Levantamento híbrido**): drone para o entorno, TLS para a estrutura, GNSS e estação total para o controle, tudo no mesmo referencial [71].

---

## 5. Como a M3T trabalha — passo a passo

> Fluxo genérico de mercado. Não descreve procedimento confirmado da M3T [CONFIRMAR COM A M3T].

1. **Briefing pelo WhatsApp.** Objetivo (as built, BIM, volume, monitoramento, perícia), local, fotos, plantas existentes, área ou estrutura, restrições de acesso e de segurança (NRs, permissão de trabalho, horários).
2. **Definição de escopo e especificação.** Entregável, nível de detalhe do modelo (LOD/LOI) [33], acurácia exigida (podendo usar a referência USIBD LOA) [34], referencial (SIRGAS2000/UTM ou sistema local da planta), formatos e software do cliente.
3. **Planejamento de campo.** Posição das estações para reduzir sombras, sobreposição entre estações, alvos e pontos de controle. Para monitoramento, rede estável de referência fora da área que se deforma [46].
4. **Rede de controle.** Implantação de pontos com GNSS (RTK ou estático) e estação total, conforme NBR 13133:2021 [43][71] e o Serviço 1 (Topografia).
5. **Varredura.** Estações com nivelamento e, quando disponível, GNSS sobre o scanner. Fotos para cor e controle de qualidade em campo (conferir cobertura antes de desmobilizar).
6. **Registro.** União das estações por **alvos** (esferas, placas), **nuvem a nuvem** (algoritmos tipo ICP) ou combinação. O relatório mostra os resíduos do registro [67].
7. **Georreferenciamento e controle de qualidade.** Amarração aos pontos de controle; **pontos de verificação** independentes medidos com estação total para declarar a acurácia [67].
8. **Processamento.** Limpeza de ruído (pessoas, veículos, reflexos), classificação, decimação para o uso, cor.
9. **Produtos.** Plantas, cortes, fachadas, malhas, BIM, mapas de desvio, volumes, conforme o escopo (seção 7).
10. **Entrega e suporte.** Arquivos em formatos abertos e nativos, visualizador para quem não tem software, relatório técnico e ART [CONFIRMAR COM A M3T].
11. **Monitoramento (quando contratado).** Repetição das campanhas com a mesma rede de controle e comparação nuvem × nuvem.

---

## 6. Tecnologia, equipamentos e precisão

> **Todos os números abaixo são de fabricantes ou de estudos.** Não são da M3T. A maioria foi obtida em trechos de busca de fichas oficiais. Fichas mudam: conferir a versão atual antes de publicar.

### 6.1 Scanners terrestres de referência (2026)

| Modelo | Princípio / destaque | Alcance | Velocidade | Acurácia / precisão publicada | Fonte |
|---|---|---|---|---|---|
| **RIEGL VZ-400i** (tipo do folder) | Tempo de voo, digitalização de eco e waveform online, multi-alvo | Até 800 m [4] | Até 500.000 medições/s; taxa de pulsos de 1,2 MHz [1][4] | Distância: acurácia 5 mm, precisão 3 mm [3]. 3D: 3 mm a 50 m e 5 mm a 100 m (página atual, por trecho) [2] [VERIFICAR] | [1]–[4] |
| **RIEGL VZ-600i** (sucessor, lançado em 2022) | Idem, mais rápido | 0,5 a 1.000 m (ficha); 0,5 a 200 m na taxa máxima de 2,2 MHz [5][7] | Pulsos até 2,2 MHz [5]; a página dos EUA cita 1,2 MHz [6] [VERIFICAR] | 3D: 3 mm a 50 m e 5 mm a 100 m; precisão 3 mm (1 mm com varredura estendida) [5] | [5]–[7] |
| **Leica RTC360** | Varredura rápida com câmera HDR e registro em campo (VIS) | Fichas divergem: 130 m nas notas anteriores; novas séries RTC citam até 270 m [9][10] [VERIFICAR] | Até 2.000.000 pts/s (ficha original) [9]; tabela da loja Leica citada nas notas anteriores: 1.000.000 pts/s [VERIFICAR] | 3D: 1,9 mm a 10 m; 2,9 mm a 20 m; 5,3 mm a 40 m. Distância: 1,0 mm + 10 ppm (68%) [9] | [9] |
| **Leica RTC300/500/700** (nova série) | Comparativo PT-BR 06/2026 | 85 / 130 / 270 m | Até 2 milhões pts/s (RTC500/700) | 4 mm a 10 m e 8 mm a 20 m (RTC300/500) | [10] |
| **Leica ScanStation P50** (linha P) | Longo alcance, robusto | Até > 1 km | 1 milhão pts/s (P30/P40, até 270 m) [13] | Distância: 1,2 mm + 10 ppm (modos 120 e 270 m); 3 mm + 10 ppm (modos 570 m e > 1 km). 3D: 4,4 mm a 50 m e 6,8 mm a 100 m (modo > 1 km) [11][12] | [11]–[13] |
| **FARO Focus Premium Max / Premium / Core** | Diferença de fase; câmera até 266 MP (Premium) | 400 m / 200 m / 100 m [14][15] | [VERIFICAR] (2 milhões pts/s não confirmado) | Especificações em desvio-padrão, após aquecimento [16]. "±2 mm" e "±1 mm" aparecem em revendas, sem modelo claro [VERIFICAR] | [14]–[16] |
| **Trimble X7** | Autocalibração, nivelamento e registro automáticos | 0,6 a 80 m | Até 500 kHz | 3D: 2,4 mm a 10 m; 3,5 mm a 20 m; 6,0 mm a 40 m; distância 2 mm [17] | [17] |
| **Trimble X9** | Laser 1530–1570 nm, campo de visão 360° × 282° | 0,6 a 150 m | Até 1.000 kHz | Precisão milimétrica de distância não confirmada nos trechos [VERIFICAR] | [18] |

### 6.2 Acurácias reais obtidas (estudos)
- **< 6 mm**: BLK360 (Leica) com registro por alvos, verificado com estação total Leica TS15 em estudo de caso (PARC, 2022) [67].
- **2,22 a 2,80 cm**: diferenças médias planialtimétricas entre laser scanner terrestre, GNSS RTK e estação total em estudo comparativo (UFPE). No volume, estação total e TLS divergiram **12,55%**, e os autores atribuíram a diferença à limitação da estação total em superfícies complexas [66].
- **Classe A em escala 1:50**: RIEGL VZ-400 usado como referência em avaliação de precisão posicional (UFV, 2024). Nuvens de smartphone **não** atingiram a precisão da NBR 17047 [68].
- **5 mm**: acurácia que Andrew Tallon declarou para o escaneamento de Notre-Dame (Leica ScanStation C10, mais de 50 estações, mais de 1 bilhão de pontos) [57].
- **1,73%**: diferença de volume de pilha entre laser scanner RIEGL e topografia convencional (seminário de fornecedor, 2011) [72].

> **Mensagem para o site:** "Os scanners terrestres atuais medem com precisão de milímetros. A acurácia final do seu levantamento é definida no escopo, controlada com pontos de verificação e declarada no relatório técnico." Não publicar "precisão de X mm" como da M3T sem medir.

### 6.3 Registro e georreferenciamento (explicação para o site/blog)
- **Alvos:** esferas ou placas xadrez vistas por duas ou mais estações. Dão controle e auditoria fáceis [67].
- **Nuvem a nuvem:** o software encaixa as superfícies em comum. É rápido, mas exige boa sobreposição e geometria variada (em corredores e túneis longos pode "escorregar").
- **GNSS no topo do scanner e compensador:** a posição e o nivelamento de cada estação ajudam o registro e o georreferenciamento direto. A foto do folder mostra antena GNSS montada no scanner.
- **Rede de controle:** pontos medidos com GNSS e estação total, no SIRGAS2000. É o que a NBR 13133:2021 pede para aceitar o laser scanner no levantamento de detalhes [43][71], e é o que garante que campanhas de monitoramento sejam comparáveis [46].

### 6.4 Software e formatos (genérico)
- **Software de fabricante:** RiSCAN PRO / RiSOLVE (RIEGL) [3][72], Cyclone / Cyclone REGISTER 360 (Leica) [46], SCENE (FARO), Trimble RealWorks / Perspective.
- **Modelagem:** Autodesk Revit, AutoCAD/Civil 3D e ReCap; plugins de Scan-to-BIM.
- **Formatos:** **E57** (ASTM E2807, padrão aberto: pontos, cor, intensidade e fotos) [31][32]; LAS/LAZ (padrão do LiDAR); RCP/RCS (Autodesk); PTS/PTX; IFC para BIM aberto.
- A M3T ainda deve informar quais softwares e formatos usa [CONFIRMAR COM A M3T].

### 6.5 Limitações (dizer com honestidade)
- **Superfícies escuras (pretas) ou espelhadas:** a refletividade causa erros significativos na distância [28]. Preto absorve o laser; superfícies brilhantes espalham o feixe e geram ruído [27].
- **Vidro:** gera "pontos fantasmas" atrás do vidro por reflexão [29].
- **Materiais translúcidos** (mármore, alguns plásticos): o laser penetra e a superfície fica ruidosa [27].
- **Ângulo rasante e baixa refletividade** aumentam ruído e viés [30].
- **Oclusões (sombras):** o que não está à vista do scanner não é medido. Solução: mais estações [27].
- **Chuva, neblina, poeira e superfícies molhadas:** degradam ou impedem a medição [VERIFICAR]; não foi encontrada fonte quantitativa. Planejar campo em tempo seco.
- **Terreno sob mata fechada:** o waveform ajuda, mas não faz milagre; para grandes áreas vegetadas, o LiDAR aéreo é mais adequado [4][8].
- **Tamanho dos arquivos:** nuvens de projeto podem ser muito pesadas (gigabytes) [VERIFICAR, sem fonte]. Prever entrega em mídia ou nuvem, versões decimadas e visualizador.
- **Não substitui** sondagem, ensaio estrutural ou instrumentação interna de barragem (piezômetro, inclinômetro). Mede **geometria de superfície**.

---

## 7. Entregáveis

### 7.1 Produtos principais
- **Nuvem de pontos** registrada, georreferenciada e colorida: E57 [31], LAS/LAZ, RCP/RCS, nativo do software; com versão decimada para consulta.
- **Malha 3D** (mesh) texturizada: OBJ, FBX, PLY [VERIFICAR formatos oferecidos].
- **Ortoimagens** de fachadas e plantas (imagens sem distorção de perspectiva, medíveis).
- **Plantas, cortes, elevações e fachadas as built** em DWG/DXF e PDF.
- **Modelo BIM (Scan-to-BIM)** em Revit (RVT) e IFC, com LOD/LOI acordado. O BIMForum LOD Spec 2025 descreve LOD 200 (genérico, aproximado), LOD 300 (específico, com dimensões e posição definidas), LOD 350 (com interfaces entre sistemas) e LOD 500 (verificado em campo) [33]. Em as built, o mais comum é especificar a **precisão de modelagem** à parte (ex.: USIBD LOA) [34].
- **Mapa de desvios** (nuvem × projeto ou nuvem × modelo), com escala de cores e relatório de pontos fora da tolerância.
- **Análise de deformação** (nuvem × nuvem entre campanhas), com rede de referência estável [46].
- **Volumetria** de pilhas, cavas, silos e tanques; seções e perfis [72].
- **Seções de túnel** com overbreak e underbreak [52].
- **Base de gêmeo digital** (*digital twin*) e **tour virtual 360°** com fotos das estações [VERIFICAR se a M3T oferece].
- **Relatório técnico** com equipamento, método de registro, resíduos, pontos de controle e verificação, acurácia alcançada, referencial e ART [CONFIRMAR COM A M3T].

### 7.2 Pacote de entrega típico (por finalidade)
| Finalidade | Entrega mínima sugerida |
|---|---|
| Reforma ou retrofit de edificação | Nuvem E57/RCP + plantas, cortes e fachadas DWG + (opcional) Revit LOD 200–300 |
| Usina, ETA ou planta industrial | Nuvem georreferenciada + BIM das disciplinas pedidas + relatório de interferências |
| Monitoramento de barragem ou talude | Rede de controle + nuvens por campanha + mapa de deslocamentos + relatório comparativo |
| Pilhas e estoques | Nuvem + superfície + relatório de volume (e massa, se o cliente der a densidade) |
| Patrimônio | Nuvem colorida + ortoimagens de fachadas + plantas e cortes + arquivo para preservação (E57) |
| Perícia | Nuvem com cadeia de custódia + medidas solicitadas + vistas e animações para o laudo |

---

## 8. Base legal e normativa

| Norma | O que diz | Status 2026 | Fonte | Verificado na fonte primária? |
|---|---|---|---|---|
| **ABNT NBR 13133:2021** — Execução de levantamento topográfico | Recomenda o laser scanner para levantamento de detalhes, **desde que o registro seja apoiado em pontos GNSS ou de poligonal** | Vigente; errata e edição com errata incorporada em 03/2025 (ver Serviço 1) | [43][71] | **Não** (resumos secundários; número do item [VERIFICAR]) |
| **Decreto 10.306/2020** | BIM obrigatório em obras e serviços de engenharia de órgãos federais, em fases: **1ª a partir de 01/01/2021** (projetos), **2ª a partir de 2024** (projetos + execução e gestão de obra), **3ª a partir de 01/01/2028** (ciclo de vida, gestão e manutenção pós-obra, obras de média relevância) | Em vigor segundo fonte secundária [39]. Data exata da 2ª fase não confirmada nesta sessão [VERIFICAR] | [35][36][39] | **Não** (Planalto bloqueado) |
| **Decreto 11.888/2024** | Institui a nova **Estratégia BIM BR** e seu Comitê Gestor; revoga o Decreto 9.983/2019. Plano de trabalho 2025–2027 | Vigente. Não se confirmou se altera prazos do 10.306 [VERIFICAR] | [37][38] | **Não** (trechos do Planalto e da Câmara) |
| **Lei 14.133/2021, art. 19, § 3º** | Nas licitações de obras e serviços de engenharia e arquitetura, adota-se **preferencialmente** o BIM, ou tecnologia similar ou mais avançada, quando adequado ao objeto | Vigente | [38][40] | **Não** (transcrição no plano de trabalho oficial, por trecho) |
| **ABNT NBR ISO 19650-1 e -2** | Gestão da informação com BIM: conceitos (parte 1) e fase de entrega dos ativos (parte 2) | Publicadas em 27/05/2022. Parte 2 com errata em 11/2024 e **nova edição em 10/2025** [VERIFICAR] | [42] | **Não** (catálogo, por trecho) |
| **ABNT NBR 15965** (partes 1 a 7) | Sistema de classificação da informação da construção (base para codificar objetos BIM) | Partes de 2011 a 2022 (partes 5 e 6 de 2022) | [41] | **Não** (apresentação CBIC) |
| **Lei 12.334/2010 (PNSB), alterada pela Lei 14.066/2020** | Plano de Segurança da Barragem com roteiros de inspeção e monitoramento, relatórios, revisões periódicas; identificação dos equipamentos de monitoramento. **Não menciona laser scanner** | Vigente | [44] | **Não** (texto consolidado por trechos) |
| **Res. ANM 220/2025** | Nova disciplina de barragens de mineração; troca "níveis de emergência" por "níveis de segurança" | Publicada em 16/10/2025 (implementação em 2 anos); substitui a Res. 95/2022, **revogada a partir de 02/08/2027** | [45] | **Não** (escritório de advocacia) |
| **ABNT NBR 9452:2023** | Inspeção de pontes, viadutos e passarelas (cadastral, rotineira, especial, extraordinária); IPT cita scanner na inspeção cadastral | Vigente (12/2023) | [55] | **Não** |
| **ASTM E2807** (formato E57) | Especificação aberta de troca de dados 3D (pontos, atributos e imagens) | Vigente, reaprovada em 2026 (E2807-11(2026)) | [31][32] | **Não** (catálogo) |
| **ISO 7507-4:2010** | Arqueação de tanques cilíndricos verticais (> 5 m de diâmetro) por medição eletro-óptica interna | Vigente (confirmada em 2021) | [65] | **Não** (catálogo) |
| **BIMForum LOD Specification 2025** | Define o conteúdo e a confiabilidade dos elementos do modelo por LOD | Edição oficial disponível; atualizada anualmente | [33] | **Não** (trechos) |
| **USIBD LOA Specification v3.1** | Níveis de acurácia (LOA10 a LOA50) para medição e representação de as built | v3.1 (início de 2025) | [34] | **Não** (tabela numérica não lida) |
| **Res. Confea 1.137/2023 (ART)** | ART registrada antes do início do serviço | Vigente (ver Serviço 1) | Serviço 1 | Sim (no Serviço 1) |

---

## 9. Argumentos de venda e diferenciais

### 9.1 O que o cliente ganha (argumentos com base em fonte)
- **Segurança: medir sem acesso.** Taludes, barragens, cavas e estruturas em altura são medidos a distância, sem expor pessoas, argumento repetido até em material técnico de fornecedor [72]. A Polícia Federal usa o mesmo princípio para "congelar" cenas de acidente e desabamento [62].
- **Menos retrabalho.** Estimativas do setor colocam o retrabalho em cerca de 5% do valor do contrato, com estudos que chegam a 35% do custo [70]. Um caso de fornecedor relata 36% menos retrabalho com escaneamentos regulares [69]. Use como contexto, não como promessa.
- **Volume mais fiel.** Em superfícies irregulares, muitos pontos descrevem melhor a forma: um estudo encontrou 12,55% de diferença de volume entre estação total e laser scanner [66].
- **Registro permanente.** Notre-Dame foi escaneada em 2010; depois do incêndio de 2019, os dados foram considerados críticos para reduzir o prazo da reconstrução [57].
- **Pronto para BIM e para licitação pública.** O BIM é preferencial nas licitações (Lei 14.133/2021) e obrigatório por fases em obras federais, com a fase de gestão pós-obra a partir de 2028 [35][40].
- **Operação não para.** A varredura é sem contato. Em indústrias e usinas, reduz o tempo de equipe em área operacional (argumento qualitativo).

### 9.2 Riscos de contratar mal
- Nuvem **sem controle topográfico** não é aceita como levantamento pela NBR 13133:2021 [43] e pode não "encaixar" no projeto ou no terreno.
- Scanner barato ou de celular pode não atingir a precisão exigida [68].
- Modelo BIM sem LOD/LOI e tolerância definidos gera discussão na entrega [33][34].
- Sem rede de referência estável, campanhas de monitoramento não são comparáveis [46].

### 9.3 Diferenciais da M3T (só publicar após confirmação)
- Atuação desde 2013 (como Mensur) e carteira com concessionárias, mineração e Judiciário (logos autorizados pelo dono do projeto em 10/12/2026; não afirmar que algum cliente contratou laser scanner) [CONFIRMAR COM A M3T a data e o vínculo Mensur → M3T].
- **Oferta integrada**: GNSS, estação total, drone, batimetria e laser scanner no mesmo referencial (ver Serviços 1, 3, 4 e 5). Laser scanner terrestre de longo alcance é raro em empresas do interior [VERIFICAR com levantamento de concorrência].
- Localização na divisa MG–ES, perto de usinas, barragens, pedreiras de granito e cidades históricas da região [VERIFICAR demanda].
- Equipamento **[CONFIRMAR COM A M3T]**: se for confirmado um RIEGL VZ, pode-se destacar "alcance de centenas de metros e digitalização de forma de onda" com fonte da ficha [1][4].

---

## 10. Perguntas frequentes

1. **O que é laser scanner 3D?**
   É um equipamento que mede, com laser e sem contato, milhões de pontos de uma superfície e forma uma "nuvem de pontos": uma cópia digital em 3D, com medidas reais, do que foi escaneado.

2. **Qual é a precisão?**
   Os scanners terrestres atuais medem com precisão de poucos milímetros a curta distância [9][17]. A acurácia final do seu trabalho depende do registro e do controle topográfico. Ela é combinada no início e informada no relatório técnico.

3. **O que eu recebo no final?**
   Conforme o que for combinado: a nuvem de pontos, plantas, cortes e fachadas, modelo BIM (Revit/IFC), cálculo de volume ou relatório comparando o projeto com o executado.

4. **Preciso ter software especial para ver a nuvem?**
   Não necessariamente. Ela pode ser entregue em formato aberto (E57) [31], com visualizador gratuito, além dos desenhos em PDF e DWG. [CONFIRMAR COM A M3T o visualizador oferecido]

5. **Laser scanner ou drone: qual escolher?**
   O drone é ideal para áreas grandes e abertas. O laser scanner terrestre é ideal para estruturas, fachadas, interiores e detalhes com precisão de milímetros. Muitas vezes os dois são combinados.

6. **Precisa parar a obra ou a fábrica?**
   Em geral não. A medição é sem contato e feita de pontos seguros. Basta combinar o acesso e as regras de segurança da área.

7. **Serve para barragem?**
   Sim, como ferramenta de levantamento e monitoramento geométrico, comparando campanhas ao longo do tempo [46]. Ele complementa, e não substitui, a instrumentação prevista no Plano de Segurança da Barragem [44].

8. **Funciona com chuva ou em superfície preta, vidro ou espelho?**
   Chuva e neblina atrapalham, então o campo é planejado para tempo seco. Superfícies muito escuras, espelhadas ou de vidro geram falhas ou ruído [27][28][29]. Nesses casos completamos com outros métodos.

9. **O que é Scan-to-BIM?**
   É transformar a nuvem de pontos num modelo BIM (por exemplo, no Revit), com paredes, pilares, tubulações e equipamentos como objetos inteligentes, no nível de detalhe combinado (LOD) [33].

10. **O levantamento fica no sistema oficial de coordenadas?**
    Pode ficar: a nuvem é amarrada a pontos medidos com GNSS e estação total no SIRGAS2000, como pede a NBR 13133:2021 [43]. Também é possível usar o sistema local da planta do cliente.

11. **Serve como prova em perícia?**
    Sim. A nuvem registra o local com medidas e pode ser analisada depois, como fazem a Polícia Federal e a Polícia Civil de MG [62][64]. A validade no processo depende do laudo e do perito responsável.

12. **Dá para medir volume de pilha ou silo?**
    Sim. O scanner cobre toda a superfície da pilha, inclusive em galpões onde o drone não voa, e o volume sai da comparação das superfícies [72].

13. **Quanto custa?**
    Depende do tamanho, do acesso, do nível de detalhe e dos entregáveis. Envie as informações pelo WhatsApp e o profissional da M3T faz o orçamento.

14. **Tem ART?**
    O serviço técnico de engenharia é acompanhado de Anotação de Responsabilidade Técnica. [CONFIRMAR COM A M3T]

---

## 11. SEO

> Volumes de busca **não medidos**. Validar no Google Keyword Planner ou no Search Console.

**Palavra-chave principal:** laser scanner 3D (variações: escaneamento a laser 3D; escaneamento 3D a laser; laser scanner terrestre)

**Palavras-chave secundárias:** nuvem de pontos; scan to BIM; as built com laser scanner; levantamento com laser scanner; escaneamento 3D de edificações; levantamento de fachada; modelagem BIM as built; monitoramento de deformação.

**Cauda longa (por intenção):**
- Local: "laser scanner 3D Minas Gerais", "escaneamento 3D Governador Valadares", "laser scanner Espírito Santo", "levantamento laser scanner Vale do Rio Doce", "scan to BIM Minas Gerais".
- Transacional: "empresa de escaneamento a laser 3D", "orçamento levantamento laser scanner", "contratar scan to BIM Revit", "levantamento as built de fábrica".
- Informacional (blog): "o que é nuvem de pontos", "diferença entre laser scanner e drone", "o que é scan to BIM", "LOD 200 300 400 diferença", "arquivo E57 o que é", "laser scanner tempo de voo ou diferença de fase", "BIM obrigatório 2028 obras públicas".
- Setorial: "laser scanner barragem monitoramento", "as built usina hidrelétrica BIM", "volume de pilha com laser scanner", "escaneamento 3D patrimônio histórico igreja", "laser scanner perícia acidente", "levantamento de túnel overbreak".

**Title tag (≤ 60 caracteres):** `Laser Scanner 3D e Scan-to-BIM em MG e ES | M3T` (47)
Alternativa: `Escaneamento a Laser 3D e Nuvem de Pontos | M3T`

**Meta description (≤ 155 caracteres):**
`Escaneamento a laser 3D: nuvem de pontos, as built, Scan-to-BIM, volumes e monitoramento de barragens e estruturas. M3T, Mantena-MG. Peça orçamento.` (151 caracteres)

**URL:** `/servicos/laser-scanner-3d`. Posts: `/blog/o-que-e-nuvem-de-pontos`, `/blog/laser-scanner-ou-drone`, `/blog/scan-to-bim-lod`, `/blog/bim-obrigatorio-2028`.

**Estrutura de headings sugerida para a página:**
- H1: Laser Scanner 3D: a realidade medida em milhões de pontos
- H2: O que é o escaneamento a laser 3D
- H2: Quando você precisa
  - H3: Usinas, barragens e saneamento
  - H3: Indústria e mineração
  - H3: Arquitetura, retrofit e patrimônio
  - H3: Pontes, túneis e perícia
- H2: Tipos de escaneamento (terrestre, móvel, portátil e aéreo)
- H2: Como funciona: do orçamento à entrega
- H2: Precisão e tecnologia
- H2: O que você recebe (nuvem, plantas, BIM, volumes)
- H2: BIM e normas (Decreto 10.306, Lei 14.133, NBR 13133)
- H2: Perguntas frequentes (com marcação `FAQPage`)
- H2: Solicite seu orçamento

**Dados estruturados:** `Service` (serviceType "Escaneamento a laser 3D", provider → `ProfessionalService` M3T, `areaServed` com regiões confirmadas), `FAQPage`, `BreadcrumbList`.

**Texto alternativo de imagens:** descrever a cena real. Exemplo: "Laser scanner terrestre com antena GNSS escaneando estrutura de barragem" (somente se a foto for da M3T e o local confirmado). Uma imagem de nuvem de pontos colorida de trabalho real é o melhor visual da página [CONFIRMAR COM A M3T autorização do cliente].

---

## 12. Conteúdo extra interessante

### 12.1 Curiosidades com fonte
- **Notre-Dame salva em pontos.** Em 2010, o historiador Andrew Tallon escaneou a catedral de Paris de mais de 50 posições, somando mais de 1 bilhão de pontos com acurácia de cerca de 5 mm. Após o incêndio de 2019, os dados foram usados na reconstrução [57].
- **Itaipu em 3D.** A maior geradora do Brasil escaneou casa de força, barragem e vertedouro (concluído em maio de 2023) como base para a modernização [50]. Em 2020, a baixa vazão do Paraná permitiu escanear margens normalmente submersas [51].
- **Laser que separa folha de chão.** Scanners com waveform distinguem ecos separados por cerca de 0,8 m num mesmo pulso [8].
- **Ruínas jesuíticas em 3D.** O IPHAN documentou São Miguel Arcanjo (patrimônio mundial) com laser scanner [59].
- **Perito com scanner.** A PF analisa trajetórias de disparos em nuvens de pontos [63].
- **E57, o "PDF" da nuvem.** Formato aberto da ASTM criado para acabar com a dependência de formatos proprietários [31][32].
- **2028.** A partir de 01/01/2028, a terceira fase do Decreto 10.306/2020 leva o BIM ao ciclo de vida das obras federais, incluindo gestão e manutenção [35][36].

### 12.2 Ideias de posts (blog) e carrosséis (Instagram)
- "Nuvem de pontos: o que é e por que vale mais que mil fotos."
- "Laser scanner, drone ou estação total? Um guia de escolha em 5 perguntas."
- "Scan-to-BIM: LOD 200, 300 ou 350? O que pedir no seu projeto."
- "BIM obrigatório: o que muda em 2028 para prefeituras e construtoras" (com ressalva [VERIFICAR] até ler o decreto).
- "Barragem segura: como o laser scanner ajuda no monitoramento" (sem prometer conformidade legal).
- "Por que o vidro engana o laser" (pontos fantasmas) [29].
- Carrossel antes × depois: foto da estrutura → nuvem colorida → modelo BIM [CONFIRMAR COM A M3T material real].
- Série "Patrimônio do Vale": documentação 3D de igrejas e estações ferroviárias históricas da região [VERIFICAR projetos reais].

### 12.3 Dados de referência para uso interno (não publicar como dado da M3T)
- Faixas de acurácia por tipo: TLS milímetros; MLS cerca de 1 a 2 cm; SLAM centímetros; LiDAR de drone 4 a 5 cm (fichas de fabricante) [9][19][22][24].
- Discrepância de volume entre métodos convencionais e scanner: 1,73% [72] a 12,55% [66], conforme a superfície.

---

## 13. Pendências a confirmar com a M3T

| # | Pendência | Por quê |
|---|---|---|
| 1 | **Modelo exato do scanner** (o folder mostra um RIEGL linha VZ: VZ-400i? VZ-600i? próprio ou alugado?) | Sem isso, nenhuma especificação pode ser atribuída à M3T |
| 2 | Acessórios: antena GNSS no scanner, câmera, alvos, compensador | Define o método de registro e o texto da página |
| 3 | Outros equipamentos 3D (SLAM, LiDAR em drone, MLS) | Seção "Tipos" só deve oferecer o que a M3T faz |
| 4 | **Software** de registro e modelagem (RiSCAN PRO/RiSOLVE, Cyclone, ReCap, Revit, Civil 3D etc.) | Clientes BIM perguntam |
| 5 | **Formatos de entrega** (E57, LAS, RCP, RVT, IFC, DWG) e visualizador para o cliente | FAQ 4 |
| 6 | Oferece **Scan-to-BIM** internamente ou com parceiro? Qual LOD usual? | Promessa de BIM |
| 7 | **Trabalhos já feitos** com laser scanner (setor, estrutura, ano), com autorização para citar e fotos/nuvens reais | Casos são o melhor argumento; hoje não há nenhum confirmado |
| 8 | A foto do folder (barragem/usina) é de trabalho da M3T? Qual obra? Pode ser publicada? | Uso de imagem e veracidade |
| 9 | Faz **monitoramento** periódico de barragens/taludes com laser? | Seção 3.2 |
| 10 | Faz **volumetria** de pilhas/silos com scanner? Arqueação de tanques? | Arqueação tem exigências metrológicas [VERIFICAR] |
| 11 | Responsável técnico, CREA e emissão de **ART** para o serviço | FAQ 14 |
| 12 | Área de atendimento para este serviço (regional ou nacional) | SEO local |
| 13 | Oferece tour 360° e gêmeo digital? | Entregáveis |

---

## Fontes

> **Leitura:** "trecho" = só trecho de resultado de busca (página bloqueada nesta sessão). "íntegra" = documento lido por completo. Acesso em 10/12/2026, salvo indicação.

1. RIEGL USA — VZ-400i Info Sheet (preliminar, 2016). https://www.rieglusa.com/wp-content/uploads/vz-400i-infosheet1.pdf — acesso 10/12/2026 — **trecho** (também nas notas anteriores).
2. RIEGL — RIEGL VZ-400i, página do produto. https://www.riegl.com/VZ-400i — acesso 10/12/2026 — **trecho** (acurácia 3D 3 mm a 50 m e 5 mm a 100 m [VERIFICAR]).
3. RIEGL — RiSOLVE brochure (2021-09-02). https://www.riegl.com/fileadmin/media/Products/07_Software_Packages/RiSOLVE/RiSOLVE_brochure_2021-09-02.pdf — acesso 10/12/2026 — **trecho** (acurácia/precisão 5 mm / 3 mm).
4. RIEGL — Catálogo VZ-400i (DirectIndustry). https://pdf.directindustry.com/pdf/riegl-lms/riegl-vz-400i/15822-890135.html — acesso 10/12/2026 — **trecho**.
5. RIEGL — Datasheet VZ-600i. https://www.riegl.com/datasheet_VZ-600i (cópia: https://findlight.net/uploads/products/datasheet/riegl-vz-600i_1715755003.pdf) — acesso 10/12/2026 — **trecho**.
6. RIEGL USA — Terrestrial scanners (VZ-600i). https://products.rieglusa.com/category/terrestrial-scanners — acesso 10/12/2026 — **trecho**.
7. LiDAR News — "Rapid Terrestrial Laser Scanning with RIEGL VZ-600i". https://lidarnews.com/surveying-every-minute/ — acesso 10/12/2026 — **trecho**.
8. Ullrich, A. (RIEGL) — Waveform processing / multi-target (Photogrammetric Week 2011). https://ifpwww.ifp.uni-stuttgart.de/publications/phowo11/220Ullrich.pdf — acesso 10/12/2026 — **trecho**.
9. Leica Geosystems — RTC360 datasheet. https://cm.leica-geosystems.com/-/media/files/leicageosystems/products/datasheets/leica%20rtc360%20lt%20ds%20897298%200422%20en%20lr.ashx (cópia: https://infrabooking.aalto.fi/kokvar/tilakuvat/aaltoinfra/210907101508_leicartc360ds.pdf) — acesso 10/12/2026 — **trecho**.
10. Leica Geosystems — Comparativo TLS PT-BR (06/2026). https://leica-geosystems.com/-/media/files/leicageosystems/products/laser-scanner/leica-rtc-series/comparison-chart/tls%20comparison%20chart%200626%20pt-br%20lr.pdf — notas anteriores e acesso 10/12/2026 — **trecho**.
11. Leica Geosystems — ScanStation P50 datasheet. https://cm.leica-geosystems.com/-/media/files/leicageosystems/products/datasheets/scan/leica%20scanstation%20p50%20ds%20869145%200119%20en%20lr.ashx — acesso 10/12/2026 — **trecho**.
12. Leica Geosystems — TLS comparison chart (11/2025). https://dr.leica-geosystems.com/-/media/files/leicageosystems/products/laser-scanner/tls%20comparison%20chart%201125%20en%20lr.pdf — acesso 10/12/2026 — **trecho**.
13. Leica Geosystems — ScanStation P40/P30. https://leica-geosystems.com/products/laser-scanners/scanners/leica-scanstation-p40--p30 — acesso 10/12/2026 — **trecho**.
14. FARO — Focus Terrestrial Laser Scanner. https://www.faro.com/products/construction-bim/faro-focus/ — acesso 10/12/2026 — **trecho**.
15. FARO — "FARO introduces new range capabilities in Focus Laser Scanner" (15/10/2024). https://faro.com/en/News-Library/2024/FARO-introduces-new-range-capabilities-in-Focus-Laser-Scanner — acesso 10/12/2026 — **trecho**.
16. FARO — Focus Premium brochure. https://www.faro.com/en/Resource-Library/Brochure/FARO-Focus-Premium — acesso 10/12/2026 — **trecho**.
17. Trimble — X7 Datasheet (cópia Korec). https://www.korecgroup.com/wp-content/uploads/2020/02/Trimble-X7-Datasheet.pdf — acesso 10/12/2026 — **trecho**.
18. Trimble — Trimble X9. https://geospatial.trimble.com/en/products/hardware/trimble-x9 — acesso 10/12/2026 — **trecho**.
19. FARO — GeoSLAM ZEB Horizon. https://www.faro.com/en/Products/Hardware/GeoSLAM-ZEB-Horizon — acesso 10/12/2026 — **trecho**.
20. Heliguy — GeoSLAM LiDAR scanner review. https://www.heliguy.com/blogs/posts/geoslam-lidar-scanner-review/ — acesso 10/12/2026 — **trecho** (fonte comercial).
21. *(reservada; não utilizada)*
22. Leica Geosystems — Pegasus TRK300 datasheet. https://cm.leica-geosystems.com/-/media/files/leicageosystems/products/mobile%20mapping/leica%20pegasus%20trk300%20ds%201030666%20en.ashx — acesso 10/12/2026 — **trecho**.
23. Trimble — MX90 spec sheet (Frontier Precision). https://frontierprecision.com/wp-content/uploads/2025/01/Frontier-Precision-Trimble-MX90-Mobile-Mapping-System-Spec-Sheet.pdf — acesso 10/12/2026 — **trecho**.
24. DJI Enterprise — Zenmuse L2 specs. https://enterprise.dji.com/zenmuse-l2/specs — acesso 10/12/2026 — **trecho**.
25. LIDAR Magazine — "The Reality: TOF vs Phase-based scanners" (2013). https://lidarmag.com/2013/04/06/the-reality-tof-vs-phased-based-scanners/ — acesso 10/12/2026 — **trecho**.
26. Fraunhofer IPM — Optical distance measurement. https://www.ipm.fraunhofer.de/en/bu/object-shape-detection/expertise/3d-data-acquisition/optical-distance-measurement.html — acesso 10/12/2026 — **trecho**.
27. Archaeology Data Service — Laser Scanning for Archaeology (What is laser scanning; Current issues). https://archaeologydataservice.ac.uk/help-guidance/guides-to-good-practice/data-collection-and-fieldwork/laser-scanning-for-archaeology/introduction/current-issues-or-concerns — acesso 10/12/2026 — **trecho**.
28. Revisão sobre desempenho de TLS (PMC8314184). https://pmc.ncbi.nlm.nih.gov/articles/PMC8314184 — acesso 10/12/2026 — **trecho**.
29. arXiv 2407.02830 — pontos fantasmas por reflexão em vidro. https://arxiv.org/html/2407.02830v1 — acesso 10/12/2026 — **trecho**.
30. ISPRS Archives XLVIII-1-W6-2025-219. https://isprs-archives.copernicus.org/articles/XLVIII-1-W6-2025/219/2025/isprs-archives-XLVIII-1-W6-2025-219-2025.pdf — acesso 10/12/2026 — **trecho**.
31. ASTM — E2807 Standard Specification for 3D Imaging Data Exchange, Version 1.0. https://store.astm.org/standards/e2807 (listagem 2026: https://webstore.ansi.org/standards/astm/astme2807112026) — acesso 10/12/2026 — **trecho**.
32. Huber, D. — "The ASTM E57 File Format for 3D Imaging Data Exchange" (CMU/SPIE 2011). https://www.ri.cmu.edu/?p=7211 — acesso 10/12/2026 — **trecho**.
33. BIMForum — LOD Specification 2025. https://bimforum.org/official-release-2025-lod-specification/ (PDF: https://bimforum.org/wp-content/uploads/2024/12/LOD-Spec-2025-Part-I-Official.pdf) — acesso 10/12/2026 — **trecho**.
34. LiDAR News — USIBD LOA v3.1. https://lidarnews.com/leveraging-the-usibd-level-of-accuracy-loa-v3-1-to-enhance-laser-scanning-project-specifications/ — acesso 10/12/2026 — **trecho**.
35. Planalto — Decreto 10.306/2020. https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10306.htm — acesso 10/12/2026 — **trecho** (Planalto bloqueado).
36. CBIC — "Governo estabelece uso do BIM em obras e serviços de engenharia". https://cbic.org.br/governo-estabelece-uso-do-bim-em-obras-e-servicos-de-engenharia/ — acesso 10/12/2026 — **trecho**.
37. Planalto — Decreto 11.888/2024. https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm (Câmara: https://www2.camara.leg.br/legin/fed/decret/2024/decreto-11888-22-janeiro-2024-795274-publicacaooriginal-170910-pe.html) — acesso 10/12/2026 — **trecho**.
38. gov.br/ObrasGov — Plano de Trabalho da Estratégia BIM BR 2025–2027. https://www.gov.br/obrasgov/pt-br/estrategia-bim-br/plano-de-trabalho-da-estrategia-bim-br-2025-2027 — acesso 10/12/2026 — **trecho**.
39. Sienge — "BIM BR". https://sienge.com.br/blog/bim-br/ — acesso 10/12/2026 — **trecho** (fonte secundária).
40. Effecti — BIM em licitações (art. 19, § 3º). https://effecti.com.br/bim-licitacoes-obras ; LegJur art. 19: https://www.legjur.com/legislacao/art/lei_00141332021-19 — acesso 10/12/2026 — **trecho**.
41. CBIC — Apresentação do Sistema NBR 15965 (2024). https://cbic.org.br/wp-content/uploads/2024/08/240826-cbic-apresentacao-do-sistema-15965-joao-gaspar-1.pdf — acesso 10/12/2026 — **trecho**.
42. Normas.com.br — ABNT NBR ISO 19650-1 e -2. https://www.normas.com.br/visualizar/abnt-nbr-nm/13417/abnt-nbriso19650-2-organizacao-da-informacao-acerca-de-trabalhos-da-construcao-gestao-da-informacao-usando-a-modelagem-da-informacao-da-construcao-parte-2-fase-de-entrega-de-ativos — acesso 10/12/2026 — **trecho**.
43. Embratop — NBR 13.133 (resumo da 2ª edição, 24/08/2021). https://www.embratop.com.br/?p=20248 — acesso 10/12/2026 — **trecho**.
44. Lei 12.334/2010 consolidada e Lei 14.066/2020. https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/L12334.HTM ; https://legis.senado.leg.br/norma/32831491/publicacao/32832315 — acesso 10/12/2026 — **trecho**.
45. Cescon Barrieu — "ANM publica Resolução nº 220/2025". https://cesconbarrieu.com.br/anm-publica-resolucao-no-220-2025-e-atualiza-regras-de-seguranca-de-barragens-de-mineracao/ — acesso 10/12/2026 — **trecho**.
46. Revista Brasileira de Cartografia — artigos sobre LST na UHE Mauá (Lenartovicz, Veiga e Faggion, 2014; Gonçalves e Veiga, 2019). https://seer.ufu.br/index.php/revistabrasileiracartografia/article/download/44744/23758/185176 ; https://seer.ufu.br/index.php/revistabrasileiracartografia/article/download/48308/26975/210151 — acesso 10/12/2026 — **trecho** [VERIFICAR qual URL corresponde a cada artigo].
47. UFPR — Acervo digital, trabalho sobre monitoramento da UHE Mauá. https://acervodigital.ufpr.br/handle/1884/32099 — acesso 10/12/2026 — **trecho**.
48. USP — Dissertação sobre digitalização Scan-to-BIM de usinas hidrelétricas (2024). https://www.teses.usp.br/teses/disponiveis/3/3153/tde-15022024-103151/publico/PauloAugustoGiavoniCorr24.pdf — acesso 10/12/2026 — **trecho**.
49. UFU — TCC Scan-to-BIM de barragens antigas (Mascarenhas de Moraes). https://repositorio.ufu.br/bitstream/123456789/47324/1/LauraComassioChueiri-TCC.pdf — acesso 10/12/2026 — **trecho**.
50. ABC Color — "Finalizó el escaneo 3D de la Central Hidroeléctrica Itaipú" (22/05/2023). https://www.abc.com.py/economia/2023/05/22/finalizo-el-escaneo-3d-de-la-central-hidroelectrica-itaipu/ ; Brasil Energia: https://brasilenergia.com.br/energia/hidrica/itaipu-encerra-fase-de-escaneamento-3d-da-usina ; Canal Solar: https://canalsolar.com.br/itaipu-etapa-decisiva-modernizacao-2026/ — acesso 10/12/2026 — **trecho**.
51. Rádio Cultura Foz — escaneamento das margens (27/07/2020). https://www.radioculturafoz.com.br/2020/07/27/baixa-vazao-do-rio-parana-permite-a-itaipu-trabalho-inedito-de-escaneamento-das-margens — acesso 10/12/2026 — **trecho**.
52. Cintra e Gonçales — "Topografia de túneis com laser scanner terrestre: estudo de caso", *Boletim de Ciências Geodésicas* (2017). https://revistas.ufpr.br/bcg/article/view/51424 — acesso 10/12/2026 — **trecho**.
53. "Accurate estimation of concrete consumption in tunnel lining using terrestrial laser scanning" (PMC10834988). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10834988/ — acesso 10/12/2026 — **trecho**.
54. DNIT — IPR-753, Manual de Projeto de Túneis Rodoviários e Ferroviários. https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/publicacao_ipr_753.pdf — acesso 10/12/2026 — **trecho**.
55. IPT — Guia de Orientação para Inspeções em Pontes, Viadutos e Passarelas de Concreto (NBR 9452:2023), 2025. https://ipt.br/wp-content/uploads/2025/11/Guia-de-Orientacao-para-Inspecoes-em-Pontes-Viadutos-e-Passarelas-de-Concreto.pdf ; catálogo: https://normas.com.br/visualizar/abnt-nbr-nm/5975/abnt-nbr9452-inspecao-de-pontes-viadutos-e-passarelas-procedimento — acesso 10/12/2026 — **trecho**.
56. ANTAC/SBTIC — Modelagem BIM da Ponte Eusébio Matoso a partir de nuvem de pontos. https://eventos.antac.org.br/index.php/sbtic/article/download/617/890/3614 — acesso 10/12/2026 — **trecho**.
57. National Geographic — "Historian uses lasers to unlock mysteries of Gothic cathedrals" (2015). https://www.nationalgeographic.com/adventure/article/150622-andrew-tallon-notre-dame-cathedral-laser-scan-art-history-medieval-gothic ; ENR: https://www.enr.com/articles/46727-laser-scan-data-integral-to-fast-track-rebuild-of-notre-dame-cathedral — acesso 10/12/2026 — **trecho**.
58. Pesquisa FAPESP — "Digitalização de monumentos". https://revistapesquisa.fapesp.br/digitalizacao-de-monumentos/ — acesso 10/12/2026 — **trecho**.
59. UFRGS/LAFOTO — "Projeto IPHAN: como o levantamento foi feito". https://www.ufrgs.br/lafoto/iphan-como-foi-feito/ — acesso 10/12/2026 — **trecho**.
60. IFMG — TCC sobre escaneamento a laser e HBIM em Mariana e Ouro Preto (2025). https://repositorio.ifmg.edu.br/bitstreams/9dd7f862-27a0-4a76-bc11-2cd02fc5802b/download — acesso 10/12/2026 — **trecho** [VERIFICAR correspondência].
61. Revista Gestão & Tecnologia de Projetos (USP) — nuvem de pontos do Museu Paulista. https://revistas.usp.br/gestaodeprojetos/article/download/174457/171760 — acesso 10/12/2026 — **trecho**.
62. Metrópoles — "Saiba como peritos da PF voltam no tempo para solucionar crimes" (02/2025). https://www.metropoles.com/colunas/mirelle-pinheiro/saiba-como-peritos-da-pf-voltam-no-tempo-para-solucionar-crimes — acesso 10/12/2026 — **trecho**.
63. Leica Geosystems — Bruno Pitanga Maia (PF) sobre o caso Jefferson. https://leica-geosystems.com/pt-br/industries/public-safety-security-and-forensics/videos/bruno-pitanga_jeffersons-case — acesso 10/12/2026 — **trecho** (material de fabricante).
64. Agência Minas — PCMG e laser scanners 3D. https://www.agenciaminas.mg.gov.br/news/pdf/121094.pdf — acesso 10/12/2026 — **trecho**.
65. ISO — ISO 7507-4:2010. https://www.iso.org/standard/43660.html ; BSI (API MPMS 2.2D): https://knowledge.bsigroup.com/products/calibration-of-upright-cylindrical-tanks-using-the-internal-electro-optical-distance-ranging-method — acesso 10/12/2026 — **trecho**.
66. Revista Brasileira de Geografia Física (UFPE) — comparação de estação total, GNSS RTK, UAS e laser scanner terrestre. https://periodicos.ufpe.br/revistas/rbgfe/article/download/266544/52386/318283 — acesso 10/12/2026 — **trecho**.
67. PARC (Unicamp, 2022) — BLK360 com alvos e verificação por estação total. https://periodicos.sbu.unicamp.br/ojs/index.php/parc/article/view/8659734 — acesso 10/12/2026 — **trecho**.
68. UFV (2024) — avaliação de precisão posicional (RIEGL VZ-400 × smartphone). https://locus.ufv.br/bitstreams/59a3ba63-92d9-40c3-b773-888408346b18/download — acesso 10/12/2026 — **trecho**.
69. Matterport — "How to Use 3D Scans to Track Construction Progress and Reduce Rework". https://matterport.com/blog/3d-scans-construction-progress — acesso 10/12/2026 — **trecho** (fonte comercial).
70. Wipro — "Digital site inspection: an antidote to profit-killing construction re-work". https://www.wipro.com/engineering-construction-operations/digital-site-inspection-an-antidote-to-profit-killing-construction-re-work/ — acesso 10/12/2026 — **trecho**.
71. COBRAC/UFSC — mudanças da NBR 13133:2021. https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10632/9068/39353 — notas anteriores — **trecho**.
72. CPE Tecnologia / MundoGEO — Seminário Geomática 2011, "Laser Scanner" (RIEGL, Riscan Pro, cubagem de pilhas, barragem de rejeito). https://mundogeo.com/seminarios/geomatica2011/arquivos/magno_xavier_gomes-cpe.pdf — acesso 10/12/2026 — **íntegra** (material de distribuidor; dados de 2011).
73. Porto do Itaqui — decisão de impugnação, edital de escaneamento 3D (2022). https://www.portodoitaqui.com.br/public/_files/arquivos/DECIS%C3%83O%20IMPUGNA%C3%87%C3%83O%20EDITAL%20LRE%20ELETR%C3%94NICA%20005%202022%20-%20escaneamento%203D_64417757cf246.pdf — notas anteriores — **trecho**.
74. DNIT — CRTBIM 2023. https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/bim-no-dnit/mosaico-de-servicos/documentos-tecnicos-bim/CRTBIM__2023.pdf — notas anteriores — **trecho**.
75. *(reservada; não utilizada)*
76. Purdue University — "Terrestrial laser scanning: comparison of time-of-flight and phase based measuring systems" (dissertação). https://docs.lib.purdue.edu/dissertations/AAI1469768 — acesso 10/12/2026 — **trecho** (só resumo).
