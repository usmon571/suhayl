// Textbook for A2 (#/course). The shape is described at the top of course-a1.js.
const COURSE_A2 = [
{ id: "c2-1", title: "Haftam va do‘stlarim", ar: "أَيَّامُ الأُسْبُوعِ", goal: "Hafta kunlarini va «biz, siz, ular» fe’llarini aytasiz",
  words: [["يَوْمُ الِاثْنَيْنِ", "dushanba"], ["يَوْمُ الثُّلَاثَاءِ", "seshanba"], ["يَوْمُ الأَرْبِعَاءِ", "chorshanba"], ["يَوْمُ الخَمِيسِ", "payshanba"], ["يَوْمُ الجُمُعَةِ", "juma"], ["يَوْمُ السَّبْتِ", "shanba"], ["يَوْمُ الأَحَدِ", "yakshanba"], ["نَحْنُ", "biz"], ["هُمْ", "ular"], ["صَدِيقٌ", "do‘st"], ["يَلْعَبُ", "o‘ynaydi"], ["يَزُورُ", "ziyorat qiladi, mehmonga boradi"]],
  rules: [
    { h: "Ko‘plikdagi hozirgi zamon", p: "«Biz» ن bilan boshlanadi. «Siz» va «ular» (erkaklar yoki aralash guruh) oxiriga ـُونَ oladi.", t: [["نَذْهَبُ", "(biz) boramiz"], ["تَذْهَبُونَ", "(siz) borasiz"], ["يَذْهَبُونَ", "(ular) borishadi"], ["يَذْهَبْنَ", "(ular, faqat ayollar) borishadi"]] },
    { h: "Fe’l gap boshida bo‘lsa", p: "Fe’l egadan oldin kelsa, ega ko‘plikda bo‘lsa ham, fe’l birlikda qoladi.", t: [["يَلْعَبُ الأَوْلَادُ.", "Bolalar o‘ynashyapti."], ["الأَوْلَادُ يَلْعَبُونَ.", "Bolalar o‘ynashyapti."]] }],
  text: { title: "Bizning haftamiz", lines: [["نَحْنُ ثَلَاثَةُ أَصْدِقَاءَ: عَلِيٌّ وَيُوسُفُ وَأَنَا.", "Biz uch do‘stmiz: Ali, Yusuf va men."], ["نَدْرُسُ اللُّغَةَ العَرَبِيَّةَ يَوْمَ الِاثْنَيْنِ وَيَوْمَ الأَرْبِعَاءِ.", "Dushanba va chorshanba kunlari arab tilini o‘rganamiz."], ["يَوْمَ الجُمُعَةِ نَذْهَبُ إِلَى المَسْجِدِ مَعًا.", "Juma kuni birga masjidga boramiz."], ["عَلِيٌّ وَيُوسُفُ يَلْعَبَانِ كُرَةَ القَدَمِ يَوْمَ السَّبْتِ.", "Ali va Yusuf shanba kuni futbol o‘ynashadi."], ["أَنَا لَا أَلْعَبُ، بَلْ أَزُورُ جَدِّي.", "Men o‘ynamayman, balki bobomnikiga boraman."], ["وَيَوْمَ الأَحَدِ نَنَامُ كَثِيرًا!", "Yakshanba kuni esa ko‘p uxlaymiz!"]] },
  quiz: [
    ["نَحْنُ ______ اللُّغَةَ العَرَبِيَّةَ.", ["نَدْرُسُ", "أَدْرُسُ", "يَدْرُسُونَ", "تَدْرُسُونَ"], "نَحْنُ bilan fe’l ن bilan boshlanadi.", "Hozirgi zamon, ko‘plik"],
    ["الطُّلَّابُ ______ إِلَى المَكْتَبَةِ.", ["يَذْهَبُونَ", "يَذْهَبُ", "نَذْهَبُ", "تَذْهَبُونَ"], "Ega oldin va ko‘plikda, fe’l ham ko‘plikda: يَذْهَبُونَ.", "Hozirgi zamon, ko‘plik"],
    ["______ الأَوْلَادُ فِي الحَدِيقَةِ.", ["يَلْعَبُ", "يَلْعَبُونَ", "تَلْعَبُونَ", "نَلْعَبُ"], "Fe’l egadan oldin turibdi, shuning uchun birlikda qoladi.", "Fe’l gap boshida"],
    ["يَوْمُ الخَمِيسِ dan keyingi kun qaysi?", ["يَوْمُ الجُمُعَةِ", "يَوْمُ الأَرْبِعَاءِ", "يَوْمُ السَّبْتِ", "يَوْمُ الأَحَدِ"], "Payshanbadan keyin juma keladi.", "Hafta kunlari"],
    ["Hikoya qiluvchi shanba kuni nima qiladi?", ["Bobosinikiga boradi", "Futbol o‘ynaydi", "Arab tilini o‘rganadi", "Ko‘p uxlaydi"], "أَنَا لَا أَلْعَبُ، بَلْ أَزُورُ جَدِّي.", "Matn"],
    ["«Siz borasiz» (ko‘pchilikka) qaysi?", ["تَذْهَبُونَ", "يَذْهَبُونَ", "نَذْهَبُ", "تَذْهَبُ"], "تَـ ... ـُونَ — «siz», يَـ ... ـُونَ — «ular».", "Hozirgi zamon, ko‘plik"]] },

{ id: "c2-2", title: "Kecha nima qildingiz?", ar: "مَاذَا فَعَلْتَ أَمْسِ؟", goal: "O‘tgan zamonda o‘zingiz va boshqa odam haqida gapirasiz",
  words: [["أَمْسِ", "kecha"], ["ذَهَبَ", "bordi"], ["أَكَلَ", "yedi"], ["شَرِبَ", "ichdi"], ["كَتَبَ", "yozdi"], ["قَرَأَ", "o‘qidi"], ["رَجَعَ", "qaytdi"], ["شَاهَدَ", "tomosha qildi"], ["سُوقٌ", "bozor"], ["طَعَامٌ", "taom", "«Taom» shundan"], ["بَعْدَ", "keyin"], ["قَبْلَ", "oldin"]],
  rules: [
    { h: "O‘tgan zamon: oxiriga qarang", p: "Hozirgi zamonda fe’lning boshi o‘zgarardi, o‘tgan zamonda oxiri o‘zgaradi. Asosi — «u (erkak) qildi» shakli, lug‘atda ham shu turadi.", t: [["ذَهَبَ", "(u, erkak) bordi"], ["ذَهَبَتْ", "(u, ayol) bordi"], ["ذَهَبْتَ", "(sen, erkak) bording"], ["ذَهَبْتِ", "(sen, ayol) bording"], ["ذَهَبْتُ", "(men) bordim"]] },
    { h: "Inkor", p: "O‘tgan zamonni مَا bilan inkor qilish mumkin.", t: [["مَا ذَهَبْتُ إِلَى السُّوقِ.", "Bozorga bormadim."]] }],
  text: { title: "Kechagi kun", talk: true, lines: [["مَاذَا فَعَلْتَ أَمْسِ يَا يُوسُفُ؟", "Kecha nima qilding, Yusuf?"], ["ذَهَبْتُ إِلَى السُّوقِ مَعَ أُمِّي.", "Onam bilan bozorga bordim."], ["وَمَاذَا فَعَلْتَ بَعْدَ ذَلِكَ؟", "Undan keyin-chi?"], ["رَجَعْتُ إِلَى البَيْتِ وَأَكَلْتُ الطَّعَامَ، ثُمَّ قَرَأْتُ قِصَّةً.", "Uyga qaytib, ovqat yedim, keyin hikoya o‘qidim."], ["هَلْ كَتَبْتَ الوَاجِبَ؟", "Uy vazifasini yozdingmi?"], ["لَا، مَا كَتَبْتُ الوَاجِبَ. وَأَنْتَ؟", "Yo‘q, yozmadim. Senchi?"], ["كَتَبْتُ الوَاجِبَ قَبْلَ النَّوْمِ.", "Uxlashdan oldin yozdim."], ["أَنْتَ طَالِبٌ مُجْتَهِدٌ!", "Sen tirishqoq talabasan!"]] },
  quiz: [
    ["أَنَا ______ إِلَى السُّوقِ أَمْسِ.", ["ذَهَبْتُ", "ذَهَبَ", "ذَهَبْتَ", "أَذْهَبُ"], "أَمْسِ — kecha, أَنَا — men: ذَهَبْتُ.", "O‘tgan zamon"],
    ["فَاطِمَةُ ______ رِسَالَةً أَمْسِ.", ["كَتَبَتْ", "كَتَبَ", "كَتَبْتُ", "تَكْتُبُ"], "Fotima — u (ayol), oxirida ـَتْ.", "O‘tgan zamon"],
    ["«Sen (erkak) yeding» qaysi?", ["أَكَلْتَ", "أَكَلْتُ", "أَكَلْتِ", "أَكَلَتْ"], "ـتَ — sen (erkak), ـتِ — sen (ayol), ـتُ — men.", "O‘tgan zamon"],
    ["______ كَتَبْتُ الوَاجِبَ.", ["مَا", "لَيْسَ", "كَمْ", "أَيْنَ"], "O‘tgan zamon fe’li مَا bilan inkor qilinadi: «yozmadim».", "Inkor"],
    ["Yusuf uyga qaytgach nima qildi?", ["Ovqat yeb, hikoya o‘qidi", "Vazifasini yozdi", "Televizor ko‘rdi", "Darhol uxladi"], "أَكَلْتُ الطَّعَامَ، ثُمَّ قَرَأْتُ قِصَّةً.", "Matn"],
    ["بَعْدَ so‘zining aksi qaysi?", ["قَبْلَ", "مَعَ", "أَمَامَ", "ثُمَّ"], "بَعْدَ — keyin, قَبْلَ — oldin.", "So‘zlar"]] },

{ id: "c2-3", title: "Biz sayohat qildik", ar: "رِحْلَةٌ إِلَى بُخَارَى", goal: "«Biz, siz, ular» nima qilganini aytib berasiz",
  words: [["سَافَرَ", "safar qildi", "«Musofir» shu ildizdan"], ["وَصَلَ", "yetib keldi"], ["دَخَلَ", "kirdi"], ["خَرَجَ", "chiqdi"], ["قِطَارٌ", "poyezd"], ["مَطَارٌ", "aeroport"], ["تَذْكِرَةٌ", "chipta"], ["فُنْدُقٌ", "mehmonxona"], ["مُتْحَفٌ", "muzey"], ["صُورَةٌ", "rasm, surat"], ["سَعِيدٌ", "baxtli, xursand"]],
  rules: [
    { h: "Ko‘plikdagi o‘tgan zamon", p: "«Ular» shaklida oxirida ا yoziladi, lekin o‘qilmaydi.", t: [["سَافَرْنَا", "(biz) safar qildik"], ["سَافَرْتُمْ", "(siz) safar qildingiz"], ["سَافَرُوا", "(ular) safar qilishdi"], ["سَافَرْنَ", "(ular, ayollar) safar qilishdi"]] },
    { h: "Nima bilan, qayerdan, qayerga", p: "Uchta qisqa so‘z safarni to‘liq aytib berishga yetadi. Ulardan keyingi ot kasra oladi.", t: [["مِنْ طَشْقَنْدَ", "Toshkentdan"], ["إِلَى المَطَارِ", "aeroportga"], ["بِالقِطَارِ", "poyezdda"]] },
    { h: "Shahar nomlari", p: "طَشْقَنْدُ, مَكَّةُ, سَمَرْقَنْدُ kabi nomlar tanvin olmaydi. Ular مِنْ dan keyin kasra o‘rniga fatha oladi: مِنْ مَكَّةَ." }],
  text: { title: "Buxoroga safar", lines: [["سَافَرْنَا إِلَى بُخَارَى فِي الأُسْبُوعِ المَاضِي.", "O‘tgan hafta Buxoroga safar qildik."], ["خَرَجْنَا مِنَ البَيْتِ صَبَاحًا وَرَكِبْنَا القِطَارَ.", "Ertalab uydan chiqib, poyezdga o‘tirdik."], ["وَصَلْنَا بَعْدَ أَرْبَعِ سَاعَاتٍ.", "To‘rt soatdan keyin yetib bordik."], ["دَخَلْنَا مَسْجِدًا قَدِيمًا، ثُمَّ زُرْنَا المُتْحَفَ.", "Qadimiy masjidga kirdik, keyin muzeyni ko‘rdik."], ["أَخِي وَأُخْتِي أَخَذَا صُوَرًا كَثِيرَةً.", "Akam va singlim ko‘p suratga olishdi."], ["رَجَعْنَا إِلَى البَيْتِ مَسَاءً، وَكُنَّا سُعَدَاءَ.", "Kechqurun uyga qaytdik va xursand edik."]] },
  quiz: [
    ["نَحْنُ ______ إِلَى بُخَارَى.", ["سَافَرْنَا", "سَافَرُوا", "سَافَرْتُمْ", "سَافَرْتُ"], "ـنَا — «biz».", "O‘tgan zamon, ko‘plik"],
    ["الأَصْدِقَاءُ ______ إِلَى الفُنْدُقِ.", ["وَصَلُوا", "وَصَلَ", "وَصَلْنَا", "وَصَلْتُمْ"], "Ega oldinda va ko‘plikda: وَصَلُوا.", "O‘tgan zamon, ko‘plik"],
    ["سَافَرُوا so‘zining oxiridagi alif qanday o‘qiladi?", ["O‘qilmaydi", "Cho‘ziq «aa»", "Qisqa «a»", "«n»"], "Bu alif faqat yozuvda: «saafaruu».", "O‘tgan zamon, ko‘plik"],
    ["سَافَرْتُ ______ القِطَارِ.", ["بِـ", "إِلَى", "مِنْ", "فَوْقَ"], "Transport vositasi بِـ bilan aytiladi: بِالقِطَارِ.", "Predloglar"],
    ["Buxorogacha yo‘l qancha vaqt oldi?", ["To‘rt soat", "Ikki soat", "Bir kun", "Bir hafta"], "وَصَلْنَا بَعْدَ أَرْبَعِ سَاعَاتٍ.", "Matn"],
    ["تَذْكِرَةٌ nima?", ["chipta", "surat", "poyezd", "muzey"], "تَذْكِرَةٌ — chipta.", "So‘zlar"]] },

{ id: "c2-4", title: "Kimning kitobi? Izofa", ar: "الإِضَافَةُ", goal: "«Uyning eshigi», «do‘stimning mashinasi» deysiz",
  words: [["مُدِيرٌ", "direktor", "«Mudir» shundan"], ["مَكْتَبٌ", "idora, ish stoli"], ["مُسْتَشْفًى", "kasalxona"], ["جَامِعَةٌ", "universitet"], ["مَحَطَّةٌ", "bekat, stansiya"], ["حَافِلَةٌ", "avtobus"], ["عُنْوَانٌ", "manzil; sarlavha", "«Unvon» emas"], ["رَقْمٌ", "raqam"], ["وَسَطٌ", "o‘rta, markaz"], ["مَشْهُورٌ", "mashhur"]],
  rules: [
    { h: "Ikki ot yonma-yon", p: "O‘zbekchada «uyning eshigi», arabchada tartib teskari: «eshigi uyning». Birinchi so‘z ال ham, tanvin ham olmaydi. Ikkinchisi doim kasrada.", t: [["بَابُ البَيْتِ", "uyning eshigi"], ["كِتَابُ الطَّالِبِ", "talabaning kitobi"], ["سَيَّارَةُ صَدِيقِي", "do‘stimning mashinasi"]] },
    { h: "Uch so‘zli zanjir", p: "Zanjir uzaysa, faqat oxirgi so‘z ال oladi.", t: [["بَابُ بَيْتِ المُعَلِّمِ", "o‘qituvchi uyining eshigi"]] },
    { h: "Sifat qayerda turadi?", p: "Izofani ajratib bo‘lmaydi, sifat ikkala otdan keyin keladi.", t: [["بَابُ البَيْتِ الجَدِيدُ", "uyning yangi eshigi"]] }],
  text: { title: "Universitet yo‘li", lines: [["جَامِعَةُ أَخِي فِي وَسَطِ المَدِينَةِ.", "Akamning universiteti shahar markazida."], ["مَحَطَّةُ الحَافِلَاتِ أَمَامَ بَابِ الجَامِعَةِ.", "Avtobus bekati universitet eshigi oldida."], ["مَكْتَبَةُ الجَامِعَةِ كَبِيرَةٌ وَمَشْهُورَةٌ.", "Universitet kutubxonasi katta va mashhur."], ["مُدِيرُ المَكْتَبَةِ صَدِيقُ أَبِي.", "Kutubxona direktori — otamning do‘sti."], ["رَقْمُ مَكْتَبِهِ خَمْسَةٌ.", "Xonasining raqami — besh."], ["عِنْدَ أَخِي كُتُبُ المَكْتَبَةِ، وَهِيَ كَثِيرَةٌ.", "Akamda kutubxona kitoblari bor, ular ko‘p."]] },
  quiz: [
    ["«Uyning eshigi» qaysi?", ["بَابُ البَيْتِ", "البَابُ البَيْتُ", "بَابٌ البَيْتِ", "البَابُ البَيْتِ"], "Birinchi so‘z ال va tanvin olmaydi, ikkinchisi kasrada.", "Izofa"],
    ["هَذِهِ سَيَّارَةُ ______ .", ["المُدِيرِ", "المُدِيرُ", "مُدِيرٌ", "المُدِيرَ"], "Izofaning ikkinchi so‘zi doim kasrada.", "Izofa"],
    ["مُدِيرُ المَدْرَسَةِ kim?", ["maktab direktori", "maktab o‘qituvchisi", "direktorning maktabi", "yangi maktab"], "Birinchi so‘z — asosiysi: direktor, ikkinchisi — nimaning.", "Izofa"],
    ["Qayerda mashhur kutubxona bor?", ["Universitetda", "Masjidda", "Maktabda", "Bekatda"], "مَكْتَبَةُ الجَامِعَةِ كَبِيرَةٌ وَمَشْهُورَةٌ.", "Matn"],
    ["عُنْوَانٌ so‘zining ma’nosi qaysi?", ["manzil", "avtobus", "raqam", "markaz"], "عُنْوَانٌ — manzil yoki sarlavha. O‘zbekcha «unvon» bilan adashtirmang.", "So‘zlar"],
    ["Kutubxona direktori kimning do‘sti?", ["Otaning", "Akaning", "O‘qituvchining", "Boboning"], "مُدِيرُ المَكْتَبَةِ صَدِيقُ أَبِي.", "Matn"]] },

{ id: "c2-5", title: "Birlik va ko‘plik", ar: "الجَمْعُ", goal: "Ko‘plikning uch xilini taniysiz va narsalar haqida to‘g‘ri gapirasiz",
  words: [["كُتُبٌ", "kitoblar", "birligi كِتَابٌ. «Kutubxona» shundan"], ["أَقْلَامٌ", "ruchkalar", "birligi قَلَمٌ"], ["بُيُوتٌ", "uylar", "birligi بَيْتٌ"], ["أَوْلَادٌ", "bolalar", "birligi وَلَدٌ. «Avlod» shundan"], ["طُلَّابٌ", "talabalar", "birligi طَالِبٌ"], ["رِجَالٌ", "erkaklar", "birligi رَجُلٌ"], ["نِسَاءٌ", "ayollar", "birligi اِمْرَأَةٌ"], ["مُهَنْدِسٌ", "muhandis"], ["مُسْلِمٌ", "musulmon"], ["كَثِيرٌ", "ko‘p"], ["قَلِيلٌ", "kam, oz"]],
  rules: [
    { h: "Qo‘shimchali ko‘plik", p: "Erkaklar uchun ـُونَ (yoki ـِينَ), muannas otlar uchun ـَات qo‘shiladi.", t: [["مُهَنْدِسُونَ", "muhandislar"], ["مُعَلِّمَاتٌ", "o‘qituvchi ayollar"], ["سَيَّارَاتٌ", "mashinalar"]] },
    { h: "Siniq ko‘plik", p: "Ko‘p otlarning ko‘pligi so‘z ichining o‘zgarishi bilan yasaladi. Qoidaga ishonmang: har yangi otni ko‘pligi bilan birga yodlang.", t: [["كِتَابٌ — كُتُبٌ", "kitob — kitoblar"], ["بَيْتٌ — بُيُوتٌ", "uy — uylar"]] },
    { h: "Narsalar ko‘pligi — «u (ayol)»", p: "Bu eng muhim qoida: narsa va hayvonlar ko‘pligi grammatikada birlikdagi ayol jinsi kabi ishlaydi. Sifat ham, «bu» ham shunga moslashadi.", t: [["هَذِهِ كُتُبٌ جَدِيدَةٌ.", "Bu — yangi kitoblar."], ["البُيُوتُ قَدِيمَةٌ.", "Uylar eski."]] }],
  text: { title: "Bizning ko‘cha", lines: [["فِي شَارِعِنَا بُيُوتٌ كَثِيرَةٌ.", "Ko‘chamizda uylar ko‘p."], ["البُيُوتُ قَدِيمَةٌ، وَلَكِنَّهَا جَمِيلَةٌ.", "Uylar eski, lekin chiroyli."], ["جَارُنَا مُهَنْدِسٌ، وَأَوْلَادُهُ طُلَّابٌ.", "Qo‘shnimiz muhandis, bolalari talaba."], ["عِنْدَهُمْ كُتُبٌ كَثِيرَةٌ وَسَيَّارَةٌ وَاحِدَةٌ.", "Ularning kitobi ko‘p, mashinasi bitta."], ["السَّيَّارَاتُ فِي شَارِعِنَا قَلِيلَةٌ.", "Ko‘chamizda mashina kam."], ["الأَوْلَادُ يَلْعَبُونَ أَمَامَ البُيُوتِ.", "Bolalar uylar oldida o‘ynashadi."]] },
  quiz: [
    ["بَيْتٌ ko‘pligi qaysi?", ["بُيُوتٌ", "بَيْتُونَ", "بَيْتَاتٌ", "أَبْيَاتُونَ"], "Siniq ko‘plik: بُيُوتٌ. Yodlash kerak.", "Siniq ko‘plik"],
    ["الكُتُبُ ______ .", ["جَدِيدَةٌ", "جَدِيدٌ", "جَدِيدُونَ", "جَدِيدَانِ"], "Narsalar ko‘pligi bilan sifat birlikdagi muannas shaklda keladi.", "Narsalar ko‘pligi"],
    ["______ أَقْلَامٌ.", ["هَذِهِ", "هَذَا", "هَؤُلَاءِ", "هُمْ"], "Ruchkalar — narsa, shuning uchun هَذِهِ. هَؤُلَاءِ odamlar uchun.", "Narsalar ko‘pligi"],
    ["سَيَّارَةٌ ko‘pligi qaysi?", ["سَيَّارَاتٌ", "سَيَّارُونَ", "سَيَّارِينَ", "سَيَّارَةٌ"], "ة tushadi va ـَات qo‘shiladi.", "Qo‘shimchali ko‘plik"],
    ["Qo‘shnining nimasi ko‘p?", ["Kitoblari", "Mashinalari", "Uylari", "Ruchkalari"], "عِنْدَهُمْ كُتُبٌ كَثِيرَةٌ وَسَيَّارَةٌ وَاحِدَةٌ.", "Matn"],
    ["أَوْلَادٌ so‘zining birligi qaysi?", ["وَلَدٌ", "وَالِدٌ", "أَوَّلُ", "وَالِدَةٌ"], "وَلَدٌ — bola. وَالِدٌ esa — ota.", "Siniq ko‘plik"]] },

{ id: "c2-6", title: "Ertaga va rejalar", ar: "غَدًا", goal: "Kelajak rejalaringizni aytasiz va taklif qilasiz",
  words: [["غَدًا", "ertaga"], ["بَعْدَ غَدٍ", "indinga"], ["الأُسْبُوعُ القَادِمُ", "kelasi hafta"], ["عُطْلَةٌ", "ta’til, dam olish kuni"], ["حَفْلَةٌ", "bayram, ziyofat"], ["ضَيْفٌ", "mehmon"], ["هَدِيَّةٌ", "sovg‘a"], ["يَطْبُخُ", "ovqat pishiradi"], ["يَشْتَرِي", "sotib oladi"], ["مَشْغُولٌ", "band"], ["إِنْ شَاءَ اللهُ", "Xudo xohlasa"]],
  rules: [
    { h: "Kelasi zamon: سَـ", p: "Hozirgi zamon fe’li oldiga سَـ qo‘shilsa, kelasi zamon bo‘ladi. سَوْفَ ham shu ma’noda, u alohida yoziladi.", t: [["أَذْهَبُ", "boraman (odatda)"], ["سَأَذْهَبُ غَدًا.", "Ertaga boraman."], ["سَوْفَ نُسَافِرُ.", "Safar qilamiz."]] },
    { h: "Kelasi zamon inkori", p: "لَنْ — «...maydi (kelajakda)». Undan keyin fe’l oxiri fatha bo‘ladi va سَـ qo‘yilmaydi.", t: [["لَنْ أَذْهَبَ غَدًا.", "Ertaga bormayman."]] },
    { h: "Taklif", p: "هَلْ تُرِيدُ أَنْ ...؟ — «...ni xohlaysanmi?». أَنْ dan keyin ham fe’l oxiri fatha.", t: [["هَلْ تُرِيدُ أَنْ تَذْهَبَ مَعِي؟", "Men bilan borishni xohlaysanmi?"]] }],
  text: { title: "Hayit oldidan", talk: true, lines: [["مَاذَا سَتَفْعَلُ غَدًا يَا عَلِيُّ؟", "Ertaga nima qilasan, Ali?"], ["غَدًا العِيدُ! سَنُصَلِّي فِي المَسْجِدِ، ثُمَّ سَنَزُورُ جَدِّي.", "Ertaga hayit! Masjidda namoz o‘qiymiz, keyin bobomnikiga boramiz."], ["وَمَاذَا سَتَأْكُلُونَ؟", "Nima yeysizlar?"], ["أُمِّي سَتَطْبُخُ الأَرُزَّ وَاللَّحْمَ.", "Onam guruch va go‘sht pishiradi."], ["هَلْ سَتَشْتَرِي هَدِيَّةً لِأُخْتِكَ؟", "Singlingga sovg‘a olasanmi?"], ["نَعَمْ، سَأَشْتَرِي لَهَا كِتَابًا. هَلْ تُرِيدُ أَنْ تَذْهَبَ مَعِي؟", "Ha, unga kitob olaman. Men bilan borasanmi?"], ["أَنَا مَشْغُولٌ اليَوْمَ. سَأَزُورُكَ غَدًا إِنْ شَاءَ اللهُ.", "Bugun bandman. Xudo xohlasa, ertaga senikiga boraman."], ["أَهْلًا وَسَهْلًا!", "Marhamat, kelaver!"]] },
  quiz: [
    ["______ إِلَى المَدِينَةِ غَدًا.", ["سَأُسَافِرُ", "سَافَرْتُ", "سَافَرَ", "سَافَرْنَا"], "غَدًا — ertaga, kelasi zamon kerak: سَـ + hozirgi zamon.", "Kelasi zamon"],
    ["لَنْ ______ إِلَى الحَفْلَةِ.", ["أَذْهَبَ", "أَذْهَبُ", "سَأَذْهَبُ", "ذَهَبْتُ"], "لَنْ dan keyin fe’l oxiri fatha: أَذْهَبَ.", "Kelasi zamon inkori"],
    ["Ali singlisiga nima oladi?", ["Kitob", "Soat", "Shirinlik", "Sumka"], "سَأَشْتَرِي لَهَا كِتَابًا.", "Matn"],
    ["«Indinga» qaysi?", ["بَعْدَ غَدٍ", "غَدًا", "أَمْسِ", "اليَوْمَ"], "بَعْدَ غَدٍ — so‘zma-so‘z «ertadan keyin».", "So‘zlar"],
    ["Ali hayit kuni avval nima qiladi?", ["Hayit namozini o‘qiydi", "Bobosinikiga boradi", "Ovqat pishiradi", "Sovg‘a oladi"], "سَنُصَلِّي فِي المَسْجِدِ، ثُمَّ سَنَزُورُ جَدِّي.", "Matn"],
    ["مَشْغُولٌ qanday odam?", ["band", "mehmon", "xursand", "kasal"], "مَشْغُولٌ — band.", "So‘zlar"]] },

{ id: "c2-7", title: "Bozorda: sonlar va narx", ar: "فِي السُّوقِ", goal: "Yuzgacha sanaysiz, miqdor va narxni aytasiz",
  words: [["أَحَدَ عَشَرَ", "o‘n bir"], ["اِثْنَا عَشَرَ", "o‘n ikki"], ["عِشْرُونَ", "yigirma"], ["ثَلَاثُونَ", "o‘ttiz"], ["خَمْسُونَ", "ellik"], ["مِائَةٌ", "yuz", "«mi’a» o‘qiladi, alif aytilmaydi"], ["كِيلُو", "kilogramm"], ["بُرْتُقَالٌ", "apelsin"], ["بَيْضٌ", "tuxum"], ["ثَمَنٌ", "narx"], ["دِينَارٌ", "dinor"], ["بَاعَ", "sotdi"]],
  rules: [
    { h: "3 dan 10 gacha", p: "Sanalgan ot ko‘plikda va kasrada turadi. Son esa jinsda teskari moslashadi: muzakkar ot bilan ة li, muannas ot bilan ة siz.", t: [["ثَلَاثَةُ كُتُبٍ", "uchta kitob (muzakkar)"], ["ثَلَاثُ سَيَّارَاتٍ", "uchta mashina (muannas)"]] },
    { h: "11 dan 99 gacha", p: "Sanalgan ot birlikda va tanvinli fathada keladi.", t: [["أَحَدَ عَشَرَ كِتَابًا", "o‘n bitta kitob"], ["عِشْرُونَ دِينَارًا", "yigirma dinor"]] },
    { h: "Birlar avval", p: "Yigirmadan keyin birlar o‘nlardan oldin aytiladi.", t: [["خَمْسَةٌ وَعِشْرُونَ", "yigirma besh (besh va yigirma)"]] }],
  text: { title: "Savdolashish", talk: true, lines: [["بِكَمْ كِيلُو البُرْتُقَالِ؟", "Bir kilo apelsin necha pul?"], ["بِعِشْرِينَ دِينَارًا.", "Yigirma dinor."], ["هَذَا غَالٍ! خَمْسَةَ عَشَرَ دِينَارًا؟", "Qimmat-ku! O‘n besh dinorga berasizmi?"], ["حَسَنًا. كَمْ كِيلُو تُرِيدُ؟", "Mayli. Necha kilo olasiz?"], ["كِيلُو وَاحِدًا، وَعَشْرَ بَيْضَاتٍ مِنْ فَضْلِكَ.", "Bir kilo, yana o‘nta tuxum, iltimos."], ["تَفَضَّلْ. الثَّمَنُ ثَلَاثُونَ دِينَارًا.", "Marhamat. Hammasi o‘ttiz dinor."], ["هَذِهِ خَمْسُونَ دِينَارًا.", "Mana, ellik dinor."], ["وَهَذِهِ عِشْرُونَ لَكَ. شُكْرًا!", "Mana, sizga yigirma qaytim. Rahmat!"]] },
  quiz: [
    ["عِنْدِي ______ كُتُبٍ.", ["ثَلَاثَةُ", "ثَلَاثُ", "ثَلَاثُونَ", "الثَّالِثُ"], "كِتَابٌ muzakkar, shuning uchun son ة bilan: ثَلَاثَةُ كُتُبٍ.", "3–10 sonlari"],
    ["عِشْرُونَ ______ .", ["دِينَارًا", "دَنَانِيرَ", "دِينَارٌ", "دِينَارٍ"], "11 dan 99 gacha: ot birlikda, tanvinli fathada.", "11–99 sonlari"],
    ["خَمْسَةٌ وَثَلَاثُونَ qaysi son?", ["35", "53", "15", "30"], "Birlar avval aytiladi: besh va o‘ttiz.", "Sonlar"],
    ["Apelsin oxirida necha dinorga kelishildi?", ["15", "20", "30", "50"], "Xaridor خَمْسَةَ عَشَرَ dedi, sotuvchi حَسَنًا — «mayli» dedi.", "Matn"],
    ["Sotuvchi qancha qaytim berdi?", ["20", "15", "30", "50"], "وَهَذِهِ عِشْرُونَ لَكَ.", "Matn"],
    ["فِي الشَّارِعِ ______ سَيَّارَاتٍ.", ["أَرْبَعُ", "أَرْبَعَةُ", "أَرْبَعُونَ", "أَرْبَعَةَ عَشَرَ"], "سَيَّارَةٌ muannas, son ة siz bo‘ladi.", "3–10 sonlari"]] },

{ id: "c2-8", title: "Yo‘l so‘rash. Buyruq fe’li", ar: "كَيْفَ أَذْهَبُ إِلَى...؟", goal: "Yo‘l so‘raysiz, ko‘rsatmani tushunasiz va iltimos qilasiz",
  words: [["يَمِينٌ", "o‘ng"], ["يَسَارٌ", "chap"], ["مُسْتَقِيمٌ", "to‘g‘ri (yo‘l)"], ["طَرِيقٌ", "yo‘l"], ["إِشَارَةٌ", "svetofor; belgi", "«Ishora» shundan"], ["صَيْدَلِيَّةٌ", "dorixona"], ["خَرِيطَةٌ", "xarita"], ["اِذْهَبْ", "bor!"], ["قِفْ", "to‘xta!"], ["اُنْظُرْ", "qara!"], ["خُذْ", "ol!"], ["عَفْوًا", "kechirasiz; arzimaydi"]],
  rules: [
    { h: "Buyruq", p: "Hozirgi zamondagi تَـ olib tashlanadi, oxiri sukun bo‘ladi. Boshida undosh ikkita kelib qolsa, alif qo‘shiladi.", t: [["تَكْتُبُ — اُكْتُبْ", "yozasan — yoz!"], ["تَذْهَبُ — اِذْهَبْ", "borasan — bor!"]] },
    { h: "Ayolga va ko‘pchilikka", p: "Ayolga ـِي, ko‘pchilikka ـُوا qo‘shiladi.", t: [["اِذْهَبِي", "bor! (ayolga)"], ["اِذْهَبُوا", "boring! (ko‘pchilikka)"]] },
    { h: "«Qilma!»", p: "لَا dan keyin تَـ li fe’l sukun bilan keladi.", t: [["لَا تَذْهَبْ.", "Borma."], ["لَا تَكْتُبْ هُنَا.", "Bu yerga yozma."]] }],
  text: { title: "Dorixona qayerda?", talk: true, lines: [["عَفْوًا، أَيْنَ الصَّيْدَلِيَّةُ؟", "Kechirasiz, dorixona qayerda?"], ["الصَّيْدَلِيَّةُ قَرِيبَةٌ. اِذْهَبْ إِلَى الأَمَامِ مُسْتَقِيمًا.", "Dorixona yaqin. Oldinga to‘g‘ri yuring."], ["ثُمَّ مَاذَا؟", "Keyin-chi?"], ["عِنْدَ الإِشَارَةِ اِذْهَبْ إِلَى اليَمِينِ. سَتَرَى مَسْجِدًا كَبِيرًا.", "Svetoforda o‘ngga yuring. Katta masjidni ko‘rasiz."], ["هَلِ الصَّيْدَلِيَّةُ بِجَانِبِ المَسْجِدِ؟", "Dorixona masjid yonidami?"], ["نَعَمْ، عَلَى اليَسَارِ. لَا تَرْكَبِ الحَافِلَةَ، الطَّرِيقُ قَصِيرٌ.", "Ha, chap tomonda. Avtobusga chiqmang, yo‘l qisqa."], ["شُكْرًا جَزِيلًا.", "Katta rahmat."], ["عَفْوًا.", "Arzimaydi."]] },
  quiz: [
    ["يَا أَحْمَدُ، ______ اسْمَكَ هُنَا.", ["اُكْتُبْ", "اُكْتُبِي", "تَكْتُبُ", "كَتَبَ"], "Ahmadga (erkak) buyruq: اُكْتُبْ.", "Buyruq"],
    ["لَا ______ مِنْ هُنَا.", ["تَذْهَبْ", "اِذْهَبْ", "ذَهَبَ", "سَتَذْهَبُ"], "«Borma» — لَا + تَـ li fe’l + sukun.", "Taqiq"],
    ["Svetoforda qayoqqa burilish kerak?", ["O‘ngga", "Chapga", "Orqaga", "Burilmasdan to‘g‘riga"], "عِنْدَ الإِشَارَةِ اِذْهَبْ إِلَى اليَمِينِ.", "Matn"],
    ["Nega avtobusga chiqish shart emas?", ["Yo‘l qisqa", "Avtobus qimmat", "Avtobus yo‘q", "Bekat uzoq"], "الطَّرِيقُ قَصِيرٌ — «yo‘l qisqa».", "Matn"],
    ["يَا مَرْيَمُ، ______ إِلَى المَدْرَسَةِ!", ["اِذْهَبِي", "اِذْهَبْ", "اِذْهَبُوا", "ذَهَبَتْ"], "Ayolga buyruq ـِي bilan tugaydi.", "Buyruq"],
    ["يَسَارٌ nima?", ["chap", "o‘ng", "yo‘l", "to‘g‘ri"], "يَسَارٌ — chap, يَمِينٌ — o‘ng.", "So‘zlar"]] },

{ id: "c2-9", title: "Qaysi biri yaxshiroq?", ar: "أَفْعَلُ مِنْ", goal: "Ikki narsani solishtirasiz va «eng» deysiz",
  words: [["أَكْبَرُ", "kattaroq"], ["أَصْغَرُ", "kichikroq"], ["أَجْمَلُ", "chiroyliroq"], ["أَفْضَلُ", "yaxshiroq, afzalroq"], ["أَسْرَعُ", "tezroq"], ["أَرْخَصُ", "arzonroq"], ["قَرْيَةٌ", "qishloq"], ["هَادِئٌ", "tinch"], ["مُزْدَحِمٌ", "gavjum, tirband"], ["هَوَاءٌ", "havo"], ["حَيَاةٌ", "hayot"]],
  rules: [
    { h: "-roq", p: "Sifatdan أَفْعَلُ qolipi yasaladi, keyin مِنْ — «...dan» keladi. Bu shakl jinsga qarab o‘zgarmaydi va tanvin olmaydi.", t: [["كَبِيرٌ — أَكْبَرُ", "katta — kattaroq"], ["المَدِينَةُ أَكْبَرُ مِنَ القَرْيَةِ.", "Shahar qishloqdan kattaroq."]] },
    { h: "Eng", p: "Shu shaklning o‘zi مِنْ siz, otdan oldin kelsa, «eng» bo‘ladi.", t: [["أَكْبَرُ مَدِينَةٍ", "eng katta shahar"], ["أَفْضَلُ طَالِبٍ", "eng yaxshi talaba"]] },
    { h: "Qaysi?", p: "أَيُّ — «qaysi», keyingi ot kasrada. Muannas ot bilan أَيَّةُ ham aytiladi.", t: [["أَيُّ كِتَابٍ أَفْضَلُ؟", "Qaysi kitob yaxshiroq?"]] }],
  text: { title: "Shahar yoki qishloq", lines: [["أَنَا أَسْكُنُ فِي المَدِينَةِ، وَعَمِّي يَسْكُنُ فِي القَرْيَةِ.", "Men shaharda yashayman, amakim qishloqda."], ["المَدِينَةُ أَكْبَرُ مِنَ القَرْيَةِ، وَلَكِنَّهَا مُزْدَحِمَةٌ.", "Shahar qishloqdan katta, lekin gavjum."], ["الحَيَاةُ فِي القَرْيَةِ هَادِئَةٌ، وَالهَوَاءُ أَنْظَفُ.", "Qishloqda hayot tinch, havo tozaroq."], ["الطَّعَامُ فِي القَرْيَةِ أَرْخَصُ أَيْضًا.", "Qishloqda ovqat ham arzonroq."], ["وَلَكِنَّ المُسْتَشْفَى بَعِيدٌ عَنِ القَرْيَةِ.", "Lekin kasalxona qishloqdan uzoq."], ["بَيْتُ عَمِّي أَجْمَلُ بَيْتٍ فِي القَرْيَةِ.", "Amakimning uyi — qishloqdagi eng chiroyli uy."]] },
  quiz: [
    ["القِطَارُ ______ مِنَ الحَافِلَةِ.", ["أَسْرَعُ", "سَرِيعٌ", "الأَسْرَعُ", "سَرِيعَةٌ"], "مِنَ bor, demak qiyoslash: أَسْرَعُ مِنْ.", "Qiyosiy daraja"],
    ["«Eng katta shahar» qaysi?", ["أَكْبَرُ مَدِينَةٍ", "أَكْبَرُ مِنْ مَدِينَةٍ", "مَدِينَةٌ كَبِيرَةٌ", "المَدِينَةُ كَبِيرَةٌ"], "أَفْعَلُ + ot kasrada = «eng».", "Orttirma daraja"],
    ["جَمِيلٌ dan «chiroyliroq» qanday yasaladi?", ["أَجْمَلُ", "جَمَالٌ", "جَمِيلَةٌ", "مُجْمَلٌ"], "أَفْعَلُ qolipi: ج م ل — أَجْمَلُ.", "Qiyosiy daraja"],
    ["Matnga ko‘ra qishloqning kamchiligi nima?", ["Kasalxona uzoq", "Havo iflos", "Ovqat qimmat", "Odam ko‘p"], "المُسْتَشْفَى بَعِيدٌ عَنِ القَرْيَةِ.", "Matn"],
    ["Shahar haqida nima deyilgan?", ["Katta va gavjum", "Kichik va tinch", "Arzon va toza", "Uzoq va eski"], "أَكْبَرُ مِنَ القَرْيَةِ، وَلَكِنَّهَا مُزْدَحِمَةٌ.", "Matn"],
    ["هَادِئٌ so‘zining aksi qaysi?", ["مُزْدَحِمٌ", "نَظِيفٌ", "قَرِيبٌ", "رَخِيصٌ"], "هَادِئٌ — tinch, مُزْدَحِمٌ — gavjum.", "So‘zlar"]] },

{ id: "c2-10", title: "Ob-havo va «edi»", ar: "كَيْفَ الجَوُّ؟", goal: "Ob-havoni aytasiz va o‘tmishdagi holatni tasvirlaysiz",
  words: [["جَوٌّ", "ob-havo"], ["حَارٌّ", "issiq"], ["بَارِدٌ", "sovuq"], ["مَطَرٌ", "yomg‘ir"], ["ثَلْجٌ", "qor"], ["رِيحٌ", "shamol"], ["الرَّبِيعُ", "bahor"], ["الصَّيْفُ", "yoz"], ["الخَرِيفُ", "kuz"], ["الشِّتَاءُ", "qish"], ["مُعْتَدِلٌ", "mo‘tadil"], ["كَانَ", "edi, bo‘ldi"]],
  rules: [
    { h: "كَانَ — «edi»", p: "Hozirgi zamonda «bo‘lmoq» aytilmaydi, o‘tmishda esa كَانَ kerak. Uning kesimi fatha oladi.", t: [["الجَوُّ بَارِدٌ.", "Havo sovuq."], ["كَانَ الجَوُّ بَارِدًا.", "Havo sovuq edi."]] },
    { h: "Shaxslar bo‘yicha", p: "كَانَ ham o‘tgan zamon fe’li kabi tuslanadi, lekin «men, sen, biz»da alif tushadi.", t: [["كُنْتُ", "(men) edim"], ["كُنْتَ", "(sen) eding"], ["كَانَتْ", "(u, ayol) edi"], ["كُنَّا", "(biz) edik"], ["كَانُوا", "(ular) edi"]] },
    { h: "Yil fasllari", p: "«Qishda, yozda» فِي bilan aytiladi.", t: [["فِي الشِّتَاءِ", "qishda"], ["يَنْزِلُ الثَّلْجُ.", "Qor yog‘yapti."]] }],
  text: { title: "To‘rt fasl", lines: [["فِي بِلَادِنَا أَرْبَعَةُ فُصُولٍ.", "Yurtimizda to‘rt fasl bor."], ["الصَّيْفُ حَارٌّ جِدًّا، وَالشِّتَاءُ بَارِدٌ.", "Yoz juda issiq, qish sovuq."], ["أُحِبُّ الرَّبِيعَ، لِأَنَّ الجَوَّ مُعْتَدِلٌ.", "Bahorni yaxshi ko‘raman, chunki havo mo‘tadil."], ["كَانَ الجَوُّ أَمْسِ بَارِدًا، وَنَزَلَ المَطَرُ.", "Kecha havo sovuq edi, yomg‘ir yog‘di."], ["كُنْتُ فِي البَيْتِ، وَكَانَتْ أُخْتِي فِي المَدْرَسَةِ.", "Men uyda edim, singlim maktabda edi."], ["اليَوْمَ الشَّمْسُ جَمِيلَةٌ، وَسَنَلْعَبُ فِي الحَدِيقَةِ.", "Bugun quyosh charaqlab turibdi, bog‘da o‘ynaymiz."]] },
  quiz: [
    ["كَانَ الجَوُّ ______ .", ["حَارًّا", "حَارٌّ", "حَارٍّ", "الحَارُّ"], "كَانَ ning kesimi fatha oladi: حَارًّا.", "كان"],
    ["أَنَا ______ فِي البَيْتِ أَمْسِ.", ["كُنْتُ", "كَانَ", "كَانَتْ", "كُنَّا"], "«Men edim» — كُنْتُ.", "كان"],
    ["ثَلْجٌ qaysi faslda ko‘p yog‘adi?", ["الشِّتَاءُ", "الصَّيْفُ", "الرَّبِيعُ", "الخَرِيفُ"], "ثَلْجٌ — qor, الشِّتَاءُ — qish.", "Fasllar"],
    ["Hikoya qiluvchi nega bahorni yaxshi ko‘radi?", ["Havo mo‘tadil", "Qor yog‘adi", "Ta’til bo‘ladi", "Juda issiq"], "لِأَنَّ الجَوَّ مُعْتَدِلٌ.", "Matn"],
    ["مَرْيَمُ ______ فِي المَدْرَسَةِ.", ["كَانَتْ", "كَانَ", "كُنْتُ", "كَانُوا"], "Maryam — u (ayol): كَانَتْ.", "كان"],
    ["Kecha singil qayerda edi?", ["Maktabda", "Uyda", "Bog‘da", "Bozorda"], "كَانَتْ أُخْتِي فِي المَدْرَسَةِ.", "Matn"]] },

{ id: "c2-11", title: "Shifokor huzurida", ar: "عِنْدَ الطَّبِيبِ", goal: "Nima og‘riyotganini va nima qilish kerakligini aytasiz",
  words: [["مَرِيضٌ", "kasal"], ["أَلَمٌ", "og‘riq", "«Alam» shundan"], ["دَوَاءٌ", "dori"], ["بَطْنٌ", "qorin"], ["أَسْنَانٌ", "tishlar"], ["حَرَارَةٌ", "isitma, harorat"], ["يَجِبُ", "kerak, shart"], ["يُمْكِنُ", "mumkin"], ["يَسْتَرِيحُ", "dam oladi"], ["مَرَّةٌ", "bir marta"], ["صِحَّةٌ", "sog‘liq"]],
  rules: [
    { h: "أَنْ + fe’l", p: "«Istayman, kerak, mumkin» dan keyin ikkinchi fe’l أَنْ bilan keladi va oxiri fatha bo‘ladi.", t: [["أُرِيدُ أَنْ أَنَامَ.", "Uxlashni istayman."], ["يَجِبُ أَنْ تَشْرَبَ الدَّوَاءَ.", "Dori ichishing kerak."], ["يُمْكِنُ أَنْ تَذْهَبَ.", "Borishing mumkin."]] },
    { h: "Nima og‘riyapti?", p: "عِنْدِي أَلَمٌ فِي ... — «...im og‘riyapti».", t: [["عِنْدِي أَلَمٌ فِي رَأْسِي.", "Boshim og‘riyapti."], ["عِنْدِي حَرَارَةٌ.", "Isitmam bor."]] }],
  text: { title: "Qabulda", talk: true, lines: [["أَهْلًا. مَا المُشْكِلَةُ؟", "Xush kelibsiz. Nima bezovta qilyapti?"], ["أَنَا مَرِيضٌ يَا دُكْتُورُ. عِنْدِي أَلَمٌ فِي رَأْسِي.", "Kasalman, doktor. Boshim og‘riyapti."], ["هَلْ عِنْدَكَ حَرَارَةٌ؟", "Isitmangiz bormi?"], ["نَعَمْ، مُنْذُ يَوْمَيْنِ.", "Ha, ikki kundan beri."], ["يَجِبُ أَنْ تَشْرَبَ هَذَا الدَّوَاءَ ثَلَاثَ مَرَّاتٍ فِي اليَوْمِ.", "Bu dorini kuniga uch marta ichishingiz kerak."], ["هَلْ يُمْكِنُ أَنْ أَذْهَبَ إِلَى العَمَلِ؟", "Ishga borsam bo‘ladimi?"], ["لَا، يَجِبُ أَنْ تَسْتَرِيحَ فِي البَيْتِ، وَأَنْ تَشْرَبَ المَاءَ كَثِيرًا.", "Yo‘q, uyda dam olishingiz va ko‘p suv ichishingiz kerak."], ["شُكْرًا يَا دُكْتُورُ.", "Rahmat, doktor."]] },
  quiz: [
    ["أُرِيدُ أَنْ ______ .", ["أَنَامَ", "أَنَامُ", "نَامَ", "سَأَنَامُ"], "أَنْ dan keyin fe’l oxiri fatha: أَنَامَ.", "أن + fe’l"],
    ["يَجِبُ أَنْ ______ الدَّوَاءَ يَا عَلِيُّ.", ["تَشْرَبَ", "تَشْرَبُ", "شَرِبْتَ", "اِشْرَبْ"], "«Ichishing kerak» — أَنْ تَشْرَبَ.", "أن + fe’l"],
    ["Dorini kuniga necha marta ichish kerak?", ["Uch marta", "Bir marta", "Ikki marta", "To‘rt marta"], "ثَلَاثَ مَرَّاتٍ فِي اليَوْمِ.", "Matn"],
    ["Bemor qachondan beri isitmalayapti?", ["Ikki kundan beri", "Uch kundan beri", "Bir haftadan beri", "Bugundan"], "مُنْذُ يَوْمَيْنِ — ikki kundan beri.", "Matn"],
    ["«Tishim og‘riyapti» qaysi?", ["عِنْدِي أَلَمٌ فِي أَسْنَانِي.", "عِنْدِي أَلَمٌ فِي بَطْنِي.", "عِنْدِي أَلَمٌ فِي رَأْسِي.", "عِنْدِي حَرَارَةٌ."], "أَسْنَانٌ — tishlar, بَطْنٌ — qorin.", "Og‘riq"],
    ["Shifokor ishga borish haqida nima dedi?", ["Uyda dam olish kerak", "Borsa bo‘ladi", "Ertaga borsin", "Tushdan keyin borsin"], "لَا، يَجِبُ أَنْ تَسْتَرِيحَ فِي البَيْتِ.", "Matn"]] },

{ id: "c2-12", title: "Gaplarni bog‘lash", ar: "لِأَنَّ وَلَكِنَّ وَالَّذِي", goal: "Sabab, qarshilik va «...gan» bilan uzunroq gap tuzasiz. B1 ga tayyorsiz",
  words: [["لِأَنَّ", "chunki"], ["لَكِنَّ", "lekin"], ["لِذَلِكَ", "shuning uchun"], ["عِنْدَمَا", "...ganda"], ["الَّذِي", "...gan (muzakkar)"], ["الَّتِي", "...gan (muannas)"], ["يُحِبُّ", "yaxshi ko‘radi"], ["يَتَعَلَّمُ", "o‘rganadi"], ["سَهْلٌ", "oson"], ["صَعْبٌ", "qiyin"], ["مُفِيدٌ", "foydali"]],
  rules: [
    { h: "Chunki va lekin", p: "لِأَنَّ va لَكِنَّ dan keyin fe’l emas, ot yoki qo‘shimcha keladi. Ot fatha oladi.", t: [["أَدْرُسُ لِأَنَّ الِامْتِحَانَ قَرِيبٌ.", "O‘qiyapman, chunki imtihon yaqin."], ["أَنَا مَرِيضٌ، لِأَنَّنِي شَرِبْتُ مَاءً بَارِدًا.", "Kasalman, chunki sovuq suv ichdim."]] },
    { h: "Sababmi, natijami?", p: "لِأَنَّ dan keyin sabab, لِذَلِكَ dan keyin natija aytiladi.", t: [["الدَّرْسُ صَعْبٌ، لِذَلِكَ أَدْرُسُ كَثِيرًا.", "Dars qiyin, shuning uchun ko‘p o‘qiyman."]] },
    { h: "Men o‘qigan kitob", p: "الَّذِي va الَّتِي oldingi aniq (ال li) otni izohlaydi. Ot jinsiga qarab tanlanadi.", t: [["الكِتَابُ الَّذِي قَرَأْتُهُ", "men o‘qigan kitob"], ["المَدِينَةُ الَّتِي زُرْتُهَا", "men borgan shahar"]] }],
  text: { title: "Men nega arab tilini o‘rganyapman", lines: [["اِسْمِي سَارَةُ، وَأَنَا أَتَعَلَّمُ اللُّغَةَ العَرَبِيَّةَ مُنْذُ سَنَةٍ.", "Ismim Sora, bir yildan beri arab tilini o‘rganaman."], ["أَتَعَلَّمُهَا لِأَنَّنِي أُحِبُّ القُرْآنَ، وَأُرِيدُ أَنْ أَفْهَمَهُ.", "Uni o‘rganaman, chunki Qur’onni yaxshi ko‘raman va uni tushunishni istayman."], ["فِي البِدَايَةِ كَانَتِ الحُرُوفُ صَعْبَةً، لَكِنَّهَا سَهْلَةٌ الآنَ.", "Boshida harflar qiyin edi, lekin hozir oson."], ["الكِتَابُ الَّذِي أَقْرَؤُهُ مُفِيدٌ، وَالمُعَلِّمَةُ الَّتِي تُدَرِّسُنِي صَبُورَةٌ.", "O‘qiyotgan kitobim foydali, menga dars beradigan o‘qituvchi sabrli."], ["عِنْدَمَا لَا أَعْرِفُ كَلِمَةً، أَكْتُبُهَا فِي دَفْتَرِي.", "Bir so‘zni bilmasam, uni daftarimga yozaman."], ["سَيَكُونُ الِامْتِحَانُ بَعْدَ شَهْرٍ، لِذَلِكَ أَدْرُسُ كُلَّ يَوْمٍ.", "Imtihon bir oydan keyin bo‘ladi, shuning uchun har kuni o‘qiyman."]] },
  quiz: [
    ["أَدْرُسُ كَثِيرًا ______ الِامْتِحَانَ قَرِيبٌ.", ["لِأَنَّ", "لِذَلِكَ", "الَّذِي", "لَكِنْ"], "Imtihon yaqinligi — sabab: لِأَنَّ.", "Sabab"],
    ["الدَّرْسُ صَعْبٌ، ______ أَدْرُسُ كَثِيرًا.", ["لِذَلِكَ", "لِأَنَّ", "الَّتِي", "الَّذِي"], "Ko‘p o‘qish — natija: لِذَلِكَ.", "Natija"],
    ["السَّيَّارَةُ ______ اشْتَرَيْتُهَا جَدِيدَةٌ.", ["الَّتِي", "الَّذِي", "الَّذِينَ", "لِأَنَّ"], "السَّيَّارَةُ muannas: الَّتِي.", "Nisbiy olmosh"],
    ["Sora nega arab tilini o‘rganyapti?", ["Qur’onni tushunish uchun", "Safar qilish uchun", "Ish topish uchun", "Do‘sti uchun"], "لِأَنَّنِي أُحِبُّ القُرْآنَ، وَأُرِيدُ أَنْ أَفْهَمَهُ.", "Matn"],
    ["Unga boshida nima qiyin bo‘lgan?", ["Harflar", "Imtihon", "Kitob", "O‘qituvchi"], "فِي البِدَايَةِ كَانَتِ الحُرُوفُ صَعْبَةً.", "Matn"],
    ["Notanish so‘zni nima qiladi?", ["Daftariga yozadi", "O‘qituvchidan so‘raydi", "O‘tkazib yuboradi", "Telefondan qaraydi"], "أَكْتُبُهَا فِي دَفْتَرِي — «daftarimga yozaman».", "Matn"]] }
];
