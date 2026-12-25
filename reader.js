// Articles (#/articles): the list and a calm reading page. Loaded before app.js and uses its helpers.
const SIZES = [1.35, 1.6, 1.85, 2.15, 2.5]; // Arabic letter size in rem
const readerPrefs = () => ({ size: 2, harakat: true, uz: false, ...store.get("reader", {}) });
const articleOf = id => ARTICLES.find(a => a.id === id);
const articleWords = a => a.paras.reduce((n, p) => n + p[0].split(" ").length, 0);
const articleMin = a => Math.max(1, Math.round(articleWords(a) / 60)); // learners read slowly, about 60 words a minute
let reading = null; // { a, playing: paragraph number or null }

function articles() {
  const read = store.get("read", []), row = a => `<a class="row art ${read.includes(a.id) ? "done" : ""}" href="#/articles/${a.id}">
    <span class="tick">${STAR}</span><span><strong>${a.title}</strong><small>${a.about}</small>${ar(a.ar, "b", "art-ar")}</span>
    <span class="meta">${read.includes(a.id) ? "O‘qildi" : `${articleMin(a)} daqiqa`}</span></a>`;
  show(`<div class="wrap narrow"><h1>Maqolalar</h1>
    <p class="lead">Shoshilmay o‘qing. Harf o‘lchamini, harakatlarni va tarjimani o‘zingizga moslang, notanish so‘zni bosing yoki maqolani tinglang.</p>
    ${["B1", "B2", "C1"].map(l => `<h2>${l}</h2>${ARTICLES.filter(a => a.level === l).map(row).join("")}`).join("")}</div>`, "articles");
}

const parText = (a, i) => ar(tokens(a.paras[i][0], a, readerPrefs().harakat), "p", "text");
function article(id) {
  const a = articleOf(id); if (!a) return location.replace("#/articles");
  const p = readerPrefs(), at = store.get("readat", {})[id] || 0, next = ARTICLES[(ARTICLES.indexOf(a) + 1) % ARTICLES.length];
  reading = { a, playing: null };
  show(`<article class="wrap reader source" data-src="${id}" style="--ar:${SIZES[p.size] || SIZES[2]}rem">
    <a class="back" href="#/articles">Barcha maqolalar</a>
    <h1 class="ar" lang="ar" dir="rtl"><span>${tokens(a.ar, { gloss: {} }, p.harakat)}</span></h1>
    <p class="sub">${a.title}<small>${a.level}, ${articleWords(a)} so‘z, ${articleMin(a)} daqiqa</small></p>
    <div class="rbar"><div class="rtools" role="group" aria-label="O‘qish sozlamalari">
      <button data-r="play" class="listen-btn"></button>
      <button data-r="harakat" aria-pressed="${p.harakat}">Harakat</button>
      <button data-r="uz" aria-pressed="${p.uz}">Tarjima</button>
      <span class="sizes"><button data-r="less" aria-label="Harflarni kichraytirish">A−</button><button data-r="more" aria-label="Harflarni kattalashtirish">A+</button></span></div>
      <div class="rline"><i></i></div></div>
    ${at ? `<button class="btn ghost resume" data-r="resume" data-i="${at}">To‘xtagan joydan davom etish</button>` : ""}
    ${a.paras.map((x, i) => `<section class="par" id="p-${i}">${parText(a, i)}
      <div class="ptools"><button class="link" data-r="tr" data-i="${i}" aria-expanded="${p.uz}" aria-controls="tr-${i}">Tarjimasi</button><button class="link" data-r="from" data-i="${i}">Tinglash</button></div>
      <p class="tr" id="tr-${i}" ${p.uz ? "" : "hidden"}>${mix(x[1])}</p></section>`).join("")}
    <p class="hint">Manba: ${a.src}.</p>${a.orig ? `<details class="orig"><summary>Hadisning asl matni</summary>${a.orig.map(([book, text]) => `<h2>${book}</h2>${ar(text, "p", "text")}`).join("")}</details>` : ""}<p class="hint">Matn hali ustoz tekshiruvidan o‘tmagan, ovoz kompyuterniki.</p>
    <div class="foot"><button class="btn ghost" data-r="done"></button><button class="btn" data-set="${id}">Tushundimmi? ${a.questions.length} ta savol</button></div>
    <a class="row next" href="#/articles/${next.id}"><span><small>Keyingi maqola</small><strong>${next.title}</strong></span><span class="meta">${next.level}</span></a>
    <div class="sheet" hidden><div class="gloss" role="status"></div><button class="x" data-r="close" aria-label="Lug‘atni yopish">✕</button></div>
  </article>`, "article");
  readerButtons(); readerScroll();
}
function readerButtons() {
  if (!reading || document.body.dataset.page !== "article") return;
  const on = reading.playing !== null, p = readerPrefs(), done = store.get("read", []).includes(reading.a.id);
  $("[data-r=play]").textContent = on ? "To‘xtatish" : "Tinglash"; $("[data-r=play]").setAttribute("aria-pressed", on);
  document.querySelectorAll(".par").forEach((x, i) => x.classList.toggle("now", i === reading.playing));
  $("[data-r=less]").disabled = p.size <= 0; $("[data-r=more]").disabled = p.size >= SIZES.length - 1;
  $("[data-r=done]").textContent = done ? "O‘qildi" : "O‘qib bo‘ldim"; $("[data-r=done]").disabled = done;
}
// Reads the paragraphs aloud one after another and marks the current one
function readAloud(i) {
  const me = reading, file = `audio/${me.a.id}-${i + 1}.mp3`;
  if (i >= me.a.paras.length) { me.playing = null; return readerButtons(); }
  me.playing = i; say("", file); const mine = sound;
  const stop = () => { if (reading === me && sound === mine) { me.playing = null; readerButtons(); } };
  mine.addEventListener("ended", () => { if (reading === me && sound === mine && document.body.dataset.page === "article") readAloud(i + 1); });
  mine.addEventListener("error", () => { stop(); if (reading === me && $("[data-r=play]")) $("[data-r=play]").textContent = "Yuklanmadi"; });
  readerButtons();
  const box = $("#p-" + i).getBoundingClientRect();
  if (box.top < 70 || box.top > innerHeight * .7) $("#p-" + i).scrollIntoView();
}
const closeSheet = () => { const s = $(".sheet"); if (!s || s.hidden) return; s.hidden = true; const w = $(".reader .w.on"); w?.classList.remove("on"); if (s.contains(document.activeElement) || document.activeElement === document.body) w?.focus({ preventScroll: true }); };

