import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "./tema";

/* ============================================================
 * Gadgets: piezas visuales reutilizables.
 * Cada escena muestra una de estas según su arquetipo.
 * ============================================================ */

/** Documento que se llena campo por campo. */
export const GadgetDocumento: React.FC<{
  campos: string[];
  desde: number;
  activo?: number;
  titulo?: string;
  sello?: { texto: string; desde: number; color?: string };
}> = ({ campos, desde, activo = 0, titulo = "DOCUMENTO", sello }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame: frame - desde * fps, fps, config: { damping: 20, stiffness: 80 } });

  return (
    <div
      style={{
        width: 620,
        height: 700,
        background: C.paper,
        borderRadius: 12,
        padding: 40,
        boxSizing: "border-box",
        boxShadow: "0 40px 100px rgba(0,0,0,0.65)",
        transform: `translateY(${(1 - entra) * 90}px) rotate(${(1 - entra) * 4 - 2}deg)`,
        opacity: Math.min(1, entra * 1.4),
        fontFamily: FONT,
        color: C.ink,
        position: "relative",
      }}
    >
      <div style={{ fontSize: 20, letterSpacing: 4, color: "#9A917E", marginBottom: 6 }}>
        {titulo}
      </div>
      <div style={{ height: 3, background: C.ink, opacity: 0.15, marginBottom: 26 }} />

      {campos.map((c, i) => {
        const on = i <= activo;
        const ap = on ? spring({ frame: frame - (desde + i * 0.18) * fps, fps, config: { damping: 16 } }) : 0;
        return (
          <div key={i} style={{ marginBottom: 20, opacity: on ? 1 : 0.18 }}>
            <div style={{ fontSize: 14, letterSpacing: 2, color: "#9A917E", marginBottom: 3 }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                fontSize: 25,
                fontWeight: 700,
                lineHeight: 1.25,
                borderBottom: `2px solid ${on ? C.accent : C.paperLine}`,
                paddingBottom: 5,
                color: on ? C.ink : "#B5AC98",
                transform: `translateX(${(1 - ap) * -18}px)`,
              }}
            >
              {c}
            </div>
          </div>
        );
      })}

      {sello && frame >= sello.desde * fps ? (
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 40,
            border: `5px solid ${sello.color ?? C.danger}`,
            color: sello.color ?? C.danger,
            borderRadius: 10,
            padding: "6px 18px",
            fontWeight: 900,
            fontSize: 30,
            letterSpacing: 2,
            transform: `rotate(-9deg) scale(${interpolate(frame - sello.desde * fps, [0, 4, 7], [2.4, 0.95, 1], { extrapolateRight: "clamp" })})`,
            opacity: interpolate(frame - sello.desde * fps, [0, 3], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {sello.texto}
        </div>
      ) : null}
    </div>
  );
};

