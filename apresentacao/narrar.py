import wave, json, sys, numpy as np
from piper_tts import PiperVoice, SynthesisConfig
voz = sys.argv[1] if len(sys.argv) > 1 else 'pt_BR-faber-medium'
v = PiperVoice.load(f'../vozes/{voz}.onnx')
cfg = SynthesisConfig(length_scale=float(sys.argv[2]) if len(sys.argv) > 2 else 0.94, noise_scale=0.6, noise_w_scale=0.8, sentence_silence=0.16)
SEG = [
 (0.6,  "Conheça o orçamento online da GeoMarco."),
 (4.4,  "O cliente entra no site e já encontra o botão para calcular o orçamento."),
 (8.8,  "Primeiro, ele escolhe o serviço. É só arrastar: cada serviço tem foto, prazo e descrição. Para um sítio, ele escolhe geo referenciamento, e clica em orçar."),
 (19.4, "O serviço já vem marcado. Mas, e se o cliente não souber o tamanho do terreno? Ele abre o mapa de satélite, encontra o sítio, e marca cada canto da cerca."),
 (31.2, "Para fechar, é só clicar de novo no primeiro ponto."),
 (38.6, "Na hora, o site mede a área em metros quadrados, hectares e alqueires. Clicando aqui, ela vai direto para o orçamento."),
 (46.6, "E a estimativa já aparece ao lado."),
 (51.8, "Depois, ele diz como é o terreno: relevo e vegetação. E o preço se ajusta na hora."),
 (60.0, "Ele informa a distância da sede. Até trinta quilômetros, o deslocamento é grátis. Se tiver pressa, o urgente soma trinta por cento, e o prazo diminui. E os extras, como cartório e A erre tê, somam sozinhos."),
 (73.4, "Tudo transparente: cada linha do cálculo, a faixa de preço e o prazo."),
 (80.8, "Por último, nome, cidade e uátsap. Se faltar alguma informação, o site avisa. Pronto: é só enviar."),
 (94.6, "E o profissional recebe o pedido completo no uátsap: serviço, área medida, terreno, distância, extras, valores e contato. É só conferir e marcar a visita."),
 (105.6,"E ainda tem: diagnóstico do serviço, conversor de medidas, cálculo de inclinação, lista de documentos, agendamento de visita e protocolo. GeoMarco: mais tempo no campo, menos tempo no telefone."),
]
sr = v.config.sample_rate
partes, fim = [], 0.0
for t, txt in SEG:
    a = np.concatenate([c.audio_int16_array for c in v.synthesize(txt, syn_config=cfg)]).astype(np.float32) / 32768
    ini = max(t, fim + 0.3)
    d = len(a) / sr
    print(f"{t:6.1f} -> {ini:6.1f} .. {ini+d:6.1f}  ({d:4.1f}s)  {'ATRASO' if ini > t + 0.05 else ''}")
    partes.append((ini, a)); fim = ini + d
total = fim + 1.6
buf = np.zeros(int(total * sr) + 1, np.float32)
for ini, a in partes:
    i = int(ini * sr); buf[i:i+len(a)] += a
buf = buf / max(1e-6, np.abs(buf).max()) * 0.89
with wave.open('narracao.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((buf * 32767).astype(np.int16).tobytes())
json.dump({'fim_fala': fim, 'total': total}, open('narracao.json', 'w'))
print('fim da fala', round(fim, 1), 'total', round(total, 1))
