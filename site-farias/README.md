# Site Auto Elétrica Farias

Site de uma página: intro animada do logo, filme 3D em loop da partida e da carga (three.js, renderizado em tempo real), alternador que se monta com a rolagem (peças recortadas da imagem da oficina), serviços, antes e depois, prêmio, orçamento pelo WhatsApp e contato.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/ para publicar
npm run preview  # testa o build
```

## Onde mudar as informações

- Telefone/WhatsApp e Instagram: `src/contact.js`
- Horário (sábado sai sozinho a partir de 01/01/2027): `src/hours.js`
- Textos e serviços: `index.html`
- Fotos: `public/img/`

## Arquivos 3D

- `public/3d/carro.glb`: carro hatch do catálogo gratuito mint.gg (licença CC0, uso comercial livre).
- `public/3d/oficina.hdr`: iluminação 360° de uma oficina real, "Autoshop 01" do Poly Haven (CC0).
- O cofre do motor, a bateria, o motor de partida e o alternador são modelados por código em `src/film3d.js` e `src/parts3d.js`.
