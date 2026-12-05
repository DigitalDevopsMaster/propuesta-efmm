# Pendientes · Propuesta EFMM

Todo se edita en `src/i18n/datos.ts` (datos de la escuela) o `src/i18n/propuesta.ts` (propuesta comercial).
En la página, lo que **falta** se ve con recuadro punteado; lo **por confirmar** va subrayado con puntos.

## Faltan

| Dato | Dónde |
|---|---|
| Horario de clases por nivel | `DATOS.horarioClases` |
| Colegiatura mensual por nivel | `DATOS.colegiatura` |
| Inscripción y reinscripción | `DATOS.inscripcion` |
| Alumnos por grupo | `DATOS.cupo` |
| Fechas de admisión 2027-2028 | `DATOS.fechasAdmision` |
| Nombre y cargo de la dirección | `DATOS.director` |
| Validez oficial en México y homologación ante Francia | `DATOS.validez` |
| Instagram | `DATOS.instagram` |
| Enlace de Google Maps / Google Business | `DATOS.mapa` |
| Logotipo en vector | `src/componentes/Logo.astro` (hoy reconstruido con texto) |
| Fotos nuevas con autorización de las familias | `public/img/` |
| Testimonios de familias | tema Mérida |
| Noticias del ciclo 2025-2026 | `contenido.ts → NOTICIAS` |
| Aviso de privacidad | pie de página |
| Revisión de textos en francés e inglés por la escuela | `contenido.ts`, `ui.ts` |
| Monto de colegiatura en el portal de ejemplo | `Portal.astro` |

## Por confirmar (tomado del sitio anterior, junio de 2025)

Teléfonos (999 724 0277 y 999 724 9864), WhatsApp (999 573 1745), correo (Gmail), dirección en Kanasín,
horario de atención (7:00 a 14:00), estatus «Établissement partenaire AEFE» y página de Facebook.

## Propuesta comercial

| Pendiente | Dónde |
|---|---|
| Teléfono y correo en la firma | `propuesta.ts → FIRMA.contacto` |
| Precios definitivos (hoy: 8,000/600 · 14,000/850 · 21,000/1,300; redes 3,500 · 5,800 · 8,900, más IVA) | `propuesta.ts` |
| Videos de ejemplo: listos en `public/videos/` (fuentes en `~/Documents/Animator/comerciales/efmm/`) | `propuesta.ts → VIDEOS` |
| Calendario de entrega por fase | `index.astro` |
