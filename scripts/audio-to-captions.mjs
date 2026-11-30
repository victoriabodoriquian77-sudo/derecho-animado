#!/usr/bin/env node
/**
 * Copia un audio a public/, lo transcribe con whisper local (mlx-whisper) y
 * genera src/captions.generated.json con las frases y sus tiempos.
 *
 * Uso:  node scripts/audio-to-captions.mjs input/mi-audio.m4a
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";

const inputPath = process.argv[2];
if (!inputPath) {
  console.error("Uso: node scripts/audio-to-captions.mjs <ruta-audio>");
  process.exit(1);
}
if (!existsSync(inputPath)) {
  console.error(`No existe: ${inputPath}`);
  process.exit(1);
}

const ROOT = path.resolve(import.meta.dirname, "..");
const PY = path.join(ROOT, ".venv/bin/python");
// ffmpeg completo (el que trae Remotion viene recortado y no lee todos los formatos)
const FFMPEG = path.join(ROOT, "node_modules/ffmpeg-static/ffmpeg");
const FFPROBE = path.join(ROOT, "node_modules/ffprobe-static/bin/darwin/arm64/ffprobe");
const PUBLIC = path.join(ROOT, "public");
const TMP = path.join(ROOT, "out");

mkdirSync(PUBLIC, { recursive: true });
mkdirSync(TMP, { recursive: true });

const base = path.basename(inputPath).replace(/\.[^.]+$/, "");
// Normalizamos todo a m4a (audio AAC): lo lee el navegador y Remotion.
const publicName = `${base}.m4a`;
const audioFile = path.join(PUBLIC, publicName);
console.log(`Convirtiendo ${inputPath} -> public/${publicName} ...`);
execFileSync(
  FFMPEG,
  ["-y", "-i", inputPath, "-vn", "-c:a", "aac", "-b:a", "192k", audioFile],
  { stdio: ["ignore", "ignore", "pipe"] },
);
console.log(`Audio listo: public/${publicName}`);

// --- duración ---
const duration = Number(
  execFileSync(
    FFPROBE,
    [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1",
      audioFile,
    ],
    { encoding: "utf8" },
  ).trim(),
);
console.log(`Duración: ${duration.toFixed(2)} s`);

// --- transcribir ---
console.log("Transcribiendo con whisper local (la primera vez baja el modelo ~1.5 GB)...");
const pyScript = `
import json, sys, mlx_whisper
audio, out = sys.argv[1], sys.argv[2]
result = mlx_whisper.transcribe(
    audio,
    path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
    word_timestamps=True,
    language="es",
    verbose=False,
)
json.dump(result, open(out, "w"), ensure_ascii=False)
print("segmentos:", len(result.get("segments", [])))
`;
const rawOut = path.join(TMP, "whisper-raw.json");
// mlx-whisper invoca `ffmpeg` desde el PATH: le damos el completo + un shim en out/bin
const shimDir = path.join(TMP, "bin");
mkdirSync(shimDir, { recursive: true });
execFileSync("ln", ["-sf", FFMPEG, path.join(shimDir, "ffmpeg")]);
execFileSync(PY, ["-c", pyScript, audioFile, rawOut], {
  stdio: "inherit",
  env: { ...process.env, PATH: `${shimDir}:${path.dirname(PY)}:${process.env.PATH}` },
});

const raw = JSON.parse(readFileSync(rawOut, "utf8"));
const segments = (raw.segments || [])
  .map((s) => ({
    text: String(s.text || "").trim(),
    start: Number(Number(s.start).toFixed(3)),
    end: Number(Number(s.end).toFixed(3)),
  }))
  .filter((s) => s.text.length > 0);

const outFile = path.join(ROOT, "src/captions.generated.json");
// Conserva estilo/título que ya estuvieran editados; solo pisa audio y subtítulos
let previous = {};
try {
  previous = JSON.parse(readFileSync(outFile, "utf8"));
} catch {
  previous = {};
}

const props = {
  ...previous,
  audioSrc: publicName,
  durationInSeconds: Number(duration.toFixed(3)),
  captions: segments,
};
writeFileSync(outFile, JSON.stringify(props, null, 2));
console.log(`Listo: ${segments.length} frases -> src/captions.generated.json`);
