# -*- coding: utf-8 -*-
"""Escribe los guiones de todos los temas. Cada escena = una frase = una animación."""
import json

G = {}
def tema(k, titulo, capitulo, escenas, tipo="general"):
    G[k] = {"titulo": titulo, "capitulo": capitulo, "tipo": tipo,
            "escenas": [{"id": f"e{i+1}", "texto": t} for i, t in enumerate(escenas)]}

# ---------------- CAPÍTULO 12 · CONTRATOS ----------------
tema("c01-concepto", "Qué es un contrato", "Capítulo 12 · Contratos", [
 "Pensá en la última vez que compraste algo. Aunque no lo creas, ahí hubo un contrato.",
 "El artículo novecientos cincuenta y siete lo define con precisión.",
 "Contrato es el acto jurídico por el cual dos o más partes manifiestan su consentimiento.",
 "Ese consentimiento sirve para crear, regular, modificar, transferir o extinguir relaciones patrimoniales.",
 "Y una vez celebrado, el contrato es obligatorio para las partes.",
 "Solo puede modificarse o extinguirse por acuerdo de partes, o cuando la ley lo prevé.",
], "definicion")

tema("c02-libertad", "Libertad de contratar", "Capítulo 12 · Contratos", [
 "En los contratos de negociación individual existe libertad de contratación.",
 "Las partes son libres de celebrar el contrato y de determinar su contenido.",
 "Pero esa libertad tiene límites: la ley, el orden público, la moral y las buenas costumbres.",
 "Los jueces no pueden modificar lo que las partes pactaron.",
 "Salvo que una de ellas lo pida, o que la ley lo autorice expresamente.",
], "limites")

tema("c03-clasificacion", "Cómo se clasifican", "Capítulo 12 · Contratos", [
 "Los contratos se clasifican según quién queda obligado y según la ventaja que procuran.",
 "Son unilaterales cuando solo una de las partes se obliga hacia la otra.",
 "Son bilaterales cuando las partes se obligan recíprocamente.",
 "Y a su vez pueden ser onerosos o gratuitos.",
 "Onerosos cuando la ventaja de una parte es la prestación que hace la otra.",
 "Gratuitos cuando aseguran una ventaja independiente de toda prestación.",
], "clasificacion")

tema("c04-consentimiento", "Cómo se forma el consentimiento", "Capítulo 12 · Contratos", [
 "Los contratos se concluyen de dos maneras.",
 "Por la recepción de la aceptación de una oferta.",
 "O por una conducta de las partes que demuestre que hay acuerdo.",
 "¿Qué es la oferta? Una manifestación dirigida a persona determinada, con intención de obligarse.",
 "La oferta obliga al proponente desde que se realiza.",
 "Y la aceptación perfecciona el contrato.",
], "flujo")

tema("c05-adhesion", "Contratos por adhesión", "Capítulo 12 · Contratos", [
 "Hay otra modalidad muy distinta: el contrato por adhesión.",
 "Está en el artículo novecientos ochenta y cuatro del Código.",
 "Es aquel donde una parte adhiere a cláusulas generales predispuestas por la otra.",
 "No hay negociación: las cláusulas ya están escritas antes de que llegues.",
 "Son los términos que aceptás cuando instalás una aplicación, o cuando sacás un pasaje.",
 "Si hay dudas, se interpreta en contra de quien las redactó.",
], "adhesion")

tema("c06-objeto", "El objeto del contrato", "Capítulo 12 · Contratos", [
 "Todo contrato necesita un objeto.",
 "Debe ser lícito, posible y determinado o determinable.",
 "También debe ser susceptible de valoración económica.",
 "Y corresponder a un interés de las partes, aunque no sea patrimonial.",
 "No pueden ser objeto los hechos imposibles o prohibidos por la ley.",
 "Ni los contrarios a la moral, al orden público o a la dignidad de la persona.",
], "requisitos")

tema("c07-causa", "La causa del contrato", "Capítulo 12 · Contratos", [
 "La causa es el motivo que justifica el contrato.",
 "Debe existir al formarse, mantenerse al celebrarse y subsistir durante la ejecución.",
 "Si falta la causa, el contrato puede ser nulo, adecuado o extinguido.",
 "Es nulo cuando su causa es contraria a la moral, al orden público o a las buenas costumbres.",
 "O cuando ambas partes lo concluyeron por un motivo ilícito o inmoral común.",
], "causa")

