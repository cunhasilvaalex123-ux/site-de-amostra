# Design system — Oficina elétrica (site de amostra)

Extração de design das 3 referências enviadas e fusão num sistema próprio para uma **oficina de elétrica automotiva** (bateria, alternador, motor de partida, chicote, injeção eletrônica, diagnóstico por scanner).

Arquivos desta pasta:

| Arquivo | Para quê |
|---|---|
| `DESIGN-SYSTEM.md` | Este documento: o que foi extraído de cada referência + o sistema final |
| `tokens.css` | Todas as variáveis prontas (cores, tipo, espaço, raio, sombra, vidro, movimento) |
| `styleguide.html` | Prancha visual com paleta, tipografia, componentes e **animações funcionando** (abra no navegador) |

> Valores de cor e medida foram lidos das imagens (amostragem visual em prints comprimidos). São aproximações fiéis, não códigos oficiais das marcas. As referências são estáticas: tudo o que é **movimento** abaixo está marcado como *visto* (há pista clara na imagem) ou *proposto* (interpretação para o nosso site).

---

## 1. Referência A — "Fisher Tire" (claro, editorial, vidro)

**Personalidade:** acolhedora, confiável, local. Fotografia humana + muito branco + vermelho só nos botões.

### Cores
| Papel | Valor |
|---|---|
| Fundo da página | `#FFFFFF` |
| Card neutro | `#F2F2F2` (com textura de rastro de pneu a ~4% de opacidade) |
| Marca d'água ("REPAIR") | `#F4F4F4` sobre branco, quase invisível |
| Texto principal | `#111111` |
| Texto secundário | `#555555` |
| Acento (botões, ícones de seta, "Saturday, Closed") | vermelho `#E3161F` |
| Vidro sobre foto | `rgba(255,255,255,.16)` + `backdrop-filter: blur(14px)` + borda `rgba(255,255,255,.22)` |
| Overlay da foto da hero | gradiente da esquerda `rgba(0,0,0,.55)` → transparente em 60% |

### Tipografia
- Grotesca neo-suíça (estilo Inter Display / Neue Haas). **Título da hero** ~44px em 1440, peso 600, `letter-spacing: -0.035em`, `line-height: 1.1`, branco.
- **Parágrafo de manifesto** ("Proudly serving…") ~26px, peso 400, `line-height: 1.35`, coluna larga à direita de um rótulo pequeno ("About Us", 14px).
- Botões 13–14px, peso 500, caixa normal.
- Título de card informativo em CAIXA ALTA 18px (único uso de caixa alta).

### Layout
- Hero de borda a borda (margem de ~12px na lateral), foto ocupa 100% do primeiro ecrã.
- **Navegação em 3 blocos**: logo (selo branco) à esquerda · pílula de vidro central com links · CTA pílula branca à direita.
- **Recorte inferior da hero ("notch")**: uma aba escura em curva côncava no centro da base, com um círculo branco contendo um chevron vermelho ↓ (indicador de rolagem).
- Contador de slides `01 / 05` canto inferior esquerdo.
- **Card de prova social em vidro** no canto inferior direito: título "65 Years of reliable service", pilha de 3 avatares sobrepostos (borda branca 2px, sobreposição −10px), número grande "10k+" e legenda.
- Seção "Sobre": palavra gigante em marca d'água atrás (ocupa a largura inteira, ~260px de altura), rótulo à esquerda (grid 1:4).
- Grid de 3 cards (1:1:1) com raio ~14px: **card-foto** com botão play vermelho circular · **card-informação** cinza com textura, centralizado · **card-produto** cinza com título negrito à esquerda e imagem recortada embaixo.
- Faixa de CTA: texto negrito "Call to schedule…" + telefones, botão vermelho à direita.

### Componentes-assinatura
- **Botão pílula com círculo de seta**: pílula branca, texto escuro, e à direita um círculo vermelho 22px com chevron branco `›`. Variante fantasma: vidro escuro + círculo branco com chevron escuro. Variante sólida: pílula vermelha + círculo branco com chevron vermelho.
- **Botão play**: círculo vermelho 48px, triângulo branco.

