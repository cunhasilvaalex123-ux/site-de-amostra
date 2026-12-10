# Serviço 4 — Levantamento Batimétrico

> **Ficha de conhecimento para o site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG).** Versão de 10/12/2026.
> Construída sobre `reports/Base de conhecimento M3T topografia.md` (seção 6) e `research_notes/Base de conhecimento M3T topografia/05_batimetria.md`, com pesquisa nova para fechar lacunas: texto oficial da ANA sobre a Res. Conjunta 127/2022, adoção da S-44 6.2.0, prazos do CEELH, Res. ANM 220/2025, TR do IBAMA de 2026 para Candonga, equipamentos USV atuais e **análise do mercado regional de batimetria**. Segue o padrão de `01-topografia.md` e não o contradiz (SIRGAS2000, ART, NBR 13133:2021 como apoio topográfico).
>
> **Como ler.** Os números entre colchetes [n] remetem à lista de **Fontes** no fim do arquivo. **[VERIFICAR]** marca o que não foi conferido na fonte primária ou tem divergência entre fontes. **[CONFIRMAR COM A M3T]** marca dado da empresa que só ela pode dar. Nada aqui afirma equipamento, barco, equipe, obras realizadas, prazo ou preço da M3T. O único dado visual da empresa é a foto do folder: uma controladora de ecobatímetro da marca CHCNAV num barco, em rio de água barrenta. O modelo exato não foi identificado.
>
> **Limitação de rede nesta sessão.** Foram lidos na íntegra (download direto) documentos de `www.gov.br`: o Voto ANA 169/2021 e o "Perguntas e Respostas" da Res. 127/2022, a página de serviço "Controle de Levantamentos Hidrográficos", a notícia da ANM sobre a Res. 220/2025 e o Termo de Referência do IBAMA de maio/2026 para Candonga. Ficaram bloqueados `marinha.mil.br`, `iho.int`, `planalto.gov.br`, `www2.camara.leg.br`, `metadados.snirh.gov.br`, `chcnav.com`, `comitepiabanha.org.br` e `ofator.com.br`. Para eles usei trechos de busca, sinalizados na lista de fontes.

---

## Checklist de estudo

