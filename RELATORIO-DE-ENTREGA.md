# Relatório de entrega

## Ponto de partida
O diretório de trabalho estava **vazio** — não havia projeto, componentes, dependências, WhatsApp, backend ou dados da empresa para preservar. O projeto foi criado do zero (Vite + React 19 + TypeScript), e os únicos ativos existentes eram os três filmes, preservados intactos.

## A. Módulos implementados
- **01 (San Rita):** identidade cartográfica gerada por código (curvas de nível reais via marching squares sobre superfície procedural, curvas-mestras a cada 5), navegação principal em forma de mapa com 12 pontos de interesse em sistema de coordenadas percentual, trilha, legenda e indicador "você está aqui"; indicador de localização no cabeçalho; altímetro de progresso; loader com progresso real; transições entre páginas; Lenis + ScrollTrigger sincronizados; páginas Serviços, Laboratório (experimentos) e Contato.
- **02 (M-Sport/Ryze):** abertura cinematográfica assimétrica com retículo registrado na posição do drone; sequência de 5 capítulos com vídeo controlado pelo scroll (reversível), duas fontes com crossfade, composições de texto diferentes por capítulo, overlays técnicos, timecode real da filmagem.
- **03 (imagens):** hotspots técnicos, comparador antes/depois alinhado, lightbox com zoom/pan/pinça, revelação de implantação por scroll, arquivo editorial assimétrico.
- **04 (orçamentos):** 4 configuradores independentes + "não sei qual serviço", lógica condicional, validação, área em ha/m²/km²/faixa, prévias ao vivo, resumo editável, mensagem estruturada para WhatsApp. **Sem preços** (nenhuma regra de preço foi fornecida).

## B. Uso dos vídeos
Ver `MEDIA-MANIFEST.md`. Resumo: **f694** sustenta a abertura e 4 capítulos (é um plano contínuo do drone ao edifício — a abertura termina em 02:125 e o scroll continua no quadro seguinte); **3a94** fecha a sequência (06:75–10:00) e fornece o par antes/depois com câmera estática; **1f31** entra só como quadros estáticos — o trecho com textos gerados defeituosos não foi usado.

## C–D. Interações reais
Menu-mapa navegável (mouse/teclado/toque) · sequência por scroll com trilho clicável · hotspots (hover/toque/teclado) · comparador (arrastar/setas) · lightbox (zoom roda/pinça/botões, pan, ←/→) · seletor de serviços (tabs ARIA) · lista de serviços com imagem que segue o cursor (desktop) · configuradores com prévias reativas · laboratório (curvas, cotas, perfil, declividade calculados sobre a superfície sintética).

## E. Sistema de orçamento — verificado
| Configurador | Etapas | Condicionais verificadas em navegador |
|---|---|---|
| Topografia | 7 + revisão | "Outro" → campo; "Analisar limites" → sugestão de agrimensura; restrição → descrição; data específica → data obrigatória |
| Agrimensura | 6 + revisão | georreferenciamento → motivo; desmembramento → nº de partes (prévia divide a parcela); divergência → descrição + destaque na prévia |
| Arquitetura | 7 + revisão | interiores oculta pavimentos/topografia; sem levantamento → aviso com link p/ topografia; ampliação → volume novo na prévia |
| Geoespacial e obras | 4 + revisão | perguntas mudam por serviço (drone/fotogrametria, MDT, processamento, obra, análise) |
| Não sei | 2 + revisão | formulário simplificado |

Respostas isoladas por serviço (sessionStorage por id) — verificado que dados de topografia não aparecem em agrimensura. Campos ocultos nunca entram no resumo/mensagem (teste automatizado). `npm run check:quote`: 28/28.

**WhatsApp:** link `wa.me` (abre app no Android/iPhone, WhatsApp Web/Desktop no computador), mensagem codificada integralmente (testado por decodificação). O site nunca afirma que a mensagem foi enviada. **Número não configurado** → o botão é substituído por aviso + "Copiar mensagem".

## F. Técnica
Uma única instância Lenis no ticker do GSAP; ScrollTrigger registrado uma vez; contextos GSAP revertidos ao desmontar; scrubber com back-pressure (não acumula seeks); vídeos carregados sob demanda (desktop 1280p, mobile 960p); rotas secundárias com code-splitting; imagens WebP+JPEG responsivas, dimensões fixas (sem layout shift); fontes auto-hospedadas; `prefers-reduced-motion` completo.
Bundle principal: 495 kB (165 kB gzip). Abertura: ~1,8 MB de mídia no desktop, ~0,7 MB no mobile.

## G. Pendências (dependem da empresa)
1. **Site de demonstração** — marca **VORTEX ESPERIMENT**, WhatsApp +55 33 99843-3621 (configurados em `src/config/company.ts`). E-mail e região não informados (ocultos). O rodapé sinaliza que conteúdo, serviços e imagens são ilustrativos.
2. **Confirmar a lista de serviços e opções** dos questionários (ex.: georreferenciamento, demarcação, fotogrametria). Agrimensura e geoespacial exibem aviso de escopo.
3. **Regras de preço**, se algum dia houver estimativa indicativa — a separação coleta/estimativa/orçamento oficial já existe.
4. **Projetos e Sobre não foram criados**: não há projetos, clientes ou história reais — criar seria inventar conteúdo. Requer material da empresa.
5. **Fotos autênticas** da equipe/equipamentos/obras e pares antes/depois de projetos reais. Hoje todas as imagens são quadros dos três filmes (gerados por IA; valores nos HUDs da filmagem estão rotulados como ilustrativos).
6. **Backend:** não existia; a solicitação vai pelo WhatsApp e nada é armazenado. Persistência/CRM fica para uma etapa futura.

## H. Verificação
| Requisito | Status | Como foi verificado |
|---|---|---|
| Build + typecheck sem erros | ✅ | `npm run build` |
| Console do navegador sem erros | ✅ | todas as rodadas Playwright (desktop, mobile, reduced-motion) |
| Loader com progresso real | ✅ | streaming de bytes + `document.fonts` |
| Vídeo por scroll, ida e volta | ✅ | currentTime conferido em 7 posições; teste de scroll rápido converge ao quadro certo |
| Troca de fonte de vídeo com crossfade | ✅ | opacidade 0 → 0,36 → 1 medida |
| Menu-mapa (mouse/teclado/toque) | ✅ | foco, Esc, navegação por POI e por toque (iPhone 13) |
| Antes/depois (arraste + teclado) | ✅ | aria-valuenow 25 após arrastar para 25% |
| Hotspots, lightbox, tabs | ✅ | testes automatizados |
| 5 configuradores + condicionais + resumo + mensagem | ✅ | fluxos completos em navegador + 28 checagens |
| Responsivo sem overflow horizontal | ✅ | 1440 px e iPhone 13 (390 px) |
| prefers-reduced-motion | ✅ | sem Lenis, sem vídeo, capítulos estáticos |
| Originais intactos | ✅ | SHA-256 idênticos aos uploads |
| Envio por WhatsApp | ✅ (até a abertura) | botão bloqueado até a confirmação; abre `wa.me/5533998433621` com a mensagem completa. A entrega no WhatsApp não foi testada (sem acesso ao serviço no ambiente de teste) |
| Safari iOS / Android em aparelho real | ⚠️ não testado | só emulação no Chromium; *priming* de vídeo para iOS implementado mas não verificado em aparelho |
| Páginas Projetos / Sobre | ❌ não criadas | falta conteúdo real (regra: não inventar) |
| Three.js | — não usado | nenhuma necessidade real de 3D; SVG cobre os casos |
