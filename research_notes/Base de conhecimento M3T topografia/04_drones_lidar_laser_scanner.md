# Aerolevantamento com drones (RPA/VANT), LiDAR e laser scanner 3D no Brasil (dez/2026)

> Notas de pesquisa para as páginas de serviço, as FAQs e os casos do site da M3T Engenharia e Agrimensura.
> **Limitação de método:** nesta sessão não foi possível abrir as páginas oficiais (gov.br, por exemplo). Os domínios gov.br e irlenmenezes.com.br não resolveram no ambiente, então nenhuma delas foi lida na íntegra. Tudo o que está abaixo vem de trechos de resultados de busca, o que inclui trechos de PDFs oficiais da ANAC, do DECEA, do Ministério da Defesa e da ANM indexados pelo buscador. Antes de publicar qualquer número de norma ou de artigo, confira no texto oficial.
> Itens marcados **[conhecimento técnico geral — conferir]** vêm do conhecimento de domínio do pesquisador, sem fonte aberta nesta sessão.

---

## 1. Regulação de drones no Brasil (situação em dez/2026)

### Takeaway
O quadro regulatório mudou em 2026. O **RBAC-E nº 94 foi substituído pelo RBAC nº 100** da ANAC (Resolução nº 805, vigente desde 16/06/2026), que organiza as operações por risco em categorias Aberta, Específica e Certificada, no lugar das antigas classes 1, 2 e 3 por peso. O **DECEA publicou nova ICA 100-40** (Portaria nº 2.094/DNOR8, de 18/03/2026), em vigor desde 01/07/2026, que exige autorização prévia no SARPAS para praticamente todos os voos, inclusive de drones abaixo de 250 g. A homologação ANATEL continua obrigatória. O aerolevantamento continua regido pelo Ministério da Defesa (Decreto-Lei nº 1.177/1971, Decreto nº 2.278/1997 e Portaria GM-MD nº 3.703/2021).

### Cited Findings

