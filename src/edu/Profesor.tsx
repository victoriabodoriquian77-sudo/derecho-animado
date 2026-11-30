import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./tema";

/**
 * Profesor vectorial en poses.
 *
 * No es un personaje con rigging: son 4 poses completas entre las que se
 * interpola con spring. Se ve limpio, es honesto y no depende de assets
 * externos.
 *
 * poses:
 *  - "explica"   brazos abiertos, presentando
 *  - "senala"    brazo extendido hacia un lado (lo que hay en pantalla)
 *  - "piensa"    mano al mentón
 *  - "aprueba"   pulgar arriba / conforme
 */
export type Pose = "explica" | "senala" | "piensa" | "aprueba";

type Props = {
  pose?: Pose;
  /** 0 = izquierda, 1 = derecha. Lo que rota el personaje hacia el contenido. */
  mirar?: number;
  /** Escala del personaje */
  tamano?: number;
  /** Segundos desde que apareció */
  desde?: number;
  entrada?: boolean;
};

const POSE_BRAZO: Record<Pose, { izq: number; der: number; mano?: number }> = {
  explica: { izq: 34, der: -34 },
  senala: { izq: 20, der: -72 },
  piensa: { izq: 30, der: -8 },
  aprueba: { izq: 26, der: -48 },
};

export const Profesor: React.FC<Props> = ({
  pose = "explica",
  mirar = 0.5,
  tamano = 1,
  desde = 0,
  entrada = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entra = entrada
    ? spring({ frame: frame - desde * fps, fps, config: { damping: 18, stiffness: 90 } })
    : 1;

  // respiración sutil
  const respira = Math.sin((frame / fps) * 1.6) * 3;
  const cabeceo = Math.sin((frame / fps) * 1.1) * 2.5;

  // giro hacia el contenido
  const giro = interpolate(mirar, [0, 1], [-10, 10]);

  const brazo = POSE_BRAZO[pose];

  const cuerpo = C.teal;
  const cuerpoOsc = "#0A4340";
  const piel = "#E8B08A";
  const pielOsc = "#C98F6B";

  return (
    <div
      style={{
        width: 420,
        height: 620,
        transform: `translateY(${(1 - entra) * 120}px) scale(${tamano * (0.92 + entra * 0.08)}) rotate(${giro}deg)`,
        opacity: entra,
        transformOrigin: "bottom center",
      }}
    >
      <svg viewBox="0 0 420 620" width="420" height="620">
        {/* sombra */}
        <ellipse cx="210" cy="600" rx="130" ry="16" fill="rgba(0,0,0,0.35)" />

        {/* torso */}
        <g transform={`translate(0 ${respira})`}>
          <path
            d="M120 300 Q120 250 168 240 L252 240 Q300 250 300 300 L312 520 Q312 560 270 560 L150 560 Q108 560 108 520 Z"
            fill={cuerpo}
          />
          {/* camisa / solapas */}
          <path d="M168 240 L210 330 L252 240 Q230 250 210 250 Q190 250 168 240 Z" fill={C.paper} />
          <path d="M210 330 L196 250 L210 244 L224 250 Z" fill={C.accent} />

          {/* brazo izquierdo */}
          <g transform={`rotate(${brazo.izq} 150 300)`}>
            <rect x="120" y="292" width="40" height="170" rx="20" fill={cuerpo} />
            <circle cx="140" cy="470" r="24" fill={piel} />
          </g>

          {/* brazo derecho */}
          <g transform={`rotate(${brazo.der} 270 300)`}>
            <rect x="262" y="292" width="40" height="170" rx="20" fill={cuerpo} />
            <circle cx="282" cy="470" r="24" fill={piel} />
            {pose === "aprueba" ? (
              <rect x="272" y="432" width="16" height="46" rx="8" fill={pielOsc} />
            ) : null}
          </g>
        </g>

        {/* cuello */}
        <rect x="190" y="212" width="40" height="40" rx="14" fill={pielOsc} />

        {/* cabeza */}
        <g transform={`translate(${cabeceo} 0)`}>
          <ellipse cx="210" cy="160" rx="72" ry="80" fill={piel} />
          {/* pelo */}
          <path
            d="M138 150 Q138 76 210 76 Q282 76 282 150 Q282 128 262 118 Q230 106 210 106 Q170 106 158 128 Q138 138 138 150 Z"
            fill={C.ink}
          />
          {/* ojos */}
          {pose === "piensa" ? (
            <>
              <path d="M176 156 Q186 150 196 156" stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M224 156 Q234 150 244 156" stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="186" cy="156" rx="8" ry="10" fill={C.ink} />
              <ellipse cx="234" cy="156" rx="8" ry="10" fill={C.ink} />
              <circle cx="189" cy="152" r="3" fill="#fff" />
              <circle cx="237" cy="152" r="3" fill="#fff" />
            </>
          )}
          {/* cejas */}
          <rect x="172" y="132" width="28" height="6" rx="3" fill={C.ink} opacity={0.85} />
          <rect x="220" y="132" width="28" height="6" rx="3" fill={C.ink} opacity={0.85} />
          {/* boca */}
          {pose === "aprueba" ? (
            <path d="M192 192 Q210 210 228 192" stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" />
          ) : (
            <rect x="196" y="192" width="28" height="7" rx="4" fill={C.ink} />
          )}
          {/* barba */}
          <path d="M170 200 Q210 240 250 200 Q246 224 210 234 Q174 224 170 200 Z" fill={C.ink} opacity={0.12} />
        </g>
      </svg>
    </div>
  );
};
