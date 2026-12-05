/* ============================================================
   VERIFICADOR DE CONTRASTE (WCAG 2.2) · abrir con ?verificar=1
   Lee los colores ya calculados por el navegador (incluye los
   color-mix) en la raíz y dentro de cada zona, y mide cada par
   texto/fondo. Si un color de marca cambia y algo baja del
   mínimo, aparece como FALLA.
   ============================================================ */
type Par = [string, string, number, string];
const PARES: Par[] = [
  ["--color-texto", "--color-fondo", 4.5, "Texto / fondo"],
  ["--color-texto-suave", "--color-fondo", 4.5, "Texto suave / fondo"],
  ["--color-texto", "--color-fondo-alterno", 4.5, "Texto / fondo alterno"],
  ["--color-texto-suave", "--color-fondo-alterno", 4.5, "Texto suave / fondo alterno"],
  ["--color-texto", "--color-superficie", 4.5, "Texto / superficie"],
  ["--color-texto-suave", "--color-superficie", 4.5, "Texto suave / superficie"],
  ["--color-texto", "--color-superficie-alta", 4.5, "Texto / superficie alta"],
  ["--color-titulo", "--color-fondo", 4.5, "Título / fondo"],
  ["--color-acento", "--color-fondo", 4.5, "Acento / fondo"],
  ["--color-acento", "--color-superficie", 4.5, "Acento / superficie"],
  ["--color-enlace", "--color-fondo", 4.5, "Enlace / fondo"],
  ["--color-cta-texto", "--color-cta-fondo", 4.5, "Botón principal"],
  ["--color-sec-texto", "--color-fondo", 4.5, "Botón secundario"],
  ["--color-chip-texto", "--color-chip", 4.5, "Opción elegida"],
  ["--color-acento-2", "--color-fondo", 4.5, "Acento 2 / fondo"],
  ["--color-acento-2", "--color-superficie", 4.5, "Acento 2 / superficie"],
  ["--color-acento-3", "--color-fondo", 4.5, "Acento 3 / fondo"],
  ["--color-pendiente", "--color-fondo", 3, "Recuadro pendiente"],
  ["--color-borde", "--color-fondo", 3, "Borde de campos"],
  ["--color-foco", "--color-fondo", 3, "Indicador de foco"],
];
const ZONAS: [string, Par[]][] = [
  ["raíz", PARES],
  [".zona-invertida", PARES.filter((p) => !p[0].includes("chip") && !p[0].includes("acento-") && !p[0].includes("cta"))],
  [".zona-banda", [["--color-texto", "--color-fondo", 4.5, "Texto / banda"], ["--color-texto-suave", "--color-fondo", 4.5, "Texto suave / banda"], ["--banda-tarjeta-texto", "--banda-tarjeta", 4.5, "Tarjeta en banda"], ["--color-foco", "--color-fondo", 3, "Foco / banda"]]],
];

function rgb(el: Element, v: string): number[] {
  const s = document.createElement("span"); s.style.color = `var(${v})`; el.appendChild(s);
  const c = getComputedStyle(s).color; s.remove();
  const n = (c.match(/[\d.]+/g) ?? []).map(Number);
  return c.startsWith("color(srgb") ? n.slice(0, 3).map((x) => x * 255) : n.slice(0, 3);
}
const lum = (c: number[]) => {
  const [r, g, b] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: number[], b: number[]) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

const lineas: string[] = []; let fallas = 0;
for (const [sel, pares] of ZONAS) {
  const el = sel === "raíz" ? document.body : document.querySelector(sel);
  if (!el) continue;
  lineas.push(`— ${sel}`);
  for (const [a, b, min, txt] of pares) {
    const r = ratio(rgb(el, a), rgb(el, b)); const ok = r >= min; if (!ok) fallas++;
    lineas.push(`${ok ? "OK   " : "FALLA"} ${r.toFixed(2).padStart(5)} (mín ${min})  ${txt}`);
  }
}
const pre = document.createElement("pre");
pre.id = "resultado-contraste"; pre.dataset.fallas = String(fallas);
pre.textContent = `CONTRASTE · modo ${document.documentElement.dataset.modo} · fallas: ${fallas}\n` + lineas.join("\n");
pre.style.cssText = "position:fixed;right:1rem;bottom:1rem;z-index:999;max-height:80vh;overflow:auto;padding:1rem;font:12px/1.5 monospace;background:Canvas;color:CanvasText;border:2px solid CanvasText";
document.body.appendChild(pre);

export {};
