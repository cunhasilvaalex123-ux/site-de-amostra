# Auditoria do site atual — https://m3t.com.br (acessado em 09/12/2026)

Cópia integral salva em `media-source/m3t/site-atual/` (HTML, CSS, JS e todos os assets).

## Fatos técnicos
- Página única (one-page) em HTML/CSS/JS estático, servidor LiteSpeed (hospedagem compartilhada, provavelmente cPanel). Última modificação do HTML: 15/08/2025.
- `www.m3t.com.br` responde 200; `http://` não respondeu no teste (verificar redirecionamento HTTP→HTTPS).
- Não existem `robots.txt` nem `sitemap.xml` (404). Nenhuma página interna: não há URL por serviço.
- `<title>`: "M3T Engenharia e Agrimensura". Meta description genérica, sem cidade/região.
- Fonte: Montserrat (Google Fonts). Paleta: azul-marinho (#0f2f52 aprox.) + verde do logo + branco; fundo com curvas de nível.
- Sem Google Analytics, sem Search Console verificável, sem schema.org, sem Open Graph (compartilhamento no WhatsApp sai sem imagem).
- Peso da página no celular: ~5,9 MB transferidos (imagens PNG sem otimização; `fundo-bg.png` 1988×1416; o favicon é o logo inteiro 809×601).

## Conteúdo (idêntico ao PDF)
Seções: Home (logo + slogan) → Quem somos (texto do PDF + foto das "moedas"/marcos GIX) → Nossos Serviços (6 cards: Topografia, Georreferenciamento Rural/Urbano, Levantamento Aéreo, Levantamento Batimétrico, Levantamento Híbrido, Laser Scanner 3D) → Cases de Sucesso (9 logos: COPASA, Fundação Renova, TJMG, CEMIG, CSN, Ster Engenharia, Ello Ambiental, Toledo Mineração, Imobiliária São Bernardo) → Contato (QR WhatsApp, mascote formiga, vCard, telefone, e-mail, endereço) → rodapé "© M3T".
- Pequena diferença do PDF: no card de batimetria o site diz "ecômetros" (o PDF diz "ecossondas"); termo técnico mais comum é **ecobatímetro**.

## Problemas encontrados (prioridade)
1. **CRÍTICO — WhatsApp errado nos links clicáveis.** O texto exibe (31) 9 9866-9491, mas os dois `href` apontam para `https://wa.me/5531988669491` = (31) 9 **8866**-9491. Quem clica fala com outro número. Os QR codes estão corretos (`wa.me/5531998669491` e vCard `+5531998669491`, nome "Renato"). Correção imediata possível mesmo antes do site novo.
2. Nenhuma página por serviço → o Google não tem o que ranquear para "georreferenciamento em Mantena", "batimetria", etc.
3. Sem formulário de orçamento, sem CTA no topo, sem botão flutuante de WhatsApp.
4. Menu no celular ocupa a primeira tela inteira (lista vertical sem menu hambúrguer); o logo só aparece depois.
5. Textos alt genéricos ("Logo 1"… "Logo 9", "Selo M3T 1") — ruim para acessibilidade e SEO.
6. Nenhum sinal de credibilidade profissional: responsável técnico, CREA, credenciamento INCRA, CNPJ, ART.
7. Sem fotos de projetos/cases (só logos), sem números, sem equipamentos, sem região atendida.
8. Sem política de privacidade/LGPD (necessária ao incluir formulário/analytics).
9. Imagens pesadas e de baixa resolução ao mesmo tempo (fotos de serviço ~590 px) — precisamos dos originais.

## O que preservar
- Domínio m3t.com.br (já indexado no Google — manter URL raiz e e-mail).
- Identidade: logo, azul-marinho + verde, curvas de nível, slogan "A Medida certa para avanços precisos", mascote formiga (decidir com o cliente), os marcos GIX como elemento de marca.
- Menção "nasceu se chamando Mensur" (capta buscas pelo nome antigo).
