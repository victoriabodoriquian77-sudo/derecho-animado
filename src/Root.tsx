import React from "react";
import { Composition } from "remotion";
import { Pieza, TemaData } from "./edu/Pieza";
import temas from "./temas.generated.json";

const TEMAS = temas as Record<string, TemaData>;
const V = { width: 1080, height: 1920, fps: 30 };

/**
 * Cada tema del módulo es una composición independiente.
 * `temas.generated.json` lo produce scripts/mezclar.py con los tiempos reales del audio.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {Object.entries(TEMAS).map(([clave, tema]) => (
        <Composition
          key={clave}
          id={clave}
          component={Pieza}
          durationInFrames={Math.round(tema.duracion * V.fps)}
          fps={V.fps}
          width={V.width}
          height={V.height}
          defaultProps={{ tema, audioSrc: `temas/${clave}.m4a` }}
        />
      ))}
    </>
  );
};