### Movimento
- *Visto:* slider da hero (`01 / 05`) → troca de slide.
- *Visto:* indicador de rolagem no notch.
- *Proposto:* crossfade 900ms + Ken Burns (scale 1.08 → 1) a cada slide; chevron do notch "respira" (translateY 0 → 4px, 1.6s loop); contagem "0 → 10k+" ao entrar na tela; marca d'água com paralaxe lenta (−15% da velocidade do scroll); círculo de seta dos botões desliza 3px e o chevron gira no hover.

---

## 2. Referência B — "CyberGear" (escuro técnico, vista explodida, bento)

**Personalidade:** engenharia de precisão, produto como joia. Nada de foto humana: só o objeto, iluminado como em estúdio.

### Cores
| Papel | Valor |
|---|---|
| Fundo topo (hero) | gradiente vertical `#3B414A` → `#22262C` → `#121417` |
| Fundo da grade bento | `#0B0C0E` |
| Card bento | `#0F1013`, borda `1px rgba(255,255,255,.06)`, raio ~10px |
| Texto | `#F4F4F5` títulos · `#9A9DA3` especificações |
| Acento de marca | laranja `#FF6900` (quadrado de logo com raio de squircle) |
| Acento secundário | **cobre/âmbar** `#D6A06A` (ícones e rótulos de recursos) |
| Linha do gráfico | laranja `#F2873A`, grade `rgba(255,255,255,.06)` |

### Tipografia
- **Título de produto**: geométrica larga e leve ("CyberGear", ~56px, peso 300–400, `letter-spacing: 0.01em`).
- **Subtítulo**: pequeno com tracking aberto (`letter-spacing: 0.4em`).
- Título de card 22px peso 500; especificações 13–14px com números técnicos (`±0.2N.m@<3N.m`, `317g±3g`) — pedem **fonte mono ou tabular**.

### Layout
- Hero: título centralizado no topo, **vista explodida** horizontal do motor ocupando ~45% da altura, peças alinhadas num eixo com espaços iguais.
- **Bento grid** 3 colunas, gap ~8px: linha 1 = 3 cards iguais; linha 2 = card largo (2 colunas) + card estreito de lista + card de "aplicações".
- Cada card: título no canto superior esquerdo, imagem do componente no centro, especificações empilhadas no canto inferior esquerdo.
- Card de gráfico: curva torque × rotação, eixo e grade finos, legenda no topo direito.
- Lista de recursos: ícone cobre + título cobre + linha cinza.
- Card "aplicações": imagem do produto sangrando à esquerda, lista alinhada à direita com ícones de linha.

### Movimento
- *Visto (implícito):* a vista explodida é por natureza uma animação "fechado → explodido".
- *Proposto:* **explodir peças conforme o scroll** (cada peça com `translateX` proporcional ao seu índice, easing `power3.out`, pinado por ~150vh); linha do gráfico desenhada com `stroke-dashoffset` ao entrar; cards bento surgem em *stagger* de 60ms (opacity 0→1, y 24px→0); brilho especular passando nas peças metálicas no hover.

---

## 3. Referência C — "ProMotors" (escuro industrial, laranja, raio-X)

**Personalidade:** garagem premium, agressiva, masculina-técnica. Muito preto, um laranja só, renders "raio-X".

### Cores
| Papel | Valor |
|---|---|
| Fundo | `#0E0E0E` |
| Superfície | `#161616` |
| Linhas/divisores | `#2A2A2A` |
| Texto | `#FFFFFF` · secundário `#8C8C8C` |
| Acento | laranja `#EE6A22` (botões, link ativo, traços, metade do logo) |
| Marca d'água vazada | texto só contorno `-webkit-text-stroke: 1px rgba(255,255,255,.07)` |
| Textura | rastros de pneu em cinza `#1C1C1C` sobre o preto |

