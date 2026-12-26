const app = document.getElementById("app");
const LETTERS = ["A", "B", "C", "D"];
const PACE = 100; // seconds per question: about 60 min for 35 reading tasks
const STEPS = [1, 3, 7, 16, 35]; // days until a known word comes back
const NEW_PER_DAY = 8;
const SKY = [[8, 62], [21, 30], [34, 50], [46, 20], [58, 44], [70, 24], [81, 56], [93, 34]];
const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z"/></svg>`;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("suhayl." + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("suhayl." + k, JSON.stringify(v)); } catch {} syncSoon(k); }
};
const $ = s => document.querySelector(s);
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const strip = t => t.replace(/[\u064B-\u0652\u0670]/g, "");
const bare = t => strip(t).replace(/[،.؟:«»!]/g, "");
const clock = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const ar = (t, tag = "span", cls = "") => `<${tag} class="ar ${cls}" lang="ar" dir="rtl">${t}</${tag}>`;

// Sets Arabic words inside an Uzbek sentence in their own larger, isolated span
const mix = t => t.replace(/[\u0600-\u06FF\uFDFA](?:[\u0600-\u06FF\uFDFA\s]*[\u0600-\u06FF\uFDFA])?/g, m => ar(m));

// Every question with the set it belongs to
const TEXTS = [...SETS, ...ARTICLES];
const ALL = [...TEXTS, ...GRAMMAR, ...LESSONS].flatMap(set => set.questions.map(q => ({ q, set })));
const mistakes = () => store.get("mistakes", []).filter(id => ALL.some(x => x.q.id === id));
const pick = ids => ids.map(id => ALL.find(x => x.q.id === id));
const markDone = key => { const log = store.get("log", {}), d = today(); log[d] = [...new Set([...(log[d] || []), key])]; store.set("log", log); };

// Writing and speaking topics: the main ones take turns by day until the learner picks another
const main = list => list.filter(x => x.theme);
const topic = {};
const topicOf = (kind, list) => list[topic[kind] ?? Math.floor(today() / 2) % main(list).length];
const topicPicker = (kind, list) => `<div class="topics" role="group" aria-label="Mavzu">${list.map((t, i) =>
  `<button data-topic="${i}" data-kind="${kind}" aria-pressed="${t === topicOf(kind, list)}">${t.title}</button>`).join("")}</div>`;
// Speaking parts up to the learner's level, or the whole exam
let fullTalk = false;
const steps = () => topicOf("speaking", SPEAKING).steps.filter(s => fullTalk || !LV.includes(s.level) || LV.indexOf(s.level) <= LV.indexOf(level()));

let session = null, ticker = null, talk = null;

function show(html, page) {
  app.innerHTML = html;
  document.body.dataset.page = page;
  drawShell(page);
}

/* ---------- Arabic voice ---------- */
let sound = null;
const voice = () => window.speechSynthesis?.getVoices().find(v => v.lang.toLowerCase().startsWith("ar"));
// Listening needs a recording or an Arabic voice on the device
const canUse = set => set.type !== "listen" || !!set.audio || !!voice();
function hush() { window.speechSynthesis?.cancel(); sound?.pause(); sound = null; }
function say(text, file, rate = .85) {
  hush();
  if (file) { sound = new Audio(file); sound.playbackRate = rate / .85; sound.play().catch(() => {}); return true; }
  const v = voice(); if (!v) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = rate;
  speechSynthesis.speak(u); return true;
}
window.speechSynthesis?.getVoices(); // starts loading the voice list

/* ---------- Home ---------- */
function scene() {
  let s = 7, stars = "";
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 110; i++)
    stars += `<circle cx="${(r() * 1440).toFixed(0)}" cy="${(r() * 430).toFixed(0)}" r="${(r() * 1.3 + .4).toFixed(1)}" opacity="${(r() * .6 + .2).toFixed(2)}"/>`;
  return `<svg class="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--s1)"/><stop offset=".38" style="stop-color:var(--s2)"/><stop offset=".6" style="stop-color:var(--s3)"/><stop offset=".74" style="stop-color:var(--s4)"/></linearGradient>
      <linearGradient id="d1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--h1)"/><stop offset="1" style="stop-color:var(--h2)"/></linearGradient>
      <linearGradient id="d2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--h4)"/><stop offset="1" style="stop-color:var(--h5)"/></linearGradient>
      <linearGradient id="d3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--h6)"/><stop offset="1" style="stop-color:var(--h7)"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#fff4dc" stop-opacity=".75"/><stop offset="1" stop-color="#fff4dc" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#sky)"/>
    <g fill="#fff">${stars}</g>
    <g class="suhail" transform="translate(1080 300)"><circle r="120" fill="url(#glow)"/><path fill="#fffaf0" d="M0-54L6-6 54 0 6 6 0 54-6 6-54 0-6-6z"/></g>
    <path fill="url(#d1)" d="M0 660C190 640 330 560 500 566c190 8 300 104 500 92 180-12 270-74 440-60v302H0z"/>
    <path style="fill:var(--h3)" opacity=".55" d="M500 566c-40 70 40 120 150 170s120 90 90 164h700V598c-170-14-260 48-440 60-200 12-310-84-500-92z"/>
    <path fill="url(#d2)" d="M0 770c240 20 380-60 620-40s360 90 560 40c110-28 180-60 260-58v188H0z"/>
    <path fill="url(#d3)" d="M0 830c200-50 420-20 640 10s520 20 800-40v100H0z"/>
  </svg>`;
}
function home() {
  show(`
  <section class="hero">${scene()}
    <div class="hero-text">
      <h1>Arab tilini siz bilgan so‘zlardan boshlang</h1>
      <p>Sahobalar hayoti va Islom haqidagi matnlar bilan milliy sertifikatga (B1–C1) tayyorlaning. Noldan boshlayotganlar uchun A1 va A2 darsligi bor. Har bir xato o‘zbekcha tushuntiriladi.</p>
      <a class="btn light" href="#/today">Bugungi mashqni boshlash</a>
    </div>
  </section>
  <section class="wrap demo">
    <div>
      <h2>Bitta ildiz, beshta so‘z</h2>
      <p>Arabcha so‘zlar uch harfli ildizdan o‘sadi. Ularning ko‘pini o‘zbekchadan bilasiz, ba’zilari esa adashtiradi. So‘zni bosib ko‘ring.</p>
    </div>
    <div id="family"></div>
  </section>
  <section class="wrap exam">
    <h2>Imtihonda sizni nima kutadi</h2>
    <dl>
      <div>${tile("headphones")}<dt>Tinglash</dt><dd>35 topshiriq, 45 daqiqa</dd></div>
      <div>${tile("book")}<dt>O‘qish</dt><dd>35 topshiriq, 60 daqiqa</dd></div>
      <div>${tile("pen")}<dt>Yozish</dt><dd>2 ta xat va 1 ta maqola, 60 daqiqa</dd></div>
      <div>${tile("mic")}<dt>Gapirish</dt><dd>4 qism, 15 daqiqa</dd></div>
    </dl>
    <p><a class="btn ghost" href="#/mock">Sinov imtihonini topshirish</a></p>
    <p>Har bo‘lim 75 ballik shkalada baholanadi, daraja to‘rttasining o‘rtachasidan chiqadi: 38 dan B1, 51 dan B2, 65 dan C1.</p>
  </section>
  <footer class="wrap">Suhayl — mustaqil loyiha. U Bilim va malakalarni baholash agentligiga aloqador emas. Topshiriqlar mualliflik asosida tuzilgan, rasmiy test savollari emas. Matnlar hali ustoz tekshiruvidan o‘tmagan, tinglash matnlari kompyuter ovozida. Imtihon tartibini agentlik saytidan tekshiring. <a href="privacy.html">Maxfiylik siyosati</a></footer>`, "home");
  drawFamily(3);
}
function drawFamily(i) {
  const [w, uz, note, kind] = FAMILY[i];
  $("#family").innerHTML = `<p class="root">${ar("ك ت ب")}<small>yozish bilan bog‘liq ildiz</small></p>
    <div class="fam" dir="rtl">${FAMILY.map((f, n) => `<button data-fam="${n}" aria-pressed="${n === i}" lang="ar">${f[0]}</button>`).join("")}</div>
    <div class="why ${kind === "false" ? "warn" : ""}" role="status"><strong>${kind === "false" ? "Diqqat, ma’nosi boshqa: " : ""}${uz}</strong><p>${mix(note)}</p></div>`;
}

