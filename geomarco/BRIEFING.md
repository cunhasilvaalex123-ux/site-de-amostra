# Briefing reorganizado — GeoMarco Topografia & Engenharia

> Site de portfólio da **Vortex Digital**. Empresa **fictícia** em Teófilo Otoni – MG.
> Objetivo: um site que **resolve o problema do cliente** (medir, regularizar, orçar, agendar) e que também é **bonito e vivo**.

Este documento junta os três prompts recebidos (site completo + 2 componentes do 21st.dev), resolve os conflitos entre eles e acrescenta o que faltava.

---

## 0. Decisões de organização (conflitos resolvidos)

| Conflito | Decisão |
|---|---|
| Prompt do site pede **HTML + CSS + JS puro**; os componentes do 21st.dev são **React + Tailwind + shadcn + TS** | Mantém-se o JS puro (é o requisito principal, sobe direto no Netlify/Vercel sem build). Os dois componentes são **portados para JS puro**, preservando a matemática e o comportamento originais. |
| Carrossel de "capas de álbum" (CoverflowCarousel) | Vira o **carrossel 3D de serviços**: o visitante arrasta e os 9 serviços passam, cada um com **foto própria**; legenda com prazo e "a partir de"; clique no card central abre o orçamento com o serviço já escolhido. |
| Rodapé "SOBERS / Ready to begin? / Download iOS" (Motion Footer — 21st.dev/@jahed) | Mesmo efeito (cortina com revelação, letreiro gigante, faixa diagonal, aurora, pílulas magnéticas), com conteúdo de **topografia, agrimensura, engenharia e arquitetura**: letreiro "GEOMARCO", faixa com os serviços, CTA "Vamos medir o seu terreno?", pílulas para WhatsApp, Orçamento, Mapa, Agendar. Contato/horário/endereço ficam no rodapé. |
| Repositório já tem outro site (React, "VORTEX ESPERIMENT") | Nada é apagado. O novo site vive em **`/geomarco`** (pasta publicável sozinha). |
| Fotos | **Geradas especialmente** para este site (fotorealistas, contexto de Minas Gerais), uma por serviço. Não reaproveitar as do outro site. |

---

## 1. Stack e estrutura

```
geomarco/
  index.html
  css/style.css
  js/config.js     ← preços, serviços, textos, WhatsApp, protocolos (tudo editável)
  js/main.js       ← lógica de todas as ferramentas
  img/             ← fotos dos serviços (WebP)
  BRIEFING.md
```
- CDN: Leaflet, Leaflet.draw, Turf.js, GSAP + ScrollTrigger, Google Fonts.
- **Degradação elegante**: se uma CDN falhar, o site continua funcionando (mapa mostra aviso; rodapé aparece sem a animação; cálculos de área têm fallback próprio).
- Celular primeiro (QR code na apresentação). Sem erros no console. Português do Brasil.

## 2. Identidade visual (reforçada)

- Conceito **"mapa topográfico"**: curvas de nível geradas por código (canvas, ruído procedural) animadas devagar no hero + ponto de coordenada piscando com retículo.
- Paleta: verde-mata `#14352a` (dominante), areia `#e9dcc4` (apoio), laranja-obra `#ff7a1a` (botões, números). Modo escuro automático (`prefers-color-scheme`).
- Tipografia: **Space Grotesk** (títulos) + **Inter** (texto) + mono para coordenadas.
- Detalhes do nicho: coordenadas UTM decorativas nos cantos das seções, ícones SVG de linha fina (estação total, drone, régua, marco geodésico, GNSS). **Sem emojis.**
- **Acréscimos para ficar bonito e animado:**
  - Grade cartográfica sutil + textura de "papel de mapa" nas seções claras.
  - Números do hero com contagem animada.
  - Entradas ao rolar (fade + subida), cartões com leve inclinação ao passar o mouse.
  - Barra de progresso de leitura no topo, menu que ganha fundo ao rolar.
  - Seções separadas por "linhas de cota" desenhadas em SVG.
  - Tudo respeita `prefers-reduced-motion`.

## 3. Seções (ordem)

1. **Menu fixo** — logo (marco geodésico em SVG + "GeoMarco"), links, botão "Orçamento em 1 minuto"; menu hambúrguer no celular.
2. **Hero** — título sobre medir/regularizar sem dor de cabeça; 2 botões; 3 números (marcados "exemplo").
3. **Serviços** —
   a) **Carrossel 3D de serviços** (porte do CoverflowCarousel): arrastar/teclado/setas/pontos; legenda ao vivo.
   b) **Grade de 9 cards**: descrição, para quem serve, prazo, botão "Orçar este serviço".
