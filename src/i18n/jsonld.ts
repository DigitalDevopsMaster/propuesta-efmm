/* ============================================================
   DATOS ESTRUCTURADOS (schema.org, JSON-LD)
   Se arman desde las mismas fuentes que la página. Los datos
   pendientes (null) se omiten: Google nunca ve un placeholder.
   ============================================================ */
import { DATOS, ESCUELA } from "./datos";
import { CICLOS, FAQ } from "./contenido";
import { tr, type Idioma } from "./idiomas";
import { useT } from "./ui";

const limpiar = <T extends Record<string, unknown>>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)));

interface Opciones { l: Idioma; url: string; sitio: string; faq?: boolean }

export function jsonLd({ l, url, sitio, faq }: Opciones) {
  const t = useT(l);
  const idOrg = `${sitio}#escuela`;

  const escuela = limpiar({
    "@type": ["School", "EducationalOrganization"],
    "@id": idOrg,
    name: ESCUELA.nombre,
    alternateName: [ESCUELA.siglas, ESCUELA.nombreFr],
    description: t("seo.descripcion"),
    url: sitio,
    foundingDate: String(ESCUELA.fundacion),
    email: DATOS.correo.valor,
    telephone: DATOS.telefono1.valor,
    address: DATOS.direccion.valor
      ? { "@type": "PostalAddress", streetAddress: "Calle 12 #300, Diag. 31 x Diag. 35, Col. Melchor Ocampo", postalCode: "97370", addressLocality: "Kanasín", addressRegion: "Yucatán", addressCountry: "MX" }
      : undefined,
    openingHours: DATOS.horarioAtencion.valor ? "Mo-Fr 07:00-14:00" : undefined,
    sameAs: [DATOS.facebook.valor, DATOS.instagram.valor].filter(Boolean),
    knowsLanguage: ["fr", "es", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("oferta.titulo"),
      itemListElement: CICLOS.map((c) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "EducationalOccupationalProgram",
          name: `${tr(c.nombre, l)} · ${c.frances}`,
          description: tr(c.texto, l),
          provider: { "@id": idOrg },
        },
      })),
    },
  });

  const grafo: Record<string, unknown>[] = [
    escuela,
    { "@type": "WebSite", "@id": `${sitio}#sitio`, url: sitio, name: ESCUELA.nombre, inLanguage: ["es", "fr", "en"], publisher: { "@id": idOrg } },
    { "@type": "WebPage", "@id": `${url}#pagina`, url, name: t("seo.titulo"), description: t("seo.descripcion"), inLanguage: l, isPartOf: { "@id": `${sitio}#sitio` }, about: { "@id": idOrg } },
  ];

  if (faq) {
    // Solo preguntas cuya respuesta está completa
    const completas = FAQ.filter((f) => !f.dato || DATOS[f.dato].valor != null);
    grafo.push({
      "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: l,
      mainEntity: completas.map((f) => ({
        "@type": "Question", name: tr(f.p, l),
        acceptedAnswer: { "@type": "Answer", text: tr(f.r, l) + (f.dato ? ` ${DATOS[f.dato].valor}` : "") },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": grafo };
}
