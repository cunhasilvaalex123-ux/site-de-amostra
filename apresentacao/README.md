# Vídeo de apresentação — orçamento GeoMarco

`geomarco-demo-orcamento.mp4`: 2min00, 1920×1080, 30 fps, com narração em português, música de fundo e legendas na tela.
Mostra o site funcionando de verdade: escolha do serviço no carrossel, desenho do sítio no mapa de satélite,
área levada ao orçamento, relevo/vegetação, distância/urgência/extras, cálculo detalhado, validação dos dados
e a mensagem que chega pronta no WhatsApp da empresa.

Para gravar de novo (com o site servido em http://localhost:8765 a partir da pasta `geomarco/`):

    node apresentacao/gravar-demo.js        # grava os quadros (pasta frames/ ao lado do script)
    python3 apresentacao/montar-video.py saida.mp4

## Áudio
- Narração: Piper TTS, voz `pt_BR-cadu-medium` (rhasspy/piper-voices), gerada por `narrar.py` com cada fala no tempo da cena.
- Música: trilha original gerada por código (`musica.py`, 96 BPM, pad + arpejo + baixo + batida leve), sem direitos de terceiros.
- Mixagem (ffmpeg): música abaixa sozinha quando a voz fala (sidechain), volume final normalizado em -16 LUFS.

    python narrar.py pt_BR-cadu-medium 0.87      # precisa de: pip install piper-tts numpy + a voz baixada
    python musica.py 119.9
    python3 montar-video.py longo.mp4 119.9       # estende o cartão final até o fim da narração
