# Trilha original gerada por código: pad + arpejo + baixo + batida leve. 96 BPM.
import numpy as np, wave, sys
SR = 44100
DUR = float(sys.argv[1])
BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT
N = int(DUR * SR) + SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
# D maj7 - B m7 - G maj7 - A sus4/A  (2 compassos cada)
CH = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [45, 52, 57, 62, 64]]
def env_adsr(n, a, r):
    e = np.ones(n); ia = int(a * SR); ir = int(r * SR)
    e[:ia] = np.linspace(0, 1, ia); e[-ir:] *= np.linspace(1, 0, ir); return e
def add(sig, t0, l=1.0, r=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig)); L[i:j] += sig[:j - i] * l; R[i:j] += sig[:j - i] * r
def lowpass(x, a):
    y = np.empty_like(x); acc = 0.0
    for k in range(len(x)): acc += a * (x[k] - acc); y[k] = acc
    return y
# pad (soma de parciais suaves, levemente desafinado em L/R)
t_ch = 2 * BAR
n_ch = int(np.ceil(DUR / t_ch)) + 1
for c in range(n_ch):
    notas = CH[c % 4]; t0 = c * t_ch; n = int((t_ch + 1.2) * SR); t = np.arange(n) / SR
    e = env_adsr(n, 1.0, 1.4)
    for m in notas[1:]:
        f = hz(m + 12)
        for det, pan in ((-0.0025, (0.9, 0.4)), (0.0025, (0.4, 0.9))):
            ff = f * (1 + det)
            s = (np.sin(2*np.pi*ff*t) + 0.28*np.sin(2*np.pi*2*ff*t) + 0.1*np.sin(2*np.pi*3*ff*t)) * e * 0.022
            s *= 1 + 0.15*np.sin(2*np.pi*0.18*t + m)
            add(s, t0, *pan)
    # baixo: nota fundamental em semínimas a partir do 2º acorde
    if t0 >= 8.0 and t0 < DUR - 6:
        for b in range(8):
            tb = t0 + b * BEAT; nb = int(BEAT * 0.95 * SR); tt = np.arange(nb) / SR
            f = hz(notas[0] - 12)
            s = (np.sin(2*np.pi*f*tt) + 0.2*np.sin(2*np.pi*2*f*tt)) * np.exp(-tt*2.2) * env_adsr(nb, 0.01, 0.08) * 0.11
            add(s, tb)
# arpejo (pluck) em colcheias
passo = BEAT / 2; k = 0; t0 = 4.0
padrao = [0, 2, 1, 3, 2, 4, 3, 1]
while t0 < DUR - 2.5:
    c = int(t0 // t_ch); notas = CH[c % 4]
    m = notas[1:][padrao[k % 8] % 4] + 24
    nb = int(1.1 * SR); tt = np.arange(nb) / SR; f = hz(m)
    s = (np.sin(2*np.pi*f*tt) + 0.35*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*9)) * np.exp(-tt*4.5) * 0.045
    s[:200] *= np.linspace(0, 1, 200)
    vel = 0.75 + 0.25 * (k % 2 == 0)
    pan = 0.5 + 0.35 * np.sin(k * 0.7)
    add(s * vel, t0, 1 - pan * 0.6, 0.4 + pan * 0.6)
    k += 1; t0 += passo
# bateria leve: bumbo nos tempos 1 e 3, chimbal nos contratempos, entre 8,5 s e o final
kn = int(0.35 * SR); tk = np.arange(kn) / SR
kick = np.sin(2*np.pi*(48*tk + 60*(1-np.exp(-tk*28))/28)) * np.exp(-tk*9) * 0.20
hn = int(0.06 * SR); hat = rng.standard_normal(hn); hat = hat - lowpass(hat, 0.35); hat *= np.exp(-np.arange(hn)/SR*90) * 0.016
t0 = 8.75 - 0.0
b = 0
while t0 < DUR - 7:
    if b % 2 == 0: add(kick, t0)
    add(hat, t0 + BEAT/2, 0.7, 1.0)
    b += 1; t0 += BEAT
# reverb simples (ecos difusos) e mixagem
for x in (L, R):
    y = x.copy()
    for d, g in ((0.031, .3), (0.047, .25), (0.073, .2), (0.113, .15), (0.161, .1)):
        i = int(d * SR); y[i:] += x[:-i] * g
    x[:] = y
fade_in = int(1.5 * SR); fade_out = int(4.0 * SR); fim = int(DUR * SR)
for x in (L, R):
    x[:fade_in] *= np.linspace(0, 1, fade_in)
    x[fim - fade_out:fim] *= np.linspace(1, 0, fade_out) ** 1.5
    x[fim:] = 0
st = np.stack([L[:fim], R[:fim]], 1)
st = np.tanh(st / np.abs(st).max() * 1.3) / np.tanh(1.3) * 0.85
with wave.open('musica.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', DUR)
