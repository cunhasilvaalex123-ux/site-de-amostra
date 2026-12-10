# Serviço 2 — Georreferenciamento Rural e Urbano

> **Ficha de conhecimento para o site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG).** Versão de 10/12/2026.
> Construída sobre `reports/Base de conhecimento M3T topografia.md`, as notas `02_georreferenciamento_rural.md` e `03_urbano_regularizacao_parcelamento.md` e a ficha `01-topografia.md`, com pesquisa nova focada em fonte primária do INCRA.
>
> **Como ler.** Os números entre colchetes [n] remetem à lista de **Fontes** no fim do arquivo. **[VERIFICAR]** marca o que não foi conferido na fonte primária ou tem divergência entre fontes. **[CONFIRMAR COM A M3T]** marca dado que só a empresa pode dar. Nada aqui afirma equipamento, equipe, número de imóveis certificados, prazo ou preço da M3T. **O site não mostra preços**: o orçamento é feito pelo profissional, via WhatsApp.
>
> **Achados novos desta rodada (resumo).**
> 1. A norma técnica do INCRA mudou: hoje vale o **Manual Técnico para Georreferenciamento de Imóveis Rurais (MTGIR), 2ª edição**, aprovado pela **Portaria INCRA nº 2.502/2022**, em vigor desde **30/12/2022** [2][3]. A gestão da certificação segue o **Manual para Gestão da Certificação, 2ª edição** (Portaria nº 3/2023) [4][5]. As notas anteriores ainda citavam só a NTGIR 3ª ed. de 2013.
> 2. **Correção legal:** a dispensa de anuência dos confrontantes (art. 176, § 13, Lei 6.015) veio da **Lei 13.838/2019**, e não da Lei 14.382/2022 [21][22].
> 3. **O código "GIX"**: pelo MTGIR, os códigos de credenciado da época anterior ao SIGEF (antes de 23/11/2013) tinham **três caracteres**; os novos têm quatro [2][10]. "GIX" tem exatamente o formato antigo (ver seção 2.6).
> 4. O SIGEF passou a **cruzar dados com o SNCR** (CPF do detentor, cartório, matrícula, município): com cadastro desatualizado, a certificação é recusada automaticamente [7].
> 5. Em **julho de 2026** o INCRA automatizou parte dos cancelamentos de certificação no SIGEF [20].
>
> **Limitação de rede nesta sessão.** Foi possível baixar e ler na íntegra os documentos oficiais hospedados em `sigef.incra.gov.br` (manuais, portarias, IN 77, notas técnicas). Ficaram bloqueados `www.gov.br`, `www.in.gov.br`, `planalto.gov.br`, `irib.org.br`, `migalhas.com.br`, `tjmg.jus.br` e `bcb.gov.br`. Para esses, usei trechos de busca, sinalizados na lista de fontes.

---

## Checklist de estudo

- [x] **Conceito de georreferenciamento e certificação**: definição legal (art. 176, §§ 3º e 5º, Lei 6.015) lida nos manuais oficiais do INCRA [2][4].
- [x] **Norma técnica vigente (rural)**: MTGIR 2ª ed. (Portaria 2.502/2022) lido na íntegra; substituiu o conjunto NTGIR 3ª ed. + manuais de 2013 na prática [2][3]. Revogação formal da NTGIR [VERIFICAR].
- [x] **Precisões, tipos de vértice (M/P/V), codificação e credenciamento**: confirmados na fonte primária [2].
- [x] **Fluxo SIGEF**: IN INCRA 77/2013 e Manual de Gestão da Certificação 2ª ed. lidos [4][6].
- [x] **Sobreposição (o que bloqueia a certificação)**: regras oficiais lidas [4][6][10].
- [x] **Desmembramento, remembramento, atualização e cancelamento de parcela certificada**: regras oficiais, tolerâncias de 0,5 m e 9 m [2][9]. Novidade de jul/2026 por trechos [20].
- [x] **Validação SNCR no SIGEF**: lida na fonte [7].
- [x] **Usucapião rural e certificação**: Nota Técnica INCRA 3448/2021 lida [8].
- [x] **Lei 10.267/2001 e Decreto 4.449/2002**: base confirmada nos manuais oficiais [2][4]; texto do decreto no Planalto não lido.
- [ ] **Decreto 12.689/2025** (parcial): conteúdo por fontes secundárias e notícia do MDA; data exata (21/10 ou 21/11/2029) [VERIFICAR] [13][14]. **No site, escrever só "até 2029".**
- [ ] **Liminar de 07/05/2026** (parcial): existência, corte de 100/101 ha e Nota Técnica IRIB 01/2026 por trechos; **sem notícia de decisão do TRF-1 ou sentença até dez/2026** [15][16][18].
- [x] **Dispensa de anuência dos confrontantes**: corrigida para Lei 13.838/2019 (§ 13 do art. 176); divergência de aplicação e Provimento CNJ 195/2025 registrados [21][22][23][24].
- [x] **Retificação (art. 213)**: herdado das notas, com notificação em 15 dias [26].
- [x] **TJMG – Provimento Conjunto 93/2020, arts. 1.025 a 1.031 e 1.029**: por fontes secundárias [27][28].
- [ ] **TJMG – Provimento Conjunto 142/2025** (parcial): existência e data confirmadas [29]; o trecho sobre escritura sem georreferenciamento continua [VERIFICAR].
- [x] **Gratuidade até 4 módulos fiscais**: base legal citada; isenção cobre custos da certificação, não o serviço técnico [30][31].
- [ ] **Módulo fiscal de Mantena (30 ha) e vizinhos**: fonte secundária [32] [VERIFICAR na consulta oficial do INCRA].
- [ ] **FMP da RGI de Mantena (2 ha)**: fonte secundária única [35] [VERIFICAR].
- [x] **CCIR/SNCR 2026**: emissão desde 19/05/2026, só online [38].
- [x] **CAFIR/ITR, CNIR, SINTER/CIB**: herdado e atualizado por trechos [39][40][41][42].
- [x] **Crédito rural**: Resolução CMN 4.427/2015 exige coordenadas geodésicas do perímetro da gleba financiada no SICOR (por trechos) [36][37]. Exigência bancária de certificação SIGEF: sem norma encontrada [VERIFICAR].
- [x] **Urbano**: retificação, desmembramento/unificação, usucapião (Prov. CNJ 149/2023), Reurb (art. 35), NBR 17047:2022, CTM (Portaria MDR 3.242/2022), NBR 14166:2022 [26][43][44][45][46][47].
- [ ] **Casos reais de problemas**: há regras e opiniões publicadas, mas **não encontrei reportagem ou decisão com caso concreto verificável** de prejuízo por georreferenciamento malfeito [54]. Os exemplos da seção 9 são cenários descritos pelas próprias normas.
- [ ] **Significado de "GIX"**: hipótese forte baseada no MTGIR [2]; [CONFIRMAR COM A M3T].
- [ ] **Exigências do Registro de Imóveis de Mantena e da prefeitura**: não pesquisadas em fonte local [VERIFICAR].
- [ ] **Volume de busca das palavras-chave**: não medido.

---

## 1. Resumo para o site

**Sugestão de H1:** Georreferenciamento rural e urbano: seu imóvel no mapa oficial, pronto para o cartório

**Subtítulo:** Certificação no INCRA/SIGEF, retificação de área, desmembramento, usucapião e regularização urbana, com profissional habilitado, ART e coordenadas no sistema oficial brasileiro (SIRGAS2000). Atendimento em Mantena e na divisa MG–ES. [CONFIRMAR COM A M3T a área de atendimento e o credenciamento no INCRA]

**Parágrafo de abertura (cerca de 80 palavras):**
> Georreferenciar é dar ao imóvel um "endereço" exato: cada canto da divisa recebe coordenadas medidas com receptores GNSS geodésicos e ligadas ao sistema oficial do Brasil. No imóvel rural, esse trabalho segue o manual técnico do INCRA e é certificado no SIGEF, que confirma que a área não se sobrepõe a nenhuma outra. No urbano, ele embasa retificação, desmembramento, usucapião e regularização. O resultado é planta e memorial aceitos pelo cartório, e um imóvel pronto para vender, dividir, herdar ou financiar.

*(Antes de publicar, confirmar com a M3T que o responsável técnico é credenciado no INCRA e que toda entrega sai com ART.)*

**3 bullets de benefício:**
- **Negócio sem trava no cartório.** Venda, partilha, desmembramento e remembramento de imóvel rural dependem da identificação georreferenciada certificada pelo INCRA, conforme os prazos legais [2][13][16].
- **Divisa que não se discute.** Cada vértice tem código único nacional e coordenada com precisão definida pelo INCRA (até 0,50 m em cercas e muros) [2].
- **Um levantamento, vários cadastros.** O mesmo trabalho alimenta matrícula, CCIR/SNCR, CAR e o crédito rural, que exige o perímetro da área financiada em coordenadas geodésicas [7][36].

**CTA:** "Quer saber se o seu imóvel precisa de georreferenciamento? Envie pelo WhatsApp a localização (ou o pin do Google Maps), a matrícula e o que você pretende fazer (vender, dividir, inventariar, financiar, regularizar)." (Botão: **Solicitar orçamento**.)

---

## 2. O que é (aprofundado)

### 2.1 Definição em linguagem simples
**Georreferenciar** um imóvel é medir os pontos onde a divisa muda de direção (os **vértices**) e dar a cada um coordenadas oficiais, ligadas ao **Sistema Geodésico Brasileiro (SGB)**, hoje o **SIRGAS2000** [2]. A divisa passa a ser descrita como uma sequência de segmentos de reta entre vértices identificados por código e coordenadas [2]. Com isso, o imóvel deixa de ser descrito por "rumo tal, até a cerca do vizinho Fulano" e ganha uma geometria única, que qualquer profissional ou órgão consegue reconstituir.

