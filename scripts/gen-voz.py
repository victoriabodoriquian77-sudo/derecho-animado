# -*- coding: utf-8 -*-
"""Genera la voz de Dalia para cada escena + los tiempos exactos de cada palabra."""
import asyncio, json, os, subprocess, sys
import edge_tts

VOZ = "es-MX-DaliaNeural"
RATE = "-4%"        # un poco más lento: ritmo de profesor
FFMPEG = "node_modules/ffmpeg-static/ffmpeg"
FFPROBE = "node_modules/ffprobe-static/bin/darwin/arm64/ffprobe"
SALIDA = "work/voz"
os.makedirs(SALIDA, exist_ok=True)

def dur(p):
    return float(subprocess.run([FFPROBE,"-v","error","-show_entries","format=duration",
                                 "-of","csv=p=0",p],capture_output=True,text=True).stdout.strip())

async def una(texto, mp3):
    c = edge_tts.Communicate(texto, VOZ, rate=RATE, boundary="WordBoundary")
    palabras = []
    with open(mp3,"wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                # offsets en 100 nanosegundos -> segundos
                s = ch["offset"]/1e7
                e = s + ch["duration"]/1e7
                palabras.append({"w": ch["text"], "s": round(s,3), "e": round(e,3)})
    return palabras

async def main():
    guiones = json.load(open("work/guiones.json"))
    salida = {}
    for tema, data in guiones.items():
        escenas = []
        for e in data["escenas"]:
            mp3 = f"{SALIDA}/{tema}-{e['id']}.mp3"
            pal = await una(e["texto"], mp3)
            escenas.append({"id": e["id"], "texto": e["texto"], "mp3": mp3,
                            "dur": round(dur(mp3),3), "palabras": pal})
            print(f"  {tema}/{e['id']}: {len(pal)} palabras, {escenas[-1]['dur']}s")
        salida[tema] = {"titulo": data["titulo"], "capitulo": data["capitulo"], "escenas": escenas}
    json.dump(salida, open("work/voz-timings.json","w"), ensure_ascii=False, indent=1)
    print("total temas:", len(salida))

asyncio.run(main())
