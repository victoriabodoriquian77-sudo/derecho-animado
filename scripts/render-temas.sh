#!/usr/bin/env bash
# Renderiza todas las piezas educativas. Reanudable: saltea las que ya existen.
set -u
cd "$(dirname "$0")/.."
export PATH="$HOME/bin:$PATH"
mkdir -p out/temas

IDS=$(node -e "console.log(Object.keys(require('./src/temas.generated.json')).join(' '))")
for id in $IDS; do
  if [ -s "out/temas/$id.mp4" ]; then echo "salteo $id"; continue; fi
  ./node_modules/.bin/remotion render src/index.ts "$id" "out/temas/$id.mp4" \
    --concurrency=3 --log=error 2>&1 | grep -i "error" | head -2
  echo "ok $id"
done
