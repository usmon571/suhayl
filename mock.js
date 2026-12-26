// Full mock exam (#/mock), progress backup and the automatic writing check. Loaded before app.js and uses its helpers.
const SECTIONS = { listen: { title: "Tinglash", min: 45 }, read: { title: "O‘qish", min: 60 } };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let mk = null, review = null; // mk: the exam in progress, saved after every answer so that a reload loses nothing

const mockOf = id => MOCKS.find(m => m.id === id);
const mockParts = m => mockOf(m.id)[m.section];
const mockItems = (id, section) => mockOf(id)[section].flatMap(p => p.items.map(item => ({ item, part: p, o: item.o || p.bank })));
const firstOf = (parts, i) => parts.slice(0, i).reduce((n, p) => n + p.items.length, 0);
const saveMock = () => store.set("mock", mk);
const mockLeft = () => Math.max(0, Math.ceil((mk.end - Date.now()) / 1000));
// The agency's 2023 table: roughly how many of 35 correct answers match each level
const bandOf = n => n >= 28 ? "C1" : n >= 18 ? "B2" : n >= 10 ? "B1" : "B1 dan past";

function mockPage() {
  const saved = store.get("mock", null);
  mk = saved && mockOf(saved.id) && SECTIONS[saved.section] ? saved : null;
  if (mk && !mockLeft()) return finishMock();
  if (mk) return mockPart();
  if (review) return mockResult(review);
  const last = store.get("mockres", []);
  show(`<div class="wrap narrow"><h1>Sinov imtihoni ${LV.map(badge).join(" ")}</h1>
    <p class="lead">Test hamma daraja uchun bitta: natijangiz darajangizni ko‘rsatadi, shuning uchun hamma savolga javob bera olmasangiz, bu tabiiy. Tuzilishi agentlikning arab tili namunasidagidek: 6 qismli tinglash va 5 qismli o‘qish, har birida 35 topshiriq. Matnlar rasmiy imtihondagidan qisqaroq. Bo‘limlarni alohida topshirsangiz ham bo‘ladi.</p>
    ${MOCKS.map(m => `<h2>${m.title}</h2>${Object.entries(SECTIONS).map(([k, s]) => { const r = last.filter(x => x.id === m.id && x.section === k).pop();
      return `<button class="row" data-m="start" data-id="${m.id}" data-section="${k}"><span><strong>${s.title}</strong><small>35 topshiriq${r ? `, oxirgi natija: ${r.n} / 35` : ""}</small></span><span class="meta">${s.min} daqiqa</span></button>`; }).join("")}`).join("")}
    <a class="row" href="#/writing"><span><strong>Yozish</strong><small>2 ta xat va 1 ta maqola</small></span><span class="meta">60 daqiqa</span></a>
    <a class="row" href="#/speaking"><span><strong>Gapirish</strong><small>4 qism, vaqt o‘zi yuradi</small></span><span class="meta">15 daqiqa</span></a>
    <ul class="facts"><li>Har yozuv 2 marta eshittiriladi. Ovoz kompyuterda yaratilgan.</li><li>Vaqt tugasa, javoblar o‘zi yakunlanadi. Sahifani yopsangiz ham vaqt to‘xtamaydi.</li><li>Izoh va to‘liq matnlar yakunlaganingizdan keyin ochiladi.</li></ul></div>`, "mock");
}
function field(o, n, chosen, bank, label) {
  if (bank) return `<select data-mq="${n}" lang="ar" dir="rtl" aria-label="${label}"><option value="">—</option>${o.map((x, i) => `<option value="${i}" ${chosen === i ? "selected" : ""}>${LETTERS8[i]}) ${x}</option>`).join("")}</select>`;
  return `<div class="picks" dir="rtl" role="radiogroup" aria-label="${label}">${o.map((x, i) => `<label><input type="radio" name="mq${n}" data-mq="${n}" value="${i}" ${chosen === i ? "checked" : ""}><span lang="ar">${x}</span></label>`).join("")}</div>`;
}
const LETTERS8 = "ABCDEFGHIJ";
const trackFile = (id, part, t) => `audio/${id}-${part + 1}-${t + 1}.mp3`;
const playsLeft = (part, t) => 2 - (mk.plays[`${part}-${t}`] || 0);
const playBtn = (part, t) => { const n = playsLeft(part, t);
  return `<button class="play small" data-m="play" data-t="${t}" ${n > 0 ? "" : "disabled"}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg><span>${n > 0 ? `Tinglash (${n} marta)` : "Eshitildi"}</span></button>`; };

