# Manifesto de mídia

Os três filmes originais (Google Flow) estão preservados **sem alteração** em `media-source/video/`.
A integridade é verificada por `media-source/video/SHA256SUMS` (o script `npm run media` checa antes de gerar qualquer derivado).

## 1. Auditoria dos originais

| Arquivo | Duração | Resolução / proporção | FPS | Tamanho | Codec | Keyframes |
|---|---|---|---|---|---|---|
| `f694f7f9-cinematic-geospatial-engineering.mp4` | 10,03 s | 1280×720 · 16:9 | 24 | 9,0 MB | H.264 High + AAC | 3 |
| `3a947a9a-surveyor-land-architecture.mp4` | 10,03 s | 1280×720 · 16:9 | 24 | 5,4 MB | H.264 High + AAC | 4 |
| `1f310cc2-advanced-topographic-surveying.mp4` | 7,93 s | 1280×720 · 16:9 | 24 | 5,3 MB | H.264 High + AAC | 2 |

### f694 — "Cinematic geospatial engineering" (filme mais forte)
Plano contínuo, transições por *morph*, luz dourada de fim de tarde. Curvas de nível alaranjadas (a cor-base da identidade do site foi amostrada daqui).

| Tempo | Cena | Movimento |
|---|---|---|
| 00:00–02:05 | Drone sobre colinas com afloramentos; curvas de nível florescem sobre o relevo | aproximação lenta |
| 02:05–03:70 | Topógrafa na estação total, colega com receptor GNSS no bastão; obra ao fundo | push-in |
| 03:70–04:70 | Close da estação total (painel/teclado, objetiva) | push-in |
| 04:70–06:60 | Dentro da lente: retículo + HUD com valores (ilustrativos, gerados) | estático/zoom |
| 06:60–08:40 | Vista aérea com rede densa de curvas de nível e anotações | sobrevoo |
| 08:40–10:03 | *Morph* do modelo em curvas para edifício contemporâneo implantado nas colinas | aproximação |

**Abertura mais forte:** 00:00. **Fechamento:** 10:00 (arquitetura). **Scrub por scroll:** excelente — é uma narrativa contínua do campo ao projeto.

### 3a94 — "Surveyor surveying land and architecture"
Paleta mais fria, névoa no vale, atmosfera de amanhecer.

| Tempo | Cena |
|---|---|
| 00:00–02:00 | Vale montanhoso; **câmera estática**, curvas brancas são desenhadas sobre o relevo |
| 02:00–04:30 | Topógrafo ajustando estação total em encosta |
| 04:30–06:80 | Lente do instrumento refletindo linhas topográficas |
| 06:80–08:00 | Residência em encosta com curvas no terreno ao redor |
| 08:00–10:03 | Profissional com receptor GNSS diante da residência, névoa no vale |

**Melhor material:** par alinhado 00:00 × 01:95 (só as curvas mudam — verificado por imagem-diferença) e o fechamento 06:75–10:00.

### 1f31 — "Advanced topographic surveying"
Paisagem árida, céu azul, estética mais "publicitária".

| Tempo | Cena | Avaliação |
|---|---|---|
| 00:00–00:60 | Drone sobre relevo árido | bom (usado como quadro) |
| 00:60–03:20 | Topógrafa com sobreposições de texto | **não usado** — textos gerados com erros visíveis ("Lat/On:", coordenadas truncadas) que um profissional notaria |
| 03:30–05:60 | MDT ilustrado com curvas e marcadores sobre o relevo | bom (usado como quadro) |
| 06:00–07:93 | Edifício térreo com caminho de acesso | bom (usado como quadro) |

Paleta divergente dos outros dois filmes → não entra na sequência em movimento, apenas como quadros estáticos.

## 2. Derivados (arquivos separados — `public/media/`)

**Por que existem:** os originais têm só 2–4 keyframes por clipe. Rolagem controlando `video.currentTime` exigiria decodificar a partir de keyframes distantes → travamentos. Os derivados de scrub usam GOP curto. Áudio removido (todo vídeo do site é mudo). Nenhum derivado altera cor, proporção ou enquadramento.

| Derivado | Origem | Trecho original | Config. | Tamanho | Uso |
|---|---|---|---|---|---|
| `video/hero-loop-f694-1280.mp4` | f694 | 00:00–10:00 (filme completo) | CRF 22, GOP 24 | 4,9 MB | Abertura em loop contínuo (desktop) |
| `video/hero-loop-f694-960.mp4` | f694 | 00:00–10:00 | 960p, CRF 25 | 2,2 MB | Abertura em loop contínuo (mobile) |
| `video/clips/valley.mp4` | 3a94 | 00:00–02:00 | 960p, CRF 24 | 0,3 MB | Serviço Topografia |
| `video/clips/surveyor.mp4` | 3a94 | 02:05–04:25 | 960p | 0,3 MB | Arquivo · "Não sei qual serviço" |
| `video/clips/lens.mp4` | 3a94 | 04:35–06:70 | 960p | 0,2 MB | Arquivo |
| `video/clips/house.mp4` | 3a94 | 06:80–10:00 | 960p | 0,6 MB | Serviço Arquitetura |
| `video/clips/dtm.mp4` | 1f31 | 03:35–05:60 | 960p | 0,8 MB | Arquivo · Serviço Agrimensura |
| `video/clips/arch-desert.mp4` | 1f31 | 06:40–07:90 | 960p | 0,5 MB | Arquivo |
| `video/clips/model.mp4` | f694 | 07:00–08:30 | 960p | 0,6 MB | Arquivo |
| `video/clips/drone.mp4` | f694 | 00:00–02:10 | 960p | 0,7 MB | Serviço Geoespacial |
| `video/seq-f694-1280.mp4` | f694 | 02:125–10:03 | CRF 21, GOP 4 | 6,0 MB | Sequência por scroll (desktop) |
| `video/seq-f694-960.mp4` | f694 | 02:125–10:03 | 960p, CRF 24, GOP 2 | 4,6 MB | Sequência por scroll (mobile) |
| `video/seq-3a94-1280.mp4` | 3a94 | 06:75–10:03 | CRF 21, GOP 4 | 2,2 MB | Capítulo final (desktop) |
| `video/seq-3a94-960.mp4` | 3a94 | 06:75–10:03 | 960p, CRF 24, GOP 2 | 1,8 MB | Capítulo final (mobile) |
| `stills/*-{640,1280}.{webp,jpg}` | os três | ver `src/content/media.ts` | WebP q84 + JPEG | 16 quadros | Imagens, pôsteres, lightbox |