**Texto atual da M3T, mantido e corrigido.** "Determinação precisa da localização geográfica de propriedades rurais e urbanas, utilizando tecnologia como GPS e SIG" está certo, mas incompleto. O que o cliente precisa saber:
1. **Não é "GPS de mão".** O INCRA aceita, para limites artificiais, apenas posicionamento GNSS **relativo pela fase da onda portadora** (ou topografia clássica equivalente). O código (pseudodistância), que é o que usam GPS de navegação, só é admitido para limites naturais [2].
2. **No rural, há certificação federal.** O INCRA certifica que a poligonal "não se sobrepõe a nenhuma outra constante de seu cadastro georreferenciado e que o memorial atende às exigências técnicas" (art. 176, § 5º, Lei 6.015) [4].
3. **A certificação é técnica, não de propriedade.** Ela não reconhece domínio. Quem registra é o cartório [4][25].
4. **No urbano, não há certificação do INCRA**, mas o georreferenciamento embasa retificação, usucapião, Reurb e cadastro municipal, segundo normas próprias (NBR 17047:2022, Lei 13.465/2017) [44][45].

### 2.2 Georreferenciamento rural: a base legal em três camadas
- **Lei 10.267/2001**: alterou os arts. 176 e 225 da Lei de Registros Públicos (Lei 6.015/1973) e criou a exigência de memorial georreferenciado ao SGB, com precisão fixada pelo INCRA, para os atos de registro de imóveis rurais [2].
- **Decreto 4.449/2002**: regulamenta a lei, prevê o manual técnico do INCRA (art. 9º) e fixa os prazos (art. 10) [2][3].
- **Normas do INCRA**: MTGIR 2ª ed. (como medir e descrever) [2], IN 77/2013 (procedimento de certificação no SIGEF) [6] e Manual para Gestão da Certificação 2ª ed. (desmembramento, cancelamento, sobreposição etc.) [4].

### 2.3 O que é o SIGEF
O **Sistema de Gestão Fundiária (SIGEF)** é a ferramenta eletrônica do INCRA para "recepção, validação, organização, regularização e disponibilização das informações georreferenciadas de limites de imóveis rurais, públicos e privados" [2]. Entrou em produção em **23/11/2013** [10]. Antes dele existia o **SNCI**: as certificações antigas continuam válidas e o banco do SNCI ainda é usado para checar sobreposição [2]. O acesso do profissional é feito com **certificado digital ICP-Brasil** [10]. Ao enviar dados, o profissional declara que "foram respeitados os direitos dos confrontantes" e "assume as responsabilidades civil e criminal" sobre eles [11].

### 2.4 O que o profissional credenciado garante
Pelo MTGIR, o credenciado assume responsabilidade técnica por [2]:
- a) a **exatidão de limites**: medir o imóvel **do título**, e não só a cerca que existe hoje. O manual alerta que o "limite de respeito" (a divisa aceita na prática) "não necessariamente corresponde ao título de domínio" e, nesses casos, o georreferenciamento deve seguir o título [2];
- b) as **informações posicionais** de todos os vértices (coordenadas e precisões).

Ele deve guardar todo o material (certidões, arquivos brutos GNSS em RINEX, cadernetas, relatórios de processamento) e **disponibilizar cópia ao contratante** [2].

### 2.5 Tipos de vértice e marcos
| Tipo | Código | O que é | Exemplo |
|---|---|---|---|
| **Marco** | **M** | Posicionado diretamente e materializado por marco no terreno [2] | Marco de concreto ou granito com plaqueta |
| **Ponto** | **P** | Posicionado diretamente, sem marco [2] | Canto de cerca, margem de córrego, área de lavoura onde o marco atrapalharia [2] |
| **Virtual** | **V** | Posicionado de forma indireta [2] | Vértice inacessível; vértice obtido por imagem aérea ou por geometria [2] |

**Marcos sugeridos pelo INCRA** (o padrão final é definido pelo credenciado) [2]: concreto traço 1:3:4 com alma de ferro, tronco de pirâmide de **8 × 12 × 60 cm**; granito nas mesmas dimensões; tubo de ferro galvanizado de 90 cm com "espinha de peixe"; ou material sintético resistente ao fogo. O topo leva **plaqueta com o código inequívoco do vértice**, e a medição é feita no centro dela [2]. Mourões e palanques de cerca **não** são vértices tipo M [2]. O credenciado não pode implantar marco onde já houver um [2].

### 2.6 Como funciona o código do vértice (e o que deve ser o "GIX" da M3T)
Pelo MTGIR, o código de cada vértice é único no país [2]:
- **4 primeiros caracteres**: código do profissional credenciado;
- **5º caractere**: tipo do vértice (M, P ou V);
- **demais caracteres**: número sequencial do profissional. Exemplo do manual: **AAAA-M-0001** (e "AAAA-M-1" é um vértice diferente de "AAAA-M-0001") [2].

**Achado-chave:** o manual explica que, **na época da 1ª e da 2ª edição da Norma Técnica e antes do SIGEF, o código de credenciamento tinha apenas três caracteres alfanuméricos**, e esse código "permanece da mesma forma para os profissionais credenciados àquela época". Nessa fase a numeração usava quatro dígitos (0000 a 9999) [2].

**Leitura provável do marco "M3T – GIX – Protegido por lei – M 0208"** [CONFIRMAR COM A M3T]:
- **GIX** = código de credenciado de três caracteres, no formato usado antes de 23/11/2013 [2][10]. Se confirmado, indica um responsável técnico credenciado no INCRA desde a época das primeiras edições da norma, o que é um argumento forte de experiência.
- **M** = vértice tipo marco; **0208** = número sequencial do vértice desse credenciado (código completo "GIX-M-0208") [2].
- Alternativas a descartar com a M3T: sigla interna da empresa, código de outro profissional ou marco de levantamento não destinado ao SIGEF.
- O próprio manual alerta para não confundir as letras "I" e "O" com os números "1" e "0" nesses códigos antigos [2]. Confirmar a grafia exata na chapa (G-I-X ou G-1-X).
- **Como validar:** o código e os imóveis certificados de um profissional podem ser consultados no serviço público "Consultar profissional credenciado para certificar o imóvel rural" e na consulta pública de parcelas do SIGEF [10][19] [VERIFICAR o caminho atual da consulta].

### 2.7 Precisão exigida pelo INCRA (MTGIR 2ª ed., item 1.4.4)
| Situação do vértice | Precisão posicional exigida | Exemplos de limite |
|---|---|---|
| Limites **artificiais** | **≤ 0,50 m** | Cerca, muro, estrada, canal, vala, linha ideal [2] |
| Limites **naturais** | **≤ 3,00 m** | Córrego, rio, grota, linha de cumeada, crista e pé de encosta [2] |
| Limites **inacessíveis** | **≤ 7,50 m** | Paredões, áreas sem acesso [2] |

- A precisão é a resultante horizontal (√(σφ² + σλ²)); a altitude não entra no cálculo [2].
- **Tolerância entre profissionais:** até **três vezes** a precisão do tipo de limite entre a coordenada certificada e a medida por outro credenciado [2]. Acima disso, a certificação antiga deve ser cancelada, e é proibido criar vértice novo para o mesmo limite [2].
- A **área** é calculada em coordenadas do Sistema Geodésico Local (plano topográfico local), e não em UTM [2]. Por isso a área do SIGEF pode diferir um pouco da área calculada em UTM num programa de desenho.

> **Para o cliente da região de Mantena:** relevo de "mar de morros", divisas por córregos, grotas e espigões são **limites naturais** no vocabulário do INCRA (grota, linha de cumeada, crista de encosta) [2]. O manual pede que limites sinuosos sejam levantados de forma "fidedigna com a realidade", com adensamento de vértices ao longo da feição [2].

### 2.8 Georreferenciamento urbano
Até dez/2026 **não foi encontrada norma federal que obrigue o georreferenciamento de cada imóvel urbano** para atos de registro (ver nota 03 [VERIFICAR]). O que existe:
- **ABNT NBR 17047:2022** (levantamento cadastral territorial para registro público), publicada em 30/06/2022: aplica-se a usucapião, parcelamento, unificação e retificação; o memorial é normalizado como **tabela de coordenadas**, os vértices são medidos em campo e a confrontação é feita "por vértice e não somente por alinhamento" [45]. Cancelou a NBR 14645-2 [45]. O CNJ a cita como norma que estabelece os procedimentos para "a adequada descrição dos imóveis urbanos" [45].
- **Reurb**: o projeto exige "levantamento planialtimétrico e cadastral, com georreferenciamento", com ART ou RRT (Lei 13.465/2017, art. 35, I) [44].
- **Cadastro municipal**: Portaria MDR 3.242/2022 (CTM) e NBR 14166:2022 (rede de marcos municipal) [46][47], somadas ao SINTER/CIB [40][41][42].

---

## 3. Quando o cliente precisa

> Situações concretas por perfil. As obrigações legais têm fonte. O restante é prática de mercado, sinalizada.

### 3.1 Proprietário rural (pequeno, médio ou grande)
- **Vai vender, doar, partilhar em inventário ou divórcio, desmembrar ou remembrar.** Esses são os "gatilhos" legais do art. 176, § 3º, e do Decreto 4.449 [21][13]. Situação em dez/2026:
  - **Imóveis acima de cerca de 100 ha**: desde a **liminar de 07/05/2026**, a certificação voltou a ser exigida nesses atos. O IRIB, na Nota Técnica 01/2026, fala em imóveis com área **igual ou superior a 100 ha**; outras fontes dizem 101 ha [16][18] [VERIFICAR o corte e se a liminar ainda vigora].
  - **Imóveis menores**: vale o prazo único de **2029** do Decreto 12.689/2025 enquanto a liminar não mudar [13][14][16].
  - Mesmo antes do prazo, o IRIB lembra que o **registrador pode exigir o georreferenciamento** quando a descrição do imóvel não tiver os elementos mínimos de segurança da Lei de Registros Públicos [17].
