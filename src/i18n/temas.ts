/* Temas de la propuesta y construcción de rutas. En el sitio final
   queda un solo tema y las rutas pasan a ser /es/, /fr/, /en/. */
import type { Idioma } from "./idiomas";

export const TEMAS = {
  republique: {
    n: 1,
    nombre: "République",
    resumen: "Institucional y sobrio. El logotipo manda: negro, blanco y las tres franjas de color. Transmite seriedad académica a las familias que comparan escuelas.",
  },
  cahier: {
    n: 2,
    nombre: "Cahier",
    resumen: "El cuaderno escolar francés: renglones Seyès, notas a mano y etiquetas. Cálido y cercano, pensado para familias de preescolar y primaria. El modo oscuro es un pizarrón.",
  },
  merida: {
    n: 3,
    nombre: "Mérida",
    resumen: "Editorial y bicultural: fotografía grande, tipografía con serifas y el calendario de las dos culturas lado a lado. Cuenta la historia de la escuela y su comunidad.",
  },
} as const;

export type Tema = keyof typeof TEMAS;
export const LISTA_TEMAS = Object.keys(TEMAS) as Tema[];

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const raiz = (p = "") => base + p.replace(/^\//, "");
export const rutaTema = (t: Tema, l: Idioma) => raiz(`${t}/${l}/`);
export const rutaPortal = (t: Tema, l: Idioma) => raiz(`${t}/${l}/portal/`);
