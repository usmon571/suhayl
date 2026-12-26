// The frame around every page: side menu, header with the account menu, short messages, and the settings page (#/settings).
// The profile lives in this browser, like the rest of the progress; account.js shares it between devices. Loaded before app.js.
const ICONS = {
  home: `<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>`,
  target: `<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>`,
  exam: `<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>`,
  book: `<path d="M12 7v13M3 18a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`,
  cap: `<path d="M12 4 1.5 9.5 12 15l10.5-5.5zM5.5 11.8V17c1.6 1.6 3.9 2.5 6.5 2.5s4.9-.9 6.5-2.5v-5.2M22.5 9.5V15"/>`,
  words: `<path d="m16 6 4 14M12 6v14M8 8v12M4 4v16"/>`,
  wrong: `<path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-11zM14 2.5v6h6M9.5 12.5l5 5M14.5 12.5l-5 5"/>`,
  pen: `<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>`,
  mic: `<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4"/>`,
  gear: `<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>`,
  leave: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 16.5l4.5-4.5L16 7.5M20.5 12H9"/>`,
  enter: `<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 16.5l4.5-4.5L10 7.5M14.5 12H3"/>`,
  user: `<circle cx="12" cy="8" r="4.5"/><path d="M4 21a8 8 0 0 1 16 0"/>`,
  headphones: `<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>`,
  grammar: `<path d="M4 7V4h16v3M9 20h6M12 4v16"/>`,
  calendar: `<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/>`,
  chart: `<path d="M3 3v18h18M8 17v-5M13 17V7M18 17v-8"/>`,
  palette: `<path d="M12 21.5a9.5 9.5 0 1 1 9.5-9.5c0 2.4-2 3.4-3.6 3.4H16a2 2 0 0 0-1.5 3.2c.9 1.1.3 2.9-2.5 2.9z"/><path d="M7.5 12.5h.01M9.5 8h.01M14.5 8h.01"/>`,
  device: `<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
  moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/>`,
  note: `<circle cx="8" cy="18" r="3.5"/><path d="M11.5 18V2.5l6.5 4"/>`,
  quiet: `<path d="M11 5 6 9H3v6h3l5 4zM16 9.5a4 4 0 0 1 0 5"/>`,
  loud: `<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>`,
  play: `<path fill="currentColor" d="M7.5 5v14L19 12z"/>`,
  pause: `<path stroke-width="3" d="M8.5 6v12M15.5 6v12"/>`,
  grip: `<path stroke-width="3" d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>`,
  panel: `<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M9.5 3.5v17"/>`,
  menu: `<path d="M4 6.5h16M4 12h16M4 17.5h16"/>`,
  x: `<path d="M18 6 6 18M6 6l12 12"/>`,
  down: `<path d="m6 9 6 6 6-6"/>`, right: `<path d="m9 6 6 6-6 6"/>`,
  check: `<path d="m5 12.5 4.5 4.5L19 7.5"/>`,
  eyeoff: `<path d="M10.7 5.1A10 10 0 0 1 22 12a13 13 0 0 1-2 2.9M6.6 6.6A13 13 0 0 0 2 12a10 10 0 0 0 15.4 5.4M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>`,
  download: `<path d="M12 3v12m-5-5 5 5 5-5M4 20.5h16"/>`, upload: `<path d="M12 15V3m-5 5 5-5 5 5M4 20.5h16"/>`
};
const icon = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const tile = n => `<span class="tile">${icon(n)}</span>`;
const daynight = () => `<button class="daynight" role="switch" aria-label="Tungi rejim" title="Tungi rejim">${icon("sun")}${icon("moon")}</button>`;