- **Imóvel já certificado que será dividido**: cada nova parcela precisa de **nova certificação** (desmembramento no SIGEF) [2][9][28].
- **Área da escritura diferente da realidade**: retificação, que no rural se faz com o georreferenciamento [26][24].
- **Usucapião rural**: planta georreferenciada para o processo; certificação no fim (seção 4) [8].
- **Crédito rural**: o banco precisa registrar no SICOR as **coordenadas geodésicas do perímetro** da gleba financiada (Res. CMN 4.427/2015) [36][37]. Para hipoteca ou alienação fiduciária, a matrícula precisa estar apta ao registro da garantia [VERIFICAR exigências de cada banco].
- **CAR, CCIR e ITR**: o perímetro certificado é a base mais segura para o CAR (Reserva Legal e APP) e para manter área e dados coerentes no SNCR, que o SIGEF passou a conferir [7] (relação com o CAR é prática de mercado [VERIFICAR]).
- **Briga de divisa com o vizinho**: o levantamento mostra onde estão título, cerca e marcos. Se não houver acordo, o MTGIR orienta **interromper a identificação** até a solução do conflito [2]; depois entra a via judicial (demarcatória) ou a retificação.

### 3.2 Herdeiros, inventariantes e advogados de família
- Inventário com imóvel rural acima do corte legal: sem certificação, o **formal de partilha** não entra na matrícula [13][16].
- **Partilha "em pedaços"** exige desmembramento respeitando a **fração mínima de parcelamento (FMP)** do município [34][35].
- Em MG, o tabelião pode lavrar a escritura antes do georreferenciamento, mas o **registro** dependerá dele (Prov. Conjunto 142/2025) [29] [VERIFICAR redação].

### 3.3 Comprador de terra e corretor de imóveis rurais
- **Antes de pagar**: verificar se o imóvel já é certificado (consulta pública de parcelas do SIGEF) [19], se a área certificada bate com a matrícula e com o que está sendo vendido, se há **sobreposição** com vizinho, assentamento, unidade de conservação ou terra indígena [4].
- Imóvel com **"posse por simples ocupação"** no SNCR não é certificado [7]: isso é sinal de alerta na compra.

### 3.4 Bancos, cooperativas de crédito e projetistas de crédito rural
- Coordenadas do perímetro da lavoura ou pastagem financiada para o SICOR [36][37].
- Laudo de garantia e verificação de que a área ofertada existe, é da pessoa e não se sobrepõe a outra [VERIFICAR política de cada instituição].

### 3.5 Proprietário urbano
- **Área ou medidas da matrícula diferentes do terreno**: retificação administrativa no cartório (art. 213, II) [26].
- **Dividir ou unir lotes**: desmembramento, desdobro ou unificação, com aprovação municipal e averbação [48][49].
- **Usucapião extrajudicial**: planta e memorial com ART/RRT (Prov. CNJ 149/2023, art. 401) [43].
- **Imóvel em núcleo irregular**: Reurb [44].

### 3.6 Loteadores, incorporadores e imobiliárias (ex.: Imobiliária São Bernardo)
- Gleba rural que vai virar loteamento: georreferenciamento da gleba, descaracterização do imóvel rural e projeto (Prov. Conjunto 93/2020, art. 982) [27].
- Lotes com memorial descritivo individual para matrícula e venda segura [45][48].

### 3.7 Prefeituras e órgãos públicos
- **Reurb-S e Reurb-E** (art. 35, I) [44].
- **Cadastro Territorial Multifinalitário**, rede de marcos municipal e adesão ao SINTER/CIB [40][41][42][46][47].
- Estradas vicinais e áreas públicas como confrontantes: o MTGIR manda identificar rodovias e logradouros pelo nome quando não têm matrícula [2].

### 3.8 Concessionárias, mineradoras e empresas de infraestrutura (ex.: CEMIG, COPASA, CSN, Toledo Mineração)
- Aquisição de áreas, faixas de servidão e desapropriação exigem memoriais georreferenciados das áreas atingidas [ver ficha 01, fonte 60 da CEMIG].
- Imóvel rural adquirido por empresa ou desmembrado para obra precisa de certificação nos atos de transferência e desmembramento [13][16].
- Não afirmar que esses clientes contratam a M3T para georreferenciamento [CONFIRMAR COM A M3T].

### 3.9 Judiciário e advogados (ex.: TJMG)
- Perícias de demarcação e divisão: o perito levanta a linha demarcanda e se baseia em "títulos, marcos, rumos, fama da vizinhança" (CPC, arts. 579 e 580) [52].
- Usucapião judicial: a certificação do INCRA só ocorre após o trânsito em julgado e o mandado de registro; durante o processo, basta planta georreferenciada não certificada (as "prévias" do SIGEF) [8].
- Cancelamento de certificação por decisão judicial passa pela Procuradoria do INCRA [4].

---

## 4. Tipos / modalidades

| Modalidade | O que é | Para que serve | Entregável |
|---|---|---|---|
| **Georreferenciamento rural com certificação INCRA/SIGEF** | Levantamento dos vértices segundo o MTGIR, envio da planilha ODS ao SIGEF, validação automática e emissão das peças certificadas [2][6] | Venda, partilha, desmembramento, remembramento e regularidade cadastral | Planta e memorial certificados (gerados pelo SIGEF), ART, relatório técnico, arquivos [4][6] |
| **Desmembramento / parcelamento de parcela certificada** | Fracionar uma parcela já certificada com registro confirmado; exige requerimento do proprietário, planilha de todas as parcelas e ART específica [9] | Dividir para venda ou herança | Novas certificações (parcelas e remanescente); deferimento automático se novos vértices estiverem a até 0,5 m do alinhamento e não houver certificação pré-SIGEF num raio de 70 m [9] |
| **Remembramento** | Fundir duas ou mais parcelas certificadas; parcelas não certificadas precisam ser certificadas antes, ou o perímetro externo pode ser georreferenciado direto [2] | Unificar matrículas | Nova certificação da área unida [2][6] |
| **Atualização de parcela** | Alterar código ou altitude de vértice, incluir vértice em limite existente ou trocar por vértice certificado vizinho a até 50 cm, **sem mudar o código da certificação** [2][10] | Compatibilizar com vizinho recém-certificado | Parcela atualizada, mesma certificação [10] |
| **Retificação e cancelamento de certificação** | Retificação corrige dados literais; cancelamento corrige erro de geometria, com notificação do proprietário [6]. Desde jul/2026, parte dos cancelamentos é automática [20] | Corrigir certificação errada (própria ou de vizinho sobreposto) | Certificação corrigida ou nova [4][6][20] |
| **Análise de sobreposição** | Pedido quando a parcela enviada sobrepõe polígono **não** certificado (assentamento, quilombola, unidade de conservação, terra indígena) [4][6] | Destravar certificação | Parecer do INCRA, FUNAI ou ICMBio [4] |
| **Georreferenciamento para usucapião rural** | Planta georreferenciada "prévia" do SIGEF durante o processo; certificação só após mandado de registro ou Certidão de Qualificação Registral Positiva [8] | Usucapião judicial ou extrajudicial | Prévias das peças técnicas; depois, certificação [8] |
| **Retificação de área (rural ou urbana)** | Procedimento administrativo no cartório (art. 213, II) com planta e memorial de profissional habilitado; confrontantes assinam ou são notificados [26]. Provimento CNJ 195/2025 detalhou o rito (art. 440-AX) [24] | Matrícula com área e medidas reais | Planta, memorial, ART, cartas de anuência [26] |
| **Desmembramento e unificação urbanos** | Dividir ou unir lotes com aprovação da prefeitura e averbação [48][49] | Vender parte, construir, regularizar | Planta, memoriais, quadro de áreas, ART [49] |
| **Usucapião extrajudicial urbana** | Requerimento com planta e memorial assinados por profissional habilitado, ART/RRT e firma reconhecida (Prov. CNJ 149/2023, art. 401) [43] | Transformar posse em propriedade | Planta, memorial, ART [43] |
| **Levantamento georreferenciado para Reurb** | Levantamento planialtimétrico e cadastral georreferenciado do núcleo (art. 35, I) [44] | Regularizar bairros e loteamentos | Base cadastral, planta do perímetro e das matrículas atingidas, memoriais [44] |
| **Cadastro territorial e rede municipal** | Base georreferenciada de lotes (CTM) e marcos de referência (NBR 14166:2022) [46][47] | IPTU, planta de valores, SINTER/CIB | Base GIS, monografias de marcos, memoriais [46][47] |
| **Levantamento para crédito rural** | Coordenadas do perímetro da gleba financiada [36] | Custeio e investimento | Arquivo de coordenadas e mapa da gleba [37] |

---

## 5. Como a M3T trabalha — passo a passo

> Fluxo **genérico do mercado**, montado a partir do MTGIR, da IN 77/2013 e do Manual de Gestão da Certificação [2][4][6]. Confirmar com a M3T as etapas que de fato pratica [CONFIRMAR COM A M3T].

