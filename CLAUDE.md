# MEMÓRIA DO PROJETO — SITE OFICIAL DA M3T ENGENHARIA E AGRIMENSURA

> Lido automaticamente pelo Claude em toda sessão neste repositório. Decisões do dono do projeto.

## CLIENTE (FECHADO NA PALESTRA — PRIMEIRO SITE OFICIAL)
- M3T Engenharia e Agrimensura (antiga Mensur, desde 2013), Mantena-MG. Domínio já existente: **m3t.com.br** (manter).
- Contato: Renato — WhatsApp (31) 99866-9491 → `5531998669491` | renato@m3t.com.br | Rua Hayda de Souza 195, Santos Prates I, Mantena-MG.
- ⚠️ O site atual tem o link do WhatsApp ERRADO (`5531988669491`). No site novo usar SEMPRE `5531998669491`.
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

## DECISÃO 3 — MASCOTE FORMIGUINHA NO BOTÃO DO WHATSAPP
- A FORMIGUINHA (chapéu de palha, camisa azul com logo M3T, calça jeans, botina) É O MASCOTE OFICIAL DA M3T. Arquivo com fundo transparente: `media-source/m3t/site-atual/assets/mascote.png` (294×609 — pedir original em alta). Referência enviada: `media-source/m3t/mascote-referencia-whatsapp.jpg`.
- USO: JUNTO AO BOTÃO FLUTUANTE DO WHATSAPP — a formiguinha aparece com um BALÃO DE FALA em cima dela ("Fale com o Renato!", "Entre em contato com a gente", "Pede seu orçamento aqui?"...), com animação sutil (entrada, aceno/respiração), balão que pode ser fechado, sem atrapalhar no celular, respeitando prefers-reduced-motion.
- Clique na formiguinha/balão → WhatsApp do Renato `5531998669491`.

## LOGOS (AUTORIZADO PELO DONO DO PROJETO EM 10/12/2026)
- LOGO DA M3T: USAR A LOGO ORIGINAL DA M3T (a mesma do PDF/site atual: `media-source/m3t/site-atual/assets/logo-m3t.png`). Não redesenhar. Pedir versão vetorial (SVG/AI/PDF) para nitidez.
- LOGOS DOS CLIENTES NA SEÇÃO "CASES": USO AUTORIZADO (COPASA, Fundação Renova — como cliente histórico, TJMG, CEMIG, CSN, Ster Engenharia, Ello Ambiental, Toledo Mineração, Imobiliária São Bernardo).

## REGRAS PERMANENTES
- Nunca inventar dados da M3T (CNPJ, CREA, equipamentos, números, clientes, prazos, preços). Pendências → perguntar.
- Fundação Renova = cliente histórico (extinta em 2025).
- Prazos legais e normas: usar só o que está verificado na base de conhecimento; marcar [VERIFICAR] o resto.
