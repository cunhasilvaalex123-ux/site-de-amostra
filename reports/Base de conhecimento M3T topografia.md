# Precisão documentada sustenta o novo site da M3T

As notas de pesquisa cobrem quase tudo o que a copy do site da M3T Engenharia e Agrimensura (antiga Mensur, Mantena-MG) precisa. Há base técnica e legal atualizada até dezembro de 2026 para os seis serviços do folder (topografia, georreferenciamento rural e urbano, levantamento aéreo com drones, batimetria, levantamento híbrido e laser scanner 3D) e para os setores atendidos (obras civis e pesadas, saneamento, linhas de transmissão, mineração, parcelamento do solo, marcos e perícia). O primeiro ponto que o redator precisa saber é que **boa parte das referências legais mudou entre 2025 e 2026**, e um site que cite a regra antiga parece abandonado. O Decreto 12.689/2025 adiou o georreferenciamento rural para 2029, mas uma liminar de maio de 2026 voltou a exigi-lo para imóveis acima de cerca de 100 ha. O RBAC 100 substituiu o RBAC-E 94 para drones em 16/06/2026. A ICA 100-40/2026 do DECEA está em vigor desde 01/07/2026. A NORMAM-25 virou NORMAM-501. A Resolução Conjunta ANA/ANEEL 3/2010 deu lugar à 127/2022. A Resolução ANM 95/2022 está sendo substituída pela 220/2025. A Fundação Renova foi extinta. O site atual é uma página única sem página por serviço, sem prova de responsabilidade técnica e com um **bug crítico: os links clicáveis de WhatsApp levam a um número errado**. A maior limitação vem dos dados da própria empresa: CNPJ, responsável técnico, CREA, código INCRA "GIX" e registros de drone não estão confirmados. Além disso, muitos textos legais só foram lidos em trechos de busca, porque planalto.gov.br, gov.br e marinha.mil.br estavam bloqueados durante a pesquisa. Por isso o relatório termina com uma lista de pendências a confirmar com o cliente e uma lista de alertas sobre o que não publicar sem verificar.

> **Como ler este documento.** As marcas **[VERIFICAR]** vêm das próprias notas e indicam pontos sem fonte primária confirmada ou com divergência entre fontes. **[CONFIRMAR COM CLIENTE]** indica dado da M3T que só a empresa pode fornecer. Os FAQs são rascunhos para adaptar: não trazem preço nem prazo fixo, porque nenhuma fonte pública confiável os sustenta e esses números precisam vir da M3T.

---

## O site atual perde contatos por um erro de dígito

### Bug crítico: o WhatsApp clicável vai para outro número

A auditoria de 09/12/2026 encontrou um erro que deve ser corrigido **imediatamente, antes mesmo do site novo**. O texto da página mostra **(31) 9 9866-9491**, mas os dois links clicáveis de WhatsApp apontam para outro número, como confirma a cópia local salva em `media-source/m3t/site-atual/index.html`:

```html
href="https://wa.me/5531988669491"   →  (31) 9 8866-9491  ❌ número errado
correto:  https://wa.me/5531998669491  →  (31) 9 9866-9491  ✅
```

Os QR codes estão certos (`wa.me/5531998669491` e o vCard `+5531998669491`, em nome de "Renato"). Na prática, quem toca no botão pelo celular, que é o caminho mais comum, abre conversa com um desconhecido. Quem escaneia o QR com outro aparelho chega ao número certo. Esse erro provavelmente vem custando orçamentos sem que ninguém perceba.

### Uma página única que o Google não consegue ranquear

O site é uma página única em HTML, CSS e JS estáticos, num servidor LiteSpeed de hospedagem compartilhada. O HTML foi modificado pela última vez em 15/08/2025. O conteúdo é idêntico ao do folder em PDF, nesta ordem: Home com logo e slogan, Quem somos (com a foto das "moedas", os marcos GIX), seis cards de serviço, nove logos de "Cases de Sucesso" (COPASA, Fundação Renova, TJMG, CEMIG, CSN, Ster Engenharia, Ello Ambiental, Toledo Mineração, Imobiliária São Bernardo), Contato e rodapé "© M3T".

Os problemas técnicos aparecem em cadeia. Não existem `robots.txt` nem `sitemap.xml`. Não há Google Analytics, Search Console verificável, schema.org ou Open Graph, então um link compartilhado no WhatsApp aparece sem imagem. A meta description é genérica e não cita cidade. A página transfere cerca de **5,9 MB no celular**, porque as imagens são PNG sem otimização e o favicon é o logo inteiro em 809×601. Mesmo assim, as fotos de serviço têm só uns 590 px de largura: são pesadas e de baixa resolução ao mesmo tempo. O `http://` não respondeu no teste, então é preciso verificar o redirecionamento para HTTPS.

Do ponto de vista comercial, as falhas são mais graves:

| Prioridade | Problema | Consequência |
|---|---|---|
| 1 | WhatsApp clicável errado | Perda direta de leads |
| 2 | Nenhuma URL por serviço | Nada para ranquear em "georreferenciamento Mantena", "batimetria" etc. |
| 3 | Sem formulário de orçamento, sem CTA no topo, sem botão flutuante | Conversão baixa |
| 4 | No celular, o menu ocupa a primeira tela inteira (sem menu hambúrguer) | O logo e a proposta só aparecem depois da rolagem |
| 5 | Textos alt genéricos ("Logo 1"… "Logo 9") | Acessibilidade e SEO ruins |
| 6 | Nenhum sinal de credibilidade (RT, CREA, INCRA, CNPJ, ART) | O cliente técnico não consegue checar a habilitação |
| 7 | Cases só com logos, sem fotos, números, equipamentos ou região atendida | Prova social fraca |
| 8 | Sem política de privacidade/LGPD | Obrigatória ao incluir formulário ou analytics |
| 9 | Imagens pesadas e de baixa resolução | É preciso obter os originais |

### O que preservar

