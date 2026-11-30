# Módulo Derecho · video educativo animado

**41 piezas de video vertical (1080×1920) que explican el módulo completo de Derecho argentino**: contratos, títulos valores y defensa del consumidor. Hecho con [Remotion](https://remotion.dev) y voz neuronal de [edge-tts](https://github.com/rany2/edge-tts).

> Contenido basado en el material de estudio `Modulo_Derecho_Temas_Seleccionados.pdf`.
> Toda la normativa citada (art. 957, 984, 1123, 1187, 1251 CCyC; leyes 24.240, 24.452, 25.156, 20.680) está verificada contra ese texto.

## Qué hay acá

- **`out/entrega/modulo-completo/`** — los 41 videos renderizados + un `index.html` con reproductor
- **`src/edu/`** — el sistema visual: 9 *gadgets* reutilizables y 4 poses del profesor
- **`work/guiones.json`** — la narración de los 41 temas, escena por escena
- **`work/gen-guiones.py`** — el generador de esos guiones
- **`scripts/`** — el pipeline completo: voz → efectos → mezcla → render

## Cómo se ve

Cada pieza dura 19-37 s y tiene cuatro zonas:

| Zona | Contenido |
|---|---|
| Encabezado | capítulo y título del tema |
| Centro | el *gadget* de la escena |
| Costado | el profesor, en una de sus 4 poses |
| Abajo | subtítulo palabra por palabra, sincronizado con la voz |

Los 41 temas no son 41 diseños distintos: son combinaciones de **9 gadgets**
(`documento`, `checklist`, `numero`, `flujo`, `comparacion`, `sujetos`,
`escalera`, `cita`, `frase`) elegidos por un **arquetipo** según el tipo de tema
(`src/edu/arquetipos.ts`).

## Reproducirlo

```bash
export PATH="$HOME/bin:$PATH"   # si node/npm no están en el PATH
npm install

# ver una pieza en el estudio
npx remotion studio

# renderizar una pieza
npx remotion render src/index.ts c01-concepto out/c01.mp4

# renderizar las 41 (reanudable)
./scripts/render-temas.sh
```

Los audios de `public/temas/*.m4a` ya están en el repo, así que el render
funciona sin volver a generar la voz.

## Regenerar la voz y los efectos

Requiere Python con `edge-tts` y `ffmpeg` (el repo usa los binarios de
`ffmpeg-static` / `ffprobe-static`).

```bash
python3 -m venv .venv && .venv/bin/pip install edge-tts
.venv/bin/python work/gen-guiones.py     # -> work/guiones.json
.venv/bin/python scripts/gen-voz.py      # voz Dalia + timings por palabra
.venv/bin/python scripts/gen-sfx.py      # efectos sintetizados con ffmpeg
.venv/bin/python scripts/mezclar.py      # mezcla sfx + genera src/temas.generated.json
```

## Tres bugs que quedan documentados (porque cuestan horas)

1. **`concat` de ffmpeg descarta tramos si mezclás mp3 con wav.** Hay que
   normalizar cada escena a wav 48k mono antes de concatenar. Si no, se pierden
   las pausas y todo el subtítulo se adelanta ~1,3 s.

2. **`amix` recorta al primer input.** Usar `duration=longest` con `apad` y
   `atrim` explícitos, o se pierde el final del audio.

3. **El subtítulo nunca debe entrar con opacidad 0.** Produce un parpadeo en
   cada cambio de frase. Se queda a opacidad plena y hace un pequeño pop de
   escala.

## Stack

Remotion 4 · React 19 · TypeScript · edge-tts (voz `es-MX-DaliaNeural`) ·
ffmpeg para síntesis de efectos y mezcla
