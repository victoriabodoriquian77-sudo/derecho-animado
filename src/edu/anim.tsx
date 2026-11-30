import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./tema";

/** Entrada tipo "aparece y sube", con spring. */
export const useEntrada = (desde: number, rigidez = 120) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - desde, fps, config: { damping: 200, stiffness: rigidez } });
  return {
    progreso: s,
    opacidad: Math.max(0, Math.min(1, s)),
    subir: interpolate(s, [0, 1], [40, 0]),
    escalar: interpolate(s, [0, 1], [0.92, 1]),
  };
};

/** Barrido horizontal que revela un texto de izquierda a derecha. */
export const Barrido: React.FC<{ progreso: number; children: React.ReactNode }> = ({
  progreso,
  children,
}) => (
  <span
    style={{
      clipPath: `inset(0 ${(1 - progreso) * 100}% 0 0)`,
      display: "inline-block",
    }}
  >
    {children}
  </span>
);

/** Línea que se dibuja de izquierda a derecha. */
export const LineaDibujo: React.FC<{
  progreso: number;
  color?: string;
  grosor?: number;
  vertical?: boolean;
}> = ({ progreso, color = C.tealLight, grosor = 3, vertical = false }) => (
  <div
    style={{
      width: vertical ? grosor : "100%",
      height: vertical ? "100%" : grosor,
      background: color,
      transform: vertical ? `scaleY(${progreso})` : `scaleX(${progreso})`,
      transformOrigin: vertical ? "top center" : "left center",
      borderRadius: grosor,
    }}
  />
);