### Tipografia
- **Títulos em CAIXA ALTA**, sem serifa tecnológica de cantos retos (tipo Chakra Petch / Rajdhani / Exo), ~40px, peso 600–700, `line-height: 1.1`.
- Números de estatística 40px peso 500 ("8K+", "22+", "500+", "99%").
- Menu 11px caixa alta, link ativo laranja com sublinhado de 1px.
- Corpo 12–13px cinza, coluna estreita (~44 caracteres).

### Layout
- Hero em 2 colunas: texto à esquerda (40%), **carro em raio-X** (lataria translúcida revelando motor) à direita, com a palavra "PROMOTORS" gigante vazada atrás.
- Faixa de 4 estatísticas em linha, números grandes + descrição curta.
- Seção de produtos: **composição radial** — disco de freio no centro com peças irradiando em leque (efeito "explosão").
- Itens de destaque com **traço laranja curto (24×2px) acima** do rótulo.
- Texto vertical girado 90° na margem ("PROMOTORS WORDPRESS").
- Botão de telefone no menu: contorno laranja 1px.

### Componentes-assinatura
- **Botão chanfrado**: retângulo laranja com cantos cortados em diagonal (`clip-path`), texto 11px caixa alta peso 700.
- **Botão-contorno chanfrado** (telefone).
- **Logo**: ícone circular + palavra em duas cores.

### Movimento
- *Proposto:* palavra vazada em marquee lento (40s por volta); **lanterna de raio-X** — o cursor revela por baixo da lataria a camada interna (máscara radial seguindo o mouse); composição radial "explode" do centro com `stagger` e leve rotação; contagem das estatísticas; preenchimento do botão chanfrado varrendo da esquerda (`background-position`).

---

## 4. O que as três têm em comum (o DNA a manter)

