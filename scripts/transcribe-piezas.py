import json, sys, os
import mlx_whisper

for clave in ["contrato", "cheque", "consumo"]:
    audio = f"public/audio/{clave}.m4a"
    r = mlx_whisper.transcribe(audio, path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                               language="es", word_timestamps=True, verbose=False)
    palabras = []
    for s in r.get("segments", []):
        for w in s.get("words", []) or []:
            t = w.get("word", "").strip()
            if t:
                palabras.append({"w": t, "s": round(float(w["start"]),3), "e": round(float(w["end"]),3)})
    json.dump(palabras, open(f"work/palabras-{clave}.json","w"), ensure_ascii=False)
    print(clave, len(palabras), "palabras")
