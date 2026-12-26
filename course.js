// The textbook for beginners (#/course): lessons of course-a1.js and course-a2.js. Every lesson ends with six questions that run
// as an ordinary exercise, so mistakes and results are kept like the rest. Loaded before app.js and uses its helpers.
const COURSES = { A1: COURSE_A1, A2: COURSE_A2 };
let seed = 7; // the right option is written first in the files; mix the places the same way on every visit
const shuffled = ([q, o, why, rule], id) => {
  const order = o.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return { id, q, rule, o: order.map(i => o[i]), a: order.indexOf(0), why: order.map(i => i ? "" : `To‘g‘ri. ${why}`) };
};
const LESSONS = Object.entries(COURSES).flatMap(([level, list]) => list.map((l, n) => ({
  id: l.id, type: "lesson", level, n: n + 1, title: l.title, data: l, questions: l.quiz.map((x, i) => shuffled(x, `${l.id}-q${i + 1}`)) })));
const lessonOf = id => LESSONS.find(l => l.id === id);
const lessonDone = l => store.get("solved", {})[l.id] !== undefined;
const courseDone = lv => LESSONS.filter(l => l.level === lv && lessonDone(l)).length;
// The first unfinished lesson from the learner's level on, then any unfinished one, then the last lesson
const nextLesson = () => { const left = LESSONS.filter(l => !lessonDone(l)); return left.find(l => myLevel() !== "A2" || l.level === "A2") || left[0] || LESSONS.at(-1); };
const lessonWords = () => LESSONS.filter(lessonDone).flatMap(l => l.data.words.map(([ar, uz, note], i) => ({ ar, uz, note, file: `audio/${l.id}-w${i + 1}.mp3` })));
// Five questions from finished lessons, others every day
function courseReview() {
  const all = LESSONS.filter(lessonDone).flatMap(set => set.questions.map(q => ({ q, set }))), from = today() * 5;
  return all.length ? Array.from({ length: 5 }, (_, i) => all[(from + i) % all.length]) : [];
}
function courseTasks(d) {
  const done = store.get("log", {})[d] || [], next = nextLesson(), last = LESSONS.filter(lessonDone).at(-1), due = queue().length;
  return [
    { key: "input", ic: "cap", short: "Dars", title: done.includes("input") ? "Dars" : `${next.n}-dars`, note: done.includes("input") ? "Bugungi dars o‘tildi" : next.title, href: `#/course/${next.id}`, min: 15 },
    { key: "words", ic: "words", short: "So‘zlar", title: "So‘zlarni takrorlash", note: due ? `Bugun ${due} ta so‘z navbatda` : last ? "Bugunga so‘z qolmadi" : "Birinchi darsdan keyin ochiladi", href: "#/words", min: 5 },
    { key: "grammar", ic: "grammar", short: "Takror", title: "O‘tilganini takrorlash", note: last ? "O‘tilgan darslardan 5 ta savol" : "Birinchi darsdan keyin ochiladi", ...(last ? { set: "daily-c" } : { href: `#/course/${next.id}` }), min: 3 },
    { key: "output", ic: "mic", short: "O‘qish", title: "Ovoz chiqarib o‘qish", note: `«${(last || next).data.text.title}»: tinglang va takrorlab o‘qing.`, href: `#/course/${(last || next).id}`, min: 5 }
  ];
}

let viewCourse = null;
function coursePage() {
  const lv = viewCourse || (myLevel() === "A2" ? "A2" : "A1"), list = LESSONS.filter(l => l.level === lv), n = courseDone(lv), now = list.find(l => !lessonDone(l)), solved = store.get("solved", {}), up = { A1: "A2", A2: "B1" }[lv];
  show(`<div class="wrap narrow"><h1>Darslik</h1><p class="lead">Har darsda so‘zlar, qoida, qisqa matn va 6 ta savol bor. Bitta dars 15 daqiqacha. Tartib bilan borsangiz osonroq, lekin istalgan darsni ochish mumkin.</p>
    <div class="tabs duo" role="group" aria-label="Daraja">${Object.keys(COURSES).map(l => `<button data-course="${l}" aria-pressed="${l === lv}">${l}<small>${courseDone(l)} / ${COURSES[l].length} dars</small></button>`).join("")}</div>
    ${n === list.length ? `<section class="why"><strong>${lv} darsligi tugadi.</strong><p>${lv === "A1" ? "Endi A2 darsligiga o‘tishingiz mumkin." : "Endi B1 mashqlariga o‘tishingiz mumkin. Daraja testi tayyor ekaningizni ko‘rsatadi."}</p>${myLevel() === lv ? `<p><button class="btn" data-level="${up}">${up} ga o‘tish</button></p>` : ""}</section>` : ""}
    <div class="list">${list.map(l => { const ok = lessonDone(l); return `<a class="row ${ok ? "done" : ""}" href="#/course/${l.id}">${ok ? `<span class="tile lit">${STAR}</span>` : `<span class="tile num">${l.n}</span>`}<span><strong>${l.n}. ${l.title}</strong><small>${l.data.goal}</small></span><span class="meta">${ok ? `${solved[l.id]} / ${l.questions.length}` : l === now ? "Boshlash" : ""}</span></a>`; }).join("")}</div>
    <p class="hint">Darslar hali ustoz tekshiruvidan o‘tmagan, ovoz kompyuterniki.</p></div>`, "course");
}
const lessonNext = l => { const next = LESSONS[LESSONS.indexOf(l) + 1]; return next ? `<a class="btn" href="#/course/${next.id}">${next.level === l.level ? "Keyingi dars" : `${next.level}: 1-dars`}</a>` : `<a class="btn" href="#/course">Darslik</a>`; };