function mockPart() {
  const parts = mockParts(mk), p = parts[mk.part], from = firstOf(parts, mk.part), total = firstOf(parts, parts.length), last = mk.part === parts.length - 1;
  let track = -1;
  show(`<div class="wrap narrow mock"><h1 class="vh">Sinov imtihoni: ${SECTIONS[mk.section].title}, ${mk.part + 1}-qism</h1>
    <div class="bar"><span>${SECTIONS[mk.section].title}, ${mk.part + 1}-qism</span><time id="mtime">${clock(mockLeft())}</time><span id="mcount"></span></div>
    <nav class="dots" aria-label="Qismlar">${parts.map((_, i) => `<button data-m="part" data-i="${i}" ${i === mk.part ? 'aria-current="step"' : ""} aria-label="${i + 1}-qism">${i + 1}</button>`).join("")}</nav>
    ${ar(p.ask, "p", "q")}<p class="hint">${p.uz}</p>
    ${p.title ? ar(p.title, "h2", "title") : ""}${(p.text || []).map(t => ar(t, "p", "text")).join("")}
    ${p.bank ? `<ol class="bank" dir="rtl" lang="ar">${p.bank.map((b, i) => `<li><b>${LETTERS8[i]}</b> ${b}</li>`).join("")}</ol>` : ""}
    ${p.items.map((x, i) => { const n = from + i, head = p.tracks && x.t !== track ? (track = x.t, playBtn(mk.part, x.t)) : "";
      return `${head}<div class="mitem"><b class="num">${n + 1}</b><div>${x.q ? ar(x.q, "p", "mq") : ""}${field(x.o || p.bank, n, mk.a[n], !x.o, `${n + 1}-savol`)}</div></div>`; }).join("")}
    <div class="foot">${mk.part ? `<button class="btn ghost" data-m="part" data-i="${mk.part - 1}">Oldingi qism</button>` : `<button class="btn ghost" data-m="quit">Bekor qilish</button>`}
      ${last ? `<button class="btn" data-m="finish">Yakunlash</button>` : `<button class="btn" data-m="part" data-i="${mk.part + 1}">Keyingi qism</button>`}</div>
    <p id="warn" role="status"></p></div>`, "mock");
  const count = () => $("#mcount").textContent = `${Object.keys(mk.a).length} / ${total}`;
  count(); mockPart.count = count;
  clearInterval(ticker);
  ticker = setInterval(() => { const el = $("#mtime"); if (!el || !mk) return clearInterval(ticker); el.textContent = clock(mockLeft()); if (!mockLeft()) finishMock(); }, 500);
}
function finishMock() {
  clearInterval(ticker); hush();
  const n = mockItems(mk.id, mk.section).filter((x, i) => mk.a[i] === x.item.a).length;
  review = { ...mk, n };
  store.set("mockres", [...store.get("mockres", []), { id: mk.id, section: mk.section, n, day: today() }].slice(-50));
  mk = null; store.set("mock", null); markDone("input");
  mockResult(review); scrollTo(0, 0); app.focus({ preventScroll: true });
}
function mockResult(r) {
  const parts = mockOf(r.id)[r.section]; let n = -1;
  show(`<div class="wrap narrow review mock"><h1>${SECTIONS[r.section].title}: 35 tadan ${r.n} ta to‘g‘ri</h1>
    <p class="lead">Taxminiy daraja: <strong>${bandOf(r.n)}</strong>. Bu agentlikning 2023-yildagi jadvali bo‘yicha: 10 dan B1, 18 dan B2, 28 dan C1. Haqiqiy ball savollar qiyinligiga ham bog‘liq.</p>
    ${parts.map((p, i) => { const from = firstOf(parts, i), ok = p.items.filter((x, j) => r.a[from + j] === x.a).length;
      return `<details ${ok < p.items.length ? "open" : ""}><summary>${i + 1}-qism <small>${ok} / ${p.items.length}</small></summary><h2 class="vh">${i + 1}-qism</h2>
        ${p.tracks ? p.tracks.map((t, k) => `<div class="script"><button class="link" data-m="again" data-file="${trackFile(r.id, i, k)}">Tinglash</button>${[].concat(t).map(l => ar(l, "p", "text")).join("")}</div>`).join("") : ""}
        ${(p.text || []).map(t => ar(t, "p", "text")).join("")}
        ${p.items.map(x => { n++; const o = x.o || p.bank, mine = r.a[n], good = mine === x.a;
          return `<article><h3>${n + 1}-savol <em class="${good ? "g" : "b"}">${good ? "to‘g‘ri" : mine === undefined ? "javob berilmagan" : "xato"}</em></h3>${x.q ? ar(x.q, "p", "mq") : ""}
            ${good || mine === undefined ? "" : `<p>Sizning javobingiz: ${ar(o[mine])}</p>`}<p>To‘g‘ri javob: ${ar(o[x.a], "b")}</p><p class="why">${mix(x.why)}</p></article>`; }).join("")}</details>`; }).join("")}
    <div class="foot"><button class="btn ghost" data-m="list">Sinov imtihoni sahifasi</button><a class="btn" href="#/today">Bugungi reja</a></div></div>`, "mock");
}

