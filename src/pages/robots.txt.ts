import type { APIRoute } from "astro";

/* Propuesta: no indexar nada. Sitio final (INDEXAR=1): permitir y declarar sitemap. */
export const GET: APIRoute = ({ site }) => {
  const indexar = process.env.INDEXAR === "1";
  const mapa = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, "/")}sitemap-index.xml`, site).href;
  const cuerpo = indexar
    ? `User-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(cuerpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
