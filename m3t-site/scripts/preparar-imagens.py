"""Gera as imagens otimizadas do site a partir do material original da M3T.

Uso: npm run imagens   (requer Python 3 + Pillow)
Originais: ../media-source/m3t/ e media/renato-recorte.png (foto do Renato já sem fundo).
Para trocar uma foto, substitua o original e rode de novo.
"""
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
M3T = RAIZ.parent / 'media-source' / 'm3t' / 'site-atual' / 'assets'
OUT = RAIZ / 'public' / 'img'

def salvar(im, nome, largura=None, q=82):
    if largura and im.width > largura:
        im = im.resize((largura, round(im.height * largura / im.width)), Image.LANCZOS)
    destino = OUT / nome
    destino.parent.mkdir(parents=True, exist_ok=True)
    im.save(destino, 'WEBP', quality=q, method=6)
    print(destino.relative_to(RAIZ), im.size)

# Logo original (cores da marca) e versão clara para fundo escuro: o azul vira branco, o verde fica
logo = Image.open(M3T / 'logo-m3t.png').convert('RGBA')
salvar(logo, 'logo-m3t.webp', q=92)
px = logo.load()
clara = logo.copy(); pc = clara.load()
for y in range(logo.height):
    for x in range(logo.width):
        r, g, b, a = px[x, y]
        if a and b > g:  # tons de azul do logo
            pc[x, y] = (255, 255, 255, a)
        elif a:
            pc[x, y] = (88, 196, 72, a)
salvar(clara, 'logo-m3t-clara.webp', q=92)

salvar(Image.open(M3T / 'mascote.png').convert('RGBA'), 'mascote.webp', q=90)
salvar(Image.open(M3T / 'moedas.png').convert('RGBA'), 'marcos-m3t.webp', 420, q=88)

ren = Image.open(RAIZ / 'media' / 'renato-recorte.png').convert('RGBA')
ren = ren.crop(ren.getbbox())
salvar(ren, 'renato.webp', 1000, q=86)
salvar(ren, 'renato-560.webp', 560, q=84)

servicos = ['topografia', 'georreferenciamento', 'levantamento-aereo', 'batimetria', 'levantamento-hibrido', 'laser-scanner-3d']
for i, nome in enumerate(servicos, 1):
    salvar(Image.open(M3T / f'serv{i}.png').convert('RGBA'), f'servicos/{nome}.webp', q=86)

clientes = ['copasa', 'fundacao-renova', 'tjmg', 'cemig', 'csn', 'ster-engenharia', 'ello-ambiental', 'toledo-mineracao', 'imobiliaria-sao-bernardo']
for i, nome in enumerate(clientes, 1):
    salvar(Image.open(M3T / f'case{i}.jpg').convert('RGB'), f'clientes/{nome}.webp', q=88)
