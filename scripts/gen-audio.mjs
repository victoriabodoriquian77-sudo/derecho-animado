#!/usr/bin/env node
/** Genera el audio de cada escena con la voz del sistema y arma un audio por pieza. */
import { execFileSync, execSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import path from "node:path";
import { GUIONES } from "../work/guiones.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const FFMPEG = path.join(ROOT, "node_modules/ffmpeg-static/ffmpeg");
const FFPROBE = path.join(ROOT, "node_modules/ffprobe-static/bin/darwin/arm64/ffprobe");
const OUT = path.join(ROOT, "work/audio");
const PUB = path.join(ROOT, "public/audio");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(PUB, { recursive: true });

const dur = (f) =>
  Number(
    execFileSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration",
      "-of", "default=nw=1:nk=1", f], { encoding: "utf8" }).trim(),
  );

const manifiesto = {};

for (const [clave, g] of Object.entries(GUIONES)) {
  const partes = [];
  const escenas = [];

  for (const e of g.escenas) {
    const aiff = path.join(OUT, `${clave}-${e.id}.aiff`);
    const wav = path.join(OUT, `${clave}-${e.id}.wav`);
    execFileSync("say", ["-v", g.voz, "-r", "180", "-o", aiff, e.texto]);
    // normalizamos a wav 48k mono para unir sin problemas
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", aiff,
      "-ar", "48000", "-ac", "1", wav]);
    // 250 ms de aire entre escenas para que respire
    const silencio = path.join(OUT, `sil-${clave}-${e.id}.wav`);
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "lavfi",
      "-i", "anullsrc=r=48000:cl=mono", "-t", "0.25", silencio]);
    partes.push(wav, silencio);
    escenas.push({ id: e.id, texto: e.texto, audio: path.basename(wav) });
  }

  const lista = path.join(OUT, `lista-${clave}.txt`);
  writeFileSync(lista, partes.map((p) => `file '${p}'`).join("\n"));

  const pieza = path.join(OUT, `${clave}.wav`);
  execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "concat",
    "-safe", "0", "-i", lista, "-c", "copy", pieza]);

  // m4a final para el video
  const m4a = path.join(PUB, `${clave}.m4a`);
  execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", pieza,
    "-c:a", "aac", "-b:a", "128k", m4a]);

  // tiempos de cada escena: los mido del wav de cada parte
  let t = 0;
  const tiempos = [];
  for (const e of g.escenas) {
    const w = path.join(OUT, `${clave}-${e.id}.wav`);
    const d = dur(w);
    tiempos.push({ id: e.id, start: Number(t.toFixed(3)), end: Number((t + d).toFixed(3)) });
    t += d + 0.25;
  }

  manifiesto[clave] = {
    titulo: g.titulo,
    audioSrc: `audio/${clave}.m4a`,
    duracion: Number(dur(m4a).toFixed(3)),
    escenas: tiempos.map((x, i) => ({ ...x, texto: g.escenas[i].texto })),
  };

  console.log(`${clave}: ${g.escenas.length} escenas, ${manifiesto[clave].duracion}s`);
}

writeFileSync(path.join(ROOT, "src/piezas.generated.json"), JSON.stringify(manifiesto, null, 2));
console.log("-> src/piezas.generated.json");