1. **Uma cor de acento só, quente e saturada** (vermelho / laranja / laranja). Todo o resto é neutro.
2. **O objeto técnico é o herói**: peça explodida, carro em raio-X, pneu recortado — sempre sobre fundo limpo.
3. **Tipografia grande e apertada** nos títulos, corpo pequeno e discreto.
4. **Palavras gigantes de fundo** (marca d'água cheia ou vazada) dando profundidade.
5. **Números como prova** (10k+, 65 anos, 8K+, 99%, ±0.2N.m).
6. **Texturas sutis de oficina** (rastro de pneu) em vez de gradientes decorativos.
7. **Botões com "ícone embutido"** (círculo com seta / canto chanfrado) — nunca um retângulo genérico.

---

## 5. Sistema final — "Oficina elétrica"

Direção: **o escuro técnico de B e C como base, a clareza editorial de A como respiro**, e uma ideia própria que nenhuma das três tem — **eletricidade**: o cobre do fio (vindo do acento secundário de B), o laranja da faísca e a linha de circuito/chicote como elemento gráfico.

### 5.1 Cores (ver `tokens.css`)
| Token | Valor | Uso |
|---|---|---|
| `--ink-950` | `#0A0B0D` | fundo principal |
| `--ink-900` | `#111316` | seções alternadas |
| `--ink-850` | `#16191D` | cards |
| `--ink-700` | `#2A2F36` | bordas, divisores |
| `--ink-500` | `#6B7079` | texto terciário |
| `--ink-300` | `#A7ABB2` | texto secundário |
| `--ink-50`  | `#F4F4F5` | texto principal no escuro |
| `--paper`   | `#F3F3F1` | seções claras (estilo ref. A) |
| `--volt`    | `#FF5F1F` | **acento único**: CTA, link ativo, números-chave, faísca |
| `--volt-600`| `#E04A0E` | hover/pressionado |
| `--copper`  | `#D29A62` | ícones, rótulos técnicos, fios do raio-X |
| `--signal`  | `#E3161F` | apenas status: "Fechado", alerta de bateria |
| `--ok`      | `#3CCB7F` | apenas status: "Aberto agora", "carga OK" |

Regra 60-30-10: 60% `ink`, 30% `paper`/cinzas, 10% `volt` + `copper`. Nunca `volt` em grandes áreas, exceto o botão principal.

### 5.2 Tipografia
| Papel | Fonte | Config |
|---|---|---|
| Display / títulos | **Archivo** (variável, eixo de largura) | `wdth 112–125`, `wght 600–800`, `letter-spacing -0.03em`, `line-height 1.02` → herda o "largo" de B e o "industrial" de C |
| Título em caixa alta (rótulo de seção, botão) | Archivo | `wdth 100`, `wght 700`, `letter-spacing 0.06em`, 12px |
| Corpo | **Inter Tight** | 16–17px, `wght 400`, `line-height 1.55` |
| Manifesto (estilo ref. A) | Inter Tight | `clamp(22px, 2.4vw, 34px)`, `wght 400`, `line-height 1.3`, `letter-spacing -0.015em` |
| Especificações / números técnicos | **JetBrains Mono** | 13px, `font-variant-numeric: tabular-nums` (`12,6 V · 90 A · ±0,2 Ω`) |

Escala (ratio 1.25, base 16): 12 · 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61 · 76 · 95 (marca d'água: `clamp(120px, 22vw, 340px)`).

### 5.3 Espaço, raio, sombra, vidro
- Espaço base 4px: `4 8 12 16 24 32 48 64 96 128 160`. Seções: `padding-block: clamp(80px, 12vw, 160px)`.
- Container 1240px, gutters 24px (16px no celular). Grid 12 colunas, gap 8px no bento, 24px em cards soltos.
- Raios: `--r-xs 4` (chips) · `--r-sm 8` · `--r-md 12` (cards bento, ref. B) · `--r-lg 16` (cards foto, ref. A) · `--r-pill 999` · **chanfro 12px** (ref. C).
- Sombras: quase nenhuma no escuro; usar **borda 1px `rgba(255,255,255,.06)`** + brilho interno `inset 0 1px 0 rgba(255,255,255,.04)`. No claro: `0 1px 2px rgba(0,0,0,.04), 0 12px 32px -12px rgba(0,0,0,.12)`.
- Vidro: `background: rgba(20,22,26,.45); backdrop-filter: blur(16px) saturate(140%); border: 1px solid rgba(255,255,255,.12)`.

### 5.4 Componentes
1. **Header**: logo · pílula de vidro central com links (Início, Serviços, Diagnóstico, Contato) · à direita botão-contorno chanfrado com telefone **e** botão pílula "Agendar ●›". Link ativo: texto `volt` + ponto de 4px embaixo.
2. **Botão primário** — pílula `volt` + círculo `ink-950` com seta (ref. A recolorida).
3. **Botão secundário** — pílula de vidro + círculo branco.
4. **Botão técnico** — chanfrado (ref. C), caixa alta, para ações de "Diagnóstico", "Orçamento".
5. **Card de prova social em vidro** (ref. A): avatares sobrepostos + número grande + legenda.
6. **Card bento** (ref. B): título topo-esquerda, peça no centro, specs mono embaixo.
7. **Card informativo claro com textura** (ref. A): horários, endereço, status Aberto/Fechado em `ok`/`signal`.
8. **Item de recurso**: ícone de linha cobre + título cobre + linha cinza (ref. B).
9. **Rótulo com traço** — traço `volt` 24×2px acima (ref. C).
10. **Estatística** — número Archivo 61px + legenda 14px, separadas por divisória vertical `ink-700`.
11. **Botão de rolagem no notch** (ref. A) — aba côncava na base da hero.

### 5.5 Movimento (tokens em `tokens.css`)
| Token | Valor |
|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` (expo — entradas) |
| `--ease-inout` | `cubic-bezier(.65, 0, .35, 1)` (trocas de slide) |
| `--ease-spring` | `cubic-bezier(.34, 1.56, .64, 1)` (setas, botões) |
| `--d-fast / base / slow / xslow` | `160ms / 320ms / 640ms / 1200ms` |
| `--stagger` | `60ms` |

Coreografia proposta:
| # | Animação | Origem | Gatilho |
|---|---|---|---|
| 1 | Slider da hero com crossfade + Ken Burns, contador `01 / 05` com dígitos rolando | A | auto 6s |
| 2 | **Faísca de entrada**: um traço `volt` percorre o contorno do título (SVG `stroke-dashoffset`) e "acende" o texto | novo (elétrica) | load |
| 3 | Seta do notch "respirando" | A | loop |
| 4 | Contagem dos números (0 → valor, 1.4s, `ease-out`) | A + C | entrar na tela |
| 5 | **Vista explodida do alternador** pinada ao scroll | B | scroll |
| 6 | Bento em *stagger*, gráfico de tensão desenhado | B | entrar na tela |
| 7 | **Raio-X do carro: lanterna do cursor revela o chicote elétrico**, com pulsos de corrente correndo nos fios | C + novo | mouse / toque |
| 8 | Marca d'água vazada em marquee | C | contínuo |
| 9 | Composição radial de peças (bateria, relé, vela, fusível) "explode" do centro | C | entrar na tela |
| 10 | Botões: círculo desliza 3px, chevron gira; chanfrado varre preenchimento | A + C | hover |

Acessibilidade: tudo acima desliga com `prefers-reduced-motion: reduce` (explodida mostra o estado final estático; raio-X mostra camada interna a 40%). Alvos de toque ≥ 44px, foco visível em anel `volt` de 2px com offset 3px. Contraste: `ink-300` sobre `ink-950` ≈ 8.4:1; `volt` sobre `ink-950` ≈ 6.4:1 (ok para texto grande e ícones; para texto pequeno sobre `volt` usar `ink-950`).

---

## 6. Mapa de página sugerido

| # | Seção | Referência que inspira | Fundo |
|---|---|---|---|
| 1 | **Hero** — foto do eletricista + nav de vidro + título + 2 botões + `01/05` + card de prova social + notch | A (em modo escuro) | foto + overlay `ink-950` |
| 2 | **Faixa de números** — anos de oficina, carros atendidos, % de diagnósticos resolvidos, garantia | C | `ink-950` |
| 3 | **Sobre** — palavra "ELÉTRICA" gigante em marca d'água + manifesto | A | `paper` (respiro claro) |
| 4 | **Alternador explodido** pinado ao scroll + specs técnicas | B | gradiente `#3B414A → ink-950` |
| 5 | **Bento de serviços** — bateria, alternador, motor de partida, injeção, chicote, scanner | B | `ink-950` |
| 6 | **Raio-X do carro** — lanterna revela o chicote; hotspots clicáveis | C | `ink-950` + texto vazado atrás |
| 7 | **Cards de atendimento** — card-foto com play (vídeo da oficina), card de horários com textura, card de produto (baterias) | A | `paper` |
| 8 | **Peças em radial** — loja/estoque | C | `ink-900` |
| 9 | **CTA final** — "Ligue para agendar" + telefones + botão | A | `volt` sólido (único bloco inteiro na cor) |
| 10 | **Rodapé** — texto vertical girado na margem, endereço, mapa | C | `ink-950` |

## 7. Fotografia e imagens
- Pessoas: luz quente de oficina, fundo com bokeh azul-industrial (como ref. A), nunca banco de imagens sorrindo para a câmera.
- Peças: renders/fotos recortadas em fundo neutro, iluminação de estúdio lateral (ref. B), sempre em PNG/WebP com transparência para permitir explodida e radial.
- Tratamento: leve *grade* frio nas sombras, quente nos realces; overlay `linear-gradient(90deg, rgba(10,11,13,.85), transparent 65%)` para texto sobre foto.
- Textura: rastro de pneu (ref. A/C) e **trilhas de circuito** (novo) a 3–5% de opacidade.

## 8. O que evitar (para não ficar genérico)
- Mais de uma cor de acento, gradientes roxos/azuis, neon.
- Ícones genéricos de raio ⚡ em emoji; usar ícones de linha 1.5px desenhados (bateria, alternador, multímetro, fusível).
- Cards todos iguais com sombra; preferir o bento com tamanhos diferentes.
- Fotos de banco de imagens; usar fotos reais da oficina sempre que possível.
- Títulos centralizados em todas as seções; alinhar à esquerda, centralizar só a hero do produto (ref. B).