1. **Contato e finalidade.** Vender, dividir, inventariar, financiar, retificar ou regularizar? A finalidade define o produto (certificação SIGEF, retificação, usucapião, desmembramento urbano).
2. **Análise documental.** Matrícula ou transcrição do imóvel **e dos confrontantes**, títulos (escritura, formal de partilha, sentença), peças técnicas antigas, CCIR/SNCR, CAR e ITR. O MTGIR lista esses documentos entre o que o credenciado deve pesquisar e guardar [2]. Nesta fase o profissional também **consulta o SIGEF** para ver se há vizinhos já certificados e polígonos de assentamento, unidade de conservação ou terra indígena por perto [2][4].
3. **Conferência do SNCR.** CPF/CNPJ do detentor, código do cartório (CNS), número da matrícula e município precisam bater com o SNCR, ou o SIGEF recusa a submissão. Se não baterem, o proprietário atualiza pela Declaração para Cadastro Rural (DCR) antes do envio [7][38].
4. **Proposta e ART.** Escopo, produtos, prazo e condições. **Registro da ART** antes do início do serviço [ver ficha 01, fonte 1].
5. **Reconhecimento dos limites em campo, com os vizinhos.** O MTGIR diz que a identificação dos limites "deve ser feita in loco" e que "é fundamental a presença dos confrontantes ou de seus prepostos". Em caso de divergência, o profissional deve esclarecer de forma "pacífica e imparcial" e, se não houver acordo, interromper a identificação [2].
6. **Vizinhos já certificados.** Nos limites comuns com imóveis certificados, o profissional confere em campo e, havendo concordância, **adota as mesmas coordenadas e códigos** do vizinho, assumindo responsabilidade solidária por eles [2].
7. **Implantação de marcos** onde não há elemento físico na divisa, com plaqueta e código do vértice [2].
8. **Medição.** GNSS relativo (estático, rápido estático, RTK convencional ou em rede, como a RBMC-IP gratuita do IBGE), topografia clássica (estação total) sob mata ou junto a obstáculos, e, quando cabível, aerofotogrametria com drone, com avaliação de acurácia por pontos de checagem [2].
9. **Processamento e planilha ODS.** Coordenadas geodésicas em SIRGAS2000 com suas precisões, tipos de limite, confrontantes identificados pela **matrícula e pelo CNS do cartório** (e não pelo nome do vizinho) [2].
10. **Prévia no SIGEF.** O sistema gera peças prévias, sem certificar, para conferência [8].
11. **Envio e certificação.** O SIGEF analisa automaticamente consistência e sobreposição. Sem problemas, gera planta e memorial certificados; com sobreposição ou erro, emite relatório e não certifica [6].
12. **Tratamento de pendências** (se houver): análise de sobreposição, cancelamento fundamentado de certificação errada de vizinho, notificações com prazo de **30 dias** [4][6].
13. **Cartório.** O proprietário protocola requerimento com as peças certificadas para averbação na matrícula. É comum o cartório pedir ART e CCIR quitado [ver nota 02]. A declaração de respeito aos limites (art. 176, § 13) ou a anuência/notificação dos vizinhos depende do ato e do entendimento do registrador [21][23].
14. **Confirmação do registro no SIGEF.** O oficial de registro (ou o credenciado) informa ao INCRA que a certificação foi averbada; a parcela passa a "Certificada – Com Registro em Cartório Confirmado" [4]. Isso é pré-requisito para futuros desmembramentos [9].
15. **Atualização dos cadastros.** SNCR/CCIR, CAFIR/ITR e CAR com a área certificada [7][38][39] (CAR: prática recomendada [VERIFICAR]).
16. **Entrega e guarda.** Cópia dos arquivos ao cliente e guarda do material pelo credenciado [2].

**Como o cliente deve se preparar (lista para o site):**
- Certidão de **inteiro teor da matrícula** atualizada (e transcrições antigas, se houver).
- **CCIR** do ano, número do imóvel no **SNCR**, **NIRF/CAFIR** e último **ITR**; recibo do **CAR**.
- **Nome e contato dos vizinhos** e, se souber, a matrícula deles.
- Plantas, memoriais e levantamentos antigos; fotos de marcos existentes.
- Confirmar no SNCR se o **CPF/CNPJ do dono, a matrícula, o cartório e o município** estão corretos [7]. Esse é um dos motivos mais simples de recusa automática.
- Se for inventário, desmembramento ou venda: rascunho de como a área será dividida e quem fica com cada parte.
- **Combinar com os vizinhos** a presença no dia do reconhecimento dos limites [2].
- Não remover marcos antigos encontrados na divisa: eles podem já estar certificados com código de outro profissional [2].

**O que costuma aumentar prazo e custo (sem valores):**
- Área, perímetro e **número de vértices e confrontantes**.
- **Limites naturais sinuosos** (córregos, grotas, espigões) e mata fechada, que exigem adensamento de vértices e topografia clássica [2].
- **Vizinhos certificados com divergência** acima da tolerância, sobreposições e pedidos de cancelamento [2][4].
- **Documentação desatualizada** no cartório ou no SNCR [7].
- Conflito de divisa entre vizinhos [2].
- Marcos a implantar e deslocamento.
- Trâmites e emolumentos de cartório, que não dependem da empresa.

---

## 6. Tecnologia, equipamentos e precisão

> Valores do **INCRA e de fabricantes**, não da frota da M3T. No site, citar só equipamentos confirmados [CONFIRMAR COM A M3T].

### 6.1 O que o INCRA aceita para medir vértices (MTGIR 2ª ed.)
| Método | Quando o INCRA admite | Fonte |
|---|---|---|
| GNSS relativo estático, rápido estático, semicinemático, cinemático | Fase da onda portadora: **única observável aceita** para vértices de apoio e limites artificiais | [2] |
| GNSS relativo por código (pseudodistância) | **Só** para vértices em limites naturais | [2] |
| RTK convencional e **RTK em rede** (inclui o serviço gratuito RBMC-IP do IBGE), RTPPP | Previstos no manual | [2] |
| PPP (Posicionamento por Ponto Preciso) | Previsto no manual | [2] |
| Topografia clássica (estação livre, poligonação, irradiação, interseções) | Onde há obstrução ao GNSS | [2] |
| Geometria analítica (paralela, interseção de retas, projeção) | Gera vértice tipo V | [2] |
| **Aerofotogrametria (inclusive drone/RPA)**, laser scanner e radar aerotransportados, sensores orbitais | Vértices tipo V, com avaliação de acurácia por pontos de checagem segundo o PEC-PCD do Exército; exige habilitação no **Ministério da Defesa** e homologação da **ANAC** | [2] |

### 6.2 Precisões
| Item | Valor | Fonte |
|---|---|---|
| Limite artificial / natural / inacessível | 0,50 m / 3,00 m / 7,50 m | [2] |
| Tolerância entre credenciados | até 3 × a precisão do tipo de limite | [2] |
| Inclusão de vértice em parcela certificada | 0 a 0,5 m automática; 0,5 a 9,0 m mediante análise; acima de 9,0 m não permitida | [2] |
| GNSS RTK típico (fabricante) | cerca de 8 mm + 1 ppm (H) | ficha 01, fonte 31 |
| GNSS estático pós-processado típico (fabricante) | cerca de 2,5 mm + 0,5 ppm (H) | ficha 01, fonte 32 |
| GPS de navegação/celular | metros | ficha 01, fonte 35 |
| NBR 17047 (urbano) | precisão citada de 8 cm para vértice de parcela urbana | ficha 01, fonte 21 [VERIFICAR] |

**Leitura para o cliente:** o INCRA exige 50 cm numa cerca, mas os equipamentos geodésicos medem na casa do centímetro. A folga não é "desleixo permitido": serve para acomodar a materialização (a cerca, o muro) e garantir que dois profissionais diferentes encontrem o mesmo vértice dentro da tolerância [2].

### 6.3 Arquivos e formatos
- **Planilha eletrônica ODS** do SIGEF (modelo oficial, versão 1.4) e extensão para LibreOffice [1].
- Coordenadas de entrada em **UTM com duas casas decimais** ou **geodésicas com três casas no segundo**; o memorial certificado sai **só em coordenadas geodésicas** [10].
- Arquivos brutos GNSS em **RINEX e formato nativo**, relatórios de processamento e ajustamento, cadernetas, imagens e relatórios de aerolevantamento: guardados pelo credenciado, com cópia ao cliente [2].
- Para o cliente leigo: KMZ para ver no Google Earth (prática de mercado).

---

## 7. Entregáveis

### 7.1 Rural (certificação SIGEF)
| Item | Formato | Observação | Fonte |
|---|---|---|---|
| **Planta certificada** | PDF gerado pelo SIGEF | Gerada automaticamente a partir dos dados enviados | [4] |
| **Memorial descritivo certificado** | PDF gerado pelo SIGEF | Coordenadas geodésicas, códigos dos vértices, confrontantes por matrícula/CNS | [2][10] |
| Número/código da certificação e página da parcela no SIGEF | Online | Permite consulta pública | [19] |
| **ART** (ou TRT) | PDF | Específica para o serviço; desmembramento exige ART própria | [9] |
| Relatório técnico do levantamento | PDF | Métodos, precisões obtidas, equipamentos | ficha 01 (NBR 13133) |
| Monografias dos marcos implantados | PDF | Localização e código de cada marco | [2] |
| Cópia dos arquivos de campo e processamento | RINEX, relatórios | O MTGIR manda disponibilizar ao contratante | [2] |
| Planta em CAD e KMZ | DWG, KMZ | Prática de mercado | — |
| Requerimento para o cartório (modelo) | DOC/PDF | Prática de mercado; lista de documentos varia por cartório | [ver nota 02] |

### 7.2 Urbano
| Item | Quando | Fonte |
|---|---|---|
| Planta e memorial descritivo em **tabela de coordenadas** (NBR 17047) | Retificação, usucapião, desmembramento, unificação | [45] |
| Quadro de áreas e plantas dos lotes resultantes | Desmembramento / unificação | [49] |
| Cartas de anuência dos confrontantes ou dados para notificação | Retificação e usucapião | [26][43] |
| ART/RRT e firma reconhecida nas peças | Usucapião extrajudicial | [43] |
| Levantamento planialtimétrico cadastral georreferenciado e planta do perímetro com matrículas atingidas | Reurb | [44] |

**Validação pelo cliente:** a certificação pode ser conferida na consulta pública de parcelas do SIGEF [19] e a ART no Crea [ver ficha 01, fonte 1].

---

## 8. Base legal e normativa

