// Homepage interactions: mobile menu, city tabs with «today», mobile call bar, city deep links.
// Everything works with the keyboard; without JS the content is fully visible (tabs fall back to a list).

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const menu = document.getElementById("mobile-menu");
if (toggle && menu) {
  const setOpen = (open: boolean, focusBack = false) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.documentElement.classList.toggle("menu-open", open);
    if (open) menu.querySelector<HTMLElement>("a")?.focus();
    else if (focusBack) toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) setOpen(false, true);
  });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
}

/* ---------- City tabs ---------- */
const root = document.querySelector<HTMLElement>("[data-centers]");
const tablist = root?.querySelector<HTMLElement>("[role=tablist]");
const tabs = root ? Array.from(root.querySelectorAll<HTMLButtonElement>("[role=tab]")) : [];
const panels = root ? Array.from(root.querySelectorAll<HTMLElement>("[data-panel]")) : [];
const indicator = root?.querySelector<HTMLElement>(".tabs__indicator");

function moveIndicator(tab: HTMLElement) {
  if (!indicator || !tablist) return;
  const x = tab.offsetLeft;
  const w = tab.offsetWidth;
  indicator.style.transform = `translateX(${x}px) scaleX(${w / 100})`;
}

function selectCity(city: string, focus = false) {
  tabs.forEach((t) => {
    const on = t.dataset.city === city;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on) {
      moveIndicator(t);
      if (focus) t.focus();
    }
  });
  panels.forEach((p) => {
    const on = p.dataset.panel === city;
    p.hidden = !on;
    if (on && !reduce.matches) {
      p.classList.remove("is-entering");
      void p.offsetWidth; // restart the enter transition
      p.classList.add("is-entering");
    }
  });
}

if (root && tablist && tabs.length) {
  tablist.hidden = false;
  root.classList.add("is-tabbed");
  selectCity("lviv");
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectCity(t.dataset.city!));
    t.addEventListener("keydown", (e) => {
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); selectCity(tabs[n].dataset.city!, true); }
    });
  });
  const current = () => tabs.find((t) => t.getAttribute("aria-selected") === "true");
  window.addEventListener("resize", () => { const c = current(); if (c) moveIndicator(c); });
  document.fonts?.ready.then(() => { const c = current(); if (c) moveIndicator(c); });
  requestAnimationFrame(() => indicator?.classList.add("is-ready"));
}

// Links that open a city: hero city list, «Обрати центр», footer addresses.
document.querySelectorAll<HTMLAnchorElement>("[data-city-link]").forEach((a) => {
  a.addEventListener("click", () => { if (tabs.length) selectCity(a.dataset.cityLink!); });
});

/* ---------- «Today» in the hours tables (Kyiv time) ---------- */
try {
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Kyiv", weekday: "short" }).format(new Date());
  const idx = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(wd);
  if (idx >= 0) document.querySelectorAll(`.hours tr[data-day="${idx}"]`).forEach((tr) => tr.classList.add("is-today"));
} catch { /* old browsers: plain table */ }

/* ---------- Mobile call bar ---------- */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }).observe(contacts);
}
