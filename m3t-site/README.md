# Site da M3T Engenharia e Agrimensura

Site de página única: abertura, topo com o Renato, quem somos, carrossel de serviços, cenas 3D dos 6 serviços, como funciona, orçamento por WhatsApp (sem preço), clientes, dúvidas, contato e a formiguinha no botão do WhatsApp.

Feito com Vite, React e TypeScript. As cenas 3D usam three.js, e a rolagem suave usa Lenis.

## Rodar no computador

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ para publicar
npm run preview    # testa a versão de dist/
```

A pasta `dist/` é estática: pode ir para qualquer hospedagem (Hostinger, Netlify, Vercel, Render, cPanel…). Os caminhos são relativos (`base: './'`), então funciona também dentro de uma subpasta.

## Onde mudar cada coisa

| Quero mudar… | Arquivo |
| --- | --- |
| WhatsApp, e-mail, endereço, nome, slogan | `src/config/empresa.ts` |
| Textos das seções (topo, quem somos, como funciona, contato, balões da formiguinha, menu) | `src/config/textos.ts` |
| Serviços: nome, texto do card, foto, passos da cena, equipamentos, dúvidas e perguntas do orçamento | `src/config/servicos.ts` |
| Logos dos clientes | `src/config/clientes.ts` + imagem em `public/img/clientes/` |
| Cores e fontes | variáveis no início de `src/styles/base.css` |
| Aparência de cada seção | `src/styles/site.css` (dividido por seção, na ordem da página) |
| Ordem das seções | `src/App.tsx` |
| Ligar/desligar a abertura | `TEXTOS.abertura.ativa` em `src/config/textos.ts` |

**Regra do orçamento:** o site não mostra preço, faixa, "a partir de" nem prazo. O cliente marca opções e manda tudo pronto para o WhatsApp. Quem dá o valor é o profissional da M3T.

### Perguntas do orçamento

Cada serviço em `src/config/servicos.ts` tem:

- `tamanho`: a pergunta do tamanho, com faixas clicáveis;
- `perguntas`: as perguntas próprias do serviço.

As perguntas finais, iguais para todos, ficam em `PERGUNTAS_COMUNS`. Cada pergunta tem estes campos:

- `id`;
- `texto`;
- `tipo`: `'uma'` (só uma resposta) ou `'varias'` (mais de uma);
- `opcoes`;
- `ajuda`, que é opcional.

A mensagem do WhatsApp se monta sozinha com o que o cliente marcou.

### Imagens

As imagens otimizadas ficam em `public/img/`. Para gerar de novo a partir dos originais em `media-source/` (por exemplo, quando chegar a logo vetorial ou a foto do Renato em alta), rode:

```bash
npm run imagens
```

O script é `scripts/preparar-imagens.py` e precisa de Python com Pillow. Para trocar só uma foto, basta salvar o `.webp` novo com o mesmo nome.

## Cenas 3D

Cada serviço tem uma cena em `src/scenes/`. O arquivo `<cena>.ts` desenha a cena. O arquivo `<cena>.hud.ts` define os números do painel, os 4 passos e o selo final.

- A cena avança com a rolagem: o valor `p` vai de 0 a 1.
- Só renderiza enquanto está na tela.
- Ela é trocada por foto e texto quando o aparelho pede menos movimento ou não tem WebGL.
- O núcleo está em `src/scenes/core.ts`, com câmera, terreno compartilhado e cores.

**Bancada de testes:** abra `http://localhost:5173/cenas.html?cena=batimetria&p=0.5`. As cenas são `topografia`, `georreferenciamento`, `aereo`, `batimetria`, `hibrido` e `laser`.

**Captura de imagens:** rode o comando abaixo. As capturas são salvas em `/tmp/cenas/`.

```bash
node scripts/capturar-cena.cjs batimetria
```

Os números das cenas (pontos, profundidade, satélites…) são ilustrativos. O aviso "Cena ilustrativa" aparece em cada uma.

## Pendências

O que falta confirmar com a M3T está em [`PENDENCIAS.md`](PENDENCIAS.md).
