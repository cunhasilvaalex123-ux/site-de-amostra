# Sequência de scroll (HTML, CSS e JavaScript puros)

Arquivos: `index.html`, `styles.css`, `script.js`.

## Onde colocar os frames

Crie uma pasta `frames/` **ao lado do `index.html`**:

```
scroll-standalone/
├── index.html
├── styles.css
├── script.js
└── frames/
    ├── frame-0001.webp
    ├── frame-0002.webp
    └── …
```

Os nomes precisam ter 4 dígitos (`frame-0001.webp`). Se você tiver 300 imagens, altere `FRAME_COUNT` no topo do `script.js` para `300`.
Para testar com os 50 frames deste projeto, copie `../public/frames` para cá (`cp -r ../public/frames .`).

Abra com um servidor local (por exemplo `npx serve .`), não direto pelo arquivo, para o navegador carregar as imagens sem restrições.

## Como funciona

- A seção `.sequence` é alta (500vh); o palco dentro dela fica preso (`position: sticky`) enquanto a página rola.
- O progresso da rolagem dentro da seção escolhe o frame; o frame exibido acompanha esse alvo com suavização.
- Todas as imagens são pré-carregadas; enquanto uma não chega, o canvas mostra a mais próxima já carregada.
- O canvas usa a densidade de pixels da tela e corte tipo *cover*, preservando a proporção em qualquer tela, inclusive no celular.
- Com `prefers-reduced-motion: reduce`, nada fica preso nem anima: aparece só o primeiro frame.
