#!/bin/bash
# Renderiza el video completo en tramos y los une al final.
#
# Por qué en tramos: en esta Mac (8 GB) un render largo se degrada muchísimo
# (1000 frames pueden tardar 15 min). Tramos de 300 frames con
# concurrencia 3 son estables (~8 s por tramo).
#
# Es reanudable: si se corta, se vuelve a correr y saltea lo ya hecho.
#
# Uso: ./scripts/render-chunks.sh [frames_por_tramo]

set -uo pipefail

cd "$(dirname "$0")/.." || exit 1
export PATH="$HOME/bin:$PATH"

CHUNK="${1:-300}"
TOTAL=163202
SALIDA="out/entrega/video/Modulo_Derecho_Temas_Seleccionados.mp4"
TMP="out/chunks"
CONCURRENCY=3
RENDER="./node_modules/.bin/remotion"
FFMPEG="node_modules/ffmpeg-static/ffmpeg"
AUDIO="public/Modulo_Derecho_Temas_Seleccionados.m4a"

mkdir -p "$TMP"

if [ "${FORCE:-0}" != "1" ] && [ -f "$SALIDA" ]; then
  echo "Ya existe $SALIDA. Usá FORCE=1 para rehacerlo."
  exit 0
fi

# --- 1. Renderizar tramos ---
desde=0
while [ "$desde" -lt "$TOTAL" ]; do
  hasta=$(( desde + CHUNK - 1 ))
  [ "$hasta" -ge "$TOTAL" ] && hasta=$(( TOTAL - 1 ))
  tramo=$(printf "%s/chunk-%06d-%06d.mp4" "$TMP" "$desde" "$hasta")

  if [ -s "$tramo" ]; then
    echo "ya existe $tramo"
  else
    echo "=== frames $desde-$hasta ==="
    inicio=$(date +%s)
    ok=0
    intentos=0
    while [ "$intentos" -lt 4 ]; do
      if "$RENDER" render src/index.ts MotionGraphics "$tramo" \
          --frames="$desde-$hasta" --concurrency="$CONCURRENCY" --muted \
          --timeout=180000 --log=error; then
        ok=1
        break
      fi
      intentos=$((intentos + 1))
      echo "  falló (intento $intentos), reintentando..."
      rm -f "$tramo"
      pkill -9 -f "chrome-headless-shell" 2>/dev/null
      sleep 3
    done
    if [ "$ok" != "1" ]; then
      echo "ERROR definitivo en frames $desde-$hasta"
      exit 1
    fi
    echo "  listo en $(( $(date +%s) - inicio ))s"
    pkill -9 -f "chrome-headless-shell" 2>/dev/null
    sleep 1
  fi

  desde=$((hasta + 1))
done

# --- 2. Unir ---
echo "=== uniendo tramos ==="
: > "$TMP/lista.txt"
for f in $(ls "$TMP"/chunk-*.mp4 | sort); do
  echo "file '$(basename "$f")'" >> "$TMP/lista.txt"
done
echo "tramos a unir: $(wc -l < "$TMP/lista.txt")"

"$FFMPEG" -y -loglevel error -f concat -safe 0 -i "$TMP/lista.txt" -c copy "$TMP/video-sin-audio.mp4" || exit 1

# --- 3. Audio ---
echo "=== agregando audio ==="
"$FFMPEG" -y -loglevel error -i "$TMP/video-sin-audio.mp4" -i "$AUDIO" \
  -c:v copy -c:a aac -b:a 128k -shortest "$SALIDA" || exit 1

echo "=== LISTO: $SALIDA ==="
ls -lh "$SALIDA"
