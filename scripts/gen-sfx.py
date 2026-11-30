"""Efectos de sonido sintetizados con ffmpeg (sin descargar nada)."""
import subprocess, os
F = "node_modules/ffmpeg-static/ffmpeg"
OUT = "public/sfx"
os.makedirs(OUT, exist_ok=True)

def run(args):
    subprocess.run([F,"-y","-loglevel","error"]+args, check=True)

# whoosh: ruido filtrado con barrido de frecuencia
run(["-f","lavfi","-i","anoisesrc=d=0.5:c=pink:a=0.4",
     "-af","highpass=f=400,lowpass=f=3500,afade=t=in:d=0.12,afade=t=out:st=0.32:d=0.18,volume=1.6",
     f"{OUT}/whoosh.wav"])

# pop: golpe corto
run(["-f","lavfi","-i","sine=f=520:d=0.09",
     "-af","afade=t=out:st=0.02:d=0.07,volume=0.5",f"{OUT}/pop.wav"])

# click/tic de subtitulo
run(["-f","lavfi","-i","sine=f=1250:d=0.045",
     "-af","afade=t=out:st=0.008:d=0.035,volume=0.28",f"{OUT}/tic.wav"])

# sello: golpe grave con ruido
run(["-f","lavfi","-i","sine=f=90:d=0.3",
     "-f","lavfi","-i","anoisesrc=d=0.3:c=white:a=0.35",
     "-filter_complex","[0:a]afade=t=out:st=0.05:d=0.25[v];[1:a]lowpass=f=900,afade=t=out:st=0.02:d=0.2[n];[v][n]amix=inputs=2,volume=1.3",
     f"{OUT}/sello.wav"])

# ding correcto
run(["-f","lavfi","-i","sine=f=880:d=0.45",
     "-f","lavfi","-i","sine=f=1320:d=0.45",
     "-filter_complex","[0:a][1:a]amix=inputs=2,afade=t=out:st=0.15:d=0.3,volume=0.32",
     f"{OUT}/ding.wav"])

# error / rechazo
run(["-f","lavfi","-i","sine=f=180:d=0.35",
     "-af","afade=t=out:st=0.1:d=0.25,tremolo=f=12:d=0.7,volume=0.4",f"{OUT}/error.wav"])

# transicion ascendente
run(["-f","lavfi","-i","sine=f=300:d=0.6",
     "-af","asetrate=44100*1.6,aresample=44100,afade=t=in:d=0.2,afade=t=out:st=0.35:d=0.25,volume=0.25",
     f"{OUT}/subida.wav"])

for f in sorted(os.listdir(OUT)):
    print(f, os.path.getsize(f"{OUT}/{f}"), "bytes")