**ANAC: RBAC nº 100 (substitui o RBAC-E nº 94)**
- A ANAC substituiu o RBAC-E nº 94 pelo RBAC nº 100, aprovado pela Resolução nº 805, com vigência a partir de 16/06/2026. A Resolução nº 806 trata de drones de até 250 g e de aeromodelos. — [CNN Brasil](https://www.cnnbrasil.com.br/economia/macroeconomia/anac-lanca-normas-para-flexibilizar-operacoes-com-drones-veja-o-que-muda/); [Aeroflap](https://www.aeroflap.com.br/anac-publica-nova-regulamentacao-para-drones-e-adota-modelo-baseado-em-risco-operacional/); [ANAC, notícia 2026](https://www.gov.br/anac/pt-br/noticias/2026/anac-apresenta-novo-regulamento-de-drones-na-maior-feira-do-segmento-na-america-latina)
- Divergência de data: uma fonte diz que a norma entrou em vigor na publicação no DOU, e outras indicam 16/06/2026. — [Voz dos Municípios](https://vozdosmunicipios.com.br/2026/06/17/anac-anuncia-novas-regras-para-operacao-de-drones-no-brasil/); [t4drones](https://t4drones.com/nova-regulamentacao-de-drones-em-2026/)
- O RBAC 100 organiza as operações em categorias **Aberta, Específica e Certificada**, e não mais por classes de peso. — [Irlen Menezes](https://irlenmenezes.com.br/drone-classe-1-2-3-acabou-rbac-100-substituiu-rbac-e-94-2026/); [OCA Drones](https://ocadrones.com/rbac-100-o-que-muda-na-regulamentacao-de-drones-no-brasil/)
- **Categoria Aberta:** drone de até **25 kg**, voo abaixo de **120 m**, em linha de visada (VLOS), longe de pessoas não envolvidas e fora de áreas controladas ou aeroportos. O RBAC 100 não divide a categoria Aberta em faixas de peso. — [Irlen Menezes, categorias](https://irlenmenezes.com.br/categoria-aberta-especifica-certificada-drone-rbac-100/); [Aerocopilot](https://www.aerocopilot.ia.br/guias/regulamentacao-drones-brasil)
- **Categoria Específica:** operações que excedem algum limite da Aberta, como voo BVLOS ou drone acima de 25 kg. Exige avaliação de risco e autorização operacional da ANAC. As operações ainda não cobertas por cenários padronizados têm até **dois anos** para obter autorização. — [Irlen Menezes, categorias](https://irlenmenezes.com.br/categoria-aberta-especifica-certificada-drone-rbac-100/); [CNN Brasil](https://www.cnnbrasil.com.br/economia/macroeconomia/anac-lanca-normas-para-flexibilizar-operacoes-com-drones-veja-o-que-muda/)
- **Transição:** os atos da ANAC emitidos sob o RBAC-E 94 continuam válidos até que a ANAC os revogue por decisão administrativa. — [Aeroflap](https://www.aeroflap.com.br/anac-publica-nova-regulamentacao-para-drones-e-adota-modelo-baseado-em-risco-operacional/)
- **Prova teórica do piloto:** o item 100.13(b) exige exame teórico da ANAC para todo piloto remoto. A Resolução 805 dispensou a exigência até **31/12/2026**. A partir de **01/01/2027**, voar sem aprovação descumpre a norma. — [Revista Sociedade Militar, out/2026](https://www.sociedademilitar.com.br/2026/10/drone-trabalho-prova-teorica-da-anac-ate-31-de-dezembro-rbac-100-ltrj.html)
- **Seguro (antigo RETA):** o item 100.37 exige seguro contra danos a terceiros em todo voo sob o RBAC 100. Há duas exceções: drones de órgãos controlados pelo Estado e aplicação de defensivos, fertilizantes e sementes sobre áreas desabitadas, à vista do piloto e até 120 m. — [Revista Sociedade Militar](https://www.sociedademilitar.com.br/2026/10/drone-trabalho-prova-teorica-da-anac-ate-31-de-dezembro-rbac-100-ltrj.html)
- **SISANT:** a página da consulta pública da ANAC diz que drones das categorias Aberta e Específica devem ser cadastrados no SISANT. Há divergência sobre drones de até 250 g: algumas fontes dizem que são isentos, outras que precisam de cadastro na prática, porque o SARPAS só mostra aeronaves sincronizadas com o SISANT. — [ANAC, consulta pública](https://www.gov.br/anac/pt-br/assuntos/regulados/aviacao-geral/drones/consulta-publica-operacao-de-drones-inovacao-nos-ceus-modernizacao-das-normas); [t4drones](https://t4drones.com/ica-100-40-2026-drones/); [Irlen Menezes, guia](https://irlenmenezes.com.br/regras-para-drones-2026-guia-completo/)
- A consulta pública que originou o RBAC 100 foi a CP nº 09/2025, que tem quadro comparativo com o RBAC-E 94. — [ANAC, quadro comparativo CP 09/2025](https://www.gov.br/anac/pt-br/acesso-a-informacao/participacao-social/consultas-publicas/consultas/2025/cp-09-2025/cp-09-2025-quadro-comparativo-do-rbac-no-100.pdf)

**DECEA: ICA 100-40/2026 e SARPAS**
- A nova ICA 100-40, "Aeronaves Não Tripuladas e o Acesso ao Espaço Aéreo Brasileiro", foi aprovada pela Portaria DECEA nº 2.094/DNOR8, de 18/03/2026, publicada no BCA nº 058, de 30/03/2026. Ela revoga a Portaria DECEA nº 928/DNOR8, de 15/05/2023, que era a edição anterior. — [PDF oficial hospedado no MD](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40-publicada-port-2094-dnor8-18-03-2026-bca-058-30-03-2026.pdf); [ICA 100-40 2023 (revogada)](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2023/links-uteis/ICA_10040_TrfegoAreo_15_05_2023.pdf)
- A vigência é **01/07/2026**, segundo o nome do arquivo oficial e fontes do setor. Na mesma data entrou em vigor a ICA 100-48, sobre UTM (Portaria nº 2.093/DNOR8). — [PDF vigência](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40_18_03_2026_-01_07_2026-vigencia.pdf); [ICA 100-48](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-48-publicada-port-2093-dnor8-18-03-2026-bca-058-30-03-2026.pdf); [Aerocopilot](https://www.aerocopilot.ia.br/noticias-aviacao/decea-ica-100-40-drones-autorizacao-previa-2026)
- A nova edição exige autorização prévia no SARPAS também para drones de até 250 g (art. 19, §4º). A isenção da "Nota 4" da edição anterior caiu. A única dispensa citada é o voo recreativo em espaço destinado à recreação. — [Irlen Menezes, ICA 100-40](https://irlenmenezes.com.br/o-que-e-a-ica-100-40-e-por-que-todo-piloto-precisa-saber/); [Irlen Menezes, checklist](https://irlenmenezes.com.br/checklist-ica-100-40-antes-1-julho-drone-2026/); [pickdrones](https://pickdrones.com/pt/decea-ica-100-40-drones-2026/)
- Os prazos de antecedência do pedido no SARPAS citados pelo setor vão de cerca de 30 a 45 minutos, em operações simples, até vários dias úteis ou 18 dias em casos complexos. As fontes divergem. — [Irlen Menezes, prazos](https://irlenmenezes.com.br/prazo-sarpas-quanto-tempo-aprovacao-2026/); [Max Drone](https://www.maxdrone.com.br/drones-no-brasil-em-2026/); [5aerial](https://5aerial.com/sarpas-autorizacao-voo-drone/)
- Segundo fontes do setor, ANAC (SISANT) e DECEA (SARPAS) ainda não têm orientações totalmente harmonizadas para drones de até 250 g. — [t4drones](https://t4drones.com/ica-100-40-2026-drones/)

**ANATEL**
- Drones e controles remotos são produtos de avaliação da conformidade obrigatória. Não se permite uso nem comercialização de produto de telecomunicação sem homologação da Anatel. — [gov.br, serviço Homologar produtos](https://www.gov.br/pt-br/servicos/homologar-produtos-de-telecomunicacoes-anatel)
- A base legal é a Lei nº 9.472/1997 (LGT). A exigência recai sobre os transmissores de radiofrequência. O drone e o rádio controle têm selos separados, com numerações diferentes. — [Mundo Conectado, 2026](https://www.mundoconectado.com.br/drones/homologacao-drone-brasil-2026/); [Convergência Digital](https://convergenciadigital.com.br/telecom/anatel-muda-regras-para-certificao-de-drones-no-brasil/)
- A Anatel mudou os procedimentos de certificação de drones em 2024. — [Teletime, 01/02/2024](https://teletime.com.br/01/02/2024/anatel-adota-novos-procedimentos-para-a-certificacao-de-drones/)

**Ministério da Defesa: aerolevantamento**
- A base é o Decreto nº 2.278/1997 com a Portaria GM-MD nº 3.703/2021. A Portaria 953/2014, que aparece em material da SPU, é anterior. A maioria dos casos exige inscrição da entidade no MD e autorização do projeto. Os prazos da Portaria 3.703/21 são de 60 dias para inscrição e 30 dias para autorização. — [SPU/MGI, "Legislação, Pilotagem e Aerolevantamento"](https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao/fiscalizacao/operacao-com-drones-na-gestao-do-patrimonio-da-uniao.pdf); [MDLegis, Portaria 3.703/2021](https://mdlegis.defesa.gov.br/norma_html/?NUM=3703&ANO=2021&SER=A)
- **Categorias de inscrição:** A abrange as fases aeroespacial e decorrente. B e C cobrem apenas uma dessas fases. — [MDLegis](https://mdlegis.defesa.gov.br/norma_html/?NUM=3703&ANO=2021&SER=A)
- Cada projeto exige a **AAFA** (Autorização para Aerolevantamento da Fase Aeroespacial) ou a dispensa expressa prevista no art. 38. Segundo a análise de um órgão público, o art. 14 dispensaria de inscrição entidades privadas que operam RPA das antigas classes 2 e 3 com dispensa da ANAC. Há interpretações divergentes, e uma consultoria afirma que a dispensa por área (15 km²) não dispensa a inscrição. — [AGEHAB-GO, pregão 2025](https://static.agehab.go.gov.br/cpl/pregao.eletronico/2025.002/2025.002.p.020.pdf); [Compêndio de Referências para Aerolevantamento, MD, v9 out/2021](https://www.gov.br/defesa/pt-br/arquivos/ajuste-01/cartografia/divcar/2021/links-uteis/compendio-de-referencias-para-aerolevantamento_v9_01-out-21.pdf); [Irlen Menezes](https://irlenmenezes.com.br/aerolevantamento-drone-inscricao-ministerio-da-defesa-2026/)
- Editais públicos de 2025 e 2026 exigem inscrição "Categoria A" no MD. Há decisões de impugnação que consideram essa exigência restritiva quando o objeto é só imageamento aéreo. — [Pref. São Paulo, DO](https://diariooficial.prefeitura.sp.gov.br/md_epubli_visualizar.php?mA07_KJiqLj740PmqVq57WUZsjmRdHyU7FkpfyJXwPCgL7eWpyJ_r_0hU99jwfCZ9C-rt2Km_GjpwRhX7uGlrgBOm_opLR1A3tcZMz8LIZ4RCgINWWHW3zgWSqFpR4su=); [Porto do Itaqui, decisão de impugnação](https://www.portodoitaqui.com.br/public/_files/arquivos/DECIS%C3%83O%20IMPUGNA%C3%87%C3%83O%20EDITAL%20LRE%20ELETR%C3%94NICA%20005%202022%20-%20escaneamento%203D_64417757cf246.pdf); [CIS Grão Mogol, contrarrazões 2025](https://cisgraomogol.mg.gov.br/wp-content/uploads/2025/11/8-CONTRARRAZOES-RECURSO-CIS-GM.pdf)
- Uma fonte de consultoria (2026) estima que só 1 em cada 6 empresas do ramo está inscrita no MD. — [Irlen Menezes](https://irlenmenezes.com.br/aerolevantamento-drone-inscricao-ministerio-da-defesa-2026/) (secundária; não verificada)
- Exemplos recentes de atos individuais, que não são normas gerais: a Portaria MD nº 762/2025 autorizou o TCU a fazer aerolevantamentos, e a Portaria CGGMA-MD nº 5.379/26 inscreveu um município paulista. — [ATRICON](https://atricon.org.br/ministerio-da-defesa-autoriza-tcu-a-utilizar-drones-em-acoes-de-fiscalizacao/); [O Regional](https://oregional.com.br/noticias/olimpia-e-a-primeira-do-estado-autorizada-a-aerolevantamentos-de-drone)
- O MD mantém na página de aerolevantamento os PDFs da ICA 100-40/2026, o que indica a interface entre as normas do DECEA e o aerolevantamento. — [gov.br/defesa, aerolevantamento](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40-publicada-port-2094-dnor8-18-03-2026-bca-058-30-03-2026.pdf)

### Inferences
- **Texto de site e FAQ:** nas páginas institucionais, troque "RBAC-E 94" por "RBAC 100 (ANAC, Resolução nº 805/2026)" e "classes 1, 2 e 3" por "categorias Aberta, Específica e Certificada". Citar só o RBAC-E 94 em dez/2026 passa a impressão de site desatualizado.
- **Mensagem de conformidade da M3T** (sugestão; confirme a situação real da empresa antes de publicar): "drones homologados pela ANATEL, cadastrados no SISANT, pilotos aprovados no exame teórico da ANAC (obrigatório a partir de 01/01/2027), seguro de responsabilidade civil, voos autorizados no SARPAS/DECEA e inscrição no Ministério da Defesa para aerolevantamento [se houver]". Para clientes como CEMIG, CSN e COPASA, a inscrição no MD pode ser requisito de habilitação.
- O nome "SARPAS NG" é usado no setor, mas nenhuma fonte oficial nesta sessão confirmou essa denominação. No site, prefira "SARPAS (DECEA)".
- **LGPD:** imagens aéreas podem captar pessoas, placas e propriedades de terceiros. Uma boa prática é declarar finalidade, minimizar dados e tratar ou desfocar pessoas identificáveis em entregáveis públicos. É uma inferência a partir da LGPD (Lei nº 13.709/2018). Não foi encontrada orientação específica da ANPD sobre drones.

### Gaps
- O texto oficial do RBAC 100 e das Resoluções 805 e 806 não foi lido. Item 100.13(b), item 100.37, limite de 25 kg e regras do SISANT abaixo de 250 g vêm de fontes secundárias.
- Não houve confirmação oficial dos prazos de antecedência no SARPAS nem do nome "SARPAS NG".
- Os arts. 14 e 38 da Portaria GM-MD 3.703/2021 não foram lidos na íntegra. A dispensa de inscrição e de AAFA para drones é controversa, e não se sabe se a portaria foi alterada para se alinhar ao RBAC 100, já que se referia às classes do RBAC-E 94.
- Não foi encontrada nota técnica ou guia da ANPD sobre imagens de drones.
- Pela memória do pesquisador, o fundamento legal do aerolevantamento é o Decreto-Lei nº 1.177/1971, regulamentado pelo Decreto nº 2.278/1997. A SPU cita "Decreto-Lei 2.278/1997", o que parece ser erro de tipo: é Decreto. Confira no Planalto.

---

## 2. Fluxo técnico da aerofotogrametria com drone, produtos e acurácia (PEC-PCD)

### Takeaway
Com pontos de controle levantados por GNSS RTK e boa distribuição, ou com drone RTK/PPK e pontos de verificação, trabalhos acadêmicos brasileiros enquadram ortomosaicos de drone na **Classe A do PEC-PCD para a escala 1:1.000**, com discrepâncias típicas de cerca de 5 a 13 cm. Em alguns casos o resultado chega à Classe B em 1:500. A qualidade depende do GSD, da sobreposição e principalmente da quantidade e da distribuição dos pontos de controle. A avaliação oficial usa o Decreto nº 89.817/1984 e a ET-CQDG da DSG.

### Cited Findings
- **Normas de qualidade:** a ET-CQDG (Especificação Técnica para Controle de Qualidade de Dados Geoespaciais, DSG/Exército) consolidou a antiga ET-CQPCDG e traz as tabelas de PEC planimétrico e PEC altimétrico para produtos digitais. — [ET-CQDG, Geoportal EB](https://geoportal.eb.mil.br/portal/images/Documentos/2024/ETCQDG.pdf); [IBGE, quadros PEC](https://biblioteca.ibge.gov.br/visualizacao/livros/liv101669.pdf)
- A ET-ADGV, que trata da aquisição de dados geoespaciais vetoriais (2ª ed., 2016), e a ET-EDGV 3.0 são as especificações de estruturação e aquisição da INDE. — [ET-ADGV 2016](https://docs.ufpr.br/~deni_ern/CD2020/A1/ANEXO_B_ET_ADGV_2a_Edicao_2016.pdf); [ET-EDGV 3.0](https://geoportal.eb.mil.br/portal/images/Documentos/2024/ET-EDGV-3_0_210518.pdf)
- **IFES (TCC):** discrepância de **0,047 m** nos pontos de verificação. Com 15 pontos de controle, o produto atendeu à **Classe A em 1:1.000** pelo Decreto 89.817 e pela ET-CQDG. — [IFES](https://repositorio.ifes.edu.br/xmlui/bitstream/handle/123456789/5692/TCC_Avalia%C3%A7%C3%A3o_Qualidade_Precis%C3%A3o_Posicional_Ortofotos.pdf?sequence=1&isAllowed=y)
- **Estudo na Amazônia (UAS de baixo custo com GNSS):** REMQ de **0,099 m**, o que deu **Classe A em 1:1.000** e **Classe B em 1:500**. — [Confins](https://journals.openedition.org/confins/62062)
- **Ortomosaico de RPA com discrepância média de cerca de 0,121 m:** Classe A em 1:1.000, mas **não atendeu aos critérios do INCRA** para georreferenciamento de imóveis rurais. Os autores atribuem a variação à distribuição dos pontos de controle. — [ResearchGate, Acurácia planimétrica](https://www.researchgate.net/publication/376336568_Acuracia_planimetrica_de_ortomosaico_produzida_com_imagens_obtidas_por_aeronave_remotamente_pilotada)
- **Drone com PPK e 20 pontos de checagem:** média planimétrica de **0,126 m** e altimétrica de **0,066 m**, Classe A. A precisão varia com a sobreposição do voo e com a quantidade e a disposição dos pontos. — [Geografares/OpenEdition](https://journals.openedition.org/geografares/4002?lang=en)
- Há metodologia publicada de levantamento preciso com drone usando **um único ponto de controle**, com aeronave RTK/PPK. — [Redalyc, New Methodology… Single GCP](https://www.redalyc.org/journal/6953/695375056051/)
- **Referência comercial:** com GCPs levantados por GNSS RTK, a acurácia fica abaixo de 5 cm no plano e abaixo de 8 cm na vertical. É material de fornecedor, não estudo revisado. — [Terra System](https://www.terrasystem.com.br/aerofotogrametria-com-drone)
- Uma avaliação de exatidão cartográfica e temática com drone mostra que o tema é bem estudado no Brasil. — [ResearchGate, Exatidão cartográfica e temática](https://www.researchgate.net/publication/374403747_Avaliacao_da_exatidao_cartografica_e_tematica_com_o_uso_de_drone)

### Inferences
**[conhecimento técnico geral — conferir]**

**Fluxo de trabalho**
1. Planejamento: definição de área, GSD alvo (tipicamente 1 a 3 cm/px para topografia), altura de voo, sobreposição frontal de cerca de 75 a 80% e lateral de cerca de 65 a 75%, além de voos oblíquos ou em grade dupla para fachadas e cavas.
2. Apoio de campo: implantação de pontos de controle (GCPs) e de pontos de verificação independentes (checkpoints), medidos com GNSS RTK ou estático e referenciados ao SIRGAS2000. No drone RTK/PPK a posição das fotos é corrigida, mas ainda se recomendam checkpoints para comprovar a acurácia.
3. Processamento por Structure-from-Motion e Multi-View Stereo (Agisoft Metashape, Pix4Dmapper/Pix4Dmatic, DJI Terra): aerotriangulação, nuvem densa, MDS, ortomosaico e malha 3D.
4. Pós-processamento: classificação de solo para gerar o MDT, curvas de nível, volumetria, vetorização (CAD/SIG) e relatório de qualidade.

**Produtos**
- Ortomosaico: imagem ortorretificada em escala.
- MDS (Modelo Digital de Superfície, com vegetação e edificações) e MDT (Modelo Digital de Terreno, só o solo).
- Curvas de nível, nuvem de pontos e modelo 3D texturizado.
- Volumetria de pilhas e cavas, perfis e seções.
- Inspeção visual de taludes, estruturas e telhados.

**Valores do PEC-PCD (Decreto 89.817/1984 e ET-CQDG)**

Planimetria (PEC / EP, em mm na escala):

| Classe | PEC | EP |
|---|---|---|
| A | 0,28 | 0,17 |
| B | 0,5 | 0,3 |
| C | 0,8 | 0,5 |
| D | 1,0 | 0,6 |

Altimetria (fração da equidistância das curvas, PEC / EP):

| Classe | PEC | EP |
|---|---|---|
| A | 0,27 | 1/6 |
| B | 1/2 | 1/3 |
| C | 3/5 | 2/5 |
| D | 3/4 | 1/2 |

- Esses valores vêm da memória do pesquisador. Confira na ET-CQDG antes de publicar.
- O teste exige que 90% dos pontos fiquem abaixo do PEC e que o RMS fique abaixo do EP.
- Exemplo: Classe A em 1:1.000 corresponde a PEC de 0,28 m e EP de 0,17 m na planimetria.

**Mensagem ao cliente:** diga "Classe A do PEC-PCD na escala 1:1.000, comprovada por pontos de verificação independentes", em vez de "precisão centimétrica" genérica.

### Gaps
- Os valores numéricos das tabelas de PEC não puderam ser extraídos da ET-CQDG nesta sessão.
- Não foi encontrada fonte primária com recomendações oficiais de sobreposição e GSD.
- A comparação documentada entre Metashape, Pix4D e DJI Terra não foi pesquisada.

---

## 3. LiDAR aerotransportado e LiDAR em drone versus fotogrametria

### Takeaway
O LiDAR mede distâncias por pulsos laser com múltiplos retornos. Por isso ele "enxerga" o solo sob a vegetação e registra cabos finos de linhas de transmissão, o que torna o MDT confiável em áreas florestadas. A fotogrametria só reconstrói o que aparece nas fotos e gera um MDS. Em áreas abertas, como pilhas, terraplenagem e cavas, a fotogrametria tem acurácia comparável e entrega ortomosaico de alta resolução com custo menor.

### Cited Findings
- **DJI Zenmuse L2 (fabricante):** precisão vertical de 4 cm e horizontal de 5 cm, segundo testes em ambiente controlado, com a ressalva de que a experiência real pode variar. Cobre até 2,5 km² por voo e tem taxa efetiva de 240.000 pts/s com até 5 retornos. O alcance vai de 250 m (refletividade de 10%, 100 klx) a 450 m (50%, 0 klx). Segundo o fabricante, captura mais pontos de solo sob vegetação densa. — [DJI Enterprise, Zenmuse L2](https://enterprise.dji.com/pt-br/zenmuse-l2); [Brochura PT, Embratop](https://www.embratop.com.br/wp-content/uploads/2023/11/Brochura-Zenmuse-L2-em-Portugues.pdf); [DJI Insights](https://enterprise-insights.dji.com/es/blog/zenmuse-l2-caracteristicas)
- **Caso do Rio Doce:** a modelagem hidrodinâmica da cheia de jan/2020 entre Candonga e a foz usou levantamento de alta definição por laser aerotransportado (LiDAR), "considerado a melhor tecnologia existente atualmente", disponibilizado pela Fundação Renova (2019). O perfilamento foi feito pela Fototerra entre 30/11/2018 e 19/06/2019. O LiDAR de 2 m tinha alta resolução só perto da calha, e o relatório recomendou novo MDT da várzea. — [MPF/Lactec, Tomo I, parte 2](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf); [MPF/Lactec, parte 9](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte9.pdf)
- Comparações acadêmicas mostram que laser scanner e drone geraram áreas com diferenças da ordem de centímetros entre si, e da ordem de metros em relação à estação total no estudo citado. — [COBRAC 2018/UFSC](https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10750/9186/39710)

### Inferences
**[conhecimento técnico geral — conferir]**

| Situação | Tecnologia mais indicada |
|---|---|
| Vegetação densa ou mata ciliar (MDT sob dossel) | LiDAR |
| Inventário florestal (altura de dossel) | LiDAR |
| Faixas de servidão de LT: cabos, catenárias e distâncias de segurança à vegetação | LiDAR |
| Áreas de sombra ou baixa textura (água, areia uniforme) | LiDAR |
| Pilhas de estoque, terraplenagem, cavas a céu aberto, cadastro urbano | Fotogrametria (menor custo) |
| Ortofoto de alta resolução e inspeção visual | Fotogrametria |

- O LiDAR em drone tipicamente entrega de dezenas a centenas de pontos/m², conforme altura, velocidade e sobreposição.
- O LiDAR aerotransportado tripulado, em grandes áreas, costuma ter de 2 a 20 pts/m².
- Muitas soluções combinam LiDAR com câmera RGB (como a própria L2) para colorir a nuvem e gerar o ortomosaico no mesmo voo.

### Gaps
- Não houve validação independente brasileira da densidade de pontos de solo nem da acurácia sob dossel da L2 ou de outros sensores.
- Não foram encontradas fontes primárias sobre o uso pela CEMIG de LiDAR para gestão de vegetação em LTs, nem sobre as exigências da ANEEL ou do ONS relativas a distâncias de segurança.

---

## 4. Laser scanner 3D (TLS, MLS, SLAM), entregáveis e BIM

### Takeaway
O laser scanner terrestre (TLS) captura nuvens de pontos com precisão milimétrica, da ordem de 4 a 8 mm a 10 a 20 m nos equipamentos atuais da Leica. Com centenas de milhares a 2 milhões de pontos/s, é a base para as-built, Scan-to-BIM, análise de deformação e gêmeo digital de usinas, plantas industriais e patrimônio. No Brasil, o BIM é obrigatório em obras federais por fases (Decreto nº 10.306/2020: 2021, 2024 e 2028). A política nacional foi atualizada pelo Decreto nº 11.888/2024, que revogou o Decreto nº 9.983/2019.

### Cited Findings
- **Leica, tabela comparativa 2026:** família RTC300, RTC500 e RTC700, com alcances de 85, 130 e 270 m, até 2 milhões de pts/s (RTC500/700) e precisão 3D de 4 mm a 10 m e 8 mm a 20 m (RTC300/500). — [Leica, comparativo TLS PT-BR](https://leica-geosystems.com/-/media/files/leicageosystems/products/laser-scanner/leica-rtc-series/comparison-chart/tls%20comparison%20chart%200626%20pt-br%20lr.pdf)
- **Leica RTC360:** até 1.000.000 pts/s, alcance de 0,5 a 130 m e câmera HDR de 432 MP. — [Leica, ficha RTC360](https://shop.leica-geosystems.com/sites/default/files/2024-11/Table_pdf_RTC360_0.pdf); [Leica, white paper](https://dr.leica-geosystems.com/pt-br/products/laser-scanners/scanners/rtc360-image-resolution-white-paper)
- **RIEGL VZ-400i** (o tipo de equipamento que aparece no folder da M3T): alcance de até 800 m (opcional), taxa de pulsos de 1,2 MHz e até 500.000 medições/s. — [RIEGL, infosheet](https://www.rieglusa.com/wp-content/uploads/vz-400i-infosheet1.pdf); [RIEGL VZ-400i](https://www.riegl.com/VZ-400i); [DirectIndustry](https://pdf.directindustry.com/pdf/riegl-lms/riegl-vz-400i/15822-890135.html)
- **Decreto nº 10.306/2020:** obrigatoriedade do BIM em obras e serviços de engenharia de órgãos federais (pilotos no Ministério da Defesa e no Ministério da Infraestrutura), com três fases:
  - 1ª fase, 01/01/2021: projetos de arquitetura e engenharia de grande relevância.
  - 2ª fase, 01/01/2024: acrescenta execução e gestão de obras (4D e 5D).
  - 3ª fase, 01/01/2028: acrescenta gerenciamento e manutenção pós-obra e inclui obras de média relevância.

  Não consta revogação expressa. — [Planalto, Decreto 10.306](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10306.htm); [CBIC](https://cbic.org.br/governo-estabelece-uso-do-bim-em-obras-e-servicos-de-engenharia/); [Sienge](https://sienge.com.br/blog/bim-br/)
- **Decreto nº 11.888, de 22/01/2024:** institui a nova Estratégia BIM BR e revoga o Decreto 9.983/2019. Tem plano de trabalho 2025–2027. — [Planalto, Decreto 11.888](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm); [gov.br/obrasgov, plano 2025–2027](https://www.gov.br/obrasgov/pt-br/estrategia-bim-br/plano-de-trabalho-da-estrategia-bim-br-2025-2027)
- A série ABNT NBR ISO 19650 (gestão da informação em BIM) foi publicada no Brasil em 2022 (fonte secundária). — [Sienge, CDE BIM](https://sienge.com.br/blog/cde-bim/)
- O DNIT tem documentação técnica BIM própria, o CRTBIM 2023. — [DNIT, CRTBIM 2023](https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/bim-no-dnit/mosaico-de-servicos/documentos-tecnicos-bim/CRTBIM__2023.pdf)
- Órgãos públicos contratam "escaneamento 3D" a laser por licitação, como no Porto do Itaqui (2022). — [Porto do Itaqui](https://www.portodoitaqui.com.br/public/_files/arquivos/DECIS%C3%83O%20IMPUGNA%C3%87%C3%83O%20EDITAL%20LRE%20ELETR%C3%94NICA%20005%202022%20-%20escaneamento%203D_64417757cf246.pdf)

### Inferences
**[conhecimento técnico geral — conferir]**

**Tipos de laser scanner**
- **TLS (estático, em tripé):** maior precisão, de milímetros.
- **MLS (móvel, em veículo, com GNSS e IMU):** rodovias, ferrovias e túneis, com precisão centimétrica.
- **SLAM handheld ou mochila:** rápido em interiores, galerias e minas subterrâneas, com precisão de 1 a 3 cm. Útil onde não há GNSS.

**Registro das nuvens**
- Pode ser feito por alvos (esferas ou tabuleiros), nuvem a nuvem (ICP) ou com georreferenciamento por pontos de controle topográficos (estação total ou GNSS).

**Entregáveis**
- Nuvem de pontos colorida (E57/LAS/RCP).
- Malha 3D.
- Plantas, cortes e fachadas as-built (CAD).
- Modelo BIM (Revit/IFC) com LOD/LOI acordado; em Scan-to-BIM, normalmente LOD 200–300 para as-built.
- Comparação nuvem × projeto (mapa de desvios) e análise de deformação multitemporal (nuvem × nuvem).
- Base para gêmeo digital.
- Tour virtual com imagens 360°.

**Aplicações para a M3T**
- Barragens e usinas hidrelétricas: casa de força, tomada d'água, vertedouro, comportas, deformação de paramentos.
- Siderurgia e mineração: ampliações, retrofit e interferências de tubulação.
- Estruturas metálicas e túneis.
- Patrimônio histórico e fachadas.

**Normas citadas pelo cliente**
- A ABNT NBR 15965 (sistema de classificação da informação da construção) é citada no setor, mas não foi encontrada fonte nesta sessão.

### Gaps
- Não houve leitura da ficha oficial de precisão do RIEGL VZ-400i (a página de terceiros fala em "mm a cm").
- Não foram encontrados casos brasileiros publicados de Scan-to-BIM em hidrelétricas.
- A NBR 15965 e o mapeamento LOD/LOI em normas brasileiras não foram confirmados.
- Não se confirmou se o Decreto 11.888/2024 alterou os prazos do Decreto 10.306/2020. As fontes indicam que o 10.306 segue vigente.

---

## 5. Aplicações setoriais e argumentos de valor

### Takeaway
Em **mineração**, drones e laser scanner servem para volumetria de estoques e cavas e para monitorar barragens. Esse uso fica mais relevante com o novo marco da ANM: a **Resolução ANM nº 220/2025** substitui a Resolução nº 95/2022, que só será revogada em **02/08/2027**. Em **energia**, o LiDAR apoia a gestão de faixas de LT. Em **meio ambiente**, o caso do Rio Doce mostra o LiDAR como base de modelagem para reparação. Estudos brasileiros apontam menos tempo de campo, equipes menores e menor exposição a risco do que na topografia convencional, mas há pouca quantificação padronizada.

### Cited Findings
- **Barragens de mineração:** a Resolução ANM nº 95, de 07/02/2022, consolida as normas de segurança de barragens e foi alterada pela Resolução nº 130/2023. — [ANM, Res. 95/2022](https://www.gov.br/anm/pt-br/assuntos/barragens/legislacao/resolucao-no-95-2022.pdf/view); [Normas Brasil, Res. 130/2023](https://www.normasbrasil.com.br/norma/resolucao-130-2023_442693.html)
- A ANM publicou em **16/10/2025** a **Resolução nº 220**, que atualiza e substitui a 95/2022. A revogação da 95/2022 vale a partir de **02/08/2027**. As principais mudanças são novas regras de classificação, nova definição de área afetada por ruptura hipotética e **revisão periódica de segurança por equipes distintas e independentes**. Teve audiência pública em 10/06/2025 e mais de 470 contribuições. O objetivo é alinhar a norma à Lei nº 14.514/2022 e à Resolução CNRH nº 241/2024. — [ANM, notícia](https://www.gov.br/anm/pt-br/assuntos/noticias/nova-resolucao-reforca-seguranca-de-barragens-no-pais); [Participa+Brasil, AP ANM 1/2025](https://www.gov.br/participamaisbrasil/ap-anm-n-1-2025-seguranca-de-barragens-de-mineracao-adequacao-da-resolucao-anm-n-95-2022-para-alinhamento-a-lei-n-14514-2022); [Jazida](https://blog.jazida.com/resolucao-anm-no-220-2025-estabelece-a-disciplina-aplicavel-as-barragens-de-mineracao/)
- Uma fonte secundária afirma que a 220/2025 também revoga as Resoluções 130/2023 e 175/2024. — [Jazida](https://blog.jazida.com/resolucao-anm-no-220-2025-estabelece-a-disciplina-aplicavel-as-barragens-de-mineracao/)
- A ANM usa drones, inclusive com câmera térmica, na fiscalização de barragens, especialmente onde o acesso é restrito. — [ANM, fiscalização com drone](https://www.gov.br/anm/pt-br/assuntos/noticias/fiscalizacao-de-barragens-com-drone); [Brasil 61](https://brasil61.com/n/barragens-anm-inicia-monitoramento-com-camera-termal-mine220209.amp)
- **Rio Doce:** o MDT por LiDAR disponibilizado pela Fundação Renova foi usado na modelagem de cheias. A Renova também divulgou sobrevoos com drones para registrar áreas de recuperação de afluentes e um mapeamento do Rio Doce com plataforma de navegação virtual. — [MPF/Lactec](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf); [Fundação Renova, drones](https://fundacaorenova.org/en/news/overflying-drones-ensures-image-recording-of-tributary-recovery-areas); [Reparação Bacia Rio Doce](https://reparacaobaciariodoce.com/en/news/expedition-conducts-unprecedented-mapping-of-the-doce-river-and-receives-virtual-navigation-platform)
- **Produtividade e segurança:**
  - Métodos tradicionais demandam mais tempo e esforço em campo. — [UFPE, RBGFE](https://periodicos.ufpe.br/revistas/rbgfe/article/view/266544)
  - Levantamentos convencionais são mais demorados, mais caros e expõem mais a equipe a riscos. — [IFPB, TCC](https://repositorio.ifpb.edu.br/jspui/bitstream/177683/5039/1/TCC%20Roni%c3%a9lisson%20Rodrigues%20Pereira.pdf)
  - Em pilha de minério (filler) em pedreira, a fotogrametria reduziu bastante o tempo de coleta, com equipe menor, menor risco e discrepância de volume muito pequena. — [IFG, TCC](https://repositorio.ifg.edu.br/bitstream/prefix/812/1/tcc_%20Antonio%20Carlos%20Vieira_Arthur%20Rodrigues.pdf)
  - O IGC/USP combina estação total com fotogrametria para volumetria de pilhas. — [IGC/USP](https://ppegeo.igc.usp.br/portal/wp-content/uploads/tainacan-items/1974/65143/13137-17447-1-SM.pdf)
- **Contraponto:** a estação total coleta dados mais precisos que o drone. — [Mackenzie](https://www.mackenzie.br:443/fileadmin/ARQUIVOS/Public/1-mackenzie/universidade/laboratorios/labgeo/2021/ARTIGO_-LEVANTAMENTOS_TOPOGR%C3%81FICOS_UTILIZANDO_DRONES_E_GNSS.pdf)
- **Contraponto:** em um estudo planimétrico, o levantamento com VANT levou mais tempo de execução que a estação total. — [CONTECC 2021/Confea](https://confea.org.br/midias/uploads-imce/Contecc2021/Civil/COMPARA%C3%87%C3%83O%20DO%20DESEMPENHO%20DE%20LEVANTAMENTOS%20TOPOGR%C3%81FICOS%20PLANIM%C3%89TRICOS%20REALIZADOS%20SOB%20O%20USO%20DE%20VANT%20E%20ESTA%C3%87%C3%83O%20TOTAL.pdf)
- Alguns produtos de drone não atendem aos critérios do INCRA para georreferenciamento de imóveis rurais, que continua exigindo vértices medidos com GNSS e precisão própria. — [ResearchGate](https://www.researchgate.net/publication/376336568_Acuracia_planimetrica_de_ortomosaico_produzida_com_imagens_obtidas_por_aeronave_remotamente_pilotada)

### Inferences
**Propostas de valor para o site**

- **Mineração (CSN, Toledo Mineração):**
  - Volumetria de pilhas e cavas sem pessoas sobre a pilha nem perto de equipamentos.
  - Inventário mensal ou trimestral rastreável e comparação multitemporal.
  - Taludes e bermas mapeados.
  - Apoio a laudos e à revisão periódica de segurança de barragens (Res. ANM 95/2022, em transição para a 220/2025).
- **Energia (CEMIG):**
  - LiDAR e fotogrametria de faixas de servidão: perfil de cabos e vegetação, cadastro de torres e acessos.
  - Laser scanner de casas de força e estruturas de UHE para as-built e BIM.
- **Saneamento (COPASA):** cadastro de ETAs e ETEs, reservatórios e adutoras, e as-built em BIM.
- **Reparação ambiental (Fundação Renova/Rio Doce):**
  - MDT e ortofotos multitemporais para acompanhar recuperação de áreas, APPs e nascentes.
  - Modelagem hidrológica e volumetria de rejeito.
- **Obras:**
  - Medição de terraplenagem (corte e aterro) por comparação de superfícies.
  - Acompanhamento de avanço físico com ortofotos periódicas.
  - Comparação projeto × executado.
- **Agro:** planialtimetria para sistematização, drenagem e conservação de solo, além de ortofoto para CAR e gestão. O georreferenciamento no INCRA continua exigindo GNSS.
- **Mensagem ao cliente:**
  - A combinação de drone e GNSS com pontos de verificação dá cobertura total da área (milhões de pontos, em vez de centenas) com acurácia documentada pelo PEC-PCD.
  - O laser scanner registra o "como está" com precisão milimétrica, sem contato e sem parar a operação.
  - Ressalva: a estação total ainda é superior em pontos discretos de alta precisão e em áreas com vegetação, onde a fotogrametria não vê o solo.

### Gaps
- Não foi encontrado número padronizado e de fonte primária de economia de tempo, como "X% menos horas de campo". Os estudos são TCCs, qualitativos ou de caso único.
- Não se confirmou se a Lei nº 14.066/2020 (que alterou a PNSB, Lei 12.334/2010) traz exigência específica de monitoramento topográfico. Os resultados apontaram a Lei nº 14.514/2022 como base da atualização da ANM.
- Não foram encontradas especificações técnicas da CEMIG ou da ANEEL para inspeção de LT por LiDAR.
- Os detalhes técnicos dos levantamentos com drone da Fundação Renova não estavam acessíveis. Note também que a Renova foi extinta ou sucedida após o novo acordo de repactuação de 2024, ponto não verificado nesta sessão.