| Norma | O que diz (resumo) | Status 2026 | Fonte | Verificado na fonte primária? |
|---|---|---|---|---|
| **Lei 6.015/1973, art. 176, §§ 3º, 4º e 5º** (incl. pela Lei 10.267/2001 e Lei 11.952/2009) | Identificação do imóvel rural por memorial georreferenciado ao SGB; INCRA certifica não sobreposição e conformidade técnica (§ 5º) | Vigente | [2][4] | **Sim** (transcrito nos manuais oficiais do INCRA) |
| Lei 6.015/1973, art. 176, § 3º (isenção) | Isenção de custos financeiros para imóveis cuja soma de áreas não exceda 4 módulos fiscais | Vigente; alcance discutido | [30][31] | Não |
| **Lei 13.838/2019** (art. 176, § 13) | Dispensa a anuência dos confrontantes, bastando a declaração do requerente de que respeitou limites e confrontações | Vigente; há divergência sobre aplicar à mera averbação | [21][22][23] | Não (trechos; Câmara) |
| Lei 6.015/1973, art. 213, II | Retificação administrativa; confrontante não signatário notificado para se manifestar em 15 dias; silêncio = anuência | Vigente (com alterações da Lei 14.382/2022) | [26] | Não |
| **Lei 14.382/2022** (SERP) | Modernizou o registro eletrônico e alterou dispositivos da Lei 6.015, inclusive o art. 213 e o condomínio de lotes | Vigente | [21][nota 03] | Não |
| **Decreto 4.449/2002** | Regulamenta a Lei 10.267; manual técnico (art. 9º); prazos (art. 10); isenção (art. 8º) | Vigente, alterado | [2][3] | Parcial (citado nas portarias do INCRA) |
| **Decreto 12.689/2025** | Unificou o prazo de exigência da certificação em 2029 para todos os imóveis | Vigente, **parcialmente suspenso** por liminar | [13][14] | Não (in.gov.br e planalto bloqueados) |
| **Liminar de 07/05/2026** (Ação Popular 1086967-47.2025.4.01.3700, 3ª Vara Federal Cível/MA) | Suspende o decreto para imóveis com prazos já vencidos (≥ 100 ou 101 ha); mantém 2029 para os menores | **Provisória**; sem decisão do TRF-1 encontrada até dez/2026 | [15][16][18] | Não |
| IRIB, NT CPRI 03/2025 e **NT 01/2026** | Orientação aos registradores: decreto só adia a certificação; registrador pode exigir georreferenciamento por segurança; após a liminar, aguardar CNJ e corregedorias | Orientação não vinculante | [16][17] | Não |
| **Portaria INCRA 2.502/2022 → MTGIR 2ª ed.** | Manual técnico vigente: definições, vértices, codificação, precisões, métodos, credenciamento, guarda de peças. Revogou as Portarias 629, 994 e 2.464/2022 | **Vigente desde 30/12/2022** | [2][3] | **Sim** (íntegra) |
| Portaria INCRA 486/2013 (NTGIR 3ª ed. + manuais) | Conjunto normativo de 2013 | Substituído na prática pelo MTGIR [VERIFICAR revogação formal da NTGIR] | [12][8] | Parcial |
| **IN INCRA 77/2013** | Procedimento de certificação via SIGEF; análise automática; sobreposição com certificada não cabe "análise", só cancelamento fundamentado | Vigente | [6] | **Sim** (íntegra) |
| **Portaria INCRA 3/2023 → Manual para Gestão da Certificação 2ª ed.** | Desmembramento, remembramento, atualização, cancelamento, retificação, registro, sobreposição, sanções ao credenciado | Vigente | [4][5] | **Sim** (íntegra) |
| Ofício Circular INCRA 1237/2022 | Requisitos e deferimento automático do desmembramento no SIGEF | Vigente | [9] | **Sim** |
| Validações SNCR no SIGEF | CPF/CNPJ, CNS, matrícula e município conferidos com o SNCR; "posse por simples ocupação" não certifica | Vigente | [7] | **Sim** |
| Nota Técnica INCRA 3448/2021 | Usucapião: certificação só após mandado de registro ou Certidão de Qualificação Registral Positiva | Vigente | [8] | **Sim** |
| Atualização SIGEF de jul/2026 (e Ofício Circular 814/2026) | Cancelamento automático quando cumpridos requisitos; indeferimento automático em certas sobreposições | Vigente | [1][20] | Não (notícia por trechos; PDF não baixado) |
| **Provimento CNJ 149/2023** (Código Nacional de Normas), art. 401 | Usucapião extrajudicial: planta e memorial com ART/RRT e firma reconhecida | Vigente | [43] | Não |
| **Provimento CNJ 195/2025** (art. 440-AX) | Retificação de área; dispensa de anuência no rural se confrontante e nova descrição estiverem certificados pelo INCRA (§ 3º, I) | Vigente; interpretação em debate | [24] | Não |
| **TJMG, Prov. Conjunto 93/2020**, arts. 1.025 a 1.031; art. 1.029; art. 982 | Georreferenciamento e certificação; nova certificação após desmembramento; parcelamento rural para fins urbanos | Vigente com alterações | [27][28] | Não |
| **TJMG, Prov. Conjunto 142/2025** | Revisão ampla do Código de Normas (publicado em 29/01/2025); trecho sobre escritura sem georreferenciamento com advertência | Vigente | [29] | Não [VERIFICAR o trecho] |
| IE INCRA 20/1980 | Módulo fiscal por município (Mantena: 30 ha) | Vigente | [32] | Não |
| **IE INCRA 5/2022** | FMP por Região Geográfica Imediata | Vigente | [34][35] | Não |
| **Res. CMN 4.427/2015** (MCR) | Coordenadas geodésicas do perímetro da gleba financiada registradas no SICOR | Vigente com alterações [VERIFICAR texto atual do MCR] | [36][37] | Não |
| Lei 12.651/2012 (Código Florestal) – CAR | Cadastro ambiental autodeclaratório | Vigente | [33] | Não |
| Decreto 11.208/2022; LC 214/2025 | SINTER e CIB (código único do imóvel) | Em implantação gradual | [40][41][42] | Não |
| **Lei 13.465/2017, art. 35, I** | Reurb: levantamento planialtimétrico cadastral georreferenciado com ART/RRT | Vigente | [44] | Não |
| **ABNT NBR 17047:2022** | Levantamento cadastral territorial para registro público | Vigente | [45] | Não (norma paga; artigos técnicos) |
| **Portaria MDR 3.242/2022** | Diretrizes do CTM | Vigente | [46] | Não |
| **ABNT NBR 14166:2022** | Rede de referência cadastral municipal | Vigente | [47] | Não |
| Lei 6.766/1979, art. 4º, II | Lote urbano mínimo de 125 m² e frente de 5 m, salvo lei local mais exigente | Vigente | [48] | Não |
| CPC, arts. 569 a 598 | Ações de demarcação e divisão; perícia | Vigente | [52] | Não |
| Código Penal, art. 161 | Suprimir ou deslocar marco de divisa para se apropriar de imóvel alheio | Vigente | [53] | Não |

---

## 9. Argumentos de venda e diferenciais

### 9.1 O que o cliente ganha (com base em fonte)
1. **Negócio que registra.** A certificação é condição para averbar venda, partilha, desmembramento e remembramento nos casos e prazos legais [13][16][21]. Sem ela, a escritura pode até ser lavrada, mas o registro trava [29].
2. **Limite que não se perde.** Vértice com código único nacional e marco com plaqueta permitem que qualquer profissional reencontre a divisa no futuro [2].
3. **Proteção contra sobreposição.** A certificação existe "para garantir a inexistência de multiplicidade de títulos referentes à mesma área", "inibindo a grilagem de terras" [4]. Quem certifica primeiro fixa a divisa no cadastro: o vizinho que vier depois terá de adotar as mesmas coordenadas se estiverem corretas [2].
4. **Divisão de herança mais simples depois.** Desmembrar uma parcela já certificada e registrada pode ter **deferimento automático** no SIGEF [9].
5. **Crédito e cadastros coerentes.** O perímetro preciso serve ao SICOR, ao CCIR/SNCR e ao CAR [7][36][38].
6. **Pequeno produtor sem taxa de certificação.** A lei isenta de custos financeiros da certificação os imóveis de até 4 módulos fiscais (até 120 ha em Mantena, se o módulo de 30 ha for confirmado) [30][31][32]. **Atenção na copy:** o serviço técnico do levantamento continua sendo contratado; não prometer "georreferenciamento grátis".

### 9.2 Riscos de contratar mal (cenários descritos pelas próprias normas)
- **Certificação recusada por sobreposição.** "Se forem constatadas sobreposições ou outras inconsistências, a certificação não será emitida" [6]. Se a sobreposição for com outra parcela do SIGEF, "não caberá análise": é preciso pedir o **cancelamento fundamentado** da certificação do vizinho, com notificação do proprietário dele [6]. Isso atrasa o negócio.
- **Certificação cancelada depois.** Divergência acima da tolerância entre vértices obriga ao cancelamento da certificação [2]. Em usucapião, certificação feita antes da hora é cancelada em auditoria [8].
- **Sobreposição com área pública ou protegida.** Assentamentos, territórios quilombolas, unidades de conservação e terras indígenas geram análise pelo INCRA, ICMBio ou FUNAI, e a certificação só sai após o deferimento de todos os órgãos [4]. Há relatos de demora e prejuízo nesses casos (artigo de opinião) [54].
- **Litígio de propriedade.** Em sobreposição com indício de disputa de domínio, o INCRA "não é a esfera competente" e manda as partes à Justiça, sobrestando o pedido [4].
- **Medir a cerca em vez do título.** O MTGIR exige seguir o título quando o limite de respeito diverge [2]. Erro aqui transfere área de um vizinho para outro no papel.
- **Profissional sem credenciamento ou com sanção.** Só credenciado requer certificação; o INCRA pode suspender e descredenciar profissionais [2][4].
- **Dados do SNCR errados.** Recusa automática da submissão [7].
- **Arquivos não entregues.** Sem os dados brutos, o próximo profissional precisa medir tudo de novo. O MTGIR manda entregar cópia ao contratante [2].
- **"GPS de mão" ou imagem de satélite sem controle.** Pseudodistância só vale para limites naturais e imagem só com avaliação de acurácia e habilitação [2].
- **Responsabilidade civil e criminal.** O credenciado declara no SIGEF que respeitou os direitos dos confrontantes e assume responsabilidade civil e criminal pelos dados [11], e responde por prejuízos a terceiros [6].

> **Casos reais:** não foi encontrada, nesta pesquisa, reportagem ou decisão com caso concreto verificável de prejuízo por georreferenciamento malfeito [VERIFICAR]. Se a M3T tiver casos próprios (sem dados sigilosos), eles valem mais que qualquer exemplo genérico [CONFIRMAR COM A M3T].

### 9.3 Diferenciais da M3T (só publicar após confirmação)
- Responsável técnico **credenciado no INCRA**, possivelmente desde antes de 2013, se "GIX" for o código de credenciado de três caracteres [2] [CONFIRMAR COM A M3T].
- Marcos próprios com código ("M3T – GIX – M 0208") como prova visível de método [CONFIRMAR COM A M3T].
- Atuação rural e urbana com o mesmo time: certificação SIGEF, retificação, usucapião, desmembramento, Reurb [CONFIRMAR COM A M3T].
- Clientes institucionais exibidos (COPASA, CEMIG, CSN, TJMG, Toledo Mineração, Ster Engenharia, Ello Ambiental, Imobiliária São Bernardo; Fundação Renova como cliente histórico, extinta em 2025). Usar como "empresas e instituições atendidas" (logos autorizados em 10/12/2026), sem afirmar que contrataram georreferenciamento [CONFIRMAR COM A M3T].
- Localização na divisa MG–ES [CONFIRMAR COM A M3T se atua e tem registro profissional também no ES].
- Uso de drone com habilitação no Ministério da Defesa e ANAC para apoio ao georreferenciamento [2] [CONFIRMAR COM A M3T].

