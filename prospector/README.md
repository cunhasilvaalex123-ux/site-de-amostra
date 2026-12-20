# Prospector

Ferramenta pessoal de prospecção. Você escolhe **nichos** (dentista, barbearia…) e **regiões**
(bairros/cidades). Ela busca os comércios no Google Maps, abre o site de cada um e mostra quem:

| Situação | O que significa |
|---|---|
| **Sem site** | Não tem site cadastrado no Google |
| **Site fora do ar** | Site dá erro, não abre, está "em construção" ou com domínio parado |
| **Só rede social / diretório** | O "site" é Instagram, Facebook, Linktree, ou só uma página em diretório (iFood, Zomato, Doctoralia…) |
| **Tem site, mas sem sistema** | Site sem agendamento online (clínicas, salões, barbearias…) ou sem cardápio digital (restaurantes) |
| **Site velho / design ruim** | Sem HTTPS, ruim no celular, rodapé com ano antigo, plataforma gratuita, tecnologia ultrapassada (Flash, layout em tabelas, jQuery/Bootstrap antigos), sem botão de WhatsApp |
| *Site ok* | Site moderno e com sistema — o único grupo escondido por padrão |

Cada comércio ganha uma **nota de oportunidade (0–100)**, um botão de **WhatsApp com a mensagem
pronta**, link do Maps e um mini-CRM (novo → contatado → respondeu → reunião → fechado), salvo no navegador.
Dá para exportar tudo em CSV (abre no Excel). Cada busca também fica salva em `data/`.

## De onde vêm os comércios

| Fonte | Precisa de | Prós e contras |
|---|---|---|
| **OpenStreetMap** (padrão) | Nada — sem cadastro, sem cartão | Grátis e sem limite de 60, mas no Brasil tem menos comércios e muitos sem telefone. "Sem site" aqui quer dizer "sem site no mapa": use o link **Conferir no Google** antes de abordar |
| **Google Maps** | Chave da Places API (pede cartão; tem cota grátis) | Bem mais completo, com telefone e avaliações. Máximo de 60 por busca |
| **Demonstração** | Nada | Dados fictícios, só para ver a tela |

## Como rodar (no seu computador)

1. Instale o [Node.js](https://nodejs.org) (versão LTS) — uma vez só.
2. Abra a pasta `prospector` e dê **dois cliques em `INICIAR-PROSPECTOR.bat`** (no Mac: `INICIAR-PROSPECTOR-mac.command`).
3. O navegador abre sozinho em http://localhost:3333. Deixe a janela preta aberta enquanto usa.

**Atalho na barra de tarefas (Windows):** dê dois cliques em `CRIAR-ATALHO.bat`. Ele cria o atalho
**Prospector** (com ícone) na Área de Trabalho e no Menu Iniciar. Depois aperte a tecla Windows, digite
`Prospector`, clique com o botão direito → **Fixar na barra de tarefas**. A janela preta abre minimizada.

Se o OpenStreetMap disser que está lotado, é o servidor gratuito dele: espere alguns minutos e busque de novo.

Para usar o Google, crie a chave (abaixo), copie `.env.example` para `.env` e cole a chave em
`GOOGLE_PLACES_API_KEY=`.

## Chave da Google Places API

1. Entre em https://console.cloud.google.com e crie um projeto.
2. Ative a cobrança (cartão). O Google dá uma cota grátis por mês; para uso pessoal normalmente não passa dela —
   confira os valores atuais em https://developers.google.com/maps/billing-and-pricing/pricing.
3. Em **APIs e serviços → Biblioteca**, ative **Places API (New)**.
4. Em **Credenciais → Criar credenciais → Chave de API**. Restrinja a chave à *Places API (New)*.
5. Dica: em **Cotas**, limite as requisições por dia para não ter surpresa na fatura.

## Dicas de uso

- No Google, cada combinação nicho × região traz no máximo 60 resultados. Para cobrir uma cidade,
  liste vários bairros, um por linha.
- O painel "Pesquisar direto" abre o Google Maps e o Instagram já com a pesquisa pronta (ex.: "barbearia em Governador Valadares, MG"), para achar mais comércios na mão.
- Achou um comércio no Maps ou no Instagram? Use "Adicione à lista": cole nome, telefone e site (ou @instagram) e ele entra na lista com nota e mensagem. Fica salvo no navegador.
- Filtre "Só celular" para ficar só com números que provavelmente têm WhatsApp.
- Leia a mensagem antes de enviar e personalize — mensagem genérica em massa vira bloqueio no WhatsApp.
