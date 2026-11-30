#!/usr/bin/env python3
"""
Transcribe un audio largo por bloques, con progreso y reanudable.

Uso:
  python transcribe_long.py <audio.m4a> <salida.json> [chunk_segundos]

Guarda <salida>.parts/parte-000.json por cada bloque, así si se corta
se retoma donde quedó en vez de empezar de nuevo.
"""
import json
import os
import subprocess
import sys
import time

import mlx_whisper

MODEL = "mlx-community/whisper-large-v3-turbo"


def duracion(path: str) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", path],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    audio, salida = sys.argv[1], sys.argv[2]
    chunk = int(sys.argv[3]) if len(sys.argv) > 3 else 300  # 5 min

    total = duracion(audio)
    partes_dir = salida + ".parts"
    os.makedirs(partes_dir, exist_ok=True)

    print(f"Audio: {total/60:.1f} min ({total:.1f} s) en bloques de {chunk} s", flush=True)

    n = 0
    start = 0.0
    t0 = time.time()
    while start < total:
        end = min(start + chunk, total)
        destino = os.path.join(partes_dir, f"parte-{n:03d}.json")

        if os.path.exists(destino):
            print(f"[{n}] ya transcripto, salteo", flush=True)
        else:
            tmp_wav = os.path.join(partes_dir, f"parte-{n:03d}.wav")
            subprocess.run(
                ["ffmpeg", "-y", "-loglevel", "error", "-ss", str(start),
                 "-t", str(end - start), "-i", audio, "-ar", "16000",
                 "-ac", "1", tmp_wav],
                check=True,
            )
            print(f"[{n}] {start/60:.1f}-{end/60:.1f} min transcribiendo...", flush=True)
            result = mlx_whisper.transcribe(
                tmp_wav,
                path_or_hf_repo=MODEL,
                language="es",
                word_timestamps=True,
                verbose=False,
                condition_on_previous_text=False,
            )
            segs = []
            for s in result.get("segments", []):
                texto = str(s.get("text", "")).strip()
                if not texto:
                    continue
                palabras = []
                for w in s.get("words", []) or []:
                    t = str(w.get("word", "")).strip()
                    if not t:
                        continue
                    palabras.append({
                        "word": t,
                        "start": round(start + float(w["start"]), 3),
                        "end": round(start + float(w["end"]), 3),
                    })
                segs.append({
                    "text": texto,
                    "start": round(start + float(s["start"]), 3),
                    "end": round(start + float(s["end"]), 3),
                    "words": palabras,
                })
            with open(destino, "w", encoding="utf-8") as f:
                json.dump(segs, f, ensure_ascii=False, indent=1)
            os.remove(tmp_wav)
            print(f"[{n}] listo: {len(segs)} frases "
                  f"({(time.time()-t0)/(n+1):.0f} s/bloque)", flush=True)

        n += 1
        start = end

    # --- merge ---
    todos = []
    for i in range(n):
        p = os.path.join(partes_dir, f"parte-{i:03d}.json")
        if os.path.exists(p):
            with open(p, encoding="utf-8") as f:
                todos.extend(json.load(f))

    todos.sort(key=lambda s: s["start"])
    # limpia solapamientos y frases vacías
    limpio = []
    for s in todos:
        if s["text"].strip() and (not limpio or s["start"] >= limpio[-1]["start"]):
            limpio.append(s)

    with open(salida, "w", encoding="utf-8") as f:
        json.dump({"duration": total, "segments": limpio}, f, ensure_ascii=False, indent=1)

    print(f"\nTotal: {len(limpio)} frases -> {salida}", flush=True)
    print(f"Tiempo: {(time.time()-t0)/60:.1f} min", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
