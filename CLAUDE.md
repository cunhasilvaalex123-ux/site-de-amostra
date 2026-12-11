# MEMÓRIA DO PROJETO — SITE OFICIAL DA M3T ENGENHARIA E AGRIMENSURA

> Lido automaticamente pelo Claude em toda sessão neste repositório. Decisões do dono do projeto.

## CLIENTE (FECHADO NA PALESTRA — PRIMEIRO SITE OFICIAL)
- M3T Engenharia e Agrimensura (antiga Mensur, desde 2013), Mantena-MG. Domínio já existente: **m3t.com.br** (manter).
- Contato: Renato — WhatsApp (31) 99866-9491 → `5531998669491` | renato@m3t.com.br | Rua Hayda de Souza 195, Santos Prates I, Mantena-MG.
- **WHATSAPP DOS BOTÕES (DECIDIDO PELO DONO EM 10/12/2026): (31) 99174-5368 → `5531991745368`.** Todos os botões/links de WhatsApp do site novo (orçamento, mascote, CTAs, cards) vão para esse número. Fica em `m3t-site/src/config/empresa.ts`.
- ⚠️ O site atual tem o link do WhatsApp ERRADO (`5531988669491`). O número (31) 99866-9491 do Renato aparece nos marcos de concreto da M3T.
- Material: `media-source/m3t/` (PDF, imagens, cópia do site atual). Pesquisa: `reports/Base de conhecimento M3T topografia.md`, `research_notes/`, `docs/servicos/`.

## "NOSSOS SERVIÇOS" — O OURO DO SITE (NESTA ORDEM)
1. TOPOGRAFIA
2. GEORREFERENCIAMENTO RURAL E URBANO
3. LEVANTAMENTO AÉREO (drones)
4. LEVANTAMENTO BATIMÉTRICO — DESTAQUE: A M3T É UMA DAS ÚNICAS DA REGIÃO QUE FAZ
5. LEVANTAMENTO HÍBRIDO
6. LASER SCANNER 3D
Cada serviço tem seu estudo aprofundado em `docs/servicos/0N-*.md`.

## DECISÃO 1 — O SISTEMA DE ORÇAMENTO DO GEOMARCO VAI PARA O SITE DA M3T
- ORIGEM: https://geomarco-chi6.onrender.com (código salvo em `media-source/referencias/geomarco/`; lógica em `js/main.js` → `calcularOrcamento`, `linkWhats`; dados em `js/config.js`).
- REAPROVEITAR O FLUXO: O CLIENTE ESCOLHE O SERVIÇO, INFORMA ÁREA/TAMANHO DO TERRENO (m², ha, alqueire), DESENHA NO MAPA SE QUISER, CARACTERÍSTICAS, LOCAL, NOME, CIDADE E WHATSAPP → TUDO VAI PRONTO PARA O WHATSAPP DO PROFISSIONAL DA M3T.
- **SEM PREÇOS. NENHUM VALOR, FAIXA, ESTIMATIVA OU "A PARTIR DE" APARECE NO SITE.** QUEM DÁ O PREÇO É O PROFISSIONAL, PELO WHATSAPP. REMOVER tabela de preços, `cobranca`, faixa estimada, detalhamento do cálculo e qualquer texto que fale em "estimativa de preço". Prazos também não são prometidos sem confirmação da M3T.
- Serviços do formulário = os 6 serviços da M3T (não os do GeoMarco).

## DECISÃO 1B — O CARROSSEL DE SERVIÇOS DO GEOMARCO TAMBÉM PERMANECE
- ORIGEM: seção `#servicos` do GeoMarco — "coverflow" (arrastar para o lado; cada card mostra o serviço e o que ele faz; tocar no card do centro abre o orçamento daquele serviço). Código: `index.html` (`#coverflow`) + `js/main.js` (bloco "COVERFLOW" e "SERVIÇOS — carrossel + cards") + `css/style.css`.
- CONFIGURAR PARA A M3T: os 6 serviços na ordem oficial, textos da base de conhecimento (`docs/servicos/`), fotos reais da M3T, cores da marca.
- SEM PREÇO E SEM "A PARTIR DE" nos cards; remover a nota "valores a partir de são exemplos". Toque no card → abre o orçamento já com o serviço selecionado → WhatsApp.