/* ---------- Writing check: only what a program can judge reliably ---------- */
const LINKS = ["لأن", "لذلك", "لكن", "ولكن", "كما", "أيضا", "بالرغم", "رغم", "أما", "بينما", "أولا", "ثانيا", "ثم", "حيث", "إذ", "غير", "بسبب", "مثلا", "المثال", "أخيرا", "ومع", "كذلك", "بالإضافة", "إضافة", "لهذا", "ولذلك", "وأيضا"];
const SPELL = { "انا": "أنا", "الى": "إلى", "لان": "لأن", "اذا": "إذا", "ايضا": "أيضا", "او": "أو", "انت": "أنت", "احب": "أحب", "اريد": "أريد", "اكثر": "أكثر", "افضل": "أفضل", "هاذا": "هذا", "هذة": "هذه", "لاكن": "لكن", "ذالك": "ذلك", "انشاء": "إن شاء", "اعتقد": "أعتقد", "اقترح": "أقترح" };
function analyseText(text, t, mail) {
  const plain = strip(text).replace(/ـ/g, ""), w = plain.match(/[\u0621-\u064A]+/g) || [], n = countWords(text), out = [];
  const add = (ok, msg) => out.push({ ok, msg }), letter = t.max <= 150, formal = letter && t.max > 60;
  add(n >= t.min && n <= t.max, `${n} so‘z. Kerakli hajm: ${t.min}–${t.max}.`);
  if (/[A-Za-z\u0400-\u04FF]/.test(text)) add(false, "Matnda lotin yoki kirill harflari bor. Imtihonda hammasi arabcha bo‘lishi kerak.");
  if (letter) {
    add(/السلام|عزيز|مرحب|تحية|المحترم|أهلا|صديق/.test(w.slice(0, 10).join(" ")), "Boshida salom yoki murojaat.");
    add(/تحيات|التحية|أمان الله|السلامة|اللقاء|والسلام|شكر|خيرا|الاحترام|المخلص/.test(w.slice(-15).join(" ")), "Oxirida xayrlashuv yoki minnatdorchilik.");
  }
  if (formal) add(!/صديقي|مرحبا|حبيبي/.test(w.join(" ")), "Rasmiy xatda do‘stona murojaat (صديقي، مرحبا) yo‘q.");
  const links = [...new Set(w.filter(x => LINKS.includes(x)))], need = t.max <= 60 ? 2 : t.max <= 150 ? 4 : 6;
  add(links.length >= need, `Turli bog‘lovchilar: ${links.length} ta${links.length ? ` (${links.join("، ")})` : ""}. Kamida ${need} ta ishlating.`);
  if (!letter) add(text.trim().split(/\n+/).filter(x => x.trim()).length >= 3, "Kamida 3 xatboshi: kirish, asosiy qism, xulosa.");
  const seen = {}; w.map(x => x.replace(/^و?(ال)?/, "")).filter(x => x.length > 3 && !LINKS.includes(x)).forEach(x => seen[x] = (seen[x] || 0) + 1);
  const often = Object.entries(seen).filter(x => x[1] > 3).map(x => x[0]);
  if (n >= 40) add(!often.length, often.length ? `Ko‘p takrorlangan so‘zlar: ${often.join("، ")}. Sinonim toping.` : "Bir so‘z haddan ortiq takrorlanmagan.");
  const wrong = [...new Set(w.filter(x => SPELL[x]))];
  add(!wrong.length, wrong.length ? `Imlo: ${wrong.map(x => `${x} emas, ${SPELL[x]}`).join("; ")}.` : "Eng ko‘p uchraydigan imlo xatolari topilmadi.");
  const m = " " + (strip(mail).match(/[\u0621-\u064A]+/g) || []).join(" ") + " ";
  let copied = ""; for (let i = 0; i + 6 <= w.length && !copied; i++) if (m.includes(" " + w.slice(i, i + 6).join(" ") + " ")) copied = w.slice(i, i + 6).join(" ");
  add(!copied, copied ? `Topshiriqdan ko‘chirilgan: ${copied}. O‘z so‘zingiz bilan ayting.` : "Topshiriq matnidan ko‘chirilmagan.");
  const long = plain.split(/[.؟!\n]+/).filter(x => countWords(x) > 35).length;
  if (n >= 40) add(!long, long ? `${long} ta gap 35 so‘zdan uzun. Nuqta qo‘yib bo‘ling.` : "Gaplar o‘qishga qulay uzunlikda.");
  return out;
}
const analysis = (text, t, mail) => `<ul class="checks">${analyseText(text, t, mail).map(x => `<li class="${x.ok ? "ok" : "no"}"><span class="vh">${x.ok ? "Joyida: " : "Tuzating: "}</span>${mix(x.msg)}</li>`).join("")}</ul>`;
const askText = (text, t, mail) => `Men arab tilidan O‘zbekiston milliy sertifikatiga (Multilevel, ${t.level}) tayyorlanyapman. Matnimni tekshiring.\n\nBerilgan xat:\n${strip(mail)}\n\nTopshiriq: ${t.ask}\nHajmi: ${t.min}–${t.max} so‘z.\n\nMening matnim:\n${text}\n\nIltimos, o‘zbekcha javob bering: 1) topshiriq to‘liq bajarilganmi; 2) har bir grammatika va imlo xatosi: noto‘g‘ri shakl, to‘g‘ri shakl, qoida; 3) so‘z boyligi va bog‘lovchilar; 4) eng muhim 3 ta maslahat. Matnni to‘liq qayta yozib bermang.`;

