# Vídeo de apresentação — orçamento GeoMarco

`geomarco-demo-orcamento.mp4`: 1min52, 1920×1080, 30 fps, sem áudio, com legendas em português na tela.
Mostra o site funcionando de verdade: escolha do serviço no carrossel, desenho do sítio no mapa de satélite,
área levada ao orçamento, relevo/vegetação, distância/urgência/extras, cálculo detalhado, validação dos dados
e a mensagem que chega pronta no WhatsApp da empresa.

Para gravar de novo (com o site servido em http://localhost:8765 a partir da pasta `geomarco/`):

    node apresentacao/gravar-demo.js        # grava os quadros (pasta frames/ ao lado do script)
    python3 apresentacao/montar-video.py saida.mp4
