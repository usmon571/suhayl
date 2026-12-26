// Checks the content in data.js: node check.js
const fs = require("fs"), vm = require("vm");
const { SETS: PRACTICE, GRAMMAR, WORDS, WRITING, SPEAKING } = vm.runInNewContext(fs.readFileSync(__dirname + "/data.js", "utf8") + ";({SETS,GRAMMAR,WORDS,WRITING,SPEAKING})");
const ARTICLES = vm.runInNewContext(fs.readFileSync(__dirname + "/articles.js", "utf8") + ";ARTICLES"), SETS = [...PRACTICE, ...ARTICLES];
const bare = t => t.replace(/[\u064B-\u0652\u0670]/g, "").replace(/[،.؟:«»!]/g, "");
const bad = [], fail = (where, what) => bad.push(`${where}: ${what}`);
const unique = (list, name) => list.forEach((x, i) => list.indexOf(x) !== i && fail(name, `takror ${x}`));

const sets = [...SETS, ...GRAMMAR], questions = sets.flatMap(s => s.questions);
unique(sets.map(s => s.id), "set id"); unique(questions.map(q => q.id), "question id"); unique(WORDS.map(w => w.ar), "word");
unique(WORDS.map(w => bare(w.ar)), "word without harakat");
for (const q of questions) {
  if (![3, 4].includes(q.o.length) || q.why.length !== q.o.length) fail(q.id, "options and explanations");
  if (new Set(q.o).size !== q.o.length) fail(q.id, "same option twice");
  const right = q.why.map((w, i) => w.startsWith("To‘g‘ri.") ? i : -1).filter(i => i >= 0);
  if (right.length !== 1 || right[0] !== q.a) fail(q.id, `answer ${q.a}, explained as ${right}`);
}
// Level test: six language questions per level, enough reading and listening for every level
const { LANG, PARTS } = vm.runInNewContext(fs.readFileSync(__dirname + "/place-data.js", "utf8") + ";({LANG,PARTS})"), placeItems = Object.values(LANG).flat();
unique([...questions, ...placeItems].map(q => q.id), "level test id");
for (const l of PARTS.lang.levels) if (LANG[l]?.length !== 6) fail("level test " + l, "6 questions expected");
for (const q of placeItems) if (q.o.length !== 4 || new Set(q.o).size !== 4 || !q.o[q.a] || !q.why) fail(q.id, "options");
for (const k of ["read", "listen"]) for (const l of PARTS[k].levels) {
  const sets = PARTS[k].sets[l].map(id => PRACTICE.find(s => s.id === id));
  if (sets.some(s => s?.type !== k || s.level !== l) || sets.flatMap(s => s.questions).length < 4) fail(`level test ${k} ${l}`, "sets");
}
for (const s of SETS) if (!["B1", "B2", "C1"].includes(s.level)) fail(s.id, "no level");
for (const q of GRAMMAR.flatMap(g => g.questions)) if (!["B1", "B2", "C1"].includes(q.level)) fail(q.id, "no level");
for (const s of SETS) {
  const tokens = s.text.split(" ").map(bare);
  for (const k of Object.keys(s.gloss)) if (!tokens.includes(k)) fail(s.id, `gloss ${k} is not in the text`);
  if (s.theme && !s.src) fail(s.id, "no source");
}
for (const a of ARTICLES) {
  if (!a.ar || !a.about) fail(a.id, "missing title");
  a.paras.forEach(([ar, uz], i) => {
    if (!ar || !uz) fail(a.id, `paragraph ${i + 1} without text or translation`);
    // A word of three or more letters without any harakat is most likely a slip
    for (const w of ar.split(" ")) if (/[\u0621-\u064A]{3}/.test(w) && !/[\u064B-\u0652]/.test(w)) fail(a.id, `no harakat: ${w}`);
    if (!fs.existsSync(`${__dirname}/audio/${a.id}-${i + 1}.mp3`)) fail(a.id, `no recording for paragraph ${i + 1}`);
  });
}
for (const w of WORDS) if (!w.uz || !w.root || !w.ex || !w.exuz) fail(w.ar, "missing field");
unique(WRITING.flatMap(w => w.tasks.map(t => t.id)), "writing id");
for (const s of SPEAKING) if (s.steps.length !== 8) fail(s.title, "8 steps expected");
const text = ["data.js", "articles.js", "mock-data.js", "mock.js", "reader.js", "level.js", "shell.js", "account.js", "privacy.html", "noise.js", "place.js", "place-data.js", "course.js", "course-a1.js", "course-a2.js"].map(f => fs.readFileSync(`${__dirname}/${f}`, "utf8").replace(/<link .*/g, "")).join("\n");
for (const m of text.matchAll(/[og]['`ʻʼ]/g)) fail("apostrophe", text.slice(m.index - 15, m.index + 10));

// Mock exam: the agency's part sizes, valid answers, bank options used once
const MOCKS = vm.runInNewContext(fs.readFileSync(__dirname + "/mock-data.js", "utf8") + ";MOCKS"), SIZES = { listen: "8,6,4,5,6,6", read: "6,8,6,9,6" };
const audio = f => { if (!fs.existsSync(`${__dirname}/${f}`)) fail(f, "no recording"); };
SETS.filter(s => s.type === "listen").forEach(s => audio(s.audio));
for (const m of MOCKS) for (const [k, sizes] of Object.entries(SIZES)) {
  if (m[k].map(p => p.items.length).join() !== sizes) fail(`${m.id} ${k}`, "part sizes");
  m[k].forEach((p, i) => {
    const where = `${m.id} ${k} ${i + 1}`;
    for (const x of p.items) {
      const o = x.o || p.bank;
      if (!o?.[x.a] || !x.why || new Set(o).size !== o.length) fail(where, `item ${x.q || x.o}`);
      if (p.tracks && !p.tracks[x.t]) fail(where, "no track");
    }
    if (p.bank) unique(p.items.map(x => x.a), where);
    (p.tracks || []).forEach((_, t) => audio(`audio/${m.id}-${i + 1}-${t + 1}.mp3`));
  });
}

// Textbook: 12 lessons per level, every lesson complete and recorded
const COURSE = [["course-a1.js", "COURSE_A1"], ["course-a2.js", "COURSE_A2"]].map(([f, n]) => vm.runInNewContext(fs.readFileSync(`${__dirname}/${f}`, "utf8") + ";" + n)), lessons = COURSE.flat();
unique([...sets, ...lessons].map(s => s.id), "lesson id"); unique(lessons.flatMap(l => l.words.map(w => w[0])), "lesson word");
if (lessons.flatMap(l => (l.letters || []).map(x => x[0])).join("") !== "ابتثجحخدذرزسشصضطظعغفقكلمنهوي") fail("course", "alphabet");
for (const c of COURSE) if (c.length !== 12) fail("course", "12 lessons expected");
for (const l of lessons) {
  if (!l.title || !l.ar || !l.goal || !l.rules.length || !l.text.title || l.quiz.length !== 6) fail(l.id, "incomplete lesson");
  const lines = [...l.words, ...l.rules.flatMap(r => r.t || []), ...l.text.lines];
  if (lines.some(x => !x[0] || !x[1]) || l.rules.some(r => !r.h || !r.p)) fail(l.id, "missing text");
  for (const w of lines.flatMap(x => x[0].split(" "))) if (/[\u0621-\u064A]{3}/.test(w) && !/[\u064B-\u0652]/.test(w)) fail(l.id, `no harakat: ${w}`);
  for (const [q, o, why, rule] of l.quiz) if (!q || o.length !== 4 || new Set(o).size !== 4 || !why || !rule) fail(l.id, `question ${q}`);
  l.words.forEach((_, i) => audio(`audio/${l.id}-w${i + 1}.mp3`)); audio(`audio/${l.id}-t.mp3`);
}

const at = {}; questions.filter(q => q.o.length === 4).forEach(q => at[q.a] = (at[q.a] || 0) + 1);
console.log(`sets ${PRACTICE.length}, articles ${ARTICLES.length}, lessons ${lessons.length}, grammar ${GRAMMAR.length}, questions ${questions.length}, words ${WORDS.length}, writing ${WRITING.length}, speaking ${SPEAKING.length}; answers`, at);
console.log(bad.length ? bad.join("\n") : "OK"); process.exit(bad.length ? 1 : 0);
