/**
 * Arquetipos: cada tema declara un "tipo" y acá se decide qué gadget
 * visual usa en cada escena. Así 41 temas no son 41 diseños distintos,
 * sino 41 combinaciones de las mismas piezas.
 */

export type TipoTema =
  | "definicion"
  | "limites"
  | "clasificacion"
  | "flujo"
  | "adhesion"
  | "requisitos"
  | "causa"
  | "forma"
  | "prueba"
  | "efectos"
  | "obra"
  | "servicios"
  | "compraventa"
  | "locacion"
  | "plazo"
  | "caracteres"
  | "clases"
  | "cheque"
  | "conflicto"
  | "rechazo"
  | "cruzado"
  | "diferido"
  | "letra"
  | "pagare"
  | "sujetos"
  | "asimetria"
  | "constitucion"
  | "leyes"
  | "proveedor"
  | "obligaciones"
  | "publicidad"
  | "clausulas"
  | "herramientas"
  | "revocacion"
  | "sanciones"
  | "servicios_publicos"
  | "competencia"
  | "general";

export type Gadget =
  | "documento"
  | "checklist"
  | "numero"
  | "flujo"
  | "comparacion"
  | "sujetos"
  | "escalera"
  | "frase"
  | "cita";

/** Contenido concreto de cada escena, por tipo de tema. */
export type EscenaVisual = {
  gadget: Gadget;
  /** datos que consume el gadget */
  data: any;
  pose?: "explica" | "senala" | "piensa" | "aprueba";
};