tema("c08-forma", "La forma del contrato", "Capítulo 12 · Contratos", [
 "En materia de forma, la regla es la libertad.",
 "Solo son formales aquellos contratos a los que la ley les impone una forma determinada.",
 "Y esa formalidad rige también para las modificaciones posteriores.",
 "Salvo que se trate solo de estipulaciones accesorias o secundarias.",
 "O que exista una disposición legal que diga lo contrario.",
], "forma")

tema("c09-prueba", "Cómo se prueba", "Capítulo 12 · Contratos", [
 "¿Y si hay que probar que el contrato existió?",
 "Los contratos se prueban por todos los medios aptos para llegar a una convicción razonable.",
 "Los que son de uso instrumental no pueden probarse solo por testigos.",
 "Pero cuando la formalidad es a fines probatorios, se admiten otros medios.",
 "Incluso testigos, si hay imposibilidad de obtener la prueba de la formalidad.",
], "prueba")

tema("c10-efectos", "Los efectos del contrato", "Capítulo 12 · Contratos", [
 "Un contrato tiene efecto entre las partes contratantes.",
 "Como regla, no lo tiene respecto de terceros.",
 "No hace surgir obligaciones para terceros.",
 "Ni los terceros pueden invocarlo para obligar a las partes a algo que no convinieron.",
 "La excepción son los casos previstos expresamente por la ley.",
], "efectos")

tema("c11-obra", "Contrato de obra y servicios", "Capítulo 12 · Contratos", [
 "Acá el Código une dos contratos en un mismo artículo: el mil doscientos cincuenta y uno.",
 "Hay contrato de obra o de servicios cuando alguien, actuando independientemente, se obliga a favor de otra.",
 "La otra parte se llama comitente.",
 "Se obliga a realizar una obra material o intelectual, o a proveer un servicio.",
 "Y esa obra o servicio se hace mediante una retribución.",
 "Es un contrato gratuito solo si las partes así lo pactan.",
], "obra")

tema("c12-servicio", "Qué puede ser un servicio", "Capítulo 12 · Contratos", [
 "El artículo setecientos setenta y cuatro dice qué puede ser la prestación de un servicio.",
 "Realizar cierta actividad con la diligencia apropiada, sin importar el éxito.",
 "Procurar al acreedor cierto resultado concreto.",
 "O procurar un resultado eficaz prometido.",
 "Ese último caso es la cláusula llave en mano o producto en mano.",
], "servicios")

tema("c13-compraventa", "La compraventa", "Capítulo 12 · Contratos", [
 "La compraventa es el contrato más usado de todos.",
 "El artículo mil ciento veintitrés la define en una sola frase.",
 "Hay compraventa si una parte se obliga a transferir la propiedad de una cosa.",
 "Y la otra se obliga a pagar un precio en dinero.",
 "Sus normas se aplican supletoriamente a otros contratos que transfieren derechos.",
], "compraventa")

tema("c14-locacion", "La locación", "Capítulo 12 · Contratos", [
 "La locación está en el artículo mil ciento ochenta y siete.",
 "Hay locación si una parte se obliga a otorgar a otra el uso y goce temporario de una cosa.",
 "A cambio del pago de un precio en dinero.",
 "Si es un inmueble, el contrato debe hacerse por escrito.",
 "Esa regla vale también para sus prórrogas y modificaciones.",
], "locacion")

tema("c15-plazo", "El plazo mínimo de la locación", "Capítulo 12 · Contratos", [
 "La ley fija un plazo mínimo para la locación de inmuebles.",
 "Pero hay excepciones importantes.",
 "No se aplica a la sede de una embajada, consulado u organismo internacional.",
 "Tampoco a la habitación con muebles con fines de turismo o descanso.",
 "Ni a la guarda de cosas, ni a la exposición en un predio ferial.",
], "plazo")

