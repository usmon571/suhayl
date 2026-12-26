// The learner's level: asked on the first visit (#/level), then every page puts work of that level first. Loaded before app.js.
const LEVELS = {
  B1: { name: "Oddiy matnlarni tushunaman", can: "Qisqa hikoya va e’lonlarni sekin o‘qiyman, ko‘p so‘zni lug‘atdan qarayman.",
    ex: "فِي أُوزْبَكِسْتَانَ يَبْدَأُ كُلُّ شَيْءٍ بِكُوبٍ مِنَ الشَّايِ." },
  B2: { name: "Maqola va suhbatni tushunaman", can: "Asosiy fikrni lug‘atsiz ilg‘ayman, o‘z fikrimni sababi bilan yoza olaman.",
    ex: "قَبْلَ أَنْ يَنْتَشِرَ الوَرَقُ، كَانَ النَّاسُ يَكْتُبُونَ عَلَى الجُلُودِ وَالبَرْدِيِّ." },
  C1: { name: "Murakkab matnlarni ham tushunaman", can: "Uzun matndagi nozik ma’nolarni sezaman, bahsli mavzuda bemalol gapiraman va yozaman.",
    ex: "تَبْدُو مُعْظَمُ التَّطْبِيقَاتِ مَجَّانِيَّةً، غَيْرَ أَنَّنَا نَدْفَعُ ثَمَنَهَا بِعُمْلَةٍ أُخْرَى هِيَ الِانْتِبَاهُ." }
};
const LV = Object.keys(LEVELS);
// Below the exam levels the learner works through the textbook (course.js)
const BASE = {
  A1: { name: "Endi boshlayapman", can: "Harflarni bilmayman yoki endi o‘rganyapman. Alifbo, salomlashish, oila, kundalik ishlar: 12 dars.", ex: "أَنَا طَالِبٌ." },
  A2: { name: "O‘qiy olaman, oddiy gap tuzaman", can: "Harflarni bilaman, qisqa gaplarni tushunaman. O‘tgan va kelasi zamon, bozor, safar, sog‘liq: 12 dars.", ex: "ذَهَبْتُ إِلَى السُّوقِ مَعَ أُمِّي." }
};
const ALL_LEVELS = { ...BASE, ...LEVELS };
// myLevel: what the learner chose, A1 to C1. level: the level of the exercises, texts and topics, which start at B1
const myLevel = () => { const l = store.get("level", null); return Object.hasOwn(ALL_LEVELS, l) ? l : null; };
const beginner = () => Object.hasOwn(BASE, myLevel());
const level = () => { const l = myLevel(); return l && beginner() ? "B1" : l; };
const levelOf = ({ q, set }) => q.level || set.level;
const badge = l => `<b class="lv lv-${l}" title="${l} daraja">${l}</b>`;
// The learner's own level first; the other levels stay one tap away
const byLevel = (list, row, cls = "") => { const mine = level(), rows = l => `<div class="${cls}">${list.filter(x => x.level === l).map(row).join("")}</div>`;
  return rows(mine) + LV.filter(l => l !== mine).map(l => `<details class="more"><summary>${badge(l)} ${LV.indexOf(l) < LV.indexOf(mine) ? "Osonroq" : "Qiyinroq"} <small>${list.filter(x => x.level === l).length} ta</small></summary>${rows(l)}</details>`).join(""); };

function levelPage() {
  placeDone = null; // the next visit to #/place starts a new test
  const mine = myLevel(), res = store.get("placeres", null), going = placeState();
  show(`<div class="wrap narrow levels"><h1>${mine ? "Darajangiz" : "Avval darajangizni aniqlaymiz"}</h1>
    <p class="lead">${mine ? "Mashq, test va maqolalar shu darajaga moslanadi. O‘zgartirsangiz, natijalaringiz saqlanib qoladi."
      : "Suhayl arab tili milliy sertifikatiga (B1–C1) tayyorlaydi. Yangi boshlovchilar uchun A1 va A2 darsligi bor. Darajangizga qarab mos dars, mashq va maqolalarni ko‘rsatamiz."}</p>
    ${!mine && guest() ? `<p class="lead">Akkauntingiz bormi? <a href="#/login">Kiring</a>, darajangiz va natijalaringiz tiklanadi.</p>` : ""}
    <section class="lcard advise"><span class="ltop"><strong>${going ? "Boshlagan testingiz turibdi" : res ? "Testni qayta topshirish" : "Daraja testidan o‘ting"}</strong>${res || going ? "" : "<small>Tavsiya</small>"}</span>
      <p>${res && !going ? `Oxirgi natija: <b>${placeName(res)}</b>, ${new Date(res.day * 864e5).toLocaleDateString("ru-RU", { timeZone: "UTC" })}. Bir oydan keyin qayta topshirsangiz, o‘sishingiz ko‘rinadi.`
        : "Grammatika, so‘z boyligi, o‘qish va tinglash tekshiriladi. Savollar javobingizga qarab qiyinlashadi yoki osonlashadi. 15–40 daqiqa ketadi."}</p>
      <a class="btn" href="#/place">${going ? "Davom ettirish" : "Testga o‘tish"}</a></section>
    <h2>${mine ? "Boshqa daraja tanlash" : "Yoki darajangizni o‘zingiz tanlang"}</h2>
    ${mine ? "" : `<p class="hint">Darajangizni aniq bilsangiz. Testni keyin ham topshirsa bo‘ladi.</p>`}
    ${Object.keys(ALL_LEVELS).map(l => `<button class="lcard" data-level="${l}" ${l === mine ? 'aria-current="true"' : ""}><span class="ltop">${badge(l)}<strong>${ALL_LEVELS[l].name}</strong>${l === mine ? "<small>Hozirgi</small>" : ""}</span>
      <span>${ALL_LEVELS[l].can}</span>${ar(ALL_LEVELS[l].ex, "span", "lex")}</button>`).join("")}</div>`, "level");
}
function setLevel(l) {
  const first = !myLevel(); store.set("level", l); viewLv = null;
  // On the first visit the learner goes on to the page the link was for
  if (first && !["", "#/", "#/level", "#/place"].includes(location.hash)) { route(); app.focus({ preventScroll: true }); }
  else location.hash = "#/today";
}