export const GUION_VISUAL: Record<TipoTema, EscenaVisual[]> = {
  // ---- género definición: cita el artículo y lo desarma ----
  definicion: [
    { gadget: "sujetos", data: { izq: "PARTE A", der: "PARTE B", centro: "ACUERDO DE VOLUNTADES" }, pose: "explica" },
    { gadget: "cita", data: { art: "Art. 957", texto: "Contrato es el acto jurídico mediante el cual dos o más partes manifiestan su consentimiento…" }, pose: "senala" },
    { gadget: "frase", data: { texto: "ACTO JURÍDICO", destacado: true }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Crear", "Regular", "Modificar", "Transferir", "Extinguir"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "OBLIGATORIO PARA LAS PARTES", destacado: true }, pose: "aprueba" },
    { gadget: "flujo", data: { nodos: ["Acuerdo de partes", "O lo que la ley prevé"] }, pose: "piensa" },
  ],

  limites: [
    { gadget: "frase", data: { texto: "LIBERTAD DE CONTRATACIÓN" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Celebrar el contrato", "Determinar su contenido"] }, pose: "explica" },
    { gadget: "comparacion", data: { izq: { titulo: "Podés", items: ["Elegir con quién", "Fijar el precio"] }, der: { titulo: "No podés", items: ["Contra la ley", "Contra el orden público", "Contra la moral"] } }, pose: "senala" },
    { gadget: "frase", data: { texto: "LOS JUECES NO MODIFICAN LO PACTADO" }, pose: "piensa" },
    { gadget: "flujo", data: { nodos: ["A pedido de una parte", "O cuando la ley lo autoriza"] }, pose: "explica" },
  ],

  clasificacion: [
    { gadget: "comparacion", data: { izq: { titulo: "Unilateral", items: ["Solo una parte se obliga"] }, der: { titulo: "Bilateral", items: ["Se obligan recíprocamente"] } }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "UNA PARTE", der: "LA OTRA", centro: "solo una queda obligada" }, pose: "senala" },
    { gadget: "sujetos", data: { izq: "PARTE A", der: "PARTE B", centro: "obligación recíproca" }, pose: "senala" },
    { gadget: "comparacion", data: { izq: { titulo: "Oneroso", items: ["Hay prestación de la otra parte"] }, der: { titulo: "Gratuito", items: ["Ventaja sin prestación"] } }, pose: "explica" },
    { gadget: "frase", data: { texto: "ONEROSO = PRESTACIÓN" }, pose: "explica" },
    { gadget: "frase", data: { texto: "GRATUITO = SIN PRESTACIÓN", destacado: true }, pose: "aprueba" },
  ],

  flujo: [
    { gadget: "flujo", data: { nodos: ["Se concluyen los contratos"] }, pose: "explica" },
    { gadget: "flujo", data: { nodos: ["Oferta", "Aceptación"] }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Conducta de las partes", "Acuerdo"] }, pose: "explica" },
    { gadget: "documento", data: { titulo: "LA OFERTA", campos: ["Dirigida a persona determinada", "Con intención de obligarse", "Con las precisiones necesarias"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "LA OFERTA OBLIGA AL PROPONENTE", destacado: true }, pose: "aprueba" },
    { gadget: "frase", data: { texto: "LA ACEPTACIÓN PERFECCIONA EL CONTRATO" }, pose: "aprueba" },
  ],

  adhesion: [
    { gadget: "comparacion", data: { izq: { titulo: "Negociación", items: ["Se discute el contenido"] }, der: { titulo: "Adhesión", items: ["Cláusulas ya escritas"] } }, pose: "explica" },
    { gadget: "cita", data: { art: "Art. 984 CCyC", texto: "El contrato por adhesión es aquel mediante el cual uno de los contratantes adhiere a cláusulas generales predispuestas…" }, pose: "senala" },
    { gadget: "documento", data: { titulo: "CLÁUSULAS PREDISPUESTAS", campos: ["Redactadas por una sola parte", "Sin negociación previa", "Se aceptan o se rechazan"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "NO NEGOCIÁS: ADHERÍS" }, pose: "piensa" },
    { gadget: "flujo", data: { nodos: ["Instalás una app", "Sacás un pasaje"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "SI HAY DUDAS, SE INTERPRETA CONTRA QUIEN REDACTÓ", destacado: true }, pose: "aprueba" },
  ],

  requisitos: [
    { gadget: "frase", data: { texto: "TODO CONTRATO NECESITA UN OBJETO" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Lícito", "Posible", "Determinado o determinable"] }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Valoración económica", "Interés de las partes"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "AUNQUE NO SEA PATRIMONIAL" }, pose: "piensa" },
    { gadget: "comparacion", data: { izq: { titulo: "No puede ser objeto", items: ["Hechos imposibles", "Prohibidos por ley"] }, der: { titulo: "Tampoco", items: ["Contrario a la moral", "Al orden público", "A la dignidad"] } }, pose: "senala" },
    { gadget: "frase", data: { texto: "SI EL OBJETO ES ILÍCITO, NO HAY CONTRATO", destacado: true }, pose: "aprueba" },
  ],

  causa: [
    { gadget: "frase", data: { texto: "LA CAUSA ES EL MOTIVO" }, pose: "explica" },
    { gadget: "flujo", data: { nodos: ["Al formarse", "Al celebrarse", "Durante la ejecución"] }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Falta de causa", "Nulidad · Adecuación · Extinción"] }, pose: "piensa" },
    { gadget: "checklist", data: { items: ["Contraria a la moral", "Contraria al orden público", "Contraria a las buenas costumbres"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "MOTIVO ILÍCITO COMÚN → NULO", destacado: true }, pose: "aprueba" },
  ],

  forma: [
    { gadget: "frase", data: { texto: "LIBERTAD DE FORMAS" }, pose: "explica" },
    { gadget: "frase", data: { texto: "SOLO SON FORMALES LOS QUE LA LEY IMPONE" }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Formalidad", "Rige también para modificaciones"] }, pose: "explica" },
    { gadget: "comparacion", data: { izq: { titulo: "No rige", items: ["Estipulaciones accesorias", "Secundarias"] }, der: { titulo: "Sí rige", items: ["Cambios esenciales"] } }, pose: "piensa" },
    { gadget: "frase", data: { texto: "SALVO DISPOSICIÓN LEGAL EN CONTRARIO" }, pose: "explica" },
  ],

  prueba: [
    { gadget: "frase", data: { texto: "¿CÓMO SE PRUEBA UN CONTRATO?" }, pose: "piensa" },
    { gadget: "checklist", data: { items: ["Todos los medios aptos", "Sana crítica", "Leyes procesales"] }, pose: "explica" },
    { gadget: "comparacion", data: { izq: { titulo: "Uso instrumental", items: ["No solo testigos"] }, der: { titulo: "Forma probatoria", items: ["Se admiten otros medios"] } }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Imposibilidad de la prueba", "Principio de prueba instrumental", "Comienzo de ejecución"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "SE ADMITEN TESTIGOS", destacado: true }, pose: "aprueba" },
  ],

  efectos: [
    { gadget: "frase", data: { texto: "EFECTO ENTRE LAS PARTES" }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "PARTES", der: "TERCEROS", centro: "el contrato no los alcanza" }, pose: "senala" },
    { gadget: "frase", data: { texto: "NO CREA OBLIGACIONES PARA TERCEROS" }, pose: "piensa" },
    { gadget: "frase", data: { texto: "LOS TERCEROS NO PUEDEN INVOCARLO" }, pose: "senala" },
    { gadget: "frase", data: { texto: "EXCEPCIÓN: LA LEY", destacado: true }, pose: "aprueba" },
  ],

  obra: [
    { gadget: "cita", data: { art: "Art. 1251 CCyC", texto: "Hay contrato de obra o de servicios cuando una persona… se obliga a favor de otra, llamada comitente…" }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "CONTRATISTA", der: "COMITENTE", centro: "obra material o intelectual" }, pose: "senala" },
    { gadget: "frase", data: { texto: "ACTO INDEPENDIENTE" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Obra material", "Obra intelectual", "Proveer un servicio"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "MEDIANTE UNA RETRIBUCIÓN" }, pose: "explica" },
    { gadget: "frase", data: { texto: "GRATUITO SOLO SI SE PACTA", destacado: true }, pose: "aprueba" },
  ],

  servicios: [
    { gadget: "cita", data: { art: "Art. 774 CCyC", texto: "La prestación de un servicio puede consistir en…" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Cierta actividad", "Con la diligencia apropiada", "Independiente del éxito"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "PROCURAR UN RESULTADO CONCRETO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "O UN RESULTADO EFICAZ PROMETIDO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "LLAVE EN MANO · PRODUCTO EN MANO", destacado: true }, pose: "aprueba" },
  ],

  compraventa: [
    { gadget: "cita", data: { art: "Art. 1123 CCyC", texto: "Hay compraventa si una de las partes se obliga a transferir la propiedad de una cosa y la otra a pagar un precio en dinero." }, pose: "explica" },
    { gadget: "frase", data: { texto: "EL CONTRATO MÁS USADO" }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "VENDEDOR", der: "COMPRADOR", centro: "cosa ↔ precio" }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Transferir la propiedad", "Pagar un precio en dinero"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "SE APLICA SUPLETORIAMENTE", destacado: true }, pose: "aprueba" },
  ],

  locacion: [
    { gadget: "cita", data: { art: "Art. 1187 CCyC", texto: "Hay contrato de locación si una parte se obliga a otorgar a otra el uso y goce temporario de una cosa, a cambio de un precio en dinero." }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "LOCADOR", der: "LOCATARIO", centro: "uso y goce temporario" }, pose: "senala" },
    { gadget: "frase", data: { texto: "TEMPORARIO + PRECIO EN DINERO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "INMUEBLE → POR ESCRITO" }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Prórrogas", "Modificaciones", "También por escrito"] }, pose: "explica" },
  ],

  plazo: [
    { gadget: "frase", data: { texto: "PLAZO MÍNIMO LEGAL" }, pose: "explica" },
    { gadget: "frase", data: { texto: "PERO HAY EXCEPCIONES" }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Embajadas y consulados", "Habitación con muebles · turismo", "Guarda de cosas", "Predio ferial"] }, pose: "explica" },
    { gadget: "comparacion", data: { izq: { titulo: "No se aplica", items: ["Sede diplomática", "Turismo"] }, der: { titulo: "Tampoco", items: ["Guarda de cosas", "Exposición"] } }, pose: "senala" },
    { gadget: "frase", data: { texto: "MÁS DE 3 MESES → NO ES TURISMO", destacado: true }, pose: "aprueba" },
  ],

  caracteres: [
    { gadget: "cita", data: { art: "Títulos valores cartulares", texto: "Están apoyados materialmente en papel. Son sus caracteres…" }, pose: "explica" },
    { gadget: "numero", data: { valor: 1, etiqueta: "Necesidad", sufijo: "" }, pose: "senala" },
    { gadget: "frase", data: { texto: "TENER EL DOCUMENTO PARA EJERCER EL DERECHO" }, pose: "explica" },
    { gadget: "numero", data: { valor: 2, etiqueta: "Literalidad" }, pose: "senala" },
    { gadget: "frase", data: { texto: "EL TENOR LITERAL FIJA EL ALCANCE" }, pose: "explica" },
    { gadget: "numero", data: { valor: 3, etiqueta: "Formalidad" }, pose: "senala" },
  ],

  clases: [
    { gadget: "frase", data: { texto: "SEGÚN LA FORMA DE TRANSMISIÓN" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Al portador · por entrega", "A la orden · por endoso", "Nominativos · por registro"] }, pose: "senala" },
    { gadget: "comparacion", data: { izq: { titulo: "Al portador", items: ["Se transmite con la entrega"] }, der: { titulo: "A la orden", items: ["Se transmite por endoso"] } }, pose: "explica" },
    { gadget: "frase", data: { texto: "NOMINATIVOS: INSCRIPCIÓN EN REGISTRO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "CADA UNO CIRCULA A SU MANERA", destacado: true }, pose: "aprueba" },
  ],

  cheque: [
    { gadget: "frase", data: { texto: "INSTRUMENTO DE PAGO" }, pose: "explica" },
    { gadget: "cita", data: { art: "Ley 24.452", texto: "Es una orden pura y simple de pagar una suma determinada de dinero…" }, pose: "senala" },
    { gadget: "sujetos", data: { izq: "LIBRADOR", der: "BANCO GIRADO", centro: "orden de pago" }, pose: "explica" },
    { gadget: "frase", data: { texto: "CONTRA CUENTA CORRIENTE" }, pose: "explica" },
    { gadget: "frase", data: { texto: "O AUTORIZACIÓN PARA GIRAR EN DESCUBIERTO", destacado: true }, pose: "aprueba" },
  ],

  conflicto: [
    { gadget: "comparacion", data: { izq: { titulo: "En letras", items: ["cuatrocientos mil"] }, der: { titulo: "En números", items: ["$ 450.000"] } }, pose: "explica" },
    { gadget: "frase", data: { texto: "¿Y SI NO COINCIDEN?" }, pose: "piensa" },
    { gadget: "frase", data: { texto: "LA LEY RESUELVE EL CONFLICTO" }, pose: "senala" },
    { gadget: "cita", data: { art: "Ley 24.452", texto: "Cuando la cantidad escrita en letras difiriese de la expresa en números, se estará por la primera." }, pose: "senala" },
    { gadget: "frase", data: { texto: "VALEN LAS LETRAS", destacado: true }, pose: "aprueba" },
  ],

  rechazo: [
    { gadget: "frase", data: { texto: "EL CHEQUE PUEDE VOLVER RECHAZADO" }, pose: "piensa" },
    { gadget: "checklist", data: { items: ["Falta de fondos", "Falta de requisitos esenciales", "Alteraciones", "Orden de no pagar", "Irregularidad en el endoso"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "FALTA DE FONDOS" }, pose: "explica" },
    { gadget: "frase", data: { texto: "SIN REQUISITOS ESENCIALES NO HAY TÍTULO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "CUALQUIERA DE ELLAS LO INVALIDA", destacado: true }, pose: "aprueba" },
  ],

  cruzado: [
    { gadget: "frase", data: { texto: "DOS BARRAS PARALELAS EN EL ANVERSO" }, pose: "explica" },
    { gadget: "comparacion", data: { izq: { titulo: "Cheque común", items: ["Se cobra en ventanilla"] }, der: { titulo: "Cheque cruzado", items: ["Solo por banco", "Mediante depósito"] } }, pose: "senala" },
    { gadget: "frase", data: { texto: "NO SE COBRA EN VENTANILLA" }, pose: "explica" },
    { gadget: "frase", data: { texto: "OBLIGA A QUE QUEDE REGISTRO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "ÚTIL ENTRE DESCONOCIDOS", destacado: true }, pose: "aprueba" },
  ],

  diferido: [
    { gadget: "comparacion", data: { izq: { titulo: "Cheque común", items: ["Instrumento de pago", "A la vista"] }, der: { titulo: "Pago diferido", items: ["Instrumento de crédito", "Fecha posterior"] } }, pose: "explica" },
    { gadget: "frase", data: { texto: "NO SE PAGA A LA VISTA" }, pose: "explica" },
    { gadget: "numero", data: { valor: 30, etiqueta: "Días como plazo mínimo" }, pose: "senala" },
    { gadget: "frase", data: { texto: "REGISTRO OBLIGATORIO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "SUS DIFERENCIAS SON IMPORTANTES", destacado: true }, pose: "aprueba" },
  ],

  letra: [
    { gadget: "cita", data: { art: "Decreto ley 5965/63", texto: "Es un título de crédito a la orden, abstracto, formal y completo…" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["A la orden", "Abstracta", "Formal", "Completa"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "PROMESA DE HACER PAGAR" }, pose: "explica" },
    { gadget: "sujetos", data: { izq: "LIBRADOR", der: "TOMADOR", centro: "girado · aceptante" }, pose: "explica" },
    { gadget: "frase", data: { texto: "VINCULA SOLIDARIAMENTE A LOS FIRMANTES", destacado: true }, pose: "aprueba" },
  ],

  pagare: [
    { gadget: "cita", data: { art: "Decreto 5965/63", texto: "El pagaré es un título de crédito a la orden, abstracto, formal y completo…" }, pose: "explica" },
    { gadget: "frase", data: { texto: "PROMESA INCONDICIONADA DE PAGAR" }, pose: "senala" },
    { gadget: "sujetos", data: { izq: "SUSCRIPTOR", der: "BENEFICIARIO", centro: "endosantes y endosatarios" }, pose: "explica" },
    { gadget: "frase", data: { texto: "GRAN ACEPTACIÓN EN ARGENTINA" }, pose: "explica" },
    { gadget: "frase", data: { texto: "A DIFERENCIA DE LA LETRA DE CAMBIO", destacado: true }, pose: "aprueba" },
  ],

  sujetos: [
    { gadget: "frase", data: { texto: "TRES SUJETOS EN EL CHEQUE" }, pose: "explica" },
    { gadget: "flujo", data: { nodos: ["Librador · titular de la cuenta", "Girado · el banco", "Beneficiario · quien cobra"] }, pose: "senala" },
    { gadget: "sujetos", data: { izq: "LIBRADOR", der: "BENEFICIARIO", centro: "el girado es el banco" }, pose: "explica" },
    { gadget: "frase", data: { texto: "SI FALTA UNO, EL TÍTULO NO FUNCIONA" }, pose: "piensa" },
    { gadget: "frase", data: { texto: "LOS TRES SON NECESARIOS", destacado: true }, pose: "aprueba" },
  ],

  asimetria: [
    { gadget: "frase", data: { texto: "SE CORTA LA LUZ. SE CORTA EL GAS." }, pose: "piensa" },
    { gadget: "comparacion", data: { izq: { titulo: "Consumidor", items: ["No discute el precio", "No exige reparación"] }, der: { titulo: "Proveedor", items: ["Fija las condiciones", "Tiene la información"] } }, pose: "senala" },
    { gadget: "frase", data: { texto: "PRODUCTOS DE PRIMERA NECESIDAD" }, pose: "explica" },
    { gadget: "frase", data: { texto: "MÁS INFORMACIÓN Y MÁS PODER" }, pose: "explica" },
    { gadget: "frase", data: { texto: "ESA ASIMETRÍA ES LO QUE LA LEY CORRIGE", destacado: true }, pose: "aprueba" },
  ],

  constitucion: [
    { gadget: "cita", data: { art: "Art. 42 CN", texto: "Los consumidores y usuarios de bienes y servicios tienen derecho, en la relación de consumo, a la protección de su salud, seguridad e intereses económicos…" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Salud", "Seguridad", "Intereses económicos"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "INFORMACIÓN ADECUADA Y VERAZ" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Libertad de elección", "Trato equitativo y digno"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "ES UNA GARANTÍA CONSTITUCIONAL", destacado: true }, pose: "aprueba" },
  ],

  leyes: [
    { gadget: "frase", data: { texto: "TRES LEYES, TRES PROBLEMAS" }, pose: "explica" },
    { gadget: "escalera", data: { pasos: ["24.240", "25.156", "20.680"] }, pose: "senala" },
    { gadget: "checklist", data: { items: ["24.240 · Defensa del Consumidor", "25.156 · Defensa de la Competencia", "20.680 · Abastecimiento"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "CADA UNA CUBRE UN ASPECTO DISTINTO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "EL MISMO PROBLEMA, TRES MIRADAS", destacado: true }, pose: "aprueba" },
  ],

  proveedor: [
    { gadget: "cita", data: { art: "Art. 2 Ley 24.240", texto: "Proveedor es toda persona física o jurídica, de naturaleza pública o privada, que desarrolle de manera profesional actividades de producción, montaje, creación, distribución y comercialización…" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Persona física", "Persona jurídica", "Pública o privada"] }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Producción", "Distribución", "Comercialización", "Prestación de servicios"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "DE MANERA PROFESIONAL" }, pose: "explica" },
    { gadget: "frase", data: { texto: "LA LEY LO ALCANZA IGUAL", destacado: true }, pose: "aprueba" },
  ],

  obligaciones: [
    { gadget: "frase", data: { texto: "ABSTENERSE DE PRÁCTICAS ABUSIVAS" }, pose: "explica" },
    { gadget: "frase", data: { texto: "Y GARANTIZAR TRES COSAS" }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Trato digno", "Trato equitativo y no discriminatorio", "Libertad de contratar"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "NADA VERGONZANTE, VEJATORIO NI INTIMIDANTE" }, pose: "piensa" },
    { gadget: "frase", data: { texto: "LA IGUALDAD NO SE NEGOCIA", destacado: true }, pose: "aprueba" },
  ],

  publicidad: [
    { gadget: "frase", data: { texto: "PROHIBIDA LA PUBLICIDAD ENGAÑOSA" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Indicaciones falsas", "Omitir datos esenciales", "Inducir a error"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "SIMULAR CONDICIONES QUE NO EXISTEN" }, pose: "explica" },
    { gadget: "frase", data: { texto: "LA PUBLICIDAD INTEGRA EL CONTRATO" }, pose: "explica" },
    { gadget: "frase", data: { texto: "LO QUE DICE EL AVISO, OBLIGA", destacado: true }, pose: "aprueba" },
  ],

  clausulas: [
    { gadget: "frase", data: { texto: "CLÁUSULA ABUSIVA" }, pose: "explica" },
    { gadget: "frase", data: { texto: "VENTAJA DESPROPORCIONADA" }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Renuncia o restricción de derechos", "Limitan la responsabilidad por daños", "Impiden reclamar"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "EL CONSUMIDOR PUEDE PEDIR LA NULIDAD" }, pose: "explica" },
    { gadget: "frase", data: { texto: "JUDICIALMENTE", destacado: true }, pose: "aprueba" },
  ],

  herramientas: [
    { gadget: "frase", data: { texto: "EL CONSUMIDOR NO ESTÁ INDEFENSO" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Pedir la nulidad de la cláusula", "Exigir el cumplimiento", "Reclamar la reparación"] }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["Reclamo administrativo", "Sanciones para el proveedor"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "HERRAMIENTAS CONCRETAS" }, pose: "explica" },
    { gadget: "frase", data: { texto: "Y GRATUITAS", destacado: true }, pose: "aprueba" },
  ],

  revocacion: [
    { gadget: "frase", data: { texto: "CONTRATOS FUERA DEL ESTABLECIMIENTO" }, pose: "explica" },
    { gadget: "flujo", data: { nodos: ["Vendedor en tu casa", "Por teléfono", "Por internet"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "DERECHO A REVOCAR" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Sin penalidad", "Sin expresar el motivo"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "PODÉS ARREPENTIRTE", destacado: true }, pose: "aprueba" },
  ],

  sanciones: [
    { gadget: "cita", data: { art: "Art. 45 Ley 24.240", texto: "El artículo fija el procedimiento administrativo para la defensa del consumidor…" }, pose: "explica" },
    { gadget: "frase", data: { texto: "LA AUTORIDAD PUEDE SANCIONAR" }, pose: "senala" },
    { gadget: "checklist", data: { items: ["Multas", "Decomiso de mercaderías", "Publicación de la resolución"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "Y ORDENAR EL CESE" }, pose: "explica" },
    { gadget: "frase", data: { texto: "NO CUMPLIR SALE CARO", destacado: true }, pose: "aprueba" },
  ],

  servicios_publicos: [
    { gadget: "frase", data: { texto: "¿QUÉ ES UN SERVICIO PÚBLICO?" }, pose: "explica" },
    { gadget: "cita", data: { art: "Servicio público", texto: "Conjunto de prestaciones que el Estado asegura a la población para que haya igualdad…" }, pose: "senala" },
    { gadget: "flujo", data: { nodos: ["ENRE · Electricidad", "ENARGAS · Gas"] }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Controlar", "Fiscalizar", "Prevenir conflictos"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "ENTES REGULADORES", destacado: true }, pose: "aprueba" },
  ],

  competencia: [
    { gadget: "cita", data: { art: "Ley 25.156", texto: "Protege la competencia contra conductas que limiten, falseen o distorsionen el mercado…" }, pose: "explica" },
    { gadget: "checklist", data: { items: ["Limitar la competencia", "Falsearla", "Distorsionarla"] }, pose: "senala" },
    { gadget: "frase", data: { texto: "ABUSO DE POSICIÓN DOMINANTE" }, pose: "explica" },
    { gadget: "flujo", data: { nodos: ["Multas", "Cese de la conducta", "Concentraciones económicas"] }, pose: "explica" },
    { gadget: "frase", data: { texto: "COMPETENCIA = MEJORES PRECIOS", destacado: true }, pose: "aprueba" },
  ],

  general: [
    { gadget: "frase", data: { texto: "CONCEPTO CLAVE" }, pose: "explica" },
    { gadget: "frase", data: { texto: "SEGUNDA IDEA" }, pose: "senala" },
    { gadget: "frase", data: { texto: "TERCERA IDEA" }, pose: "explica" },
    { gadget: "frase", data: { texto: "CUARTA IDEA" }, pose: "explica" },
    { gadget: "frase", data: { texto: "CIERRE", destacado: true }, pose: "aprueba" },
  ],
};