# ---------------- CAPÍTULO 14 · TÍTULOS VALORES ----------------
tema("t01-concepto", "Qué es un título valor", "Capítulo 14 · Títulos valores", [
 "Un título valor es un documento que incorpora un derecho.",
 "Quien lo tiene puede ejercer el derecho que el documento representa.",
 "Cartular significa que está apoyado materialmente en papel.",
 "Y tiene tres caracteres: necesidad, literalidad y formalidad.",
 "Si le falta alguno de esos requisitos esenciales, no produce efecto.",
], "definicion")

tema("t02-caracteres", "Los tres caracteres", "Capítulo 14 · Títulos valores", [
 "El primero es la necesidad.",
 "Se requiere tener materialmente el documento para ejercer el derecho.",
 "El segundo es la literalidad.",
 "El tenor literal del documento determina el alcance de los derechos y obligaciones.",
 "El tercero es la formalidad.",
 "Debe contener los requisitos que la ley exige, y si no los contiene, no produce efecto.",
], "caracteres")

tema("t03-clases", "Clases de títulos", "Capítulo 14 · Títulos valores", [
 "Según la forma de transmisión, los títulos de crédito se clasifican en varios tipos.",
 "Al portador, que se transmiten con la entrega.",
 "A la orden, que se transmiten por endoso.",
 "Y nominativos, que requieren inscripción en un registro.",
 "Cada uno tiene su propia forma de circular.",
], "clases")

tema("t04-cheque", "El cheque común", "Capítulo 14 · Títulos valores", [
 "El cheque común es un instrumento de pago.",
 "Lo regula la ley veinticuatro mil cuatrocientos cincuenta y dos.",
 "Es una orden pura y simple de pagar una suma de dinero.",
 "Se libra contra un banco donde el librador tiene fondos en cuenta corriente.",
 "O tiene autorización expresa para girar en descubierto.",
], "cheque")

tema("t05-requisitos", "Los requisitos del cheque", "Capítulo 14 · Títulos valores", [
 "El artículo dos de la ley enumera lo que el cheque debe contener.",
 "La denominación cheque inserta en su texto.",
 "Un número de orden impreso en el cuerpo del cheque.",
 "El lugar y la fecha de creación.",
 "El nombre de la entidad financiera girada y el domicilio de pago.",
 "La firma del librador. Sin firma, no hay cheque.",
], "requisitos")

tema("t06-letras-numeros", "Letras contra números", "Capítulo 14 · Títulos valores", [
 "El cheque lleva el importe escrito dos veces: en letras y en números.",
 "¿Qué pasa si no coinciden?",
 "La ley resuelve el conflicto con una regla clara.",
 "Cuando la cantidad escrita en letras difiere de la expresada en números, se está por la primera.",
 "Es decir, valen las letras.",
], "conflicto")

tema("t07-rechazo", "Cuándo se rechaza", "Capítulo 14 · Títulos valores", [
 "Un cheque puede volver rechazado por varias causas.",
 "Falta de fondos en la cuenta del librador.",
 "Falta de requisitos esenciales en el propio documento.",
 "Alteraciones en el texto del cheque.",
 "Orden de no pagar, o irregularidad en el endoso.",
], "rechazo")

tema("t08-plazo", "El plazo para cobrarlo", "Capítulo 14 · Títulos valores", [
 "El cheque es siempre pagadero a la vista.",
 "La única fecha que tiene es la de su creación.",
 "Si fue librado en el país, hay treinta días para presentarlo.",
 "Si fue librado en el extranjero y es pagadero en Argentina, hay sesenta días.",
 "Pasado ese plazo, el cheque pierde fuerza.",
], "plazo")

tema("t09-cruzado", "El cheque cruzado", "Capítulo 14 · Títulos valores", [
 "El cheque cruzado se identifica con dos barras paralelas en el anverso.",
 "No puede cobrarse por ventanilla.",
 "Solo puede cobrarse a través de un banco, mediante depósito en una cuenta.",
 "Es una forma de trazabilidad: obliga a que quede registro de quién lo cobró.",
 "Es útil cuando el cheque circula entre desconocidos.",
], "cruzado")