## DECISÃO 2 — ANIMAÇÃO DE ENTRADA DO SITE "TOPOGRAFIA E AGRIMENSURA"
- ORIGEM: https://topografia-agrimensura.onrender.com (Next.js; código-fonte NÃO está neste repositório — reconstruir a partir da referência `media-source/referencias/topografia-agrimensura/abertura-sequencia.jpg`).
- REAPROVEITAR: abertura com o texto TOPOGRAFIA / AGRIMENSURA em contorno que se preenche → hero com O PROFISSIONAL RECORTADO (SEM FUNDO) NA FRENTE DO TÍTULO GRANDE.
- TROCAR O ENGENHEIRO GENÉRICO PELA FOTO REAL DO PROFISSIONAL DA M3T (pendente: foto em alta, fundo removido, autorização de uso de imagem).
- Adaptar à identidade da M3T: azul-marinho + verde do logo, curvas de nível, slogan "A Medida certa para avanços precisos".

## DECISÃO 4 — ANIMAÇÕES DO SITE "GEOFORMA" VÃO PARA O SITE DA M3T
- ORIGEM: https://geoforma.onrender.com (React + Three.js/WebGL; bundle compilado salvo em `media-source/referencias/geoforma/` + capturas `sheet-0..4.jpg`). O código-fonte original NÃO está aqui: reconstruir a partir do bundle e das capturas.
- REAPROVEITAR:
  1. ANIMAÇÃO DE ABERTURA (letras do nome acendendo com brilho, uma a uma, sobre fundo escuro) → com o nome M3T. [Pendente: o dono começou a dizer "eu só não quero que..." — confirmar o que ele não quer.]
  2. CENA 3D DO DRONE (levantamento aéreo): drone sobrevoa o terreno com cone de captura → nuvem de pontos colorida → curvas de nível → "planta pronta". Contadores (altitude, pontos, fotos, GSD). Avança com a rolagem.
  3. CENA 3D DOS SATÉLITES (georreferenciamento / "medição da Terra"): satélites GNSS → marcos com coordenadas → perímetro fechado → "imóvel certificado SIGEF/INCRA". Contadores (satélites, solução FLOAT→FIX RTK, precisão, marcos).
- CRIAR NO MESMO ESTILO UMA CENA PARA CADA SERVIÇO QUE FALTA:
  - TOPOGRAFIA: estação total/GNSS medindo pontos → planialtimétrico/curvas (pode usar também a "locação de obra" do GeoForma).
  - BATIMETRIA: BARCO NA ÁGUA EMITINDO FEIXES/LASERS DE SONAR PARA O FUNDO → fundo do rio/reservatório revelado → curvas batimétricas/volume. (DESTAQUE — "uma das poucas da região".)
  - LEVANTAMENTO HÍBRIDO: várias técnicas juntas no mesmo terreno (GNSS + estação total + drone + scanner) se fundindo num só modelo.
  - LASER SCANNER 3D: scanner no tripé girando e "pintando" uma estrutura (barragem/usina) com nuvem de pontos → modelo 3D.
- Adaptar às cores da M3T (azul-marinho + verde), não o laranja do GeoForma. Respeitar prefers-reduced-motion, desempenho no celular (fallback leve) e textos dos estudos `docs/servicos/`.

## DECISÃO 3 — MASCOTE FORMIGUINHA NO BOTÃO DO WHATSAPP
- A FORMIGUINHA (chapéu de palha, camisa azul com logo M3T, calça jeans, botina) É O MASCOTE OFICIAL DA M3T. Arquivo com fundo transparente: `media-source/m3t/site-atual/assets/mascote.png` (294×609 — pedir original em alta). Referência enviada: `media-source/m3t/mascote-referencia-whatsapp.jpg`.
- USO: JUNTO AO BOTÃO FLUTUANTE DO WHATSAPP — a formiguinha aparece com um BALÃO DE FALA em cima dela ("Fale com o Renato!", "Entre em contato com a gente", "Pede seu orçamento aqui?"...), com animação sutil (entrada, aceno/respiração), balão que pode ser fechado, sem atrapalhar no celular, respeitando prefers-reduced-motion.
- Clique na formiguinha/balão → WhatsApp dos botões `5531991745368`.