Regenerar: `npm run media` (requer ffmpeg).

## 2b. Hero com dois vídeos (`public/videos/hero/`)

Arquivos de entrada recebidos para a hero (idênticos, por SHA-256, a originais já preservados):
`daf44c97-Cinematic_geospatial_engineering…mp4` = **f694** · `4aa0091d-Advanced_topographic_surveying…mp4` = **1f31**.

Ordem: **1 = f694** (abertura mais impactante: drone sobre colinas douradas com curvas de nível laranja, na paleta do site) → **2 = 1f31** (deserto, céu azul — contraste) → loop.

| Arquivo | Origem | Codec | Resolução | Tamanho |
|---|---|---|---|---|
| `hero-1-1080.mp4` | f694 completo (10,0 s) | H.264 CRF 20, sem áudio | 1280×720 (nativa)* | 5,6 MB |
| `hero-1-1080.webm` | f694 | VP9 CRF 32, sem áudio | 1280×720* | 3,5 MB |
| `hero-1-720.mp4` | f694 | H.264 CRF 26 (celular) | 1280×720 | 2,5 MB |
| `hero-1-poster.webp` | f694 quadro 0 | WebP q85 | 1280×720 | 174 KB |
| `hero-2-1080.mp4` | 1f31 completo (7,9 s) | H.264 CRF 20, sem áudio | 1280×720* | 4,7 MB |
| `hero-2-1080.webm` | 1f31 | VP9 CRF 32, sem áudio | 1280×720* | 3,3 MB |
| `hero-2-720.mp4` | 1f31 | H.264 CRF 26 (celular) | 1280×720 | 2,0 MB |
| `hero-2-poster.webp` | 1f31 quadro 0 | WebP q85 | 1280×720 | 134 KB |

\* Os originais têm 1280×720. O nível "1080" é a codificação de alta qualidade para desktop na resolução nativa: ampliar para 1920×1080 aumentaria o arquivo sem acrescentar detalhe. O nível "720" usa compressão mais leve para celulares. Ambos os vídeos são 16:9 — sem distorção; `object-fit: cover` com `object-position` por vídeo (em `src/content/heroPlaylist.ts`).

Observação: o vídeo 2 (1f31) contém, entre ~0,6 s e 3,2 s, sobreposições de texto geradas com erros ("Lat/On:"). Ele foi usado inteiro por pedido; os originais não podem ser cortados.

## 3. Mapa de uso (storyboard)

| Seção | Fonte | Trecho | Controle |
|---|---|---|---|
| 01 Abertura | f694 → 1f31 | completos | **playlist em loop** com crossfade de 0,8 s entre dois players, sistema antitravamento, botão pausar/reproduzir, pausa fora da tela (ver README) |
| 02 Campo | f694 | 02:20 → 03:95 | scroll (reversível) |
| 03 Precisão | f694 | 03:95 → 06:60 | scroll |
| 04 Modelo | f694 | 06:60 → 08:45 | scroll |
| 05 Projeto | f694 | 08:45 → 10:00 | scroll |
| 06 Território | 3a94 | 06:75 → 10:00 | scroll, com *crossfade* de f694 (casa → casa) |
| 07 Instrumento (hotspots) | f694 quadro 02:22 | — | imagem interativa |
| 08 Antes e depois | 3a94 quadros 00:00 × 01:23 (=1,95 s) | — | comparador alinhado (câmera estática) |
| Implantação | 1f31 quadro 07:19 | — | revelação por scroll |
| 09 Arquivo | 3a94 05:00, 03:00 · f694 07:10 · 1f31 04:14, 00:02, 07:19 | — | lightbox com zoom |
| Serviços | um quadro por serviço | — | imagens dos configuradores |

Clipes ("imagens vivas"): carregam só perto da tela, tocam só quando visíveis, transição suave no ponto de loop; com movimento reduzido ficam os quadros estáticos.

Carregamento: só a abertura (4,9 MB desktop / 2,2 MB mobile) entra no loader — com botão "Entrar agora" após 2,5 s; a sequência f694 carrega quando a seção se aproxima; o trecho 3a94 só quando o visitante chega ao capítulo "Modelo".