tema("t10-diferido", "El cheque de pago diferido", "Capítulo 14 · Títulos valores", [
 "El cheque de pago diferido es distinto: es un instrumento de crédito.",
 "No se paga a la vista, sino en una fecha posterior.",
 "El plazo no puede ser menor a treinta días.",
 "Y tiene un registro propio, obligatorio.",
 "Sus diferencias con el cheque común son varias y muy importantes.",
], "diferido")

tema("t11-letra", "La letra de cambio", "Capítulo 14 · Títulos valores", [
 "La letra de cambio es otro título de crédito a la orden.",
 "Es abstracta, formal y completa.",
 "Contiene una promesa incondicionada de hacer pagar una suma determinada de dinero.",
 "Vincula solidariamente a todos los firmantes.",
 "Está regulada en el decreto ley cinco mil novecientos sesenta y cinco.",
], "letra")

tema("t12-pagare", "El pagaré", "Capítulo 14 · Títulos valores", [
 "El pagaré es un título de crédito a la orden, abstracto, formal y completo.",
 "Contiene una promesa incondicionada de pagar una suma determinada de dinero.",
 "A diferencia de la letra de cambio, tuvo gran aceptación en nuestro país.",
 "Los sujetos son el suscriptor, que lo libra, y el beneficiario, que lo recibe.",
 "También intervienen endosantes y endosatarios.",
], "pagare")

tema("t13-sujetos-cheque", "Los sujetos del cheque", "Capítulo 14 · Títulos valores", [
 "En el cheque intervienen tres sujetos.",
 "El librador es el titular de la cuenta corriente bancaria.",
 "El girado es el banco contra el que se libra.",
 "Y el beneficiario es quien lo recibe y lo cobra.",
 "Si falta alguno de ellos, el título no funciona.",
], "sujetos")

# ---------------- CAPÍTULO 15 · CONSUMIDOR ----------------
tema("k01-asimetria", "La asimetría del consumo", "Capítulo 15 · Defensa del consumidor", [
 "Pensá en lo que pasa cuando se corta la luz o el gas.",
 "No podés discutir el precio, ni exigir una reparación inmediata.",
 "El consumidor está, en la mayoría de los casos, compelido a adquirir productos de primera necesidad.",
 "Frente a un proveedor que tiene mucha más información y poder.",
 "Esa asimetría es la que el derecho del consumidor viene a corregir.",
], "asimetria")

tema("k02-constitucion", "El artículo 42", "Capítulo 15 · Defensa del consumidor", [
 "La Constitución Nacional no se quedó callada.",
 "El artículo cuarenta y dos establece la protección de los consumidores.",
 "Reconoce el derecho a la protección de la salud, la seguridad y los intereses económicos.",
 "Y el derecho a una información adecuada y veraz.",
 "También a la libertad de elección y a condiciones de trato equitativo y digno.",
], "constitucion")

tema("k03-leyes", "Las tres leyes", "Capítulo 15 · Defensa del consumidor", [
 "Para cumplir ese mandato se dictaron varias leyes.",
 "La ley veinticuatro mil doscientos cuarenta, de Defensa del Consumidor.",
 "La ley veinticinco mil ciento cincuenta y seis, de Defensa de la Competencia.",
 "Y la ley veinte mil seiscientos ochenta, de Abastecimiento.",
 "Cada una cubre un aspecto distinto del mismo problema.",
], "leyes")

tema("k04-conceptos", "Consumidor y proveedor", "Capítulo 15 · Defensa del consumidor", [
 "El Código Civil y Comercial define la relación de consumo.",
 "Es el vínculo jurídico entre un proveedor y un consumidor.",
 "Consumidor es la persona humana o jurídica que adquiere o utiliza bienes o servicios.",
 "En forma gratuita u onerosa, como destinatario final.",
 "En beneficio propio o de su grupo familiar o social.",
], "definicion")

tema("k05-proveedor", "Quién es el proveedor", "Capítulo 15 · Defensa del consumidor", [
 "Proveedor es toda persona física o jurídica.",
 "Puede ser de naturaleza pública o privada.",
 "Y debe desarrollar de manera profesional actividades de producción, montaje, creación, construcción, transformación, importación, concesión de marca, distribución y comercialización.",
 "O prestación de servicios a consumidores o usuarios.",
 "La ley lo alcanza aunque actúe detrás de una sociedad.",
], "proveedor")

