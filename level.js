// The learner's level: asked on the first visit (#/level), then every page puts work of that level first. Loaded before app.js.
const LEVELS = {
  B1: { name: "Oddiy matnlarni tushunaman", can: "Qisqa hikoya va e’lonlarni sekin o‘qiyman, ko‘p so‘zni lug‘atdan qarayman. Endi boshlayotganlar ham shuni tanlasin.",
    ex: "فِي أُوزْبَكِسْتَانَ يَبْدَأُ كُلُّ شَيْءٍ بِكُوبٍ مِنَ الشَّايِ." },
  B2: { name: "Maqola va suhbatni tushunaman", can: "Asosiy fikrni lug‘atsiz ilg‘ayman, o‘z fikrimni sababi bilan yoza olaman.",
    ex: "قَبْلَ أَنْ يَنْتَشِرَ الوَرَقُ، كَانَ النَّاسُ يَكْتُبُونَ عَلَى الجُلُودِ وَالبَرْدِيِّ." },
  C1: { name: "Murakkab matnlarni ham tushunaman", can: "Uzun matndagi nozik ma’nolarni sezaman, bahsli mavzuda bemalol gapiraman va yozaman.",
    ex: "تَبْدُو مُعْظَمُ التَّطْبِيقَاتِ مَجَّانِيَّةً، غَيْرَ أَنَّنَا نَدْفَعُ ثَمَنَهَا بِعُمْلَةٍ أُخْرَى هِيَ الِانْتِبَاهُ." }
};
const LV = Object.keys(LEVELS), CHECK = ["r1", "r2", "r3"]; // CHECK: one reading set per level for the short level test
const level = () => { const l = store.get("level", null); return LV.includes(l) ? l : null; };
const levelOf = ({ q, set }) => q.level || set.level;
const badge = l => `<b class="lv lv-${l}" title="${l} daraja">${l}</b>`;
// The learner's own level first; the other levels stay one tap away
const byLevel = (list, row) => { const mine = level(), rows = l => list.filter(x => x.level === l).map(row).join("");
  return rows(mine) + LV.filter(l => l !== mine).map(l => `<details class="more"><summary>${badge(l)} ${LV.indexOf(l) < LV.indexOf(mine) ? "Osonroq" : "Qiyinroq"} <small>${list.filter(x => x.level === l).length} ta</small></summary>${rows(l)}</details>`).join(""); };
let placed = null; // the level suggested by the short test

function levelPage() {
  const mine = level(), hint = placed || mine;
  show(`<div class="wrap narrow levels"><h1>${placed ? `Sizga ${placed} daraja mos` : mine ? "Darajangizni o‘zgartirish" : "Arabchani qay darajada bilasiz?"}</h1>
    <p class="lead">${placed ? "Bu qisqa testning taxminiy xulosasi. Rozi bo‘lsangiz, shu darajani bosing. Boshqasini tanlasangiz ham bo‘ladi."
      : mine ? "Mashq, test va maqolalar yangi darajaga moslanadi. Natijalaringiz saqlanib qoladi."
      : "Suhayl arab tili milliy sertifikatiga (B1–C1) tayyorlaydi. Darajangizni bossangiz, sizga mos mashq, test va maqolalarni ko‘rsatamiz. Keyin istalgan payt o‘zgartirasiz."}</p>
    ${LV.map(l => `<button class="lcard ${l === hint ? "on" : ""}" data-level="${l}" ${l === hint ? 'aria-current="true"' : ""}><span class="ltop">${badge(l)}<strong>${LEVELS[l].name}</strong>${l === hint ? `<small>${placed ? "Tavsiya" : "Hozirgi"}</small>` : ""}</span>
      <span>${LEVELS[l].can}</span>${ar(LEVELS[l].ex, "span", "lex")}</button>`).join("")}
    <button class="row" data-act="place"><span><strong>${placed ? "Testni qayta ishlash" : "Bilmayman, tekshirib ko‘raman"}</strong><small>1 tadan 3 tagacha qisqa matn, har birida 3 ta savol. Matn sizga qiyin bo‘lsa, test o‘zi to‘xtaydi.</small></span><span class="meta">3–10 daqiqa</span></button>
    ${placed && session?.place ? `<p><a href="#/result">Test javoblari va izohlari</a></p>` : ""}</div>`, "level");
}
function setLevel(l) {
  const first = !level(); store.set("level", l); placed = null; viewLv = null;
  // On the first visit the learner goes on to the page the link was for
  if (first && !["", "#/", "#/level", "#/test", "#/result"].includes(location.hash)) { route(); app.focus({ preventScroll: true }); }
  else location.hash = "#/today";
}

/* ---------- Short level test: three questions per level, stops at the first text that is too hard ---------- */
const startPlace = () => start(CHECK.flatMap(id => { const set = SETS.find(s => s.id === id); return set.questions.map(q => ({ q, set })); }), { place: true });
const passed = i => session.items.slice(i, i + 3).filter(x => session.picks[x.q.id] === x.q.a).length >= 2;
// Called after a text's last question: true when the test is over
const placeOver = () => session.at % 3 === 2 && (session.at === session.items.length - 1 || !passed(session.at - 2));
function finishPlace() {
  session.items = session.items.slice(0, session.at + 1); session.done = true;
  placed = LV[Math.max(0, session.items.length / 3 - 1 - (passed(session.at - 2) ? 0 : 1))];
  location.hash = "#/level";
}