/** Lista con tildes que se van marcando. */
export const GadgetChecklist: React.FC<{
  items: string[];
  desde: number;
  activo: number;
}> = ({ items, desde, activo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, width: 720 }}>
      {items.map((it, i) => {
        const on = i <= activo;
        const ap = on ? spring({ frame: frame - (desde + i * 0.25) * fps, fps, config: { damping: 14 } }) : 0;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: on ? 1 : 0.16,
              transform: `translateX(${(1 - ap) * -50}px)`,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: on ? C.tealLight : "transparent",
                border: `3px solid ${C.tealLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {on ? (
                <svg width="30" height="30" viewBox="0 0 30 30">
                  <path d="M6 16 L12 22 L24 8" stroke={C.bg} strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              ) : null}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.white, lineHeight: 1.22 }}>
              {it}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Número grande que cuenta. */
export const GadgetNumero: React.FC<{
  valor: number;
  etiqueta: string;
  desde: number;
  sufijo?: string;
}> = ({ valor, etiqueta, desde, sufijo = "" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - desde * fps, fps, config: { damping: 14, stiffness: 70 } });
  const n = Math.round(valor * Math.min(1, p));

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 260,
          fontWeight: 900,
          lineHeight: 0.95,
          color: C.accent,
          textShadow: `0 0 90px ${C.accent}55`,
          letterSpacing: -8,
        }}
      >
        {n}
        {sufijo}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 38,
          fontWeight: 800,
          color: C.white,
          letterSpacing: 3,
          marginTop: 14,
          textTransform: "uppercase",
        }}
      >
        {etiqueta}
      </div>
    </div>
  );
};

/** Flujo de nodos conectados. */
export const GadgetFlujo: React.FC<{
  nodos: string[];
  desde: number;
  activo: number;
  vertical?: boolean;
}> = ({ nodos, desde, activo, vertical = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: "center",
        gap: 14,
      }}
    >
      {nodos.map((n, i) => {
        const on = i <= activo;
        const ap = on ? spring({ frame: frame - (desde + i * 0.3) * fps, fps, config: { damping: 14 } }) : 0;
        return (
          <React.Fragment key={i}>
            {i > 0 ? (
              <div
                style={{
                  width: vertical ? 4 : 44,
                  height: vertical ? 30 : 4,
                  background: on ? C.accent : C.line,
                  borderRadius: 2,
                  transform: vertical ? `scaleY(${ap})` : `scaleX(${ap})`,
                }}
              />
            ) : null}
            <div
              style={{
                fontFamily: FONT,
                fontSize: 30,
                fontWeight: 800,
                color: on ? C.white : "#5A6C86",
                background: on ? `${C.teal}55` : "transparent",
                border: `2px solid ${on ? C.tealLight : C.line}`,
                borderRadius: 14,
                padding: "16px 30px",
                opacity: on ? 1 : 0.5,
                transform: `scale(${0.94 + ap * 0.06})`,
                textAlign: "center",
                maxWidth: 640,
              }}
            >
              {n}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Comparación de dos columnas. */
export const GadgetComparacion: React.FC<{
  izq: { titulo: string; items: string[] };
  der: { titulo: string; items: string[] };
  desde: number;
  activo: number;
}> = ({ izq, der, desde, activo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ap = spring({ frame: frame - desde * fps, fps, config: { damping: 18 } });

  return (
    <div style={{ display: "flex", gap: 26, width: "100%", justifyContent: "center", opacity: Math.min(1, ap * 1.5) }}>
      {[izq, der].map((col, ci) => (
        <div
          key={ci}
          style={{
            flex: 1,
            maxWidth: 400,
            background: ci === 0 ? `${C.teal}44` : `${C.accent}22`,
            border: `3px solid ${ci === 0 ? C.tealLight : C.accent}`,
            borderRadius: 18,
            padding: 26,
            transform: `translateY(${(1 - ap) * 40}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: 2,
              color: ci === 0 ? C.tealLight : C.accent,
              marginBottom: 18,
              textTransform: "uppercase",
            }}
          >
            {col.titulo}
          </div>
          {col.items.map((it, i) => (
            <div
              key={i}
              style={{
                fontFamily: FONT,
                fontSize: 24,
                color: C.white,
                lineHeight: 1.3,
                marginBottom: 12,
                opacity: i <= activo - 1 ? 1 : 0.2,
              }}
            >
              · {it}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

/** Par de chips conectados (sujetos de un título, partes de un contrato). */
export const GadgetSujetos: React.FC<{
  izq: string;
  der: string;
  centro?: string;
  desde: number;
  activo: number;
}> = ({ izq, der, centro, desde, activo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const unir = interpolate(frame - desde * fps, [fps * 0.2, fps * 1.1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 2,
            color: C.tealLight,
            background: `${C.tealLight}1F`,
            border: `3px solid ${C.tealLight}`,
            borderRadius: 14,
            padding: "20px 26px",
            opacity: activo >= 0 ? 1 : 0.2,
          }}
        >
          {izq}
        </div>
        <div style={{ width: 130, height: 5, background: C.accent, borderRadius: 3, transform: `scaleX(${unir})` }} />
        <div
          style={{
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 2,
            color: C.accent,
            background: `${C.accent}1F`,
            border: `3px solid ${C.accent}`,
            borderRadius: 14,
            padding: "20px 26px",
            opacity: activo >= 1 ? 1 : 0.2,
          }}
        >
          {der}
        </div>
      </div>
      {centro ? (
        <div
          style={{
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 700,
            color: C.muted,
            letterSpacing: 1,
            opacity: activo >= 2 ? unir : 0,
          }}
        >
          {centro}
        </div>
      ) : null}
    </div>
  );
};

/** Escalera de artículos / normas. */
export const GadgetEscalera: React.FC<{
  pasos: string[];
  desde: number;
  activo: number;
}> = ({ pasos, desde, activo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 420 }}>
      {pasos.map((p, i) => {
        const on = i <= activo;
        const ap = on ? spring({ frame: frame - (desde + i * 0.22) * fps, fps, config: { damping: 15 } }) : 0;
        const h = 120 + i * 92;
        return (
          <div
            key={i}
            style={{
              width: 190,
              height: h,
              background: on ? `linear-gradient(180deg, ${C.tealLight}CC, ${C.teal})` : "#16233A",
              border: `2px solid ${on ? C.tealLight : C.line}`,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 14,
              transform: `translateY(${(1 - ap) * 70}px)`,
              opacity: on ? 1 : 0.35,
            }}
          >
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.white, textAlign: "center", lineHeight: 1.2 }}>
              {p}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Cita de un artículo, con el texto apareciendo. */
export const GadgetCita: React.FC<{
  art: string;
  texto: string;
  desde: number;
}> = ({ art, texto, desde }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ap = spring({ frame: frame - desde * fps, fps, config: { damping: 20 } });
  const escritura = interpolate(frame, [desde * fps, desde * fps + fps * 1.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visible = texto.slice(0, Math.floor(texto.length * escritura));

  return (
    <div
      style={{
        width: 780,
        background: "rgba(10,20,34,0.9)",
        border: `2px solid ${C.line}`,
        borderLeft: `10px solid ${C.tealLight}`,
        borderRadius: 18,
        padding: "40px 44px",
        opacity: Math.min(1, ap * 1.6),
        transform: `translateY(${(1 - ap) * 40}px)`,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 22,
          letterSpacing: 3,
          fontWeight: 900,
          color: C.tealLight,
          textTransform: "uppercase",
          marginBottom: 20,
        }}
      >
        {art}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 34,
          lineHeight: 1.38,
          color: C.paper,
          fontWeight: 600,
        }}
      >
        “{visible}
        {escritura < 1 ? <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>|</span> : null}”
      </div>
    </div>
  );
};

/** Frase grande, kinetic typography. */
export const GadgetFrase: React.FC<{
  texto: string;
  desde: number;
  destacado?: boolean;
}> = ({ texto, desde, destacado = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palabras = texto.split(" ");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 20px", justifyContent: "center", maxWidth: 860 }}>
      {palabras.map((p, i) => {
        const t0 = (desde + i * 0.11) * fps;
        const ap = spring({ frame: frame - t0, fps, config: { damping: 15, stiffness: 130 } });
        return (
          <span
            key={i}
            style={{
              fontFamily: FONT,
              fontSize: destacado ? 66 : 58,
              fontWeight: 900,
              letterSpacing: -1,
              lineHeight: 1.15,
              color: destacado ? C.accent : C.white,
              opacity: Math.min(1, ap * 1.5),
              transform: `translateY(${(1 - ap) * 34}px) scale(${0.9 + ap * 0.1})`,
              textShadow: destacado ? `0 0 50px ${C.accent}44` : "none",
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};
