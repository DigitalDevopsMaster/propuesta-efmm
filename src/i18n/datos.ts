/* ============================================================
   DATOS DE LA ESCUELA · fuente única.
   - valor null            → PENDIENTE: se ve con recuadro punteado,
                              se cuenta en la banda de la propuesta y
                              se omite del JSON-LD.
   - porConfirmar: true    → tomado del sitio anterior (archivado en
                              junio de 2025); se muestra, pero se lista
                              para que la escuela lo confirme.
   Al cambiar un valor aquí se actualiza en los 3 temas, los 3
   idiomas, el portal y los datos estructurados.
   ============================================================ */
import type { Texto } from "./idiomas";

export interface Dato {
  valor: string | null;
  /** Texto del recuadro punteado cuando falta el dato */
  marcador: Texto;
  /** Para la lista de pendientes (en español, para quien revisa) */
  nota: string;
  porConfirmar?: boolean;
}

const d = (marcador: Texto, nota: string, valor: string | null = null, porConfirmar = false): Dato =>
  ({ valor, marcador, nota, porConfirmar });

export const ESCUELA = {
  nombre: "Escuela Franco-Mexicana de Mérida",
  siglas: "EFMM",
  nombreFr: "École franco-mexicaine de Mérida",
  fundacion: 2019,
  reapertura: 2022,
  dominio: "www.escuelafrancomid.com",
};

export const DATOS = {
  telefono1: d({ es: "[TELÉFONO]", fr: "[TÉLÉPHONE]", en: "[PHONE]" }, "Teléfono principal (999 724 0277 en el sitio anterior)", "+52 999 724 0277", true),
  telefono2: d({ es: "[TELÉFONO]", fr: "[TÉLÉPHONE]", en: "[PHONE]" }, "Segundo teléfono (999 724 9864 en el sitio anterior)", "+52 999 724 9864", true),
  whatsapp: d({ es: "[WHATSAPP]", fr: "[WHATSAPP]", en: "[WHATSAPP]" }, "WhatsApp (999 573 1745 en el sitio anterior)", "+52 999 573 1745", true),
  correo: d({ es: "[CORREO]", fr: "[E-MAIL]", en: "[EMAIL]" }, "Correo (hoy es un Gmail; proponemos uno con el dominio)", "escuelafrancomid@gmail.com", true),
  direccion: d({ es: "[DIRECCIÓN]", fr: "[ADRESSE]", en: "[ADDRESS]" }, "Dirección del plantel", "Calle 12 #300, Diag. 31 x Diag. 35, Col. Melchor Ocampo, 97370 Kanasín, Yucatán", true),
  horarioAtencion: d({ es: "[HORARIO]", fr: "[HORAIRES]", en: "[HOURS]" }, "Horario de atención (lunes a viernes 7:00 a 14:00 en el sitio anterior)", "7:00 – 14:00", true),
  horarioClases: d({ es: "[HORARIO DE CLASES]", fr: "[HORAIRES DE COURS]", en: "[SCHOOL HOURS]" }, "Horario de clases por nivel"),
  colegiatura: d({ es: "[COLEGIATURA]", fr: "[FRAIS DE SCOLARITÉ]", en: "[TUITION]" }, "Colegiatura mensual por nivel"),
  inscripcion: d({ es: "[INSCRIPCIÓN]", fr: "[INSCRIPTION]", en: "[ENROLLMENT FEE]" }, "Cuota de inscripción y reinscripción"),
  cupo: d({ es: "[CUPO]", fr: "[EFFECTIF]", en: "[CLASS SIZE]" }, "Número máximo de alumnos por grupo"),
  fechasAdmision: d({ es: "[FECHAS]", fr: "[DATES]", en: "[DATES]" }, "Calendario de admisiones del ciclo 2027-2028"),
  director: d({ es: "[NOMBRE]", fr: "[NOM]", en: "[NAME]" }, "Nombre y cargo de quien dirige la escuela (foto del sitio anterior)"),
  validez: d({ es: "[VALIDEZ OFICIAL]", fr: "[RECONNAISSANCE]", en: "[ACCREDITATION]" }, "Validez oficial en México (SEP / revalidación) y estado de homologación ante Francia"),
  aefe: d({ es: "[AEFE]", fr: "[AEFE]", en: "[AEFE]" }, "Confirmar estatus ante la AEFE (el sitio mostraba «Établissement partenaire»)", "Établissement partenaire AEFE", true),
  facebook: d({ es: "[FACEBOOK]", fr: "[FACEBOOK]", en: "[FACEBOOK]" }, "Página de Facebook", "https://www.facebook.com/escuelafrancomid", true),
  instagram: d({ es: "[INSTAGRAM]", fr: "[INSTAGRAM]", en: "[INSTAGRAM]" }, "Cuenta de Instagram"),
  mapa: d({ es: "[MAPA]", fr: "[CARTE]", en: "[MAP]" }, "Enlace de Google Maps (ficha de Google Business)"),
} satisfies Record<string, Dato>;

export type ClaveDato = keyof typeof DATOS;

/** Pendientes que no son un solo dato. */
export const PENDIENTES_EXTRA: string[] = [
  "Logotipo en vector (SVG): hoy se reconstruye con texto a partir del PNG del sitio anterior",
  "Fotografías nuevas con autorización por escrito de madres y padres (hoy solo se usan fotos sin menores)",
  "Testimonios de familias con nombre y autorización (tema Mérida)",
  "Noticias recientes del ciclo 2025-2026 (las de la maqueta son del blog anterior)",
  "Aviso de privacidad de la escuela",
  "Revisión de los textos en francés e inglés por la escuela",
];

export const valor = (k: ClaveDato) => DATOS[k].valor;

export const pendientes = (): { tipo: "Falta" | "Confirmar"; texto: string }[] => [
  ...Object.values(DATOS).filter((x) => x.valor == null).map((x) => ({ tipo: "Falta" as const, texto: x.nota })),
  ...PENDIENTES_EXTRA.map((texto) => ({ tipo: "Falta" as const, texto })),
  ...Object.values(DATOS).filter((x) => x.valor != null && x.porConfirmar).map((x) => ({ tipo: "Confirmar" as const, texto: x.nota })),
];

/** Enlace de WhatsApp con mensaje prellenado */
export const enlaceWhatsapp = (mensaje: string) =>
  DATOS.whatsapp.valor ? `https://wa.me/${DATOS.whatsapp.valor.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}` : "#contacto";
export const enlaceTel = (v: string | null) => (v ? `tel:${v.replace(/[^\d+]/g, "")}` : "#contacto");
