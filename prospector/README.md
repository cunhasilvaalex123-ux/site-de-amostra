# Prospector

Ferramenta pessoal de prospecção. Você escolhe **nichos** (dentista, barbearia…) e **regiões**
(bairros/cidades). Ela busca os comércios no Google Maps, abre o site de cada um e mostra quem:

| Situação | O que significa |
|---|---|
| **Sem site** | Não tem site cadastrado no Google |
| **Site fora do ar** | Site dá erro, não abre, está "em construção" ou com domínio parado |
| **Só rede social** | O "site" é Instagram, Facebook, Linktree, wa.me… |
| **Tem site, mas sem sistema** | Site sem agendamento online (clínicas, salões, barbearias…) ou sem cardápio digital (restaurantes) |
| **Site velho / design ruim** | Sem HTTPS, ruim no celular, rodapé com ano antigo, plataforma gratuita, tecnologia ultrapassada (Flash, layout em tabelas, jQuery/Bootstrap antigos), sem botão de WhatsApp |
| *Site ok* | Site moderno e com sistema — o único grupo escondido por padrão |

Cada comércio ganha uma **nota de oportunidade (0–100)**, um botão de **WhatsApp com a mensagem
pronta**, link do Maps e um mini-CRM (novo → contatado → respondeu → reunião → fechado), salvo no navegador.
Dá para exportar tudo em CSV (abre no Excel). Cada busca também fica salva em `data/`.

## Como rodar (no seu computador)

1. Instale o [Node.js](https://nodejs.org) 20.12 ou mais novo.
2. Crie a chave do Google (passo abaixo) e copie `.env.example` para `.env` com ela:
   ```
   GOOGLE_PLACES_API_KEY=sua_chave_aqui
   ```
3. Na pasta `prospector`, rode:
   ```
   node server.js
   ```
4. Abra http://localhost:3333

Sem chave, marque **Modo demonstração** para ver a tela funcionando com dados fictícios.

## Chave da Google Places API

1. Entre em https://console.cloud.google.com e crie um projeto.
2. Ative a cobrança (cartão). O Google dá uma cota grátis por mês; para uso pessoal normalmente não passa dela —
   confira os valores atuais em https://developers.google.com/maps/billing-and-pricing/pricing.
3. Em **APIs e serviços → Biblioteca**, ative **Places API (New)**.
4. Em **Credenciais → Criar credenciais → Chave de API**. Restrinja a chave à *Places API (New)*.
5. Dica: em **Cotas**, limite as requisições por dia para não ter surpresa na fatura.

## Dicas de uso

- Cada combinação nicho × região traz no máximo 60 resultados (limite do Google). Para cobrir uma cidade,
  liste vários bairros, um por linha.
- Filtre "Só celular" para ficar só com números que provavelmente têm WhatsApp.
- Leia a mensagem antes de enviar e personalize — mensagem genérica em massa vira bloqueio no WhatsApp.
