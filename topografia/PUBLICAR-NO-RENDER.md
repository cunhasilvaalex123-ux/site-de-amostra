# Como publicar o site no Render (passo a passo)

O projeto já está pronto para o Render: o arquivo `render.yaml` na raiz do repositório descreve tudo.

## 1. Criar a conta
1. Acesse **render.com** e clique em **Get Started**.
2. Escolha **GitHub** para entrar com a mesma conta onde está o repositório `site-de-amostra`.
3. Autorize o Render a ver o repositório `site-de-amostra`.

## 2. Criar o site a partir do Blueprint
1. No painel do Render, clique em **New +** → **Blueprint**.
2. Escolha o repositório **cunhasilvaalex123-ux/site-de-amostra**.
3. Em **Branch**, escolha **topografia-agrimensura** (ou **main**, se você já fez o merge do pull request).
4. O Render lê o `render.yaml` e mostra o serviço **topografia-agrimensura**.

## 3. Preencher as configurações
O Render pede alguns valores:

| Campo | O que colocar |
|---|---|
| `ADMIN_EMAIL` | o e-mail que você vai usar para entrar no painel da equipe |
| `ADMIN_PASSWORD` | uma senha com 10 caracteres ou mais |
| `NEXT_PUBLIC_SITE_URL` | pode deixar em branco agora; depois coloque o endereço que o Render der (ex.: `https://topografia-agrimensura.onrender.com`) |
| `RESEND_API_KEY`, `NOTIFY_FROM`, `TEAM_EMAIL` | opcionais, só para enviar e-mails. Pode deixar em branco |

`SESSION_SECRET` é gerado sozinho.

## 4. Publicar
1. Clique em **Apply** / **Deploy**.
2. Aguarde de 5 a 10 minutos. Quando aparecer **Live**, clique no endereço que termina em `.onrender.com`.
3. Para entrar no painel da equipe: endereço do site + `/admin`, com o e-mail e a senha do passo 3.

## Sobre o plano
- O `render.yaml` usa o plano **Starter** com **disco** (cerca de US$ 7/mês). O disco guarda as solicitações e os documentos dos clientes.
- Só para **demonstração**, dá para usar o plano **Free**: antes do Deploy, troque o plano para *Free* e remova o disco. O site funciona normalmente, mas as solicitações de teste são apagadas quando o serviço reinicia, e o site demora uns 30 segundos para abrir depois de ficar parado.

## Se der erro
Copie a mensagem que aparece em **Logs** no Render e mande na conversa com o Claude.
