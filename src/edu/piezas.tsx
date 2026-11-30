import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "./tema";
import { useEntrada, LineaDibujo } from "./anim";

/** Hoja de papel con textura, reutilizable para contratos, cheques, etc. */
export const Papel: React.FC<{
  children?: React.ReactNode;
  ancho?: number;
  alto?: number;
  rotacion?: number;
  sombra?: boolean;
  style?: React.CSSProperties;
}> = ({ children, ancho = 560, alto = 720, rotacion = 0, sombra = true, style }) => (
  <div
    style={{
      width: ancho,
      height: alto,
      background: C.paper,
      borderRadius: 10,
      transform: `rotate(${rotacion}deg)`,
      boxShadow: sombra ? "0 30px 80px rgba(0,0,0,0.55), 0 4px 0 rgba(0,0,0,0.15)" : "none",
      position: "relative",
      overflow: "hidden",
      fontFamily: FONT,
      color: C.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Campo de formulario que se va escribiendo. */
export const Campo: React.FC<{
  etiqueta: string;
  valor: string;
  desde: number;
  activo?: boolean;
  color?: string;
  tamano?: number;
}> = ({ etiqueta, valor, desde, activo = false, color = C.ink, tamano = 26 }) => {
  const { progreso } = useEntrada(desde);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // el texto se escribe caracter por caracter
  const escribir = interpolate(frame, [desde, desde + fps * 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mostrado = valor.slice(0, Math.floor(valor.length * escribir));

  return (
    <div style={{ marginBottom: 22, opacity: progreso }}>
      <div
        style={{
          fontSize: 15,
          letterSpacing: 1.6,
          textTransform: "uppercase",
          color: "#8A8272",
          marginBottom: 4,
        }}
      >
        {etiqueta}
      </div>
      <div
        style={{
          fontSize: tamano,
          fontWeight: 700,
          color: activo ? C.accent : color,
          minHeight: tamano * 1.25,
          borderBottom: `2px solid ${activo ? C.accent : C.paperLine}`,
          paddingBottom: 3,
        }}
      >
        {mostrado}
        {escribir < 1 && escribir > 0 ? (
          <span style={{ opacity: frame % 20 < 10 ? 1 : 0 }}>|</span>
        ) : null}
      </div>
    </div>
  );
};

/** Sello que golpea la pantalla (IDENTIDAD BORRADA, RECHAZADO, etc.) */
export const Sello: React.FC<{
  texto: string;
  desde: number;
  color?: string;
  rotacion?: number;
  tamano?: number;
}> = ({ texto, desde, color = C.danger, rotacion = -8, tamano = 52 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const golpe = interpolate(frame - desde, [0, fps * 0.12, fps * 0.25], [2.2, 0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacidad = interpolate(frame - desde, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (frame < desde) return null;

  return (
    <div
      style={{
        border: `6px solid ${color}`,
        color,
        borderRadius: 12,
        padding: "10px 26px",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: tamano,
        letterSpacing: 2,
        transform: `rotate(${rotacion}deg) scale(${golpe})`,
        opacity: opacidad,
        textTransform: "uppercase",
        background: "rgba(0,0,0,0.15)",
      }}
    >
      {texto}
    </div>
  );
};

/** Etiqueta de dato legal: "Art. 957" */
export const Art: React.FC<{ numero: string; desde: number; color?: string }> = ({
  numero,
  desde,
  color = C.tealLight,
}) => {
  const { progreso, subir } = useEntrada(desde);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: `${color}22`,
        border: `2px solid ${color}`,
        color,
        borderRadius: 999,
        padding: "8px 22px",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 30,
        letterSpacing: 0.5,
        opacity: progreso,
        transform: `translateY(${subir}px)`,
      }}
    >
      {numero}
    </div>
  );
};