// The 60-minute clock keeps going when the learner changes the topic or looks at another page
let writeEnd = 0;
function writingClock() {
  clearInterval(ticker);
  const tick = () => {
    const box = $("#wclock"), s = Math.ceil((writeEnd - Date.now()) / 1000);
    if (!box) return clearInterval(ticker);
    if (s > 0) return box.innerHTML = `<time>${clock(s)}</time>`;
    box.innerHTML = `<button class="btn ghost" data-m="clock">60 daqiqani boshlash</button>${writeEnd ? "<span>Vaqt tugadi. Yozganingizni tekshiring.</span>" : ""}`;
    clearInterval(ticker);
  };
  if (writeEnd > Date.now()) ticker = setInterval(tick, 500);
  tick();
}

/* ---------- Progress backup ---------- */
const backupBox = () => `<details class="fold"><summary>Natijalarni boshqa qurilmaga ko‘chirish</summary><section class="backup">
  <p>So‘zlar, xatolar va yozgan matnlaringiz faqat shu brauzerda turadi. Faylga yuklab oling, keyin boshqa qurilmada oching.</p>
  <div class="foot"><button class="btn ghost" data-m="export">Faylga yuklab olish</button><label class="btn ghost">Fayldan tiklash<input class="vh" type="file" id="import" accept=".json,application/json"></label></div><p id="backup" role="status"></p></section></details>`;
