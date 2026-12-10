# Pendências para confirmar com a M3T

O site não inventa dados da empresa. Os itens abaixo estão em aberto: até a M3T confirmar, o site não afirma nada sobre eles ou usa texto neutro. A lista completa de 47 perguntas por serviço está em `docs/servicos/00-indice-e-revisao.md`, seção 4.

## Antes de publicar

- [ ] **Foto do Renato:** autorização de uso de imagem. Se possível, uma foto em alta, de corpo até a cintura e com braços inteiros. A atual é uma selfie: ela está recortada e o braço sai pela borda.
- [ ] **WhatsApp dos botões:** (31) 99174-5368 em todo o site. O número (31) 99866-9491, gravado nos marcos, continua só como informação. Confirmar se o atendimento sai mesmo pelo 99174-5368.
- [ ] **Logo em vetor** (SVG, AI ou PDF), para ficar nítida em tela grande. Hoje a logo vem do PNG do site atual.
- [ ] **Formiguinha em alta resolução.** A atual tem 294×609 px.
- [ ] **Domínio m3t.com.br:** quem tem o acesso, e onde o site será hospedado.

## Textos que dependem de confirmação

- [ ] Batimetria: o site diz que a M3T é **"uma das poucas empresas da região"** que fazem batimetria (nunca "a única"). Confirmar que a M3T aceita esse texto.
- [ ] Área de atendimento: hoje o site diz "Mantena, o Vale do Rio Doce e o noroeste do Espírito Santo". Confirmar as cidades e a distância máxima.
- [ ] ART em todos os trabalhos, SIRGAS 2000 e credenciamento no INCRA/SIGEF. O site fala disso de forma geral; confirmar para poder afirmar sem ressalva.
- [ ] Equipamentos citados nas cenas (estação total, GNSS RTK, drone, ecobatímetro, laser scanner). Confirmar quais a M3T tem. Se algum for terceirizado, ajustar `cena.equipamentos` em `src/config/servicos.ts`.
- [ ] Os 6 serviços na ordem oficial. Confirmar que os textos dos cards e dos passos estão corretos.
- [ ] Fundação Renova aparece como **cliente histórico**, porque foi extinta em 2025.

## Mídia

- [ ] Fotos originais em alta dos serviços (as do site atual têm cerca de 590 px).
- [ ] Fotos de obras ou cases com autorização, se a M3T quiser uma seção de projetos.

## Abertura

- [ ] O dono do projeto começou a dizer, sobre a animação de abertura do GeoForma, "eu só não quero que…". A frase ficou incompleta e falta confirmar o que ele não quer.
- Hoje a abertura:
  - dura cerca de 4,5 s;
  - aparece uma vez por visita;
  - pode ser pulada com toque, tecla ou botão;
  - não aparece para quem pediu menos movimento no aparelho.
