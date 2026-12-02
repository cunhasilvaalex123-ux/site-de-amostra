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

## Configuração — `src/config/company.ts`
Site de demonstração da marca **VORTEX ESPERIMENT**. **Todo** nome/contato vem desse arquivo único:
`name`, `whatsapp` (só dígitos, com DDI+DDD), `email`, `region`, `isDemo` (aviso de demonstração no rodapé).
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

## Hero (abertura) — dois vídeos em loop
- Lista de vídeos: `src/content/heroPlaylist.ts` (para um 3º vídeo: gerar os arquivos em `public/videos/hero/` e acrescentar uma entrada).
- Motor + antitravamento: `src/lib/heroVideoPlaylist.ts` — dois `<video>` alternados, crossfade 0,8 s antes do fim; vigia a cada 1 s (sem avanço real por 2,5 s com a hero visível e a aba ativa → 1º `play()`, 2º pula para o próximo, 3º `load()` da fonte); `error/abort` trocam de formato (webm→mp4) ou pulam na hora; ambos falhando → pôster com Ken Burns; autoplay bloqueado → pôster + início no primeiro toque; `visibilitychange` retoma. Logs só em desenvolvimento (`[hero]` no console).
- Componente: `src/sections/Hero.tsx` (+ `Hero.module.css`).
- **Hero antiga** (vídeo único): `src/sections/HeroLegacy.tsx`, fora de uso. Para voltar, em `src/pages/Home.tsx` troque `import { Hero } from '../sections/Hero'` por `import { HeroLegacy as Hero } from '../sections/HeroLegacy'` e passe `videoUrl={null}` além de `started`. Ou volte o repositório ao commit `aab1c21` ("backup antes da hero com dois vídeos").

## Movimento e acessibilidade
- `prefers-reduced-motion` ou economia de dados (`saveData`): a hero mostra só o pôster (nenhum vídeo baixado). Com movimento reduzido também: Lenis desligado (scroll nativo), capítulos viram quadros estáticos, sem animações de entrada.
- Toque: scroll nativo (Lenis `syncTouch: false`), cursor customizado só em ponteiro fino, sem dependência de hover.
- Teclado: menu-mapa (foco preso, Esc), tabs de serviço (setas), comparador (setas/Home/End), lightbox (←/→, +/−, 0, Esc), laboratório (setas + Enter).

## Mídia
Ver `MEDIA-MANIFEST.md`. Originais intactos em `media-source/video/` (checksums em `SHA256SUMS`).