const obj = x => x && typeof x === "object" && !Array.isArray(x), num = x => Number.isFinite(x), safe = x => typeof x === "string" && x.length < 300 && !/[<>&"]/.test(x);
// The file may come from anywhere: keep only the fields and value types the site itself writes
const CLEAN = {
  mistakes: v => Array.isArray(v) ? v.filter(safe) : undefined,
  own: v => Array.isArray(v) ? v.filter(w => obj(w) && ["ar", "uz", "root", "note"].every(k => safe(w[k]))).map(({ ar, uz, root, note }) => ({ ar, uz, root, note })) : undefined,
  srs: v => obj(v) ? Object.fromEntries(Object.entries(v).filter(([k, x]) => safe(k) && obj(x) && num(x.box) && num(x.due) && num(x.first)).map(([k, x]) => [k, { box: Math.max(0, Math.min(5, Math.floor(x.box))), due: x.due, first: x.first }])) : undefined,
  log: v => obj(v) ? Object.fromEntries(Object.entries(v).filter(([k, x]) => /^\d+$/.test(k) && Array.isArray(x)).map(([k, x]) => [k, x.filter(safe)])) : undefined,
  plan: v => obj(v) ? { date: /^\d{4}-\d\d-\d\d$/.test(v.date) ? v.date : "", when: Object.hasOwn(WHEN, v.when) ? v.when : "" } : undefined,
  drafts: v => obj(v) ? Object.fromEntries(Object.entries(v).filter(([k, x]) => safe(k) && typeof x === "string" && x.length < 20000)) : undefined,
  theme: v => typeof v === "string" && Object.hasOwn(THEMES, v) ? v : undefined,
  read: v => Array.isArray(v) ? v.filter(safe) : undefined,
  readat: v => obj(v) ? Object.fromEntries(Object.entries(v).filter(([k, x]) => articleOf(k)?.paras[x])) : undefined,
  reader: v => obj(v) ? { size: SIZES[v.size] ? +v.size : 2, harakat: v.harakat !== false, uz: v.uz === true } : undefined,
  level: v => LV.includes(v) ? v : undefined,
  placeres: v => obj(v) && num(v.day) && num(v.rank) && obj(v.skills) ? { day: v.day, rank: Math.max(0, Math.min(3, Math.floor(v.rank))), low: v.low === true, skills: Object.fromEntries(Object.keys(PARTS).map(k => [k, ["A2", ...LV].includes(v.skills[k]) ? v.skills[k] : v.skills[k] === "skip" ? "skip" : null])) } : undefined,
  solved: v => obj(v) ? Object.fromEntries(Object.entries(v).filter(([k, x]) => safe(k) && num(x))) : undefined,
  help: v => typeof v === "boolean" ? v : undefined,
  mockres: v => Array.isArray(v) ? v.filter(r => obj(r) && safe(r.id) && SECTIONS[r.section] && num(r.n)).map(({ id, section, n, day }) => ({ id, section, n, day: num(day) ? day : 0 })) : undefined
};
function exportProgress() {
  const data = { app: "suhayl", version: 1 };
  for (const k of Object.keys(CLEAN)) { const v = store.get(k, undefined); if (v !== undefined) data[k] = v; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  a.download = `suhayl-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  $("#backup").textContent = "Fayl yuklab olindi.";
}
async function importProgress(file) {
  let data; try { data = JSON.parse(await file.text()); } catch {}
  if (!obj(data) || data.app !== "suhayl") return $("#backup").textContent = "Bu Suhayl fayli emas. Hech narsa o‘zgarmadi.";
  if (!confirm("Bu qurilmadagi natijalar fayldagilar bilan almashtiriladi. Davom etasizmi?")) return;
  for (const [k, clean] of Object.entries(CLEAN)) { const v = clean(data[k]); if (v !== undefined) store.set(k, v); }
  applyTheme(themeNow()); todayPage(); $("#backup").closest("details").open = true; $("#backup").textContent = "Natijalar tiklandi.";
}

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-m]"); if (!b) return;
  const d = b.dataset, go = () => { hush(); mockPage(); scrollTo(0, 0); app.focus({ preventScroll: true }); };
  if (d.m === "start") { review = null; mk = { id: d.id, section: d.section, part: 0, a: {}, plays: {}, end: Date.now() + SECTIONS[d.section].min * 60000 }; saveMock(); go(); }
  else if (d.m === "part") { mk.part = +d.i; saveMock(); go(); }
  else if (d.m === "play") {
    if (sound && !sound.paused && !sound.ended && !sound.error) return; // one recording at a time, so that a listen is not wasted
    const key = `${mk.part}-${d.t}`, label = b.querySelector("span");
    say("", trackFile(mk.id, mk.part, +d.t), .85); label.textContent = "Yuklanmoqda...";
    // A listen counts only once the sound has really started
    sound.addEventListener("playing", () => { if (!mk || !b.isConnected) return; mk.plays[key] = (mk.plays[key] || 0) + 1; saveMock(); b.outerHTML = playBtn(mk.part, +d.t); }, { once: true });
    sound.addEventListener("error", () => { label.textContent = "Yuklanmadi, qayta bosing"; });
  }
  else if (d.m === "again") { if (sound && !sound.paused) hush(); else say("", d.file, .85); }
  else if (d.m === "finish") {
    const blank = mockItems(mk.id, mk.section).length - Object.keys(mk.a).length;
    if (blank && !b.dataset.sure) { b.dataset.sure = 1; return $("#warn").textContent = `${blank} ta savol javobsiz. Shunday ham yakunlash uchun yana bir marta bosing.`; }
    finishMock();
  }
  else if (d.m === "quit") { if (confirm("Sinov bekor qilinsinmi? Javoblar o‘chadi.")) { mk = null; store.set("mock", null); go(); } }
  else if (d.m === "list") { review = null; go(); }
  else if (d.m === "export") exportProgress();
  else if (d.m === "copy") {
    const t = writingTask(d.id); navigator.clipboard.writeText(askText($("#" + t.id).value, t, topicOf("writing", WRITING).mail))
      .then(() => b.textContent = "Nusxa olindi", () => b.textContent = "Nusxa olib bo‘lmadi");
  }
  else if (d.m === "clock") {
    writeEnd = Date.now() + 3600000; writingClock();
  }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "import" && t.files[0]) { importProgress(t.files[0]); t.value = ""; }
  if (t.dataset.mq && mk) { if (t.value === "") delete mk.a[t.dataset.mq]; else mk.a[t.dataset.mq] = +t.value; saveMock(); mockPart.count(); }
});
