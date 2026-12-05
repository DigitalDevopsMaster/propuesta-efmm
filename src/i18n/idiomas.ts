/* ============================================================
   IDIOMAS · una URL por idioma (/es/, /fr/, /en/) para SEO.
   Español primero (familias mexicanas), francés (familias
   francófonas y la red AEFE) e inglés (familias extranjeras
   que viven en Mérida).
   ============================================================ */
export const IDIOMAS = ["es", "fr", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export type Texto = Record<Idioma, string>;

export const IDIOMA_BASE: Idioma = "es";

export const NOMBRE_IDIOMA: Record<Idioma, { corto: string; largo: string; og: string }> = {
  es: { corto: "ES", largo: "Español", og: "es_MX" },
  fr: { corto: "FR", largo: "Français", og: "fr_FR" },
  en: { corto: "EN", largo: "English", og: "en_US" },
};

export const esIdioma = (v: unknown): v is Idioma => IDIOMAS.includes(v as Idioma);

/** Devuelve el texto en el idioma pedido; si falta, cae al español. */
export const tr = (t: Texto | string, l: Idioma): string =>
  typeof t === "string" ? t : t[l] ?? t[IDIOMA_BASE];
