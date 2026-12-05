/* ============================================================
   PROPUESTA COMERCIAL · fuente única de planes y precios.
   Todo en pesos mexicanos, más IVA. Solo en español: es para
   quien revisa la propuesta, no para el sitio final.
   ============================================================ */

export const FIRMA = {
  nombre: "Isaac Sauri",
  empresa: "Digital DevOps",
  contacto: null as string | null, // teléfono o correo para la firma (pendiente)
};

export const FECHA = "diciembre de 2026";
export const VIGENCIA = "30 días";

export type IdPlan = "1" | "2" | "3";

export const PLANES: Record<IdPlan, { nombre: string; corto: string; resumen: string; implementacion: number; mensual: number; notaMensual?: string }> = {
  "1": {
    nombre: "Plan 1 · Presencia",
    corto: "Presencia",
    resumen: "Sitio trilingüe con oferta, admisiones, equipo, noticias y contacto. La visita se solicita por WhatsApp.",
    implementacion: 8000,
    mensual: 600,
  },
  "2": {
    nombre: "Plan 2 · Admisiones",
    corto: "Admisiones",
    resumen: "Todo el Plan 1, más agenda de visitas en línea, prerregistro con documentos protegidos y panel de prospectos.",
    implementacion: 14000,
    mensual: 850,
  },
  "3": {
    nombre: "Plan 3 · Comunidad",
    corto: "Comunidad",
    resumen: "Todo el Plan 2, más portal de familias: circulares, calendario, colegiaturas en línea, galería privada y avisos por WhatsApp.",
    implementacion: 21000,
    mensual: 1300,
    notaMensual: "+ conversaciones de WhatsApp al costo",
  },
};

/** Funciones por plan: [texto, desde qué plan] */
export const FUNCIONES: [string, 1 | 2 | 3][] = [
  ["Recuperación del dominio escuelafrancomid.com y redirección de las direcciones del sitio anterior", 1],
  ["Sitio en español, francés e inglés, con una dirección por idioma", 1],
  ["Oferta por ciclo con equivalencias entre el sistema francés y el mexicano", 1],
  ["Admisiones: proceso, costos y solicitud de visita por WhatsApp", 1],
  ["Equipo docente, historia, noticias y preguntas frecuentes", 1],
  ["Modos claro, oscuro y alto contraste; accesibilidad WCAG 2.2 AA", 1],
  ["SEO local: Google Business, Search Console, Analytics y datos estructurados", 1],
  ["Panel para editar noticias, equipo y datos sin programador", 1],
  ["Agenda de visitas en línea con confirmación y recordatorio", 2],
  ["Prerregistro con carga de documentos cifrados", 2],
  ["Panel de prospectos: visita → evaluación → inscripción", 2],
  ["Reporte de dónde llegan las familias (Google, redes, recomendación)", 2],
  ["Portal de familias con acceso por alumno", 3],
  ["Circulares y autorizaciones con firma digital", 3],
  ["Colegiaturas con pago en línea, recibos y recordatorios", 3],
  ["Avisos por WhatsApp verificado", 3],
  ["Galería privada: cada familia ve solo las fotos de sus hijos", 3],
  ["Reinscripción en línea", 3],
];

export const REDES: { nombre: string; publicaciones: number; cortos: number; largos: number | null; comentarios: string; mensajes: string; reporte: string; mensual: number }[] = [
  {
    nombre: "Esencial", publicaciones: 8, cortos: 4, largos: null,
    comentarios: "Lunes a viernes, una revisión al día",
    mensajes: "Se canalizan a la escuela",
    reporte: "Básico", mensual: 3500,
  },
  {
    nombre: "Activo", publicaciones: 12, cortos: 8, largos: 1,
    comentarios: "Lunes a viernes, dos revisiones al día",
    mensajes: "Lunes a viernes en horario escolar, con respuestas aprobadas",
    reporte: "Con métricas", mensual: 5800,
  },
  {
    nombre: "Inscripciones", publicaciones: 16, cortos: 12, largos: 2,
    comentarios: "Lunes a sábado, dos revisiones al día",
    mensajes: "Lunes a sábado, respuesta en máximo 4 horas hábiles; los interesados pasan a la agenda de visitas",
    reporte: "Con métricas, prospectos y recomendaciones", mensual: 8900,
  },
];

/** Ideas de video con IA. Los ejemplos se producen en la siguiente etapa. */
export const VIDEOS: { titulo: string; formato: string; idea: string; archivo: string; horizontal?: string }[] = [
  { titulo: "¿Qué es una escuela francesa?", formato: "Video largo · 53 s · ES con subtítulos FR", idea: "Una presentadora con IA explica en un minuto el sistema francés, las equivalencias con el sistema mexicano y los diplomas. Pensado para familias que comparan escuelas.", archivo: "01-que-es-escuela-francesa", horizontal: "01-que-es-escuela-francesa-16x9" },
  { titulo: "Le mot du jour", formato: "Serie de cortos · 15 s", idea: "Una palabra en francés por semana, con su pronunciación y una ilustración. Contenido que se comparte y mantiene viva la cuenta.", archivo: "02-le-mot-du-jour" },
  { titulo: "Dos culturas, un calendario", formato: "Corto · 20 s por fecha", idea: "Chandeleur y Candelaria, Galette y Rosca, Toussaint y Hanal Pixán: animaciones que muestran lo que hace única a la escuela.", archivo: "03-dos-culturas-un-calendario" },
  { titulo: "Inscripciones abiertas", formato: "Campaña · 3 cortos + 1 largo", idea: "Recorrido animado de los cuatro pasos de admisión, con llamada a agendar visita. Se puede pautar en Meta.", archivo: "04-inscripciones-abiertas" },
];

export const EXTRAS_REDES = [
  "Video corto adicional: $400 + IVA",
  "Video largo adicional: $1,200 + IVA",
  "Cobertura de un evento con fotos y publicación el mismo día: $1,500 + IVA",
];

export const mxn = (n: number) => "$" + n.toLocaleString("es-MX");
