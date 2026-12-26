// Level test (#/place). Each part climbs while the learner passes and steps down after a failed block, so everybody
// meets questions near their own level. State is saved after every answer. Loaded before app.js and uses its helpers.
const placeState = () => { const p = store.get("place", null); return p && Array.isArray(p.blocks) && p.blocks.length ? p : null; };
const PORDER = ["lang", "read", "listen"], RANK = { A2: 0, B1: 1, B2: 2, C1: 3 };
// A block: { part, lv, picks }; picks holds option numbers, -1 for "I do not know"
const blockItems = b => b.part === "lang" ? LANG[b.lv].map(q => ({ q })) : PARTS[b.part].sets[b.lv].flatMap(id => { const set = SETS.find(s => s.id === id); return set.questions.map(q => ({ q, set })); });
const blockRight = b => blockItems(b).filter((x, i) => b.picks[i] === x.q.a).length;
// Two thirds right: with four options a pure guesser gets there about once in twenty-five blocks of six
const blockPassed = b => blockRight(b) >= Math.ceil(blockItems(b).length * 2 / 3);
// Highest level passed in a part; null: none
const partLevel = (p, part) => p.skip && part === "listen" ? "skip" : p.blocks.filter(b => b.part === part && blockPassed(b)).map(b => b.lv).sort((a, b) => RANK[b] - RANK[a])[0] || null;
const atLeastB1 = l => LV.includes(l) ? l : "B1";

// The next block, or null when the test is over
function nextBlock(p) {
  const last = p.blocks.at(-1), make = (part, lv) => ({ part, lv, picks: [] });
  if (!last) return make("lang", "B1");
  if (!(p.skip && last.part === "listen")) {
    const all = PARTS[last.part].levels, lv = all[all.indexOf(last.lv) + (blockPassed(last) ? 1 : -1)];
    if (lv && !p.blocks.some(b => b.part === last.part && b.lv === lv)) return make(last.part, lv);
  }
  // Basic questions were too hard: longer texts would only discourage
  if (last.part === "lang" && !partLevel(p, "lang")) return null;
  const part = PORDER[PORDER.indexOf(last.part) + 1];
  return part ? make(part, atLeastB1(partLevel(p, last.part))) : null;
}
// Overall level: the middle one of three parts; when listening was skipped, the mean rounded down
function placeResult(p) {
  const skills = Object.fromEntries(PORDER.map(k => [k, partLevel(p, k)]));
  const r = PORDER.filter(k => skills[k] !== "skip").map(k => RANK[skills[k]] ?? 0).sort((a, b) => a - b);
  return { day: today(), rank: r.length === 3 ? r[1] : Math.floor((r[0] + r[1]) / 2), low: !skills.lang, skills };
}
const placeName = r => r.rank ? LV[r.rank - 1] : r.low ? "A1" : "A2";

