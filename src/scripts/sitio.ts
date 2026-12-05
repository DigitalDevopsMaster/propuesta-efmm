/* ============================================================
   COMPORTAMIENTO COMPARTIDO. Todo es mejora progresiva: sin JS
   el sitio se lee completo, con idioma por URL y menú abierto.
   ============================================================ */
const raiz = document.documentElement;
const todos = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const guardar = (k: string, v: string) => { try { localStorage.setItem("efmm." + k, v); } catch {} };

/* ---------- Aviso accesible (role=status) ---------- */
const caja = document.querySelector<HTMLElement>("[data-aviso]");
let reloj: number | undefined;
export function avisar(m: string) {
  if (!caja || !m) return;
  caja.textContent = m; caja.hidden = false;
  clearTimeout(reloj); reloj = window.setTimeout(() => (caja.hidden = true), 5000);
}

/* ---------- Modo claro / oscuro / contraste ---------- */
const marcarModo = (m: string) => todos("button[data-modo]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modo === m)));
marcarModo(raiz.dataset.modo ?? "claro");
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>("button[data-modo]");
  if (!b) return;
  const m = b.dataset.modo!;
  raiz.dataset.modo = m; guardar("modo", m); marcarModo(m); avisar(b.title);
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  try { if (localStorage.getItem("efmm.modo")) return; } catch {}
  raiz.dataset.modo = e.matches ? "oscuro" : "claro"; marcarModo(raiz.dataset.modo);
});

/* ---------- Plan de la propuesta ---------- */
const resumenes = (window as unknown as { __PLANES?: Record<string, string> }).__PLANES ?? {};
function ponerPlan(p: string, anunciar = false) {
  raiz.dataset.plan = p; guardar("plan", p);
  todos("[data-plan-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.planBtn === p)));
  todos("[data-plan-resumen]").forEach((el) => (el.textContent = resumenes[p] ?? ""));
  if (anunciar) avisar(resumenes[p]?.split(":")[0] ?? "");
}
ponerPlan(raiz.dataset.plan ?? "3");
document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest<HTMLElement>("[data-plan-btn]");
  if (b) ponerPlan(b.dataset.planBtn!, true);
});

/* ---------- Menú móvil ---------- */
const cab = document.querySelector<HTMLElement>("[data-cabecera]");
const btnMenu = document.querySelector<HTMLButtonElement>("[data-menu]");
const cerrarMenu = (foco = false) => {
  cab?.classList.remove("abierta"); btnMenu?.setAttribute("aria-expanded", "false");
  if (foco) btnMenu?.focus();
};
btnMenu?.addEventListener("click", () => {
  const abierto = btnMenu.getAttribute("aria-expanded") === "true";
  btnMenu.setAttribute("aria-expanded", String(!abierto));
  cab?.classList.toggle("abierta", !abierto);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && cab?.classList.contains("abierta")) cerrarMenu(true); });
todos(".cabecera__nav a, .cabecera__cta").forEach((a) => a.addEventListener("click", () => cerrarMenu()));
if (cab?.classList.contains("cabecera--fija")) {
  const s = document.createElement("div"); s.style.cssText = "position:absolute;top:0;height:1px;width:1px";
  document.body.prepend(s);
  new IntersectionObserver(([x]) => cab.classList.toggle("con-scroll", !x.isIntersecting)).observe(s);
}

/* ---------- Diálogos y demostraciones ---------- */
document.addEventListener("click", (e) => {
  const el = e.target as Element;
  const d = el.closest<HTMLElement>("[data-abrir-dialogo]");
  if (d) document.querySelector<HTMLDialogElement>("#" + d.dataset.abrirDialogo)?.showModal();
  const demo = el.closest<HTMLElement>("[data-demo]");
  if (demo) { e.preventDefault(); avisar(demo.dataset.demo!); }
});

/* ---------- Agenda de visita (Plan 2+) y envío de demostración ---------- */
todos<HTMLFormElement>("[data-form-visita]").forEach((f) => {
  const elegir = (sel: string) => f.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>(sel);
    if (!b || b.disabled) return;
    todos(sel, f).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  });
  elegir("[data-dia]"); elegir("[data-hora]");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const boton = (e as SubmitEvent).submitter as HTMLElement | null;
    if (raiz.dataset.plan !== "1" && boton?.dataset.requiereCita) {
      const listo = f.querySelector('[data-dia][aria-pressed="true"]') && f.querySelector('[data-hora][aria-pressed="true"]');
      if (!listo) { avisar(boton.dataset.requiereCita); return; }
    }
    avisar(boton?.dataset.demoMsg ?? "");
  });
});

/* ---------- Pestañas accesibles (patrón WAI-ARIA) ---------- */
todos("[role=tablist]").forEach((lista) => {
  const tabs = todos<HTMLButtonElement>("[role=tab]", lista);
  const activar = (t: HTMLButtonElement, foco = false) => {
    tabs.forEach((x) => {
      const sel = x === t;
      x.setAttribute("aria-selected", String(sel)); x.tabIndex = sel ? 0 : -1;
      const panel = document.getElementById(x.getAttribute("aria-controls")!);
      if (panel) panel.hidden = !sel;
    });
    if (foco) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => activar(t));
    t.addEventListener("keydown", (e) => {
      const n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (e.key === "Home") { e.preventDefault(); activar(tabs[0], true); }
      else if (e.key === "End") { e.preventDefault(); activar(tabs[tabs.length - 1], true); }
      else if (n) { e.preventDefault(); activar(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
});

/* ---------- Verificador de contraste (?verificar=1) ---------- */
if (/[?&]verificar=1/.test(location.search)) import("./verificar-contraste");
