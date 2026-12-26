// Colour themes and night mode. Loaded in <head>, so that the page never flashes in the wrong colours. The colours are in styles.css.
const THEMES = { yashil: ["Yashil", "#17614a"], feruza: ["Feruza", "#1f7583"], moviy: ["Moviy", "#33477a"], binafsha: ["Binafsha", "#6a4a9c"], anor: ["Anor", "#a03a50"], sahro: ["Sahro", "#8a5535"] };
const saved = k => { try { return JSON.parse(localStorage.getItem("suhayl." + k)); } catch { return null; } };
const keep = (k, v) => { try { localStorage.setItem("suhayl." + k, JSON.stringify(v)); } catch {} window.syncSoon?.(k); };
const themeNow = () => Object.hasOwn(THEMES, saved("theme")) ? saved("theme") : "yashil";
// "tun" was a theme of its own before night mode worked with every colour
const modeNow = () => (saved("mode") ?? (saved("theme") === "tun" ? "dark" : "light")) === "dark" ? "dark" : "light";
function applyTheme() {
  const root = document.documentElement, dark = modeNow() === "dark";
  root.dataset.theme = themeNow(); root.dataset.mode = modeNow(); root.dataset.side = saved("side") === "mini" ? "mini" : "full";
  document.querySelectorAll("[name=theme]").forEach(r => r.checked = r.value === themeNow());
  document.querySelectorAll("[name=mode]").forEach(r => r.checked = r.value === modeNow());
  document.querySelectorAll(".daynight").forEach(b => b.setAttribute("aria-checked", dark));
  const bar = getComputedStyle(root).getPropertyValue(document.body?.dataset.page === "home" ? "--s1" : "--card").trim();
  if (bar) document.querySelector("meta[name=theme-color]")?.setAttribute("content", bar);
}
applyTheme();
document.addEventListener("click", e => { if (e.target.closest(".daynight")) { keep("mode", modeNow() === "dark" ? "light" : "dark"); applyTheme(); } });
document.addEventListener("change", e => { if (["theme", "mode"].includes(e.target.name)) { keep(e.target.name, e.target.value); applyTheme(); } });
// Another open tab changed the colours
addEventListener("storage", e => { if (["suhayl.theme", "suhayl.mode", "suhayl.side"].includes(e.key)) applyTheme(); });