const pairs = t => `<ul class="pairs">${t.map(([a, uz]) => `<li>${ar(a)}<span>${mix(uz)}</span></li>`).join("")}</ul>`;
function lesson(id) {
  const l = lessonOf(id); if (!l) return location.replace("#/course");
  const x = l.data, prev = LESSONS[LESSONS.indexOf(l) - 1];
  // A letter that does not join the next one has no separate shape at the start
  const letters = x.letters ? `<section><h2>Harflar</h2><div class="tscroll" tabindex="0" role="region" aria-label="Harflar jadvali"><table class="letters"><thead><tr><th>Harf</th><th>Nomi va tovushi</th><th>Boshida</th><th>O‘rtada</th><th>Oxirida</th></tr></thead>
    <tbody>${x.letters.map(([c, name, sounds, joins]) => `<tr><td>${ar(c, "b")}</td><td><strong>${name}</strong><small>${sounds}</small></td><td>${ar(joins ? c + "ـ" : c)}</td><td>${ar("ـ" + c + (joins ? "ـ" : ""))}</td><td>${ar("ـ" + c)}</td></tr>`).join("")}</tbody></table></div></section>` : "";
  const wordList = `<section><h2>So‘zlar</h2><p class="hint">So‘zni bossangiz, talaffuzi eshitiladi. Darsni tugatsangiz, ular «So‘zlar» bo‘limiga tushadi.</p>
    <div class="wgrid">${x.words.map(([a, uz, note], i) => `<button data-c="word" data-file="audio/${id}-w${i + 1}.mp3">${ar(a, "b")}<span>${uz}</span>${note ? `<small>${mix(note)}</small>` : ""}</button>`).join("")}</div></section>`;
  const rules = `<section><h2>Qoida</h2>${x.rules.map(r => `<article class="panel rule"><h3>${mix(r.h)}</h3><p>${mix(r.p)}</p>${r.t ? pairs(r.t) : ""}</article>`).join("")}</section>`;
  show(`<div class="wrap narrow lesson"><a class="back" href="#/course">Hamma darslar</a>
    <h1>${mix(x.title)}</h1><p class="sub"><small>${badge(l.level)} ${l.n}-dars. ${x.goal}</small></p>
    ${letters}${x.letters ? rules + wordList : wordList + rules}
    <section><h2>${x.text.title}</h2><div class="tools"><button class="btn ghost" data-c="text" data-file="audio/${id}-t.mp3">${icon("play")}Tinglash</button><button class="link" data-c="uz" aria-pressed="true">Tarjimani yashirish</button></div>
      <ol class="lines ${x.text.talk ? "talk2" : ""}">${x.text.lines.map(([a, uz]) => `<li>${ar(a, "p")}<p class="ltr">${uz}</p></li>`).join("")}</ol>
      <p class="hint">Avval tinglang, keyin har qatorni ovoz chiqarib takrorlang. Oxirida tarjimani yashirib, yana bir marta o‘qing.</p><button class="btn ghost" data-c="read">Ovoz chiqarib o‘qidim</button></section>
    <div class="foot">${prev ? `<a class="btn ghost" href="#/course/${prev.id}">Oldingi dars</a>` : "<span></span>"}<button class="btn" data-set="${id}">${lessonDone(l) ? "Savollarni qayta ishlash" : `Tushundimmi? ${l.questions.length} ta savol`}</button></div></div>`, "lesson");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-c], [data-course]"); if (!b) return;
  const d = b.dataset;
  if (d.course) { viewCourse = d.course; coursePage(); $(`[data-course="${d.course}"]`).focus({ preventScroll: true }); }
  else if (d.c === "word" || d.c === "text") {
    if (d.c === "text" && b.classList.contains("on")) return hush(); // a second tap stops the text
    say("", d.file); const mine = sound; b.classList.add("on");
    for (const ev of ["ended", "pause", "error"]) mine.addEventListener(ev, () => b.classList.remove("on"));
    mine.addEventListener("error", () => toast("Ovoz yuklanmadi. Internetni tekshirib, qayta bosing."));
  }
  else if (d.c === "uz") { const hide = b.getAttribute("aria-pressed") === "true"; b.setAttribute("aria-pressed", !hide); b.textContent = hide ? "Tarjimani ko‘rsatish" : "Tarjimani yashirish"; $(".lines").classList.toggle("bare", hide); }
  else if (d.c === "read") { markDone("output"); b.disabled = true; b.textContent = "Belgilandi"; }
});