## LOGOS (AUTORIZADO PELO DONO DO PROJETO EM 10/12/2026)
- LOGO DA M3T: USAR A LOGO ORIGINAL DA M3T (a mesma do PDF/site atual: `media-source/m3t/site-atual/assets/logo-m3t.png`). Não redesenhar. Pedir versão vetorial (SVG/AI/PDF) para nitidez.
- LOGOS DOS CLIENTES NA SEÇÃO "CASES": USO AUTORIZADO (COPASA, Fundação Renova — como cliente histórico, TJMG, CEMIG, CSN, Ster Engenharia, Ello Ambiental, Toledo Mineração, Imobiliária São Bernardo).

## DECISÃO 5 — A "PRÉVIA" É O SITE DE VERDADE (APRESENTAÇÃO AO CLIENTE NA SEXTA)
- NÃO É RASCUNHO: QUALIDADE FINAL, NO NÍVEL DO QUE FOI ESTUDADO. Depois recebe atualizações conforme o cliente pedir.
- SITE ABERTO A MODIFICAÇÕES: código organizado, textos/serviços/contatos/perguntas do formulário em arquivos de configuração fáceis de editar, componentes reaproveitáveis, documentação de como alterar.
- FOTO DO RENATO NA ABERTURA (no lugar do engenheiro genérico): `media-source/m3t/renato/renato-original.jpg` (selfie com boné M3T, camisa azul, paisagem de montanhas ao fundo) → recortar sem fundo.
- ORÇAMENTO = CHECKLIST SEM PREÇO: o cliente só DIGITA nome, WhatsApp e localização; TODO O RESTO É MARCAÇÃO (checklist/opções clicáveis) com as perguntas de cada serviço tiradas dos estudos (`docs/servicos/00-indice-e-revisao.md`, seção 6 — campos do formulário). Resultado vai pronto para o WhatsApp do Renato. Nenhum preço.
- ANIMAÇÕES: as do GeoForma (abertura, drone, satélites) + NOVAS no mesmo padrão para cada serviço (barco de batimetria medindo com feixes, etc.), também na área de orçamento/serviços.
- INCLUIR TUDO O QUE FOI COMBINADO: carrossel, orçamento, mascote com balão no WhatsApp, logos (M3T original + cases), abertura com a foto, cenas 3D dos 6 serviços, conteúdo dos estudos, WhatsApp correto.

## REGRAS PERMANENTES
- Nunca inventar dados da M3T (CNPJ, CREA, equipamentos, números, clientes, prazos, preços). Pendências → perguntar.
- Fundação Renova = cliente histórico (extinta em 2025).
- Prazos legais e normas: usar só o que está verificado na base de conhecimento; marcar [VERIFICAR] o resto.

## SITE NOVO — ONDE ESTÁ
- Código: `m3t-site/` (Vite + React + TS + three + GSAP). Textos, serviços, perguntas do orçamento, contatos: `m3t-site/src/config/`. Cenas 3D: `m3t-site/src/scenes/`. Guia de edição: `m3t-site/README.md`. Pendências a confirmar com a M3T: `m3t-site/PENDENCIAS.md`.

## ESTADO ATUAL E COMO RETOMAR (11/12/2026)
- SITE PRONTO E APRESENTÁVEL. Todo o código está no GitHub, branch **`claude/practical-ramanujan-l7y0k7`** (o `main` ainda não tem o site novo; passar para o `main` só com ok do dono).
- PUBLICAÇÃO NO RENDER (Static Site, sem chaves/variáveis): Branch `claude/practical-ramanujan-l7y0k7` · Root Directory `m3t-site` · Build `npm install && npm run build` · Publish `dist`. Node fixado em 22 (`m3t-site/.node-version`). Cada push no branch republica sozinho.
- PRÓXIMO PASSO: apresentar ao cliente; ele responde as perguntas de `m3t-site/PENDENCIAS.md` (foto do Renato/autorização, logo vetorial, formiguinha em alta, "uma das poucas" na batimetria, área de atendimento, equipamentos, ART/INCRA, domínio, fotos). Com as respostas, atualizar `m3t-site/src/config/` e as imagens (`npm run imagens`).
- A TESTAR NO CELULAR REAL depois de publicar: fluidez das cenas 3D, botões do WhatsApp, imagens de satélite do mapa do orçamento.
- EM ABERTO: o dono disse sobre a abertura "eu só não quero que…" (frase cortada) — perguntar.
- PRÉVIA EM ARQUIVO ÚNICO (para mostrar na conversa): build com `vite-plugin-singlefile` (instalar com `--no-save`), imagens embutidas como data URI; sai em `m3t-site/previa/` (ignorada pelo git).