4. **Ferramentas** (abas acessíveis, rolam horizontalmente no celular):
   A Diagnóstico · B Mapa · C Orçamento · D Conversor · E Inclinação · F Documentos · G Visita · H Protocolo.
5. **Como funciona** — linha do tempo de 5 etapas com prazos.
6. **Portfólio** — 6 projetos **ilustrativos** com arte SVG gerada (planta, curvas, lote).
7. **FAQ** — 8 perguntas reais do nicho (acordeão).
8. **Rodapé cinematográfico** (porte do Motion Footer) + bloco de contato, horário, endereço fictício, redes, "Site demonstrativo desenvolvido por Vortex Digital".
9. **WhatsApp flutuante** em todas as telas.

## 4. WhatsApp
- Número em `config.js`: `5533998433621`.
- `https://wa.me/NUMERO?text=` com quebras de linha e *negrito*; inclui todos os dados preenchidos.

## 5. Ferramentas — regras (mantidas do prompt original + reforços)

**A) Diagnóstico** — 5 perguntas, botões grandes, botão "voltar", resultado com serviço(s) recomendado(s) + explicação + "Fazer orçamento deste serviço". Aviso de orientação inicial.

**B) Mapa** — satélite Esri (com atribuição) + ruas OSM; centro em Teófilo Otoni; busca Nominatim; "Usar minha localização"; desenhar/editar/apagar polígono; área (m², ha, alq. mineiro 48.400, alq. paulista 24.200), perímetro, vértices em tempo real; "Usar no orçamento"; "Enviar pelo WhatsApp" com vértices + link do Google Maps do centro. Aviso de medida aproximada.

**C) Orçamento** — etapas com barra de progresso; resultado ao vivo ao lado (desktop) e barra fixa embaixo (celular). Fórmula:
```
base = fixo + taxa × área (em m² ou ha conforme o serviço)   [arquitetônico: max(35 × m², 3000)]
subtotal = base × relevo × vegetação
deslocamento = max(0, km − 30) × 2 × R$ 2,50        (ida e volta)
total = (subtotal + deslocamento) × (urgente ? 1,30 : 1) + extras
total = max(total, 800)                              (pedido mínimo)
faixa = total × 0,90  até  total × 1,15
```
Prazo: faixa do serviço; urgente reduz ~30%. Detalhamento linha a linha, aviso **VALORES DE EXEMPLO**, "Receber orçamento oficial pelo WhatsApp", "Copiar resumo".

**D) Conversor** — m², ha, alq. mineiro, paulista, baiano, are, km², litro (605 m²), acre (4.046,8564224 m²). Explicação de que o alqueire varia por região.

**E) Inclinação** — distância + desnível **ou** cotas; %, graus, 1:x, perfil SVG ao vivo; classes Embrapa: plano 0–3, suave ondulado 3–8, ondulado 8–20, forte ondulado 20–45, montanhoso 45–75, escarpado >75 %; nota de impacto na obra.

**F) Documentos** — lista por serviço, itens marcáveis, "X de Y prontos", localStorage com try/catch, envio pelo WhatsApp.

**G) Visita** — próximos 30 dias, domingos e passado desativados (data local), manhã/tarde, endereço, serviço, observação, resumo + WhatsApp.

**H) Protocolo** — GEO-2026-001/002/003 com etapas diferentes, linha do tempo, previsão, atualizações; códigos de teste visíveis; nota de demonstração; código inválido → mensagem amigável.

## 6. Regras
- Sem depoimentos inventados, sem certificações reais.
- Preços sempre marcados como exemplo.
- Validação: obrigatórios, máscara `(33) 99999-9999`, números positivos, mensagens claras.
- Alvos de toque ≥ 44 px, foco visível, inputs com 16 px.
- Conferir cálculos (ex.: 2 alq. mineiros = 96.800 m² = 9,68 ha) com teste automatizado.

## 7. Fotos (geradas para este site)
| Serviço | Cena |
|---|---|
| Planialtimétrico urbano | Topógrafo com estação total em lote urbano de cidade mineira |
| Topográfico rural | Equipe com GNSS em pasto ondulado com afloramentos de granito |
| Georreferenciamento | Receptor GNSS RTK sobre marco de concreto em cerca de fazenda |
| Desmembramento/unificação | Piquetes e linha de demarcação dividindo lote vazio |
| Usucapião | Casa antiga simples com topógrafo medindo a frente |
| Locação de obra | Gabarito de madeira, linhas de nylon e estacas em obra |
| Drone | Drone de mapeamento sobre área rural/morros |
| Projeto arquitetônico | Arquiteta com planta e maquete em prancheta |
| As built | Edifício residencial pronto sendo medido |
