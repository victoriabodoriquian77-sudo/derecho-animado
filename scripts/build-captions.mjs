#!/usr/bin/env node
/**
 * Toma work/transcript.json (whisper, con tiempos por palabra) y genera
 * src/captions.generated.json con subtítulos CORTOS (1-2 líneas) y las
 * secciones del índice.
 *
 * Uso: node scripts/build-captions.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const TRANSCRIPT = path.join(ROOT, "work/transcript.json");
const OUT_FILE = path.join(ROOT, "src/captions.generated.json");

if (!existsSync(TRANSCRIPT)) {
  console.error(`Falta ${TRANSCRIPT}. Corré primero scripts/transcribe_long.py`);
  process.exit(1);
}

const raw = JSON.parse(readFileSync(TRANSCRIPT, "utf8"));

// ---------- 1. Aplanar a palabras ----------
const palabras = [];
for (const seg of raw.segments) {
  if (seg.words && seg.words.length > 0) {
    for (const w of seg.words) palabras.push(w);
  } else {
    // sin timings por palabra: repartimos parejo dentro del segmento
    const ws = seg.text.split(/\s+/).filter(Boolean);
    const dur = Math.max(0.1, seg.end - seg.start);
    const per = dur / Math.max(1, ws.length);
    ws.forEach((w, i) =>
      palabras.push({ word: w, start: seg.start + i * per, end: seg.start + (i + 1) * per }),
    );
  }
}
palabras.sort((a, b) => a.start - b.start);

// ---------- 2. Agrupar en subtítulos cortos ----------
const MAX_PALABRAS = 7; // ~1-2 líneas grandes
const MAX_SEG = 4.2; // segundos en pantalla
const MIN_PALABRAS = 3; // no cortar antes de cerrar una idea corta
const MIN_SEG = 0.9;

// Fin de unidad de sentido: punto, coma, dos puntos, punto y coma
const cortaFuerte = (w) => /[.!?…]$/.test(w);
const cortaSuave = (w) => /[,;:]$/.test(w);

let captions = [];
let grupo = [];

const cerrar = () => {
  if (grupo.length === 0) return;
  const texto = grupo
    .map((w) => w.word)
    .join(" ")
    .replace(/\s+([,.;:!?])/g, "$1");
  captions.push({
    text: texto,
    start: Number(grupo[0].start.toFixed(3)),
    end: Number(grupo[grupo.length - 1].end.toFixed(3)),
    words: grupo.map((w) => ({
      word: w.word,
      start: Number(w.start.toFixed(3)),
      end: Number(w.end.toFixed(3)),
    })),
  });
  grupo = [];
};

for (let i = 0; i < palabras.length; i++) {
  const w = palabras[i];
  const inicio = grupo.length ? grupo[0].start : w.start;
  const duracion = w.end - inicio;

  if (grupo.length >= MAX_PALABRAS || (grupo.length > 0 && duracion > MAX_SEG)) {
    cerrar();
  }
  grupo.push(w);

  // cortes naturales: punto (siempre), coma (si el grupo ya tiene cuerpo)
  if (cortaFuerte(w) && grupo.length >= 2) {
    cerrar();
  } else if (cortaSuave(w) && grupo.length >= MIN_PALABRAS) {
    cerrar();
  }
}

cerrar();

// ---------- 3. Unir subtítulos que duran menos de MIN_SEG ----------
const unidos = [];
for (const c of captions) {
  const prev = unidos[unidos.length - 1];
  if (prev && c.end - c.start < MIN_SEG && prev.text.split(" ").length + c.text.split(" ").length <= 10) {
    prev.text = `${prev.text} ${c.text}`;
    prev.end = c.end;
    prev.words = [...prev.words, ...c.words];
  } else {
    unidos.push({ ...c });
  }
}

// ---------- 4. Secciones desde el índice ----------
const secciones = [];
const indice = path.join(ROOT, "out/entrega/INDICE.md");
if (existsSync(indice)) {
  const lineas = readFileSync(indice, "utf8").split("\n");
  for (const linea of lineas) {
    const m = linea.match(/^\|\s*(\d+):(\d{2})\s*\|[^|]*\|\s*(.+?)\s*\|$/);
    if (m) {
      const seg = Number(m[1]) * 60 + Number(m[2]);
      secciones.push({ title: m[3], start: seg });
    }
  }
}

// ---------- 5. Estilo base (se respeta lo ya editado a mano) ----------
let previo = {};
if (existsSync(OUT_FILE)) {
  try {
    previo = JSON.parse(readFileSync(OUT_FILE, "utf8"));
  } catch {
    previo = {};
  }
}

const props = {
  audioSrc: "Modulo_Derecho_Temas_Seleccionados.m4a",
  durationInSeconds: Number(Number(raw.duration).toFixed(3)),
  title: previo.title ?? "Derecho — Temas Seleccionados",
  sections: secciones,
  accentColor: previo.accentColor ?? "#FF5A3C",
  bgColor: previo.bgColor ?? "#0E0E12",
  width: 1920,
  height: 1080,
  fps: 30,
  wordByWord: true,
  blobIntensity: previo.blobIntensity ?? 1,
  showSectionTitle: true,
  captions: unidos,
};

writeFileSync(OUT_FILE, JSON.stringify(props, null, 1));
console.log(`Subtítulos: ${unidos.length}`);
console.log(`Secciones: ${secciones.length}`);
console.log(`Duración: ${(props.durationInSeconds / 60).toFixed(1)} min`);
console.log(`-> ${OUT_FILE}`);
