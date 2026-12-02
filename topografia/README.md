# Topografia & Agrimensura — site e plataforma de atendimento

Site de demonstração com sistema funcional de solicitações, checklists técnicos, orçamentos, área do cliente e painel da equipe.

## Rodar

```bash
cp .env.example .env.local   # preencha SESSION_SECRET, ADMIN_EMAIL e ADMIN_PASSWORD
npm install
npm run dev                  # http://localhost:3000
```

Produção:

```bash
npm run build && npm start
```

Requer Node 22+ (usa o SQLite embutido do Node, `node:sqlite`). Banco e documentos ficam em `DATA_DIR` (padrão `./storage`, fora de `/public`). Faça backup dessa pasta.

O primeiro administrador é criado automaticamente a partir de `ADMIN_EMAIL` / `ADMIN_PASSWORD` quando não há usuários. Entre em `/admin`.

## Publicar no Render

O arquivo `render.yaml` na raiz do repositório descreve o serviço (pasta `topografia/`, Node 22, disco persistente em `/var/data` para banco e documentos).

1. No Render: **New → Blueprint** e escolha este repositório.
2. Preencha `ADMIN_EMAIL`, `ADMIN_PASSWORD` (10+ caracteres) e `NEXT_PUBLIC_SITE_URL` (o endereço que o Render der, ou seu domínio). `SESSION_SECRET` é gerado automaticamente.
3. Opcional: `RESEND_API_KEY`, `NOTIFY_FROM` e `TEAM_EMAIL` para os avisos por e-mail.

O disco persistente exige um plano pago do Render. Sem disco, o banco e os documentos se perdem a cada nova publicação.

## Testes

```bash
npx tsc --noEmit
npx eslint src
# com o servidor rodando (de preferência `npm start`):
NODE_PATH=$(npm root -g) node tests/e2e.cjs
```

`tests/e2e.cjs` percorre com navegador real: solicitação de Topografia com anexos, Agrimensura com perguntas condicionais, Diagnóstico → solicitação, validações do servidor, envio duplicado, arquivo falso, origem externa, isolamento entre clientes, login da equipe, status, pedido de informação, observação interna, orçamento, aprovação pelo cliente e logout.

## Estrutura

| Caminho | O que é |
|---|---|
| `src/components/ui/elias-author-hero.tsx` | Hero da 21st.dev, código original sem alterações |
| `src/components/site/hero.tsx` | Conteúdo da hero (textos, cadernos técnicos, retrato) |
| `src/components/ui/topographic-lines.tsx` | Curvas de nível animadas (21st.dev, MIT) |
| `src/components/site/field-video.tsx` | Seção do vídeo em loop (`public/video/campo-loop.*`) |
| `src/components/site/scroll-sequence.tsx` | Sequência de frames presa ao scroll (`public/frames/`) |
| `src/components/site/services-ledger.tsx` | Lista de serviços (adaptada do “Editorial service list” da 21st.dev) |
| `src/lib/site.ts` | **Configuração central**: nome, URL e número do WhatsApp |
| `src/lib/forms/services.ts` | Perguntas, condições e documentos de cada serviço |
| `src/lib/forms/engine.ts` | Motor de formulário: visibilidade, validação (navegador e servidor), checklist |
| `src/lib/diagnostico.ts` | Regras do Diagnóstico Inicial do Terreno (orientativo) |
| `src/lib/server/` | Banco, autenticação, armazenamento de arquivos, notificações, regras de negócio |
| `src/app/api/` | Envio de solicitações, acesso do cliente, download protegido de documentos |
| `src/app/admin/` | Painel da equipe (login, painel, solicitações, serviços, equipe) |
| `scroll-standalone/` | Versão HTML/CSS/JS pura da animação de scroll (ver `LEIA-ME.md`) |

## Banco de dados

`users`, `sessions`, `clients`, `service_categories`, `requests`, `documents`, `status_history`, `internal_notes`, `pending_items`, `quotes`, `notifications`, `audit_log`, `settings`. Esquema em `src/lib/server/db.ts`.

## Segurança

- Senhas com scrypt; sessão da equipe em cookie httpOnly com token aleatório guardado como hash.
- Cliente acessa com protocolo + código (guardado como hash) e recebe cookie assinado válido só para aquele protocolo.
- Toda autorização acontece no servidor (páginas, server actions e rotas de API); o `proxy.ts` só redireciona.
- Arquivos: extensão permitida, assinatura do conteúdo conferida, 15 MB por arquivo, nome aleatório, fora de `/public`, download só com permissão e registrado em log.
- Bloqueio de origem externa em envios, limite de tentativas por IP, proteção contra envio duplicado.

## Configurações externas

| Variável | Para quê |
|---|---|
| `SESSION_SECRET` | Obrigatória em produção (32+ caracteres) |
| `NEXT_PUBLIC_SITE_URL` | Links nas notificações |
| `RESEND_API_KEY`, `NOTIFY_FROM`, `TEAM_EMAIL` | Envio real de e-mails. Sem elas, as notificações ficam registradas como “não configurado” e nada é simulado |
