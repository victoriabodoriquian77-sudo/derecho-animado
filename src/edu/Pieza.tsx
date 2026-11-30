import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Escena } from "./Escena";
import { C, FONT } from "./tema";
import {
  GadgetDocumento, GadgetChecklist, GadgetNumero, GadgetFlujo,
  GadgetComparacion, GadgetSujetos, GadgetEscalera, GadgetCita, GadgetFrase,
} from "./gadgets";
import { GUION_VISUAL, TipoTema } from "./arquetipos";

type Palabra = { w: string; s: number; e: number };
type EscenaData = { id: string; texto: string; mp3: string; dur: number; palabras: Palabra[] };

export type TemaData = {
  titulo: string;
  capitulo: string;
  tipo: TipoTema;
  escenas: EscenaData[];
  /** inicio de cada escena en segundos, acumulado */
  inicios: number[];
  duracion: number;
};

/**
 * Una pieza educativa completa: Encabezado + escenas + subtítulos + efectos.
 * El audio está unido en un solo archivo; los inicios marcan dónde empieza cada escena.
 */
export const Pieza: React.FC<{ tema: TemaData; audioSrc: string }> = ({ tema, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const guion = GUION_VISUAL[tema.tipo] ?? GUION_VISUAL.general;

  // escena actual
  let idx = 0;
  for (let i = 0; i < tema.inicios.length; i++) {
    if (t >= tema.inicios[i] - 0.05) idx = i;
  }
  const escena = tema.escenas[idx];
  const desde = tema.inicios[idx];
  const visual = guion[idx % guion.length];
  const activo = Math.floor((t - desde) / 1.1);

  return (
    <AbsoluteFill>
      <Audio src={staticFile(audioSrc)} />

      <Escena
        palabras={escena.palabras}
        pose={visual.pose ?? "explica"}
        encabezado={{ kicker: tema.capitulo, titulo: tema.titulo }}
        profesorLado={idx % 2 === 0 ? "der" : "izq"}
      >
        <RenderGadget visual={visual} desde={desde} activo={activo} />
      </Escena>

      {/* barra de progreso del tema */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, background: C.line }}>
        <div style={{ width: `${(t / tema.duracion) * 100}%`, height: "100%", background: C.accent }} />
      </div>
    </AbsoluteFill>
  );
};

const RenderGadget: React.FC<{ visual: any; desde: number; activo: number }> = ({ visual, desde, activo }) => {
  const d = visual.data;
  switch (visual.gadget) {
    case "documento":
      return <GadgetDocumento campos={d.campos} desde={desde} activo={activo} titulo={d.titulo} sello={d.sello} />;
    case "checklist":
      return <GadgetChecklist items={d.items} desde={desde} activo={activo} />;
    case "numero":
      return <GadgetNumero valor={d.valor} etiqueta={d.etiqueta} desde={desde} sufijo={d.sufijo} />;
    case "flujo":
      return <GadgetFlujo nodos={d.nodos} desde={desde} activo={activo} vertical={d.vertical ?? true} />;
    case "comparacion":
      return <GadgetComparacion izq={d.izq} der={d.der} desde={desde} activo={activo} />;
    case "sujetos":
      return <GadgetSujetos izq={d.izq} der={d.der} centro={d.centro} desde={desde} activo={activo} />;
    case "escalera":
      return <GadgetEscalera pasos={d.pasos} desde={desde} activo={activo} />;
    case "cita":
      return <GadgetCita art={d.art} texto={d.texto} desde={desde} />;
    case "frase":
      return <GadgetFrase texto={d.texto} desde={desde} destacado={d.destacado} />;
    default:
      return null;
  }
};
