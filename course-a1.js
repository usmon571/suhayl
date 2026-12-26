// Textbook for A1 (#/course). course-a2.js has the same shape, course.js draws the pages.
// letters: [letter, name, sound, joins the next letter?]; words: [Arabic, Uzbek, note?];
// rules: { h: title, p: text, t: [[Arabic, Uzbek], ...] }; text: { title, talk: two speakers take turns, lines: [[Arabic, Uzbek], ...] };
// quiz: [question, options with the RIGHT ONE FIRST (course.js mixes them), explanation, rule].
// Recordings: audio/<id>-w<number>.mp3 for words and audio/<id>-t.mp3 for the text, made by make-audio.py.
const COURSE_A1 = [
{ id: "c1-1", title: "Harflar: ا dan خ gacha", ar: "الحُرُوفُ ١", goal: "Yettita harf va uchta qisqa unlini o‘qiysiz",
  letters: [["ا", "alif", "cho‘ziq «aa»", false], ["ب", "ba", "b", true], ["ت", "ta", "t", true], ["ث", "sa", "til uchi tishlar orasida, ingliz «think»dagi kabi", true], ["ج", "jim", "j", true], ["ح", "ha", "bo‘g‘iz o‘rtasidan, jarangsiz «h»", true], ["خ", "xo", "x", true]],
  rules: [
    { h: "O‘ngdan chapga", p: "Arabcha o‘ngdan chapga yoziladi va harflar bir-biriga ulanadi. Shuning uchun bitta harfning so‘z boshida, o‘rtasida va oxirida shakli biroz o‘zgaradi. Nuqtalar esa o‘zgarmaydi: ularga qarab taniysiz." },
    { h: "Uchta qisqa unli", p: "Qisqa unlilar harf emas, harfning ustiga yoki ostiga qo‘yiladigan belgi. Ular harakat deyiladi.", t: [["بَ", "ba — fatha, ustida: «a»"], ["بِ", "bi — kasra, ostida: «i»"], ["بُ", "bu — damma, ustida: «u»"]] },
    { h: "Alif", p: "Fathadan keyin kelgan alif «a»ni ikki barobar cho‘zadi: بَ — «ba», بَا — «baa»." }],
  words: [["بَابٌ", "eshik", "baab. O‘zbekcha «bob» shundan"], ["أَبٌ", "ota", "ab"], ["أَخٌ", "aka yoki uka", "ax"], ["أُخْتٌ", "opa yoki singil", "uxt"], ["تَاجٌ", "toj", "taaj"], ["حُبٌّ", "sevgi", "hubb. «Muhabbat» bilan ildizi bir"]],
  text: { title: "Bo‘g‘inlab o‘qing", lines: [["بَ بِ بُ", "ba, bi, bu"], ["تَ تِ تُ", "ta, ti, tu"], ["بَا تَا ثَا", "baa, taa, saa"], ["بَابٌ", "eshik"], ["أَبٌ", "ota"], ["أَخٌ", "aka yoki uka"]] },
  quiz: [
    ["Qaysi harf «b» deb o‘qiladi?", ["ب", "ت", "ث", "ج"], "ب ning ostida bitta nuqta bor. ت da ustida ikkita, ث da ustida uchta.", "Harflar"],
    ["بُ qanday o‘qiladi?", ["bu", "ba", "bi", "baa"], "Ustidagi kichik «vergul» damma, u «u» beradi.", "Harakatlar"],
    ["Qaysi harfning nuqtasi yo‘q?", ["ح", "خ", "ج", "ت"], "ح nuqtasiz. خ ning nuqtasi ustida, ج niki ichida.", "Harflar"],
    ["بَابٌ so‘zining ma’nosi nima?", ["eshik", "ota", "toj", "kitob"], "بَابٌ — eshik. Ota esa أَبٌ.", "So‘zlar"],
    ["Qaysi bo‘g‘in cho‘ziq?", ["تَا", "تَ", "تِ", "تُ"], "Fathadan keyin alif kelsa, unli cho‘ziladi: تَا — «taa».", "Cho‘ziq unli"],
    ["«Aka yoki uka» qaysi so‘z?", ["أَخٌ", "أَبٌ", "أُخْتٌ", "تَاجٌ"], "أَخٌ — aka yoki uka, أُخْتٌ — opa yoki singil.", "So‘zlar"]] },

{ id: "c1-2", title: "Harflar: د dan ظ gacha", ar: "الحُرُوفُ ٢", goal: "Yana o‘nta harf, sukun va shaddani o‘qiysiz",
  letters: [["د", "dol", "d", false], ["ذ", "zol", "til uchi tishlar orasida, ingliz «this»dagi kabi", false], ["ر", "ro", "r", false], ["ز", "zay", "z", false], ["س", "sin", "s", true], ["ش", "shin", "sh", true], ["ص", "sod", "qalin s", true], ["ض", "dod", "qalin d", true], ["ط", "to", "qalin t", true], ["ظ", "zo", "qalin z, til uchi tishlar orasida", true]],
  rules: [
    { h: "Ulanmaydigan harflar", p: "Olti harf o‘zidan keyingi harfga ulanmaydi: ا د ذ ر ز و . Ulardan keyin yozuv uziladi, lekin so‘z davom etaveradi: دَرْسٌ — bitta so‘z." },
    { h: "Qalin harflar", p: "ص ض ط ظ aytilganda tilning orqa qismi ko‘tariladi, ovoz yo‘g‘onlashadi. Yonidagi «a» ham «o»ga yaqinlashadi. Ularni ingichka jufti bilan solishtirib tinglang: س va ص, ت va ط." },
    { h: "Sukun va shadda", p: "Sukun unli yo‘qligini, shadda esa harf ikki marta aytilishini bildiradi.", t: [["دَرْ", "dar — ر ustida sukun"], ["دَرَّ", "darra — ر ustida shadda"]] }],
  words: [["دَرْسٌ", "dars", "dars"], ["جَارٌ", "qo‘shni", "jaar"], ["رَأْسٌ", "bosh", "ra’s. O‘zbekcha «rais» bilan ildizi bir"], ["شَارِعٌ", "ko‘cha", "shaari’"], ["خُبْزٌ", "non", "xubz"], ["صَبَاحٌ", "tong, ertalab", "sabaah"], ["أَرْضٌ", "yer", "ard"], ["بَطَاطِسُ", "kartoshka", "bataatis"]],
  text: { title: "O‘qib mashq qiling", lines: [["سَ صَ", "ingichka «sa», qalin «so»"], ["تَ طَ", "ingichka «ta», qalin «to»"], ["دَ ضَ", "ingichka «da», qalin «do»"], ["دَرْسٌ", "dars"], ["خُبْزٌ", "non"], ["صَبَاحٌ", "ertalab"]] },
  quiz: [
    ["Qaysi harf keyingi harfga ulanmaydi?", ["ر", "س", "ص", "ط"], "ر ulanmaydigan olti harfdan biri: ا د ذ ر ز و .", "Ulanish"],
    ["Harf ustidagi shadda nimani bildiradi?", ["Harf ikki marta aytiladi", "Harf o‘qilmaydi", "Unli cho‘ziladi", "So‘z tugaydi"], "Shadda harfni ikkilantiradi: دَرَّ — «darra».", "Shadda"],
    ["Qaysi harf qalin «s»?", ["ص", "س", "ش", "ز"], "ص — qalin s, س — oddiy s.", "Harflar"],
    ["خُبْزٌ nima?", ["non", "dars", "yer", "ko‘cha"], "خُبْزٌ — non.", "So‘zlar"],
    ["ش qanday o‘qiladi?", ["sh", "s", "z", "j"], "Uchta nuqtali ش — «sh», nuqtasiz س — «s».", "Harflar"],
    ["«Ertalab, tong» qaysi so‘z?", ["صَبَاحٌ", "شَارِعٌ", "جَارٌ", "رَأْسٌ"], "صَبَاحٌ — tong. جَارٌ — qo‘shni, شَارِعٌ — ko‘cha.", "So‘zlar"]] },

{ id: "c1-3", title: "Harflar: ع dan ي gacha", ar: "الحُرُوفُ ٣", goal: "Alifboni tugatasiz va butun so‘zlarni o‘qiysiz",
  letters: [["ع", "ayn", "bo‘g‘iz siqilib chiqadi, o‘zbekchada yo‘q", true], ["غ", "g‘ayn", "g‘", true], ["ف", "fa", "f", true], ["ق", "qof", "q", true], ["ك", "kof", "k", true], ["ل", "lom", "l", true], ["م", "mim", "m", true], ["ن", "nun", "n", true], ["ه", "ha", "yengil h", true], ["و", "vov", "v (lab bilan), cho‘ziq «uu»", false], ["ي", "yo", "y, cho‘ziq «ii»", true]],
  rules: [
    { h: "Cho‘ziq unlilar", p: "Uchta harf unlini cho‘zadi. Cho‘ziqlik ma’noni o‘zgartirishi mumkin, shuning uchun uni qisqartirmang.", t: [["بَا", "baa"], ["بِي", "bii"], ["بُو", "buu"]] },
    { h: "Tanvin", p: "So‘z oxiridagi qo‘sh belgi tanvin deyiladi, u «n» tovushini qo‘shadi. Gap oxirida to‘xtaganda odatda aytilmaydi: كِتَابٌ — «kitaabun», to‘xtaganda «kitaab».", t: [["كِتَابٌ", "kitaabun"], ["كِتَابٍ", "kitaabin"], ["كِتَابًا", "kitaaban"]] },
    { h: "Bog‘langan ta va hamza", p: "ة faqat so‘z oxirida keladi, to‘xtaganda «a» yoki «ah» eshitiladi: مَدْرَسَةٌ — «madrasa». Hamza ء ovozning qisqa uzilishi, ko‘pincha alif ustida turadi: أَ إِ أُ." }],
  words: [["كِتَابٌ", "kitob", "kitaab"], ["قَلَمٌ", "ruchka, qalam", "qalam"], ["بَيْتٌ", "uy", "bayt"], ["مَاءٌ", "suv", "maa’"], ["عَيْنٌ", "ko‘z", "ayn"], ["يَدٌ", "qo‘l", "yad"], ["مَدْرَسَةٌ", "maktab", "madrasa. O‘zbekcha «madrasa» emas, oddiy maktab ham"], ["وَلَدٌ", "o‘g‘il bola", "valad"], ["لُغَةٌ", "til (so‘zlashuv)", "lug‘a. «Lug‘at» shundan"]],
  text: { title: "Endi so‘zlarni o‘qing", lines: [["كِتَابٌ", "kitob"], ["قَلَمٌ", "ruchka"], ["بَيْتٌ", "uy"], ["مَدْرَسَةٌ", "maktab"], ["وَلَدٌ وَأُخْتٌ", "o‘g‘il bola va singil"], ["كِتَابٌ وَقَلَمٌ", "kitob va ruchka"]] },
  quiz: [
    ["«Kitob» qaysi so‘z?", ["كِتَابٌ", "بَابٌ", "بَيْتٌ", "قَلَمٌ"], "كِتَابٌ — kitob: ك ت ا ب.", "So‘zlar"],
    ["بِي qanday o‘qiladi?", ["bii", "bi", "baa", "buu"], "Kasradan keyingi ي unlini cho‘zadi.", "Cho‘ziq unli"],
    ["Qaysi harf so‘z oxiridagina keladi?", ["ة", "ه", "ت", "ن"], "ة — bog‘langan ta, faqat so‘z oxirida: مَدْرَسَةٌ.", "ة harfi"],
    ["مَدْرَسَةٌ nima?", ["maktab", "kutubxona", "uy", "til"], "مَدْرَسَةٌ — oddiy maktab ham.", "So‘zlar"],
    ["Tanvin qaysi tovushni qo‘shadi?", ["n", "m", "t", "h"], "كِتَابٌ — «kitaabun»: oxirida «n» eshitiladi.", "Tanvin"],
    ["Qaysi biri «q» harfi?", ["ق", "ف", "غ", "ك"], "ق ustida ikki nuqta bor. ف da bitta.", "Harflar"]] },

{ id: "c1-4", title: "Salomlashish va tanishuv", ar: "التَّعَارُفُ", goal: "Salomlashasiz, ismingizni aytasiz va so‘raysiz",
  words: [["السَّلَامُ عَلَيْكُمْ", "assalomu alaykum"], ["أَهْلًا وَسَهْلًا", "xush kelibsiz"], ["اِسْمٌ", "ism"], ["أَنَا", "men"], ["أَنْتَ", "sen (erkakka)"], ["أَنْتِ", "sen (ayolga)"], ["هُوَ", "u (erkak)"], ["هِيَ", "u (ayol)"], ["طَالِبٌ", "talaba, o‘quvchi", "«Tolib» shundan"], ["مُعَلِّمٌ", "o‘qituvchi", "«Muallim» shundan"], ["كَيْفَ", "qanday"], ["شُكْرًا", "rahmat"]],
  rules: [
    { h: "Gapda «-man» yo‘q", p: "Arabchada hozirgi zamonda «bo‘lmoq» fe’li aytilmaydi. Ikki so‘zni yonma-yon qo‘ysangiz, gap tayyor.", t: [["أَنَا طَالِبٌ.", "Men talabaman."], ["هُوَ مُعَلِّمٌ.", "U o‘qituvchi."]] },
    { h: "Erkak va ayol", p: "Arabchada «sen» va «u» ikki xil bo‘ladi. Kasb bildirgan so‘zga ayol uchun ة qo‘shiladi.", t: [["أَنْتَ طَالِبٌ.", "Sen talabasan (erkak)."], ["أَنْتِ طَالِبَةٌ.", "Sen talabasan (ayol)."]] },
    { h: "Ism so‘rash", p: "مَا — «nima». Ism ham shu so‘z bilan so‘raladi.", t: [["مَا اسْمُكَ؟", "Isming nima? (erkakka)"], ["مَا اسْمُكِ؟", "Isming nima? (ayolga)"], ["اِسْمِي عُمَرُ.", "Ismim Umar."]] }],
  text: { title: "Birinchi uchrashuv", talk: true, lines: [["السَّلَامُ عَلَيْكُمْ.", "Assalomu alaykum."], ["وَعَلَيْكُمُ السَّلَامُ.", "Va alaykum assalom."], ["مَا اسْمُكَ؟", "Isming nima?"], ["اِسْمِي عُمَرُ. وَأَنْتَ؟", "Ismim Umar. Senchi?"], ["اِسْمِي خَالِدٌ. كَيْفَ حَالُكَ؟", "Ismim Xolid. Ahvoling qanday?"], ["بِخَيْرٍ، الحَمْدُ لِلَّهِ. هَلْ أَنْتَ طَالِبٌ؟", "Yaxshi, alhamdulillah. Sen talabamisan?"], ["نَعَمْ، أَنَا طَالِبٌ.", "Ha, men talabaman."], ["أَهْلًا وَسَهْلًا!", "Xush kelibsan!"]] },
  quiz: [
    ["Ayoldan ismini qanday so‘raysiz?", ["مَا اسْمُكِ؟", "مَا اسْمُكَ؟", "كَيْفَ حَالُكَ؟", "هَلْ أَنْتَ طَالِبٌ؟"], "Ayolga murojaatda ـكِ, erkakka ـكَ aytiladi.", "Ism so‘rash"],
    ["«Men talabaman» (erkak) qaysi gap?", ["أَنَا طَالِبٌ.", "أَنْتَ طَالِبٌ.", "هُوَ طَالِبٌ.", "أَنَا مُعَلِّمٌ."], "أَنَا — men, طَالِبٌ — talaba. «-man» alohida aytilmaydi.", "Oddiy gap"],
    ["هِيَ ______ .", ["طَالِبَةٌ", "طَالِبٌ", "مُعَلِّمٌ", "وَلَدٌ"], "هِيَ — ayol haqida, shuning uchun ة kerak: طَالِبَةٌ.", "Muannas"],
    ["كَيْفَ حَالُكَ؟ savoliga javob qaysi?", ["بِخَيْرٍ، الحَمْدُ لِلَّهِ.", "اِسْمِي عُمَرُ.", "نَعَمْ، أَنَا طَالِبٌ.", "أَنَا مُعَلِّمٌ."], "كَيْفَ حَالُكَ — «ahvoling qanday», javobi «yaxshi».", "Suhbat"],
    ["Suhbatda Xolid kim?", ["Talaba", "O‘qituvchi", "Umarning akasi", "Qo‘shni"], "Xolid: نَعَمْ، أَنَا طَالِبٌ — «Ha, men talabaman».", "Matn"],
    ["شُكْرًا nima?", ["rahmat", "salom", "xush kelibsiz", "yaxshi"], "شُكْرًا — rahmat. «Shukr» bilan ildizi bir.", "So‘zlar"]] },

{ id: "c1-5", title: "Bu nima? Bu kim?", ar: "مَا هَذَا؟", goal: "Narsa va odamni ko‘rsatib, nomini so‘raysiz",
  words: [["هَذَا", "bu (muzakkar)"], ["هَذِهِ", "bu (muannas)"], ["مَا", "nima"], ["مَنْ", "kim"], ["هَلْ", "«-mi?» so‘rog‘i"], ["نَعَمْ", "ha"], ["لَا", "yo‘q"], ["كُرْسِيٌّ", "stul", "«Kursi» shundan"], ["سَيَّارَةٌ", "mashina"], ["هَاتِفٌ", "telefon"], ["حَقِيبَةٌ", "sumka"], ["سَاعَةٌ", "soat"]],
  rules: [
    { h: "Har bir otning jinsi bor", p: "Narsalar ham muzakkar (erkak) yoki muannas (ayol) jinsida bo‘ladi. Oxirida ة bo‘lsa, deyarli har doim muannas.", t: [["كِتَابٌ", "kitob — muzakkar"], ["سَاعَةٌ", "soat — muannas"]] },
    { h: "هَذَا va هَذِهِ", p: "«Bu» otning jinsiga qarab tanlanadi.", t: [["هَذَا قَلَمٌ.", "Bu — ruchka."], ["هَذِهِ حَقِيبَةٌ.", "Bu — sumka."]] },
    { h: "Savol berish", p: "Narsa مَا bilan, odam مَنْ bilan so‘raladi. «Ha» yoki «yo‘q» javobini kutsangiz, gap boshiga هَلْ qo‘ying.", t: [["مَا هَذَا؟", "Bu nima?"], ["مَنْ هَذَا؟", "Bu kim?"], ["هَلْ هَذَا كِتَابٌ؟", "Bu kitobmi?"]] }],
  text: { title: "Sinfxonada", talk: true, lines: [["مَا هَذَا؟", "Bu nima?"], ["هَذَا كِتَابٌ.", "Bu — kitob."], ["وَمَا هَذِهِ؟", "Bu-chi?"], ["هَذِهِ حَقِيبَةٌ.", "Bu — sumka."], ["هَلْ هَذَا هَاتِفٌ؟", "Bu telefonmi?"], ["لَا، هَذِهِ سَاعَةٌ.", "Yo‘q, bu — soat."], ["وَمَنْ هَذَا؟", "Bu kim?"], ["هَذَا مُعَلِّمٌ.", "Bu — o‘qituvchi."]] },
  quiz: [
    ["______ سَيَّارَةٌ.", ["هَذِهِ", "هَذَا", "هُوَ", "أَنْتَ"], "سَيَّارَةٌ oxirida ة bor, demak muannas: هَذِهِ.", "هذا va هذه"],
    ["______ كُرْسِيٌّ.", ["هَذَا", "هَذِهِ", "هِيَ", "أَنْتِ"], "كُرْسِيٌّ — muzakkar: هَذَا.", "هذا va هذه"],
    ["Odamni ko‘rsatib «bu kim?» desangiz:", ["مَنْ هَذَا؟", "مَا هَذَا؟", "كَيْفَ هَذَا؟", "هَلْ هَذَا؟"], "مَنْ — kim, مَا — nima.", "Savol so‘zlari"],
    ["هَلْ هَذَا بَيْتٌ؟ — ______ ، هَذَا بَيْتٌ.", ["نَعَمْ", "لَا", "مَا", "مَنْ"], "Javob savolni tasdiqlayapti, demak «ha»: نَعَمْ.", "Savol va javob"],
    ["Qaysi ot muannas?", ["سَاعَةٌ", "قَلَمٌ", "هَاتِفٌ", "بَابٌ"], "Faqat سَاعَةٌ oxirida ة bor.", "Otning jinsi"],
    ["Matnda هَاتِفٌ deb so‘ralgan narsa aslida nima?", ["Soat", "Telefon", "Sumka", "Kitob"], "Javob: لَا، هَذِهِ سَاعَةٌ — «Yo‘q, bu soat».", "Matn"]] },

{ id: "c1-6", title: "ال artikli", ar: "ال التَّعْرِيفِ", goal: "Aniq narsa haqida gapirasiz va ال ni to‘g‘ri o‘qiysiz",
  words: [["الشَّمْسُ", "quyosh"], ["القَمَرُ", "oy"], ["مَسْجِدٌ", "masjid"], ["مَكْتَبَةٌ", "kutubxona"], ["نَافِذَةٌ", "deraza"], ["طَاوِلَةٌ", "stol"], ["مَفْتُوحٌ", "ochiq"], ["مُغْلَقٌ", "yopiq"], ["قَرِيبٌ", "yaqin"], ["بَعِيدٌ", "uzoq"]],
  rules: [
    { h: "Noaniq va aniq", p: "Tanvinli ot — «qandaydir, bir». ال qo‘shilsa, ikkalamiz biladigan aniq narsa bo‘ladi va tanvin tushadi. ال va tanvin bir so‘zda hech qachon birga kelmaydi.", t: [["بَابٌ", "bir eshik"], ["البَابُ", "(o‘sha) eshik"]] },
    { h: "To‘liq gap", p: "Ega ال bilan, kesim ال siz bo‘lsa, gap hosil bo‘ladi.", t: [["البَابُ مَفْتُوحٌ.", "Eshik ochiq."], ["المَسْجِدُ قَرِيبٌ.", "Masjid yaqin."]] },
    { h: "Quyosh va oy harflari", p: "Harflarning yarmi oldida ل aytilmaydi, uning o‘rniga keyingi harf ikkilanadi. Ular «quyosh harflari»: ت ث د ذ ر ز س ش ص ض ط ظ ل ن . Qolganlari oldida ل eshitiladi.", t: [["الشَّمْسُ", "ash-shams — ل o‘qilmaydi"], ["القَمَرُ", "al-qamar — ل o‘qiladi"]] }],
  text: { title: "Ko‘chamiz", lines: [["هَذَا بَيْتٌ.", "Bu — uy."], ["البَيْتُ قَرِيبٌ.", "Uy yaqin."], ["هَذِهِ مَكْتَبَةٌ.", "Bu — kutubxona."], ["المَكْتَبَةُ مُغْلَقَةٌ.", "Kutubxona yopiq."], ["المَسْجِدُ مَفْتُوحٌ.", "Masjid ochiq."], ["المَدْرَسَةُ بَعِيدَةٌ.", "Maktab uzoq."]] },
  quiz: [
    ["«Eshik ochiq» qaysi gap?", ["البَابُ مَفْتُوحٌ.", "البَابُ مُغْلَقٌ.", "البَابُ قَرِيبٌ.", "البَابُ بَعِيدٌ."], "مَفْتُوحٌ — ochiq, مُغْلَقٌ — yopiq.", "Oddiy gap"],
    ["Qaysi yozuv to‘g‘ri?", ["الكِتَابُ", "الكِتَابٌ", "الكِتَابٍ", "الكِتَابًا"], "ال bor joyda tanvin bo‘lmaydi.", "ال va tanvin"],
    ["Qaysi so‘zda ل eshitilmaydi?", ["الشَّمْسُ", "القَمَرُ", "البَابُ", "المَسْجِدُ"], "ش — quyosh harfi, shuning uchun «ash-shams».", "Quyosh harflari"],
    ["المَدْرَسَةُ ______ .", ["بَعِيدَةٌ", "بَعِيدٌ", "قَرِيبٌ", "مُغْلَقٌ"], "المَدْرَسَةُ muannas, kesimga ham ة qo‘shiladi.", "Moslashuv"],
    ["Matnga ko‘ra kutubxona qanday?", ["Yopiq", "Ochiq", "Uzoq", "Yaqin"], "المَكْتَبَةُ مُغْلَقَةٌ — «Kutubxona yopiq».", "Matn"],
    ["القَمَرُ nima?", ["oy", "quyosh", "deraza", "stol"], "القَمَرُ — oy, الشَّمْسُ — quyosh.", "So‘zlar"]] },

{ id: "c1-7", title: "Mening oilam", ar: "عَائِلَتِي", goal: "Oilangizni tanishtirasiz: «mening», «sening», «uning»",
  words: [["عَائِلَةٌ", "oila"], ["أُمٌّ", "ona"], ["جَدٌّ", "bobo"], ["جَدَّةٌ", "buvi"], ["اِبْنٌ", "o‘g‘il"], ["بِنْتٌ", "qiz"], ["زَوْجٌ", "er"], ["زَوْجَةٌ", "xotin"], ["طَبِيبٌ", "shifokor", "«Tabib» shundan"], ["كَبِيرٌ", "katta"], ["صَغِيرٌ", "kichik"]],
  rules: [
    { h: "Egalik qo‘shimchalari", p: "O‘zbekchadagi «kitobim, kitobing» kabi, arabchada ham egalik so‘z oxiriga qo‘shiladi. ال va tanvin tushib qoladi.", t: [["بَيْتِي", "uyim"], ["بَيْتُكَ", "uying (erkakka)"], ["بَيْتُكِ", "uying (ayolga)"], ["بَيْتُهُ", "uning uyi (erkak)"], ["بَيْتُهَا", "uning uyi (ayol)"]] },
    { h: "ة ochiladi", p: "Qo‘shimcha oldida ة oddiy ت ga aylanadi.", t: [["عَائِلَةٌ", "oila"], ["عَائِلَتِي", "oilam"]] }],
  text: { title: "Bu mening oilam", lines: [["هَذِهِ عَائِلَتِي.", "Bu — mening oilam."], ["هَذَا أَبِي. اِسْمُهُ أَحْمَدُ. هُوَ طَبِيبٌ.", "Bu — otam. Ismi Ahmad. U shifokor."], ["وَهَذِهِ أُمِّي. اِسْمُهَا مَرْيَمُ. هِيَ مُعَلِّمَةٌ.", "Bu esa onam. Ismi Maryam. U o‘qituvchi."], ["هَذَا أَخِي حَسَنٌ. هُوَ طَالِبٌ.", "Bu — akam Hasan. U talaba."], ["وَهَذِهِ أُخْتِي فَاطِمَةُ. هِيَ صَغِيرَةٌ.", "Bu — singlim Fotima. U kichkina."], ["جَدِّي وَجَدَّتِي فِي سَمَرْقَنْدَ.", "Bobom va buvim Samarqandda."]] },
  quiz: [
    ["«Mening uyim» qanday aytiladi?", ["بَيْتِي", "بَيْتُكَ", "بَيْتُهُ", "بَيْتُهَا"], "ـِي — «mening».", "Egalik"],
    ["هَذِهِ أُخْتِي. ______ فَاطِمَةُ.", ["اِسْمُهَا", "اِسْمُهُ", "اِسْمِي", "اِسْمُكَ"], "Singil ayol jinsida: ـهَا — «uning».", "Egalik"],
    ["عَائِلَةٌ + ـِي = ?", ["عَائِلَتِي", "عَائِلَةِي", "عَائِلِي", "عَائِلَهِي"], "Qo‘shimcha oldida ة oddiy ت ga aylanadi.", "ة ochiladi"],
    ["Matndagi ota kim bo‘lib ishlaydi?", ["Shifokor", "O‘qituvchi", "Talaba", "Savdogar"], "أَبِي ... هُوَ طَبِيبٌ — «u shifokor».", "Matn"],
    ["جَدَّةٌ kim?", ["buvi", "bobo", "ona", "qiz"], "جَدٌّ — bobo, جَدَّةٌ — buvi.", "So‘zlar"],
    ["Bobo va buvi qayerda?", ["Samarqandda", "Buxoroda", "Toshkentda", "Maktabda"], "جَدِّي وَجَدَّتِي فِي سَمَرْقَنْدَ.", "Matn"]] },

{ id: "c1-8", title: "Qayerda?", ar: "أَيْنَ؟", goal: "Narsa qayerda turganini so‘raysiz va aytasiz",
  words: [["أَيْنَ", "qayerda"], ["فِي", "ichida, -da"], ["عَلَى", "ustida"], ["تَحْتَ", "ostida"], ["أَمَامَ", "oldida"], ["بِجَانِبِ", "yonida"], ["غُرْفَةٌ", "xona"], ["مَطْبَخٌ", "oshxona"], ["حَدِيقَةٌ", "bog‘"], ["مِفْتَاحٌ", "kalit"], ["قِطَّةٌ", "mushuk"]],
  rules: [
    { h: "Joy so‘zidan keyin kasra", p: "فِي, عَلَى, تَحْتَ kabi so‘zlardan keyingi ot oxiriga kasra oladi: ـِ yoki tanvin bilan ـٍ.", t: [["البَيْتُ", "uy"], ["فِي البَيْتِ", "uyda"], ["عَلَى الطَّاوِلَةِ", "stol ustida"]] },
    { h: "Qayerda? — ...da", p: "Savol أَيْنَ bilan boshlanadi, javobda narsa avval, joy keyin keladi.", t: [["أَيْنَ الكِتَابُ؟", "Kitob qayerda?"], ["الكِتَابُ عَلَى الطَّاوِلَةِ.", "Kitob stol ustida."]] }],
  text: { title: "Kalit qayerda?", talk: true, lines: [["أَيْنَ مِفْتَاحِي؟", "Kalitim qayerda?"], ["هَلْ هُوَ فِي الحَقِيبَةِ؟", "Sumkada emasmi?"], ["لَا، الحَقِيبَةُ عَلَى الكُرْسِيِّ، وَالمِفْتَاحُ لَيْسَ فِيهَا.", "Yo‘q, sumka stul ustida, kalit unda emas."], ["هَلْ هُوَ عَلَى الطَّاوِلَةِ؟", "Stol ustidami?"], ["لَا. وَأَيْنَ القِطَّةُ؟", "Yo‘q. Mushuk qayerda?"], ["القِطَّةُ تَحْتَ الطَّاوِلَةِ، وَالمِفْتَاحُ أَمَامَ القِطَّةِ!", "Mushuk stol ostida, kalit esa mushukning oldida!"]] },
  quiz: [
    ["الكِتَابُ عَلَى ______ .", ["الطَّاوِلَةِ", "الطَّاوِلَةُ", "طَاوِلَةٌ", "الطَّاوِلَةَ"], "عَلَى dan keyin ot kasra oladi: الطَّاوِلَةِ.", "Joy so‘zlari"],
    ["«Mushuk stol ostida» qaysi gap?", ["القِطَّةُ تَحْتَ الطَّاوِلَةِ.", "القِطَّةُ عَلَى الطَّاوِلَةِ.", "القِطَّةُ أَمَامَ الطَّاوِلَةِ.", "القِطَّةُ بِجَانِبِ الطَّاوِلَةِ."], "تَحْتَ — ostida.", "Joy so‘zlari"],
    ["______ المِفْتَاحُ؟ — فِي الغُرْفَةِ.", ["أَيْنَ", "مَنْ", "كَيْفَ", "هَلْ"], "Javobda joy aytilgan, demak savol «qayerda»: أَيْنَ.", "Savol so‘zlari"],
    ["Matnda kalit qayerdan topildi?", ["Mushukning oldidan", "Sumkadan", "Stol ustidan", "Stul ustidan"], "المِفْتَاحُ أَمَامَ القِطَّةِ — «kalit mushukning oldida».", "Matn"],
    ["مَطْبَخٌ nima?", ["oshxona", "bog‘", "xona", "kalit"], "مَطْبَخٌ — ovqat pishiriladigan joy.", "So‘zlar"],
    ["«Yonida» qaysi so‘z?", ["بِجَانِبِ", "أَمَامَ", "عَلَى", "فِي"], "بِجَانِبِ — yonida, أَمَامَ — oldida.", "So‘zlar"]] },

{ id: "c1-9", title: "Qanday uy? Sifatlar", ar: "بَيْتٌ جَمِيلٌ", goal: "Narsani tasvirlaysiz: katta, yangi, chiroyli",
  words: [["جَمِيلٌ", "chiroyli"], ["جَدِيدٌ", "yangi"], ["قَدِيمٌ", "eski, qadimgi"], ["طَوِيلٌ", "uzun, baland bo‘yli"], ["قَصِيرٌ", "qisqa, past bo‘yli"], ["نَظِيفٌ", "toza"], ["أَبْيَضُ", "oq"], ["أَسْوَدُ", "qora"], ["مَدِينَةٌ", "shahar"], ["لَيْسَ", "emas"]],
  rules: [
    { h: "Sifat otdan keyin", p: "O‘zbekchada «yangi kitob», arabchada «kitob yangi» tartibida aytiladi. Sifat otga jinsda moslashadi.", t: [["كِتَابٌ جَدِيدٌ", "yangi kitob"], ["سَيَّارَةٌ جَدِيدَةٌ", "yangi mashina"]] },
    { h: "ال ikkalasida ham", p: "Ot ال bilan bo‘lsa, sifat ham ال oladi. Faqat otda bo‘lsa, u to‘liq gapga aylanadi. Farqini solishtiring.", t: [["البَيْتُ الكَبِيرُ", "katta uy (birikma)"], ["البَيْتُ كَبِيرٌ.", "Uy katta. (gap)"]] },
    { h: "«Emas»", p: "لَيْسَ gapni inkor qiladi, ayol jinsida لَيْسَتْ bo‘ladi. Undan keyingi kesim fatha oladi.", t: [["البَيْتُ لَيْسَ كَبِيرًا.", "Uy katta emas."], ["الغُرْفَةُ لَيْسَتْ كَبِيرَةً.", "Xona katta emas."]] }],
  text: { title: "Bizning uy", lines: [["هَذَا بَيْتِي. هُوَ بَيْتٌ قَدِيمٌ وَجَمِيلٌ.", "Bu — uyim. U eski va chiroyli uy."], ["البَيْتُ لَيْسَ كَبِيرًا، وَلَكِنَّهُ نَظِيفٌ.", "Uy katta emas, lekin toza."], ["أَمَامَ البَيْتِ حَدِيقَةٌ صَغِيرَةٌ.", "Uy oldida kichkina bog‘ bor."], ["غُرْفَتِي جَدِيدَةٌ، وَفِيهَا نَافِذَةٌ كَبِيرَةٌ.", "Xonam yangi, unda katta deraza bor."], ["بِجَانِبِ النَّافِذَةِ قِطَّةٌ صَغِيرَةٌ.", "Deraza yonida kichkina mushuk bor."]] },
  quiz: [
    ["«Yangi mashina» qaysi birikma?", ["سَيَّارَةٌ جَدِيدَةٌ", "سَيَّارَةٌ جَدِيدٌ", "جَدِيدَةٌ سَيَّارَةٌ", "سَيَّارَةٌ قَدِيمَةٌ"], "Sifat otdan keyin turadi va ة oladi.", "Sifat"],
    ["البَيْتُ الكَبِيرُ nimani anglatadi?", ["katta uy", "Uy katta.", "Uy katta emas.", "uyning kattasi"], "Ikkalasida ال bor — bu birikma. البَيْتُ كَبِيرٌ esa to‘liq gap.", "ال va sifat"],
    ["المَدِينَةُ ______ بَعِيدَةً.", ["لَيْسَتْ", "لَيْسَ", "لَا", "هَلْ"], "المَدِينَةُ muannas: لَيْسَتْ.", "«Emas»"],
    ["Matndagi uy qanday?", ["Eski va toza", "Yangi va katta", "Katta va iflos", "Yangi va kichik"], "بَيْتٌ قَدِيمٌ ... وَلَكِنَّهُ نَظِيفٌ.", "Matn"],
    ["قَصِيرٌ so‘zining aksi qaysi?", ["طَوِيلٌ", "نَظِيفٌ", "جَدِيدٌ", "جَمِيلٌ"], "قَصِيرٌ — qisqa, طَوِيلٌ — uzun.", "So‘zlar"],
    ["هَذَا قَلَمٌ ______ .", ["أَسْوَدُ", "جَدِيدَةٌ", "الجَدِيدُ", "صَغِيرَةٌ"], "قَلَمٌ muzakkar va ال siz. Ranglar أَسْوَدُ qolipida tanvin olmaydi.", "Sifat"]] },

{ id: "c1-10", title: "Sonlar va soat", ar: "الأَرْقَامُ", goal: "O‘ngacha sanaysiz va vaqtni aytasiz",
  words: [["وَاحِدٌ", "bir (١)"], ["اِثْنَانِ", "ikki (٢)"], ["ثَلَاثَةٌ", "uch (٣)"], ["أَرْبَعَةٌ", "to‘rt (٤)"], ["خَمْسَةٌ", "besh (٥)"], ["سِتَّةٌ", "olti (٦)"], ["سَبْعَةٌ", "yetti (٧)"], ["ثَمَانِيَةٌ", "sakkiz (٨)"], ["تِسْعَةٌ", "to‘qqiz (٩)"], ["عَشَرَةٌ", "o‘n (١٠)"], ["كَمْ", "qancha, nechta"], ["الآنَ", "hozir"]],
  rules: [
    { h: "Raqamlar", p: "Ko‘p arab davlatlarida raqamlar boshqacha yoziladi. Harflardan farqli, raqam chapdan o‘ngga o‘qiladi.", t: [["١ ٢ ٣ ٤ ٥", "1 2 3 4 5"], ["٦ ٧ ٨ ٩ ١٠", "6 7 8 9 10"]] },
    { h: "Soat necha?", p: "Vaqtni aytishda tartib son ishlatiladi: «beshinchi soat». Faqat «bir» boshqacha: الوَاحِدَةُ.", t: [["كَمِ السَّاعَةُ؟", "Soat necha?"], ["السَّاعَةُ الوَاحِدَةُ.", "Soat bir."], ["السَّاعَةُ الثَّانِيَةُ.", "Soat ikki."], ["السَّاعَةُ الثَّالِثَةُ.", "Soat uch."], ["السَّاعَةُ الخَامِسَةُ.", "Soat besh."], ["السَّاعَةُ السَّابِعَةُ.", "Soat yetti."]] },
    { h: "Yarim va chorak", p: "Soatdan keyin «va yarim», «va chorak» qo‘shiladi.", t: [["السَّاعَةُ الخَامِسَةُ وَالنِّصْفُ.", "Soat besh yarim."], ["السَّاعَةُ الثَّانِيَةُ وَالرُّبْعُ.", "Soat ikkidan chorak o‘tdi."]] }],
  text: { title: "Soat necha?", talk: true, lines: [["كَمِ السَّاعَةُ الآنَ؟", "Hozir soat necha?"], ["السَّاعَةُ السَّابِعَةُ.", "Soat yetti."], ["وَمَتَى الدَّرْسُ؟", "Dars qachon?"], ["الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ وَالنِّصْفِ.", "Dars sakkiz yarimda."], ["كَمْ طَالِبًا فِي الصَّفِّ؟", "Sinfda nechta talaba bor?"], ["فِي الصَّفِّ عَشَرَةُ طُلَّابٍ.", "Sinfda o‘nta talaba bor."]] },
  quiz: [
    ["خَمْسَةٌ qaysi son?", ["5", "4", "6", "8"], "خَمْسَةٌ — besh (٥).", "Sonlar"],
    ["٧ qaysi son?", ["7", "8", "6", "2"], "٧ — yetti, ٨ — sakkiz. ٧ yuqoriga, ٨ pastga ochilgan.", "Raqamlar"],
    ["«Soat uch» qaysi?", ["السَّاعَةُ الثَّالِثَةُ.", "السَّاعَةُ الثَّانِيَةُ.", "السَّاعَةُ الخَامِسَةُ.", "السَّاعَةُ الوَاحِدَةُ."], "الثَّالِثَةُ — uchinchi.", "Soat"],
    ["Matnda dars soat nechada?", ["8:30", "8:00", "7:00", "7:30"], "الثَّامِنَةِ وَالنِّصْفِ — sakkiz yarim.", "Matn"],
    ["Vaqtni qanday so‘raysiz?", ["كَمِ السَّاعَةُ؟", "أَيْنَ السَّاعَةُ؟", "مَا هَذِهِ السَّاعَةُ؟", "كَيْفَ السَّاعَةُ؟"], "كَمْ — qancha. أَيْنَ السَّاعَةُ esa «soat qayerda?».", "Soat"],
    ["Qaysi qator tartib bilan ketgan?", ["ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ", "خَمْسَةٌ، ثَلَاثَةٌ، أَرْبَعَةٌ", "سِتَّةٌ، ثَمَانِيَةٌ، سَبْعَةٌ", "تِسْعَةٌ، سَبْعَةٌ، عَشَرَةٌ"], "3, 4, 5.", "Sonlar"]] },

{ id: "c1-11", title: "Kundalik ishlar", ar: "يَوْمِي", goal: "Har kuni nima qilishingizni aytasiz",
  words: [["يَذْهَبُ", "boradi"], ["يَأْكُلُ", "yeydi"], ["يَشْرَبُ", "ichadi"], ["يَقْرَأُ", "o‘qiydi"], ["يَكْتُبُ", "yozadi"], ["يَنَامُ", "uxlaydi"], ["يَعْمَلُ", "ishlaydi"], ["يُصَلِّي", "namoz o‘qiydi"], ["كُلَّ يَوْمٍ", "har kuni"], ["ثُمَّ", "keyin, so‘ng"], ["مَسَاءٌ", "oqshom"]],
  rules: [
    { h: "Hozirgi zamon: boshiga qarang", p: "Fe’lni kim bajarayotgani birinchi harfidan bilinadi. Shuning uchun أَنَا yoki هُوَ ni aytmasa ham bo‘ladi.", t: [["أَذْهَبُ", "(men) boraman"], ["تَذْهَبُ", "(sen, erkak) borasan"], ["تَذْهَبِينَ", "(sen, ayol) borasan"], ["يَذْهَبُ", "(u, erkak) boradi"], ["تَذْهَبُ", "(u, ayol) boradi"]] },
    { h: "Inkor", p: "Fe’l oldiga لَا qo‘ying.", t: [["لَا أَشْرَبُ القَهْوَةَ.", "Qahva ichmayman."]] },
    { h: "Nimani?", p: "Ish qaratilgan narsa oxiriga fatha oladi. Tanvinli bo‘lsa, odatda alif ham yoziladi.", t: [["أَقْرَأُ الكِتَابَ.", "Kitobni o‘qiyman."], ["أَقْرَأُ كِتَابًا.", "Kitob o‘qiyman."]] }],
  text: { title: "Mening kunim", lines: [["أَنَا طَالِبَةٌ. اِسْمِي زَيْنَبُ.", "Men talabaman. Ismim Zaynab."], ["فِي الصَّبَاحِ أُصَلِّي الفَجْرَ، ثُمَّ أَشْرَبُ الشَّايَ.", "Ertalab bomdod o‘qiyman, keyin choy ichaman."], ["أَذْهَبُ إِلَى المَدْرَسَةِ فِي السَّاعَةِ الثَّامِنَةِ.", "Soat sakkizda maktabga boraman."], ["أُخْتِي لَا تَذْهَبُ إِلَى المَدْرَسَةِ، هِيَ صَغِيرَةٌ.", "Singlim maktabga bormaydi, u kichkina."], ["أَبِي يَعْمَلُ فِي المُسْتَشْفَى.", "Otam kasalxonada ishlaydi."], ["فِي المَسَاءِ أَقْرَأُ كِتَابًا، ثُمَّ أَنَامُ.", "Oqshom kitob o‘qiyman, keyin uxlayman."]] },
  quiz: [
    ["أَنَا ______ الشَّايَ.", ["أَشْرَبُ", "يَشْرَبُ", "تَشْرَبُ", "تَشْرَبِينَ"], "أَنَا bilan fe’l أ bilan boshlanadi.", "Hozirgi zamon"],
    ["أَبِي ______ فِي المُسْتَشْفَى.", ["يَعْمَلُ", "تَعْمَلُ", "أَعْمَلُ", "تَعْمَلِينَ"], "«Otam» — u (erkak), fe’l ي bilan boshlanadi.", "Hozirgi zamon"],
    ["«Qahva ichmayman» qaysi gap?", ["لَا أَشْرَبُ القَهْوَةَ.", "أَشْرَبُ القَهْوَةَ.", "لَيْسَ القَهْوَةُ.", "لَا أَقْرَأُ القَهْوَةَ."], "Hozirgi zamon fe’li لَا bilan inkor qilinadi.", "Inkor"],
    ["Fotimaga murojaat qilyapsiz: «Maktabga borasanmi?»", ["هَلْ تَذْهَبِينَ إِلَى المَدْرَسَةِ؟", "هَلْ تَذْهَبُ إِلَى المَدْرَسَةِ؟", "هَلْ يَذْهَبُ إِلَى المَدْرَسَةِ؟", "هَلْ أَذْهَبُ إِلَى المَدْرَسَةِ؟"], "Ayolga «sen» deganda oxirida ـِينَ keladi.", "Hozirgi zamon"],
    ["Zaynab ertalab avval nima qiladi?", ["Namoz o‘qiydi", "Choy ichadi", "Maktabga boradi", "Kitob o‘qiydi"], "أُصَلِّي الفَجْرَ، ثُمَّ أَشْرَبُ الشَّايَ: ثُمَّ — «keyin».", "Matn"],
    ["أَقْرَأُ ______ كُلَّ يَوْمٍ.", ["كِتَابًا", "كِتَابٌ", "كِتَابٍ", "الكِتَابُ"], "«Nimani o‘qiyman?» — fatha kerak: كِتَابًا.", "Nimani?"]] },

{ id: "c1-12", title: "Do‘konda va dasturxonda", ar: "فِي الدُّكَّانِ", goal: "Narsa so‘raysiz, narxini bilasiz va rahmat aytasiz",
  words: [["أُرِيدُ", "istayman, menga kerak"], ["بِكَمْ", "necha pul"], ["تُفَّاحٌ", "olma"], ["حَلِيبٌ", "sut"], ["لَحْمٌ", "go‘sht"], ["أَرُزٌّ", "guruch"], ["شَايٌ", "choy"], ["قَهْوَةٌ", "qahva"], ["رَخِيصٌ", "arzon"], ["غَالٍ", "qimmat"], ["مِنْ فَضْلِكَ", "iltimos"], ["عِنْدِي", "menda bor"]],
  rules: [
    { h: "«Menda bor»", p: "Arabchada alohida «bor» fe’li yo‘q, عِنْدَ ga egalik qo‘shimchasi qo‘shiladi.", t: [["عِنْدِي كِتَابٌ.", "Menda kitob bor."], ["عِنْدَكَ وَقْتٌ؟", "Vaqting bormi?"], ["لَيْسَ عِنْدِي وَقْتٌ.", "Vaqtim yo‘q."]] },
    { h: "Istayman", p: "أُرِيدُ dan keyingi narsa fatha oladi.", t: [["أُرِيدُ خُبْزًا.", "Menga non kerak."], ["أُرِيدُ شَايًا، مِنْ فَضْلِكَ.", "Choy bering, iltimos."]] },
    { h: "Narx so‘rash", p: "بِكَمْ dan keyin narsa ال yoki هَذَا bilan aytiladi.", t: [["بِكَمِ التُّفَّاحُ؟", "Olma necha pul?"], ["بِكَمْ هَذَا؟", "Bu necha pul?"]] }],
  text: { title: "Do‘konda", talk: true, lines: [["السَّلَامُ عَلَيْكُمْ. هَلْ عِنْدَكَ خُبْزٌ؟", "Assalomu alaykum. Non bormi?"], ["وَعَلَيْكُمُ السَّلَامُ. نَعَمْ، عِنْدِي خُبْزٌ جَدِيدٌ.", "Va alaykum assalom. Ha, yangi non bor."], ["أُرِيدُ خُبْزًا وَحَلِيبًا، مِنْ فَضْلِكَ.", "Non va sut bering, iltimos."], ["تَفَضَّلْ. هَلْ تُرِيدُ تُفَّاحًا؟", "Marhamat. Olma xohlaysizmi?"], ["بِكَمِ التُّفَّاحُ؟", "Olma necha pul?"], ["بِعَشَرَةِ دَنَانِيرَ.", "O‘n dinor."], ["هَذَا غَالٍ. لَا، شُكْرًا.", "Qimmat ekan. Yo‘q, rahmat."], ["أَهْلًا وَسَهْلًا، مَعَ السَّلَامَةِ.", "Yaxshi boring, xayr."]] },
  quiz: [
    ["أُرِيدُ ______ ، مِنْ فَضْلِكَ.", ["خُبْزًا", "خُبْزٌ", "خُبْزٍ", "الخُبْزُ"], "أُرِيدُ dan keyingi narsa fatha oladi: خُبْزًا.", "Istayman"],
    ["«Menda kitob bor» qaysi gap?", ["عِنْدِي كِتَابٌ.", "أُرِيدُ كِتَابًا.", "هَذَا كِتَابٌ.", "عِنْدَكَ كِتَابٌ."], "عِنْدِي — «menda bor».", "عند"],
    ["Narxni qanday so‘raysiz?", ["بِكَمْ هَذَا؟", "أَيْنَ هَذَا؟", "مَنْ هَذَا؟", "مَا هَذَا؟"], "بِكَمْ — necha pul.", "Narx"],
    ["Xaridor nega olma olmadi?", ["Qimmat bo‘lgani uchun", "Olma yo‘q edi", "Olma eski edi", "Pulini unutgan"], "هَذَا غَالٍ — «Bu qimmat».", "Matn"],
    ["Qaysi biri ichimlik?", ["حَلِيبٌ", "لَحْمٌ", "أَرُزٌّ", "تُفَّاحٌ"], "حَلِيبٌ — sut. Qolganlari: go‘sht, guruch, olma.", "So‘zlar"],
    ["رَخِيصٌ so‘zining aksi qaysi?", ["غَالٍ", "جَدِيدٌ", "كَبِيرٌ", "نَظِيفٌ"], "رَخِيصٌ — arzon, غَالٍ — qimmat.", "So‘zlar"]] }
];
