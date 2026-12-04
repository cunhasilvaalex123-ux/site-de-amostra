import json, sys, subprocess
d = json.load(open('frames.json'))
fr = d['frames']; fim = d['fim']
if len(sys.argv) > 2: fim = fr[0][1] + float(sys.argv[2])
saida = sys.argv[1] if len(sys.argv) > 1 else 'demo.mp4'
with open('lista.txt', 'w') as f:
    for i, (nome, ts) in enumerate(fr):
        prox = fr[i+1][1] if i+1 < len(fr) else fim
        f.write(f"file 'frames/{nome}'\nduration {max(0.001, prox-ts):.4f}\n")
    f.write(f"file 'frames/{fr[-1][0]}'\n")
total = fim - fr[0][1]
cmd = ['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','lista.txt',
  '-vf', f'fps=30,scale=1920:1080:flags=lanczos,fade=t=in:st=0:d=0.6,fade=t=out:st={total-0.8:.2f}:d=0.8,format=yuv420p',
  '-c:v','libx264','-preset','slow','-crf','20','-profile:v','high','-movflags','+faststart', saida]
subprocess.run(cmd, check=True)
print('ok', saida, round(total,1))
