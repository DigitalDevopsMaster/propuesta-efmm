# Brief · Videos de ejemplo para la propuesta EFMM

Encargo para producir los 4 videos de muestra que la propuesta anuncia como «Ejemplos en producción»
(sección «Redes sociales con video hecho con IA» en https://digitaldevopsmaster.github.io/propuesta-efmm/#redes).
Son muestras para vender el servicio a la Escuela Franco-Mexicana de Mérida (EFMM): todavía no son clientes.

## Reglas (no negociables)

- **Ningún menor real.** No usar fotos ni rasgos de alumnos. Los niños, si aparecen, son ilustración o animación claramente no fotográfica.
- **Presentadora ficticia.** No imitar a ninguna maestra o maestro real del equipo (Fanny, Charlène, Céline, Léo) ni al director.
- No afirmar datos que no tenemos: colegiaturas, fechas, validez SEP, cupos. En la llamada final, solo «Agenda tu visita» (sin teléfono real; poner `[WHATSAPP]` como texto o dejarlo fuera).
- Marca: negro `#0B0B0C`, blanco, franjas del logotipo azul `#14137A`, rojo `#D01519` y verde `#0F714B`; marfil `#F7F2E8` de apoyo. Tipografía Archivo (títulos) y Caveat (notas a mano). Logotipo: «EFMM» en negro muy grueso + tres franjas verticales (ver `public/og/es.jpg`, `public/favicon.svg`).
- Fotos utilizables (sin menores): `public/img/edificio-1600.webp`, `patio-1200.webp`, `museo-900.webp`, `navidad-900.webp`.

## Formato de entrega

- Vertical 9:16, 1080×1920, H.264 MP4, 30 fps, subtítulos quemados. El video largo también en 16:9 (1920×1080).
- Guardar en `videos/salida/` con nombre `01-que-es-escuela-francesa.mp4`, etc., y un póster `*.webp` (primer cuadro limpio) de cada uno.
- Al terminar, avisar a la sesión `isaac-21` para que los integre en la propuesta (hoy son marcos punteados en `src/pages/index.astro`, datos en `src/i18n/propuesta.ts → VIDEOS`).

## Los 4 videos

### 1 · ¿Qué es una escuela francesa? — 60 s, voz en español, subtítulos en francés
Presentadora con IA en un salón luminoso (genérico, sin niños). Guion:
1. (0–6 s) «¿Sabías que en Mérida hay una escuela con el mismo programa que en Francia?»
2. (6–20 s) «En la Escuela Franco-Mexicana de Mérida las clases son en francés, con español e inglés, de preescolar a preparatoria.»
3. (20–38 s) Gráfico animado de equivalencias: Maternelle → preescolar · CP–CM2 → primaria · Collège → secundaria · Lycée → preparatoria.
4. (38–50 s) «Al terminar, presentan el Brevet y el Baccalauréat, diplomas reconocidos en Europa y América.»
5. (50–60 s) «¿No hablan francés en casa? No pasa nada: hay curso de inducción en verano. Agenda tu visita.» + logotipo.

### 2 · Le mot du jour — 15 s (primer capítulo de una serie)
Palabra: **le cartable** (la mochila). Ilustración de una mochila escolar estilo cuaderno (fondo marfil con renglones Seyès, letra Caveat).
«Le cartable» → pronunciación /lə kaʁ.tabl/ con voz francesa → «= la mochila» → «Le mot du jour · EFMM».

### 3 · Dos culturas, un calendario — 20 s
**2 de febrero**: pantalla dividida. Izquierda «Chandeleur» (crepas, Francia); derecha «Día de la Candelaria» (tamales, México). Ilustración animada, sin personas reales.
Cierre: «Aquí celebramos las dos. · Ici, on fête les deux.» + logotipo.

### 4 · Inscripciones abiertas — 15 s (teaser de campaña)
Cuatro pasos que aparecen como casillas marcadas a mano: Visita · Entrevista · Evaluación · Bienvenida.
Texto: «Admisiones 2027-2028 · De preescolar a preparatoria · Agenda tu visita». Fondo con la foto `edificio-1600.webp` y velo oscuro.