> **Ética na publicidade.** Evitar superlativos ("o mais preciso"), garantia de prazo de certificação ou cartório e promessa de resultado em sobreposição ou conflito com vizinho.

---

## 10. Perguntas frequentes

**1. O que é georreferenciamento de imóvel rural?**
É a medição dos cantos da divisa do imóvel com equipamentos geodésicos, ligada ao sistema oficial do Brasil. Os dados vão ao SIGEF, o sistema do INCRA, que confere se a área não se sobrepõe a nenhuma outra e emite planta e memorial certificados para o cartório [2][6].

**2. Meu imóvel rural precisa ser georreferenciado agora?**
Depende do tamanho e do que você vai fazer. Em dezembro de 2026, imóveis com cerca de 100 hectares ou mais precisam da certificação para venda, partilha, desmembramento ou remembramento, por causa de uma decisão judicial de maio de 2026. Para os menores, o prazo está em 2029 pelo Decreto 12.689/2025. A situação é provisória e pode mudar [13][16][18]. O cartório também pode exigir antes, se a descrição da matrícula for insegura [17].

**3. Preciso da assinatura dos vizinhos?**
Na certificação do INCRA, não. A lei (art. 176, § 13, incluído pela Lei 13.838/2019) dispensa a anuência dos confrontantes nos atos de desmembramento, parcelamento, remembramento e transferência, bastando a sua declaração de que respeitou os limites [21]. Alguns cartórios ainda pedem a anuência em certos casos, e na retificação de área os vizinhos assinam ou são notificados [23][24][26]. Na medição em campo, a presença dos vizinhos é fundamental [2].

**4. É de graça para pequeno produtor?**
A lei isenta os imóveis de até 4 módulos fiscais (cerca de 120 ha em Mantena) dos custos financeiros da **certificação** [30][31][32]. O serviço técnico de medição é contratado com o profissional.

**5. O que é sobreposição e por que ela trava a certificação?**
É quando a área medida "invade", no mapa, outra área já cadastrada. O SIGEF não certifica com sobreposição [6]. Se o erro for do vizinho já certificado, o profissional pede o cancelamento fundamentado da certificação dele; se for com assentamento, unidade de conservação ou terra indígena, o órgão responsável analisa [4][6].

**6. A certificação do INCRA prova que a terra é minha?**
Não. Ela atesta só que a poligonal não se sobrepõe a outra e que o memorial cumpre as regras técnicas. Quem prova a propriedade é a matrícula no cartório [4][25].

**7. Posso dividir minha terra entre os filhos?**
Sim, respeitando a fração mínima de parcelamento do município (2 ha na região de Mantena, segundo fonte a confirmar) [34][35]. Cada parte precisa ser georreferenciada; se o imóvel já for certificado e registrado, o desmembramento no SIGEF pode ser automático [9].

**8. Quais documentos preciso separar?**
Matrícula atualizada, CCIR, número no SNCR, ITR/NIRF, CAR, escrituras e plantas antigas, e nome e contato dos vizinhos. Confira se o seu CPF, a matrícula, o cartório e o município estão certos no cadastro do INCRA (SNCR): dados errados fazem o SIGEF recusar o envio [7].

**9. Quanto tempo demora?**
Depende da área, do relevo, do número de vizinhos, da documentação e de eventuais sobreposições. Sem pendências, a análise do SIGEF é automática [6]. Os prazos do cartório não dependem da empresa. O prazo do serviço é informado no orçamento. [CONFIRMAR COM A M3T prazos típicos]

**10. Meu imóvel é urbano. Também precisa de georreferenciamento?**
Não há obrigação geral, mas o levantamento georreferenciado é usado para retificar a área da matrícula, desmembrar ou unificar lotes, fazer usucapião e regularizar bairros (Reurb) [26][43][44][45].

**11. A área da minha escritura não bate com a realidade. O que faço?**
Peça a retificação de área no Cartório de Registro de Imóveis, com planta e memorial de profissional habilitado. Os vizinhos assinam ou são notificados e têm 15 dias para se manifestar; o silêncio vale como concordância [26].

**12. Tenho usucapião em andamento. Preciso certificar no INCRA já?**
Não. Durante o processo basta a planta georreferenciada (prévia do SIGEF). A certificação só é feita no final, com o mandado de registro (judicial) ou a certidão de qualificação registral positiva do cartório (extrajudicial) [8].

**13. O banco pediu "georreferenciamento" para o crédito rural. É a mesma coisa?**
Nem sempre. As normas do crédito rural exigem as coordenadas do perímetro da área financiada para o sistema do Banco Central (SICOR) [36]. Para usar o imóvel como garantia, o banco pode pedir a matrícula regular e, nos casos legais, a certificação. Confirme com o seu banco o que ele exige [VERIFICAR].

**14. Tem um marco de concreto com código na minha divisa. Posso tirar?**
Não. Ele é um vértice com código único e pode estar certificado no INCRA, servindo para você e para o vizinho [2]. Remover ou deslocar marco de divisa para se apropriar de área alheia é crime (Código Penal, art. 161) [53].

---

## 11. SEO

> Volumes de busca **não medidos**. Validar no Google Keyword Planner ou no Search Console.

**Palavra-chave principal:** georreferenciamento em Mantena (variações: georreferenciamento Mantena MG; georreferenciamento rural Mantena)

**Secundárias:** georreferenciamento de imóvel rural; certificação SIGEF; georreferenciamento INCRA; certificação INCRA; desmembramento de imóvel rural; retificação de área; usucapião rural; georreferenciamento urbano; memorial descritivo georreferenciado; CCIR.

**Cauda longa (por intenção):**
- Local: "georreferenciamento Barra de São Francisco ES", "georreferenciamento Mantenópolis", "georreferenciamento Central de Minas", "georreferenciamento Mendes Pimentel", "georreferenciamento Ecoporanga", "agrimensor credenciado INCRA Vale do Rio Doce", "georreferenciamento noroeste do ES".
- Transacional: "orçamento georreferenciamento rural", "profissional credenciado INCRA perto de mim", "certificação SIGEF para venda de fazenda", "georreferenciamento para inventário".
- Informacional (blog): "georreferenciamento prazo 2029", "liminar georreferenciamento 100 hectares", "o que é sobreposição no SIGEF", "preciso da assinatura do vizinho no georreferenciamento", "georreferenciamento é gratuito até 4 módulos fiscais", "fração mínima de parcelamento Mantena", "o que significa o código do marco do INCRA", "diferença entre CAR e georreferenciamento", "SNCR desatualizado SIGEF", "usucapião rural certificação INCRA".

**Title tag (≤ 60 caracteres):** `Georreferenciamento Rural e Urbano em Mantena-MG | M3T` (54)
Alternativa: `Certificação SIGEF/INCRA e Georreferenciamento | M3T`

**Meta description (≤ 155 caracteres):**
`Georreferenciamento rural com certificação SIGEF/INCRA, desmembramento, retificação de área e usucapião. M3T, antiga Mensur, Mantena-MG. Peça orçamento.` (152)

**URL:** `/servicos/georreferenciamento` (principal). Subpáginas possíveis: `/servicos/georreferenciamento/rural-sigef`, `/servicos/georreferenciamento/urbano`. Posts: `/blog/georreferenciamento-prazo-2029-liminar`, `/blog/sobreposicao-sigef`, `/blog/codigo-do-marco-incra`, `/blog/georreferenciamento-gratuito-4-modulos`.

**Estrutura de headings sugerida:**
- H1: Georreferenciamento rural e urbano: seu imóvel no mapa oficial, pronto para o cartório
- H2: O que é georreferenciamento e certificação no INCRA
- H2: Quem precisa e quando (prazos atualizados) — com "Atualizado em" visível
  - H3: Imóveis rurais acima de 100 ha
  - H3: Imóveis rurais menores
  - H3: Imóveis urbanos
- H2: Serviços: certificação SIGEF, desmembramento, retificação, usucapião, Reurb
- H2: Como funciona, passo a passo
- H2: Como se preparar (documentos)
- H2: Precisão e tecnologia
- H2: O que você recebe
- H2: Perguntas frequentes (`FAQPage`)
- H2: Solicite seu orçamento

**Dados estruturados:** `Service` (serviceType "Georreferenciamento de imóveis rurais e urbanos"), `FAQPage`, `BreadcrumbList`. Incluir `dateModified`, porque o tema muda com decisões judiciais.

**Atenção editorial:** esta página precisa de revisão sempre que houver novidade sobre a liminar ou o Decreto 12.689/2025. Texto desatualizado sobre prazo é o maior risco de credibilidade.

---

## 12. Conteúdo extra interessante

### 12.1 Curiosidades com fonte
- **Cada canto da sua cerca tem "CPF".** O código do vértice é único no Brasil inteiro: não pode haver dois vértices com o mesmo código, nem em imóveis diferentes [2].
- **Marcos de três letras são "da velha guarda".** Antes do SIGEF (2013), o código do profissional tinha três caracteres; hoje tem quatro [2]. Um marco como "GIX" conta a história de quem mede terra há mais de uma década [CONFIRMAR COM A M3T].
- **O INCRA ensina a fazer o marco.** Concreto 1:3:4, 8 × 12 × 60 cm, com plaqueta no topo, ou ferro galvanizado com "espinha de peixe" contra arrancamento [2].
- **O vizinho não é a pessoa, é o imóvel.** No memorial, o confrontante é identificado pela matrícula e pelo código do cartório, e não pelo nome do dono [2].
- **Primeiro a certificar fixa a divisa.** O vizinho que certificar depois deve adotar as coordenadas já certificadas se estiverem dentro da tolerância [2].
- **"Limite de respeito" não é limite legal.** A cerca que todos respeitam há anos pode não ser a divisa do título [2].
- **SIGEF faz 13 anos.** Entrou em produção em 23/11/2013 [10].
- **Drone vale, com regras.** O INCRA aceita aerofotogrametria por drone para vértices, com controle de acurácia e habilitação no Ministério da Defesa e na ANAC [2]. Bom gancho com o Serviço 3.
- **Altitude não entra na precisão.** O INCRA mede a precisão só na horizontal [2].
- **O SIGEF confere seu cadastro.** Desde a validação SNCR, um CPF ou matrícula errados no cadastro do INCRA barram a certificação [7].
- **Em 2026, o CCIR foi só pela internet**, a partir de 19/05/2026 [38].

