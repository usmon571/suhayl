// Colour themes. Loaded in <head>, so that the page never flashes in the wrong colours. The colours are in styles.css.
const THEMES = { yashil: ["Yashil", "#0f4a37", "#f3f8f5"], tun: ["Yashil tun", "#0f1713", "#27805a"], feruza: ["Feruza", "#0b4a57", "#f1f8f9"], sahro: ["Sahro", "#5b3420", "#faf5ee"], moviy: ["Moviy", "#14203f", "#f3f5fa"] };
const themeNow = () => { try { const t = JSON.parse(localStorage.getItem("suhayl.theme")); return Object.hasOwn(THEMES, t) ? t : "yashil"; } catch { return "yashil"; } };
function applyTheme(name) {
  document.documentElement.dataset.theme = name;
  document.querySelector("meta[name=theme-color]")?.setAttribute("content", THEMES[name][1]);
  document.querySelectorAll("[name=theme]").forEach(r => r.checked = r.value === name);
}
applyTheme(themeNow());
document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector("#theme"); if (!box) return;
  box.innerHTML = `<summary aria-label="Sayt dizayni" title="Sayt dizayni"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></summary>
    <fieldset><legend>Sayt dizayni</legend>${Object.entries(THEMES).map(([k, [title, a, b]]) => `<label><input type="radio" name="theme" value="${k}"><i style="background:linear-gradient(135deg, ${a} 50%, ${b} 50%)"></i>${title}</label>`).join("")}</fieldset>`;
  applyTheme(themeNow());
  box.addEventListener("change", e => { try { localStorage.setItem("suhayl.theme", JSON.stringify(e.target.value)); } catch {} applyTheme(e.target.value); });
  document.addEventListener("click", e => { if (!box.contains(e.target)) box.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && box.open) { box.open = false; box.querySelector("summary").focus(); } });
});
// Another open tab changed the theme
addEventListener("storage", e => { if (e.key === "suhayl.theme") applyTheme(themeNow()); });
