# Experiência digital — Topografia · Agrimensura · Arquitetura

Site imersivo em React + TypeScript (Vite), com GSAP/ScrollTrigger, Lenis e um sistema gráfico cartográfico gerado por código.

```bash
npm install
npm run dev          # desenvolvimento
npm run build        # typecheck + build de produção (dist/)
npm run preview      # servir o build
npm run check:quote  # verificação da lógica de orçamento (28 checagens)
npm run media        # regenerar derivados de vídeo/imagem (requer ffmpeg)
```

## Antes de publicar — preencher `src/config/company.ts`
Nenhum dado real da empresa foi fornecido. **Todo** nome/contato vem desse arquivo único:
`name`, `whatsapp` (só dígitos, com DDI+DDD, ex. `55119…`), `email`, `region`, e `isPlaceholder: false`.
Sem número configurado, o configurador não finge envio: mostra o aviso e oferece "Copiar mensagem".

## Rotas
| Rota | Conteúdo |
|---|---|
| `/` | Abertura → sequência por scroll (5 capítulos) → hotspots → antes/depois → implantação → arquivo → serviços → contato |
| `/servicos` | Abertura + seletor de serviços (tabs acessíveis) |
| `/servicos/:slug` | Página do serviço + configurador (`topografia`, `agrimensura`, `arquitetura`, `geoespacial`, `nao-sei`) |
| `/laboratorio` | Terreno sintético interativo (curvas, pontos, perfil) |

## Arquitetura
```
src/
  config/company.ts          fonte única de dados da empresa
  content/media.ts           manifesto de derivados + quadros (com origem/timecode)
  content/scenes.ts          storyboard da sequência + destinos do mapa
  content/services/*.ts      um arquivo por serviço (etapas, condições, validação)
  lib/smooth-scroll.tsx      ÚNICA instância Lenis, sincronizada no ticker do GSAP
  lib/gsap.ts                registro único do ScrollTrigger + easings da casa
  lib/terrain.ts             superfície procedural + curvas de nível (marching squares)
  lib/preload.ts             loader com progresso REAL em bytes
  lib/quote.ts               área, validação, resumo, mensagem e URL wa.me (funções puras)
  lib/transition.tsx         transição entre páginas
  components/video/          sequência por scroll, scrubber com back-pressure, overlays
  components/media/          Hotspots, BeforeAfter, Lightbox
  components/quote/          QuotationWizard, campos, progresso, resumo, WhatsApp, prévias
  components/nav/            Header, MapMenu (navegação-mapa), Altimeter, Link
  sections/ pages/
```
Adicionar um serviço: criar `content/services/novo.ts` e registrá-lo em `content/services/index.ts`.

## Movimento e acessibilidade
- `prefers-reduced-motion`: Lenis desligado (scroll nativo), sem decodificação de vídeo — capítulos viram quadros estáticos; sem animações de entrada.
- Toque: scroll nativo (Lenis `syncTouch: false`), cursor customizado só em ponteiro fino, sem dependência de hover.
- Teclado: menu-mapa (foco preso, Esc), tabs de serviço (setas), comparador (setas/Home/End), lightbox (←/→, +/−, 0, Esc), laboratório (setas + Enter).

## Mídia
Ver `MEDIA-MANIFEST.md`. Originais intactos em `media-source/video/` (checksums em `SHA256SUMS`).