let pick1 = null, placeDone = null; // the option chosen but not yet sent; the finished test with its answers
function placePage() {
  const p = placeState();
  if (p) return placeQuestion(p);
  if (placeDone) return placeEnd(placeDone);
  show(`<div class="wrap narrow place"><h1>Daraja testi</h1>
    <p class="lead">Uch qism, jami 15–40 daqiqa. Oxirida umumiy darajangizni va har ko‘nikma darajasini ko‘rasiz.</p>
    <dl class="pskills"><div><dt>1. Grammatika va so‘z boyligi</dt><dd>6–18 savol</dd></div><div><dt>2. O‘qish</dt><dd>1–3 matn</dd></div><div><dt>3. Tinglash</dt><dd>2–6 yozuv</dd></div></dl>
    <ul class="facts"><li>Lug‘at va tarjimondan foydalanmang, aks holda daraja noto‘g‘ri chiqadi.</li><li>Bilmasangiz, taxmin qilmang: «Bilmayman»ni bosing.</li><li>Savollar qiyinlashsa, bu yaxshi belgi: demak, yaxshi javob beryapsiz.</li><li>Tinglash uchun quloqchin tayyorlang. Har yozuv 2 marta eshittiriladi.</li><li>To‘xtab qolsangiz, keyin shu joydan davom etasiz.</li></ul>
    <div class="foot"><a class="btn ghost" href="#/level">Orqaga</a><button class="btn" data-p="start">Testni boshlash</button></div></div>`, "place");
}
function placeQuestion(p) {
  const b = p.blocks.at(-1), items = blockItems(b), at = b.picks.length, { q, set } = items[at], n = p.blocks.reduce((s, x) => s + x.picks.length, 0) + 1;
  const plays = set ? p.plays[set.id] || 0 : 0;
  pick1 = null;
  show(`<div class="wrap narrow place"><h1 class="vh">Daraja testi: ${PARTS[b.part].title}</h1><div class="bar"><span>${n}-savol</span><a href="#/level">To‘xtatib turish</a></div>
    <ol class="pstages">${PORDER.map((k, i) => `<li class="${k === b.part ? "now" : i < PORDER.indexOf(b.part) ? "past" : ""}" ${k === b.part ? 'aria-current="step"' : ""}>${PARTS[k].title}</li>`).join("")}</ol>
    ${b.part === "read" ? `<section class="source">${ar(strip(set.text), "p", "text")}</section>` : ""}
    ${b.part === "listen" ? `<section class="source listen"><button class="play" data-p="play" ${plays >= 2 ? "disabled" : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg><span>${plays ? "Yana tinglash" : "Tinglash"}</span></button>
      <p id="pleft">${2 - plays} marta tinglash qoldi.</p>${p.blocks.some(x => x.part === "listen" && x.picks.length) ? "" : `<button class="link" data-p="skip">Hozir tinglay olmayman, bu qismsiz yakunlash</button>`}</section>` : ""}
    ${ar(q.q, "h2", "q")}
    <div class="options" dir="rtl">${q.o.map((o, i) => `<button class="opt" data-p="pick" data-i="${i}" aria-pressed="false"><i>${LETTERS[i]}</i><span lang="ar">${o}</span></button>`).join("")}</div>
    <div class="foot"><button class="btn ghost" data-p="none">Bilmayman</button><button class="btn" data-p="next" disabled>Keyingi</button></div></div>`, "place");
}
function answerPlace(choice) {
  const p = placeState(), b = p.blocks.at(-1), items = blockItems(b), old = items[b.picks.length].set;
  b.picks.push(choice);
  if (b.picks.length === items.length) { const next = nextBlock(p); if (!next) return finishPlace(p); p.blocks.push(next); }
  store.set("place", p);
  const now = p.blocks.at(-1), set = blockItems(now)[now.picks.length].set;
  if (set !== old) hush();
  placeQuestion(p);
  if (set !== old || !set) scrollTo(0, 0); else $(".place h2.q").scrollIntoView({ block: "center" });
  app.focus({ preventScroll: true });
}
function finishPlace(p) {
  hush();
  p.blocks = p.blocks.filter(b => b.picks.length === blockItems(b).length);
  placeDone = { p, r: placeResult(p) };
  store.set("placeres", placeDone.r); store.set("place", null);
  placeEnd(placeDone); scrollTo(0, 0); app.focus({ preventScroll: true });
}
function placeEnd({ p, r }) {
  const go = LV[Math.max(0, r.rank - 1)], tested = PORDER.filter(k => r.skills[k] !== "skip" && p.blocks.some(b => b.part === k)), rank = k => RANK[r.skills[k]] ?? 0;
  const low = Math.min(...tested.map(rank)), weak = tested.filter(k => rank(k) === low), uneven = tested.some(k => rank(k) > low);
  const text = { 0: r.low ? "Hozircha asosiy so‘z va qoidalarni mustahkamlash kerak. Saytdagi matnlar B1 dan boshlanadi, shuning uchun parallel ravishda boshlang‘ich darslik yoki ustoz bilan ishlang."
      : "Asoslarni bilasiz, B1 ga oz qoldi. B1 mashqlarini «Yordam bilan» rejimida, lug‘at va harakatlar bilan ishlang.",
    1: "Kundalik mavzudagi oddiy matnlarni tushunasiz. Keyingi maqsad — B2.", 2: "Maqola va suhbatlarning asosiy fikrini mustaqil tushunasiz. Keyingi maqsad — C1.", 3: "Murakkab matnlarni ham yaxshi tushunasiz. Endi yozish va gapirishga ko‘proq e’tibor bering." }[r.rank];
  show(`<div class="wrap narrow place review"><h1>Darajangiz: ${placeName(r)}</h1><p class="lead">${text}</p>
    <dl class="pskills">${PORDER.map(k => `<div><dt>${PARTS[k].title}</dt><dd>${tested.includes(k) ? (LV.includes(r.skills[k]) ? badge(r.skills[k]) : r.skills[k] === "A2" ? "A2" : k === "lang" ? "A1" : "B1 dan past") : "Tekshirilmadi"}</dd></div>`).join("")}</dl>
    ${uneven ? `<p class="why">Ko‘proq ishlash kerak: <b>${weak.map(k => PARTS[k].title.toLowerCase()).join(", ")}</b>.</p>` : ""}
    <div class="foot"><a class="btn ghost" href="#/level">Boshqa daraja tanlash</a><button class="btn" data-level="${go}">${go} mashqlarini boshlash</button></div>
    <p class="hint">Bu rasmiy sertifikat emas, taxminiy baho. Yozish va gapirish tekshirilmadi: ularni ustoz baholagani ishonchli.${r.skills.listen === "skip" ? " Tinglash qismisiz natija kamroq aniq." : ""}</p>
    <h2>Javoblaringiz</h2>${p.blocks.map(b => { const items = blockItems(b); return `<details><summary>${PARTS[b.part].title}, ${b.lv} <small>${blockRight(b)} / ${items.length}</small></summary>${items.map(({ q, set }, i) => { const c = b.picks[i], ok = c === q.a, why = [].concat(q.why);
      return `${set && set !== items[i - 1]?.set ? ar(set.text, "p", "text") : ""}<article><h3>${i + 1}-savol <em class="${ok ? "g" : "b"}">${ok ? "to‘g‘ri" : c < 0 ? "bilmayman" : "xato"}</em></h3>${ar(q.q, "p", "mq")}
        ${ok || c < 0 ? "" : `<p>Sizning javobingiz: ${ar(q.o[c])}</p>`}<p>To‘g‘ri javob: ${ar(q.o[q.a], "b")}</p><p class="why">${mix((why[q.a] ?? why[0]).replace(/^To‘g‘ri\. /, ""))}</p></article>`; }).join("")}</details>`; }).join("")}</div>`, "place");
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-p]"); if (!b) return;
  const d = b.dataset;
  if (d.p === "start") { placeDone = null; store.set("place", { blocks: [nextBlock({ blocks: [] })], plays: {} }); placeQuestion(placeState()); scrollTo(0, 0); app.focus({ preventScroll: true }); }
  else if (d.p === "pick") {
    pick1 = +d.i; $("[data-p=next]").disabled = false;
    document.querySelectorAll("[data-p=pick]").forEach(x => { x.classList.toggle("picked", x === b); x.setAttribute("aria-pressed", x === b); });
  }
  else if (d.p === "none") answerPlace(-1);
  else if (d.p === "next" && pick1 !== null) answerPlace(pick1);
  else if (d.p === "skip") { const p = placeState(); p.skip = true; finishPlace(p); }
  else if (d.p === "play") {
    if (sound && !sound.paused && !sound.ended && !sound.error) return; // a listen is not wasted by a second tap
    const p = placeState(), x = p.blocks.at(-1), set = blockItems(x)[x.picks.length].set, label = b.querySelector("span");
    say("", set.audio); label.textContent = "Yuklanmoqda...";
    // A listen counts only once the sound has really started. The page may have moved to the next question by then
    sound.addEventListener("playing", () => {
      const now = placeState(); if (!now) return;
      const n = now.plays[set.id] = (now.plays[set.id] || 0) + 1; store.set("place", now);
      const btn = $("[data-p=play]"); if (!btn) return;
      btn.querySelector("span").textContent = "Yana tinglash"; btn.disabled = n >= 2; $("#pleft").textContent = `${Math.max(0, 2 - n)} marta tinglash qoldi.`;
    }, { once: true });
    sound.addEventListener("error", () => { label.textContent = "Yuklanmadi, qayta bosing"; });
  }
});