tema("k06-obligaciones", "Las obligaciones del proveedor", "Capítulo 15 · Defensa del consumidor", [
 "Los proveedores deben abstenerse de prácticas abusivas.",
 "Y garantizar a los consumidores tres cosas.",
 "Primero, trato digno: no ponerlos en situaciones vergonzantes, vejatorias o intimidatorias.",
 "Segundo, trato equitativo y no discriminatorio.",
 "Tercero, libertad de contratar.",
], "obligaciones")

tema("k07-publicidad", "La publicidad engañosa", "Capítulo 15 · Defensa del consumidor", [
 "Está prohibida toda publicidad que contenga indicaciones falsas.",
 "O que omita datos esenciales sobre el producto.",
 "O que induzca a error sobre la naturaleza del bien o servicio.",
 "También la que simule condiciones que no existen, o la que sea abusiva.",
 "La publicidad integra el contrato: lo que dice el aviso, obliga.",
], "publicidad")

tema("k08-clausulas", "Las cláusulas abusivas", "Capítulo 15 · Defensa del consumidor", [
 "Una cláusula abusiva es la que impone una desventaja desproporcionada al consumidor.",
 "Hay tres casos especialmente importantes.",
 "Las que importan una renuncia o restricción de sus derechos.",
 "Las que limitan o excluyen la responsabilidad del proveedor por daños.",
 "Frente a una de ellas, el consumidor puede pedir la nulidad judicialmente.",
], "clausulas")

tema("k09-herramientas", "Las herramientas del consumidor", "Capítulo 15 · Defensa del consumidor", [
 "El consumidor no está indefenso: tiene herramientas concretas.",
 "Ante una cláusula abusiva, puede pedir la nulidad ante la justicia.",
 "Ante un incumplimiento, puede exigir el cumplimiento o la reparación.",
 "Y cuenta con un procedimiento administrativo de reclamo.",
 "Con sanciones para el proveedor que no cumple.",
], "herramientas")

tema("k10-fuera-local", "Compras fuera del local", "Capítulo 15 · Defensa del consumidor", [
 "Hay un caso especial: los contratos celebrados fuera del establecimiento.",
 "Por ejemplo, cuando un vendedor te visita en tu casa.",
 "O cuando comprás por teléfono o por internet.",
 "Ahí el consumidor tiene derecho a revocar el contrato.",
 "Sin penalidad y sin expresar el motivo.",
], "revocacion")

tema("k11-sanciones", "El procedimiento y las sanciones", "Capítulo 15 · Defensa del consumidor", [
 "El artículo cuarenta y cinco de la ley fija el procedimiento administrativo.",
 "La autoridad de aplicación puede sancionar al proveedor.",
 "Las sanciones van desde multas hasta el decomiso de las mercaderías.",
 "También la publicación de la resolución que impone la multa.",
 "Y la obligación de cesar en la conducta violatoria.",
], "sanciones")

tema("k12-servicios-publicos", "Los servicios públicos", "Capítulo 15 · Defensa del consumidor", [
 "Un servicio público es el conjunto de prestaciones que el Estado asegura a la población.",
 "Para que haya igualdad y no dependa de cuánto puedas pagar.",
 "Los entes reguladores son organismos que controlan a las empresas prestadoras.",
 "El ENRE regula la electricidad, y el ENTE la regulación de gas.",
 "Sus funciones: controlar, fiscalizar y prevenir conflictos.",
], "servicios")

tema("k13-competencia", "Defensa de la Competencia", "Capítulo 15 · Defensa del consumidor", [
 "La ley veinticinco mil ciento cincuenta y seis protege otro bien: la competencia.",
 "Sanciona las conductas que tengan por objeto limitar, falsear o distorsionar la competencia.",
 "O que constituyan abuso de posición dominante en el mercado.",
 "La autoridad puede aplicar multas y ordenar el cese de la conducta.",
 "Y también regular las concentraciones económicas.",
], "competencia")

json.dump(G, open("work/guiones.json","w"), ensure_ascii=False, indent=1)
print("temas:", len(G), "| escenas:", sum(len(v["escenas"]) for v in G.values()))
