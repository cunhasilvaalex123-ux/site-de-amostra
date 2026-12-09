# Batimetria e levantamento hidrográfico em águas interiores: Brasil, dez/2026

> Notas de pesquisa para a página de serviço "Batimetria" da M3T Engenharia e Agrimensura.
> **Limitação de coleta:** nesta sessão só funcionou a busca na web. A leitura de páginas foi bloqueada pela rede para marinha.mil.br, assets.marinha.mil.br, gov.br e comitepiabanha.org.br. Por isso, vários achados vêm de trechos de resultados de busca e não da leitura do texto integral. Quando um ponto vem do conhecimento técnico geral e não de fonte lida nesta sessão, ele está marcado **[conhecimento geral, verificar]**. Antes de publicar, confira os textos oficiais (NORMAM-501, Res. Conjunta ANA/ANEEL 127/2022, S-44 6.x, Res. ANM 220/2025).

---

## 1. Métodos e equipamentos

### Takeaway
Em reservatórios, rios e lagoas, o padrão de mercado é o ecobatímetro monofeixe integrado a GNSS RTK, embarcado em barco ou USV (barco autônomo). O multifeixe entra quando se exige cobertura total do fundo (Ordem Especial/Exclusiva, estruturas, travessias). A dupla frequência (ex.: 200/24–33 kHz) estima a espessura de lama ou sedimento fino, mas precisa de calibração com amostras. O resultado melhora quando a batimetria é fundida com topografia de margem, feita com GNSS ou drone, num único MDT terra–água.