### 12.2 Ideias de posts e carrosséis
1. **"Georreferenciamento em 2026: quem precisa agora e quem tem até 2029"** (com data de atualização) [13][16].
2. **"O que significa o código no marco da sua divisa"** (GIX-M-0208 explicado) [2].
3. **"5 motivos para o SIGEF recusar sua certificação"** (sobreposição, SNCR errado, posse por ocupação, divergência com vizinho, erro técnico) [4][6][7].
4. **"Vizinho precisa assinar? O que mudou com a Lei 13.838/2019"** [21][23].
5. **"Cerca × título: por que a divisa 'de sempre' pode estar errada"** [2].
6. **"Pequeno produtor: o que é gratuito e o que não é"** [30][31].
7. **"Dividir a fazenda entre os filhos: FMP, desmembramento e SIGEF"** [9][34].
8. **"Usucapião rural: quando certificar no INCRA"** [8].
9. **"Crédito rural e o mapa da lavoura: o que o banco pede"** [36].
10. **"Córrego, grota e espigão: como se mede divisa natural"** (vocabulário do MTGIR, com fotos da região) [2].
11. **"Checklist: documentos para georreferenciar"** (seção 5).
12. **Reels**: implantação de marco com plaqueta, reconhecimento de divisa com vizinhos, tela do SIGEF com parcela certificada (sem dados pessoais).

### 12.3 Dados para uso interno (não publicar como preço da M3T)
- O INCRA tem portaria de 2025 com tabela de preços referenciais para serviços de georreferenciamento que ele mesmo contrata [31]. Não foi lida. **Não usar no site.**
- O IRIB comenta que o número de módulos fiscais de um imóvel seria calculado sobre a área aproveitável [31]. Confirmar antes de usar na FAQ da gratuidade [VERIFICAR].

---

## 13. Pendências a confirmar com a M3T

1. **Credenciamento no INCRA**: nome do profissional credenciado, código de credenciado, desde quando. **"GIX" é esse código?** Grafia exata (I ou 1).
2. **"M 0208"**: é o 208º marco do credenciado? Os marcos com a marca M3T são todos vértices certificados no SIGEF?
3. **Responsável técnico**: título, registro no CREA-MG ou CRT, e visto no ES se atua lá.
4. **Volume de experiência publicável**: número de imóveis ou hectares certificados (só se a M3T quiser e puder comprovar).
5. **Serviços urbanos oferecidos**: retificação, desmembramento/unificação, usucapião, Reurb, CTM.
6. **Equipamentos** (GNSS, estação total, drone) e se usa RBMC-IP, base própria ou PPP. Drone: habilitação no Ministério da Defesa e registro na ANAC.
7. **Prazos típicos** e se aceita publicá-los (decisão do dono: não prometer prazo sem confirmação).
8. **Cartórios e comarcas** com que trabalha (Mantena, Barra de São Francisco etc.) e exigências locais típicas para averbação.
9. **Cases** publicáveis: sobreposição resolvida, inventário destravado, desmembramento familiar (sem dados pessoais).
10. ~~Autorização de uso das marcas~~: **resolvido** (logos autorizados pelo dono do projeto em 10/12/2026). Resta saber quais clientes contrataram georreferenciamento e se isso pode ser dito.
11. **Atuação em perícia** (demarcatória, divisória, usucapião) e como descrever.
12. **Fotos reais**: marcos com plaqueta, equipe em campo, receptor GNSS.

**Pendências de pesquisa (não dependem da M3T):**
- Ler o **Decreto 12.689/2025** no DOU/Planalto e fixar a data (21/10 ou 21/11/2029).
- Checar o **andamento da Ação Popular 1086967-47.2025.4.01.3700** (sentença, agravo no TRF-1) e eventual provimento do CNJ ou da CGJ-MG.
- Confirmar se a **NTGIR 3ª ed.** foi formalmente revogada pelo MTGIR.
- Ler o **Ofício Circular INCRA 814/2026** (cancelamento) no SIGEF.
- Confirmar **módulo fiscal** de Mantena e vizinhos (MG e ES) e a **FMP** da RGI de Mantena na consulta oficial do INCRA.
- Conferir no PDF oficial do **Prov. Conjunto 142/2025** o trecho sobre escritura sem georreferenciamento e o artigo atual do Código de Normas MG.
- Conferir o texto vigente do **MCR** (Res. CMN 4.427/2015 e alterações) sobre coordenadas da gleba.
- Medir volumes de busca.

---

## Fontes

> Acesso em **10/12/2026**, salvo indicação. "Íntegra" = documento lido por completo nesta sessão. "Trecho" = resumo de busca ou citação herdada das notas de 09/12/2026 ("herdada").

