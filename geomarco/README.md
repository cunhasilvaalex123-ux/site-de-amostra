# GeoMarco Topografia & Engenharia — site demonstrativo

Empresa **fictícia** (Teófilo Otoni – MG). Projeto de portfólio da **Vortex Digital**.
HTML + CSS + JavaScript puro, sem build. Briefing reorganizado em `BRIEFING.md`.

## Publicar
- **Netlify:** arraste a pasta `geomarco/` em app.netlify.com/drop, ou, ligando o repositório, use *Base directory* = `geomarco` e deixe o comando de build vazio.
- **Vercel:** *Root Directory* = `geomarco`, framework "Other", sem build.
- Local: `python3 -m http.server` dentro da pasta e abra http://localhost:8000.

## Editar
Tudo o que muda com frequência fica em `js/config.js`: número do WhatsApp, endereço, serviços, **tabela de preços de exemplo**, multiplicadores, extras, documentos por serviço, etapas, protocolos de teste, portfólio e FAQ.

## Fotos dos serviços
Em `img/servico-<id>.webp` (720×720). Quatro foram geradas para este site (planialtimétrico, rural, georreferenciamento, desmembramento).
Os outros cinco (`usucapiao`, `locacao`, `drone`, `arquitetonico`, `asbuilt`) estão com `img: null` no `config.js` e mostram uma arte topográfica gerada por código; para trocar, salve a foto com o nome indicado e coloque o caminho no lugar de `null`.

## Componentes do 21st.dev (portados para JS puro)
- **Carrossel de serviços:** CoverflowCarousel (mesma matemática: anel sem clones, rampa com *falloff*, assentamento exponencial, arremesso limitado a 2 cards).
- **Rodapé cinematográfico:** Motion Footer — https://21st.dev/@jahed/components/motion-footer (cortina, letreiro gigante, faixa diagonal, aurora, pílulas magnéticas com GSAP/ScrollTrigger).

## Verificado
Cálculos (2 alqueires mineiros = 96.800 m² = 9,68 ha; orçamento linha a linha), desenho no mapa, conversor, inclinação, checklist com localStorage, calendário, protocolos, validações, máscara de telefone, mensagens do WhatsApp, celular (iPhone 13), modo escuro e movimento reduzido — sem erros no console.