### Cited Findings
- Exemplo de ecobatímetro monofeixe do fabricante do equipamento da M3T (CHCNAV D230): 200 kHz, faixa de 0,15 m a 200 m, resolução de 0,01 m, precisão de sondagem "0,01 m + 0,1% × D" (D = profundidade), saída em formato CHCNAV e NMEA DPT/DBT, peso de 1,1 kg. — [CHCNAV D230 datasheet (DirectIndustry)](https://pdf.directindustry.com/pdf/chc-navigation-chcnav/d230-ds-en/174453-765196.html)
- O USV CHCNAV Apache 3 é compacto, de baixo calado, com GNSS duplo (posição e rumo) e IMU, e aparece em ficha técnica associado ao D230. As fontes divergem quanto ao sonar da versão "Pro" (D270). — [CHCNAV Apache 3](https://chcnav.com/product-detail/apache3-usv); [Apache 3 DS EN](https://chcnav.com/uploads/APACHE%203_DS_EN.pdf); [Apache 3 Pro DS ES](https://geospatial.chcnav.com/dam/jcr:381c23db-5d97-4787-a394-bf0fa8a06156/APACHE%203%20Pro_DS_ES.pdf)
- O USV CHCNAV Apache 4 foi pensado para medição de vazão com ADCP: carga útil de até 35 kg, peso de cerca de 13 kg, poço central compatível com ADCPs como CHCNAV RS, SonTek M9, RiverPro, RiverRay e RTDP 1200. — [CHCNAV Apache 4](https://geospatial.chcnav.com/products/chcnav-Apache-4); [Apache 4 DS EN](https://geospatial.chcnav.com/dam/jcr:4aac0418-c1e4-4f3b-9cfb-0b05e233d15c/APACHE%204_DS_EN.pdf)
- Dupla frequência: o software do ecobatímetro compara as profundidades lidas nas duas frequências, e a diferença indica a espessura do sedimento. A combinação típica é 200 kHz (reflete no topo da lama, o "fundo aparente") com 24 kHz (penetra e reflete na camada mais consolidada). — [Satlab ES-224 (Embratop)](https://www.embratop.com.br/?p=26827); [Echo sounding (Wikipedia)](https://en.wikipedia.org/wiki/Echo_sounding)
- Estudo brasileiro (FURG, lama fluida na praia do Cassino): 200 kHz identifica a primeira interface de impedância acústica, enquanto 33 ou 50 kHz atravessam a lama. O melhor desempenho veio da combinação densímetro + 200 kHz + 33 kHz. Ou seja, a validação com densidade e amostragem importa. — [Dissertação FURG, C. Dezotti](https://ocean.furg.br/images/Dissertacaovfinal_Carolina_dezotti.pdf)
- Em reservatório subtropical, 38 kHz teve desempenho geralmente melhor que 200 kHz para caracterizar o sedimento de fundo. A frequência baixa ideal depende do local. — [UiTM / DOAJ, echo sounding parameters in a sub-tropical reservoir](https://openaccess.library.uitm.edu.my/Record/doaj-f79def2f2c5e454f9465c6893c998175/Description)
- Estudos de assoreamento em reservatórios brasileiros (Lago Paranoá-DF) usam monofeixe e ADCP, comparando batimetrias ao longo do tempo. — [SBGf, Assoreamento do Lago Paranoá](https://sbgf.org.br/mysbgf/eventos/expanded_abstracts/18th_CISBGf/b3e3e393c77e35a4a3f3cbd1e429b5dcEstudo%20do%20assoreamento%20do%20Lago%20Parano%c3%a1%20(DF)%20com%20m%c3%a9todo%20ac%c3%bastico.pdf); [TCC UnB 2022, E. L. Araújo](https://www.bdm.unb.br/bitstream/10483/36550/1/2022_EduardaDeLimaAraujo_tcc.pdf)
- Integração ecobatímetro + GNSS em controladora de campo (fluxo de levantamento hidrográfico na coletora): — [Trimble Access, echo sounders](https://help.fieldsystems.trimble.com/trimble-access/latest/pt/echo-sounders.htm)

### Inferences
- **Fluxo de trabalho típico** [conhecimento geral, verificar detalhes na NORMAM-501 e na S-44]:
  1. Planejamento das linhas de sondagem: linhas principais transversais ao eixo do rio ou reservatório, com espaçamento definido pela escala e pela ordem S-44, mais linhas de verificação cruzadas (cerca de 5–10% da extensão).
  2. Calibração: velocidade do som (perfilador SVP ou "bar check"), calado/offset do transdutor e latência.
  3. Posicionamento com GNSS RTK/PPK, referido ao SGB (SIRGAS2000) e a um datum vertical (RN do IBGE, nível de referência da usina ou cota local).
  4. Redução de nível: em águas interiores, as cotas do fundo vêm da altitude elipsoidal/ortométrica do RTK menos a profundidade. Alternativamente, usa-se a leitura de réguas linimétricas ou do nível do reservatório, referidas a RN.
  5. Sensor de movimento (heave/pitch/roll) quando há ondas ou em multifeixe.
  6. Limpeza de dados (spikes, vegetação, bolhas, "fundo falso").
  7. Interpolação (TIN, krigagem ou IDW) e geração de MDT, isobatimétricas, seções e volumes.
  8. Fusão com topografia das margens e da faixa seca (GNSS, estação total, drone com fotogrametria ou LiDAR) para chegar a um modelo contínuo até a cota máxima maximorum.
- O monofeixe com USV atende bem lagoas de ETE, pequenos reservatórios e trechos rasos ou contaminados, sem expor a equipe. Barco tripulado continua necessário em grandes reservatórios ou com correnteza forte.
- ADCP é ferramenta de **vazão** (hidrometria) e também dá a profundidade. É complementar à batimetria em rios e captações.
- O sonar de varredura lateral (side-scan) gera imagens do fundo para achar obstáculos, troncos, tubulações, estruturas e erosão em pilares. Não mede profundidade com precisão [conhecimento geral].

### Gaps
- Não encontrei fonte primária com especificações de precisão de posicionamento ou navegação dos USVs Apache. As fichas citam GNSS+IMU genericamente.
- Não achei estudo brasileiro publicado específico sobre dupla frequência em reservatórios hidrelétricos com calibração por amostras. A literatura encontrada é costeira ou estuarina.
- Não foi verificado o modelo exato do ecobatímetro CHCNAV que aparece no folder da M3T.

---

## 2. Normas técnicas: IHO S-44 e NORMAM-501/DHN (ex-NORMAM-25)

### Takeaway
**A NORMAM-25/DHN foi renumerada.** A Portaria DHN/DGN/MB nº 19, de 21/09/2023, transformou a 2ª revisão da NORMAM-25 em **NORMAM-501/DHN** (vigente desde out/2023). Textos e sites que ainda citam "NORMAM-25" estão desatualizados. A NORMAM-501 divide os levantamentos em Categoria A (dados para cartas náuticas e segurança da navegação, obrigatoriamente pela S-44) e Categoria B (sem esse propósito). A referência técnica internacional é a S-44 da OHI, 6ª edição (6.1.0 de out/2022, com 6.2.0 em proposta/publicação desde out/2024).

### Cited Findings
- A Portaria DHN/DGN/MB nº 19/2023 renumerou a 2ª revisão da NORMAM-25/DHN como NORMAM-501/DHN (Edição 2023) e revogou a portaria de 2021. — [Marinha, Portaria DHN/DGN/MB 19/2023](https://www.marinha.mil.br/sites/default/files/atos-normativos/dhn/portaria-dhn-dgn-mb-19-2023-normam-501.html); [DOU 25/09/2023 (Escavador)](https://www.escavador.com/diarios/5793550/DOU/secao-1/2023-09-25?page=69)
- Texto oficial da NORMAM-501/DHN (PDF da Marinha): — [NORMAM-501/DHN](https://assets.marinha.mil.br/dhn/sites/www.marinha.mil.br.dhn/files/normam/NORMAM-501.pdf)
- A NORMAM-501 estabelece procedimentos de **autorização e controle** de levantamentos hidrográficos (LH) feitos em águas jurisdicionais brasileiras por entidades extra-Marinha. As entidades não isentas precisam se inscrever no **CEELH** (Cadastro de Entidades Executantes de Levantamentos Hidrográficos) antes de pedir autorização. — [Marinha, Portaria 19/2023](https://www.marinha.mil.br/sites/default/files/atos-normativos/dhn/portaria-dhn-dgn-mb-19-2023.html); [gov.br, Controle de Levantamentos Hidrográficos](https://www.gov.br/pt-br/servicos/obter-servicos-sobre-controle-de-levantamentos-hidrograficos)
- Categoria A segue a S-44 (ordens Especial, 1a, 1b e 2, conforme resumo secundário). Na Categoria B, "LH executados sem o propósito de produzir elementos que sirvam para [atualização de cartas náuticas]", a norma não fixa procedimentos técnicos específicos, mas **recomenda** os da Categoria A. — [NORMAM-501, trecho via busca](https://assets.marinha.mil.br/dhn/sites/www.marinha.mil.br.dhn/files/normam/NORMAM-501.pdf); [resumo secundário WAMS](https://wams.com.br/normam-501)
- Fonte comercial (secundária) afirma que a Categoria B ainda passa por pré-análise do CHM (Centro de Hidrografia da Marinha) quanto a perigos à navegação, e que a norma abrange "de portos e canais a rios e reservatórios". — [WAMS, NORMAM-501](https://wams.com.br/normam-501)
- Entidades contratadas por órgãos públicos federais **não** ficam dispensadas da inscrição e da autorização. — [DOU 26/09/2023 (in.gov.br)](https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=24&data=26%2F09%2F2023&captchafield=firstAccess)
- O DNIT, em Instrução Normativa de 19/02/2026, cita a NORMAM-501/DHN junto com a S-44 nas especificações de levantamentos aquaviários. — [DNIT IN nº 1/2026](https://www.gov.br/dnit/pt-br/assuntos/aquaviario/manuais-guias-instrucoes-e-procedimentos-daq/IN_INSTRUONORMATIVAN1DNITSEDEDE19DEFEVEREIRODE2026.pdf)
- S-44: a página oficial da OHI lista a Edição 6.1.0 (out/2022). A 6ª edição criou a **Ordem Exclusiva**, mais rigorosa e voltada a áreas de condições excepcionais, e passou a exigir cobertura batimétrica total na Ordem Especial. Há minuta 6.2.0 (out/2024) que muda a interpretação das ordens com o conceito de "cobertura batimétrica". — [IHO Standards](https://iho.int/en/standards-and-specifications); [S-44 6.2.0 Proposed](https://iho.int/uploads/user/pubs/Drafts/S-44_Edition_6.2.0_Proposed.pdf); [S-44 Ed. 6.0.0 EN](https://www.transpordiamet.ee/sites/default/files/documents/2021-08/S-44_Edition_6.0.0_EN.pdf)
- A OHI publica a S-44 Ed. 6 em **português**. — [S-44 Ed6 2.0.1 Português (IHO)](https://iho.int/uploads/user/pubs/standards/s-44/20211216_S-44_Ed6_2.0.1_Portugues_v2F.pdf)

### Inferences
- **Tabela-resumo S-44 6ª ed.** [conhecimento geral, verificar na Tabela 1 do PDF oficial antes de publicar; a busca não confirmou os números]. A incerteza vertical total é TVU = √(a² + (b·d)²), com intervalo de confiança de 95%.
  - Exclusiva: a = 0,15 m; b = 0,0075; THU 1 m; cobertura de 200%
  - Especial: a = 0,25 m; b = 0,0075; THU 2 m; cobertura de 100%
  - Ordem 1a: a = 0,5 m; b = 0,013; THU 5 m + 5% da profundidade; cobertura de 100%
  - Ordem 1b: a = 0,5 m; b = 0,013; THU 5 m + 5% da profundidade; cobertura de 5%
  - Ordem 2: a = 1,0 m; b = 0,023; THU 20 m + 10% da profundidade; cobertura de 5%
  - Exemplo de cálculo: a 10 m de profundidade na Ordem Especial, TVU ≈ √(0,25² + 0,075²) ≈ 0,26 m.
- **"Preciso de autorização da Marinha para batimetria em reservatório?"** A NORMAM-501 vale para águas jurisdicionais brasileiras, que incluem hidrovias e águas interiores. Batimetria de engenharia (assoreamento, volume, lagoas de ETE, barragem de rejeito) tende a ser Categoria B, sem os procedimentos técnicos obrigatórios da Categoria A. Mesmo assim, **não foi possível confirmar** no texto integral quais isenções se aplicam a reservatórios, lagoas artificiais e áreas sem navegação. A recomendação ao cliente é verificar caso a caso, principalmente em hidrovias ou trechos navegáveis, e manter a empresa inscrita no CEELH quando houver demanda Categoria A.
- Na página do site, apresentar a M3T como executora "segundo as diretrizes da S-44 (OHI) e da NORMAM-501/DHN" só faz sentido se a empresa de fato seguir esses procedimentos. Afirmar inscrição no CEELH só se for verdade.

### Gaps
- Itens 2.1 (isenções) e 2.10 (obrigações da Categoria B) da NORMAM-501: o texto integral não foi lido, porque o domínio da Marinha estava bloqueado nesta sessão.
- **Não encontrei norma ABNT específica** de levantamento batimétrico. A NBR 13133 (topografia) e a NBR 14166 (rede de referência cadastral) são as referências usuais para o apoio topográfico [conhecimento geral, verificar se a NBR 13133 foi revisada e qual edição está vigente].
- Não confirmei se a S-44 6.2.0 já foi formalmente adotada, ou se ainda é proposta, em dez/2026.

---

## 3. Marcos regulatórios que geram demanda

### Takeaway
Para hidrelétricas, a **Resolução Conjunta ANA/ANEEL nº 3/2010 foi REVOGADA** e substituída pela **Resolução Conjunta ANA/ANEEL nº 127/2022** (vigente desde 01/01/2023). Ela obriga a atualizar as curvas cota-área-volume (CAV) com levantamento topobatimétrico e a monitorar o assoreamento. Em barragens de mineração, a Res. ANM 95/2022 foi substituída pela **Res. ANM 220/2025** (publicada em 16/10/2025). Em Minas Gerais, as barragens de água de usos múltiplos seguem a **Portaria IGAM nº 08/2023**. A PNSB (Lei 12.334/2010, alterada pela Lei 14.066/2020) é o pano de fundo.

### Cited Findings
- A Res. Conjunta ANA/ANEEL nº 127, de 26/07/2022, vigente desde 01/01/2023, consolida as regras para aproveitamentos hidrelétricos acima de 1 MW e revogou a Res. Conjunta nº 3/2010 (a partir de 31/12/2022). — [ANA, Diretrizes Res. 127](https://www.gov.br/ana/pt-br/assuntos/noticias-e-eventos/noticias/ana-lanca-manual-com-diretrizes-para-elaboracao-de-projetos-de-instalacao-de-estacoes-hidrologicas-relacionadas-a-empreendimentos-hidreletricos/diretrizes-projeto-instalacao-res-127-2023.pdf); [TFCE UFMG, A. P. A. do Vale](https://repositorio.ufmg.br/bitstream/1843/66279/4/TFCE%20-%20Anna%20Paula%20Almeida%20do%20Vale.pdf); [Rennosonic, resumo da Res. 127](https://rennosonic.com/a-nova-resolucao-conjunta-ana-aneel-no-127-2022-sobre-estacoes-hidrologicas-e-outros-monitoramentos-exigidos-de-usinas-hidreletricas/)
- Na regra antiga (3/2010), as usinas despachadas centralizadamente pelo ONS tinham de atualizar a CAV a cada 10 anos de operação comercial, com avaliação do assoreamento. — [ANA/SNIRH, metadados CAV](https://metadados.snirh.gov.br/geonetwork/srv/api/records/b8f0487a-df73-4f8d-8b22-bb49cf9f3683)
- A AIR da ANA apontou a revisão dos critérios de atualização das CAV para tornar o processo "menos oneroso". — [ANA, AIR Res. 127/2022](https://www.gov.br/ana/pt-br/acesso-a-informacao/governanca-regulatoria/analise-de-impacto-regulatorio-air/Res.127.2022AIR.pdf)
- Na Res. 127/2022, há a etapa "Projeto para Atualização das Tabelas Cota-Área-Volume", restrita às usinas despachadas pelo ONS, e a etapa de relatório de atualização. Segundo resumo secundário, a primeira atualização ocorre no primeiro ciclo após 10 anos de operação comercial. As seguintes podem ter periodicidade diferente de 10 anos, e um assoreamento anormal nas seções de controle pode antecipar a atualização. O relatório é entregue em até 18 meses após a ANA aprovar o projeto. — [ANA, Res. 127/2022 (busca)](https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/monitoramento-hidrologico-do-setor-eletrico/resolucao-conjunta-ana-aneel-127-2022/DiretrizesparaElaboracaodoRelatoriodeInstalcaodeEstacoesHidrologicas.pdf); [WAMS, Hidrelétricas e reservatórios](https://wams.com.br/setores/hidreletricas-e-reservatorios)
- **Conflito:** um documento da ANA em fase de *minuta* (Perguntas e Respostas) menciona a "exclusão da obrigatoriedade de realização da avaliação do processo de assoreamento a cada 10 anos". Ainda é preciso confirmar no texto final como ficou a periodicidade. — [ANA, Minuta Perguntas e Respostas Res. 127/2022](https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/monitoramento-hidrologico-do-setor-eletrico/resolucao-conjunta-ana-aneel-127-2022/MinutaPerguntaseRespostasResoluoConjunta127_2022.pdf)
- A resolução prevê manuais e guias da ANA sobre monitoramento hidrológico, análise de dados e **levantamento topobatimétrico**. — [ANA, Diretrizes Res. 127](https://www.gov.br/ana/pt-br/assuntos/noticias-e-eventos/noticias/ana-lanca-manual-com-diretrizes-para-elaboracao-de-projetos-de-instalacao-de-estacoes-hidrologicas-relacionadas-a-empreendimentos-hidreletricos/diretrizes-projeto-instalacao-res-127-2023.pdf)
- Plano de Recuperação de Reservatórios (MME): curvas CAV atualizadas para cerca de 86% da capacidade de regularização das usinas abrangidas, segundo o ciclo de monitoramento de 2023. — [MME, Relatório de Monitoramento PRR 2023](https://www.gov.br/mme/pt-br/assuntos/secretarias/secretaria-nacional-energia-eletrica/plano-de-recuperacao-de-reservatorios-prr/RELATRIODEMONITORAMENTODOPRR2023REv4.pdf)
- Guia de referência sobre metodologia de assoreamento: — [ANEEL/ANA, Guia de Avaliação de Assoreamento de Reservatórios (2000)](https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/orientacoes-manuais/entidades/guia-avaliacao-assoreamento-reservatorios-aneel-2000.pdf)
- **Mineração:** a Res. ANM 95/2022 (07/02/2022) consolidou as normas de segurança de barragens de mineração e foi alterada pela Res. 130/2023. Seu sucessor, a **Res. ANM nº 220/2025**, foi publicado em 16/10/2025, para alinhar a regulação à Lei 14.514/2022 e à Res. CNRH 241/2024. — [ANM, Res. 95/2022](https://www.gov.br/anm/pt-br/assuntos/barragens/resolucao-95-2022.pdf); [Res. ANM 130/2023 (NormasBrasil)](https://www.normasbrasil.com.br/norma/resolucao-130-2023_442693.html); [ANM, AP nº 1/2025](https://www.gov.br/participamaisbrasil/ap-anm-n-1-2025-seguranca-de-barragens-de-mineracao-adequacao-da-resolucao-anm-n-95-2022-para-alinhamento-a-lei-n-14514-2022); [ANM, Indicadores 2025](https://www.gov.br/anm/pt-br/assuntos/barragens/indicadores-2025.pdf/@@download/file)
- **Minas Gerais / IGAM:** a Portaria IGAM nº 08/2023 regulamenta as barragens de usos múltiplos fiscalizadas pelo IGAM e o cadastro de barragens em cursos d'água. Ela regulamenta, em MG, a lei federal de segurança de barragens. A anterior Portaria IGAM 2/2019 fixava prazos para o Plano de Segurança (classe A: 1 ano; B: 2; C/D: 3). O IGAM pode exigir Inspeção de Segurança Regular ou Especial a qualquer tempo. — [Demarest, Portaria IGAM 08/2023](https://www.demarest.com.br/portaria-igam-no-08-de-17-de-marco-de-2023/); [ANA Progestão, NT MG 2024](https://progestao.ana.gov.br/progestao-1/certificacao/certificacoes-2013-a-2018/certificacao-2024/certificacao-das-metas-federativas-2024/nts-da-ana-2024/meta-i.5/mg_nota_tecnica_conjunta_33_coseb_cofis.pdf); [Agência Minas, critérios de segurança](https://www.agenciaminas.mg.gov.br/noticia/minas-define-criterios-para-seguranca-de-barragens-de-agua-105208)
- O TCE-MG usou análise de mapas batimétricos numa auditoria de 2024, o que indica o uso de batimetria como evidência no controle externo de reservatórios e saneamento em MG. — [TCE-MG, Apêndice F, Análise dos Mapas Batimétricos](https://tce.mg.gov.br/IMG/2024/Apendice%20F%20-%20Analise%20dos%20Mapas%20Batimetricos.pdf)
- **Dragagem:** o INPH/DNIT tem manual de fiscalização de dragagem para portos brasileiros. A medição contratual de dragagem se faz por batimetria antes e depois da obra. — [INPH/DNIT, Manual do Fiscal de Dragagem](https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/instituto-nacional-de-pesquisas-hidroviarias/V08_INPH_XX_MANUAL_FISCAL_DRAG_PORTOS_BRASILEIROS_smd.pdf)

### Inferences
- **PNSB** [conhecimento geral, verificar em planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12334.htm]: a Lei 12.334/2010 vale para barragens com altura ≥ 15 m, ou reservatório ≥ 3 hm³, ou resíduos perigosos, ou dano potencial associado médio/alto. A Lei 14.066/2020, editada depois de Brumadinho, endureceu as regras: proibiu barragens de rejeito a montante, reforçou o PAE e aumentou as sanções. A batimetria não aparece nominalmente na lei como obrigação periódica. Ela é o insumo técnico para volume do reservatório (critério de enquadramento e de classificação de dano), revisão periódica de segurança, estudos de ruptura (dam break) e mancha de inundação.
- Para hidrelétricas da CEMIG e de outros agentes despachados pelo ONS, a batimetria/topobatimetria é obrigação regulatória direta (CAV e assoreamento, Res. 127/2022). Para PCHs/CGHs não despachadas centralizadamente, a obrigação de atualizar a CAV parece não se aplicar, mas o monitoramento hidrossedimentométrico sim (verificar).
- Para COPASA (saneamento), o motor é operacional: o critério clássico manda remover lodo quando ele ocupa cerca de 1/3 da altura útil da lagoa (ver seção 4). Também pesa a gestão do volume útil de reservatórios de captação.

### Gaps
- Texto final da Res. 127/2022 sobre a periodicidade da atualização CAV: não lido, porque gov.br estava bloqueado. Há conflito entre a minuta de Perguntas e Respostas e os resumos secundários.
- Res. ANM 220/2025: não verifiquei se ela exige batimetria ou volume medido, nem com que periodicidade. Também não confirmei a data de fim da vacatio legis.
- IGAM: não achei exigência explícita de batimetria para outorga. A outorga de barramento em MG costuma pedir volume e curva CAV do reservatório projetado ou existente, mas isso não foi confirmado com fonte primária.
- Não confirmei se o IGAM/SEMAD ou a FEAM (Portaria FEAM 699/2023, gestão de barragens) exigem atualização batimétrica periódica.

---

## 4. Aplicações setoriais e argumentos de valor

### Takeaway
As aplicações com mais aderência à carteira da M3T são cinco: (1) assoreamento e volume útil de reservatórios de UHE/PCH (CEMIG); (2) lodo em lagoas de estabilização e reservatórios de ETA/ETE (COPASA); (3) volume e borda livre de barragens e cavas de mineração (CSN, Toledo); (4) monitoramento do sedimento e rejeito no Rio Doce (contexto Fundão, hoje sob gestão da Samarco); (5) dragagem, travessias, captações e modelagem de cheias.

### Cited Findings
- **Lagoas de estabilização:** a batimetria mede o volume real da lagoa e o lodo acumulado, por seções transversais (Goiatuba-GO). Em Ponta Grossa-PR, a altura do lodo foi medida em 736, 680 e 297 pontos em três lagoas para estimar o volume de lodo. — [UFG, repositório](https://repositorio.bc.ufg.br//bitstreams/d3c3b0de-dd92-407d-bcb8-b05f0fb8c0bb/download); [UFPR, acervo digital](https://acervodigital.ufpr.br/xmlui/handle/1884/80908)
- Critério de limpeza: a lagoa deve ser limpa quando o lodo atinge cerca de 1/3 da altura útil (von Sperling, 2002). Taxas medidas por batimetria (≈10 e 18 cm/ano) ficaram próximas às do modelo de Saqqar & Pescod. O processo recomendado é: batimetria → escolha da tecnologia de remoção → destino do lodo → remoção → nova batimetria de conferência. — [Saneamento Básico / ASSEMAE, Retirada de lodo](https://saneamentobasico.com.br/wp-content/uploads/2019/09/RETIRADA-DE-LODO-DE-LAGOAS-DE-ESTABILIZA%C3%87%C3%83O-COM-M%C3%81QUINA.pdf); [Redalyc](https://www.redalyc.org/journal/5769/576962806025/576962806025.pdf)
- **Rio Doce / Fundão:** de cerca de 54,4 milhões de m³ armazenados, 44,1 milhões de m³ de rejeito foram liberados. O reservatório de Candonga (UHE Risoleta Neves) reteve grande parte, e o plano de dragagem previa 1.299.394 m³ na Fase 1 para restabelecer as cotas de fundo. As cheias (ex.: jan/2020) remobilizam o rejeito. A ANA levantou 160 seções batimétricas para modelar a cheia de 2020 até a foz. — [MPF/Lactec](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf); [IBAMA/CIF, Memorial do plano de dragagem](https://www.gov.br/ibama/pt-br/acesso-a-informacao/institucional/cif/arquivos/emergenciasambientais/anexo_iii_documento_3_memorial_descritivo_plano_dragagem.pdf); [Lactec Parecer 31](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/lactec_parecer-n31_apdl-2016.pdf/@@download/file/Lactec_Parecer%20n31_APDL%202016.pdf)
- **ATENÇÃO, atualização institucional:** o Novo Acordo do Rio Doce (repactuação, out/2024, cerca de R$ 170 bi) previu a extinção da Fundação Renova. Os programas remanescentes passaram para a Samarco ou para o poder público. Fonte da BHP (2026) informa a extinção formal em 03/11/2025. As demonstrações financeiras da Renova citam conclusão da liquidação prevista para 05/11/2025. — [Itatiaia, transição](https://www.itatiaia.com.br/brasil/sudeste/mg/acordo-de-mariana-samarco-detalha-transicao-que-vai-extinguir-a-fundacao-renova/); [BHP, Relatório TRF-6, abr/2026](https://www.bhp.com/es/news/articles/2026/04/relatorio-do-trf-6-detalha-progressos-na-reparacao-da-bacia-do-rio-doce); [Renova, DFs 2025](https://www.reparacaobaciariodoce.com/wp-content/uploads/2025/10/Demonstracoes-Financeiras-Renova-2025.pdf); [Governo de MG, Acordo](https://www.mg.gov.br/riodoce/pagina/o-acordo-de-reparacao-do-rio-doce)
- Hidrelétricas: exemplo de megaprojeto de remapeamento para recalcular o volume real de um reservatório (Tucuruí). — [Correio de Carajás](https://correiodecarajas.com.br/megamapeamento-no-para-vai-recalcular-o-tamanho-real-do-lago-de-tucurui/)

### Inferences
- **Argumentos de valor por setor** (para o texto da página):
  - Energia (CEMIG, PCHs): cumprir a Res. 127/2022, já que a CAV atualizada impacta a energia assegurada e a operação; detectar assoreamento perto da tomada d'água e dos vertedouros.
  - Saneamento (COPASA): planejar a remoção de lodo no momento certo (regra de 1/3); medir o volume removido para pagar a empreiteira por m³ realmente dragado; recuperar o tempo de detenção e a eficiência da ETE; levantar o volume útil de reservatórios e barragens de captação.
  - Mineração (CSN, Toledo): volume e borda livre de barragens e diques; balanço hídrico; cubagem de rejeito submerso e cavas inundadas; subsídio a dam break e descaracterização.
  - Rio Doce: monitoramento de sedimento e rejeito em trechos e reservatórios (Candonga), batimetria antes e depois de dragagem, seções para modelagem de cheias. Na página, o cliente "Fundação Renova" deve ser descrito no passado, como atuação histórica.
  - Obras: travessias de dutos e pontes (perfil do leito, erosão em pilares), captações, projetos de enrocamento e dragagem.
- A proximidade da M3T com o Vale do Rio Doce (Mantena-MG) é um diferencial logístico para campanhas recorrentes na bacia.

### Gaps
- Não encontrei dados públicos recentes (2025–2026) da Samarco/CIF sobre campanhas batimétricas atuais em Candonga ou no Rio Doce.
- Não verifiquei especificações de batimetria em contratos da COPASA ou da CEMIG (editais).

---

## 5. Produtos entregáveis

### Takeaway
O pacote padrão reúne carta/planta batimétrica, MDT submerso (e integrado terra–água), curvas isobatimétricas, seções transversais e longitudinais, curva e tabela cota-área-volume, cálculo de volumes (assoreamento, lodo, dragagem: corte/aterro entre superfícies) e relatório técnico com metodologia, calibrações, incertezas e ART.

### Cited Findings
- A atualização CAV da Res. 127/2022 resulta em projeto aprovado pela ANA e relatório de atualização das tabelas. — [WAMS, resumo Res. 127](https://wams.com.br/setores/hidreletricas-e-reservatorios); [ANA, Dados cadastrais e curvas CAV](https://www.ana.gov.br/arquivos/institucional/sof/TransposicaoPBS/DadosCadastraiseCurvasCAV.pdf)
- Na gestão de lodo, a batimetria entrega a altura útil, a espessura da camada de lodo e a geometria da lagoa. — [Saneamento Básico / ASSEMAE](https://saneamentobasico.com.br/wp-content/uploads/2019/09/RETIRADA-DE-LODO-DE-LAGOAS-DE-ESTABILIZA%C3%87%C3%83O-COM-M%C3%81QUINA.pdf)
- Exemplos de escopo de serviço de mercado (batimetria, topobatimetria, CAV e assoreamento): — [PB Hidrometria](https://pbhidrometria.com.br/servico/levantamentos-batimetricos/); [Hidrogest](https://hidrogestengenharia.com.br/site/servicos/)

### Inferences
- Formatos digitais sugeridos [conhecimento geral]: DWG/DXF, SHP/GeoPackage, GeoTIFF (MDT), XYZ/LAS, PDF da planta assinada e planilha CAV (XLSX). Tudo georreferenciado em SIRGAS2000/UTM, com datum vertical declarado (ex.: altitude ortométrica do IBGE ou referência da usina).
- O volume de assoreamento sai da diferença entre MDTs de campanhas sucessivas, ou entre o MDT atual e a topografia original do projeto da barragem. O volume de dragagem para medição contratual sai de batimetria pré e pós-dragagem com a mesma metodologia e o mesmo datum.

### Gaps
- Não há norma brasileira que padronize o conteúdo mínimo de um relatório batimétrico de engenharia em águas interiores (fora dos manuais ANA e da NORMAM-501).

---

## 6. Precisão típica, prazos, custos e FAQ

### Takeaway
A precisão de uma batimetria monofeixe com RTK em águas interiores rasas fica tipicamente na ordem de decímetros (a TVU da Ordem Especial a 10 m é cerca de 26 cm). O componente instrumental do ecobatímetro é centimétrico. O que pesa no prazo e no custo é área e perímetro, densidade de linhas (escala/ordem), acesso, vegetação aquática, profundidade, necessidade de multifeixe ou dupla frequência, topografia de margem e exigências regulatórias.

### Cited Findings
- Precisão instrumental do D230: 0,01 m + 0,1% × D. — [CHCNAV D230](https://pdf.directindustry.com/pdf/chc-navigation-chcnav/d230-ds-en/174453-765196.html)
- Ordens S-44 e exigência de cobertura total na Ordem Especial (6ª ed.). — [IHO S-44 6.2.0 Proposed](https://iho.int/uploads/user/pubs/Drafts/S-44_Edition_6.2.0_Proposed.pdf)
- Na regra antiga a referência de atualização CAV era de 10 anos. A regra nova (127/2022) prevê primeira atualização após 10 anos e permite antecipar quando há assoreamento anormal. — [ANA/SNIRH](https://metadados.snirh.gov.br/geonetwork/srv/api/records/b8f0487a-df73-4f8d-8b22-bb49cf9f3683); [WAMS](https://wams.com.br/setores/hidreletricas-e-reservatorios)
- Taxa de acúmulo de lodo em lagoas na faixa de cerca de 10–18 cm/ano (caso estudado). — [Redalyc](https://www.redalyc.org/journal/5769/576962806025/576962806025.pdf)

### Inferences (rascunho de FAQ; respostas a validar com a M3T)
- **"Preciso de batimetria para meu barramento?"** Sim, quando você precisa saber o volume real (enquadramento na PNSB a partir de 3 hm³, classificação de dano, PSB/PAE, dam break), quando a outorga ou a fiscalização pede curva CAV, quando há suspeita de assoreamento perdendo volume útil, ou quando há contrato de dragagem ou desassoreamento a medir.
- **"De quanto em quanto tempo?"** Hidrelétricas despachadas pelo ONS seguem a Res. 127/2022 (primeiro ciclo após 10 anos de operação, ou antes se houver assoreamento anormal). Em lagoas de estabilização, o comum é campanha periódica (ex.: anual ou bienal) até o lodo se aproximar de 1/3 da altura útil [prática, verificar]. Em reservatórios com alto aporte de sedimentos e depois de grandes cheias, convém uma batimetria extra. Em dragagem, antes e depois de cada etapa de medição.
- **"Precisa autorização da Marinha?"** Ver seção 2: NORMAM-501, Categoria A ou B. Para batimetria de engenharia em reservatório normalmente vale a Categoria B, mas é preciso confirmar no texto da norma ou com o CHM.
- **"Monofeixe ou multifeixe?"** O monofeixe atende volumes, assoreamento e lagoas. O multifeixe é para inspeção de estruturas, cobertura total, obstáculos e travessias críticas.
- **"Dá para medir a lama/lodo?"** Sim, com dupla frequência e/ou sondagem física (régua com disco, amostrador). Recomenda-se calibrar com amostras.
- **"Como entram as margens?"** Com topografia GNSS ou drone na faixa seca até a cota máxima, num modelo único.
- **Fatores de prazo e custo** [conhecimento geral]: mobilização até o local; área do espelho d'água; espaçamento entre linhas; profundidade (águas muito rasas exigem USV ou levantamento a pé); macrófitas; correnteza; necessidade de SVP e multifeixe; topografia complementar; processamento e relatório; exigências da NORMAM ou da ANA.

### Gaps
- **Não encontrei fontes confiáveis de preço** (R$/ha ou R$/km de linha) nem de produtividade diária. Esses números devem vir da própria M3T.
- Não há fonte primária sobre a periodicidade recomendada para lagoas da COPASA ou para barragens de mineração sob a Res. ANM 220/2025.
