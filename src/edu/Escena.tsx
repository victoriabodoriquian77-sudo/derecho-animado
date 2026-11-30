import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { C, FONT } from "./tema";
import { Profesor, Pose } from "./Profesor";

/**
 * Marco común de toda pieza (vertical 1080x1920).
 *
 * Zonas:
 *   100..300   encabezado (capítulo + título)
 *   330..1230  contenido de la escena
 *   1000..1480 personaje (costado, participa)
 *   1490..1830 subtítulo
 */
export const Escena: React.FC<{
  children?: React.ReactNode;
  subtitulo?: string;
  palabras?: { w: string; s: number; e: number }[];
  pose?: Pose;
  profesorLado?: "izq" | "der";
  mostrarProfesor?: boolean;
  encabezado?: { kicker: string; titulo: string };
  fondo?: string;
  tamanoProfesor?: number;
}> = ({
  children,
  subtitulo = "",
  palabras = [],
  pose = "explica",
  profesorLado = "der",
  mostrarProfesor = true,
  encabezado,
  fondo,
  tamanoProfesor = 0.78,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: fondo ?? C.bg, overflow: "hidden" }}>
      {/* rejilla */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line}1F 1px, transparent 1px), linear-gradient(90deg, ${C.line}1F 1px, transparent 1px)`,
          backgroundSize: "90px 90px",
        }}
      />
      {/* halos */}
      <div style={{ position: "absolute", width: 900, height: 900, left: -420, top: -280, background: `radial-gradient(circle, ${C.teal}55 0%, transparent 62%)` }} />
      <div style={{ position: "absolute", width: 700, height: 700, right: -320, bottom: 200, background: `radial-gradient(circle, ${C.accent}22 0%, transparent 65%)` }} />

      {encabezado ? (
        <div style={{ position: "absolute", top: 100, left: 66, right: 66 }}>
          <div style={{ fontFamily: FONT, fontSize: 24, letterSpacing: 6, color: C.tealLight, textTransform: "uppercase", fontWeight: 800 }}>
            {encabezado.kicker}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 900, color: C.white, letterSpacing: -1.2, lineHeight: 1.06, marginTop: 14 }}>
            {encabezado.titulo}
          </div>
          <div style={{ width: 120, height: 6, background: C.accent, marginTop: 20, borderRadius: 3 }} />
        </div>
      ) : null}

      {/* contenido */}
      <div style={{ position: "absolute", top: 340, left: 66, right: 66, height: 880, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: "100%", height: "100%", position: "relative" }}>{children}</div>
      </div>

      {mostrarProfesor ? (
        <div
          style={{
            position: "absolute",
            bottom: 330,
            ...(profesorLado === "der" ? { right: -10 } : { left: -10 }),
          }}
        >
          <Profesor pose={pose} entrada={false} tamano={tamanoProfesor} />
        </div>
      ) : null}

      <Subtitulo texto={subtitulo} palabras={palabras} />
    </AbsoluteFill>
  );
};

const Subtitulo: React.FC<{ texto: string; palabras: { w: string; s: number; e: number }[] }> = ({ texto, palabras }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const partes = palabras.length > 0
    ? palabras
    : texto.split(" ").map((w, i) => ({ w, s: i * 0.32, e: (i + 1) * 0.32 }));

  // tandas de hasta 5 palabras o hasta puntuación
  const tandas: typeof partes[] = [];
  let actual: typeof partes = [];
  for (const p of partes) {
    actual.push(p);
    if (actual.length >= 5 || /[.,;:!?]$/.test(p.w)) {
      tandas.push(actual);
      actual = [];
    }
  }
  if (actual.length) tandas.push(actual);

  // La tanda visible es la última que ya empezó. Así el subtítulo nunca se
  // apaga: se queda a opacidad plena hasta que entra la siguiente.
  const empezadas = tandas.filter((g) => g[0].s <= t + 0.12);
  if (empezadas.length === 0) return null;
  const activa = empezadas[empezadas.length - 1];

  // Sin fundido desde cero: el panel está siempre presente y sólo hace un
  // pequeño "pop" de escala. Si entrara con opacidad 0 habría un parpadeo
  // en cada cambio de frase.
  const pop = spring({ frame: frame - activa[0].s * fps, fps, config: { damping: 26, stiffness: 200 } });
  const escala = interpolate(pop, [0, 1], [0.985, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 110,
        left: 56,
        right: 56,
        background: "rgba(4,9,18,0.88)",
        border: `2px solid ${C.line}`,
        borderLeft: `9px solid ${C.accent}`,
        borderRadius: 16,
        padding: "28px 30px",
        transform: `scale(${escala})`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0 14px",
          justifyContent: "center",
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 50,
          lineHeight: 1.2,
          textAlign: "center",
        }}
      >
        {activa.map((p, i) => {
          const on = t >= p.s - 0.04;
          return (
            <span key={i} style={{ color: on ? C.accent : "#5A6C86" }}>
              {p.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