Devem ser preservados o domínio **m3t.com.br**, já indexado (manter a URL raiz e o e-mail), a identidade visual (logo, azul-marinho em torno de #0f2f52, verde do logo, fonte Montserrat, fundo com curvas de nível), o slogan "A medida certa para avanços precisos", a menção "nasceu se chamando Mensur" (capta buscas pelo nome antigo) e os **marcos GIX como elemento de marca**. O mascote formiga fica a decidir com o cliente. Um detalhe de vocabulário: o card de batimetria diz "ecômetros" no site e "ecossondas" no PDF. O termo técnico mais comum, e o que a copy deve usar, é **ecobatímetro**.

---

## A M3T tem histórico plausível, mas pouco verificável em público

### O que se sabe da empresa e o que ainda é hipótese

O buscador indexa m3t.com.br com o título "M3T Engenharia e Agrimensura", em Mantena-MG, com e-mail renato@m3t.com.br e o texto "desde 2013, a M3T, que nasceu com o nome Mensur, evoluiu e se dedica a entregar projetos de engenharia, topografia, aerofotogrametria, batimetria, georreferenciamento e consultoria técnica" ([m3t.com.br via índice](https://m3t.com.br/)). O endereço exibido no site é Rua Hayda de Souza, 195, bairro Santos Prates I.

Existe uma **MENSUR SERVICOS E PROJETOS LTDA** (nome fantasia Mensur Engenharia), CNPJ 17.928.601/0001-61, aberta em 15/04/2013 em Belo Horizonte, com os sócios-administradores Renato Silva e Nicholas Renan Messias. Esses dados vêm de agregador, não da Receita ([cnpj.ohub](https://cnpj.ohub.com.br/cnpj/mensur-engenharia-17928601000161)). O ano, o nome e o DDD 31 do WhatsApp batem, o que forma uma hipótese forte de que a M3T seja a evolução dessa empresa. **O vínculo não está confirmado**, e nenhum CNPJ com o nome M3T foi encontrado em Mantena. Também existe o domínio mensur.com.br ("Mensur Engenharia"), possivelmente o site antigo ([Mensur](https://www.mensur.com.br/)). Uma "Mensur Serviços e Projetos Ltda – ME" aparece num edital de regularização fundiária da Prodemge em Monte Azul, de 2018 ([Prodemge](http://ncfwhomologa.prodemge.gov.br/sites/default/files/documentos/editais/edital_de_vista_de_monte_azul_270718.pdf)). **Nada disso deve ir ao site sem confirmação do cliente.**

Não foi encontrado nenhum perfil da M3T no Instagram, LinkedIn ou Google. O site novo será a principal fonte de autoridade da marca. Há homônimos que confundem a busca: Mensure Topografia (RS), Mensurar (Guanhães-MG), Mensurare (Congonhas-MG) e Mensure Projetos (Manaus). Por isso a fórmula recomendada é **"M3T Engenharia e Agrimensura (antiga Mensur)"** ([Econodata Guanhães](https://www.econodata.com.br/consulta-empresa/44556269000124-mensurar-topografia-projetos-imoveis-ltda)).

### Mantena fica na divisa com o ES, numa região quase sem concorrência digital

Mantena tem **26.535 habitantes** (Censo 2022) e 685,2 km² ([IBGE Cidades](https://www.ibge.gov.br/cidades-e-estados/mg/mantena.html)). O município é sede da Região Geográfica Imediata de Mantena, dentro da Região Intermediária de Governador Valadares ([Wikipedia](https://en.wikipedia.org/wiki/Immediate_Geographic_Region_of_Mantena)). Barra de São Francisco (ES) fica a **8,8 km** em linha reta, e Mantenópolis (ES) a 18,4 km ([Cidade-Brasil](https://www.cidade-brasil.com.br/municipio-mantena.html)). A comarca de Mantena inclui Central de Minas, Itabirinha, Mendes Pimentel, Nova Belém, São Félix de Minas e São João do Manteninha ([IBGE, ata CMGE](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2010/Comissoes/atas_ordinarias_da_cmge/1a_reuniao_ata_instalacao_cmge/minas_gerais/mantena_r1.pdf)). O **módulo fiscal de Mantena é de 30 ha** (IE INCRA 20/1980), o mesmo de Central de Minas, Itabirinha e Mendes Pimentel. Barra de São Francisco teria 20 ha ([ResearchGate](https://www.researchgate.net/publication/280311279_Variacao_geografica_do_tamanho_dos_modulos_fiscais_no_Brasil)). Os valores vêm de fonte secundária e devem ser conferidos na consulta "Índices Básicos" do INCRA **[VERIFICAR]**.

O perfil econômico da região puxa o portfólio para quatro públicos: produtores rurais (georreferenciamento, desmembramento, usucapião), pedreiras de granito na divisa com o ES, saneamento e energia. ES e MG são os principais polos de rochas ornamentais do país ([MME, Relatório 33](https://www.gov.br/mme/pt-br/arquivos/relatorio-ndeg33-perfil-de-rochas-ornamentais-e-de-revestimento.doc/@@download/file)), e Barra de São Francisco tem lavras de granito com licença ativa ([IEMA-ES](https://iema.es.gov.br/media/ChamamentoPublico/CONSULTA%20P%C3%9ABLICA%20-%20GUIDONI.pdf)). Na bacia do Rio Doce, a IBIO AGB Doce já contratou topografia e batimetria para estudos de cheias e de rompimento de barragens ([SNIRH](https://metadados.snirh.gov.br/geonetwork/srv/api/records/3f40dc0f-fbb3-4b90-a640-9ce978f0fa3b/attachments/PLANO_DE_TRABALHO_rev01.pdf)).

O único concorrente local identificado é a **W&W Topografia e Engenharia Ltda** (CNPJ 59.110.949/0001-97), recente e sem site encontrado ([cnpja, Mantena](https://cnpja.com/municipality/3139607)). Em Belo Horizonte, quem ranqueia (CST Topografia, Mi2, TopoWild, ELM, Mirante) segue um padrão: uma URL por serviço, landing pages "topografia em [cidade]", página de orçamento dedicada, portfólio e equipamentos citados pelo modelo ([CST](https://csttopografia.com/); [CST orçamento](https://csttopografia.com/orcamento-de-topografia/); [Mi2](https://www.mi2engenharia.com.br/empresa-topografia-belo-horizonte); [TopoWild](https://www.topowild.com.br/)). Em Governador Valadares, Teófilo Otoni, Barra de São Francisco e Colatina, a busca não encontrou sites de empresas de topografia. **A região é um vazio competitivo digital.**

### Arquitetura e SEO recomendados

A estrutura sugerida é a seguinte. Páginas de serviço: `/servicos/topografia`, `/servicos/georreferenciamento-rural`, `/servicos/georreferenciamento-urbano-e-regularizacao`, `/servicos/levantamento-aereo-drone`, `/servicos/batimetria`, `/servicos/levantamento-hibrido`, `/servicos/laser-scanner-3d`, `/servicos/projetos-e-consultoria`. Páginas locais `/atendimento/[cidade]`, de 4 a 8 cidades, com texto e fotos reais de cada uma. Mais `/clientes-e-projetos`, `/orcamento` e `/blog`.

As palavras-chave transacionais combinam serviço e lugar. Serviços: topografia, topógrafo, georreferenciamento SIGEF/INCRA, levantamento planialtimétrico, usucapião, desmembramento, drone/aerofotogrametria, batimetria de represa, laser scanner 3D, locação de obra, loteamento. Lugares: Mantena, Barra de São Francisco, Mantenópolis, São João do Manteninha, Central de Minas, Mendes Pimentel, Itabirinha, Nova Belém, São Félix de Minas, Governador Valadares, Vale do Rio Doce, noroeste do ES. Os volumes de busca não foram medidos.

O marcado JSON-LD indicado é `ProfessionalService` (subtipo de LocalBusiness, com `areaServed`, `foundingDate` se confirmada e `sameAs`), além de `Service`, `FAQPage`, `Organization` e `BreadcrumbList`. Valide no Rich Results Test ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=es)).

O Core Web Vital de interatividade passou a ser o **INP**, com limite "bom" de **≤ 200 ms** no p75 ([web.dev](https://web.dev/inp)). Ortomosaicos, nuvens de pontos e vídeos de drone exigem WebP/AVIF, lazy-load e nada de visualizador 3D na carga inicial. O botão de WhatsApp deve ser um link `wa.me` simples, sem script de terceiros. Por fim, falta criar o Perfil da Empresa no Google com NAP (nome, endereço e telefone) idêntico ao do site.

### Compliance: LGPD, ética profissional e logos de clientes

Se o site usar analytics ou pixels, o guia de cookies da ANPD (18/10/2022) orienta banner em duas camadas, com botões aceitar, rejeitar e gerenciar com o mesmo destaque e com possibilidade de revogação ([ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/processo-guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf)). O formulário deve coletar só nome, telefone, cidade, serviço e mensagem, com link para a política de privacidade. Essa política precisa identificar o controlador por razão social e CNPJ, o que depende de uma pendência a confirmar.

O Código de Ética do Sistema Confea/Crea (Res. 1.002/2002) é aplicado pelas Comissões de Ética de cada CREA ([Confea](https://www.confea.org.br/atuacao/etica-profissional)). Por cautela, a copy deve evitar superlativos que não possam ser comprovados ("a melhor", "a mais precisa"), comparações depreciativas e promessas de resultado. Os artigos específicos sobre publicidade não foram lidos **[VERIFICAR]**.

Os logos de clientes só devem ser exibidos com autorização por escrito, sob o título "empresas e instituições atendidas". A **Fundação Renova deve aparecer no passado**: ela foi extinta após o Acordo de Repactuação do Rio Doce (ver a seção de setores).

---

## A base comum: normas, referenciais, habilitação e marcos

Esta seção reúne o que vale para todos os serviços e deve alimentar uma página de "Qualidade técnica" e "Responsabilidade técnica".

### A NBR 13133 vigente é a de 2021, e a de 1994 está cancelada

A **ABNT NBR 13133:2021**, "Execução de levantamento topográfico — Procedimento", tem 57 páginas e substituiu a edição de 1994, que tinha 35 ([Target](https://normas.com.br/visualizar/genius-faq/9430/conforme-nbr13133-de-08-2021-execucao-de-levantamento-topografico-procedimento); [UERJ, NBR 1994](https://www.carto.eng.uerj.br/cdecart/download/NBR13133.pdf)). As principais mudanças da nova edição:

- trata o levantamento de forma genérica e remete cada finalidade a normas específicas;
- troca "exatidão" por **"acurácia"**;
- transforma o "levantamento cadastral" em **"levantamento cadastral territorial"**, isto é, a determinação das coordenadas dos vértices de imóveis e parcelas;
- **recomenda o laser scanner para levantamento de detalhes, desde que apoiado em pontos GNSS ou de poligonal**, o que dá base normativa ao "levantamento híbrido" ([COBRAC/UFSC](https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10632/9068/39353));
- exige relatório técnico com conteúdo mínimo: objeto, finalidade, período, localização, Sistema Geodésico de Referência, entre outros. A lista completa não foi obtida.

Os coeficientes de tolerância por classe de poligonal e de nivelamento **não foram confirmados** e não devem ser publicados **[VERIFICAR]**.

As normas correlatas são quatro:

- **NBR 14166:2022**, Rede de Referência Cadastral Municipal ([Target](https://www.normas.com.br/visualizar/artigo-tecnico/4249/a-implantacao-e-a-densificacao-de-uma-rede-de-referencia-cadastral-municipal)).
- **NBR 17047:2022**, levantamento cadastral territorial para registro público, que inclui a usucapião ([Target](https://www.normas.com.br/visualizar/abnt-nbr-nm/13419/abnt-nbr17047-levantamento-cadastral-territorial-para-registro-publico-procedimento)).
- **NBR 15777:2009**, convenções topográficas ([Target](https://www.normas.com.br/visualizar/abnt-nbr-nm/28946/abnt-nbr15777-convencoes-topograficas-para-cartas-e-plantas-cadastrais-escalas-1-10000-1-5000-1-2000-e-1-1000-procedimento)).
- **NBR 14645**, "como construído" (as built). As notas divergem sobre as partes: uma diz que a Parte 2 (2005) trata de GNSS e estação total; outra, que trata do levantamento planimétrico para retificação de imóvel urbano ([Target, 14645-2](https://normas.com.br/visualizar/abnt-nbr-nm/24912/abnt-nbr14645-2-elaboracao-do-como-construido-as-built-para-edificacoes-part-2-levantamento-planimetrico-para-registro-publico-para-retificacao-de-imovel-urbano-procedimento)). A situação vigente de cada parte, e a da NBR 15777, precisa ser conferida no catálogo da ABNT **[VERIFICAR]**.

### Referenciais geodésicos: SIRGAS2000 e hgeoHNOR2020

O **SIRGAS2000** continua sendo o referencial oficial, e nenhum substituto foi anunciado até 2026 ([IBGE, PMRG](https://www.ibge.gov.br/geociencias/informacoes-sobre-posicionamento-geodesico/sirgas/16691-projeto-mudanca-do-referencial-geodesico-pmrg.html)).

Para converter altitudes GNSS em altitudes normais, o modelo oficial é o **hgeoHNOR2020**, lançado em 05/08/2021. Ele substituiu o MAPGEO2015 nessa função e reduziu a incerteza da conversão "a menos da metade". Na maior parte do país, a diferença entre os dois modelos fica abaixo de 50 cm ([Agência IBGE](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/31291-novo-aplicativo-do-ibge-para-conversao-de-altitudes-amplia-precisao-e-acelera-calculos.html?lang=pt-BR)).

O **IBGE-PPP**, serviço gratuito de pós-processamento, usa órbitas IGc20/ITRF2020-u2024 desde 11/01/2026 e transforma os resultados para SIRGAS2000 com diferenças "da ordem de poucos milímetros" ([IBGE-PPP](https://www.ibge.gov.br/geociencias/informacoes-sobre-posicionamento-geodesico/servicos-para-posicionamento-geodesico/16334-servico-online-para-pos-processamento-de-dados-gnss-ibge-ppp.html?lang=pt-BR)). A RBMC ganhou três estações novas em 09/12/2025 ([Agência IBGE](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/45406-ibge-inaugura-tres-novas-estacoes-da-rede-brasileira-de-monitoramento-continuo-e-publica-series-temporais-de-redes-geodesicas)).

A mensagem para o FAQ: **a altitude "do GPS" não é a cota de projeto**. Ela precisa ser convertida pelo hgeoHNOR2020 ou amarrada a uma RN do IBGE.

As precisões típicas dos equipamentos, segundo os fabricantes:

| Equipamento | Precisão | Fonte |
|---|---|---|
| GNSS RTK (Leica GS14, linha de base < 30 km) | 8 mm + 1 ppm (H) e 15 mm + 1 ppm (V), rms | [Leica GS14](https://dr.leica-geosystems.com/services-and-support/-/media/files/archived-files/33a04d9a-330a-48e5-9490-a4f41d35e124.pdf) |
| GNSS estático (CHC i83, TECHGEO TR10) | 2,5 mm + 0,5 ppm (H) e 5 mm + 0,5 ppm (V) | [CHCNAV i83](https://www.chcnav.com/dam/jcr:a4a2370e-f9d1-4e00-a4f4-6e2db6fdd28a/i83_DS_ES.pdf) |
| Estação total (Leica TS16) | distância com prisma 1 mm + 1,5 ppm; versões de 1" a 5" | [Leica TS16](https://cm-dr.leica-geosystems.com/-/media/files/leicageosystems/products/datasheets/leica-ts16/leica%20ts16%20ds%20939301%201120%20pt%20lr.ashx) |

Os fabricantes não usam todos o mesmo padrão de especificação (RMS ou ISO 17123). No site, só cite modelos que a M3T de fato possui **[CONFIRMAR COM CLIENTE]**.

### Quem pode assinar: ART no Crea ou TRT no CRT

Há dois sistemas de habilitação.

- **Confea/Crea.** Abrange o engenheiro agrimensor (Res. 218/1973, art. 4º) e outros engenheiros com atribuição estendida (Res. 1.073/2016). A responsabilidade é registrada por **ART**, obrigatória em todo serviço de engenharia (Lei 6.496/1977) ([Confea, ART](https://www.confea.org.br/servicos-prestados/anotacao-de-responsabilidade-tecnica-art)). A Res. Confea 1.095/2017 lista as competências do engenheiro cartógrafo e agrimensor: levantamentos topográficos, batimétricos, geodésicos e aerofotogramétricos, loteamento, desmembramento e agrimensura legal ([Migalhas](https://www.migalhas.com.br/depeso/339443/pericias-de-agrimensura-requeridas-pelo-tj-sp)).
- **CFT/CRT.** Criado pela Lei 13.639/2018, abrange o técnico em agrimensura, que registra a responsabilidade por **TRT** ([Planalto](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13639.htm)). As atribuições estão na Res. CFT 089/2019, alterada pela 159/2021, que exige especialização para georreferenciamento, ressalvados os já credenciados ([CFT Res. 159](https://cft.org.br/wp-content/uploads/2026/03/RESOLUCAO-no-159.2021-PLENARIA-Altera-a-Resolucao-89.pdf)).

O **Provimento CNJ 195/2025** criou o IERI-e e o SIG-RI, o mapeamento digital das matrículas. Seu art. 343-G considera habilitado o profissional "vinculado ao seu conselho" com competência para georreferenciar ([IRIB](https://www.irib.org.br/noticias/detalhes/geotecnologia-no-registro-de-imoveis-provimento-cnj-195-2025-institui-mapeamento-digital-das-matriculas)).

Para o georreferenciamento rural, além do conselho, o profissional precisa ser **credenciado no INCRA**, com um código próprio. A M3T se apresenta como "Engenharia e Agrimensura", então o site deve mostrar o nome do responsável técnico, o número no CREA-MG, a frase "ART emitida para cada serviço" e o código INCRA. **Todos esses dados estão pendentes [CONFIRMAR COM CLIENTE].**

### O marco "M3T – GIX – Protegido por lei – M 0208"

O Decreto-Lei 243/1967, art. 13, declara que "marcos, pilares e sinais geodésicos são considerados obras públicas" e devem trazer o órgão responsável e a advertência **"Protegido por Lei"** ([Senado](https://legis.senado.leg.br/norma/523126/publicacao/15642251); [Câmara](https://www2.camara.leg.br/legin/fed/declei/1960-1969/decreto-lei-243-28-fevereiro-1967-376132-publicacaooriginal-1-pe.html)). Para os marcos de divisa, a proteção principal é o **art. 161 do Código Penal** (alteração de limites): "suprimir ou deslocar tapume, marco, ou qualquer outro sinal indicativo de linha divisória, para apropriar-se [...] de coisa imóvel alheia", com pena de detenção de um a seis meses e multa. Quando a propriedade é particular e não há violência, a ação depende de queixa ([CP art. 161](https://modeloinicial.com.br/lei/CP/codigo-penal/art-161)).

No SIGEF, cada vértice tem um código formado pelo código do credenciado, o tipo e um número. Os tipos são **M** (marco materializado), **P** (ponto ocupado e não materializado) e **V** (virtual) ([USP](https://edisciplinas.usp.br/pluginfile.php/5655740/mod_resource/content/0/AULA_4_GEORREFERENCIAMENTO_2020.pdf)). Daí a hipótese forte de que **"GIX" seja o código de credenciamento INCRA do responsável técnico e "M 0208" o 208º marco** desse credenciado. O MTGIR 2ª ed. reforça a hipótese: os códigos de credenciado anteriores ao SIGEF (antes de 23/11/2013) tinham **três caracteres**, e os novos têm quatro (ver `docs/servicos/02-georreferenciamento.md`, seção 2.6). Isso **não está confirmado [CONFIRMAR COM CLIENTE]**.

Há uma ressalva jurídica para a copy. O "Protegido por Lei" do DL 243 foi pensado para marcos geodésicos públicos. Por isso convém uma formulação prudente, como: *"Marcos de divisa e geodésicos têm proteção legal; removê-los ou deslocá-los pode configurar crime (Código Penal, art. 161) e compromete a validade do levantamento."*

---

## Fichas de serviço para a copy

Cada ficha segue a mesma estrutura: o que é, quando o cliente precisa, base legal e normativa com situação atual, processo, entregáveis, tecnologia e precisão, e FAQs para adaptar.

### 1. Topografia (planimetria, altimetria, planialtimetria, cadastral, locação, volumes, as built)

**O que é.** Medição do terreno para representar posição (X, Y), altitude (Z) e detalhes, amarrada ao SIRGAS2000. A NBR 13133:2021 distingue cinco tipos de levantamento:

- **planimétrico**: divisas, edificações e vias em planta;
- **altimétrico**: nivelamento geométrico com nível e mira, o mais preciso, usado em redes de esgoto e recalques; ou trigonométrico, com estação total, mais rápido em terreno acidentado;
- **planialtimétrico**: X, Y e Z juntos, com curvas de nível e MDT; é o padrão para projeto, terraplenagem e loteamento;
- **cadastral territorial**: vértices de imóveis para registro, regularização e usucapião;
- serviços derivados: **locação de obra** (implantar eixos e gabaritos do projeto), **volumes de corte e aterro** (comparação de superfícies), **perfis e seções** (estradas, adutoras, LTs), **as built** (o que foi efetivamente construído) e **monitoramento de recalques** com leituras periódicas em marcos.

**Quando o cliente precisa.** Compra, venda ou financiamento de imóvel; projeto arquitetônico ou de loteamento; aprovação na prefeitura; desmembramento ou unificação; usucapião ou retificação; licenciamento ambiental; as built exigido por concessionárias; medição de terraplenagem; controle de produção em mineração; monitoramento de barragens e taludes; perícias judiciais.

**Base legal e normativa.** NBR 13133:2021, vigente; a edição de 1994 está substituída. Para fins específicos: NBR 14645 (as built) **[VERIFICAR partes vigentes]**, NBR 17047:2022 (registro público), NBR 14166:2022 (rede municipal) e NBR 15777 (convenções). Em obra pública, a **Lei 14.133/2021, art. 6º, XXV, "a"** inclui "levantamentos topográficos e cadastrais" entre os elementos obrigatórios do projeto básico ([TCU](https://licitacoesecontratos.tcu.gov.br/4-4-3-projeto-basico-pb)). A responsabilidade técnica é registrada por ART (Crea) ou TRT (CRT).

**Processo.** Uma sequência defensável para a página:
1. Briefing e análise documental: matrícula, projeto, finalidade.
2. Reconhecimento de campo e escolha do método.
3. Implantação da rede de apoio com GNSS, amarrada ao SGB, com processamento IBGE-PPP e conversão hgeoHNOR2020.
4. Levantamento de detalhes por RTK, estação total, nível ou drone, conforme o trecho.
5. Ajustamento e verificação das tolerâncias.
6. Desenho segundo as convenções e elaboração do relatório técnico.
7. Entrega com ART/TRT.

**Entregáveis.** Relatório técnico conforme a NBR 13133:2021; planta em PDF assinado e em DWG/DXF; lista de coordenadas SIRGAS2000/UTM com altitudes normais; arquivos GNSS brutos e processados (RINEX, relatório PPP); MDT e curvas de nível; relatório de volumes; memorial descritivo quando há fins registrais; ART/TRT.

**Tecnologia e precisão.** GNSS RTK centimétrico, GNSS estático milimétrico, estação total de 1" a 5" e nível para altimetria de precisão (ver a tabela da seção anterior). Na copy, prefira "seguimos a ABNT NBR 13133:2021, com relatório técnico, coordenadas no SIRGAS2000 e tolerâncias de fechamento verificadas" a números de classe não confirmados.

**FAQs para adaptar**
- *O GPS do celular resolve?* Não. Celular e GPS de navegação erram metros; receptores geodésicos chegam a centímetros ou milímetros.
- *Qual a diferença entre levantamento planimétrico e planialtimétrico?* O primeiro mostra só a planta. O segundo inclui o relevo (curvas de nível) e é o exigido para projeto e terraplenagem.
- *O levantamento vale para prefeitura e cartório?* Sim, quando assinado por profissional habilitado com ART/TRT, amarrado ao SIRGAS2000 e feito conforme as normas.
- *Que documentos devo enviar?* Matrícula atualizada, IPTU ou CCIR, projetos existentes, levantamentos anteriores e contato dos confrontantes.
- *O que influencia o preço?* Área, relevo, vegetação, número de vértices e confrontantes, precisão exigida, deslocamento, marcos a implantar e produtos pedidos. O valor depende de orçamento caso a caso.

### 2. Georreferenciamento rural (INCRA/SIGEF)

**O que é.** Levantamento dos limites do imóvel rural com GNSS geodésico, com coordenadas no SIRGAS2000, elaborado por profissional credenciado no INCRA e enviado ao SIGEF. O sistema valida automaticamente a ausência de sobreposição e emite a certificação. Depois, a planta e o memorial certificados são averbados na matrícula ([INCRA](https://www.gov.br/incra/pt-br/assuntos/governanca-fundiaria/certificacao-imoveis)). A certificação é **técnica e não reconhece domínio** ([Migalhas](https://www.migalhas.com.br/depeso/397128/georreferenciamento-para-imoveis-rurais-a-partir-de-25-hectares)).

**Quando o cliente precisa.** Venda, doação, partilha em inventário ou divórcio, desmembramento, parcelamento e remembramento (o "gatilho" legal). Na prática também: retificação de área, usucapião, exigência de banco ou cartório e compatibilização com o CAR. Desmembramentos de áreas já certificadas exigem **nova certificação** (Código de Normas MG, art. 1.029) ([RIB/MG NT 04/2025](https://ribmg.org.br/wp-content/uploads/2025/10/Nota_Tecnica_2025_04.pdf)).

**Base legal e situação em dezembro de 2026.** Este é o ponto mais sensível do site inteiro.

- **Fundamento legal.** O georreferenciamento vem da Lei 10.267/2001, que alterou os arts. 176 e 225 da Lei 6.015/1973, e do Decreto 4.449/2002.
- **Decreto 12.689, de 21/10/2025.** Acabou com o escalonamento por área. Pela regra antiga, imóveis com menos de 25 ha tinham prazo até 20/11/2025. O decreto fixou um prazo único em 2029 para todos ([Mattos Filho](https://www.mattosfilho.com.br/unico/prorrogado-georreferenciamento-imoveis-rurais/); [Machado Meyer](https://www.machadomeyer.com.br/pt/inteligencia-juridica/publicacoes-ij/imobiliario/novo-prazo-para-georreferenciamento-de-imoveis-rurais)).
- **Data exata em divergência.** Várias fontes dão **21/10/2029**, mas o MDA fala em "a partir de **21 de novembro de 2029**" ([MDA](https://www.gov.br/mda/pt-br/noticias/2025/10/governo-do-brasil-amplia-prazo-para-georeferenciamento-obrigatorio-ate-2029)). **[VERIFICAR no texto do decreto; no site, escreva "até 2029"].**
- **Liminar de 07/05/2026.** Na Ação Popular nº 1086967-47.2025.4.01.3700, da 3ª Vara Federal Cível do Maranhão, uma tutela de urgência suspendeu parcialmente o decreto para imóveis cujos prazos já estavam vencidos. Com isso, a certificação voltou a ser exigida para imóveis **acima de 100 ha** (o IRIB fala em 101 ha ou mais) ([Migalhas](https://www.migalhas.com.br/quentes/455965/juiz-restringe-efeitos-de-decreto-sobre-georreferenciamento-rural); [IRIB](https://www.irib.org.br/justica-federal-reestabelece-obrigatoriedade-de-certificacao-georreferenciada-pelo-incra/); [Vertice MT](https://verticemt.com.br/2026/05/14/justica-suspende-parcialmente-efeitos-do-decreto-no-12-689-2025-e-volta-a-exigir-certificacao-para-imoveis-acima-de-100-hectares/)).
- **Faixa de 25 a 100 ha sem definição.** O prazo desses imóveis também tinha vencido (20/11/2023), mas as fontes só falam no corte de 100 ha **[VERIFICAR]**.
- **Situação provisória.** A liminar é provisória. Não foi localizada decisão de mérito nem do TRF-1 até dezembro de 2026, e o quadro pode ter mudado **[VERIFICAR antes de publicar]**.
- **Leituras e projetos paralelos.** O Migalhas sustenta uma interpretação divergente, de que o decreto teria suspendido a certificação. Um PL que estende o prazo a 2030 foi aprovado em comissão, sem aprovação definitiva ([Agrolink](https://www.agrolink.com.br/noticias/comissao-aprova-prorrogacao-do-prazo-para-georreferenciamento-de-imoveis-rurais-ate-2030_507180.html)).
- **Norma técnica.** *(Corrigido na revisão cruzada de 10/12/2026.)* Vale hoje o **Manual Técnico para Georreferenciamento de Imóveis Rurais (MTGIR), 2ª edição**, aprovado pela **Portaria INCRA 2.502/2022** e em vigor desde **30/12/2022**, com o **Manual para Gestão da Certificação, 2ª ed.** (Portaria 3/2023), ambos lidos na íntegra em `docs/servicos/02-georreferenciamento.md`. A NTGIR 3ª edição e os manuais homologados pela Portaria INCRA 486/2013 ([SIGEF](https://sigef.incra.gov.br/static/documentos/portaria_486.pdf)) são a norma **anterior** (revogação formal da NTGIR [VERIFICAR]).
- **Anuência dos vizinhos.** *(Corrigido na revisão cruzada.)* A dispensa da anuência dos confrontantes, bastando a declaração do requerente de que respeitou os limites, está no **§ 13 do art. 176 da Lei 6.015**, incluído pela **Lei 13.838/2019** (e não pela Lei 14.382/2022) ([Câmara, Lei 13.838](https://www2.camara.leg.br/legin/fed/lei/2019/lei-13838-4-junho-2019-788248-publicacaooriginal-158073-pl.html); [Anoreg/RS](https://anoregrs.org.br/2026/02/20/legitimacao-registral-georreferenciamento-a-novilingua-digital-a-ia-agentica-e-a-nova-ordem-registral/)). Há divergência sobre aplicá-la à mera averbação (ver ficha 02). Se o vizinho não assina e a declaração não serve, aplica-se a retificação do art. 213, com notificação.
- **Minas Gerais.** O Provimento Conjunto 93/2020, arts. 1.025 a 1.031, trata do tema ([TJMG](https://www.tjmg.jus.br/data/files/C2/E0/DF/41/B61E27106431D4275ECB08A8/Provimento%20Conjunto%2093-2020.pdf)). O Provimento Conjunto 142/2025 permite lavrar a escritura sem georreferenciamento, com advertência às partes de que ele será condição para o registro ([CNB/MG](https://cnbmg.org.br/wp-content/uploads/2025/01/Prov-142-2025-versao-final.pdf)) **[VERIFICAR redação]**.
- **Isenção para pequenos imóveis.** Imóveis de até **4 módulos fiscais** (120 ha em Mantena, se confirmado o MF de 30 ha) não pagam os custos de **certificação** no INCRA. O levantamento técnico continua sendo pago pelo proprietário ([Conjur](https://www.conjur.com.br/2025-out-27/georreferenciamento-novo-prazo-para-2029-gera-alivio-e-controversia/)).
- **FMP.** A fração mínima de parcelamento é definida por Região Geográfica Imediata pela IE INCRA 5/2022 ([DOU](https://portal.in.gov.br/web/dou/-/instrucao-especial-n-5-de-29-de-julho-de-2022-418986404)). Uma tabela secundária indica **2 ha** para a RGI de Mantena ([JusDecisum](https://jusdecisum.com.br/incra-fixa-indices-e-parametros-para-calculo-do-modulo-rural/)) **[VERIFICAR]**.

Um texto seguro para o site em dezembro de 2026: *"Imóveis rurais acima de 100 ha já precisam de georreferenciamento certificado pelo INCRA para venda, partilha, desmembramento ou remembramento. Para imóveis menores, o Decreto 12.689/2025 prorrogou a exigência para 2029, mas o tema está em discussão judicial. Antecipar o georreferenciamento evita que o negócio trave no cartório."*

**Processo.**
1. Análise documental: matrícula, CCIR, ITR/CAFIR, CAR.
2. Reconhecimento dos limites com o proprietário e os vizinhos.
3. Campo com GNSS geodésico e implantação de marcos codificados.
4. Processamento: planta, memorial e planilha ODS do SIGEF.
5. Envio ao SIGEF e certificação; se houver sobreposição, tratamento técnico ou acordo.
6. Declaração de respeito aos limites, ou anuência ou notificação dos confrontantes.
7. Protocolo e averbação no Registro de Imóveis.
8. Atualização do CCIR/SNCR, do CAFIR e do CAR.

**Entregáveis.** Planta e memorial descritivo certificados, planilha ODS, relatório de processamento GNSS, monografias dos marcos, ART/TRT e certificação SIGEF. A averbação depende do cartório, que costuma exigir requerimento, planta e memorial certificados, ART/TRT e CCIR quitado ([Registro de Imóveis Online](https://registrodeimoveisonline.com.br/docs/averbacao-georreferenciamento-sigef-incra/)).

**Tecnologia e precisão.** O MTGIR 2ª ed. (como já fazia a NTGIR 3ª ed.) exige precisão posicional de **0,50 m** para limites artificiais (cercas, estradas, muros), **3,00 m** para limites naturais (rios, cumeadas) e **7,50 m** para limites inacessíveis ([MundoGEO](https://mundogeo.com/2013/08/26/incra-apresenta-3%C2%AA-edicao-da-norma-de-georreferenciamento/)). Um estudo mostrou que um ortomosaico de drone **não atendeu** aos critérios do INCRA ([ResearchGate](https://www.researchgate.net/publication/376336568_Acuracia_planimetrica_de_ortomosaico_produzida_com_imagens_obtidas_por_aeronave_remotamente_pilotada)). Por isso o georreferenciamento rural exige vértices medidos com GNSS, e o drone entra só como complemento.

**FAQs para adaptar**
- *Meu imóvel tem menos de 25 ha. Preciso georreferenciar agora?* Pelo Decreto 12.689/2025, a exigência foi para 2029, mas o tema está na Justiça. Retificação, usucapião, desmembramento ou exigência do banco podem antecipar a necessidade.
- *Tenho mais de 100 ha e vou vender ou fazer inventário.* Desde a liminar de maio de 2026, o cartório volta a exigir a certificação do INCRA **[VERIFICAR status atual]**.
- *Preciso da assinatura dos vizinhos?* Em regra não, desde a Lei 13.838/2019 (art. 176, § 13, da Lei 6.015). Basta a sua declaração. Em retificações, os confrontantes podem ser notificados.
- *É grátis para pequeno produtor?* A certificação no INCRA é isenta até 4 módulos fiscais. O levantamento técnico é contratado com o profissional. Não prometa "georreferenciamento gratuito".
- *Georreferenciamento substitui o CAR?* Não. São cadastros diferentes, e o ideal é ajustar o CAR ao perímetro certificado.
- *Posso dividir a terra entre os filhos?* Sim, respeitando a FMP (2 ha na RGI de Mantena **[VERIFICAR]**). Cada parte precisa de nova certificação.

### 3. Georreferenciamento urbano, retificação, usucapião e Reurb

**O que é.** Levantamento cadastral territorial de lotes e núcleos urbanos, amarrado ao SGB, que gera planta e memorial descritivo para registro, regularização ou cadastro municipal. Diferente do rural, **não existe norma federal que obrigue o georreferenciamento de cada imóvel urbano** em 2026. A Lei 14.382/2022 digitalizou os registros mas, até onde se verificou, não criou essa obrigação **[VERIFICAR]**. A demanda vem de três frentes. A primeira é a **Reurb**: a Lei 13.465/2017, art. 35, I, exige "levantamento planialtimétrico e cadastral, com georreferenciamento", com ART/RRT ([UrbBrasil](https://urbbrasil.com.br/o-art-35-e-as-obrigacoes-da-regularizacao-fundiaria/)). A segunda são as diretrizes do **CTM**: a Portaria MDR 3.242/2022 revogou a Portaria 511/2009 ([IRIB](https://www.irib.org.br/noticias/tags/Portaria%20MDR%20n.%203.242/2022)). A terceira é o **SINTER/CIB**: o Decreto 11.208/2022 e a LC 214/2025 da reforma tributária criam um código único do imóvel e pressionam os municípios a ter cadastros georreferenciados ([CNM NT 05/2025](https://cnm.org.br/storage/biblioteca/2025/Notas_Tecnicas/20250808_NT_FIN_orientacoes_municipios_sinter_CIB.pdf)). O prazo de adesão dos municípios ao SINTER aparece como 31/12/2026 ou 01/01/2027 **[VERIFICAR]**.

**Quando o cliente precisa.**
- **Proprietário:** área da matrícula diferente da real (retificação), usucapião, prova de limites antes de um litígio.
- **Prefeitura:** Reurb-S, rede de referência cadastral (NBR 14166), atualização de IPTU e planta de valores, integração ao CIB.
- **Associações e loteadores irregulares:** Reurb-E, custeada pelos interessados.
- **Judiciário:** perícias.

**Base legal e normativa.**
- **Retificação administrativa (Lei 6.015, art. 213, II).** Os confrontantes assinam a planta ou são notificados e têm **15 dias** para se manifestar. O silêncio vale como anuência. Se houver impugnação fundamentada, o profissional que assinou a planta pode ser intimado a responder em 5 dias ([LegJur](https://www.legjur.com/legislacao/art/lei_00060151973-213)).
- **Usucapião extrajudicial.** Está no **Provimento CNJ 149/2023, arts. 398–423**, que absorveu o Provimento 65/2017. O art. 401 exige planta e memorial assinados por profissional habilitado, com ART/RRT e firma reconhecida. O silêncio do confrontante notificado conta como concordância ([LegJur, art. 401](https://www.legjur.com/legislacao/art/out_2026020900001492023-401)). A numeração dos artigos diverge entre fontes **[VERIFICAR]**.
- **Reurb.** Tem duas modalidades: Reurb-S, para baixa renda, com gratuidades, e Reurb-E, custeada pelos interessados. O processo termina com a **CRF** registrada. A legitimação fundiária vale para núcleos consolidados até 22/12/2016 ([TJES, cartilha](https://www.tjes.jus.br/corregedoria/wp-content/uploads/2023/07/Cartilha-REURB.pdf)). A Lei 14.620/2023 permitiu aos municípios processar Reurb em terras próprias, entre outros ajustes ([PGM Sorocaba](https://juridico.sorocaba.sp.gov.br/pgm/wp-content/uploads/sites/3/2024/04/01-principais-novidades-lei-14620.pdf)). Em MG, os arts. 1.114–1.116 e 1.138–1.146 do Código de Normas tratam da Reurb **[VERIFICAR numeração]**. Ficam como **[conhecimento prévio – verificar]** as etapas do art. 28 e a isenção de emolumentos na Reurb-S (art. 13, § 1º).
- **Provimento CNJ 195/2025.** Cria o mapeamento digital das matrículas (SIG-RI). Pela análise do Demarest, ele **não torna** o georreferenciamento urbano obrigatório para todos ([Demarest](https://www.demarest.com.br/?p=162502)).
- **Pendente de verificação.** O CPC, art. 573, permitiria dispensar a perícia quando o imóvel já está georreferenciado e averbado. É um ótimo argumento, mas **[conhecimento prévio – verificar]**.

**Processo (retificação e usucapião).**
1. Pesquisa da matrícula e das transcrições.
2. Levantamento cadastral georreferenciado.
3. Planta e memorial com ART/TRT.
4. Coleta de anuência dos confrontantes, na planta ou em cartas.
5. Protocolo no CRI (ou atuação junto ao advogado, na usucapião).
6. Acompanhamento das notificações e das eventuais impugnações.
7. Averbação ou registro.

**Processo (Reurb).** Levantamento planialtimétrico cadastral georreferenciado do núcleo, planta do perímetro sobre as matrículas atingidas, cadastro físico das unidades, projeto urbanístico, memoriais descritivos e peças para a CRF.

**Entregáveis.** Planta e memorial descritivo assinados, ART/TRT, quadro de áreas, coordenadas SIRGAS2000, cartas de anuência e, na Reurb, a base cartográfica do núcleo e os memoriais lote a lote.

**Tecnologia e precisão.** GNSS e estação total para os vértices; drone para a base cartográfica de núcleos inteiros, apoiada em pontos de controle. A norma de referência é a NBR 17047:2022, cujo conteúdo detalhado não foi lido, por ser norma paga.

**FAQs para adaptar**
- *Meu terreno tem área diferente da escritura. O que fazer?* Retificação administrativa no cartório (art. 213, II). O vizinho que não assinar é notificado e tem 15 dias; o silêncio vale como concordância.
- *O que é memorial descritivo?* É a descrição técnica escrita do imóvel (vértices, medidas, coordenadas, área e confrontantes), assinada por profissional habilitado com ART/TRT.
- *Preciso de topógrafo para usucapião em cartório?* Sim. O Provimento CNJ 149/2023 exige planta e memorial com ART/RRT e firma reconhecida, salvo em unidade de condomínio ou loteamento regular.
- *Meu bairro é irregular. Tem solução?* A Reurb (Lei 13.465/2017). A Reurb-S, para baixa renda, é iniciativa da prefeitura; a Reurb-E é custeada pelos interessados. Em ambas, a base é o levantamento georreferenciado.
- *Georreferenciar meu lote urbano é obrigatório?* Hoje, por si só, não. Mas é a melhor prova técnica de limites e é exigido na Reurb.

### 4. Parcelamento do solo: loteamento, desmembramento, desdobro e unificação

**O que é.** A divisão ou união de glebas e lotes, regida pela **Lei 6.766/1979**. Há duas modalidades. O **loteamento** abre vias novas. O **desmembramento** subdivide a gleba "com aproveitamento do sistema viário existente" (art. 2º) ([PBH](https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/politica-urbana/regulacao-urbana/parcelamento-do-solo-instrucoes.pdf)). Em MG existe ainda o **desdobro**: subdivisão de lote ou gleba que dispensa o registro especial do art. 18 (Código de Normas, art. 887) ([IRIB](https://irib.org.br/noticias/detalhes/tjmg-parcelamento-do-solo-urbano-desdobro-lote-aacute-rea-m-iacute-nima-defini-ccedil-atilde-o-municipal)). A **unificação** (remembramento) junta lotes numa matrícula só.

**Quando o cliente precisa.** O proprietário, para vender parte, partilhar herança ou financiar. O loteador ou incorporador, para aprovar e registrar o empreendimento. A imobiliária, para vender lotes com matrícula individual (a M3T exibe a Imobiliária São Bernardo como cliente).

**Base legal e situação atual.**
- **Lote mínimo.** O art. 4º, II, fixa **125 m² e frente de 5 m**, salvo lei estadual ou municipal mais exigente ([Planalto](https://www.planalto.gov.br/ccivil_03/leis/L6766compilado.htm)). O TJMG reconhece que a área mínima de desdobro é definida pelo município.
- **Prazo de registro.** O art. 18 manda registrar o loteamento aprovado em **180 dias, sob pena de caducidade** da aprovação.
- **Prazo da prefeitura.** Um blog indica 90 dias para a prefeitura decidir quando a lei local é omissa (art. 16) ([Lage Portilho Jardim](https://lageportilhojardim.com.br/blog/lei-6766-parcelamento-do-solo/)) **[VERIFICAR]**.
- **Novas modalidades.** A Lei 13.465/2017 criou o **loteamento de acesso controlado** (art. 2º, § 8º). O **condomínio de lotes** está no Código Civil, art. 1.358-A, e foi submetido ao regime de incorporação (Lei 4.591/1964) pela Lei 14.382/2022 ([Modelo Inicial](https://modeloinicial.com.br/lei/CC/codigo-civil/art-1358a)). A Lei 14.620/2023 permitiu o patrimônio de afetação no loteamento.
- **APP.** O TJMG negou desmembramento de imóvel em APP ([TJMG](https://bd-login.tjmg.jus.br/jspui/bitstream/tjmg/11198/1/SEI_0058204_45.2019.8.13.0386.pdf)).
- **Licenciamento ambiental em MG.** Segue a **DN COPAM 217/2017**, código **E-04-01** (loteamento do solo urbano) ([FEAM](https://sistemas.meioambiente.mg.gov.br/licenciamento/uploads/23darTHYQ92IgxSprYrr_btDy84G3mZW.pdf)). A alteração pela DN 258/2025 não foi lida **[VERIFICAR]**.
- **Anuência prévia estadual.** MG oferece o serviço "Emitir Anuência Prévia – Desmembramento" ([mg.gov.br](https://www.mg.gov.br/servico/emitir-anuencia-previa-desmembramento)). Quando ela é exigida fora de regiões metropolitanas, como em Mantena, não foi confirmado **[VERIFICAR]**.
- **Imóvel rural.** Respeita a FMP (IE INCRA 5/2022). A transformação de área rural em urbana segue o art. 982 do Provimento 93/2020 ([LegJur](https://www.legjur.com/legislacao/art/provc_cgj_mg18102020mg00000932-982)).
- **Pendentes de conferência no Planalto [conhecimento prévio – verificar]:** a proibição de parcelar em declividade de 30% ou mais (art. 3º); a faixa não edificável junto a águas (art. 4º, III, alterado em 2019 e 2021); a proibição de vender antes do registro (art. 37); e o silêncio da prefeitura valendo como **rejeição** (art. 16, § 1º).
- **Lei municipal.** A lei de parcelamento de Mantena não foi encontrada.

**Processo (loteamento).**
1. Levantamento planialtimétrico cadastral georreferenciado da gleba.
2. Pedido de diretrizes à prefeitura (arts. 6º e 7º).
3. Projeto urbanístico com quadro de áreas e projetos complementares.
4. Licenciamento ambiental (DN 217).
5. Anuência prévia, quando cabível.
6. Aprovação municipal (art. 12).
7. Registro no CRI em até 180 dias.
8. Locação de quadras e lotes e implantação de marcos.
9. Memoriais individuais dos lotes.

**Processo (desmembramento ou unificação).** Levantamento, planta e memoriais de cada parte, aprovação municipal, requerimento ao CRI e novas matrículas.

**Entregáveis.** Base topográfica, projeto geométrico, quadro de áreas, plantas e memoriais para prefeitura, órgão ambiental e cartório, locação e marcos, memoriais lote a lote e ART/TRT para cada peça.

**Tecnologia e precisão.** Drone para a base de glebas grandes; GNSS e estação total para divisas e locação. No relevo de "mar de morros" da região, as curvas de nível decidem a viabilidade do traçado. Essa observação é inferência das notas.

**FAQs para adaptar**
- *Posso dividir meu lote?* Depende da lei municipal. O mínimo federal é 125 m² com 5 m de frente, e cada lote precisa de frente para via pública. Imóvel em APP não pode ser desmembrado.
- *Qual a diferença entre loteamento e desmembramento?* O loteamento abre ruas novas; o desmembramento usa as ruas existentes.
- *Quanto tempo leva para aprovar um loteamento?* Não há prazo único: são diretrizes, projeto, licenciamento e aprovação. Depois de aprovado, o registro deve ser pedido em até 180 dias.
- *Que documentos o cartório pede no desmembramento?* Matrícula atualizada, requerimento com firma reconhecida, planta e memorial assinados pelo proprietário e pelo responsável técnico, ART/TRT e aprovação municipal ([CRI Alpinópolis](https://alpinopolis.corimg.org/wp-content/uploads/sites/96/2024/10/Desmembramento-de-imovel-urbano.pdf)).
- *Condomínio de lotes é loteamento?* Não. É condomínio especial, sujeito ao regime de incorporação desde a Lei 14.382/2022.

### 5. Levantamento aéreo com drones (aerofotogrametria e LiDAR)

**O que é.** Imageamento com aeronave remotamente pilotada (RPA). A fotogrametria processa as fotos por Structure-from-Motion e gera ortomosaico, MDS, MDT, curvas de nível, nuvem de pontos e modelo 3D. O **LiDAR** mede por pulsos laser com múltiplos retornos, "enxerga" o solo sob a vegetação e registra cabos de linhas de transmissão.

**Quando o cliente precisa.** Para cobrir áreas extensas, como glebas, loteamentos e faixas de LT. Para volumetria de pilhas e cavas sem pôr pessoas sobre a pilha. Para acompanhar o avanço de obra, medir terraplenagem, inspecionar taludes e telhados, mapear APPs e áreas em recuperação. E, no agro, para planialtimetria de sistematização e ortofoto de gestão.

**Base regulatória em dezembro de 2026.** O quadro mudou em 2026.

**ANAC.** O **RBAC nº 100** (Resolução 805, vigente desde **16/06/2026**) substituiu o RBAC-E nº 94 ([CNN Brasil](https://www.cnnbrasil.com.br/economia/macroeconomia/anac-lanca-normas-para-flexibilizar-operacoes-com-drones-veja-o-que-muda/); [Aeroflap](https://www.aeroflap.com.br/anac-publica-nova-regulamentacao-para-drones-e-adota-modelo-baseado-em-risco-operacional/)). As antigas classes 1, 2 e 3 por peso deram lugar às categorias **Aberta, Específica e Certificada**. Os demais pontos vêm de fontes secundárias:
- Categoria Aberta: drone de até 25 kg, voo abaixo de 120 m, em linha de visada e longe de pessoas não envolvidas ([Irlen Menezes](https://irlenmenezes.com.br/categoria-aberta-especifica-certificada-drone-rbac-100/)).
- **Exame teórico do piloto:** a exigência foi dispensada até **31/12/2026** e vale a partir de **01/01/2027**.
- **Seguro contra danos a terceiros** em todo voo (item 100.37) ([Sociedade Militar](https://www.sociedademilitar.com.br/2026/10/drone-trabalho-prova-teorica-da-anac-ate-31-de-dezembro-rbac-100-ltrj.html)).
- Cadastro no **SISANT**.
- Os atos emitidos sob o RBAC-E 94 continuam válidos até serem revogados.

**DECEA.** A nova **ICA 100-40** (Portaria 2.094/DNOR8, de 18/03/2026) está em vigor desde **01/07/2026** e exige autorização prévia no **SARPAS** inclusive para drones abaixo de 250 g ([PDF oficial no MD](https://www.gov.br/defesa/pt-br/assuntos/aerolevantamento/arquivos/2026/ica-100-40-publicada-port-2094-dnor8-18-03-2026-bca-058-30-03-2026.pdf)).

**ANATEL.** Drones e controles exigem homologação da ANATEL ([gov.br](https://www.gov.br/pt-br/servicos/homologar-produtos-de-telecomunicacoes-anatel)).

**Ministério da Defesa (aerolevantamento).** A base é o Decreto-Lei 1.177/1971 e o Decreto 2.278/1997, com a **Portaria GM-MD 3.703/2021**. A empresa se inscreve no MD (categorias A, B ou C) e cada projeto precisa de autorização (AAFA) ou de dispensa expressa ([MDLegis](https://mdlegis.defesa.gov.br/norma_html/?NUM=3703&ANO=2021&SER=A); [gov.br, inscrição](https://www.gov.br/pt-br/servicos/inscrever-entidades-executantes-de-aerolevantamento-junto-ao-md-sisclaten)). Editais públicos de 2025–2026 exigem inscrição "Categoria A", e há impugnações que consideram essa exigência restritiva. A dispensa de inscrição para drones é controversa **[VERIFICAR]**.

**Na copy.** Cite "RBAC 100 (ANAC)" e "categorias Aberta, Específica e Certificada". Não cite "RBAC-E 94" nem "classes 1, 2 e 3". Prefira "SARPAS (DECEA)" a "SARPAS NG", nome não confirmado oficialmente. Os registros da M3T são todos **[CONFIRMAR COM CLIENTE]**.

**LGPD.** Imagens aéreas captam pessoas e propriedades de terceiros. A boa prática é declarar a finalidade e desfocar pessoas nos entregáveis públicos (inferência a partir da LGPD).

**Processo.**
1. Planejamento: área, GSD alvo (tipicamente 1 a 3 cm/px), altura, sobreposições, autorizações no SARPAS e no MD.
2. Apoio de campo: pontos de controle e pontos de verificação independentes medidos por GNSS em SIRGAS2000.
3. Voo, em grade dupla ou oblíquo para fachadas e cavas.
4. Processamento (Metashape, Pix4D ou DJI Terra): aerotriangulação, nuvem densa, MDS e ortomosaico.
5. Classificação do solo (MDT), curvas, volumes e vetorização.
6. Relatório de qualidade.

Os parâmetros de voo são **[conhecimento técnico geral — conferir]**.

**Entregáveis.** Ortomosaico georreferenciado, MDS e MDT, curvas de nível, nuvem de pontos (LAS), modelo 3D texturizado, volumetria de pilhas e cavas, perfis e seções, relatório de acurácia e ART.

**Tecnologia e precisão.** Trabalhos acadêmicos brasileiros enquadram ortomosaicos de drone com bom apoio na **Classe A do PEC-PCD na escala 1:1.000**:
- discrepância de 0,047 m com 15 pontos de controle ([IFES](https://repositorio.ifes.edu.br/xmlui/bitstream/handle/123456789/5692/TCC_Avalia%C3%A7%C3%A3o_Qualidade_Precis%C3%A3o_Posicional_Ortofotos.pdf?sequence=1&isAllowed=y));
- REMQ de 0,099 m, Classe A em 1:1.000 e Classe B em 1:500 ([Confins](https://journals.openedition.org/confins/62062));
- com PPK, 0,126 m planimétrico e 0,066 m altimétrico ([Geografares](https://journals.openedition.org/geografares/4002?lang=en)).

A avaliação oficial segue o Decreto 89.817/1984 e a **ET-CQDG** da DSG ([Geoportal EB](https://geoportal.eb.mil.br/portal/images/Documentos/2024/ETCQDG.pdf)). Os valores numéricos das tabelas de PEC não foram extraídos da fonte **[VERIFICAR antes de publicar]**.

O LiDAR **DJI Zenmuse L2** declara precisão de 4 cm na vertical e 5 cm na horizontal em teste controlado, 240.000 pts/s, até 5 retornos e até 2,5 km² por voo ([DJI](https://enterprise.dji.com/pt-br/zenmuse-l2)). No Rio Doce, o LiDAR aerotransportado foi a base da modelagem da cheia de 2020 ([MPF/Lactec](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf)).

A regra prática é LiDAR para vegetação densa, faixas de LT e superfícies de baixa textura, e fotogrametria, mais barata, para pilhas, terraplenagem, cavas e cadastro urbano. Seja honesto na copy: a **estação total ainda é superior em pontos discretos** ([Mackenzie](https://www.mackenzie.br:443/fileadmin/ARQUIVOS/Public/1-mackenzie/universidade/laboratorios/labgeo/2021/ARTIGO_-LEVANTAMENTOS_TOPOGR%C3%81FICOS_UTILIZANDO_DRONES_E_GNSS.pdf)), e um estudo encontrou o drone mais lento que a estação total num levantamento planimétrico ([CONTECC/Confea](https://confea.org.br/midias/uploads-imce/Contecc2021/Civil/COMPARA%C3%87%C3%83O%20DO%20DESEMPENHO%20DE%20LEVANTAMENTOS%20TOPOGR%C3%81FICOS%20PLANIM%C3%89TRICOS%20REALIZADOS%20SOB%20O%20USO%20DE%20VANT%20E%20ESTA%C3%87%C3%83O%20TOTAL.pdf)).

**FAQs para adaptar**
- *Drone substitui a topografia convencional?* Não substitui: complementa. Cobre grandes áreas com milhões de pontos, mas pontos de controle por GNSS e a estação total continuam necessários. Para o georreferenciamento no INCRA, os vértices são medidos com GNSS.
- *Qual a precisão de um levantamento com drone?* Com pontos de controle bem distribuídos, estudos brasileiros chegam à Classe A do PEC-PCD na escala 1:1.000. A M3T comprova o resultado com pontos de verificação independentes **[confirmar prática]**.
- *O drone vê o terreno embaixo da mata?* A fotogrametria não. O LiDAR penetra parcialmente a vegetação e gera o MDT.
- *Precisa de autorização para voar?* Sim. Cadastro no SISANT, autorização no SARPAS/DECEA para cada voo, seguro e, no aerolevantamento, as regras do Ministério da Defesa.
- *Dá para medir volume de pilha de minério ou de brita?* Sim. A volumetria por drone dispensa pessoas sobre a pilha e permite comparar campanhas mensais.

### 6. Batimetria e topobatimetria

**O que é.** Medição da profundidade e do relevo do fundo de reservatórios, rios, lagoas e barragens com **ecobatímetro** integrado a GNSS RTK, embarcado em barco ou em barco autônomo (USV). O monofeixe atende volumes e assoreamento. O multifeixe dá cobertura total do fundo para estruturas e travessias. A **dupla frequência** (por exemplo, 200 kHz e 24 kHz) estima a espessura da lama: a frequência alta reflete no topo do sedimento e a baixa penetra até a camada mais consolidada ([Embratop/Satlab](https://www.embratop.com.br/?p=26827)). Essa estimativa precisa ser calibrada com amostras ([FURG](https://ocean.furg.br/images/Dissertacaovfinal_Carolina_dezotti.pdf)). Fundida com a topografia das margens, a batimetria gera um MDT contínuo terra–água.

**Quando o cliente precisa.**
- **Hidrelétricas:** atualizar a curva cota-área-volume (CAV) e monitorar o assoreamento.
- **Saneamento:** medir o lodo em lagoas de estabilização e o volume útil de captações.
- **Mineração:** volume e borda livre de barragens e cavas inundadas, apoio a dam break e descaracterização.
- **Dragagem:** medição antes e depois da obra.
- **Obras e estudos:** travessias, pontes e captações; modelagem de cheias.

**Base legal e normativa, com as atualizações.**
- **NORMAM-501/DHN.** A NORMAM-25 foi renumerada como **NORMAM-501/DHN** pela Portaria DHN/DGN/MB 19/2023 ([Marinha](https://www.marinha.mil.br/sites/default/files/atos-normativos/dhn/portaria-dhn-dgn-mb-19-2023-normam-501.html)). Executantes não isentos se inscrevem no **CEELH**. A Categoria A produz dados para cartas náuticas e segue obrigatoriamente a S-44. A Categoria B não tem esse propósito e apenas recomenda os procedimentos da A ([gov.br](https://www.gov.br/pt-br/servicos/obter-servicos-sobre-controle-de-levantamentos-hidrograficos)). Quais isenções valem para reservatórios e lagoas artificiais **não foi confirmado [VERIFICAR]**.
- **S-44 (OHI).** *(Corrigido na revisão cruzada.)* A edição vigente é a **6.2.0** (out/2024), **adotada pela OHI em abril/2025** (CL 21/2025), que substituiu a 6.1.0; a "Ordem Exclusiva" vem da 6ª edição ([IHO](https://iho.int/en/standards-and-specifications); ver `docs/servicos/04-batimetria.md`). Existe versão em português ([IHO PT](https://iho.int/uploads/user/pubs/standards/s-44/20211216_S-44_Ed6_2.0.1_Portugues_v2F.pdf)). Os coeficientes por ordem vêm de conhecimento geral **[VERIFICAR na Tabela 1]**.
- **Resolução Conjunta ANA/ANEEL 127/2022** (vigente desde 01/01/2023). **Revogou a 3/2010** e rege a atualização da CAV em usinas despachadas pelo ONS: a primeira atualização ocorre depois de 10 anos de operação, e assoreamento anormal pode antecipá-la ([ANA](https://www.gov.br/ana/pt-br/assuntos/noticias-e-eventos/noticias/ana-lanca-manual-com-diretrizes-para-elaboracao-de-projetos-de-instalacao-de-estacoes-hidrologicas-relacionadas-a-empreendimentos-hidreletricos/diretrizes-projeto-instalacao-res-127-2023.pdf)). Os documentos oficiais da ANA (Voto 169/2021 e Perguntas e Respostas, lidos na íntegra na ficha 04) confirmam que não há mais levantamento completo a cada 10 anos: depois do levantamento aos 10 anos, o assoreamento segue por seções de controle ([ANA, minuta](https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/monitoramento-hidrologico/monitoramento-hidrologico-do-setor-eletrico/resolucao-conjunta-ana-aneel-127-2022/MinutaPerguntaseRespostasResoluoConjunta127_2022.pdf)).
- **Mineração.** A **Res. ANM 220/2025** (16/10/2025) substitui a 95/2022, que fica revogada a partir de **02/08/2027** ([ANM](https://www.gov.br/anm/pt-br/assuntos/noticias/nova-resolucao-reforca-seguranca-de-barragens-no-pais)).
- **Barragens de água em MG.** Seguem a **Portaria IGAM 08/2023** ([Demarest](https://www.demarest.com.br/portaria-igam-no-08-de-17-de-marco-de-2023/)).
- **Norma ABNT.** Não existe norma ABNT específica de batimetria. O apoio topográfico segue a NBR 13133.

**Processo.**
1. Planejamento das linhas de sondagem, transversais, mais linhas de verificação.
2. Calibração: velocidade do som, calado do transdutor, latência.
3. Posicionamento RTK em SIRGAS2000, com datum vertical declarado.
4. Redução de nível.
5. Limpeza de dados.
6. Interpolação e MDT.
7. Fusão com a topografia das margens até a cota máxima.
8. Volumes, CAV e relatório.

Os detalhes do processo são **[conhecimento geral, verificar]**.

**Entregáveis.** Planta batimétrica, MDT submerso e integrado, curvas isobatimétricas, seções, curva e tabela CAV, volumes (assoreamento, lodo, dragagem) e relatório com metodologia, calibrações, incertezas e ART. Formatos: DWG, SHP, GeoTIFF, XYZ/LAS e XLSX.

**Tecnologia e precisão.** O ecobatímetro CHCNAV D230, da marca que aparece no folder, declara 200 kHz, faixa de 0,15 a 200 m e precisão de **0,01 m + 0,1% da profundidade** ([CHCNAV D230](https://pdf.directindustry.com/pdf/chc-navigation-chcnav/d230-ds-en/174453-765196.html)). O modelo exato da M3T não foi verificado **[CONFIRMAR COM CLIENTE]**. Os USVs CHCNAV Apache 3 e Apache 4 (este com ADCP para vazão) mostram o estado da arte em barcos autônomos ([CHCNAV Apache 4](https://geospatial.chcnav.com/products/chcnav-Apache-4)).

Na prática, a incerteza total fica na ordem de decímetros, não de centímetros. No saneamento, o critério clássico manda limpar a lagoa quando o lodo ocupa cerca de **1/3 da altura útil**, e foram medidas taxas de acúmulo de cerca de 10 a 18 cm/ano ([Redalyc](https://www.redalyc.org/journal/5769/576962806025/576962806025.pdf); [ASSEMAE](https://saneamentobasico.com.br/wp-content/uploads/2019/09/RETIRADA-DE-LODO-DE-LAGOAS-DE-ESTABILIZA%C3%87%C3%83O-COM-M%C3%81QUINA.pdf)).

**FAQs para adaptar**
- *O que é batimetria e quando fazer?* É o "levantamento topográfico do fundo". Faça para conhecer o volume real, medir assoreamento ou lodo, atender a ANA/ANEEL ou a fiscalização de barragens, e antes e depois de dragagens.
- *De quanto em quanto tempo?* Hidrelétricas despachadas pelo ONS seguem a Res. 127/2022. Em lagoas de ETE, campanhas periódicas até o lodo se aproximar de 1/3 da altura útil. Também depois de grandes cheias.
- *Precisa de autorização da Marinha?* A NORMAM-501 vale para águas interiores. A batimetria de engenharia tende a ser Categoria B, mas é preciso confirmar caso a caso, principalmente em trechos navegáveis.
- *Dá para medir a lama?* Sim, com dupla frequência e/ou sondagem física, calibrada com amostras.
- *Monofeixe ou multifeixe?* O monofeixe atende volume e assoreamento. O multifeixe serve para inspeção de estruturas e cobertura total.
- *Como entram as margens?* Com GNSS ou drone na faixa seca, num modelo único.

### 7. Levantamento híbrido

**O que é.** É o diferencial que a M3T anuncia: combinar as técnicas e escolher **o método mais adequado para cada trecho do terreno**, sem perder a rastreabilidade ao SGB. Nas notas, a combinação tem cinco camadas:
1. **Rede de apoio** de marcos com GNSS estático, amarrada à RBMC, processada no IBGE-PPP e com altitudes pelo hgeoHNOR2020.
2. **RTK/NTRIP** nas áreas abertas, pela produtividade.
3. **Estação total**, inclusive robótica, onde o GNSS falha: sob mata, junto a prédios e taludes, em galpões e na locação milimétrica.
4. **Nível** onde a cota manda: esgoto, drenagem, recalques.
5. **Drone e LiDAR** para grandes áreas, pilhas e cavas, sempre com pontos de controle e verificação medidos pelas camadas 1 a 3.

**Base normativa.** A NBR 13133:2021 admite o laser scanner desde que apoiado em pontos GNSS ou de poligonal ([COBRAC/UFSC](https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10632/9068/39353)). A literatura descreve levantamentos as built com "GPS associado à estação total" georreferenciados ao SGB, que é exatamente o modelo híbrido ([COBRAC/UFSC](https://ojs.sites.ufsc.br/index.php/cobrac/article/download/10076/8554/37724)). Para o PEC-PCD dos produtos aéreos, vale a ET-CQDG.

**Quando o cliente precisa.** Quando o terreno tem partes muito diferentes entre si: fazenda com pasto e mata ciliar; obra linear que cruza cidade e campo; mina com cava aberta e instalações cobertas; reservatório com espelho d'água e margens (aqui entra a topobatimetria).

**Entregáveis.** Um único modelo integrado (MDT, planta, nuvem) num só referencial, com relatório que indica o método e a acurácia de cada parte.

**FAQs para adaptar**
- *O que é levantamento híbrido?* É usar GNSS, estação total, nível, drone e laser scanner juntos, cada um onde rende mais, num único referencial.
- *Por que não usar só drone?* Porque a fotogrametria não vê o solo sob a vegetação e precisa de pontos de controle no terreno para ter acurácia comprovada.
- *O resultado fica com precisões diferentes?* Cada parte é levantada com a precisão adequada à finalidade, e o relatório documenta a acurácia de cada método.

### 8. Laser scanner 3D (TLS, móvel e SLAM)

**O que é.** Captura sem contato de milhões de pontos por segundo, que forma uma "nuvem" 3D do que existe. Há três tipos. O **TLS** (em tripé) é o de maior precisão, milimétrica. O **MLS** (em veículo) atende rodovias e túneis. O **SLAM** (portátil) serve em interiores e galerias sem GNSS. Os registros por alvos, nuvem a nuvem e georreferenciamento por pontos topográficos, assim como as precisões típicas desses tipos, são **[conhecimento técnico geral — conferir]**.

**Quando o cliente precisa.** As built de instalações industriais, casas de força e estruturas de usinas; Scan-to-BIM para retrofit e ampliações (siderurgia, mineração); detecção de interferências de tubulação; análise de deformação ao longo do tempo; patrimônio histórico e fachadas; volumes em áreas fechadas.

**Base normativa.** A NBR 13133:2021 recomenda o laser scanner apoiado em GNSS ou poligonal. O BIM é obrigatório por fases em obras federais pelo **Decreto 10.306/2020**: 2021 para projetos, 2024 para execução, **2028** para gestão pós-obra ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10306.htm)). O **Decreto 11.888/2024** instituiu a nova Estratégia BIM BR e revogou o 9.983/2019 ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/D11888.htm)). A Lei 14.133/2021, art. 19, § 3º, prefere o BIM "sempre que adequado". A série NBR ISO 19650 foi publicada no Brasil em 2022, segundo fonte secundária. Não se confirmou se o Decreto 11.888 alterou os prazos do 10.306 **[VERIFICAR]**.

**Processo.**
1. Planejamento das estações e alvos.
2. Rede de apoio topográfica.
3. Escaneamento.
4. Registro e georreferenciamento das nuvens.
5. Limpeza.
6. Modelagem (CAD/BIM) com nível de detalhe acordado.
7. Controle de qualidade e entrega.

**Entregáveis.** Nuvem de pontos colorida (E57/LAS/RCP), malha 3D, plantas, cortes e fachadas as built, modelo BIM (Revit/IFC, tipicamente LOD 200–300 no Scan-to-BIM), mapa de desvios entre nuvem e projeto, análise de deformação, base para gêmeo digital e tour 360°. Os níveis de LOD são **[conhecimento geral — conferir]**.

**Tecnologia e precisão.** O folder da M3T mostra um equipamento do tipo **RIEGL VZ-400i**: alcance de até 800 m (opcional), 1,2 MHz de taxa de pulsos e até 500.000 medições/s ([RIEGL](https://www.rieglusa.com/wp-content/uploads/vz-400i-infosheet1.pdf)). A precisão oficial desse modelo não foi lida, e o equipamento que a M3T possui não foi confirmado **[CONFIRMAR COM CLIENTE]**. Como referência de mercado, a família Leica RTC declara precisão 3D de **4 mm a 10 m** e 8 mm a 20 m, com até 2 milhões de pts/s ([Leica](https://leica-geosystems.com/-/media/files/leicageosystems/products/laser-scanner/leica-rtc-series/comparison-chart/tls%20comparison%20chart%200626%20pt-br%20lr.pdf)).

**FAQs para adaptar**
- *Preciso parar a operação para escanear?* Em geral não. A medição é sem contato e rápida, mas depende das condições de segurança do local.
- *O que recebo além da nuvem de pontos?* Plantas, cortes, fachadas e/ou modelo BIM, conforme o escopo e o nível de detalhe combinados.
- *Qual a precisão?* Milimétrica por estação. O georreferenciamento a pontos topográficos garante a coerência do conjunto.
- *Laser scanner ou drone?* O scanner serve para estruturas, interiores e detalhes. O drone serve para grandes áreas abertas. Muitas vezes os dois são combinados.

### 9. Marcos (implantação, preservação e elemento de marca)

**O que é.** Materialização física dos vértices do levantamento. São marcos de apoio, marcos de divisa e marcos tipo "M" do SIGEF, com código único. O IBGE tem padronização de marcos geodésicos e um serviço de **homologação** que integra marcos de terceiros ao SGB ([gov.br](https://www.gov.br/pt-br/servicos/homologar-marcos-geodesicos)).

**Quando o cliente precisa.** No georreferenciamento rural, na implantação de loteamento, nas redes de apoio de obra, nas perícias demarcatórias (depois da sentença o perito implanta os marcos, CPC arts. 579 e 580 ([Aurum](https://www.aurum.com.br/blog/novo-cpc-comentado/art-569-a-598-cpc/))) e na reconstituição de divisas.

**Base legal.** DL 243/1967, art. 13, para marcos geodésicos, e CP art. 161 para marcos de divisa (ver a seção de fundamentos). As especificações físicas do marco INCRA (material, dimensões, chapa) não foram verificadas **[VERIFICAR]**. Também não se confirmou se a Lei 6.015 contém dispositivo sobre a destruição de marcos **[VERIFICAR]**.

**FAQs para adaptar**
- *Por que meu terreno tem um marco com o nome da M3T?* É um vértice materializado do levantamento, com código único no SIGEF. Ele serve para reconstituir as divisas.
- *Posso remover o marco?* Não. Remover ou deslocar marco de divisa para se apropriar de área alheia é crime (CP, art. 161), e a remoção compromete o levantamento.
- *O marco foi destruído. E agora?* A partir das coordenadas registradas, o marco pode ser reimplantado no mesmo ponto.

---

## Setores atendidos: onde a topografia gera valor e obrigação

As notas não descrevem nenhum contrato da M3T com COPASA, CEMIG, CSN, Toledo, Renova ou TJMG. O conteúdo abaixo é **contexto setorial**. A copy não deve afirmar escopo, volume ou datas de serviços prestados a esses clientes sem confirmação.

### Obras civis e pesadas: topografia em todo o ciclo de vida

**Base legal.** A Lei 14.133/2021, art. 6º, XXV, "a", exige levantamento topográfico e cadastral no projeto básico. Para o TCU, a contratação integrada é a única hipótese de dispensa do projeto básico prévio ([TCU](https://licitacoesecontratos.tcu.gov.br/4-4-3-projeto-basico-pb)). O art. 19, § 3º, prefere o BIM. No DNIT, há a IPR-726 (diretrizes de projetos rodoviários) e as ISF-203 e ISF-204 (estudos topográficos ferroviários) ([DNIT IPR-726](https://www.gov.br/dnit/pt-br/assuntos/planejamento-e-pesquisa/ipr/coletanea-de-manuais/vigentes/ipr_726_3aedicao_2006.pdf); [DNIT ISF](https://www.gov.br/dnit/pt-br/ferrovias/instrucoes-e-procedimentos/instrucoes-de-servicos-ferroviarios)).

**Serviços por fase.** Esta organização é síntese de prática profissional:

| Fase | Serviços |
|---|---|
| Viabilidade | Planialtimetria, MDT, drone |
| Projeto básico e executivo | Cadastral, seções, interferências |
| Implantação | Locação de eixos e gabaritos, notas de serviço |
| Execução | Controle geométrico, medição de corte e aterro para os boletins de medição |
| Operação | Monitoramento de recalques |
| Encerramento | As built |

**Dores.** Topografia deficiente no projeto básico gera aditivos. Medições de terraplenagem são contestadas, e a resposta é volumetria auditável antes e depois.

**FAQs.** *Por que a topografia vem antes do projeto?* Porque a lei a exige no projeto básico e os erros nela se propagam para orçamento e cronograma. *Vocês fazem a medição de terraplenagem?* Sim, por comparação de superfícies, com relatório auditável **[confirmar escopo]**. *O que é as built?* É o registro do que foi efetivamente construído, exigido para receber obras de concessionárias.

### Saneamento: a meta de 2033 puxa cadastro e projeto de redes

**Contexto.** A Lei 14.026/2020 fixou a universalização até **31/12/2033**: 99% da população com água e 90% com coleta e tratamento de esgoto ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202507/cinco-anos-das-alteracoes-ao-marco-legal-do-saneamento-avancos-ajustes-e-metas-para-2033)). O prazo pode ir a 2040 nos casos que a lei admite ([ABCON](https://aesbe.org.br/wp-content/uploads/2026/08/ABCON_Agenda-do-Saneamento-2026_web.pdf)). O investimento está aquém: cerca de R$ 126,97 por habitante por ano, contra mais de R$ 223,82 necessários, segundo o Trata Brasil ([Brasil 61](https://brasil61.com/n/marco-legal-do-saneamento-basico-completa-cinco-anos-com-avancos-limitados-bras2514552)). A ConJur (16/07/2026) aponta que a meta não será cumprida no ritmo atual ([ConJur](https://www.conjur.com.br/2026-jul-16/investimento-em-saneamento-e-insuficiente-para-cumprir-meta-ate-2033//?print=1)).

**Demanda.** A COPASA iniciou levantamento de redes e adutoras em Montes Claros para atualizar seu cadastro técnico ([Agência Minas](https://agenciaminas.mg.gov.br/news/pdf/117743.pdf)). Anúncios de mercado falam num "padrão COPASA" de cadastro, mas o documento não foi localizado **[VERIFICAR]**. Termos de referência de outras contratantes pedem "Levantamento Planialtimétrico Cadastral de Linhas Adutoras, Interceptores e Emissários" com base na NBR 13133 ([SIHS-BA](https://www.ba.gov.br/sihs/sites/site-sihs/files/2025-01/ANEXO___ESTUDOS_E_SERVICOS_TOPOGRAFICOS_SIHS.pdf)).

**Serviços.** Levantamento para projeto de redes, ETAs e ETEs; cadastro técnico georreferenciado de redes (tampas e fundos de PV, com nivelamento geométrico, porque o esgoto corre por gravidade); faixas de servidão de adutoras; batimetria de lagoas e captações.

**FAQs.** *Por que o esgoto exige nivelamento de precisão?* Porque a rede funciona por gravidade, e as declividades e cotas de fundo definem o projeto. *O que é cadastro técnico de redes?* É o mapa georreferenciado das tubulações, poços de visita e equipamentos existentes, base para planejar e operar. *Batimetria ajuda a ETE?* Sim. Ela mede o lodo e indica o momento certo da limpeza.

### Linhas de transmissão e distribuição: perfil, faixa e cadastro fundiário

**Normas.** A **NBR 5422:2024** ("Projeto de linhas aéreas de energia elétrica – Critérios técnicos", publicada em 17/01/2024) substituiu a versão de 1985 e trocou critérios determinísticos por probabilísticos ([O Setor Elétrico](https://www.osetoreletrico.com.br/?p=160419)). O leilão ANEEL de 28/03/2024 ainda especificou a versão de 1985, e um catálogo lista a norma com data 10/2024 **[VERIFICAR na ABNT]**.

**Exigências da CEMIG.** Os documentos de anuência pedem **planta geral georreferenciada da faixa de servidão** e **memoriais descritivos georreferenciados** de cada faixa que atinge o imóvel ([CEMIG GT](https://www.cemig.com.br/wp-content/uploads/2020/09/documentacao-de-anuencia-para-propriedade-cemig-gt.pdf)). As indenizações seguem a **NBR 14653-3** para imóveis rurais ([IBAPE](https://biblioteca.ibape-nacional.com.br/wp-content/uploads/2022/06/TESINA_MarceloRossi.pdf)).

**Demanda.** No Leilão ANEEL 4/2025, o Lote 6 (subestações em Paracatu e Nova Ponte, MG) somou R$ 825 milhões ([O Fator](https://ofator.com.br/informacao/o-resultado-do-leilao-milionario-de-transmissao-de-energia-para-minas-gerais/)). No Leilão 1/2026, os lotes em MG somavam cerca de R$ 3,31 bilhões ([Diário do Comércio](https://diariodocomercio.com.br/economia/leilao-transmissao-energia-investimentos/)).

**Etapas.** As etapas abaixo são prática de mercado:
1. Corredor e traçado, com LiDAR.
2. Perfil e planta para plotação das torres.
3. Faixa e cadastro fundiário.
4. Laudos de indenização.
5. Locação de torres.
6. As built.
7. Na operação, gestão de vegetação na faixa.

**FAQs.** *O que a CEMIG exige do proprietário atingido?* Planta e memoriais georreferenciados da faixa de servidão no imóvel. *Como é calculada a indenização da faixa?* Por laudo de avaliação pela NBR 14653-3, que considera área, terra nua, benfeitorias e perdas. *Por que usar LiDAR em LT?* Porque ele registra cabos e vegetação sob a linha num só voo.

### Mineração e rochas ornamentais: volumes, ANM e barragens

**Regulação.** O **RAL** é obrigação anual de todos os titulares de lavra, via RALWeb. A ANM recebeu mais de 13,5 mil em 2024, com prazo informado de 31 de março **[confirmar]** ([ANM](https://www.gov.br/anm/pt-br/assuntos/acesso-a-sistemas/relatorio-anual-de-lavra-ral)). Para barragens:
- a **Lei MG 23.291/2019** ("Mar de Lama Nunca Mais") proibiu o alteamento a montante no estado ([Migalhas](https://www.migalhas.com.br/depeso/345120/evolucao-da-legislacao-de-barragens-de-mineracao-no-brasil));
- a **Lei 14.066/2020** levou essa proibição para a PNSB e criou a fase de descaracterização ([Planalto](https://planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14066.htm));
- a **Res. ANM 95/2022** está sendo substituída pela **220/2025**, com revogação em 02/08/2027 e revisão periódica de segurança por equipes independentes ([ANM](https://www.gov.br/anm/pt-br/assuntos/noticias/nova-resolucao-reforca-seguranca-de-barragens-no-pais)). Se a 220/2025 exige batimetria ou volume medido não foi verificado.

**Serviços.** Levantamento de cava e frentes de lavra, volumetria de pilhas (drone ou laser), reconciliação mina–planta, plantas para a ANM e o licenciamento, monitoramento de barragens e batimetria de reservatórios. Nas pedreiras de granito da divisa, entram ainda o confronto da poligonal do título ANM com a área efetivamente lavrada e a cubagem de blocos e rejeitos. Essas aplicações são inferências de prática.

**FAQs.** *Com que frequência medir as pilhas?* Mensal ou trimestralmente, para inventário e comparação multitemporal (inferência; defina com o cliente). *Drone mede pilha com segurança?* Sim, sem pessoas sobre a pilha ou perto dos equipamentos. *A topografia ajuda no RAL?* Sim, com as plantas e os volumes que sustentam o relatório anual. O conteúdo exato exigido em planta não foi confirmado.

### Reparação do Rio Doce: o cliente histórico mudou de natureza

O Acordo de Repactuação foi assinado em **25/10/2024** e homologado pelo STF em **06/11/2024**, com reparação que "chegará a R$ 170 bilhões" ([Governo de MG](https://www.mg.gov.br/riodoce/pagina/o-acordo-de-reparacao-do-rio-doce); [Agência Minas](https://www.agenciaminas.mg.gov.br/noticia/novo-acordo-de-mariana-poder-publico-responsabiliza-mineradoras-e-reparacao-de-prejuizos-causados-por-rompimento-de-barragem-chegara-a-r-170-bilhoes)). O acordo previu a extinção da Fundação Renova. Fonte corporativa da BHP dá a extinção formal em **03/11/2025** ([BHP](https://www.bhp.com/es/news/articles/2026/04/relatorio-do-trf-6-detalha-progressos-na-reparacao-da-bacia-do-rio-doce)) **[VERIFICAR no relatório do TRF-6]**. A Samarco assumiu os projetos em andamento, e o Poder Público assumiu os ainda não iniciados ([Itatiaia](https://www.itatiaia.com.br/brasil/sudeste/mg/acordo-de-mariana-samarco-detalha-transicao-que-vai-extinguir-a-fundacao-renova/)). Por isso, **"Fundação Renova" deve aparecer como cliente histórico**, com redação genérica do tipo "projetos de reparação socioambiental na bacia do Rio Doce". A demanda futura virá da Samarco e de licitações públicas regidas pela Lei 14.133. A escala do tema dá contexto: dos cerca de 54,4 milhões de m³ armazenados em Fundão, 44,1 milhões de m³ de rejeito foram liberados, e a ANA levantou 160 seções batimétricas para modelar a cheia de 2020 ([MPF/Lactec](https://www.mpf.mp.br/grandes-casos/caso-samarco/documentos/relatorios-lactec/2021/tomo-i/volume-i/acompanhamento_tomo-i_vol-1_contextualizacao_parte2.pdf)).

### Consultoria técnica e perícia judicial

O CPC, arts. 465 e 466, determina que o juiz nomeie "perito especializado". As partes indicam assistentes técnicos em 15 dias, e o perito deve avisar os assistentes das diligências com pelo menos 5 dias de antecedência ([Migalhas](https://www.migalhas.com.br/coluna/jurisprudencia-do-cpc/426917/arts-464-473-do-cpc--prova-pericial)). Na ação demarcatória, o perito levanta a linha demarcanda (art. 579) e fundamenta o laudo em "títulos, marcos, rumos, a fama da vizinhança" (art. 580) ([Aurum](https://www.aurum.com.br/blog/novo-cpc-comentado/art-569-a-598-cpc/)). O **TJ-SP considerou falha uma perícia demarcatória feita por engenheiro civil sem especialidade em agrimensura** ([Migalhas](https://www.migalhas.com.br/depeso/339443/pericias-de-agrimensura-requeridas-pelo-tj-sp)). É um argumento direto a favor de um escritório de agrimensura.

Os serviços possíveis são assistência técnica às partes, perícias demarcatórias, divisórias, de usucapião e de sobreposição, laudos de avaliação e servidão (NBR 14653) e vistorias cautelares de vizinhança. Sobre o TJMG como cliente exibido, **não afirme tipo, volume ou comarca** das perícias. As regras de cadastro de peritos do TJMG não foram verificadas.

**FAQs.** *Posso contratar um assistente técnico para acompanhar a perícia?* Sim. A parte indica o assistente em 15 dias da intimação, e ele acompanha as diligências. *Por que o perito deve ser agrimensor?* Porque a demarcação exige competência específica, e há decisão anulando perícia de profissional sem essa especialidade. *O georreferenciamento evita perícia?* Pode evitar. O CPC, art. 573, permitiria dispensar a prova pericial em imóvel georreferenciado e averbado **[VERIFICAR]**.

---

## Pendências a confirmar com o cliente

| # | Pendência | Por que importa |
|---|---|---|
| 1 | **CNPJ e razão social atuais da M3T** e vínculo com a Mensur Serviços e Projetos Ltda (CNPJ 17.928.601/0001-61, BH, 2013) | Política de privacidade (controlador), schema, rodapé, prova de "desde 2013" |
| 2 | **CNAE principal** (esperado 7119-7/01, não confirmado) e endereço cadastral em Mantena | Coerência do NAP no Google e no CNPJ |
| 3 | **Nome completo do responsável técnico, título (engenheiro agrimensor? técnico?) e nº CREA-MG ou CRT** | Credibilidade e exigência ética de identificar o profissional |
| 4 | **Credenciamento INCRA e significado de "GIX"** (hipótese: código do credenciado; "M 0208" = 208º marco) | Página de georreferenciamento e história dos marcos |
| 5 | Visto ou registro no **CREA-ES** | Barra de São Francisco fica a 8,8 km; atender o noroeste capixaba |
| 6 | **Drones:** cadastro SISANT, homologação ANATEL, pilotos aprovados no exame da ANAC (obrigatório a partir de 01/01/2027), seguro RBAC 100, uso do SARPAS | Afirmar conformidade só se for real |
| 7 | **Inscrição no Ministério da Defesa (SisCLATEN) e categoria** | Pré-requisito em editais; não anunciar "aerolevantamento" sem ela |
| 8 | Inscrição no **CEELH/Marinha** (NORMAM-501), se houver demanda Categoria A | Página de batimetria |
| 9 | **Lista real de equipamentos e modelos** (GNSS, estação total, nível, drone, LiDAR, ecobatímetro CHCNAV, laser scanner tipo RIEGL VZ-400i) | Concorrentes citam modelos; não inventar |
| 10 | ~~Autorização para usar os logos~~ **Resolvido:** uso autorizado pelo dono do projeto em 10/12/2026 (ver `CLAUDE.md`) | — |
| 11 | **Fundação Renova como cliente histórico:** período, tipo de serviço e se foi contrato direto ou via terceiros | A Renova foi extinta; redação no passado |
| 12 | Descrição factual de cases (escopo, município, ano, área em ha, km, precisão) e fotos de campo | Portfólio com números |
| 13 | **Telefone local (33)**, se existir; confirmar que (31) 9 9866-9491 é o número comercial | Confiança local (Mantena usa DDD 33) |
| 14 | **Fotos originais em alta resolução e logo em vetor** (SVG/AI/PDF) | Site atual tem imagens de ~590 px |
| 15 | Mascote formiga: manter, onde e com que tom | Identidade |
| 16 | Área de atendimento oficial (lista de municípios MG/ES) | Páginas `/atendimento/[cidade]` e `areaServed` |
| 17 | ~~Faixas de preço~~ **Resolvido:** nenhum preço no site (decisão do projeto). Prazos típicos só para uso no atendimento, nunca prometidos no site sem confirmação | Nenhuma fonte pública sustenta números |
| 18 | Se a M3T segue a S-44 e a NORMAM-501 na batimetria e se comprova a acurácia aérea por pontos de verificação | Só afirmar a prática real |
| 19 | Atuação em perícias (TJMG): nomeação como perito, assistência técnica ou ambos; cadastro de peritos | Página de consultoria |
| 20 | Perfis em Google, Instagram e LinkedIn a criar ou vincular | NAP e `sameAs` |

---

## Alertas: não publicar sem verificar

Estes pontos se apoiam só em trechos de busca, fontes secundárias ou conhecimento prévio do pesquisador, ou têm fontes divergentes.

| Afirmação | Problema | Ação |
|---|---|---|
| Prazo do georreferenciamento rural "21/10/2029" | MDA fala em 21/11/2029; decreto não lido no Planalto | Escrever "até 2029" |
| Liminar de 07/05/2026 exige certificação acima de 100 ha | Decisão provisória; corte 100 ou 101 ha; faixa de 25 a 100 ha incerta; status após jun/2026 desconhecido | Conferir antes de publicar e revisar a página periodicamente |
| PL que estende o prazo a 2030 e a leitura do Migalhas de "suspensão da certificação" | Não aprovado ou minoritário | Não citar como regra |
| ~~Manual Técnico INCRA 2ª ed. (Portaria 2.502/2022)~~ | **Resolvido na revisão cruzada:** MTGIR 2ª ed. lido na íntegra (ficha 02); vigente desde 30/12/2022 | Citar o MTGIR 2ª ed.; a NTGIR 3ª ed. é a norma anterior |
| ~~Dispensa de anuência como "§ 13 do art. 176"~~ | **Resolvido:** § 13 incluído pela Lei 13.838/2019 (texto da Câmara, ficha 02) | Citar "Lei 13.838/2019"; nunca atribuir à Lei 14.382/2022 |
| Módulo fiscal de 30 ha e FMP de 2 ha em Mantena; módulos do ES | Fontes secundárias únicas | Conferir na consulta "Índices Básicos" do INCRA |
| Prov. Conjunto 142/2025 permite escritura sem georreferenciamento | Redação não conferida | Verificar no TJMG |
| Prazo de adesão ao SINTER (31/12/2026 ou 01/01/2027) e cronograma do CIB | Divergência | Não datar |
| Arts. 3º, 4º III, 16 § 1º, 37 da Lei 6.766; art. 28 e art. 13 § 1º da Lei 13.465; CPC arts. 571, 573 e parágrafo único do 580 | Conhecimento prévio, sem fonte lida | Conferir no Planalto |
| 90 dias para a prefeitura aprovar loteamento | Blog jurídico | Não citar |
| Numeração dos arts. do Prov. CNJ 149/2023 (401, 403, 407) | Divergência entre fontes | Citar o provimento sem artigo, ou conferir |
| Tabelas de tolerância da NBR 13133:2021 (inclusive "12 mm√K") | Não obtidas | Não publicar números |
| Partes e vigência da NBR 14645 e da NBR 15777 | Divergência entre notas | Conferir no catálogo ABNT |
| Valores do PEC-PCD | Classe A (0,28 mm / EP 0,17 mm; altimetria 0,27 / EP 1/6 da equidistância) confirmada por trabalhos acadêmicos que reproduzem a ET-ADGV (ficha 03); classes B–D não conferidas | Publicar só a Classe A com fonte; extrair B–D da ET-CQDG |
| Coeficientes da S-44 (a, b, THU) e o exemplo de TVU ≈ 26 cm | Conferidos em fonte acadêmica que reproduz a norma (ficha 04); PDF da OHI não lido | Conferir na Tabela 1 da S-44 6.2.0 |
| RBAC 100: limite de 25 kg, itens 100.13(b) e 100.37, SISANT abaixo de 250 g; nome "SARPAS NG"; prazos do SARPAS | Fontes secundárias, divergentes | Conferir nas Resoluções 805/806 |
| Dispensa de inscrição no MD para drones (art. 14 e art. 38 da Port. 3.703/2021); "1 em cada 6 empresas inscritas" | Controverso ou não verificado | Não citar |
| ~~Periodicidade da CAV na Res. ANA/ANEEL 127/2022~~ | **Resolvido** com documentos oficiais da ANA lidos na íntegra (ficha 04): levantamento aos 10 anos de operação comercial (usinas despachadas pelo ONS); depois, seções de controle, sem novo levantamento completo a cada 10 anos | Artigo exato da resolução [VERIFICAR] |
| Isenções da NORMAM-501 para reservatórios e lagoas | Texto integral não lido | Não afirmar "não precisa de autorização" |
| Extinção da Renova em 03/11/2025 | Fonte corporativa (BHP) via resumo | Conferir no relatório do TRF-6 |
| Valores totais para universalizar o saneamento (R$ 893 bi, R$ 1,2 tri) e "universalização só em 2070" | Divergentes ou não verificados | Não citar |
| "Padrão COPASA" de cadastro | Documento não localizado | Não citar |
| Resultado do 2º leilão de transmissão de 2026 (R$ 8,9 bi) | Não confirmado em fonte ANEEL | Não citar |
| Prazo do RAL em 31/03 | Confirmar a página atual da ANM | Conferir |
| Data da NBR 5422 (01/2024 ou 10/2024) e adoção em editais | Divergência | Citar "NBR 5422:2024" sem mês |
| Decreto 11.888/2024 mantém os prazos do 10.306/2020 | Não confirmado | Citar as fases com ressalva |
| Lei 5.194/1966 exige nome e registro em anúncios; artigos de publicidade do Código de Ética | Conhecimento prévio | Conferir; na dúvida, exibir RT e CREA |
| Rich result de FAQ restrito a sites de governo e saúde | Conhecimento de ago/2023 | Reconferir na documentação do Google |
| Qualquer dado sobre M3T/Mensur (CNPJ, sócios, Renato Silva) | Agregador, vínculo não confirmado | Só com confirmação do cliente |
| Atribuição de cada prazo antigo do Decreto 4.449 a cada decreto (7.620/2011, 9.311/2018) | Conhecimento prévio | Não detalhar o histórico |
| Precisões de drone, LiDAR e scanner "da M3T" | Os números citados são de estudos e fabricantes, não da empresa | Atribuir a fonte ou medir |

---

## Conclusão

A principal descoberta é que a autoridade técnica do site depende menos de adjetivos e mais de **datas e números de norma corretos**. Em dezembro de 2026, quase todos os temas do folder passaram por troca de regra recente: RBAC 100, ICA 100-40/2026, NORMAM-501, Res. 127/2022, Res. ANM 220/2025, NBR 13133:2021, NBR 5422:2024 e o vaivém do georreferenciamento rural. Isso favorece a M3T: concorrentes que ainda citam RBAC-E 94, NORMAM-25 ou "NBR 13133/94" parecem desatualizados para o cliente técnico (concessionárias, mineradoras, Judiciário). O risco é o mesmo para o próprio site. A página de georreferenciamento rural, em especial, precisa de uma data de "atualizado em" e de revisão sempre que a liminar mudar.

O segundo ponto é que a vantagem competitiva da M3T é real, mas ainda não está comprovada em público. Carteira institucional rara no interior, oferta integrada que vai do GNSS à batimetria e ao laser scanner, marcos codificados e um vazio digital na divisa MG–ES formam uma posição forte. Só que cada um desses ativos depende de uma confirmação do cliente: RT e CREA, código GIX, inscrição no MD, autorização de logos e equipamentos reais. A ordem prática é corrigir já o link do WhatsApp, fechar as pendências da tabela e só então publicar as páginas de serviço com as afirmações de conformidade. Um site que prova a habilitação técnica converte mais do que um que só a afirma, e o Código de Ética e a LGPD apontam na mesma direção.