1. INCRA — SIGEF, página inicial e menu "Documentos" (lista de normas vigentes, incl. Ofício Circular 814/2026). https://sigef.incra.gov.br/ — **íntegra**.
2. INCRA — Manual Técnico para Georreferenciamento de Imóveis Rurais (MTGIR), 2ª ed., 2022. https://sigef.incra.gov.br/static/documentos/manual_geo_imoveis.pdf — **íntegra** (PDF).
3. INCRA — Portaria nº 2.502, de 22/12/2022 (DOU 23/12/2022), aprova o MTGIR 2ª ed. https://sigef.incra.gov.br/static/documentos/portaria_205.pdf — **íntegra**.
4. INCRA — Manual para Gestão da Certificação, 2ª ed., 2023. https://sigef.incra.gov.br/static/documentos/manual_gestao_certif_v2.pdf — **íntegra** (seções-chave lidas).
5. INCRA — Portaria nº 3, de 24/08/2023, aprova o Manual para Gestão da Certificação 2ª ed. https://sigef.incra.gov.br/static/documentos/portaria_03_2023.pdf — **íntegra**.
6. INCRA — Instrução Normativa nº 77, de 23/08/2013. https://sigef.incra.gov.br/static/documentos/in_77.pdf — **íntegra**.
7. INCRA/CNC — Validações SNCR no SIGEF. https://sigef.incra.gov.br/static/documentos/Validacoes_SNCR.pdf — **íntegra**.
8. INCRA — Nota Técnica nº 3448/2021 (usucapião judicial e extrajudicial no SIGEF). https://sigef.incra.gov.br/static/documentos/orientacoes_usocapiao_nt_3448_2021.pdf — **íntegra**.
9. INCRA — Ofício Circular nº 1237/2022 (desmembramento/parcelamento no SIGEF). https://sigef.incra.gov.br/static/documentos/req_desm_oc_1237_2022.pdf — **íntegra**.
10. INCRA — SIGEF, Perguntas Frequentes e comunicados. https://sigef.incra.gov.br/sobre/faq/ — **íntegra**.
11. INCRA — SIGEF, "Entenda o processo" (termo de responsabilidade da submissão). https://sigef.incra.gov.br/sobre/processo/ — **íntegra**.
12. INCRA — Portaria nº 486/2013 (NTGIR 3ª ed.). https://sigef.incra.gov.br/static/documentos/portaria_486.pdf — trecho (herdada).
13. MDA — "Governo do Brasil amplia prazo para georreferenciamento obrigatório até 2029" (out/2025). https://www.gov.br/mda/pt-br/noticias/2025/10/governo-do-brasil-amplia-prazo-para-georeferenciamento-obrigatorio-ate-2029 — trecho (gov.br bloqueado).
14. Mattos Filho — Prorrogado o georreferenciamento de imóveis rurais. https://www.mattosfilho.com.br/unico/prorrogado-georreferenciamento-imoveis-rurais/ — trecho (herdada). Complemento: AllFarm, prazos e Decreto 12.689/2025. https://allfarm.com.br/blog/prazos-do-georreferenciamento-obrigatorio-das-etapas-por-tamanho-ao-decreto-12-689-2025 — trecho.
15. Migalhas — "Juiz restringe efeitos de decreto sobre georreferenciamento rural". https://www.migalhas.com.br/quentes/455965/juiz-restringe-efeitos-de-decreto-sobre-georreferenciamento-rural — trecho.
16. Registro de Imóveis do Brasil / ANOREG-BR — "Nota Técnica orienta registradores sobre georreferenciamento" (NT IRIB 01/2026). https://www.registrodeimoveis.org.br/nota-tecnica-orienta-registradores-sobre-georreferenciamento ; https://www.anoreg.org.br/site/nota-tecnica-orienta-registradores-sobre-georreferenciamento/ — trecho.
17. IRIB — Nota Técnica CPRI-IRIB nº 03/2025 e notícia "IRIB esclarece novas regras". https://www.irib.org.br/app/webroot/files/downloads/files/NT%20CPRI-IRIB%20n_%2003-2025%20(Georreferenciamento)-Assinado.pdf ; https://www.irib.org.br/irib-esclarece-novas-regras-para-georreferenciamento-de-imoveis-rurais-apos-decreto-no-12-689-2025/ — trecho.
18. FIUS Advogados — "Liminar reacende debate sobre georreferenciamento". https://www.fius.com.br/liminar-reacende-debate-sobre-georreferenciamento-de-imoveis-rurais/ ; Rolim Advogados (orientações IRIB, > 100 ha). https://www.rolim.com/conteudo/georreferenciamento-rural-irib-publica-orientacoes-sobre-novas-exigencias-de-certificacao-para-imoveis-acima-de-100-hectares/ — trecho.
19. gov.br — Serviços "Consultar profissional credenciado para certificar o imóvel rural" e "Consultar parcelas certificadas". https://www.gov.br/pt-br/servicos/consultar-profissional-credenciado-para-certificar-o-imovel-rural ; https://www.gov.br/pt-br/servicos/consultar-parcelas-certificadas — trecho (gov.br bloqueado).
20. INCRA — "Atualização do Sigef automatiza cancelamento de certificações e altera fluxo de requerimentos" (06/07/2026). https://www.gov.br/incra/pt-br/assuntos/noticias/atualizacao-do-sigef-automatiza-cancelamento-de-certificacoes-e-altera-fluxo-de-requerimentos ; reproduções: IRIB https://www.irib.org.br/cancelamento-de-certificacoes-de-georreferenciamento-de-imoveis-rurais-no-sigef-tem-novo-fluxo-de-validacao/ ; Portal DORI (14/07/2026) https://portaldori.com.br/2026/07/14/atualizacao-do-sigef-automatiza-cancelamento-de-certificacoes-e-altera-fluxo-de-requerimentos/ — trecho.
21. Câmara dos Deputados — Lei nº 13.838, de 04/06/2019 (publicação original). https://www2.camara.leg.br/legin/fed/lei/2019/lei-13838-4-junho-2019-788248-publicacaooriginal-158073-pl.html ; Lei 14.382/2022 (norma atualizada) https://www2.camara.leg.br/legin/fed/lei/2022/lei-14382-27-junho-2022-792893-normaatualizada-pl.html — trecho.
22. Machado Meyer — "Anuência dos confrontantes no georreferenciamento rural é dispensada". https://www.machadomeyer.com.br/pt/imprensa-ij/anuencia-dos-confrontantes-no-georreferenciamento-rural-e-dispensada — trecho.
23. CNB/SP — "Georreferenciamento para imóveis rurais a partir de 25 hectares" (Gruppi e Sanchez, 2023). https://cnbsp.org.br/2023/11/23/artigo-georreferenciamento-para-imoveis-rurais-a-partir-de-25-hectares-por-bruno-drumond-gruppi-e-rodrigo-elian-sanchez/ — trecho.
24. Migalhas — Coluna "Retificação de área e o Provimento CNJ 195/25" (Jean Mallmann, partes 1 a 6, 2025). https://www.migalhas.com.br/coluna/migalhas-notariais-e-registrais/440481/retificacao-de-area-e-provimento-cnj-195-25--anuencia-do-confrontante ; Provimento CNJ 195/2025 (DJe CNJ) https://sintse.tse.jus.br/documentos/2025/Jun/4/diario-da-justica-eletronico-cnj/provimento-no-195-de-3-de-junho-de-2025-altera-o-codigo-nacional-de-normas-da-corregedoria-naciona — trecho.
25. Anoreg/RS — "Legitimação registral, georreferenciamento..." (fev/2026). https://anoregrs.org.br/2026/02/20/legitimacao-registral-georreferenciamento-a-novilingua-digital-a-ia-agentica-e-a-nova-ordem-registral/ — trecho (herdada).
26. LegJur — Lei 6.015/1973, art. 213. https://www.legjur.com/legislacao/art/lei_00060151973-213 ; Amadeus & Santos, retificação. https://amadeusesantos.com.br/retificacao-de-area-como-corrigir/ — trecho (herdada).
27. Registro de Imóveis Online — Normas MG, georreferenciamento e certificação (Prov. Conjunto 93/2020, arts. 1.025–1.031). https://registrodeimoveisonline.com.br/normas/mg/georreferenciamento-e-certificacao-do-incra/ ; LegJur art. 982 https://www.legjur.com/legislacao/art/provc_cgj_mg18102020mg00000932-982 — trecho (herdada).
28. RIB/MG — Nota Técnica 04/2025. https://ribmg.org.br/wp-content/uploads/2025/10/Nota_Tecnica_2025_04.pdf — trecho (herdada).
29. TJMG/CORI-MG — Provimento Conjunto nº 142/2025. https://corimg.org/wp-content/uploads/2025/01/Provimento-Conjunto-no-142-2025.pdf ; https://www8.tjmg.jus.br/institucional/at/pdf/vc01422025.pdf ; CNB/MG (versão final) https://cnbmg.org.br/wp-content/uploads/2025/01/Prov-142-2025-versao-final.pdf — trecho.
30. Conjur — "Georreferenciamento: novo prazo para 2029 gera alívio e controvérsia" (27/10/2025). https://www.conjur.com.br/2025-out-27/georreferenciamento-novo-prazo-para-2029-gera-alivio-e-controversia/ — trecho (herdada).
31. IRIB — Boletim n. 1705 (isenção até 4 módulos fiscais) https://www.irib.org.br/?p=66563 ; INCRA, Portaria 12/2025 (preços referenciais) https://www.gov.br/incra/pt-br/assuntos/governanca-fundiaria/portaria_12_2025_geo.pdf — trecho.
32. ResearchGate — "Variação geográfica do tamanho dos módulos fiscais no Brasil" (tabela IE INCRA 20/1980). https://www.researchgate.net/publication/280311279_Variacao_geografica_do_tamanho_dos_modulos_fiscais_no_Brasil — trecho (herdada).
33. Embrapa — Módulo fiscal (Código Florestal). https://www.embrapa.br/en/codigo-florestal/area-de-reserva-legal-arl/modulo-fiscal — trecho (herdada).
34. DOU — Instrução Especial INCRA nº 5, de 29/07/2022 (FMP). https://portal.in.gov.br/web/dou/-/instrucao-especial-n-5-de-29-de-julho-de-2022-418986404 — trecho (herdada).
35. JusDecisum — Tabela de FMP por RGI (Mantena, 2 ha). https://jusdecisum.com.br/incra-fixa-indices-e-parametros-para-calculo-do-modulo-rural/ — trecho (herdada).
36. Banco Central — Resolução CMN nº 4.427/2015. https://www.bcb.gov.br/pre/normativos/res/2015/pdf/res_4427_v1_O.pdf — trecho (bcb.gov.br bloqueado).
37. Banco Central — Manual de Dados Complementares do SICOR (tabela de glebas). https://www.bcb.gov.br/htms/sicor/manualDadosComplementaresSicor_V9.pdf — trecho.
38. CNA — "Emissão do CCIR 2026 começa nesta terça-feira (19)". https://cnabrasil.org.br/noticias/emissao-do-ccir-2026-comeca-nesta-terca-feira-19 ; CRC-MS https://crcms.org.br/ccir-2026-emissao-estara-disponivel-a-partir-de-19-05-exclusivamente-via-internet/ — trecho.
39. Aegro — CAFIR e CNIR (2026). https://aegro.com.br/blog/cafir/ — trecho (herdada).
40. Câmara — Decreto nº 11.208/2022 (SINTER/CIB). https://www2.camara.leg.br/legin/fed/decret/2022/decreto-11208-26-setembro-2022-793250-publicacaooriginal-166122-pe.html — trecho (herdada).
41. CNM — Nota Técnica 05/2025, SINTER e CIB. https://cnm.org.br/storage/biblioteca/2025/Notas_Tecnicas/20250808_NT_FIN_orientacoes_municipios_sinter_CIB.pdf — trecho (herdada).
42. CBIC — "Reforma tributária: entenda o CIB". https://cbic.org.br/reforma-tributaria-entenda-o-cadastro-imobiliario-brasileiro-cib-e-os-impactos-para-a-construcao/ ; gov.br "Integrar ao SINTER" https://www.gov.br/pt-br/servicos/integrar-ao-sinter — trecho.
43. LegJur — Provimento CNJ 149/2023, art. 401. https://www.legjur.com/legislacao/art/out_2026020900001492023-401 — trecho (herdada).
44. UrbBrasil — "O art. 35 e as obrigações da regularização fundiária" (Lei 13.465/2017). https://urbbrasil.com.br/o-art-35-e-as-obrigacoes-da-regularizacao-fundiaria/ — trecho (herdada).
45. IFSC/COBRAC — Lino (2022), "Análise da NBR 17047". https://agrimensura.florianopolis.ifsc.edu.br/wp-content/uploads/2026/07/CBCG-Lino-2022-Analise-da-17047.pdf ; COBRAC/UFSC https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10631/9067/39350 ; catálogo https://www.normas.com.br/visualizar/abnt-nbr-nm/13419/abnt-nbr17047-levantamento-cadastral-territorial-para-registro-publico-procedimento — trecho.
46. IRIB — Portaria MDR 3.242/2022 (CTM). https://www.irib.org.br/noticias/tags/Portaria%20MDR%20n.%203.242/2022 — trecho (herdada).
47. Target Normas — Rede de Referência Cadastral Municipal (NBR 14166). https://www.normas.com.br/visualizar/artigo-tecnico/4249/a-implantacao-e-a-densificacao-de-uma-rede-de-referencia-cadastral-municipal — trecho (herdada).
48. Lei 6.766/1979 compilada (cópia Prefeitura de Fortaleza). https://urbanismoemeioambiente.fortaleza.ce.gov.br/images/urbanismo-e-meio-ambiente/legislacao-federal/lei_n_6766_1979_parcelamento_do_solo_urbano_compilada.pdf — trecho (herdada).
49. CRI Alpinópolis — Desmembramento de imóvel urbano (checklist). https://alpinopolis.corimg.org/wp-content/uploads/sites/96/2024/10/Desmembramento-de-imovel-urbano.pdf — trecho (herdada).
50. (reservada)
51. (reservada)
52. Aurum — CPC arts. 569 a 598 comentados. https://www.aurum.com.br/blog/novo-cpc-comentado/art-569-a-598-cpc/ — trecho (herdada).
53. Modelo Inicial — Código Penal, art. 161. https://modeloinicial.com.br/lei/CP/codigo-penal/art-161 — trecho (herdada).
54. Migalhas — "Sobreposições de terras: um contraponto entre as áreas indígenas delimitadas e o SIGEF" (opinião). https://www.migalhas.com.br/depeso/312638/sobreposicoes-de-terras--um-contraponto-entre-as-areas-indigenas-delimitadas-e-o-sistema-de-gestao-fundiaria--sigef--do-incra — trecho.

> Referências "ficha 01, fonte N" remetem à lista de fontes de `docs/servicos/01-topografia.md` (fabricantes GNSS, Confea/ART, NBR 13133, CEMIG).