// Progress line and the paragraph to come back to
function readerScroll() {
  if (document.body.dataset.page !== "article") return;
  const pars = [...document.querySelectorAll(".par")], first = pars[0].getBoundingClientRect().top, last = pars.at(-1).getBoundingClientRect().bottom;
  const part = Math.max(0, Math.min(1, (innerHeight - first) / (last - first)));
  $(".rline i").style.width = scrollY ? part * 100 + "%" : 0;
  const i = pars.findLastIndex(x => x.getBoundingClientRect().top < innerHeight * .4), all = store.get("readat", {}), id = reading.a.id;
  if (i > 0 && scrollY && all[id] !== i) store.set("readat", { ...all, [id]: i });
}
addEventListener("scroll", readerScroll, { passive: true });
addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

document.addEventListener("click", e => {
  if (document.body.dataset.page !== "article" || !reading) return;
  if (e.target.closest(".w")) return $(".sheet").hidden = false; // app.js fills it with the meaning
  const b = e.target.closest("[data-r]");
  if (!b) { if (!e.target.closest(".sheet")) closeSheet(); return; }
  const r = b.dataset.r, i = +b.dataset.i, a = reading.a, p = readerPrefs(), set = x => store.set("reader", { ...p, ...x });
  if (r === "close") closeSheet();
  else if (r === "play") { if (reading.playing !== null) { hush(); reading.playing = null; readerButtons(); } else readAloud(0); }
  else if (r === "from") readAloud(i);
  else if (r === "less" || r === "more") {
    const size = Math.max(0, Math.min(SIZES.length - 1, p.size + (r === "more" ? 1 : -1)));
    set({ size }); $(".reader").style.setProperty("--ar", SIZES[size] + "rem"); readerButtons();
  }
  else if (r === "harakat") {
    closeSheet(); set({ harakat: !p.harakat }); b.setAttribute("aria-pressed", !p.harakat);
    document.querySelectorAll(".par .text").forEach((x, n) => x.outerHTML = parText(a, n));
    $(".reader h1 span").textContent = p.harakat ? strip(a.ar) : a.ar;
  }
  else if (r === "uz") {
    set({ uz: !p.uz }); b.setAttribute("aria-pressed", !p.uz);
    document.querySelectorAll(".tr").forEach(x => x.hidden = p.uz); document.querySelectorAll("[data-r=tr]").forEach(x => x.setAttribute("aria-expanded", !p.uz));
  }
  else if (r === "tr") { const t = $("#tr-" + i); t.hidden = !t.hidden; b.setAttribute("aria-expanded", !t.hidden); }
  else if (r === "resume") { $("#p-" + i).scrollIntoView(); b.remove(); }
  else if (r === "done") {
    store.set("read", [...new Set([...store.get("read", []), a.id])]); markDone("input");
    const { [a.id]: _, ...rest } = store.get("readat", {}); store.set("readat", rest); readerButtons();
  }
});
