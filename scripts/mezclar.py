# -*- coding: utf-8 -*-
"""Une las escenas de cada tema en un audio y mezcla los efectos de sonido
en los puntos exactos de transición. Escribe src/temas.generated.json."""
import json, os, subprocess, math

F = "node_modules/ffmpeg-static/ffmpeg"
FP = "node_modules/ffprobe-static/bin/darwin/arm64/ffprobe"
SALIDA = "public/temas"
os.makedirs(SALIDA, exist_ok=True)

MARCA = 0.32   # silencio entre escenas

def dur(p):
    return float(subprocess.run([FP,"-v","error","-show_entries","format=duration",
                                 "-of","csv=p=0",p],capture_output=True,text=True).stdout.strip())

def run(a):
    r = subprocess.run([F,"-y","-loglevel","error"]+a, capture_output=True, text=True)
    if r.returncode != 0:
        print("FFMPEG FALLO:", " ".join(a)[:200], r.stderr[:300])
        raise SystemExit(1)

timings = json.load(open("work/voz-timings.json"))
guiones = json.load(open("work/guiones.json"))
salida = {}

for tema, data in timings.items():
    escenas = data["escenas"]

    # 1) concatenar escenas con una marca de silencio
    partes, inicios, t = [], [], 0.0
    for e in escenas:
        inicios.append(round(t, 3))
        # normalizo a wav 48k mono: concat exige formatos identicos
        w = f"work/norm-{tema}-{e['id']}.wav"
        run(["-i", e["mp3"], "-ar","48000","-ac","1", w])
        partes.append(w)
        t += e["dur"] + MARCA

        sil = f"work/sil-{tema}-{e['id']}.wav"
        run(["-f","lavfi","-i","anullsrc=r=48000:cl=mono","-t",str(MARCA),sil])
        partes.append(sil)

    lista = f"work/lista-{tema}.txt"
    with open(lista,"w") as f:
        f.write("\n".join(f"file '{os.path.abspath(p)}'" for p in partes))
    voz = f"work/voz-{tema}.wav"
    run(["-f","concat","-safe","0","-i",lista,"-ar","48000","-ac","1",voz])
    total = dur(voz)

    # 2) efectos: whoosh al inicio de cada escena (menos la primera),
    #    tic en el subtítulo, sello si lo hay
    entradas = ["-i", voz]
    filtros = []
    idx = 1
    usa_sfx = []
    for i, ini in enumerate(inicios):
        if i == 0: continue
        usa_sfx.append(("whoosh", ini, 0.22))
    # tics suaves cada 4 s para dar ritmo al subtítulo
    for tt in [x*4 for x in range(1, int(total/4)+1)]:
        usa_sfx.append(("tic", tt, 0.10))

    # agrego cada efecto con su delay
    for n,(nombre, cuando, vol) in enumerate(usa_sfx):
        entradas += ["-i", f"public/sfx/{nombre}.wav"]
        ms = int(cuando*1000)
        filtros.append(f"[{idx}:a]adelay={ms}|{ms},volume={vol}[s{idx}]")
        idx += 1

    mezcla = "[0:a]" + "".join(f"[s{i}]" for i in range(1, idx)) 
    filtros.append(f"{mezcla}amix=inputs={idx}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur={total+2},atrim=0:{total}[out]")

    final = f"{SALIDA}/{tema}.m4a"
    run([*entradas,"-filter_complex",";".join(filtros),"-map","[out]",
         "-c:a","aac","-b:a","128k","-ar","44100",final])

    salida[tema] = {
        "titulo": data["titulo"],
        "capitulo": data["capitulo"],
        "tipo": guiones[tema].get("tipo","general"),
        "inicios": inicios,
        "duracion": round(dur(final),3),
        "escenas": [{"id": e["id"], "texto": e["texto"], "palabras": e["palabras"]} for e in escenas],
    }
    print(f"{tema}: {len(escenas)} escenas, {salida[tema]['duracion']}s, {len(usa_sfx)} sfx")

json.dump(salida, open("src/temas.generated.json","w"), ensure_ascii=False)
print("\ntemas:", len(salida), "| total:", round(sum(v["duracion"] for v in salida.values()),1), "s")
