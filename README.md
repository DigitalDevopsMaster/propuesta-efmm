# Propuesta digital · Escuela Franco-Mexicana de Mérida

Propuesta comercial y tres maquetas del nuevo sitio de la EFMM (www.escuelafrancomid.com), cuyo dominio venció y fue borrado del registro en 2025.

| Ruta | Qué es |
|---|---|
| `/` | Propuesta: diagnóstico, planes y precios, redes sociales con video IA, maquetas, tecnología, fases. |
| `/{republique,cahier,merida}/{es,fr,en}/` | Maqueta del sitio (inicio completo) por tema e idioma. |
| `/{tema}/{idioma}/portal/` | Portal de familias (Plan 3), con datos de ejemplo. |

En cada maqueta, la banda negra superior cambia **tema** y **plan** (1 Presencia · 2 Admisiones · 3 Comunidad) y muestra los **pendientes**. También se puede abrir con `?plan=1|2|3` y `?modo=claro|oscuro|contraste`.

## Temas

1. **République**: institucional; negro, blanco y las franjas del logotipo. Tabla de equivalencias de grados entre Francia y México.
2. **Cahier**: cuaderno escolar francés (renglones Seyès, notas a mano, separadores). En modo oscuro es un pizarrón.
3. **Mérida**: editorial y bicultural (Fraunces, fotografía grande, calendario Francia y México, historia).

## Stack

- **Astro 7**, salida estática: HTML prerenderado, una URL por idioma con hreflang, JSON-LD (`School`, `FAQPage`) y casi sin JavaScript.
- **CSS propio en capas**, sin Tailwind: `marca.css` (único archivo con hexadecimales) → `semantico.css` (modos y temas con `color-mix`) → `base.css` → estilos acotados de cada tema.
- Fuentes alojadas en el mismo dominio: Archivo, Fraunces y Caveat (`@fontsource-variable`).
- Node **22.23.5** (`.tool-versions`, asdf).
- Sitio final (planes 2 y 3): mismo proyecto con salida de servidor de Astro y adaptador de Node, más una base de datos para la agenda, el prerregistro y el portal.

```bash
npm install
npm run dev      # http://localhost:4321/propuesta-efmm/
npm run build
npm run check
```

## Fuente única

| Archivo | Contiene |
|---|---|
| `src/i18n/datos.ts` | Datos de la escuela. `null` = falta; `porConfirmar` = tomado del sitio anterior. |
| `src/i18n/contenido.ts` | Pilares, ciclos, admisiones, equipo, noticias, calendario, FAQ y portal (ES/FR/EN). |
| `src/i18n/ui.ts` | Textos de interfaz y SEO. |
| `src/i18n/propuesta.ts` | Planes, funciones, precios, redes, videos de ejemplo y firma. |
| `public/videos/` | Los 4 videos de muestra (MP4 + póster WebP), copiados de `videos/salida/`. |

## Reglas

- Ninguna foto en la que se pueda reconocer a un menor. Solo instalaciones, adultos y retratos del equipo publicados en el sitio anterior.
- Contraste WCAG 2.2 AA verificado con `?verificar=1` en los 3 modos (0 fallas en todos los temas).
- Propuesta con `noindex`. Sitio final: `SITIO=https://www.escuelafrancomid.com BASE=/ INDEXAR=1 npm run build`.