- [x] **Conceito de batimetria e de levantamento hidrográfico (LH)**: definição técnica, ecobatímetro e diferença entre batimetria e topobatimetria [1][59][60].
- [x] **Monofeixe x multifeixe**: usos e limites, com base nas notas e na IN DNIT 1/2026 [16].
- [x] **Dupla frequência para lama/lodo**: princípio (200 kHz + 24–38 kHz) e necessidade de calibração com amostras [4][5][6].
- [x] **Side-scan e ADCP**: papel complementar (imagem do fundo; vazão) [3]. Por conhecimento técnico geral, sem fonte primária específica.
- [x] **USV (barco autônomo)**: CHCNAV Apache 3 Pro, com ficha de 2026 lida em trecho, e Apache 4 para ADCP [2][3]. Achado novo: a **Cemig abriu licitação para comprar um USV** para os próprios reservatórios [43].
- [x] **GNSS RTK e correções** (velocidade do som, calado, nível d'água, latência, movimento): fluxo reconstituído [58]. Parte vem de conhecimento geral **[VERIFICAR na NORMAM-501]**.
- [x] **IHO S-44**: **achado novo**, a edição **6.2.0 (out/2024) foi adotada pela OHI em abril/2025** (CL 21/2025) e substitui a 6.1.0 como referência vigente [12][13]. Coeficientes da tabela conferidos em fonte acadêmica que reproduz a norma [15]. PDF oficial não lido [VERIFICAR].
- [x] **NORMAM-501/DHN (ex-NORMAM-25)**: renumeração, categorias A/B e CEELH [7][8][10]. **Achado novo:** prazos oficiais de 60 dias para inscrição no CEELH e 10 dias úteis para autorização, serviço gratuito [9].
- [ ] **Isenções da NORMAM-501 para reservatórios e lagoas artificiais**: texto integral bloqueado. A página do gov.br remete ao "item 0201" da antiga NORMAM-25 [9]. **Não afirmar "não precisa de autorização"** [VERIFICAR].
- [x] **Res. Conjunta ANA/ANEEL 127/2022 e atualização de CAV**: **conflito resolvido** com documentos oficiais da ANA lidos na íntegra [17][18]. Há um levantamento ao completar 10 anos de operação comercial (só usinas despachadas pelo ONS). Depois disso, o assoreamento é acompanhado por seções de controle, sem novo levantamento completo a cada 10 anos.
- [x] **Lei 12.334/2010 com a Lei 14.066/2020**: critérios de enquadramento (altura ≥ 15 m; capacidade ≥ 3 hm³) por trechos da versão consolidada [24][25].
- [x] **Res. ANM 220/2025**: publicada em 16/10/2025, com implementação em 2 anos, classificação por dano potencial, **volume** e risco, e revisão periódica por equipes independentes [26]. **Não foi encontrada exigência expressa de batimetria** [VERIFICAR].
- [ ] **Portaria IGAM 08/2023** (parcial): escopo e obrigações gerais confirmados [28][29]. Exigência expressa de batimetria ou curva CAV **não encontrada** [VERIFICAR].
- [x] **Saneamento (lagoas de estabilização)**: regra de 1/3 da altura útil, taxas de acúmulo e batimetria antes e depois da remoção [31][32][33][34].
- [x] **Rio Doce e Candonga**: **achado novo**, o TR do IBAMA de maio/2026 exige modelagem morfológica "atualizada com dados batimétricos" e comparação com batimetrias históricas. O Acordo obriga a Samarco a dragar até 9,15 milhões de m³ [35].
- [x] **Mercado regional de batimetria** (Mantena, GV, Teófilo Otoni, Colatina, Barra de São Francisco, Vale do Aço, ES): nenhuma empresa sediada nessas cidades foi encontrada anunciando batimetria na web. Os executores identificados são de BH, de Vitória ou órgãos públicos [38][39][40][41][42][55]. Ver seção 9.3.
- [x] **Corpos d'água e motores de demanda na região**: UHEs Aimorés, Mascarenhas e Baguari, Candonga, bacia do São Mateus (sede do comitê em Mantena), saneamento, mineração e barramentos rurais [35][44][45][46][47][48][49][50].
- [x] **Entregáveis e formatos**: pacote padrão e conteúdo do relatório [17][20][31].
- [x] **Precisão típica**: instrumental (ecobatímetro) e total (S-44) [1][2][15].
- [ ] **Lista de empresas inscritas no CEELH** (para saber quem na região é cadastrado): página da Marinha bloqueada [VERIFICAR].
- [ ] **PCHs/CGHs nos rios São Mateus, Cotaxé e Cricaré perto de Mantena**: nenhum cadastro encontrado. Só uma CGH/PCH de 5 MW prevista no Cricaré, em São Mateus-ES [52] [VERIFICAR no SIGA/ANEEL].
- [ ] **Potência e operador de Mascarenhas e Baguari; distâncias rodoviárias de Mantena às UHEs**: não confirmados [VERIFICAR].
- [ ] **Preços, produtividade diária e prazos**: sem fonte pública confiável e, por regra do projeto, **não publicar**.
- [ ] **Volume de busca das palavras-chave**: não medido (requer Keyword Planner ou Search Console).

---

## 1. Resumo para o site

**Sugestão de H1:** Levantamento batimétrico: o relevo que está debaixo d'água, medido com precisão

**Subtítulo:** Batimetria e topobatimetria de represas, reservatórios, rios, lagoas de tratamento e barragens, com ecobatímetro e GNSS RTK, em Mantena, no Vale do Rio Doce e no noroeste do Espírito Santo. [CONFIRMAR COM A M3T a área de atendimento]

**Parágrafo de abertura (cerca de 80 palavras):**
> Quanto de água cabe de fato na sua represa? Quanto de lodo ou sedimento já ocupou o fundo? A batimetria responde com números. Com ecobatímetro integrado a GNSS RTK, medimos a profundidade ponto a ponto e geramos mapa do fundo, curvas, seções e a curva cota-área-volume, tudo ligado às margens e ao sistema oficial SIRGAS2000. A M3T está entre as poucas empresas da região de Mantena e da divisa MG–ES que oferecem esse serviço, sem que você precise trazer uma equipe de capital.

*(Antes de publicar: confirmar com a M3T equipamento próprio, embarcação, ART em todo levantamento e área atendida. A frase sobre "poucas empresas" está sustentada na seção 9.3. **Não usar "a única"**.)*

**3 bullets de benefício:**
- **Volume real, não estimado.** Curva cota-área-volume e cálculo de assoreamento ou lodo para operar, outorgar, dragar ou cumprir exigência de ANA/ANEEL, órgão ambiental ou fiscalização de barragens [17][31].
- **Fundo e margem num só modelo.** A batimetria se une à topografia e ao drone das margens num modelo digital contínuo terra–água, pronto para projeto, volume e modelagem de cheias [20].
- **Equipe da região.** Mobilização a partir de Mantena para represas, rios e lagoas do Vale do Rio Doce e do noroeste capixaba [CONFIRMAR COM A M3T].

**CTA:** "Fale com um especialista em batimetria. Envie pelo WhatsApp a localização do lago, represa ou trecho de rio (link do Google Maps), o tamanho aproximado do espelho d'água e o que você precisa saber: volume, assoreamento, lodo, dragagem ou projeto." (Botão: **Solicitar orçamento de batimetria**, que abre o formulário com o serviço já selecionado. Sem preço.)

---

## 2. O que é (aprofundado)

### 2.1 Definição
**Batimetria** é a medição da profundidade de corpos d'água e a representação do relevo do fundo, o equivalente "submerso" da altimetria na topografia. O instrumento padrão é o **ecobatímetro** (ecossonda): um transdutor emite um pulso acústico, mede o tempo até o eco voltar do fundo e converte esse tempo em profundidade usando a velocidade do som na água [59]. Cada profundidade é associada a uma posição medida por **GNSS RTK**. Assim, cada ponto do fundo ganha coordenadas X, Y e cota, como num levantamento topográfico [58].

A Marinha chama o conjunto dessas operações de **Levantamento Hidrográfico (LH)**. Quando executado em águas jurisdicionais brasileiras por entidade de fora da Marinha, ele é controlado pela NORMAM-501/DHN [7][9]. O Confea inclui os levantamentos **batimétricos** entre as atribuições do engenheiro agrimensor e cartógrafo (Res. 1.095/2017) [54].

**Texto atual da M3T, mantido e corrigido.** O texto do folder ("ciência que estuda e mede a profundidade de corpos d'água, como oceanos, mares, lagos e rios… ecossondas e sonares…") está correto, mas fala de "relevo submarino" e de oceanos, enquanto o mercado da M3T é de **águas interiores**: represas, reservatórios, rios, lagoas de ETE e barragens. Sugestões:
1. trocar "relevo submarino" por "relevo do fundo (relevo subaquático)";
2. usar **ecobatímetro**, termo técnico mais comum (o site atual diz "ecômetros");
3. dizer que a profundidade vira **cota** e **volume**, que é o que o cliente compra.

### 2.2 Batimetria, topobatimetria e levantamento hidrográfico
- **Batimetria**: só a parte molhada (profundidades).
- **Topobatimetria**: batimetria + topografia das margens e da faixa seca até a cota máxima do reservatório, num único modelo. É o termo usado pela ANA para a atualização de curvas CAV [17][19].
- **Levantamento hidrográfico**: termo amplo da Marinha e da OHI. Inclui batimetria, maré ou nível d'água, correntes e natureza do fundo [7][12].

### 2.3 Profundidade não é cota
O ecobatímetro mede **profundidade** (distância da superfície ao fundo). O nível d'água varia com a chuva, a operação da usina e a maré. Por isso a profundidade precisa ser **reduzida a um referencial vertical fixo** (altitude oficial do IBGE ou referência da usina) para virar **cota do fundo**. Com GNSS RTK, a cota do fundo sai da altitude da antena menos a altura da antena sobre o transdutor, menos o calado, menos a profundidade medida. Outra forma é usar réguas linimétricas niveladas a uma RN [58] [conhecimento técnico geral, VERIFICAR procedimento detalhado na NORMAM-501]. Sem essa redução, comparar duas campanhas (assoreamento, dragagem) dá erro.

### 2.4 Por que o som, e não o laser ou a foto
Luz e radar quase não penetram água turva. O som atravessa bem a água e reflete no fundo. Drones com fotogrametria e LiDAR topográfico medem só a margem e a faixa seca. Existe LiDAR batimétrico (laser verde), mas ele depende de água clara e é raro em rios barrentos como o Doce [conhecimento técnico geral]. Por isso, na região, a solução padrão é **ecobatímetro na água + drone ou GNSS na margem**.

---

## 3. Quando o cliente precisa

### 3.1 Concessionária de energia e donos de PCH/CGH (ex.: CEMIG)
- **Atualização das tabelas cota-área-volume (CAV)**: usinas despachadas centralizadamente pelo ONS devem fazer o levantamento ao completar **10 anos de operação comercial**. O projeto vai à ANA até 6 meses antes, e o relatório até 18 meses após a aprovação. Depois disso, o assoreamento é acompanhado por **seções de controle** [17][18].
- **Monitoramento sedimentométrico e assoreamento** perto de tomada d'água, vertedouro e canal de fuga. PCHs e CGHs não despachadas pelo ONS também têm obrigações de monitoramento hidrológico pela Res. 127/2022, que vale para aproveitamentos acima de 1 MW [17] [VERIFICAR o escopo exato por porte].
- **Indicador de mercado:** a própria Cemig abriu licitação para comprar um barco autônomo (USV) para levantamentos hidrográficos dos reservatórios: acompanhar o fundo, planejar dragagem e o volume útil [43]. Isso mostra que a demanda existe, e também que a concessionária pode internalizar parte do serviço.

### 3.2 Saneamento (ex.: COPASA, SAAEs, CESAN no ES)
- **Lagoas de estabilização**: medir a camada de lodo e decidir o momento da limpeza. A recomendação clássica é limpar quando o lodo chega a cerca de **1/3 da altura útil** [31]. Taxas medidas por batimetria ficaram em cerca de 10 e 18 cm/ano no caso estudado [32].
- **Medição da remoção de lodo**: batimetria antes e depois, para pagar a empreiteira pelo volume efetivamente removido. Termos de referência públicos incluem a batimetria como etapa da remoção [34].
- **Captações e barragens de abastecimento**: volume útil, assoreamento junto à tomada d'água, posição de bombas flutuantes.

### 3.3 Mineração (ex.: CSN, Toledo Mineração; pedreiras de granito na divisa)
- **Barragens de rejeito e de água**: o volume do reservatório entra no enquadramento na PNSB (≥ 3 hm³) [24] e na classificação da ANM, agora baseada em dano potencial, **volume** e categoria de risco [26].
- **Revisão periódica de segurança, dam break e descaracterização**: a geometria atual do reservatório é insumo técnico [26] [inferência de prática].
- **Cavas inundadas e bacias de decantação**: cubagem de material submerso, balanço hídrico, planejamento de bombeamento.

### 3.4 Produtor rural, piscicultura e irrigação
- **Represas e barramentos para irrigação e dessedentação**: volume real para a outorga e para o cadastro de barragens. Um exemplo mineiro de batimetria com curva CAV comparando 2013 e 2019 é a represa do Rio Piumhi [56]. Em MG, as barragens de usos múltiplos seguem a Portaria IGAM 08/2023 [28][29].
- **Assoreamento de açudes** e planejamento de desassoreamento. Barraginhas (pequenas bacias de captação de enxurrada) normalmente dispensam batimetria; o serviço faz sentido para açudes maiores [inferência].
- **Tanques e viveiros de piscicultura**: volume e profundidade para manejo [inferência de prática].

### 3.5 Prefeituras, comitês de bacia e órgãos públicos
- **Estudos de cheias e mapeamento de inundação**: seções topobatimétricas de rios urbanos. Exemplos regionais: o Serviço Geológico do Brasil levantou seções topobatimétricas em **Governador Valadares** e **Colatina** para estudar a planície de inundação [40][41]. O IBIO/AGB Doce contratou topografia e batimetria para estudos de cheias e de rompimento de barragens na bacia do Rio Doce [39].
- **Pontes, travessias e obras de arte**: perfil do leito e erosão junto a pilares.
- **Lagoas urbanas e reservatórios**: o TCE-MG usou mapas batimétricos como evidência em auditoria da Lagoa da Pampulha [38].

### 3.6 Rio Doce: reparação e monitoramento (ex.: projetos ligados à antiga Fundação Renova)
- **Candonga (UHE Risoleta Neves)**: o TR do IBAMA de **maio/2026** pede modelagem morfológica do reservatório "atualizada com dados batimétricos" e comparação com levantamentos batimétricos históricos, pré e pós-rompimento, desde o início da operação em 07/09/2004. O Acordo obriga a Samarco a dragar até **9,15 milhões de m³** de rejeitos/sedimentos [35].
- **Antes e depois de dragagens** e após grandes cheias, que remobilizam o rejeito [36].
- A **Fundação Renova foi extinta em 2025**. Na página, citar apenas como cliente histórico ("projetos de reparação socioambiental na bacia do Rio Doce"). A demanda atual vem da Samarco e do poder público [53].

### 3.7 Construtoras, projetistas e Judiciário (ex.: TJMG, Ster Engenharia, Ello Ambiental)
- **Projeto de captação, enrocamento, cais, travessia de duto** e obras em margem.
- **Perícia**: volume de açude em disputa, assoreamento causado por obra vizinha, dano ambiental em curso d'água [inferência de prática].
- **Licenciamento ambiental**: caracterização de lagoas, reservatórios e trechos de rio.

---

## 4. Tipos / modalidades

| Modalidade | O que é | Para que serve | Entregável |
|---|---|---|---|
| **Batimetria monofeixe (single-beam)** | Um feixe vertical sob o barco; mede uma linha de pontos ao longo do trajeto [1][16]. | Volume, assoreamento, CAV, lagoas, rios. É o padrão em águas interiores. | Planta batimétrica, MDT, isóbatas, seções, volumes. |
| **Batimetria multifeixe (multibeam)** | Leque de dezenas a centenas de feixes; cobre uma faixa contínua do fundo [16]. | Cobertura total (Ordem Especial/Exclusiva da S-44), inspeção de estruturas, travessias críticas, obstáculos [12][15]. | Nuvem de pontos densa, MDT de alta resolução. |
| **Dupla frequência** | Duas frequências simultâneas: alta (ex.: 200 kHz) reflete no topo da lama; baixa (24–38 kHz) penetra até a camada mais firme [4][5][6]. | Espessura de lodo em lagoas de ETE, sedimento fino em reservatórios. **Precisa de calibração com amostras** [5]. | Duas superfícies (topo do lodo e fundo firme) e volume de lodo. |
| **Topobatimetria** | Batimetria + topografia (GNSS, estação total ou drone) das margens até a cota máxima [19]. | Curva cota-área-volume completa, modelagem de cheias, projeto. | MDT contínuo terra–água, tabela e curva CAV. |
| **Seções transversais (topobatimétricas)** | Perfis do leito e das margens em pontos escolhidos do rio [40][41]. | Modelagem hidráulica (HEC-RAS), estações fluviométricas, seções de controle de assoreamento [17]. | Perfis em planta e planilha, relatório. |
| **Batimetria com USV (barco autônomo)** | Barco não tripulado com GNSS, IMU e ecobatímetro [2]. | Águas rasas, lagoas de esgoto, áreas de risco. Reduz a exposição da equipe. | Mesmos produtos do monofeixe. |
| **Sonar de varredura lateral (side-scan)** | Imagem acústica do fundo, não profundidade precisa [conhecimento técnico geral]. | Achar troncos, tubulações, estruturas, erosão em pilares. | Mosaico de imagem do fundo. |
| **ADCP** | Perfilador acústico de correntes; mede vazão e também a profundidade [3]. | Hidrometria, captações, vazão em rios. Complementar à batimetria. | Vazão, perfil de velocidades, seção. |
| **Batimetria de controle de dragagem** | Levantamentos pré e pós-dragagem com o mesmo método e o mesmo referencial [51]. | Medição contratual do volume dragado. | Comparativo de superfícies, volume de corte. |

**Na copy do site**, listar só as modalidades que a M3T de fato executa [CONFIRMAR COM A M3T: monofeixe? dupla frequência? USV? multifeixe? side-scan? ADCP?]. A foto do folder indica, no mínimo, ecobatímetro CHCNAV operado de barco.

---

## 5. Como a M3T trabalha — passo a passo

*(Fluxo genérico do mercado, baseado em norma e literatura. Ajustar à prática real da M3T antes de publicar.)*

1. **Conversa inicial (WhatsApp).** Objetivo (volume, assoreamento, lodo, dragagem, projeto, exigência de órgão), localização, tamanho do espelho d'água, acesso para barco, presença de macrófitas, profundidade aproximada, prazo de entrega do cliente ao órgão.
2. **Enquadramento técnico e legal.** Definir a precisão necessária, tomando a S-44 como referência [12][15]; verificar se o trabalho cai na NORMAM-501 (Categoria A ou B) e se há exigência da ANA (Res. 127/2022) ou de órgão ambiental [9][17]. Emitir a ART (ver `01-topografia.md`, seção 8).
3. **Planejamento de linhas.** Linhas principais transversais ao eixo do rio ou reservatório, com espaçamento definido pela escala e pela finalidade, mais **linhas de verificação** cruzadas para controle de qualidade [conhecimento técnico geral, VERIFICAR percentuais na NORMAM-501]. Seções de controle fixas quando o objetivo é monitorar assoreamento ao longo dos anos [17].
4. **Apoio geodésico.** Implantar ou ocupar marcos em SIRGAS2000 com altitude oficial ou referência da usina; base RTK ou NTRIP; réguas niveladas quando necessário (mesma lógica do serviço de topografia).
5. **Calibrações em campo** [58] [conhecimento técnico geral]:
   - **velocidade do som** na água (perfilador ou *bar check*, uma placa a profundidade conhecida);
   - **calado** e *offsets* entre antena GNSS e transdutor;
   - **latência** entre posição e profundidade;
   - **movimento** (heave, pitch, roll), quando há ondas ou multifeixe.
6. **Sondagem.** Navegação guiada pela controladora ao longo das linhas planejadas, registro contínuo de posição e profundidade [58]. Em águas rasas ou contaminadas, USV [2].
7. **Validação do lodo (se dupla frequência).** Amostragem ou sondagem física (régua com disco, amostrador) para calibrar a espessura lida pelo ecobatímetro [5].
8. **Topografia das margens.** GNSS, estação total ou drone na faixa seca até a cota máxima, para fechar o modelo terra–água.
9. **Processamento.** Limpeza de *spikes*, bolhas, vegetação e "fundo falso"; redução ao referencial vertical; interpolação (TIN, krigagem); geração de MDT, isóbatas, seções; cálculo de volumes e da tabela CAV; análise de incerteza [conhecimento técnico geral].
10. **Entrega.** Relatório técnico com metodologia, calibrações, incertezas e ART; arquivos CAD, GIS e planilhas (seção 7).
11. **Campanhas futuras (opcional).** Repetir as mesmas seções e o mesmo referencial para medir assoreamento ou acúmulo de lodo ao longo do tempo [17][32].

---

## 6. Tecnologia, equipamentos e precisão

### 6.1 Tabela de valores de referência

| Item | Valor | Fonte | Observação |
|---|---|---|---|
| Ecobatímetro monofeixe CHCNAV D230: frequência | 200 kHz | [1] | Exemplo de mercado. **Não é o equipamento confirmado da M3T.** |
| D230: faixa de profundidade | 0,15 m a 200 m | [1] | |
| D230: precisão de sondagem | 0,01 m + 0,1% × profundidade | [1] | A 10 m: cerca de 2 cm (componente instrumental). |
| USV CHCNAV Apache 3 Pro: ecobatímetro D270 | 200 kHz; faixa 0,1–200 m (ficha ©2026) ou 0,2–40 m (ficha antiga); resolução 3 mm | [2] | Fichas divergem na faixa [VERIFICAR]. |
| Apache 3 Pro: casco | cerca de 10 kg, IP67, até 10 h de autonomia a 1,5 m/s, desvio de obstáculos por radar milimétrico | [2] | |
| USV CHCNAV Apache 4 | carga útil até 35 kg; poço para ADCP (SonTek M9, RiverPro e outros) | [3] | Voltado a vazão. |
| Dupla frequência típica | 200 kHz + 24–33 kHz (ou 38/50 kHz) | [4][5][6] | Frequência baixa ótima depende do local [6]. |
| GNSS RTK (posição) | da ordem de 1–2 cm horizontal e 2–3 cm vertical em boas condições | conhecimento técnico geral (ver `01-topografia.md`, seção 6) | No barco, somam-se balanço, latência e calado. |

### 6.2 Precisão total: S-44 6ª edição (referência internacional)
A incerteza vertical total admissível (TVU, 95% de confiança) é **TVU = √(a² + (b·d)²)**, em que *d* é a profundidade [15]. Valores da tabela (conferidos em fonte acadêmica que reproduz a norma; PDF oficial da OHI não lido nesta sessão) [15] [VERIFICAR na Tabela 1 da S-44 6.2.0]:

| Ordem | a | b | THU (horizontal) | Exemplo de TVU a 10 m |
|---|---|---|---|---|
| Exclusiva | 0,15 m | 0,0075 | 1 m | ≈ 0,17 m (confirmado em fonte acadêmica [15]) |
| Especial | 0,25 m | 0,0075 | 2 m | ≈ 0,26 m |
| 1a / 1b | 0,50 m | 0,013 | 5 m + 5% d | ≈ 0,52 m |
| 2 | 1,00 m | 0,023 | 20 m + 10% d | ≈ 1,03 m |

**Leitura para o cliente:** o ecobatímetro mede com precisão centimétrica, mas o resultado final, que soma posição, nível d'água, velocidade do som, balanço do barco e interpolação, fica tipicamente na casa de **centímetros a poucos decímetros** em reservatórios rasos e calmos. Para o site, escrever "precisão compatível com as ordens da S-44 (OHI)" **somente se a M3T calcular e informar a incerteza no relatório** [CONFIRMAR COM A M3T].

### 6.3 Fatores que pioram a precisão (para o relatório e para a FAQ)
- Fundo com **lama fluida**: a frequência alta "vê" o topo da lama, a baixa vê o fundo firme. O "fundo" depende da definição adotada [5].
- **Macrófitas e galhadas**: falsos ecos e áreas sem retorno.
- **Bolhas e turbulência** (vertedouros, hélice), ondas e vento.
- **Água muito rasa** (< 0,2–0,5 m, conforme o equipamento): abaixo da faixa mínima do transdutor [1][2].
- Variação de **nível d'água** durante a campanha, sem controle por RTK ou régua.

### 6.4 Software e formatos (genérico)
Controladora com app hidrográfico (navegação por linhas e registro sincronizado de GNSS e profundidade) [58]; pós-processamento em software hidrográfico ou CAD/GIS; saídas em XYZ, LAS, DWG/DXF, SHP/GeoPackage, GeoTIFF e XLSX [conhecimento técnico geral]. Os modelos e softwares da M3T são [CONFIRMAR COM A M3T].

---

## 7. Entregáveis

### 7.1 Pacote típico
- **Planta batimétrica / topobatimétrica** (PDF assinado e DWG), com isóbatas ou curvas de nível do fundo e referencial vertical declarado.
- **Modelo Digital do Terreno** submerso e integrado terra–água (GeoTIFF, TIN ou LandXML).
- **Seções transversais e longitudinais** (perfis).
- **Tabela e curva cota-área-volume (CAV)** em XLSX e gráfico [17][20].
- **Cálculo de volumes**: volume útil e total; assoreamento (diferença entre campanhas ou entre o MDT atual e o projeto original); lodo (topo do lodo x fundo firme); dragagem (pré x pós) [31][51].
- **Arquivo de pontos** (XYZ/CSV/LAS) e arquivos GIS (SHP/GeoPackage).
- **Relatório técnico**: objetivo, área, equipamentos, calibrações (velocidade do som, calado, latência), referencial horizontal e vertical, linhas e cobertura, controle de qualidade (linhas de verificação), incerteza estimada, limitações (vegetação, áreas sem dado), resultados e **ART**.

### 7.2 Por finalidade
| Finalidade | Entregável-chave |
|---|---|
| Usina despachada pelo ONS (Res. 127/2022) | Projeto e Relatório de Atualização das tabelas CAV no formato das diretrizes da ANA; dados geográficos do reservatório, seções de controle e modelo digital [17][18][20]. |
| Lagoa de ETE | Espessura e volume de lodo, altura útil restante, mapa de distribuição do lodo [31]. |
| Dragagem | Comparativo pré/pós com volume medido por área de cálculo [51]. |
| Barragem (PNSB, ANM, IGAM) | Volume do reservatório, curva CAV, seções para dam break [24][26]. |
| Estudo de cheias | Seções topobatimétricas georreferenciadas, compatíveis com HEC-RAS [39][40]. |

---

## 8. Base legal e normativa

| Norma | O que diz (relevante para batimetria) | Status em dez/2026 | Fonte | Verificado na fonte primária? |
|---|---|---|---|---|
| **IHO S-44 — Normas para Levantamentos Hidrográficos** | Define ordens (Exclusiva, Especial, 1a, 1b, 2) com limites de TVU/THU e cobertura. A Ordem Exclusiva foi criada na 6ª edição [12][14]. | **Edição 6.2.0 (out/2024), adotada pela OHI em abril/2025** (CL 21/2025). Há versão em português da 6ª edição [12][13][14]. | [12][13][14][15] | **Não** (iho.int bloqueado; trechos). |
| **NORMAM-501/DHN** (ex-NORMAM-25) | Autorização e controle de LH em águas jurisdicionais brasileiras por entidades de fora da Marinha. Categoria A (dados para cartas náuticas, segue a S-44) e Categoria B (sem esse propósito; recomenda os procedimentos da A). Executantes não dispensados se inscrevem no **CEELH** [7][8][10]. | **Vigente.** Portaria DHN/DGN/MB nº 19, de 21/09/2023, renumerou a NORMAM-25 [7]. | [7][8][10][11] | **Não** (marinha.mil.br bloqueado). |
| **Serviço "Controle de Levantamentos Hidrográficos" (gov.br)** | Inscrição no CEELH: **60 dias**. Autorização de LH sem estrangeiros: **10 dias úteis**. Com estrangeiros: 180 dias. **Serviço gratuito.** Dispensas: "item 0201, Seção I, Cap. 2" da norma [9]. | Página **ainda cita "NORMAM-25"** (desatualizada quanto ao nome) [9]. Certificado do CEELH válido por 3 anos, segundo fonte secundária [11] [VERIFICAR]. | [9][11] | **Sim** (página lida na íntegra). |
| **Res. Conjunta ANA/ANEEL nº 127/2022** | Condições para monitoramento hidrológico de aproveitamentos > 1 MW. Usinas despachadas pelo ONS fazem levantamento ao completar **10 anos de operação comercial**: projeto à ANA até 6 meses antes; relatório até 18 meses após a aprovação. **Não são mais exigidos levantamentos completos a cada 10 anos**; o assoreamento segue por **seções de controle**, conforme diretrizes [17][18]. | **Vigente desde 01/01/2023**; revogou a Res. Conjunta 3/2010 [17][19]. | [17][18][19][21] | **Sim**, em documentos oficiais da ANA (Voto 169/2021 e Perguntas e Respostas, set/2022). O texto da resolução em si não foi lido [VERIFICAR artigo]. |
| **Res. Conjunta ANA/ANEEL nº 3/2010** | Exigia atualização da CAV a cada 10 anos para usinas despachadas pelo ONS [17][20]. | **Revogada** (a partir de 31/12/2022). Não citar como vigente. | [17][20] | Sim (Voto ANA). |
| **Lei 12.334/2010 (PNSB), alterada pela Lei 14.066/2020** | Aplica-se, entre outros critérios, a barragens com altura ≥ 15 m (medida, após 2020, do pé do talude de jusante à crista) **ou capacidade total ≥ 3.000.000 m³**, ou com resíduos perigosos, ou dano potencial médio/alto, ou risco alto [24][25]. A lei não exige batimetria de forma nominal; o volume é critério de enquadramento [inferência]. | **Vigente.** Versão consolidada citada como atualizada até a Lei 15.355/2026 [24] [VERIFICAR]. | [24][25] | **Não** (planalto e camara.leg.br bloqueados; trechos). |
| **Res. ANM nº 220/2025** | Segurança de barragens de mineração. Classificação por **dano potencial associado, volume e categoria de risco** (alinhada à Res. CNRH 241/2024). Revisão periódica por **equipes externas e independentes** [26]. Exigência expressa de batimetria **não encontrada**. | Publicada em 16/10/2025; **implementação em 2 anos**. Substitui a Res. 95/2022, que fica **revogada a partir de 02/08/2027** (data harmonizada com as fichas 03 e 06 e o relatório geral) [26]. | [26][27] | **Sim** (notícia oficial da ANM lida). Texto da resolução não lido. |
| **Portaria IGAM nº 08/2023 (MG)** | Consolida regras de segurança de barragens de **usos múltiplos** fiscalizadas pelo IGAM; cadastro, PSB, PAE, revisão periódica; revogou as Portarias 02 e 03/2019 [28][29]. Exigência expressa de batimetria **não encontrada**. | **Vigente** (publicada em 17/03/2023) [29]. | [28][29][30] | **Não** (trechos de escritórios de advocacia). |
| **Res. Confea 1.095/2017 e ART** | Batimetria entre as atribuições do engenheiro agrimensor e cartógrafo; ART obrigatória em serviço de engenharia [54]. | Vigente. | [54] | Não (trecho). |
| **IN DNIT nº 1/2026** | Especificações de levantamentos aquaviários com monofeixe e multifeixe; cita a NORMAM-501 e a S-44 [16]. | Publicada em 19/02/2026 [16]. Aplica-se a hidrovias federais, não a represas, mas serve de referência técnica. | [16] | Não (trecho). |
| **ABNT** | **Não há NBR específica de batimetria.** O apoio topográfico segue a NBR 13133:2021 (ver `01-topografia.md`). | — | notas anteriores | — |

**Como falar disso no site (sem prometer o que não foi verificado):**
- "Seguimos as diretrizes da S-44 (OHI) e da NORMAM-501/DHN" → só se for a prática real [CONFIRMAR COM A M3T].
- **Não** escrever "batimetria em represa não precisa de autorização da Marinha". Escrever: "Verificamos em cada caso se o levantamento exige autorização da Marinha (NORMAM-501)."
- Citar a Res. Conjunta **127/2022**, nunca a 3/2010; citar **NORMAM-501**, nunca NORMAM-25.

---

## 9. Argumentos de venda e diferenciais

### 9.1 O que o cliente ganha (com base em fonte)
- **Decisão com número real.** A capacidade de um reservatório muda com o assoreamento. A ANA criou um processo próprio para atualizar as tabelas CAV justamente por isso [17][20].
- **Gastar menos com remoção de lodo.** Limpar a lagoa na hora certa (≈ 1/3 da altura útil) e pagar só pelo volume realmente removido, medido antes e depois [31][34].
- **Cumprir exigência com antecedência.** Prazos claros da ANA (projeto 6 meses antes dos 10 anos de operação) e do CEELH (60 dias para inscrição; 10 dias úteis para autorização) [9][18].
- **Um único fornecedor para fundo e margem.** A M3T já faz topografia, drone e laser scanner: o modelo terra–água sai de uma só equipe e de um só referencial [CONFIRMAR COM A M3T que executa os dois na mesma obra].

### 9.2 Riscos de contratar mal
- Batimetria **sem redução de nível** ou sem referencial declarado: não serve para comparar com a próxima campanha.
- Lodo medido só com 200 kHz, **sem calibração**: volume de lodo subestimado ou superestimado [5].
- Relatório **sem incerteza nem calibração**: não se sustenta em auditoria (o TCE-MG já analisou mapas batimétricos em auditoria [38]).
- Equipe de fora da região: custo e prazo de mobilização maiores. É inferência, mas coerente com a distância das capitais.

### 9.3 Análise de escassez regional (evidência para o diferencial)

**Pergunta:** a afirmação do dono ("uma das únicas da região que faz batimetria") se sustenta?

**Método:** buscas web em dez/2026 por "batimetria" / "levantamento batimétrico" combinadas com Governador Valadares, Teófilo Otoni, Colatina, Barra de São Francisco, Linhares, Ipatinga, Caratinga, Manhuaçu, Vale do Aço e "Vitória/ES"; mais a busca da pesquisa anterior por empresas de topografia nessas cidades.

**Achados:**
1. **Nenhuma empresa sediada em GV, Teófilo Otoni, Colatina, Barra de São Francisco, Linhares ou no Vale do Aço foi encontrada anunciando batimetria** na web. As buscas retornaram apenas estudos e documentos técnicos [39][40][41][42]. A pesquisa anterior já tinha apontado que essas cidades não têm sites de empresas de topografia, e que o único concorrente local em Mantena (W&W Topografia) é recente e sem site [57].
2. **Quem executou batimetrias na bacia do Rio Doce vem de fora da região:**
   - **Consominas Engenharia** (sede em Belo Horizonte) foi contratada pelo IBIO/AGB Doce (Governador Valadares) para topografia e batimetria em estudos de cheias e rompimento de barragens na bacia [39]. A mesma empresa produziu batimetrias da Lagoa da Pampulha em 2014 e 2017–2018 [38].
   - **Engetop** (BH) fez batimetrias da Pampulha em 2019–2020 [38].
   - **Seatech** (empresa nacional de hidrografia) aparece em levantamento monofeixe no litoral do ES (Aracruz), contexto portuário [42].
   - O **Serviço Geológico do Brasil (CPRM)** levantou com equipe própria as seções topobatimétricas de Governador Valadares e Colatina [40][41].
3. **Grandes clientes podem internalizar:** a Cemig abriu licitação para comprar um USV próprio [43].
4. Em Governador Valadares há empresa de topografia listada (Lince Topografia e Engenharia), sem menção a batimetria [55]. Anúncios genéricos de "topografia, georreferenciamento e batimetria" existem em portais de classificados, sem sede comprovada na região [55] [VERIFICAR].

**Conclusão (para a copy):** a evidência sustenta que a M3T é **uma das poucas empresas sediadas no leste de Minas e na divisa com o Espírito Santo que oferecem batimetria**. A concorrência efetiva vem de empresas de Belo Horizonte, de Vitória e de equipes próprias de órgãos e concessionárias. A evidência **não** sustenta "a única", e a busca web não enxerga empresas sem presença online. Frases seguras:
- "Uma das poucas empresas da região a oferecer levantamento batimétrico."
- "Batimetria com equipe sediada no Vale do Rio Doce, sem custo de mobilização de capital."
- **Evitar:** "a única da região", "a primeira", "líder em batimetria".

**Para reforçar com prova (pendências):** foto real da M3T embarcada, número de corpos d'água já levantados, clientes de batimetria autorizados a aparecer, inscrição no CEELH (se houver) [CONFIRMAR COM A M3T].

### 9.4 Corpos d'água e motores de demanda perto de Mantena

| Corpo d'água / setor | Dado com fonte | Por que gera demanda |
|---|---|---|
| **Bacia do Rio São Mateus** (braços Norte/Cotaxé e Sul/Cricaré) | O **Comitê da Bacia do Rio São Mateus (CBH-SM1) tem sede em Mantena** [48]. O braço Norte tem 244 km e o Sul (Cricaré), 188 km [49]. A carta do SGB de Mantena indica o "Rio Cricaré ou Braço Sul" junto à cidade [50] [VERIFICAR qual braço cruza a área urbana]. Em set/2025 o comitê tratou da **cobrança pelo uso da água**, que trará recursos para projetos na bacia [48]. | Represas rurais, captações, projetos de recuperação, eventuais estudos do comitê. |
| **UHE Aimorés** (Rio Doce, divisa MG–ES) | 330 MW (3 × 110 MW), fio d'água, operação desde 2005, Aliança Energia [44]. Estudos acadêmicos usaram batimetrias de 2008 e 2011 e apontam assoreamento nas seções de montante [47]. | CAV e seções de controle (Res. 127/2022), assoreamento, sedimento do Fundão [17][47]. |
| **UHE Mascarenhas** (Rio Doce, Baixo Guandu-ES) | Aparece entre as usinas a fio d'água monitoradas pela ANA e pelo ONS [46]. Potência e operador [VERIFICAR]. | Idem. |
| **UHE Baguari** (Rio Doce, região de GV) | Reservatório de **13,79 km²** e volume total de **34,91 milhões de m³** (PAE da usina) [45]. Potência [VERIFICAR]. | Idem; enquadrada na PNSB pelo volume [24]. |
| **UHE Risoleta Neves (Candonga)** | TR do IBAMA (mai/2026) exige batimetria atualizada e comparação histórica; dragagem de até 9,15 milhões de m³ [35]. | Grande demanda de batimetria e controle de dragagem nos próximos anos. Fica no alto Rio Doce, longe de Mantena [VERIFICAR distância]. |
| **Rio Doce, cidades ribeirinhas** | Seções topobatimétricas em GV e Colatina para planície de inundação [40][41]; plano de estudos de cheias da AGB Doce [39]. | Estudos de cheias, pontes, captações (ex.: captação por bombas no Rio Doce em GV). |
| **Hidrelétricas novas no ES** | Previsão de usina de cerca de 5 MW no rio Cricaré, em São Mateus-ES, com obras a partir de 2027 [52] [VERIFICAR]. | Topobatimetria de projeto e CAV. |
| **Saneamento** | Lagoas de estabilização são comuns em ETEs do interior [31]. Quais ETEs da região usam lagoas [VERIFICAR com COPASA/SAAEs]. | Medição de lodo e controle de remoção. |
| **Mineração e rochas ornamentais** | ES e MG são os principais polos de rochas ornamentais; há lavras de granito em Barra de São Francisco (pesquisa anterior). | Bacias de decantação, cavas inundadas, barragens de mineração (Res. ANM 220/2025) [26]. |
| **Agropecuária, irrigação e piscicultura** | Barragens de usos múltiplos sob a Portaria IGAM 08/2023 [28]. | Volume de açudes para outorga e cadastro, desassoreamento, tanques. |

---

## 10. Perguntas frequentes

1. **O que é batimetria?**
   É o "levantamento topográfico do fundo" de represas, rios e lagoas. Um aparelho chamado ecobatímetro mede a profundidade com ondas sonoras, e um GNSS de precisão marca a posição de cada ponto. O resultado é um mapa do fundo com cotas e volumes.

2. **Para que serve, na prática?**
   Para saber o volume real de uma represa, quanto ela já assoreou, quanto lodo tem numa lagoa de tratamento, quanto foi dragado, e para projetar captações, pontes e obras na margem.

3. **Qual a diferença entre batimetria e topobatimetria?**
   A batimetria mede só a parte coberta de água. A topobatimetria junta essa medição com a topografia das margens, formando um modelo único do terreno, de dentro e de fora da água. É o que se usa para a curva cota-área-volume.

4. **O que é a curva cota-área-volume?**
   É a tabela que diz, para cada nível da água, qual a área alagada e o volume armazenado. Usinas, barragens e outorgas usam essa curva para operar e planejar [17].

5. **Minha usina precisa refazer a batimetria a cada 10 anos?**
   Depende. Pela Res. Conjunta ANA/ANEEL 127/2022, as usinas despachadas pelo ONS fazem o levantamento ao completar 10 anos de operação comercial. Depois disso, o assoreamento é acompanhado por seções de controle, sem novo levantamento completo obrigatório a cada 10 anos [18]. Para outros casos, vale o que o órgão fiscalizador pedir.

6. **Dá para medir o lodo de uma lagoa de esgoto?**
   Sim. Usa-se ecobatímetro de dupla frequência, de preferência conferido com amostras ou sondagem física. O resultado é a espessura e o volume do lodo, para decidir a hora de limpar (o critério usual é cerca de 1/3 da altura útil) [5][31].

7. **Preciso de autorização da Marinha?**
   A NORMAM-501 controla levantamentos hidrográficos em águas brasileiras e prevê casos de dispensa. Levantamentos de engenharia em represas normalmente não têm o objetivo de atualizar cartas náuticas, mas a necessidade de autorização é verificada caso a caso [7][9]. Quando é exigida, a autorização sai em cerca de 10 dias úteis [9].

8. **Qual a precisão?**
   O ecobatímetro mede com precisão de centímetros [1]. Somados posição, nível da água e movimento do barco, o resultado final fica normalmente entre centímetros e poucos decímetros, e é informado no relatório. A referência internacional é a norma S-44 da OHI [15].

9. **E se a represa for muito rasa ou tiver muita vegetação?**
   Água muito rasa (poucos centímetros) fica abaixo do alcance do aparelho, e plantas aquáticas atrapalham o sinal. Nesses trechos, usa-se barco autônomo, medição a pé com GNSS ou levantamento na época de nível baixo [1][2].

10. **A água barrenta atrapalha?**
    Não como atrapalha um drone ou uma câmera: o som atravessa água turva. O que exige cuidado é o fundo de lama mole, que muda o ponto onde o som reflete. Por isso existe a dupla frequência [4][5].

11. **Vocês fazem também a margem e a área seca?**
    Sim, a batimetria se integra à topografia e ao levantamento com drone das margens, num só modelo [CONFIRMAR COM A M3T].

12. **Como é feito o orçamento?**
    Pelo WhatsApp: você envia a localização (link do Google Maps), o tamanho aproximado do lago ou trecho de rio e o objetivo. O profissional da M3T analisa acesso, área e finalidade e responde com a proposta. *(Sem valores no site.)*

13. **O que recebo no final?**
    Planta do fundo, modelo 3D, seções, tabela cota-área-volume, cálculo de volumes e relatório técnico com ART, em PDF e em arquivos digitais (CAD e GIS).

14. **Com que frequência devo medir minha represa ou lagoa?**
    Não há regra única. Usinas seguem a ANA [18]. Lagoas de tratamento costumam ser medidas periodicamente até o lodo se aproximar do limite [31]. Represas com muito sedimento merecem nova medição depois de cheias grandes [36].

---

## 11. SEO

**URL sugerida:** `/servicos/batimetria` (curta e alinhada ao relatório geral). Alternativa: `/servicos/levantamento-batimetrico`.

**Title (≤ 60 caracteres):** `Batimetria e Levantamento Batimétrico | M3T Mantena-MG`

**Meta description (≤ 155 caracteres):** `Batimetria de represas, rios e lagoas com ecobatímetro e GNSS RTK. Volume, assoreamento, lodo e curva cota-área-volume. Mantena e divisa MG–ES.`

**Palavras-chave principais:**
- batimetria
- levantamento batimétrico
- topobatimetria
- batimetria de represa / batimetria de reservatório
- ecobatímetro

**Cauda longa:**
- batimetria de lagoa de estabilização / medição de lodo em lagoa de ETE
- curva cota área volume represa
- levantamento de assoreamento de represa
- batimetria para outorga IGAM
- batimetria de barragem de rejeito
- medição de dragagem por batimetria
- topobatimetria seções transversais rio
- atualização de curva cota-área-volume resolução 127 ANA ANEEL
- batimetria com barco autônomo (USV)
- quanto de água tem minha represa

**Termos regionais:**
- batimetria Mantena / batimetria Governador Valadares / batimetria Teófilo Otoni
- batimetria Colatina / batimetria Barra de São Francisco / batimetria Linhares
- levantamento batimétrico Vale do Rio Doce / Rio Doce
- batimetria leste de Minas / noroeste do Espírito Santo
- batimetria represa Minas Gerais / Espírito Santo
- bacia do rio São Mateus

*(Volumes de busca não medidos. Validar no Keyword Planner ou Search Console.)*

**Estrutura de headings sugerida:**
- H1: Levantamento batimétrico: o relevo que está debaixo d'água, medido com precisão
- H2: O que é batimetria
- H2: Quando você precisa (energia, saneamento, mineração, produtor rural, prefeituras)
- H2: Como fazemos (passo a passo)
- H2: Tecnologia e precisão
- H2: O que você recebe
- H2: Normas e exigências (ANA/ANEEL, NORMAM-501, S-44, segurança de barragens)
- H2: Batimetria em Mantena, Vale do Rio Doce e noroeste do ES
- H2: Perguntas frequentes (marcar com schema FAQPage)
- H2: Solicite seu orçamento (CTA para WhatsApp)

**Schema:** `Service` (serviceType "Levantamento batimétrico", areaServed com as cidades confirmadas) + `FAQPage` + `LocalBusiness` da M3T.

---

## 12. Conteúdo extra interessante

### 12.1 Curiosidades com fonte
- **Candonga, o reservatório que o Fundão encheu:** o Acordo prevê dragagem de até **9,15 milhões de m³** de rejeitos e sedimentos. O IBAMA quer comparar batimetrias desde 2004 para saber se o fundo original foi substituído pelo rejeito [35].
- **Fundão em números:** dos cerca de 54,4 milhões de m³ armazenados, 44,1 milhões de m³ de rejeito foram liberados. A ANA levantou **160 seções batimétricas** para modelar a cheia de 2020 até a foz [36].
- **A ANA reduziu o custo regulatório:** a revisão das regras de CAV foi estimada em custo "em geral, 3 vezes inferior" ao da norma de 2010 [17].
- **Até a Cemig quer seu "drone aquático"**: a concessionária licitou a compra de um barco autônomo para mapear o fundo dos reservatórios [43].
- **O som "enxerga" a lama:** com 200 kHz o eco volta do topo da lama; com 24–38 kHz, da camada firme. A diferença entre as duas é a espessura do lodo [4][6].
- **Lodo cresce centímetros por ano:** em lagoas estudadas, 10 a 18 cm/ano [32].
- **Mantena sedia o Comitê da Bacia do Rio São Mateus** [48].
- **Ordem Exclusiva:** desde a 6ª edição, a S-44 tem uma ordem mais rigorosa que a "Especial", com TVU de cerca de 17 cm a 10 m de profundidade [15].

### 12.2 Ideias de posts (blog) e carrosséis (Instagram)
1. "Quanto de água cabe na sua represa? Por que a régua não responde e a batimetria sim."
2. "Lagoa de esgoto: como saber a hora certa de tirar o lodo" (regra de 1/3, dupla frequência).
3. "Resolução ANA/ANEEL 127/2022 em 5 pontos: o que mudou na curva cota-área-volume."
4. "NORMAM-25 virou NORMAM-501: o que muda para quem contrata batimetria."
5. "Batimetria x drone: por que o drone não mede o fundo do rio barrento."
6. "Por dentro de um levantamento batimétrico: barco, ecobatímetro, GNSS e calibração" (fotos reais da M3T).
7. "Assoreamento: como medir quanto sua represa perdeu de volume."
8. "Candonga e o Rio Doce: o papel da batimetria na reparação" (tom técnico e neutro; citar Renova só como histórico).
9. Carrossel "5 sinais de que sua represa precisa de batimetria" (margem avançando, água mais rasa na tomada, bomba puxando lama, outorga pedindo volume, contrato de dragagem).

### 12.3 Dados de referência para uso interno
- Prazos públicos: CEELH 60 dias; autorização de LH 10 dias úteis [9]; ANA, projeto até 6 meses antes dos 10 anos e relatório até 18 meses após a aprovação [18].
- **Preços: não pesquisados para publicação.** Por regra do projeto, nenhum valor no site.

---

## 13. Pendências a confirmar com a M3T

| # | Pendência | Onde impacta |
|---|---|---|
| 1 | **Modelo do ecobatímetro CHCNAV** da foto do folder (D230? D270? outro?), frequência única ou **dupla** | Seções 4 e 6; frase sobre lodo |
| 2 | **Embarcação**: barco próprio? motor? **USV** (Apache ou outro)? | Seções 4 e 5; FAQ 9 |
| 3 | GNSS RTK usado no barco (modelo, base própria ou NTRIP) | Seção 6 |
| 4 | Faz **multifeixe**, **side-scan** ou **ADCP**? (provavelmente não; não citar sem confirmação) | Seção 4 |
| 5 | **Inscrição no CEELH/Marinha** (NORMAM-501)? Número e validade | Seções 8 e 9 |
| 6 | Segue a **S-44** e informa **incerteza** no relatório? Faz calibração de velocidade do som e bar check? | Seções 5, 6 e 8 |
| 7 | **Trabalhos de batimetria já realizados**: tipos (represa, lagoa de ETE, rio, barragem), cidades, clientes que autorizam citação, fotos | Prova social; seção 9.3 |
| 8 | Se houve batimetria para **COPASA, CEMIG, mineradoras ou projetos do Rio Doce** (e se pode ser divulgado) | Seção 3; logos |
| 9 | **Profissional responsável** (CREA, atribuição para batimetria) e emissão de ART em todo levantamento | Seções 1 e 8 |
| 10 | **Área de atendimento** (cidades e estados; registro/visto no CREA-ES) | Seções 1 e 11 |
| 11 | Integra batimetria com **drone e topografia das margens** na mesma entrega? | Bullet 2; FAQ 11 |
| 12 | Entregáveis padrão e formatos (DWG, SHP, GeoTIFF, XLSX) e software de processamento | Seção 7 |
| 13 | Profundidade mínima e máxima que atende; atua em correnteza (Rio Doce)? | FAQ 9; limites |
| 14 | Procedimentos de **segurança** (coletes, dupla de campo, lagoas de esgoto, vertedouros) | Texto de confiança |
| 15 | Autorização para usar a frase **"uma das poucas empresas da região"** e conhecimento de concorrentes locais que a M3T já tenha encontrado | Seção 9.3 |
| 16 | Fotos reais em alta (barco, controladora, mapa batimétrico entregue, com dados de cliente ocultados) | Página e posts |

---

## Fontes

*Acesso em 10/12/2026, salvo indicação. "Íntegra" = documento lido por inteiro nesta sessão; "trecho" = conteúdo obtido por trecho de busca ou pelas notas anteriores (fonte não aberta nesta sessão).*

1. CHCNAV — D230 Single Beam Echo Sounder, datasheet (DirectIndustry). https://pdf.directindustry.com/pdf/chc-navigation-chcnav/d230-ds-en/174453-765196.html — trecho (notas anteriores).
2. CHCNAV — APACHE 3 Pro, datasheet (versões antiga e ©2026). https://geospatial.chcnav.com/dam/jcr:e7c1e663-dce3-4338-a76d-ce5de80c5208/APACHE%203%20Pro_DS_EN.pdf ; https://www.unmannedsystemstechnology.com/wp-content/uploads/2021/01/APACHE-3-PRO_DS_EN.pdf — trecho.
3. CHCNAV — Apache 4 USV. https://geospatial.chcnav.com/products/chcnav-Apache-4 — trecho (notas anteriores).
4. Embratop — Ecobatímetro Satlab ES-224 (dupla frequência). https://www.embratop.com.br/?p=26827 — trecho (notas anteriores).
5. Dezotti, C. — Dissertação FURG sobre lama fluida (densímetro + 200/33 kHz). https://ocean.furg.br/images/Dissertacaovfinal_Carolina_dezotti.pdf — trecho (notas anteriores).
6. UiTM/DOAJ — Echo sounding parameters in a sub-tropical reservoir (38 kHz x 200 kHz). https://openaccess.library.uitm.edu.my/Record/doaj-f79def2f2c5e454f9465c6893c998175/Description — trecho (notas anteriores).
7. Marinha do Brasil — Portaria DHN/DGN/MB nº 19/2023 (NORMAM-501). https://www.marinha.mil.br/sites/default/files/atos-normativos/dhn/portaria-dhn-dgn-mb-19-2023-normam-501.html — trecho (domínio bloqueado).
8. Marinha do Brasil — NORMAM-501/DHN (PDF). https://assets.marinha.mil.br/dhn/sites/www.marinha.mil.br.dhn/files/normam/NORMAM-501.pdf — trecho (domínio bloqueado).
9. gov.br — "Obter serviços sobre Controle de Levantamentos Hidrográficos". https://www.gov.br/pt-br/servicos/obter-servicos-sobre-controle-de-levantamentos-hidrograficos — **íntegra** (página ainda menciona NORMAM-25).
10. WAMS — NORMAM-501 (resumo comercial). https://wams.com.br/normam-501 — trecho (fonte secundária).
11. Direto Legaliza — Levantamentos Hidrográficos, NORMAM-501 e CEELH. https://diretolegaliza.com/levantamentos-hidrograficos-normam-501-ceelh/ — trecho (fonte secundária).
12. IHO — Standards and Specifications (S-44 Ed. 6.2.0, out/2024). https://iho.int/en/standards-and-specifications — trecho (domínio bloqueado).
13. IHO — Circular Letter 21/2025 (adoção da S-44 6.2.0). https://iho.int/uploads/user/circular_letters/eng_2025/CL21_2025_EN_v1.pdf — trecho.
14. IHO — S-44 Ed. 6, versão em português. https://iho.int/uploads/user/pubs/standards/s-44/20211216_S-44_Ed6_2.0.1_Portugues_v2F.pdf — trecho.
15. Revista Brasileira de Cartografia (UFU) e RBGEO (UTFPR) — artigos que reproduzem a tabela da S-44 6ª ed. (Exclusiva a = 0,15 m, b = 0,0075; Especial a = 0,25 m; TVU de 0,17 m a 10 m). https://seer.ufu.br/index.php/revistabrasileiracartografia/article/download/53685/31018/252295 ; https://periodicos.utfpr.edu.br/rbgeo/article/download/14331/8914 — trecho.
16. DNIT — Instrução Normativa nº 1, de 19/02/2026 (levantamentos aquaviários). https://www.gov.br/dnit/pt-br/assuntos/aquaviario/manuais-guias-instrucoes-e-procedimentos-daq/IN_INSTRUONORMATIVAN1DNITSEDEDE19DEFEVEREIRODE2026.pdf — trecho.
17. ANA — Voto nº 169/2021/DIREC (revisão da Res. Conjunta 3/2010, que resultou na Res. 127/2022). https://www.gov.br/ana/pt-br/acesso-a-informacao/governanca-regulatoria/analise-de-impacto-regulatorio-air/Res.127.2022Voto.pdf — **íntegra**.
18. ANA — Perguntas e Respostas sobre a Resolução Conjunta ANA/ANEEL nº 127/2022 (set/2022; arquivo intitulado "Minuta"). https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/monitoramento-hidrologico-do-setor-eletrico/resolucao-conjunta-ana-aneel-127-2022/MinutaPerguntaseRespostasResoluoConjunta127_2022.pdf — **íntegra**.
19. ANA — Diretrizes para projetos de instalação de estações hidrológicas (Res. 127, 2023). https://www.gov.br/ana/pt-br/assuntos/noticias-e-eventos/noticias/ana-lanca-manual-com-diretrizes-para-elaboracao-de-projetos-de-instalacao-de-estacoes-hidrologicas-relacionadas-a-empreendimentos-hidreletricos/diretrizes-projeto-instalacao-res-127-2023.pdf — trecho.
20. ANA/SNIRH — Metadados "Cota x Área x Volume dos Reservatórios de Usinas Hidrelétricas". https://metadados.snirh.gov.br/geonetwork/srv/api/records/b8f0487a-df73-4f8d-8b22-bb49cf9f3683 — trecho.
21. ANA — AIR da Res. 127/2022. https://www.gov.br/ana/pt-br/acesso-a-informacao/governanca-regulatoria/analise-de-impacto-regulatorio-air/Res.127.2022AIR.pdf — trecho.
22. ANEEL/ANA — Guia de Avaliação de Assoreamento de Reservatórios (2000). https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/orientacoes-manuais/entidades/guia-avaliacao-assoreamento-reservatorios-aneel-2000.pdf — trecho (notas anteriores).
23. MME — Relatório de Monitoramento do Plano de Recuperação de Reservatórios 2023. https://www.gov.br/mme/pt-br/assuntos/secretarias/secretaria-nacional-energia-eletrica/plano-de-recuperacao-de-reservatorios-prr/RELATRIODEMONITORAMENTODOPRR2023REv4.pdf — trecho (notas anteriores).
24. Câmara dos Deputados — Lei 12.334/2010, norma atualizada. https://www2.camara.leg.br/legin/fed/lei/2010/lei-12334-20-setembro-2010-608607-normaatualizada-pl.html ; MME, cópia consolidada: https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/leis/lei-n-12-334-2010.pdf — trecho.
25. Lei 14.066/2020. https://planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14066.htm — trecho (domínio bloqueado).
26. ANM — "Nova resolução reforça segurança de barragens no país" (Res. ANM 220/2025), 21/10/2025. https://www.gov.br/anm/pt-br/assuntos/noticias/nova-resolucao-reforca-seguranca-de-barragens-no-pais — **íntegra**.
27. Cescon Barrieu — "ANM publica Resolução nº 220/2025…". https://cesconbarrieu.com.br/anm-publica-resolucao-no-220-2025-e-atualiza-regras-de-seguranca-de-barragens-de-mineracao/ — trecho.
28. Demarest — Portaria IGAM nº 08, de 17/03/2023. https://www.demarest.com.br/portaria-igam-no-08-de-17-de-marco-de-2023/ — trecho.
29. Cescon Barrieu — Portaria IGAM nº 08/2023. https://cesconbarrieu.com.br/seguranca-de-barragens-publicada-portaria-igam-n-082023-que-regulamenta-dispositivos-da-pnsb-e-determina-o-cadastramento-de-barragens-localizadas-em-minas-gerais/ — trecho.
30. Agência Minas — "Minas define critérios para segurança de barragens de água". https://www.agenciaminas.mg.gov.br/noticia/minas-define-criterios-para-seguranca-de-barragens-de-agua-105208 — trecho.
31. Saneamento Básico / ASSEMAE — Retirada de lodo de lagoas de estabilização com máquina. https://saneamentobasico.com.br/wp-content/uploads/2019/09/RETIRADA-DE-LODO-DE-LAGOAS-DE-ESTABILIZA%C3%87%C3%83O-COM-M%C3%81QUINA.pdf — trecho (notas anteriores).
32. Redalyc — acúmulo de lodo medido por batimetria (≈ 10 e 18 cm/ano). https://www.redalyc.org/journal/5769/576962806025/576962806025.pdf — trecho (notas anteriores).
33. UFPR — Acervo digital, lodo em lagoas de Ponta Grossa-PR. https://acervodigital.ufpr.br/xmlui/handle/1884/80908 — trecho (notas anteriores).
34. SIGAM/SP — Modelo de TR "Remoção de lodo da ETE". https://sigam.ambiente.sp.gov.br/sigam3/repositorio/559/documentos/3.1%20-%20Remo%c3%a7%c3%a3o%20de%20lodo%20da%20ETE%20-%20Modelo%20TR.docx — trecho.
35. IBAMA — Termo de Referência, Estudo Ambiental de Manejo de Rejeitos/Sedimentos da UHE Risoleta Neves (Candonga), SEI 27086360, 14/05/2026. https://www.gov.br/ibama/pt-br/assuntos/notas/2026/consulta-publica-tr-sobre-estudos-ambientais-da-gestao-dos-rejeitos-na-uhe-candonga-e-estudos-conceituais-da-samarco-disponiveis-para-contribuicoes/20260514_SEI_27086360_Termo_de_Referencia.pdf — **íntegra** (trechos pertinentes lidos).
36. MPF/Lactec — Acompanhamento, Tomo I, Vol. 1 (contextualização do Fundão). https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf — trecho (notas anteriores).
37. IBAMA/CIF — Memorial descritivo do plano de dragagem de Candonga. https://www.gov.br/ibama/pt-br/acesso-a-informacao/institucional/cif/arquivos/emergenciasambientais/anexo_iii_documento_3_memorial_descritivo_plano_dragagem.pdf — trecho (notas anteriores).
38. TCE-MG — Apêndice F, Análise dos Mapas Batimétricos (Lagoa da Pampulha; Consominas, Engetop, Sudecap). https://tce.mg.gov.br/IMG/2024/Apendice%20F%20-%20Analise%20dos%20Mapas%20Batimetricos.pdf — trecho.
39. SNIRH — Plano de Trabalho rev01 (IBIO/AGB Doce; Consominas Engenharia; topografia e batimetria para estudos de cheias e rompimento de barragens na bacia do Rio Doce). https://metadados.snirh.gov.br/geonetwork/srv/api/records/3f40dc0f-fbb3-4b90-a640-9ce978f0fa3b/attachments/PLANO_DE_TRABALHO_rev01.pdf — trecho (domínio bloqueado).
40. SGB/CPRM — Planície de inundação de Governador Valadares (com levantamento topobatimétrico de 12 seções). https://rigeo.sgb.gov.br/bitstream/doc/14817/11/def_gov_vala_05jun21.pdf — trecho.
41. SGB/CPRM — Planície de inundação de Colatina. https://rigeo.sgb.gov.br/bitstream/doc/24362/1/colatina.pdf — trecho.
42. IEMA-ES — RFLH IMETAME / Seatech (levantamento monofeixe, Aracruz-ES). https://iema.es.gov.br/Media/iema/EIA-RIMA/EIA/2025/RFLH_IMETAME_SEATECH_NBF.pdf — trecho.
43. O Fator — "A licitação de 'drone aquático' aberta pela Cemig". https://ofator.com.br/informacao/a-licitacao-de-drone-aquatico-aberta-pela-cemig/ — trecho (data da matéria não identificada) [VERIFICAR].
44. Global Energy Monitor — Aimorés hydroelectric plant. https://www.gem.wiki/Aimor%C3%A9s_hydroelectric_plant — trecho (fonte secundária).
45. Axia — PAE da UHE Baguari. https://axia.com.br/documents/d/guest/pae-uhe-baguari — trecho.
46. ANA — Boletins mensais da Sala de Situação do Rio Doce e apresentações ONS (usinas a fio d'água; Aimorés, Mascarenhas, Baguari). https://www.gov.br/ana/pt-br/sala-de-situacao/rio-doce/boletins/mensal/boletim_mensal_rio_doce_2023_abril.pdf ; https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/apresentacoes-das-reunioes/2026-01-07-ons-sala-do-doce.pdf — trecho.
47. UFSJ — Artigo XXIII SBRH, modelagem de assoreamento na UHE Aimorés (batimetrias 2008 e 2011). https://ufsj.edu.br/portal2-repositorio/File/labhidromec/Artigo_XXIII%20SBRH_UHE%20Aimores.pdf — trecho.
48. IGAM/SISEMA — Atas do CBH do Rio São Mateus (sede em Mantena; cobrança, set/2025; reunião de 10/12/2025). https://sistemas.meioambiente.mg.gov.br/reunioes-igam/uploads/OClhiAT41bA1LHeNbgYLveNbRC2yOE9O.docx — trecho.
49. Wikipedia — São Mateus River (braços Norte/Cotaxé e Sul/Cricaré). https://www.wikipedia.org/wiki/S%C3%A3o_Mateus_River — trecho (fonte secundária).
50. SGB — Carta de suscetibilidade, Mantena (2014). https://rigeo.sgb.gov.br/bitstream/doc/14940/1/CS-Mantena.pdf — trecho.
51. INPH/DNIT — Manual do Fiscal de Dragagem dos Portos Brasileiros. https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/instituto-nacional-de-pesquisas-hidroviarias/V08_INPH_XX_MANUAL_FISCAL_DRAG_PORTOS_BRASILEIROS_smd.pdf — trecho (notas anteriores).
52. Brasil Energia — "Santa Maria investirá R$ 60 mi em hidrelétrica no ES" (rio Cricaré, São Mateus). https://brasilenergia.com.br/energia/hidrica/santa-maria-investira-r-60-mi-em-hidreletrica-no-es — trecho.
53. Itatiaia — transição que extingue a Fundação Renova; BHP — Relatório do TRF-6 (abr/2026). https://www.itatiaia.com.br/brasil/sudeste/mg/acordo-de-mariana-samarco-detalha-transicao-que-vai-extinguir-a-fundacao-renova/ ; https://www.bhp.com/es/news/articles/2026/04/relatorio-do-trf-6-detalha-progressos-na-reparacao-da-bacia-do-rio-doce — trecho (notas anteriores).
54. Migalhas — Perícias de agrimensura (Res. Confea 1.095/2017, levantamentos batimétricos). https://www.migalhas.com.br/depeso/339443/pericias-de-agrimensura-requeridas-pelo-tj-sp — trecho (notas anteriores).
55. Ohub — anúncios "Lince Topografia e Engenharia Ltda" (Governador Valadares) e "Topografia – Georreferenciamento – Batimetria". https://www.ohub.com.br/empresa/lince-topografia-e-engenharia-ltda-governador-valadares-mg-721738 ; https://www.ohub.com.br/anuncio/topografia-georreferenciamento-batimetria-79253 — trecho.
56. UFV — Dissertação sobre batimetria automatizada e curvas CAV na represa do Rio Piumhi (2013 x 2019). https://locus.ufv.br/bitstreams/e54f72b6-4761-4441-ad33-f3b29250b115/download — trecho.
57. CNPJá — empresas em Mantena (W&W Topografia e Engenharia). https://cnpja.com/municipality/3139607 — trecho (relatório geral).
58. Trimble Access — Echo sounders (integração ecobatímetro + GNSS na coletora). https://help.fieldsystems.trimble.com/trimble-access/latest/pt/echo-sounders.htm — trecho (notas anteriores).
59. Wikipedia — Echo sounding. https://en.wikipedia.org/wiki/Echo_sounding — trecho (fonte secundária).
60. SciELO / Boletim de Ciências Geodésicas — "State of art of bathymetric surveys". https://www.scielo.br/j/bcg/a/mBf4rkLQzH7DhDQ4dSKxsvs/ — trecho.