/* ---------- Today: a plan with all kinds of work ---------- */
function tasksFor(d) {
  if (beginner()) return courseTasks(d);
  const mine = SETS.filter(s => s.level === level() && canUse(s)), pool = [...main(mine), ...mine.filter(s => !s.theme)], set = pool[d % pool.length], letter = topicOf("writing", WRITING).tasks.find(t => t.level === level()), speak = d % 2 === 1, due = queue().length, read = set.type === "read";
  return [
    { key: "words", ic: "words", short: "So‘zlar", title: "So‘zlarni takrorlash", note: due ? `Bugun ${due} ta so‘z navbatda` : "Bugunga so‘z qolmadi", href: "#/words", min: 5 },
    { key: "input", ic: read ? "book" : "headphones", short: read ? "O‘qish" : "Tinglash", title: read ? "Matn o‘qish" : "Tinglash", note: set.title, set: set.id, min: 7 },
    { key: "grammar", ic: "grammar", short: "Grammatika", title: "Grammatika", note: "5 ta savol, izohi darhol chiqadi", set: "daily-g", min: 5 },
    speak ? { key: "output", ic: "mic", short: "Gapirish", title: "Gapirish", note: `${topicOf("speaking", SPEAKING).title}, ovozingizni yozib tinglang`, href: "#/speaking", min: 12 }
      : { key: "output", ic: "pen", short: "Yozish", title: "Yozish", note: `${letter.title}: ${topicOf("writing", WRITING).title}, ${letter.target}`, href: "#/writing", min: { B1: 10, B2: 25, C1: 35 }[level()] }
  ];
}
const taskLink = (t, cls, inner) => t.href ? `<a class="${cls}" href="${t.href}">${inner}</a>` : `<button class="${cls}" data-set="${t.set}" data-key="${t.key}">${inner}</button>`;
// Today's four exercises as a constellation: a finished one lights its star
function constellation(tasks, done, now) {
  const at = [[44, 118], [142, 52], [240, 96], [334, 34]], lit = tasks.map(t => done.includes(t.key));
  return `<svg class="stars4" viewBox="0 0 380 170" role="img" aria-label="Bugungi 4 mashqdan ${lit.filter(Boolean).length} tasi bajarildi">
    ${at.slice(1).map((p, i) => `<path class="${lit[i] && lit[i + 1] ? "lit" : ""}" d="M${at[i]}L${p}"/>`).join("")}
    ${tasks.map((t, i) => { const [x, y] = at[i], k = lit[i] ? 1.5 : 1.1; return `<g class="${lit[i] ? "on" : t === now ? "next" : ""}">${lit[i] || t === now ? `<circle cx="${x}" cy="${y}" r="26"/>` : ""}<path transform="translate(${x - 12 * k} ${y - 12 * k}) scale(${k})" d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z"/><text x="${x}" y="${y + 44}">${t.short}</text></g>`; }).join("")}</svg>`;
}
function todayPage() {
  const d = today(), log = store.get("log", {}), done = log[d] || [], plan = store.get("plan", {}), tasks = tasksFor(d), now = tasks.find(t => !done.includes(t.key)), n = tasks.filter(t => done.includes(t.key)).length;
  const exam = examDay(), left = exam === null ? null : exam - d, name = profile().name, mine = myLevel();
  const monday = d - (d + 3) % 7; // day 0 (1970-01-01) was a Thursday
  const days = ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"], week = days.map((_, i) => (log[monday + i] || []).length > 0);
  const sets = SETS.filter(s => s.level === level() && canUse(s)), solved = store.get("solved", {}), read = store.get("read", []);
  const bar = (title, v, all) => `<div class="pbar"><span>${title}</span><b>${v} / ${all}</b><i><u style="width:${all ? Math.min(100, v / all * 100) : 0}%"></u></i></div>`;
  show(`<div class="wrap today"><section class="hero-day">${night(70)}
      <div><h1>Assalomu alaykum${name ? `, ${esc(name)}` : ""}!</h1>
      <p>${now ? (n ? `${n} ta yulduz yondi, ${4 - n} ta qoldi.` : "Bugun to‘rtta qisqa mashq bor. Har biri bitta yulduzni yoqadi.") : "To‘rt yulduz ham yondi. Bugungi reja tugadi."}${plan.when && now ? ` Vaqtingiz: ${WHEN[plan.when].toLowerCase()}.` : ""}</p>
      ${now ? taskLink(now, "btn light", `${icon("play")}<span>${now.title}<small>${now.min} daqiqa</small></span>`) : `<a class="btn light" href="${beginner() ? "#/course" : "#/articles"}">${icon("book")}<span>${beginner() ? "Darslikni ochish" : "Maqola o‘qish"}<small>vaqtingiz bo‘lsa</small></span></a>`}</div>
      ${constellation(tasks, done, now)}</section>
    <div class="cols"><div>
      <section class="panel plan4"><header>${tile("home")}<div><h2>Bugungi reja</h2><p>${now ? `Yana ${tasks.filter(t => !done.includes(t.key)).reduce((s, t) => s + t.min, 0)} daqiqa. Vaqtingiz kam bo‘lsa, bittasini bajaring.` : "Hammasi bajarildi"}</p></div><b class="tally">${n} / 4</b></header>
        <div class="list flat">${tasks.map(t => { const ok = done.includes(t.key); return taskLink(t, `row ${ok ? "done" : ""} ${t === now ? "now" : ""}`, `${ok ? `<span class="tile lit">${STAR}</span>` : tile(t.ic)}<span><strong>${t.title}</strong><small>${t.note}</small></span><span class="meta">${ok ? "Bajarildi" : t === now ? "Boshlash" : `${t.min} daqiqa`}</span>`); }).join("")}</div></section>
      ${store.get("placeres", null) ? "" : `<a class="row nudge" href="#/place">${tile("target")}<span><strong>Darajangizni aniqlang</strong><small>${mine} ni o‘zingiz tanlagansiz. Test uni aniq ko‘rsatadi, 15–40 daqiqa.</small></span>${icon("right")}</a>`}
    </div><div>
      <section class="panel exam-day"><header>${tile("calendar")}<div><h2>Imtihon</h2></div>${left === null ? "" : `<a class="small-link" href="#/settings" data-part="set-profile">O‘zgartirish</a>`}</header>
        ${left === null ? `<p>Sana belgilasangiz, qancha kun qolgani shu yerda turadi.</p><a class="btn ghost" href="#/settings" data-part="set-profile">Sanani belgilash</a>`
          : left > 0 ? `<p class="big"><b>${left}</b> kun qoldi</p><p>${dayName(exam)}</p>` : left === 0 ? `<p class="big"><b>Bugun</b></p><p>Omad! Oson savollardan boshlang.</p>` : `<p>${dayName(exam)}dagi imtihon o‘tdi. Yangi sana belgilang.</p>`}</section>
      <section class="panel"><header>${tile("chart")}<div><h2>Bu hafta</h2><p>${week.filter(Boolean).length ? `${week.filter(Boolean).length} kun shug‘ullandingiz` : "Birinchi yulduzni bugun yoqing"}</p></div></header>
        <div class="week" role="img" aria-label="Shu hafta ${week.filter(Boolean).length} kun shug‘ullandingiz">${days.map((x, i) => `<span class="${week[i] ? "on" : ""} ${monday + i === d ? "now" : ""}">${STAR}<small>${x}</small></span>`).join("")}</div>
        ${beginner() ? Object.keys(COURSES).map(l => bar(`${l} darslari`, courseDone(l), COURSES[l].length)).join("") : bar(`${mine} mashqlari`, sets.filter(s => solved[s.id] !== undefined).length, sets.length)}${bar("O‘rganilgan so‘zlar", wordsKnown(), deck().length)}${beginner() ? "" : bar("O‘qilgan maqolalar", ARTICLES.filter(a => read.includes(a.id)).length, ARTICLES.length)}</section>
    </div></div></div>`, "today");
}
const WHEN = { morning: "Ertalab, nonushtadan keyin", lunch: "Tushlikdan keyin", evening: "Kechki ovqatdan keyin", night: "Uxlashdan oldin" };

/* ---------- Practice list ---------- */
let viewLv = null; // the level open on the practice page, when it is not the learner's own
function practice() {
  const lv = viewLv || level(), solved = store.get("solved", {});
  const row = (attr, title, note, meta = "", done = false) => { const tag = attr.startsWith("href") ? "a" : "button"; return `<${tag} class="row ${done ? "done" : ""}" ${attr}><span class="tick">${STAR}</span><span><strong>${title}</strong><small>${note}</small></span><span class="meta">${meta}</span></${tag}>`; };
  const score = (key, n) => solved[key] === undefined ? `${n} ta savol` : `${n} tadan ${solved[key]} ta to‘g‘ri`;
  const rows = t => { const all = SETS.filter(s => s.type === t && s.level === lv);
    return [...main(all), ...all.filter(s => !s.theme)].map(s => row(`data-set="${s.id}"`, s.title, canUse(s) ? score(s.id, s.questions.length) : "Bu qurilmada arabcha ovoz yo‘q", badge(lv), solved[s.id] !== undefined)).join(""); };
  const rules = lv === "B1" ? "B1" : "B2", letter = WRITING[0].tasks.find(t => t.level === lv);
  const group = (ic, title, body, note = "") => `<section class="panel"><header>${tile(ic)}<div><h2>${title}</h2>${note ? `<p>${note}</p>` : ""}</div></header><div class="list flat">${body}</div></section>`;
  show(`<div class="wrap">
    <h1>Mashqlar</h1><p class="lead">Boshqa darajadagi mashqni ham ochishingiz mumkin. Yulduz yongan bo‘lsa, mashq ishlangan.</p>
    ${beginner() ? `<a class="row nudge" href="#/course">${tile("cap")}<span><strong>Avval ${myLevel()} darsligi</strong><small>Bu yerdagi mashqlar B1 dan boshlanadi. Darslikni tugatgach, ular osonroq bo‘ladi.</small></span>${icon("right")}</a>` : ""}
    <div class="ptop"><div class="tabs" role="group" aria-label="Daraja">${LV.map(l => `<button data-view="${l}" aria-pressed="${l === lv}">${l}<small>${l === myLevel() ? "Sizning darajangiz" : LV.indexOf(l) < LV.indexOf(myLevel()) ? "Osonroq" : "Qiyinroq"}</small></button>`).join("")}</div>
    <fieldset class="two"><legend class="vh">O‘qish va tinglash mashqlari qanday ochilsin?</legend>${choice("help", "1", store.get("help", true), "Yordam bilan", "Harakatlar va lug‘at bor")}${choice("help", "", !store.get("help", true), "Imtihondagidek", "Harakatsiz, vaqt bilan")}</fieldset></div>
    <div class="cols even"><div>
      ${group("book", "O‘qish", `${rows("read")}${row('href="#/articles"', "Maqolalar", "Uzunroq matnlar: tarjima, lug‘at va ovoz bilan", `${ARTICLES.filter(a => a.level === lv).length} ta ${badge(lv)}`)}`)}
      ${group("grammar", "Grammatika", GRAMMAR.map(g => [g, g.questions.filter(q => q.level === rules).length]).filter(x => x[1]).map(([g, n]) => row(`data-set="${g.id}" data-lv="${rules}"`, g.title, score(`${g.id}-${rules}`, n), badge(rules), solved[`${g.id}-${rules}`] !== undefined)).join(""), lv === "C1" ? "C1 uchun alohida qoidalar hali yo‘q. Eng qiyinlari shular." : "")}
    </div><div>
      ${group("headphones", "Tinglash", rows("listen"))}
      ${lv === level() ? group("pen", "Yozish va gapirish", `${row('href="#/writing"', letter.title, `${letter.target}, ${WRITING.length} xil mavzu`, badge(lv))}${row('href="#/speaking"', "Suhbat", `Darajangizga mos savollar, ${SPEAKING.length} xil mavzu`, badge(lv))}`) : ""}
      ${group("exam", "O‘zingizni sinang", row('href="#/mock"', "Sinov imtihoni", "Hamma daraja uchun bitta test: 35 tinglash, 35 o‘qish, 45 + 60 daqiqa", LV.map(badge).join(" ")))}
      <section class="panel"><details class="fold"><summary>Daraja kalkulyatori</summary><div class="calc"><p>To‘rt bo‘lim ballini kiriting (0–75). Zaif bo‘limni kuchlisi qoplashi mumkin.</p>
        <div>${["Tinglash", "O‘qish", "Yozish", "Gapirish"].map(n => `<label>${n}<input type="number" min="0" max="75" inputmode="numeric" data-calc></label>`).join("")}</div>
        <p id="level" role="status"></p></div></details></section>
    </div></div></div>`, "practice");
}
function calc() {
  const v = [...document.querySelectorAll("[data-calc]")].map(i => i.value === "" ? NaN : +i.value);
  const out = $("#level");
  if (v.some(Number.isNaN)) return out.textContent = "";
  if (v.some(x => x < 0 || x > 75)) return out.textContent = "Ball 0 dan 75 gacha bo‘ladi.";
  const m = v.reduce((a, b) => a + b) / 4;
  out.innerHTML = `O‘rtacha ${m.toFixed(1).replace(".", ",")}: <strong>${m >= 65 ? "C1" : m >= 51 ? "B2" : m >= 38 ? "B1" : "B1 dan past"}</strong>`;
}

/* ---------- Test ---------- */
function start(items, opt = {}) {
  if (!items.length) return;
  hush();
  session = { items, solve: opt.solve, at: 0, picks: {}, marked: {}, cut: {}, plays: {}, help: store.get("help", true), harakat: true, key: opt.key,
    instant: items.every(x => ["grammar", "lesson"].includes(x.set.type)), end: Date.now() + items.length * PACE * 1000, done: false };
  if (location.hash === "#/test") route(); else location.hash = "#/test";
}
function startSet(id, key, lv) {
  if (id === "daily-g") {
    // B1 stays with its own rules; higher levels meet the harder ones first
    const all = ALL.filter(x => x.set.type === "grammar"), g = [...all.filter(x => level() !== "B1" && x.q.level !== "B1"), ...all.filter(x => x.q.level === "B1")], from = today() % Math.ceil(g.length / 5) * 5;
    return start(g.slice(from, from + 5), { key });
  }
  if (id === "daily-c") return start(courseReview(), { key });
  const set = [...TEXTS, ...GRAMMAR, ...LESSONS].find(s => s.id === id);
  start(set.questions.filter(q => !lv || q.level === lv).map(q => ({ q, set })), { solve: lv ? `${id}-${lv}` : id, key: key || (set.type === "grammar" ? "grammar" : "input") });
}
const secondsLeft = () => Math.max(0, Math.ceil((session.end - Date.now()) / 1000));

const tokens = (text, set, harakat) => text.split(" ").map(w => {
    if (w === "\n") return "<br>"; // between the paragraphs of an article
    const label = harakat ? w : strip(w);
    return set.gloss[bare(w)] ? `<button class="w" data-gloss="${bare(w)}">${label}</button>` : label;
  }).join(" ");
const passage = (set, full, harakat) => ar(full ? tokens(set.text, set, harakat) : strip(set.text).replace(/\n/g, "<br>"), "p", "text");
const harakatBtn = on => `<button class="link" data-act="harakat" aria-pressed="${on}">${on ? "Harakatlarni yashirish" : "Harakatlarni ko‘rsatish"}</button>`;

// Textbook questions and options may be in Uzbek with Arabic words inside
const isAr = t => /[\u0600-\u06FF]/.test(t) && !/[a-z]/i.test(t);
const question = (t, tag) => isAr(t) ? ar(t, tag, "q") : `<${tag} class="q uz">${mix(t)}</${tag}>`;
const optDir = q => q.o.some(isAr) ? "rtl" : "ltr";
const optText = o => isAr(o) ? `<span class="ar" lang="ar">${o}</span>` : `<span class="uz">${o}</span>`;

function source({ set }) {
  if (set.type === "read") return `<section class="source"><div class="tools"><span>${set.title} ${badge(set.level)}</span>${session.help ? harakatBtn(session.harakat) : ""}</div>
    ${passage(set, session.help, session.harakat)}<div id="gloss" role="status">${session.help ? "<small>Tagi chizilgan so‘zni bossangiz, ma’nosi chiqadi.</small>" : ""}</div></section>`;
  if (set.type === "listen") {
    const n = session.plays[set.id] || 0, max = session.help ? Infinity : 2, ok = set.audio || voice();
    return `<section class="source listen"><div class="tools"><span>${set.title} ${badge(set.level)}</span></div>
      <button class="play" data-act="play" ${n >= max || !ok ? "disabled" : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>${n ? "Yana tinglash" : "Tinglash"}</button>
      <p>${!ok ? "Bu qurilmada arabcha ovoz topilmadi. Matnni telefonda tinglab ko‘ring yoki tizim sozlamalaridan arabcha ovoz qo‘shing." : session.help ? "Istagancha tinglashingiz mumkin. Matn javobdan keyin ochiladi." : `Imtihondagidek 2 marta: ${Math.max(0, 2 - n)} ta qoldi.`}</p></section>`;
  }
  return "";
}

function test() {
  if (!session || session.done) { location.replace("#/practice"); return; }
  const { items, at, picks, marked, cut, instant, help } = session, item = items[at], q = item.q;
  const cuts = cut[q.id] || [], chosen = picks[q.id], shown = instant && chosen !== undefined, src = source(item), timed = !help && !instant;
  show(`<div class="wrap ${src ? "split" : "narrow"} test">
    <div class="bar"><span>${at + 1}-savol, jami ${items.length} ta</span>${timed ? `<time id="time">${clock(secondsLeft())}</time>` : ""}
      ${instant ? `<span>${q.rule && shown ? mix(q.rule) : ""} ${badge(levelOf(item))}</span>` : `<button class="link" data-act="mark" aria-pressed="${!!marked[q.id]}">${marked[q.id] ? "Belgilandi" : "Keyin qaytish"}</button>`}</div>
    ${src}
    <section class="ask">${question(q.q, "h1")}
    <div class="options" dir="${optDir(q)}">${q.o.map((o, i) => `<div class="optline ${cuts.includes(i) ? "cut" : ""}">
      <button class="opt ${shown ? (i === q.a ? "right" : i === chosen ? "wrong" : "") : chosen === i ? "picked" : ""}" data-pick="${i}" aria-pressed="${chosen === i}" ${shown ? "disabled" : ""}><i>${LETTERS[i]}</i>${optText(o)}</button>
      ${instant ? "" : `<button class="x" data-cut="${i}" aria-pressed="${cuts.includes(i)}" aria-label="${LETTERS[i]} variantni chiqarib tashlash" title="Chiqarib tashlash">✕</button>`}</div>`).join("")}</div>
    ${shown ? `<div class="why" role="status">${chosen === q.a ? "" : `<p>${mix(q.why[chosen] || `Xato. To‘g‘ri javob: ${q.o[q.a]}`)}</p>`}<p>${mix(chosen !== q.a && !q.why[chosen] ? q.why[q.a].replace(/^To‘g‘ri\. /, "") : q.why[q.a])}</p></div>` : ""}
    ${instant ? "" : `<div class="dots">${items.map((x, i) => `<button data-go="${i}" class="${picks[x.q.id] !== undefined ? "has" : ""} ${marked[x.q.id] ? "flag" : ""}" ${i === at ? 'aria-current="step"' : ""} aria-label="${i + 1}-savol${marked[x.q.id] ? ", belgilangan" : ""}">${i + 1}</button>`).join("")}</div>`}
    <div class="foot">${instant ? "<span></span>" : `<button class="btn ghost" data-act="prev" ${at ? "" : "disabled"}>Oldingi</button>`}
      ${at < items.length - 1 ? `<button class="btn" data-act="next" ${instant && !shown ? "disabled" : ""}>Keyingi</button>` : `<button class="btn" data-act="finish" ${instant && !shown ? "disabled" : ""}>Yakunlash</button>`}</div>
    <p id="warn" role="status"></p></section>
  </div>`, "test");
  clearInterval(ticker);
  if (timed) ticker = setInterval(() => {
    const el = $("#time"); if (!el) return clearInterval(ticker);
    el.textContent = clock(secondsLeft());
    if (!secondsLeft()) finish();
  }, 500);
}
function finish() {
  clearInterval(ticker); hush();
  session.done = true;
  const bad = new Set(mistakes());
  session.items.forEach(({ q }) => session.picks[q.id] === q.a ? bad.delete(q.id) : bad.add(q.id));
  store.set("mistakes", [...bad]);
  if (session.key) markDone(session.key);
  if (session.solve) store.set("solved", { ...store.get("solved", {}), [session.solve]: session.items.filter(x => session.picks[x.q.id] === x.q.a).length });
  location.hash = "#/result";
}

/* ---------- Result ---------- */
function result() {
  if (!session || !session.done) { location.replace("#/practice"); return; }
  const { items, picks } = session, ok = x => picks[x.q.id] === x.q.a, n = items.filter(ok).length;
  const pts = items.map((_, i) => items.length === 1 ? [50, 40] : [8 + 84 * i / (items.length - 1), SKY[i % SKY.length][1]]);
  const lit = pts.filter((_, i) => ok(items[i])), sets = [...new Set(items.map(x => x.set))];
  show(`<section class="night"><div class="wrap narrow">
      <h1>${n === items.length ? "Hamma yulduz yondi" : `${items.length} tadan ${n} tasi yondi`}</h1>
      <p>${n === items.length ? "Barcha javoblar to‘g‘ri." : "Xira yulduzlar — hali o‘rganadigan savollaringiz. Yulduzni bossangiz, izohi ochiladi."}</p>
      <div class="sky"><svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><polyline points="${lit.map(p => p.join()).join(" ")}"/></svg>
      ${items.map((x, i) => `<button class="star ${ok(x) ? "on" : ""}" style="left:${pts[i][0]}%;top:${pts[i][1] / .8}%" data-jump="${x.q.id}" aria-label="${i + 1}-savol: ${ok(x) ? "to‘g‘ri" : "takrorlash kerak"}">${STAR}<b>${i + 1}</b></button>`).join("")}</div>
    </div></section>
    <div class="wrap narrow review">
    ${sets.filter(s => s.text).map(s => `<section class="source" data-src="${s.id}"><div class="tools"><h2>${s.title} ${badge(s.level)}</h2>${harakatBtn(true)}</div>
      ${passage(s, true, true)}<div class="gloss" role="status"><small>Tagi chizilgan so‘zni bossangiz, ma’nosi chiqadi.</small></div>
      ${s.audio || voice() ? `<button class="btn ghost" data-shadow="${s.id}">Tinglab, ortidan takrorlash</button>` : ""}${s.src ? `<p class="hint">Manba: ${s.src}.</p>` : ""}</section>`).join("")}
    <h2>Izohlar</h2>${items.map((x, i) => reviewItem(x.q, picks[x.q.id], i + 1)).join("")}
    <div class="foot"><a class="btn ghost" href="#/today">Bugungi reja</a>${mistakes().length ? `<button class="btn" data-act="retry">Xatolarni qayta ishlash</button>` : sets[0].type === "lesson" ? "" : `<a class="btn" href="#/practice">Boshqa mashq</a>`}${sets.length === 1 && sets[0].type === "lesson" ? lessonNext(sets[0]) : ""}</div></div>`, "result");
}
function reviewItem(q, chosen, n) {
  const good = chosen === q.a;
  return `<article id="r-${q.id}" tabindex="-1"><h3>${n ? `${n}-savol` : ""}${q.rule ? `${n ? ": " : ""}${mix(q.rule)}` : ""} ${n ? `<em class="${good ? "g" : "b"}">${good ? "to‘g‘ri" : chosen === undefined ? "javob berilmagan" : "xato"}</em>` : ""}</h3>
    ${question(q.q, "p")}<ol class="explain">${q.o.map((o, i) => `<li class="${i === q.a ? "right" : i === chosen ? "wrong" : ""}">
      <div dir="${optDir(q)}"><i>${LETTERS[i]}</i>${optText(o)}</div><p>${i === chosen && !good ? "<strong>Sizning javobingiz. </strong>" : ""}${mix(q.why[i])}</p></li>`).join("")}</ol></article>`;
}
function glossBox(box, set, key, tokenText) {
  const [uz, root] = set.gloss[key], own = store.get("own", []), has = own.some(w => bare(w.ar) === key);
  box.innerHTML = `<p>${ar(tokenText.replace(/[،.؟:«»!]/g, ""), "b")} — ${uz}. Ildizi: ${ar(root)}</p><button class="link" data-add="${key}" data-in="${set.id}" ${has ? "disabled" : ""}>${has ? "So‘zlaringizda bor" : "So‘zlarimga qo‘shish"}</button>`;
}

/* ---------- Mistakes ---------- */
function mistakesPage() {
  const list = pick(mistakes());
  show(`<div class="wrap narrow review"><h1>Xatolarim</h1>${list.length
    ? `<p class="lead">Savol to‘g‘ri javob berganingizcha shu yerda turadi. Ertaga qayta ishlasangiz, bugungidan foydaliroq.</p><button class="btn" data-act="retry">Qayta ishlash</button>
       <div class="list">${list.map(({ q, set }) => `<details><summary>${badge(levelOf({ q, set }))} <span>${mix(q.rule || set.title)}</span><small>${{ read: "O‘qish", listen: "Tinglash", grammar: "Grammatika", lesson: "Darslik" }[set.type]}</small></summary>${reviewItem(q)}</details>`).join("")}</div>`
    : `<p class="lead">Hozircha xato yo‘q. Adashgan har bir savolingiz izohi bilan shu yerga tushadi.</p><a class="btn" href="#/practice">Mashq tanlash</a>`}</div>`, "mistakes");
}

/* ---------- Words: spaced repetition ---------- */
let open = false, late = []; // late: words to repeat again within this sitting
// Beginners learn the words of the lessons they finished; from B1 on those come after the exam words
const deck = () => { const seen = new Set(); return [...(beginner() ? [] : WORDS), ...lessonWords(), ...store.get("own", [])].filter(w => !seen.has(w.ar) && seen.add(w.ar)); };
function queue() {
  const s = store.get("srs", {}), d = today(), all = deck();
  const due = all.filter(w => s[w.ar] && s[w.ar].due <= d && !late.includes(w.ar));
  const seenToday = all.filter(w => s[w.ar]?.first === d).length;
  const fresh = all.filter(w => !s[w.ar]).slice(0, Math.max(0, NEW_PER_DAY - seenToday));
  return [...due, ...fresh, ...late.map(a => all.find(w => w.ar === a)).filter(Boolean)];
}
const nextStep = w => STEPS[Math.min((store.get("srs", {})[w.ar]?.box ?? 0), STEPS.length - 1)];
function words() {
  const s = store.get("srs", {}), q = queue(), w = q[0], learned = Object.values(s).filter(x => x.box >= 3).length;
  if (!w && !deck().length) return show(`<div class="wrap narrow words"><h1>So‘zlar</h1><p class="lead">Darsni tugatsangiz, uning so‘zlari shu yerga tushadi va kerakli kunda qayta so‘raladi.</p><a class="btn" href="#/course/${nextLesson().id}">Darsni ochish</a></div>`, "words");
  if (!w) {
    const next = Math.min(...Object.values(s).map(x => x.due)) - today();
    show(`<div class="wrap narrow words"><h1>So‘zlar</h1><p class="lead">Mustahkam o‘rganilgan: ${learned} ta. Jami: ${deck().length} ta.</p>
      <div class="card"><p class="mean">Bugungi so‘zlar tugadi</p><p class="ex">${next > 0 ? `Keyingi takrorlash ${next} kundan keyin. Oraliqda unutib, qayta eslash xotirani mustahkamlaydi.` : ""}</p></div>
      <div class="foot"><a class="btn" href="#/today">Bugungi reja</a></div></div>`, "words");
    return;
  }
  const recall = (s[w.ar]?.box ?? 0) >= 2; // known words are asked from Uzbek to Arabic
  const front = recall ? `<p class="mean">${w.uz}</p>${open ? ar(w.ar, "p", "word") : `<p class="ex">Arabchasini ovoz chiqarib ayting</p>`}` : `${ar(w.ar, "p", "word")}${open ? `<p class="mean">${w.uz}</p>` : ""}`;
  show(`<div class="wrap narrow words"><h1>So‘zlar</h1><p class="lead">Navbatda ${q.length} ta. Avval o‘zingiz eslang, keyin javobni oching.</p>
    <div class="card">${front}
      ${open ? `${w.note ? `<p class="note ${w.kind || ""}">${mix(w.note)}</p>` : ""}${w.ex ? ar(w.ex, "p", "sent") + `<p class="ex">${w.exuz}</p>` : ""}${w.root ? `<p class="ex">Ildizi: ${ar(w.root)}</p>` : ""}` : ""}
      ${(w.file || voice()) && (open || !recall) ? `<button class="link" data-say="${w.ar}" ${w.file ? `data-file="${w.file}"` : ""}>Talaffuzini tinglash</button>` : ""}</div>
    <div class="foot">${open ? `<button class="btn ghost" data-word="again">Bilmadim<small>hozir yana</small></button><button class="btn ghost" data-word="hard">Qiyin<small>ertaga</small></button><button class="btn" data-word="good">Bildim<small>${nextStep(w)} kundan keyin</small></button>`
      : `<button class="btn" data-word="open">Javobni ko‘rsatish</button>`}</div></div>`, "words");
}
function rate(how) {
  const w = queue()[0], s = store.get("srs", {}), d = today(), old = s[w.ar] || { box: 0, first: d };
  open = false; late = late.filter(a => a !== w.ar);
  if (how === "good") s[w.ar] = { ...old, box: Math.min(old.box + 1, STEPS.length), due: d + nextStep(w) };
  if (how === "hard") s[w.ar] = { ...old, due: d + 1 };
  if (how === "again") { s[w.ar] = { ...old, box: 0, due: d }; late.push(w.ar); }
  store.set("srs", s);
  if (!queue().length) markDone("words");
}

/* ---------- Writing ---------- */
const countWords = t => (t.trim().match(/[^\s،.؟!:«»()\-–—]+/g) || []).length;
const writingTask = id => WRITING.flatMap(w => w.tasks).find(t => t.id === id);
function writing() {
  const drafts = store.get("drafts", {}), w = topicOf("writing", WRITING);
  show(`<div class="wrap narrow writing"><h1>Yozish</h1>
    <p class="lead">Imtihonda uchala matnga 60 daqiqa beriladi. Hozir darajangizga mos bittasini yozing. Matningiz ${user ? "akkauntingizda" : "shu qurilmada"} saqlanadi.</p>
        ${topicPicker("writing", WRITING)}
    <h2>Sizga kelgan xat</h2>${ar(w.mail, "p", "text mail")}
    ${byLevel(w.tasks, t => `<section class="task"><div class="tools"><h2>${t.title}</h2><span>${badge(t.level)} ${t.target}</span></div>
      <p>${t.ask.replace(/«([^»]*[\u0600-\u06FF][^»]*)»/, (_, x) => ar(`«${x}»`))}</p>
      <details><summary>Foydali iboralar</summary><ul class="phr">${t.phrases.map(p => `<li>${ar(p[0])}<span>${p[1]}</span></li>`).join("")}</ul><p>Tayyor iboralar foydali. Yodlangan tayyor matn esa imtihonda 0 ball oladi.</p></details>
      <label class="vh" for="${t.id}">${t.title}</label><textarea id="${t.id}" lang="ar" dir="rtl" rows="${t.max <= 60 ? 5 : 10}" spellcheck="false" placeholder="اكتب هنا"></textarea>
      <p class="count" id="${t.id}-n"></p>
      <button class="btn ghost" data-check="${t.id}">Matnni tekshirish</button><div id="${t.id}-c"></div></section>`)}
    <h2>Imtihondagidek vaqt bilan</h2><p class="hint">Uchala matnni ketma-ket yozmoqchi bo‘lsangiz, soatni yoqing: ikki xatga 25, maqolaga 35 daqiqa.</p><p class="wclock" id="wclock"></p></div>`, "writing");
  w.tasks.forEach(t => { $("#" + t.id).value = drafts[t.id] || ""; showCount(t); });
  writingClock();
}
function showCount(t) {
  const n = countWords($("#" + t.id).value), el = $(`#${t.id}-n`);
  el.textContent = `${n} so‘z${n && n < t.min ? `, yana kamida ${t.min - n} ta kerak` : n > t.max ? `, ${n - t.max} ta ortiqcha` : n ? ", hajmi mos" : ""}`;
  el.classList.toggle("ok", n >= t.min && n <= t.max);
}
function checkText(id) {
  const t = writingTask(id), n = countWords($("#" + id).value), box = $(`#${id}-c`);
  if (!n) return box.innerHTML = `<p class="why">Avval bir necha gap yozing.</p>`;
  const text = $("#" + id).value, mail = topicOf("writing", WRITING).mail;
  box.innerHTML = `${analysis(text, t, mail)}
    <fieldset class="mode"><legend>Matnni ovoz chiqarib o‘qing va belgilang</legend>${[...t.check, "Fe’l va ega, sifat va ot jinsda mos"].map(c => `<label><input type="checkbox"><span>${mix(c)}</span></label>`).join("")}</fieldset>
    <p class="hint">Belgilanmagan bandni hozir tuzating. Dastur faqat shaklni ko‘radi, grammatika va mazmunga ball qo‘ymaydi. Buning uchun matnni ustozga yoki sun’iy intellektga bering.</p>
    <button class="btn ghost" data-m="copy" data-id="${id}">Savol va matndan nusxa olish</button>`;
  if (n >= 20) markDone("output");
}

/* ---------- Speaking ---------- */
// Picture pairs for part 1.2. Never picture the Prophet or the Companions here.
const PICS = {
  city: `<svg viewBox="0 0 300 190" role="img" aria-label="Birinchi rasm: shahar ko‘chasi"><rect width="300" height="190" fill="#c9d8ea"/><g fill="#54658c"><path d="M14 40h50v110H14zM76 14h44v136H76zM132 58h56v92h-56zM200 26h40v124h-40zM250 66h44v84h-44z"/></g><g fill="#f6dfa8"><path d="M22 50h10v10H22zm20 0h10v10H42zM22 74h10v10H22zm20 24h10v10H42zM84 26h10v10H84zm18 24h10v10h-10zM84 74h10v10H84zm18 24h10v10h-10zM142 70h10v10h-10zm24 22h10v10h-10zM208 40h8v10h-8zm16 26h8v10h-8zm-16 26h8v10h-8zM260 80h10v10h-10z"/></g><path fill="#3e4356" d="M0 150h300v40H0z"/><path stroke="#fff" stroke-width="3" stroke-dasharray="18 14" d="M0 170h300"/><g fill="#b4472e"><path d="M40 146h14l8-12h26l10 12h12v14H40z"/></g><g fill="#e8b04a"><path d="M170 146h70v-20h-70z"/></g><g fill="#1b2035"><circle cx="54" cy="161" r="6"/><circle cx="96" cy="161" r="6"/><circle cx="184" cy="148" r="6"/><circle cx="226" cy="148" r="6"/></g></svg>
  <svg viewBox="0 0 300 190" role="img" aria-label="Ikkinchi rasm: qishloq uyi, daraxtlar va qo‘ylar"><rect width="300" height="190" fill="#cfe6ee"/><circle cx="246" cy="38" r="18" fill="#f4c861"/><path fill="#8fb08a" d="M0 96c50-44 96-40 140-6s110 10 160-14v114H0z"/><path fill="#6b9560" d="M0 130c90-26 190 14 300-10v70H0z"/><path fill="#efe3cf" d="M60 96h74v46H60z"/><path fill="#a9573e" d="M50 98l47-32 47 32z"/><path fill="#6d4a3a" d="M90 114h16v28H90z"/><g fill="#3f6b45"><circle cx="182" cy="86" r="22"/><circle cx="26" cy="104" r="17"/></g><path fill="#6d4a3a" d="M179 104h6v32h-6zM23 118h6v24h-6z"/><g fill="#fff"><ellipse cx="206" cy="154" rx="15" ry="9"/><ellipse cx="250" cy="164" rx="15" ry="9"/></g><g fill="#333"><circle cx="222" cy="150" r="5"/><circle cx="266" cy="160" r="5"/><path d="M198 160h2v10h-2zm12 0h2v10h-2zM242 170h2v10h-2zm12 0h2v10h-2z"/></g></svg>`,
  learn: `<svg viewBox="0 0 300 190" role="img" aria-label="Birinchi rasm: gumbazli masjid va minora"><rect width="300" height="190" fill="#cfe0ee"/><path fill="#d9c9a5" d="M0 150h300v40H0z"/><path fill="#efe3cf" d="M70 88h150v66H70z"/><path fill="#3f8a94" d="M96 88c0-34 24-44 49-62 25 18 49 28 49 62z"/><path stroke="#c98f3c" stroke-width="3" d="M145 26V12"/><path fill="#c98f3c" d="M149 4a7 7 0 1 0 0 12 9 9 0 0 1 0-12z"/><path fill="#efe3cf" d="M244 44h20v110h-20z"/><path fill="#3f8a94" d="M240 44c0-14 14-16 14-28 0 12 14 14 14 28z"/><path fill="#c9b78e" d="M240 78h28v6h-28z"/><g fill="#54658c"><path d="M130 154v-30c0-10 8-14 15-20 7 6 15 10 15 20v30zM84 140v-18c0-6 5-9 9-13 4 4 9 7 9 13v18zM188 140v-18c0-6 5-9 9-13 4 4 9 7 9 13v18z"/></g><g fill="#3f6b45"><circle cx="30" cy="118" r="20"/></g><path fill="#6d4a3a" d="M27 134h6v22h-6z"/></svg>
  <svg viewBox="0 0 300 190" role="img" aria-label="Ikkinchi rasm: kitob javonlari va o‘qish stoli"><rect width="300" height="190" fill="#f1e6d2"/><path fill="#c8a57c" d="M0 158h300v32H0z"/><path fill="#7a5238" d="M18 14h264v104H18z"/><path fill="#5d3c29" d="M26 22h248v40H26zM26 70h248v40H26z"/><g fill="#b4472e"><path d="M32 30h10v32H32zM92 26h12v36H92zM168 32h10v30h-10zM236 28h12v34h-12zM58 78h12v32H58zM142 76h10v34h-10zM214 80h12v30h-12z"/></g><g fill="#3f8a94"><path d="M44 26h12v36H44zM106 34h10v28h-10zM182 26h12v36h-12zM36 82h10v28H36zM98 76h12v34H98zM182 78h10v32h-10zM250 80h10v30h-10z"/></g><g fill="#e8b04a"><path d="M62 34h10v28H62zM126 28h12v34h-12zM206 30h10v32h-10zM78 80h10v30H78zM122 78h10v32h-10zM162 82h12v28h-12zM234 76h10v34h-10z"/></g><path fill="#8f6243" d="M60 134h180v10H60zM74 144h8v36h-8zM218 144h8v36h-8z"/><path fill="#fff" d="M118 132c12-8 24-6 32 0 8-6 20-8 32 0v-10c-12-8-24-6-32 0-8-6-20-8-32 0z"/><path stroke="#9aa3b8" stroke-width="1.5" d="M150 122v10"/></svg>`,
  eid: `<svg viewBox="0 0 300 190" role="img" aria-label="Birinchi rasm: iftor dasturxoni, xurmo, suv va non"><rect width="300" height="190" fill="#24335f"/><path fill="#3a4c82" d="M96 12h108v82H96z"/><path fill="#101a36" d="M102 18h96v70h-96z"/><path fill="#f6dfa8" d="M160 32a18 18 0 1 0 10 32 22 22 0 0 1-10-32z"/><g fill="#fff"><circle cx="120" cy="36" r="2"/><circle cx="182" cy="44" r="2"/><circle cx="128" cy="70" r="2"/></g><path fill="#efe3cf" d="M20 124h260l16 44H4z"/><path fill="#b4472e" d="M4 168h292v8H4z"/><ellipse cx="92" cy="144" rx="34" ry="11" fill="#fff"/><g fill="#6b3a22"><ellipse cx="78" cy="138" rx="9" ry="5"/><ellipse cx="96" cy="136" rx="9" ry="5"/><ellipse cx="88" cy="131" rx="9" ry="5"/><ellipse cx="108" cy="140" rx="9" ry="5"/></g><path fill="#a9d3e6" d="M146 112h18l-3 38h-12z"/><path fill="#6fb0cf" d="M147 124h16l-2 26h-12z"/><ellipse cx="222" cy="144" rx="38" ry="14" fill="#d99a4e"/><ellipse cx="222" cy="142" rx="22" ry="7" fill="#c07f38"/></svg>
  <svg viewBox="0 0 300 190" role="img" aria-label="Ikkinchi rasm: hayit bezaklari, sovg‘alar va shirinliklar"><rect width="300" height="190" fill="#fbe9cf"/><path fill="none" stroke="#7a5238" stroke-width="2" d="M0 18q75 34 150 10t150 0"/><g fill="#3f8a94"><path d="M36 28l14 5-10 16zM156 27l14-2-4 18z"/></g><g fill="#b4472e"><path d="M88 35l14-1-5 17zM222 22l14 0-7 17z"/></g><g fill="#e8b04a"><path d="M124 32l13-3-3 17zM262 24l14 1-8 16z"/></g><path fill="#d7b98d" d="M0 146h300v44H0z"/><path fill="#b4472e" d="M36 96h68v60H36z"/><path fill="#f6dfa8" d="M64 96h12v60H64z"/><path fill="#f6dfa8" d="M70 96c-22-2-26-22-12-22 8 0 12 12 12 22 0-10 4-22 12-22 14 0 10 20-12 22z"/><path fill="#3f8a94" d="M112 116h48v40h-48z"/><path fill="#fff" d="M132 116h8v40h-8zM112 131h48v8h-48z"/><ellipse cx="228" cy="152" rx="50" ry="12" fill="#fff"/><g fill="#c07f38"><path d="M192 148l12-12 12 12-12 8zM216 146l12-12 12 12-12 8zM240 148l12-12 12 12-12 8zM206 134l12-10 12 10-12 8zM230 134l12-10 12 10-12 8z"/></g></svg>`
};
function stopTalk() {
  if (!talk) return;
  clearInterval(talk.timer);
  if (talk.rec?.state === "recording") talk.rec.stop();
  talk.stream?.getTracks().forEach(t => t.stop());
}
function speaking() {
  stopTalk(); talk = null;
  show(`<div class="wrap narrow"><h1>Gapirish</h1>
    <p class="lead">${steps().length} ta savolga birin-ketin javob berasiz, vaqtni sayt o‘zi yuritadi. Ovozingiz faqat shu sahifada turadi, hech qayerga yuborilmaydi.</p>
    ${topicPicker("speaking", SPEAKING)}
    ${level() === "C1" ? "" : `<fieldset class="two"><legend>Qaysi savollar?</legend>${choice("talk", "", !fullTalk, "Darajamga mos", level() === "B1" ? "1-qism: o‘zingiz haqingizda va rasmlar" : "1 va 2-qism: tanish mavzular va hikoya")}${choice("talk", "1", fullTalk, "To‘liq imtihon", "4 qismning hammasi, bahsli mavzu bilan")}</fieldset>`}
    <ul class="facts gapup"><li>To‘xtab qolsangiz, misol yoki shaxsiy tajriba qo‘shing.</li>${steps().some(s => s.part === "2") ? "<li>2-qismda oldin 1 daqiqa tayyorlanasiz. Har uch savolga javob bering.</li>" : ""}${steps().some(s => s.part === "3") ? "<li>3-qismda har ikki tomondan 2 tadan band ayting.</li>" : ""}</ul>
    <div class="foot"><button class="btn" data-talk="mic">Mikrofon bilan boshlash</button><button class="btn ghost" data-talk="nomic">Yozib olmasdan mashq qilish</button></div></div>`, "speaking");
}
async function startTalk(mic) {
  talk = { at: 0, clips: [], stream: null, note: "" };
  if (mic) try { talk.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { talk.note = "Mikrofonga ruxsat berilmadi, ovoz yozilmaydi. Mashqni davom ettirishingiz mumkin."; }
  if (document.body.dataset.page !== "speaking") return stopTalk();
  stage(steps()[0].prep ? "prep" : "answer");
}
function stage(phase) {
  const s = steps()[talk.at], secs = phase === "prep" ? s.prep : s.answer;
  talk.phase = phase; talk.end = Date.now() + secs * 1000;
  show(`<div class="wrap narrow talk"><div class="bar"><span>${s.part}-qism ${LV.includes(s.level) ? badge(s.level) : s.level}</span><time id="ttime">${clock(secs)}</time><span>${talk.at + 1} / ${steps().length}</span></div>
    <p class="phase ${phase}">${phase === "prep" ? "Tayyorlaning" : talk.stream ? "Gapiring, ovoz yozilmoqda" : "Gapiring"}</p>
    ${s.pics ? `<div class="pics">${PICS[s.pics]}</div>` : ""}${s.q.map(t => ar(t, "p", "q")).join("")}
    ${s.pro ? `<div class="sides" dir="rtl"><div><h3 lang="ar">مع</h3><ul lang="ar">${s.pro.map(x => `<li>${x}</li>`).join("")}</ul></div><div><h3 lang="ar">ضد</h3><ul lang="ar">${s.con.map(x => `<li>${x}</li>`).join("")}</ul></div></div>` : ""}
    <p class="hint">${mix(s.tip)}</p>${talk.note ? `<p class="hint">${talk.note}</p>` : ""}
    <div class="foot"><button class="btn ghost" data-talk="stop">To‘xtatish</button><button class="btn" data-talk="next">${phase === "prep" ? "Tayyorman" : "Keyingisi"}</button></div></div>`, "speaking");
  if (phase === "answer" && talk.stream) {
    const chunks = [], at = talk.at, me = talk;
    talk.rec = new MediaRecorder(talk.stream);
    talk.rec.ondataavailable = e => chunks.push(e.data);
    talk.rec.onstop = () => { me.clips[at] = URL.createObjectURL(new Blob(chunks, { type: chunks[0]?.type })); if (me.over && document.body.dataset.page === "speaking") talkResult(me); };
    talk.rec.start();
  }
  clearInterval(talk.timer);
  talk.timer = setInterval(() => {
    const left = Math.max(0, Math.ceil((talk.end - Date.now()) / 1000)), el = $("#ttime");
    if (!el) return stopTalk();
    el.textContent = clock(left);
    if (!left) nextTalk();
  }, 250);
}
function nextTalk() {
  clearInterval(talk.timer);
  if (talk.phase === "prep") return stage("answer");
  const last = talk.at === steps().length - 1;
  if (last) { talk.over = true; markDone("output"); }
  if (talk.rec?.state === "recording") talk.rec.stop();
  if (last) { stopTalk(); return talkResult(talk); }
  talk.at++; stage(steps()[talk.at].prep ? "prep" : "answer");
}
function talkResult(t) {
  show(`<div class="wrap narrow"><h1>Endi o‘zingizni tinglang</h1>
    <p class="lead">${t.clips.length ? "Har javobni tinglab, bitta narsani belgilang: qayerda to‘xtadim va nega? O‘sha savolga darhol yana bir bor javob bering." : "Qaysi savolda to‘xtab qoldingiz? O‘sha savolga hozir yana bir bor javob bering."}</p>
    ${steps().map((s, i) => `<div class="clip"><small>${s.part}-qism</small>${ar(s.q[0])}${t.clips[i] ? `<audio controls src="${t.clips[i]}"></audio>` : ""}</div>`).join("")}
    <div class="foot"><a class="btn ghost" href="#/today">Bugungi reja</a><button class="btn" data-talk="restart">Yana bir marta</button></div></div>`, "speaking");
}

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset, page = document.body.dataset.page;
  if (d.fam) { drawFamily(+d.fam); $(`[data-fam="${d.fam}"]`).focus(); }
  else if (d.level) setLevel(d.level);
  else if (d.view) { viewLv = d.view; practice(); $(`[data-view="${d.view}"]`).focus({ preventScroll: true }); }
  else if (d.set) startSet(d.set, d.key, d.lv);
  else if (d.act === "retry") start(pick(mistakes()));
  else if (d.jump) { const r = document.getElementById("r-" + d.jump); r.scrollIntoView(); r.focus({ preventScroll: true }); }
  else if (d.gloss) {
    const src = b.closest(".source"), set = src.dataset.src ? TEXTS.find(s => s.id === src.dataset.src) : session.items[session.at].set;
    src.querySelectorAll(".w").forEach(w => w.classList.toggle("on", w === b));
    glossBox(src.querySelector("#gloss, .gloss"), set, d.gloss, b.textContent);
  }
  else if (d.add) {
    const set = TEXTS.find(s => s.id === d.in), token = set.text.split(" ").find(w => bare(w) === d.add).replace(/[،.؟:«»!]/g, ""), [uz, root] = set.gloss[d.add];
    store.set("own", [...store.get("own", []), { ar: token, uz, root, note: `«${set.title}» matnidan` }]);
    b.textContent = "Qo‘shildi"; b.disabled = true;
  }
  else if (d.shadow) { const s = TEXTS.find(x => x.id === d.shadow); say(s.text, s.audio, .75); }
  else if (d.say) say(d.say, d.file);
  else if (d.word) { if (d.word === "open") open = true; else rate(d.word); words(); ($(".foot .btn:last-child")).focus({ preventScroll: true }); }
  else if (d.topic) { topic[d.kind] = +d.topic; (d.kind === "writing" ? writing : speaking)(); $(`[data-topic="${d.topic}"]`).focus({ preventScroll: true }); }
  else if (d.check) checkText(d.check);
  else if (d.talk) {
    if (d.talk === "mic" || d.talk === "nomic") startTalk(d.talk === "mic");
    else if (d.talk === "next") nextTalk();
    else speaking();
  }
  else if (d.act === "harakat" && page === "result") {
    const src = b.closest(".source"), on = b.getAttribute("aria-pressed") !== "true", set = TEXTS.find(s => s.id === src.dataset.src);
    src.querySelector(".text").outerHTML = passage(set, true, on); b.outerHTML = harakatBtn(on); src.querySelector('[data-act="harakat"]').focus();
  }
  else if (session && !session.done && page === "test") {
    const { q, set } = session.items[session.at];
    let focus = null;
    if (d.pick) {
      session.picks[q.id] = +d.pick;
      session.cut[q.id] = (session.cut[q.id] || []).filter(i => i !== +d.pick);
      focus = session.instant ? ".foot .btn:last-child" : `[data-pick="${d.pick}"]`;
    } else if (d.cut) {
      const c = session.cut[q.id] || [], i = +d.cut;
      session.cut[q.id] = c.includes(i) ? c.filter(x => x !== i) : [...c, i];
      if (session.picks[q.id] === i) delete session.picks[q.id];
      focus = `[data-cut="${i}"]`;
    } else if (d.go) { session.at = +d.go; focus = `[data-go="${d.go}"]`; }
    else if (d.act === "play" && set.audio) {
      if (!session.help && sound && !sound.paused && !sound.ended && !sound.error) return;
      const now = session; say("", set.audio); b.lastChild.textContent = "Yuklanmoqda...";
      // A listen counts only once the sound has really started
      sound.addEventListener("playing", () => { now.plays[set.id] = (now.plays[set.id] || 0) + 1; if (b.isConnected && !now.done) { test(); $('[data-act="play"]').focus({ preventScroll: true }); } }, { once: true });
      sound.addEventListener("error", () => b.lastChild.textContent = "Yuklanmadi, qayta bosing");
      return;
    }
    else if (d.act === "play") { if (say(set.text, set.audio)) session.plays[set.id] = (session.plays[set.id] || 0) + 1; focus = '[data-act="play"]'; }
    else if (d.act === "harakat") { session.harakat = !session.harakat; focus = '[data-act="harakat"]'; }
    else if (d.act === "mark") { session.marked[q.id] = !session.marked[q.id]; focus = '[data-act="mark"]'; }
    else if (d.act === "next") session.at++;
    else if (d.act === "prev") session.at--;
    else if (d.act === "finish") {
      const blank = session.items.filter(x => session.picks[x.q.id] === undefined).length;
      if (blank && !session.warned) {
        session.warned = true;
        $("#warn").textContent = `${blank} ta savol javobsiz. Taxmin qilish bo‘sh qoldirishdan yaxshi. Shunday ham yakunlash uchun yana bir marta bosing.`;
        return;
      }
      return finish();
    } else return;
    const sameText = session.items[session.at].set === set;
    test();
    if (focus) $(focus)?.focus({ preventScroll: true });
    else { if (!sameText || innerWidth > 860) scrollTo(0, 0); else $(".ask").scrollIntoView(); app.focus({ preventScroll: true }); }
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.matches("[data-calc]")) calc();
  if (t.name === "help") store.set("help", !!t.value);
  if (t.name === "talk") { fullTalk = !!t.value; speaking(); $("[name=talk]:checked").focus({ preventScroll: true }); }
  if (t.tagName === "TEXTAREA") { store.set("drafts", { ...store.get("drafts", {}), [t.id]: t.value }); showCount(writingTask(t.id)); }
});
document.addEventListener("submit", e => { e.preventDefault(); if (e.target.id === "profile") saveProfile(e.target); });

const ROUTES = { "": home, "#/": home, "#/today": todayPage, "#/practice": practice, "#/test": test, "#/result": result, "#/mistakes": mistakesPage, "#/words": words, "#/writing": writing, "#/speaking": speaking, "#/mock": mockPage, "#/articles": articles, "#/level": levelPage, "#/settings": settingsPage, "#/login": () => authPage("login"), "#/signup": () => authPage("signup"), "#/place": placePage, "#/course": coursePage };
function route() { clearInterval(ticker); hush(); stopTalk(); open = false; const [, kind, id] = location.hash.match(/^#\/(articles|course)\/([\w-]+)$/) || []; !level() && !["#/place", "#/login", "#/signup"].includes(location.hash) ? levelPage() : id ? (kind === "course" ? lesson : article)(id) : (ROUTES[location.hash] || home)(); scrollTo(0, 0); }
addEventListener("hashchange", () => { if (location.hash === "#app") return app.focus(); route(); app.focus({ preventScroll: true }); });
// The voice list can arrive late: refresh pages that depend on it
window.speechSynthesis?.addEventListener?.("voiceschanged", () => { if (["today", "practice", "test", "words"].includes(document.body.dataset.page) && [document.body, app].includes(document.activeElement)) route(); });
initShell(); initNoise(); startAccount();