/* ---------- Profile ---------- */
const profile = () => ({ name: "", since: null, ...store.get("profile", {}) });
const firstLetter = n => (n.trim().match(/^(sh|ch|[og][‘'ʻ`’]|.)/iu) || [""])[0];
const face = (cls = "") => { const l = firstLetter(profile().name); return `<span class="face ${cls}" aria-hidden="true">${l ? esc(l[0].toUpperCase() + l.slice(1)) : STAR}</span>`; };
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const dayName = (d, year = true) => { const t = new Date(d * 864e5); return `${year ? `${t.getUTCFullYear()}-yil ` : ""}${t.getUTCDate()}-${MONTHS[t.getUTCMonth()]}`; };
const examDay = () => { const t = Date.parse(store.get("plan", {}).date); return Number.isFinite(t) ? Math.round(t / 864e5) : null; };
const activeDays = () => Object.entries(store.get("log", {})).filter(([, x]) => x.length).map(([d]) => +d);
const wordsKnown = () => Object.values(store.get("srs", {})).filter(x => x.box >= 3).length;

// Night sky over dunes, behind the panel at the top of a page
function night(n) {
  let s = 11, stars = ""; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) stars += `<circle cx="${(r() * 1200).toFixed(0)}" cy="${(r() * 215).toFixed(0)}" r="${(r() * 1.1 + .4).toFixed(1)}" opacity="${(r() * .55 + .15).toFixed(2)}"/>`;
  return `<svg class="nsky" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#fff">${stars}</g><path style="fill:var(--h5)" d="M0 262c160-46 300-60 470-28s300 38 460 4 200-26 270-12v94H0z"/><path style="fill:var(--h7)" d="M0 298c200-32 380-26 620-2s420 8 580-20v44H0z"/></svg>`;
}

/* ---------- Side menu and header ---------- */
const MENU = [
  [["#/today", "home", "Bugun"], ["#/course", "cap", "Darslik"], ["#/practice", "target", "Mashqlar"], ["#/mock", "exam", "Sinov imtihoni"], ["#/articles", "book", "Maqolalar"]],
  [["#/words", "words", "So‘zlar", "due"], ["#/mistakes", "wrong", "Xatolarim", "bad"], ["#/writing", "pen", "Yozish"], ["#/speaking", "mic", "Gapirish"]],
  [["#/settings", "gear", "Sozlamalar"]]
];
function initShell() {
  $("#side").innerHTML = `<div class="shead"><a class="brand" href="#/" aria-label="Suhayl, bosh sahifa">${STAR}<span>Suhayl</span></a><button class="ibtn small" id="fold"></button><button class="ibtn small" id="shut" aria-label="Menyuni yopish">${icon("x")}</button></div>
    <nav aria-label="Asosiy menyu">${MENU.map(g => `<ul>${g.map(([href, ic, name, n]) => `<li><a href="${href}" data-name="${name}">${icon(ic)}<span>${name}</span>${n ? `<b data-n="${n}" hidden></b>` : ""}</a></li>`).join("")}</ul>`).join("")}</nav>
    <div class="snight"><span>Tungi rejim</span>${daynight()}</div><a class="who" id="who" href="#/settings"></a>`;
  $("#burger").innerHTML = icon("menu"); $("#sun").outerHTML = daynight();
  drawFold(); applyTheme();
}
// Called by show() on every page
function drawShell(page) {
  const mine = myLevel(), body = document.body, p = profile(), name = p.name ? esc(p.name) : "Ismingizni yozing";
  if (mine && p.since === null) store.set("profile", { ...p, since: Math.min(today(), ...activeDays()) });
  $("#entry").hidden = !guest() || ["login", "signup"].includes(page); body.classList.toggle("guest", guest());
  body.classList.toggle("first", !mine); // no menu until the level is known
  body.classList.toggle("app", !!mine && page !== "home");
  body.classList.toggle("focus", page === "test" || (page === "mock" && !!mk) || (page === "place" && !!placeState())); // exercises get the whole width
  document.querySelectorAll("#side nav a").forEach(a => (location.hash + "/").startsWith(a.getAttribute("href") + "/") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const bad = mistakes().length, due = mine ? queue().length : 0;
  document.querySelectorAll("[data-n]").forEach(b => { const n = b.dataset.n === "bad" ? bad : due; b.hidden = !n; b.innerHTML = `${n}<span class="vh"> ta</span>`; });
  const chip = $("#mylevel");
  chip.hidden = !mine; chip.innerHTML = mine ? `<span>Daraja</span> ${badge(mine)}` : ""; chip.setAttribute("aria-label", `Darajangiz ${mine}. O‘zgartirish`);
  $("#who").innerHTML = `${face()}<span><strong>${name}</strong><small>${mine ? `${mine} daraja` : ""}</small></span>${icon("right")}`; $("#who").title = "Profil va sozlamalar";
  $("#account").innerHTML = `${face()}${icon("down")}`;
  $("#amenu").innerHTML = `<div class="ahead">${face()}<span><strong>${name}</strong><small>${user?.email ? esc(user.email) : mine ? `${mine} daraja` : ""}</small></span></div>
    ${guest() ? `<a href="#/login">${icon("enter")}Kirish</a><a href="#/signup">${icon("user")}Ro‘yxatdan o‘tish</a><hr>` : ""}<a href="#/settings">${icon("gear")}Profil va sozlamalar</a><a href="#/level">${icon("target")}Darajani o‘zgartirish</a>${user ? "" : `<a href="#/settings" data-part="set-data">${icon("device")}Boshqa qurilmaga ko‘chirish</a>`}<hr><a href="#/">${icon("home")}Sayt haqida</a>${user ? `<button data-u="out">${icon("leave")}Chiqish</button>` : ""}`;
  closeDrawer(false); closeAccount(false); closeNoise(); applyTheme();
}
const isMini = () => document.documentElement.dataset.side === "mini";
function drawFold() {
  const b = $("#fold"), label = isMini() ? "Menyuni yoyish" : "Menyuni yig‘ish";
  b.innerHTML = icon("panel"); b.setAttribute("aria-label", label); b.title = label;
  document.querySelectorAll("#side nav a").forEach(a => a.title = isMini() ? a.dataset.name : "");
}
function openDrawer() { document.body.classList.add("drawer"); [app, $(".top")].forEach(x => x.inert = true); $("#burger").setAttribute("aria-expanded", true); ($("#side nav [aria-current]") || $("#side nav a")).focus({ preventScroll: true }); }
function closeDrawer(back = true) { if (!document.body.classList.contains("drawer")) return; document.body.classList.remove("drawer"); [app, $(".top")].forEach(x => x.inert = false); $("#burger").setAttribute("aria-expanded", false); if (back) $("#burger").focus(); }
function closeAccount(back = true) { const m = $("#amenu"); if (m.hidden) return; m.hidden = true; $("#account").setAttribute("aria-expanded", false); if (back) $("#account").focus(); }
let part = null; // the settings card to open first
document.addEventListener("click", e => {
  const b = e.target.closest("button, a"), id = b?.id;
  if (id === "burger") return openDrawer();
  if (id === "veil" || id === "shut") return closeDrawer();
  if (id === "fold") { keep("side", isMini() ? "full" : "mini"); applyTheme(); drawFold(); return; }
  if (id === "account") { const m = $("#amenu"); if (!m.hidden) return closeAccount(); m.hidden = false; b.setAttribute("aria-expanded", true); return; }
  if (b?.dataset.part) { part = b.dataset.part; if (location.hash === "#/settings") { e.preventDefault(); closeAccount(false); showPart(); } }
  if (b && b.getAttribute("href") === location.hash && e.target.closest("#side, #amenu")) { closeDrawer(false); closeAccount(false); } // already on this page
  if (!e.target.closest("#amenu")) closeAccount(false);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeAccount(); } });
document.addEventListener("focusin", e => { if (!e.target.closest("#amenu, #account")) closeAccount(false); });
matchMedia("(min-width: 1024px)").addEventListener("change", () => closeDrawer(false));

/* ---------- Short messages ---------- */
let toastTimer = null, toastDo = null;
function toast(text, action, run) {
  const t = $("#toast"); clearTimeout(toastTimer); toastDo = run || null;
  t.innerHTML = `<span>${text}</span>${action ? `<button id="undo">${action}</button>` : ""}`; t.classList.add("on");
  toastTimer = setTimeout(() => { t.classList.remove("on"); t.innerHTML = ""; }, action ? 8000 : 3500);
}
document.addEventListener("click", e => { if (e.target.closest("#undo")) { const run = toastDo; $("#toast").classList.remove("on"); $("#toast").innerHTML = ""; run?.(); } });

/* ---------- Settings ---------- */
const SAMPLE = "العِلْمُ نُورٌ";
const card = (id, ic, title, note, body) => `<section class="panel" id="${id}" tabindex="-1"><header>${tile(ic)}<div><h2>${title}</h2>${note ? `<p>${note}</p>` : ""}</div></header>${body}</section>`;
const choice = (name, value, on, title, note = "") => `<label class="choice"><input type="radio" name="${name}" value="${value}" ${on ? "checked" : ""}><span><b>${title}</b>${note ? `<small>${note}</small>` : ""}</span>${icon("check")}</label>`;
const toggle = (attrs, on, title, note) => `<label class="toggle"><span><b>${title}</b><small>${note}</small></span><input type="checkbox" role="switch" ${attrs} ${on ? "checked" : ""}></label>`;
function mockBars() {
  const last = store.get("mockres", []);
  if (!last.length) return `<p>Hali topshirmagansiz. Sinov natijasi qaysi bo‘limga ko‘proq vaqt kerakligini ko‘rsatadi.</p><a class="btn light" href="#/mock">Sinov imtihonini ochish</a>`;
  return Object.entries(SECTIONS).map(([k, s]) => { const r = last.filter(x => x.section === k).pop();
    return `<div class="mbar"><span>${s.title}</span><b>${r ? `${r.n} / 35` : "topshirilmagan"}</b><i><u style="width:${r ? r.n / 35 * 100 : 0}%"></u>${[10, 18, 28].map((n, i) => `<s style="left:${n / 35 * 100}%" title="${LV[i]}"></s>`).join("")}</i>${r ? `<small>Taxminan ${bandOf(r.n)}</small>` : ""}</div>`; }).join("");
}
function settingsPage() {
  const p = profile(), plan = store.get("plan", {}), r = readerPrefs(), mine = myLevel(), n = mistakes().length, days = activeDays().length, res = store.get("placeres", null);
  const facts = [[Object.keys(store.get("solved", {})).length, "mashq ishlangan"], [wordsKnown(), "so‘z o‘rganilgan"], [store.get("read", []).length, "maqola o‘qilgan"], [days, "kun shug‘ullangan"]];
  show(`<div class="wrap settings"><section class="phero">${night(80)}
      <div class="pwho">${face("big")}<div><h1>${p.name ? esc(p.name) : "Profilingiz"}</h1><p class="tags"><a href="#/level">${mine} daraja</a>${p.since !== null ? `<span>${dayName(p.since)}dan beri</span>` : ""}</p></div></div>
      <dl class="pfacts">${facts.map(([v, t]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <div class="pmock"><h2>Sinov imtihoni</h2>${mockBars()}</div></section>
    <div class="cols"><div>
      ${card("set-profile", "user", "Profil", user ? "Ism va reja akkauntingizda saqlanadi." : "Ism va reja shu qurilmada saqlanadi, hech kimga yuborilmaydi.", `<form class="fields" id="profile">
        <label class="wide">Ismingiz<input name="name" maxlength="40" autocomplete="given-name" value="${esc(p.name)}"></label>
        <label>Imtihon sanasi<input type="date" name="date" value="${plan.date || ""}"></label>
        <label>Qachon shug‘ullanasiz?<select name="when"><option value="">Tanlang</option>${Object.entries(WHEN).map(([k, v]) => `<option value="${k}" ${plan.when === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <p class="wide">Aniq vaqt belgilang: «qachondir» degan reja odatda bajarilmaydi.</p><button class="btn">Saqlash</button></form>`)}
      ${card("set-look", "palette", "Ko‘rinish", "Rang butun saytda darhol o‘zgaradi.", `<fieldset class="two"><legend>Rejim</legend>${choice("mode", "light", modeNow() === "light", `${icon("sun")}Kunduzgi`)}${choice("mode", "dark", modeNow() === "dark", `${icon("moon")}Tungi`)}</fieldset>
        <fieldset class="swatches"><legend>Asosiy rang</legend>${Object.entries(THEMES).map(([k, [title, c]]) => `<label><input type="radio" name="theme" value="${k}" ${k === themeNow() ? "checked" : ""}><i style="--c:${c}">${icon("check")}</i>${title}</label>`).join("")}</fieldset>`)}
      ${card("set-read", "book", "O‘qish va mashqlar", "", `<fieldset class="two"><legend>O‘qish va tinglash mashqlari qanday ochilsin?</legend>${choice("help", "1", store.get("help", true), "Yordam bilan", "Harakatlar va lug‘at bor, vaqt cheklanmagan")}${choice("help", "", !store.get("help", true), "Imtihondagidek", "Harakatsiz matn, lug‘atsiz, vaqt bilan")}</fieldset>
        <fieldset class="sizes5"><legend>Maqolada arabcha harf o‘lchami</legend><p class="ar" lang="ar" dir="rtl" id="sample" style="font-size:${SIZES[r.size]}rem">${r.harakat ? SAMPLE : strip(SAMPLE)}</p>
          <span class="nrange"><span class="ar" aria-hidden="true">أ</span><input type="range" min="0" max="${SIZES.length - 1}" value="${r.size}" id="rsize" style="--v:${r.size / (SIZES.length - 1) * 100}%" aria-label="Harf o‘lchami"><span class="ar large" aria-hidden="true">أ</span></span></fieldset>
        ${toggle('data-reader="harakat"', r.harakat, "Harakatlar", "Maqolalarda qisqa unlilar belgisi ko‘rinadi")}${toggle('data-reader="uz"', r.uz, "Tarjima ochiq tursin", "Har xatboshi ostida o‘zbekcha tarjima chiqadi")}`)}
      ${card("set-noise", "note", "Brown noise", `<span class="nstate"></span>`, `<div class="nline">${noiseButton()}${noiseRange()}</div>${toggle('data-noise="show"', noiseShown(), "Ovoz panelini ko‘rsatish", "Kompyuterda suriladigan panel, telefonda yuqoridagi nota tugmasi")}<p class="hint">Arabcha yozuv yangraganda yoki ovozingiz yozilayotganda o‘zi jim bo‘ladi.</p>`)}
    </div><div>
      ${accountCard()}
      ${card("set-level", "target", `${mine} daraja`, ALL_LEVELS[mine].name, `<p>${ALL_LEVELS[mine].can}</p>${res ? `<p class="hint">Oxirgi test: <b>${placeName(res)}</b>, ${dayName(res.day)}</p>` : ""}<div class="stack"><a class="btn ghost" href="#/level">Darajani o‘zgartirish</a><a class="btn ghost" href="#/place">${placeState() ? "Daraja testini davom ettirish" : res ? "Testni qayta topshirish" : "Daraja testidan o‘tish"}</a></div>`)}
      <section class="panel"><h2 class="ptitle">Tezkor o‘tish</h2><div class="list flat">${[["#/today", "home", "Bugungi reja", "To‘rtta qisqa mashq"], ["#/mistakes", "wrong", "Xatolarim", n ? `${n} ta savol takrorlashni kutyapti` : "Hozircha xato yo‘q"], ["#/mock", "exam", "Sinov imtihoni", "Tinglash va o‘qish, 35 tadan"]].map(([h, i, t, s]) => `<a class="row" href="${h}">${tile(i)}<span><strong>${t}</strong><small>${s}</small></span>${icon("right")}</a>`).join("")}</div></section>
      ${card("set-data", "device", user ? "Natijalar nusxasi" : "Boshqa qurilmaga ko‘chirish", "", `<p>${user ? "Natijalaringiz akkauntda turibdi. Xohlasangiz, nusxasini faylga saqlab qo‘ying." : "So‘zlar, xatolar va yozgan matnlaringiz faqat shu brauzerda turadi. Faylga yuklab oling, keyin boshqa qurilmada oching."}</p>
        <div class="stack backup"><button class="btn ghost" data-m="export">${icon("download")}Faylga yuklab olish</button><label class="btn ghost">${icon("upload")}Fayldan tiklash<input class="vh" type="file" id="import" accept=".json,application/json"></label></div>`)}
    </div></div></div>`, "settings");
  drawNoise(); if (part) requestAnimationFrame(showPart);
}
function showPart() { const x = document.getElementById(part); part = null; if (x) { x.scrollIntoView(); x.focus({ preventScroll: true }); } }
function saveProfile(form) {
  const f = new FormData(form), name = f.get("name").trim().replace(/\s+/g, " ");
  store.set("profile", { ...profile(), name }); store.set("plan", { date: f.get("date"), when: f.get("when") });
  settingsPage(); $("#profile .btn").focus({ preventScroll: true }); toast("Saqlandi");
}
document.addEventListener("input", e => {
  const t = e.target, set = x => store.set("reader", { ...readerPrefs(), ...x });
  if (t.id === "rsize") { set({ size: +t.value }); t.style.setProperty("--v", t.value / t.max * 100 + "%"); $("#sample").style.fontSize = SIZES[t.value] + "rem"; }
  if (t.dataset.reader) { set({ [t.dataset.reader]: t.checked }); if (t.dataset.reader === "harakat") $("#sample").textContent = t.checked ? SAMPLE : strip(SAMPLE); }
});
