// Original practice material in the style of Uzbekistan's Multilevel Arabic exam.
// Texts are stored WITH harakat; the site strips them for exam mode.
// q: question, o: options, a: index of the correct option, why: one Uzbek explanation per option.
// Listening sets may set `audio: "audio/file.mp3"`; without it the browser's Arabic voice reads the text.

const SETS = [
  {
    id: "r1", type: "read", level: "B1", title: "Samarqandga sayohat",
    text: "أَصْدِقَائِي الأَعِزَّاءَ، يُنَظِّمُ نَادِي السَّفَرِ رِحْلَةً إِلَى مَدِينَةِ سَمَرْقَنْدَ يَوْمَ السَّبْتِ القَادِمِ. تَنْطَلِقُ الحَافِلَةُ مِنْ أَمَامِ النَّادِي فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا، وَنَعُودُ فِي المَسَاءِ. سَنَزُورُ سَاحَةَ رِيجِسْتَانَ أَوَّلًا، ثُمَّ نَتَنَاوَلُ الغَدَاءَ فِي مَطْعَمٍ قَرِيبٍ مِنَ السُّوقِ. ثَمَنُ الرِّحْلَةِ يَشْمَلُ النَّقْلَ وَالغَدَاءَ، وَلَكِنَّهُ لَا يَشْمَلُ تَذَاكِرَ المَتَاحِفِ. عَلَى مَنْ يَرْغَبُ فِي المُشَارَكَةِ أَنْ يُسَجِّلَ اسْمَهُ قَبْلَ يَوْمِ الخَمِيسِ.",
    gloss: {
      "ينظم": ["uyushtiradi", "ن ظ م"], "تنطلق": ["jo‘naydi", "ط ل ق"], "الحافلة": ["avtobus", "ح ف ل"],
      "نتناول": ["tanovul qilamiz", "ن و ل"], "يشمل": ["o‘z ichiga oladi", "ش م ل"], "تذاكر": ["chiptalar", "ذ ك ر"],
      "يرغب": ["xohlaydi", "ر غ ب"], "يسجل": ["ro‘yxatga yozdiradi", "س ج ل"]
    },
    questions: [
      { id: "r1a", q: "ما الذي يدفعه المشارك زيادة على ثمن الرحلة؟", o: ["ثمن الغداء", "أجرة الحافلة", "تذاكر المتاحف", "لا يدفع شيئًا"], a: 2, why: [
        "Tushlik narxga kiradi: يشمل النقل والغداء.",
        "Avtobus ham kiradi. النقل — «transport, tashish» degani.",
        "To‘g‘ri. Matnda لا يشمل تذاكر المتاحف deyilgan: muzey chiptalari narxga kirmaydi, demak alohida to‘lanadi.",
        "ولكنه («ammo u») so‘zidan keyin istisno keladi. Shu bog‘lovchini ko‘rsangiz, davomini diqqat bilan o‘qing."] },
      { id: "r1b", q: "ما آخر يوم يمكن التسجيل فيه؟", o: ["الأربعاء", "الخميس", "الجمعة", "السبت"], a: 0, why: [
        "To‘g‘ri. قبل يوم الخميس — «payshanbadan oldin». Demak oxirgi kun — chorshanba.",
        "Matnda payshanba bor, lekin oldida قبل («oldin») turibdi. Payshanba kuni kech bo‘ladi.",
        "Juma matnda umuman tilga olinmagan.",
        "Shanba — sayohat kuni, ro‘yxatdan o‘tish kuni emas."] },
      { id: "r1c", q: "ما الهدف من هذا النص؟", o: ["وصف تاريخ سمرقند", "دعوة الأعضاء إلى رحلة", "الشكوى من ثمن الرحلة", "الاعتذار عن إلغاء رحلة"], a: 1, why: [
        "Samarqand tilga olingan, ammo uning tarixi haqida bir gap ham yo‘q.",
        "To‘g‘ri. Vaqt, narx va ro‘yxatdan o‘tish tartibi berilgan: bu a’zolarni sayohatga taklif.",
        "الشكوى — «shikoyat». Matnda norozilik yo‘q, narx faqat tushuntirilgan.",
        "إلغاء — «bekor qilish». Sayohat bekor qilinmagan, aksincha e’lon qilinmoqda."] }
    ]
  },
  {
    id: "r2", type: "read", level: "B2", title: "Ekrandan o‘qish",
    text: "يَظُنُّ كَثِيرٌ مِنَ النَّاسِ أَنَّ القِرَاءَةَ مِنَ الشَّاشَةِ لَا تَخْتَلِفُ عَنِ القِرَاءَةِ مِنَ الوَرَقِ. غَيْرَ أَنَّ بَعْضَ البَاحِثِينَ يَرَوْنَ أَنَّ الأَمْرَ يَتَوَقَّفُ عَلَى نَوْعِ النَّصِّ وَهَدَفِ القَارِئِ. فَعِنْدَمَا نَقْرَأُ خَبَرًا قَصِيرًا، لَا نُلَاحِظُ فَرْقًا كَبِيرًا. أَمَّا إِذَا كَانَ النَّصُّ طَوِيلًا وَمُعَقَّدًا، فَإِنَّ القَارِئَ يَمِيلُ إِلَى الإِسْرَاعِ أَمَامَ الشَّاشَةِ، فَتَفُوتُهُ تَفَاصِيلُ مُهِمَّةٌ. وَلَا يَعْنِي ذَلِكَ أَنْ نَتْرُكَ الكُتُبَ الإِلِكْتِرُونِيَّةَ، بَلْ أَنْ نُبْطِئَ عِنْدَ قِرَاءَتِهَا، وَأَنْ نُدَوِّنَ مُلَاحَظَاتِنَا كَمَا نَفْعَلُ مَعَ الكِتَابِ الوَرَقِيِّ.",
    gloss: {
      "يظن": ["o‘ylaydi, gumon qiladi", "ظ ن ن"], "نلاحظ": ["sezamiz, payqaymiz", "ل ح ظ"], "ومعقدا": ["va murakkab", "ع ق د"],
      "يميل": ["moyil bo‘ladi", "م ي ل"], "فتفوته": ["shunda uning e’tiboridan chetda qoladi", "ف و ت"],
      "نبطئ": ["sekinlashamiz", "ب ط أ"], "ندون": ["yozib boramiz", "د و ن"], "تفاصيل": ["tafsilotlar", "ف ص ل"]
    },
    questions: [
      { id: "r2a", q: "ما الفكرة الرئيسة في النص؟", o: ["القراءة من الشاشة أفضل دائمًا", "يجب أن نترك الكتب الإلكترونية", "لا فرق أبدًا بين الشاشة والورق", "أثر الشاشة يختلف باختلاف النص وطريقة القراءة"], a: 3, why: [
        "دائمًا («doim») kabi keskin so‘zlardan ehtiyot bo‘ling. Matn bunday demaydi.",
        "Matnda teskarisi: ولا يعني ذلك أن نترك — «bu ularni tashlash kerak degani emas».",
        "Bu matn boshidagi ko‘pchilikning fikri. غير أن («biroq») dan keyin muallif uni rad etadi.",
        "To‘g‘ri. Asosiy fikr غير أن dan keyin keladi: hammasi matn turi va o‘quvchining maqsadiga bog‘liq."] },
      { id: "r2b", q: "لماذا تفوت القارئ تفاصيل مهمة أمام الشاشة؟", o: ["لأن الخط صغير", "لأنه يقرأ بسرعة", "لأن النص قصير", "لأنه يدون ملاحظات كثيرة"], a: 1, why: [
        "Harf kattaligi haqida matnda gap yo‘q. Mantiqan to‘g‘ri tuyulsa ham, dalil matnda bo‘lishi shart.",
        "To‘g‘ri. يميل إلى الإسراع — «shoshilishga moyil». Matn فتفوته («shunda... chetda qoladi») bilan sabab va natijani bog‘laydi.",
        "Aksincha: muammo matn uzun va murakkab (طويلًا ومعقدًا) bo‘lganda chiqadi.",
        "Yozib borish — muammo emas, muallif taklif qilgan yechim."] },
      { id: "r2c", q: "ما معنى «يتوقف على» في النص؟", o: ["يعتمد على", "ينتهي عند", "يقف فوق", "يبتعد عن"], a: 0, why: [
        "To‘g‘ri. توقف على — «bog‘liq bo‘lmoq», ya’ni اعتمد على bilan ma’nodosh.",
        "توقف o‘zi «to‘xtadi» degani, ammo على bilan ma’nosi o‘zgaradi. Fe’lni predlogi bilan birga yodlang.",
        "Bu ildizning (و ق ف) so‘zma-so‘z ma’nosi. Matnda hech kim biror narsaning ustida turgani yo‘q.",
        "يبتعد عن — «uzoqlashadi». Gap ma’nosiga to‘g‘ri kelmaydi."] }
    ]
  },
  {
    id: "r3", type: "read", level: "C1", title: "Mashina tarjimasi",
    text: "لَا شَكَّ فِي أَنَّ التَّرْجَمَةَ الآلِيَّةَ قَدْ بَلَغَتْ مُسْتَوًى لَمْ يَكُنْ أَحَدٌ يَتَوَقَّعُهُ قَبْلَ عَقْدَيْنِ. وَمَعَ ذَلِكَ، فَإِنَّ القَوْلَ بِأَنَّهَا سَتُغْنِي عَنْ تَعَلُّمِ اللُّغَاتِ يَنْطَوِي عَلَى تَبْسِيطٍ مُخِلٍّ. فَاللُّغَةُ لَيْسَتْ وِعَاءً لِلْمَعْلُومَاتِ فَحَسْبُ، وَإِنَّمَا هِيَ أَيْضًا طَرِيقَةٌ فِي النَّظَرِ إِلَى العَالَمِ. قَدْ تَنْقُلُ الآلَةُ مَعْنَى الجُمْلَةِ نَقْلًا دَقِيقًا، لَكِنَّهَا كَثِيرًا مَا تَعْجِزُ عَنْ نَقْلِ السُّخْرِيَةِ وَالتَّلْمِيحِ وَمَا يَسْكُتُ عَنْهُ المُتَكَلِّمُ عَمْدًا. لِذَا فَالأَجْدَرُ بِنَا أَنْ نَعُدَّ التَّرْجَمَةَ الآلِيَّةَ مُسَاعِدًا لِلْمُتَعَلِّمِ، لَا بَدِيلًا عَنِ التَّعَلُّمِ.",
    gloss: {
      "عقدين": ["ikki o‘n yillik", "ع ق د"], "ستغني": ["o‘rnini bosadi, keraksiz qiladi", "غ ن ي"], "ينطوي": ["o‘z ichiga oladi", "ط و ي"],
      "وعاء": ["idish", "و ع ي"], "تعجز": ["ojiz qoladi", "ع ج ز"], "السخرية": ["kinoya, istehzo", "س خ ر"],
      "والتلميح": ["va ishora", "ل م ح"], "عمدا": ["ataylab", "ع م د"], "نعد": ["deb hisoblaymiz", "ع د د"], "بديلا": ["o‘rnini bosuvchi", "ب د ل"]
    },
    questions: [
      { id: "r3a", q: "ما موقف الكاتب من الترجمة الآلية؟", o: ["يرفض استخدامها رفضًا تامًّا", "يراها أداة مفيدة لا تغني عن التعلم", "يرى أنها ستحل محل تعلم اللغات", "لا يبدي رأيًا فيها"], a: 1, why: [
        "Muallif uning yutug‘ini birinchi gapdayoq tan oladi, demak to‘liq rad etmaydi.",
        "To‘g‘ri. Xulosada: مساعدًا للمتعلم، لا بديلًا عن التعلم — «yordamchi, ammo o‘rinbosar emas».",
        "Aynan shu fikrni muallif تبسيط مخل deb tanqid qiladi.",
        "الأجدر بنا أن («biz uchun ma’qulrog‘i») iborasi muallifning ochiq pozitsiyasini bildiradi."] },
      { id: "r3b", q: "ما المقصود بعبارة «تبسيط مخل»؟", o: ["شرح سهل ومفيد", "تفصيل زائد على الحاجة", "تبسيط يشوه الحقيقة", "فكرة صحيحة لكنها قديمة"], a: 2, why: [
        "مخل salbiy so‘z: «buzadigan, zarar yetkazadigan». «Foydali» unga zid.",
        "تبسيط — «soddalashtirish», تفصيل esa uning teskarisi: «batafsil bayon».",
        "To‘g‘ri. تبسيط «soddalashtirish», مخل esa أخلّ («buzdi») fe’lidan: haqiqatni buzadigan darajada soddalashtirish.",
        "Matnda fikrning eskiligi haqida gap yo‘q."] },
      { id: "r3c", q: "ما الذي يصعب على الآلة نقله بحسب النص؟", o: ["المعاني غير المصرح بها", "الجمل الطويلة", "المعلومات الدقيقة", "أسماء الأماكن"], a: 0, why: [
        "To‘g‘ri. Kinoya, ishora va ataylab aytilmagan narsa — bularning umumiy nomi «ochiq aytilmagan ma’nolar».",
        "Gap uzunligi matnda tilga olinmagan.",
        "Aksincha: mashina ma’noni نقلًا دقيقًا («aniq») yetkazishi mumkin deyilgan.",
        "Joy nomlari haqida matnda hech narsa yo‘q."] }
    ]
  },
  {
    id: "l1", type: "listen", level: "B1", title: "Vokzaldagi e’lon",
    text: "أَيُّهَا الرُّكَّابُ الكِرَامُ، نَعْتَذِرُ عَنْ تَأَخُّرِ القِطَارِ المُتَّجِهِ إِلَى بُخَارَى. سَيَصِلُ القِطَارُ فِي السَّاعَةِ الثَّالِثَةِ وَالنِّصْفِ بَدَلًا مِنَ السَّاعَةِ الثَّالِثَةِ، وَسَيَقِفُ عَلَى الرَّصِيفِ الخَامِسِ لَا الثَّانِي. نَشْكُرُكُمْ عَلَى صَبْرِكُمْ.",
    gloss: { "نعتذر": ["uzr so‘raymiz", "ع ذ ر"], "تأخر": ["kechikish", "أ خ ر"], "المتجه": ["yo‘l olgan", "و ج ه"], "الرصيف": ["perron", "ر ص ف"], "بدلا": ["o‘rniga", "ب د ل"] },
    questions: [
      { id: "l1a", q: "متى سيصل القطار؟", o: ["في الثالثة", "في الخامسة", "في الثالثة والنصف", "في الثانية والنصف"], a: 2, why: [
        "Bu eski vaqt. بدلًا من («o‘rniga») dan keyin endi amal qilmaydigan ma’lumot keladi.",
        "«Beshinchi» — vaqt emas, perron raqami.",
        "To‘g‘ri. الثالثة والنصف — uch yarim. E’londa avval yangi vaqt aytiladi.",
        "«Ikkinchi» — eski perron raqami, vaqt bilan aralashtirmang."] },
      { id: "l1b", q: "على أي رصيف سيقف القطار؟", o: ["الثاني", "الخامس", "الثالث", "السادس"], a: 1, why: [
        "لا الثاني — «ikkinchi emas». Tinglashda inkor لا ni o‘tkazib yubormang.",
        "To‘g‘ri. على الرصيف الخامس لا الثاني — «beshinchi perronda, ikkinchida emas».",
        "«Uchinchi» faqat soat uchun ishlatilgan.",
        "Bu raqam e’londa umuman yo‘q."] }
    ]
  },
  {
    id: "l2", type: "listen", level: "B2", title: "Nega bankdan ketdim",
    text: "قَرَّرْتُ قَبْلَ سَنَةٍ أَنْ أَتْرُكَ عَمَلِي فِي المَصْرِفِ وَأَنْ أَفْتَحَ مَخْبَزًا صَغِيرًا. ظَنَّ أَهْلِي أَنَّنِي أَبْحَثُ عَنْ مَالٍ أَكْثَرَ، لَكِنَّ السَّبَبَ كَانَ مُخْتَلِفًا: كُنْتُ أُرِيدُ أَنْ أَرَى نَتِيجَةَ عَمَلِي بِعَيْنَيَّ كُلَّ يَوْمٍ. دَخْلِي اليَوْمَ أَقَلُّ مِنْ قَبْلُ، وَمَعَ ذَلِكَ لَسْتُ نَادِمًا.",
    gloss: { "المصرف": ["bank", "ص ر ف"], "مخبزا": ["novvoyxona", "خ ب ز"], "دخلي": ["daromadim", "د خ ل"], "نادما": ["pushaymon", "ن د م"] },
    questions: [
      { id: "l2a", q: "لماذا ترك المتحدث المصرف؟", o: ["ليرى ثمرة عمله كل يوم", "ليكسب مالًا أكثر", "لأن أهله طلبوا ذلك", "لأن المصرف أغلق"], a: 0, why: [
        "To‘g‘ri. أن أرى نتيجة عملي — «ishim natijasini ko‘rish». ثمرة («meva, samara») shu ma’noni boshqa so‘z bilan beradi.",
        "Bu oilasining taxmini (ظن أهلي). لكن dan keyin u rad etiladi.",
        "Oilasi so‘ramagan, faqat sababni noto‘g‘ri tushungan.",
        "Bank yopilgani aytilmagan, u o‘zi qaror qilgan: قررت."] },
      { id: "l2b", q: "كيف يشعر المتحدث الآن؟", o: ["نادم على قراره", "قلق على أهله", "يريد العودة إلى المصرف", "راض عن قراره"], a: 3, why: [
        "لست نادمًا — «pushaymon emasman». لست inkor ekanini eshitish muhim.",
        "Oilasi haqida xavotir bildirilmagan.",
        "Daromadi kamaygan bo‘lsa ham, qaytish istagi aytilmagan.",
        "To‘g‘ri. ومع ذلك لست نادمًا: «shunga qaramay pushaymon emasman», demak qaroridan rozi."] }
    ]
  }
];

const GRAMMAR = {
  id: "g", type: "grammar", title: "Grammatika", questions: [
    { id: "g1", rule: "3–10 sonlari", q: "في الصف ______ طالبات.", o: ["خمسة", "خمس", "الخمسة", "خامس"], a: 1, why: [
      "طالبات — muannas, xuddi shu sababli ة kerak emas. 3–10 sonlari sanalgan otga teskari jinsda keladi.",
      "To‘g‘ri. Ot muannas (طالبة), son esa ة siz: خمس طالبات. Erkaklar bilan aksincha: خمسة طلاب.",
      "Son bu yerda ال olmaydi, chunki طالبات noaniq holatda.",
      "خامس — «beshinchi», tartib son. Bizga miqdor kerak."] },
    { id: "g2", rule: "كان va uning xabari", q: "كَانَ الطَّالِبُ ______ .", o: ["مُجْتَهِدٌ", "مُجْتَهِدٍ", "المُجْتَهِدُ", "مُجْتَهِدًا"], a: 3, why: [
      "Agar كان bo‘lmasa, to‘g‘ri bo‘lardi: الطالبُ مجتهدٌ. كان esa xabarni nasb qiladi.",
      "Jar holati uchun predlog yoki izofa kerak, bu yerda ikkalasi ham yo‘q.",
      "Xabar bu yerda noaniq bo‘ladi, raf holati ham كان ga to‘g‘ri kelmaydi.",
      "To‘g‘ri. كان dan keyin ism raf holatida (الطالبُ), xabar nasb holatida (مجتهدًا) keladi."] },
    { id: "g3", rule: "إنّ va uning ismi", q: "إِنَّ ______ مُفِيدَةٌ.", o: ["القِرَاءَةُ", "القِرَاءَةَ", "القِرَاءَةِ", "قِرَاءَةٌ"], a: 1, why: [
      "Oddiy gapda to‘g‘ri bo‘lardi, ammo إنّ o‘z ismini nasb qiladi.",
      "To‘g‘ri. إنّ — كان ning teskarisi: ismi nasb (القراءةَ), xabari raf (مفيدةٌ).",
      "إنّ predlog emas, shuning uchun kasra kelmaydi.",
      "Raf holati to‘g‘ri kelmaydi, umumiy tushuncha esa arabchada ال bilan aytiladi."] },
    { id: "g4", rule: "Jonsiz otlar ko‘pligi", q: "السيارات ______ أمام البيت.", o: ["واقفون", "واقفين", "واقفة", "واقف"], a: 2, why: [
      "ون faqat insonlar (erkaklar) uchun ishlatiladi.",
      "ين ham insonlar uchun, bundan tashqari bu yerda raf holati kerak.",
      "To‘g‘ri. Insondan boshqa narsalar ko‘pligi birlikdagi muannas kabi moslashadi: السيارات واقفة.",
      "Muzakkar birlik. Jonsiz ko‘plik esa muannas birlik bilan keladi."] },
    { id: "g5", rule: "لم bilan inkor", q: "لَمْ ______ الرِّسَالَةَ بَعْدُ.", o: ["أَكْتُبْ", "أَكْتُبُ", "كَتَبْتُ", "أَكْتُبَ"], a: 0, why: [
      "To‘g‘ri. لم + muzori’ majzum (sukun bilan) o‘tgan zamon inkorini beradi: «hali yozmadim».",
      "Damma — odatdagi holat. لم fe’lni jazm qiladi, damma tushadi.",
      "O‘tgan zamon fe’li ما bilan inkor qilinadi: ما كتبتُ. لم bilan emas.",
      "Fatha لن va أن dan keyin keladi, لم dan keyin emas."] },
    { id: "g6", rule: "أن va fe’lning ن si", q: "يريد الطلاب أن ______ مبكرًا.", o: ["يسافرون", "سافروا", "يسافروا", "يسافرن"], a: 2, why: [
      "أن dan keyin «besh fe’l» oxiridagi ن tushib qoladi.",
      "Istak kelajakka qaratilgan, shuning uchun muzori’ kerak, o‘tgan zamon emas.",
      "To‘g‘ri. أن fe’lni nasb qiladi: يسافرون dan ن tushadi va jim alif yoziladi — يسافروا.",
      "Bu ayollar ko‘pligi, الطلاب esa muzakkar."] },
    { id: "g7", rule: "Nisbiy olmosh", q: "الكتاب ______ قرأته ممتع.", o: ["التي", "الذي", "الذين", "اللتان"], a: 1, why: [
      "التي muannas uchun: المجلة التي قرأتها. الكتاب esa muzakkar.",
      "To‘g‘ri. الكتاب — muzakkar, birlik, aniq holat: الذي. قرأته dagi ه ham kitobga qaytadi.",
      "الذين — insonlar ko‘pligi uchun.",
      "اللتان — muannas ikkilik uchun."] },
    { id: "g8", rule: "Izofa", q: "زُرْتُ ______ المَدِينَةِ.", o: ["المَتْحَفَ", "مَتْحَفًا", "مَتْحَفٌ", "مَتْحَفَ"], a: 3, why: [
      "Izofaning birinchi qismi ال olmaydi. Aniqlikni ikkinchi qism beradi.",
      "Izofaning birinchi qismi tanvin ham olmaydi.",
      "Bu to‘ldiruvchi, nasb holati kerak. Tanvin ham ortiqcha.",
      "To‘g‘ri. Ikkita «yo‘q»: ال yo‘q, tanvin yo‘q. زرت ning to‘ldiruvchisi bo‘lgani uchun fatha."] },
    { id: "g9", rule: "Fe’l–ega moslashuvi", q: "______ المهندسون إلى القاعة.", o: ["دخل", "دخلوا", "دخلن", "يدخلون"], a: 0, why: [
      "To‘g‘ri. Fe’l egadan oldin kelsa, birlikda turadi: دخل المهندسون.",
      "Ega oldin kelsa to‘g‘ri bo‘lardi: المهندسون دخلوا. Tartib o‘zgarsa, fe’l ham o‘zgaradi.",
      "دخلن — ayollar ko‘pligi.",
      "Muzori’da ham qoida bir xil: يدخل المهندسون."] },
    { id: "g10", rule: "Bog‘lovchilar", q: "درست كثيرًا، ______ نجحت في الامتحان.", o: ["لكن", "لأن", "لذلك", "بالرغم من"], a: 2, why: [
      "لكن zidlikni bildiradi. Ko‘p o‘qish va muvaffaqiyat esa bir-biriga zid emas.",
      "لأن dan keyin sabab keladi, bu yerda esa natija turibdi. Undan keyin ism yoki olmosh ham kerak bo‘lardi.",
      "To‘g‘ri. لذلك — «shuning uchun»: birinchi qism sabab, ikkinchisi natija. Insho yozishda juda kerak bo‘ladi.",
      "بالرغم من («...ga qaramay») dan keyin ot keladi, fe’l emas."] }
  ]
};

// kind: "same" = familiar from Uzbek, "false" = looks familiar but means something else
const WORDS = [
  { ar: "سَبَبٌ", uz: "sabab", root: "س ب ب", ex: "مَا سَبَبُ التَّأَخُّرِ؟", exuz: "Kechikishning sababi nima?", kind: "same", note: "O‘zbekcha «sabab» bilan bir xil" },
  { ar: "نَتِيجَةٌ", uz: "natija", root: "ن ت ج", ex: "ظَهَرَتْ نَتِيجَةُ الِامْتِحَانِ أَمْسِ.", exuz: "Imtihon natijasi kecha chiqdi.", kind: "same", note: "O‘zbekcha «natija» bilan bir xil" },
  { ar: "مَكْتَبٌ", uz: "idora, ish stoli", root: "ك ت ب", ex: "المُدِيرُ فِي مَكْتَبِهِ.", exuz: "Direktor o‘z idorasida.", kind: "false", note: "«Maktab» emas! Maktab arabcha مَدْرَسَة" },
  { ar: "تَأْثِيرٌ", uz: "ta’sir", root: "أ ث ر", ex: "لِلنَّوْمِ تَأْثِيرٌ فِي الذَّاكِرَةِ.", exuz: "Uyqu xotiraga ta’sir qiladi.", kind: "same", note: "O‘zbekcha «ta’sir» bilan bir xil" },
  { ar: "اِقْتِرَاحٌ", uz: "taklif", root: "ق ر ح", ex: "عِنْدِي اقْتِرَاحٌ آخَرُ.", exuz: "Menda boshqa taklif bor.", note: "Rasmiy xatda kerak bo‘ladi" },
  { ar: "شَكْوَى", uz: "shikoyat", root: "ش ك و", ex: "قَدَّمْتُ شَكْوَى إِلَى الإِدَارَةِ.", exuz: "Ma’muriyatga shikoyat berdim.", kind: "same", note: "«Shikoyat» bilan ildizi bir" },
  { ar: "مُنَاسَبَةٌ", uz: "tadbir, bayram; munosib payt", root: "ن س ب", ex: "نَلْتَقِي فِي المُنَاسَبَاتِ.", exuz: "Biz bayram va tadbirlarda uchrashamiz.", kind: "false", note: "«Munosabat» emas! Munosabat arabcha عَلَاقَة" },
  { ar: "حَلٌّ", uz: "yechim", root: "ح ل ل", ex: "وَجَدْنَا حَلًّا لِلْمُشْكِلَةِ.", exuz: "Muammoga yechim topdik.", kind: "same", note: "«Hal qilmoq» dagi «hal»" },
  { ar: "مُجْتَمَعٌ", uz: "jamiyat", root: "ج م ع", ex: "التَّعْلِيمُ أَسَاسُ المُجْتَمَعِ.", exuz: "Ta’lim — jamiyat asosi.", kind: "same", note: "«Jamiyat», «jamoa», «jami» bilan ildizi bir" },
  { ar: "بِيئَةٌ", uz: "atrof-muhit", root: "ب و أ", ex: "يَجِبُ أَنْ نَحْمِيَ البِيئَةَ.", exuz: "Atrof-muhitni himoya qilishimiz kerak.", note: "Insho mavzularida ko‘p uchraydi" },
  { ar: "فُرْصَةٌ", uz: "imkoniyat", root: "ف ر ص", ex: "هَذِهِ فُرْصَةٌ لَا تَتَكَرَّرُ.", exuz: "Bu takrorlanmas imkoniyat.", kind: "same", note: "«Fursat» bilan bir so‘z: qulay payt" },
  { ar: "مَسْؤُولِيَّةٌ", uz: "mas’uliyat", root: "س أ ل", ex: "هَذِهِ مَسْؤُولِيَّةٌ كَبِيرَةٌ.", exuz: "Bu katta mas’uliyat.", kind: "same", note: "O‘zbekcha «mas’uliyat» bilan bir xil" },
  { ar: "تَطَوُّرٌ", uz: "rivojlanish", root: "ط و ر", ex: "يَشْهَدُ الطِّبُّ تَطَوُّرًا سَرِيعًا.", exuz: "Tibbiyot tez rivojlanmoqda.", note: "Insho uchun foydali" },
  { ar: "اِعْتَمَدَ عَلَى", uz: "tayanmoq, bog‘liq bo‘lmoq", root: "ع م د", ex: "نَعْتَمِدُ عَلَى أَنْفُسِنَا.", exuz: "Biz o‘zimizga tayanamiz.", kind: "same", note: "«E’timod» bilan bir ildizdan" },
  { ar: "أَدَّى إِلَى", uz: "olib keldi, sabab bo‘ldi", root: "أ د ي", ex: "السُّرْعَةُ تُؤَدِّي إِلَى الخَطَأِ.", exuz: "Shoshqaloqlik xatoga olib keladi.", note: "Sabab va natijani bog‘laydi" },
  { ar: "بِالرَّغْمِ مِنْ", uz: "...ga qaramay", root: "ر غ م", ex: "خَرَجْنَا بِالرَّغْمِ مِنَ المَطَرِ.", exuz: "Yomg‘irga qaramay chiqdik.", note: "Undan keyin ot keladi" },
  { ar: "وِجْهَةُ نَظَرٍ", uz: "nuqtayi nazar", root: "ن ظ ر", ex: "أَحْتَرِمُ وِجْهَةَ نَظَرِكَ.", exuz: "Nuqtayi nazaringizni hurmat qilaman.", kind: "same", note: "Ichida tanish so‘z: «nazar»" },
  { ar: "اِسْتِخْدَامٌ", uz: "foydalanish", root: "خ د م", ex: "اِسْتِخْدَامُ الهَاتِفِ مَمْنُوعٌ هُنَا.", exuz: "Bu yerda telefondan foydalanish taqiqlangan.", kind: "same", note: "«Xizmat», «xodim» bilan bir ildizdan" },
  { ar: "مُقَابَلَةٌ", uz: "suhbat, intervyu", root: "ق ب ل", ex: "عِنْدِي مُقَابَلَةُ عَمَلٍ غَدًا.", exuz: "Ertaga ish suhbatim bor.", kind: "same", note: "«Muqobil», «qabul» bilan bir ildizdan" },
  { ar: "تَجْرِبَةٌ", uz: "tajriba", root: "ج ر ب", ex: "كَانَتْ تَجْرِبَةً مُفِيدَةً.", exuz: "Bu foydali tajriba bo‘ldi.", kind: "same", note: "O‘zbekcha «tajriba» bilan bir xil" }
];

const FAMILY = [
  ["كِتَابٌ", "kitob", "«Yozilgan narsa». O‘zbekchada ham shu ma’noda.", "same"],
  ["كَاتِبٌ", "yozuvchi, kotib", "فَاعِل qolipi ishni bajaruvchini bildiradi: طَالِب — tolib, عَالِم — olim.", "same"],
  ["مَكْتُوبٌ", "yozilgan", "O‘zbekchada «maktub» — xat. Arabchada xat رِسَالَة, مكتوب esa asosan «yozilgan».", "false"],
  ["مَكْتَبٌ", "idora, ish stoli", "مَفْعَل qolipi joyni bildiradi. Diqqat: arabcha مكتب «maktab» emas, maktab — مَدْرَسَة.", "false"],
  ["مَكْتَبَةٌ", "kutubxona, kitob do‘koni", "Shu ildiz, joy ma’nosi. «Kutubxona»ning «kutub» qismi ham shundan: كُتُب — kitoblar.", "same"]
];

const WRITING = {
  mail: "قراءنا الأعزاء، نود إخباركم بأن قاعة المطالعة في مكتبة المدينة ستغلق مدة شهرين بسبب أعمال الترميم. وخلال هذه الفترة يمكنكم استعارة الكتب إلى المنزل، أو استخدام قاعة صغيرة في مدرسة قريبة. نرجو أن تكتبوا إلينا برأيكم في هذا التغيير، وبالحل الذي تفضلونه، وبأي اقتراح آخر يساعد القراء. مع أطيب التحيات، إدارة المكتبة",
  tasks: [
    { id: "w1", title: "Do‘stingizga xat", level: "B1", min: 40, max: 60, target: "50 so‘z atrofida",
      ask: "Siz shu kutubxonaga borib turasiz. Do‘stingizga yozing: yangilikdan nimani his qildingiz va endi nima qilmoqchisiz?",
      phrases: [["مرحبًا يا ...", "Salom, ..."], ["هل سمعت الخبر؟", "Yangilikni eshitdingmi?"], ["أنا حزين لأن ...", "Xafaman, chunki ..."], ["أفكر في أن ...", "...ni o‘ylayapman"], ["إلى اللقاء", "Ko‘rishguncha"]],
      check: ["Murojaat va xayrlashuv bor", "His-tuyg‘u va reja aytilgan", "Ohang do‘stona, rasmiy iboralar yo‘q"] },
    { id: "w2", title: "Kutubxona rahbariga xat", level: "B2", min: 120, max: 150, target: "120–150 so‘z",
      ask: "Kutubxona rahbariyatiga rasmiy xat yozing. Uchala bandga javob bering: fikringiz, qaysi yechim ma’qul, yana qanday taklifingiz bor.",
      phrases: [["حضرة السيد المدير المحترم،", "Hurmatli janob direktor,"], ["أكتب إليكم بخصوص ...", "Sizga ... yuzasidan yozyapman"], ["أفضل الحل الأول لأن ...", "Birinchi yechimni afzal ko‘raman, chunki ..."], ["أقترح أن ...", "...ni taklif qilaman"], ["وتفضلوا بقبول فائق الاحترام", "Chuqur hurmat bilan"]],
      check: ["Xatdagi 3 bandning hammasiga javob bor", "Har bir fikr sabab bilan asoslangan", "Ohang boshidan oxirigacha rasmiy", "Bog‘lovchilar bor: لأن، لذلك، كما أن"] },
    { id: "w3", title: "Blog uchun maqola", level: "C1", min: 180, max: 200, target: "180–200 so‘z",
      ask: "Onlayn nashr uchun blog post yozing: «هل ينبغي للمدارس أن تمنع الهاتف في الصف؟» Ikki tomonni ko‘rsating, o‘z fikringizni misollar bilan asoslang.",
      phrases: [["لا شك في أن ...", "Shubhasiz, ..."], ["من ناحية ... ومن ناحية أخرى ...", "Bir tomondan ... ikkinchi tomondan ..."], ["على سبيل المثال", "Masalan"], ["ومع ذلك", "Shunga qaramay"], ["في رأيي", "Menimcha"], ["خلاصة القول", "Xulosa qilib aytganda"]],
      check: ["Sarlavha va kirishda mavzu aniq", "Ikki tomon ham misol bilan yoritilgan", "O‘z pozitsiyam aniq aytilgan", "Xulosa bor", "Bir xil so‘z va gap qolipi takrorlanmagan"] }
  ]
};

// prep and answer times in seconds
const SPEAKING = [
  { part: "1.1", level: "A1–A2", q: ["صف لي البيت الذي تعيش فيه."], answer: 30, tip: "Javob + sabab + misol. 3–4 gap yetadi." },
  { part: "1.1", level: "A1–A2", q: ["ماذا تفعل عادة بعد الدراسة أو العمل؟"], answer: 30, tip: "Bir so‘z bilan javob bermang." },
  { part: "1.1", level: "A1–A2", q: ["ما الطعام الذي تحبه؟ ولماذا؟"], answer: 30, tip: "لماذا ga ham javob bering: لأن ..." },
  { part: "1.2", level: "B1", q: ["ماذا ترى في هاتين الصورتين؟"], answer: 45, pics: true, tip: "Sanab chiqmang: umumiy tomoni va farqini ayting." },
  { part: "1.2", level: "B1", q: ["ما فوائد العيش في القرية؟"], answer: 30, pics: true, tip: "Ikki foyda va har biriga sabab." },
  { part: "1.2", level: "B1", q: ["لماذا يفضل بعض الناس العيش في المدينة؟"], answer: 30, pics: true, tip: "Boshqalarning fikrini ayting: يرى بعض الناس أن ..." },
  { part: "2", level: "B2", q: ["حدثني عن شيء صعب تعلمته.", "كيف غيرتك هذه التجربة؟", "ما الذي يساعد الناس على تعلم الأشياء الصعبة؟"], prep: 60, answer: 120, tip: "Har savolga taxminan 40 soniya. Tayyorgarlikda faqat kalit so‘zlar yozing." },
  { part: "3", level: "C1", q: ["ينبغي أن يعمل الموظفون من المنزل."], prep: 60, answer: 120,
    pro: ["توفير وقت الطريق", "مرونة في تنظيم اليوم", "تكاليف أقل"], con: ["ضعف التواصل بين الزملاء", "صعوبة الفصل بين العمل والراحة", "بعض الأعمال لا يمكن أداؤها من المنزل"],
    tip: "Har tomondan 2 tadan band, oxirida qisqa xulosa. Faqat bir tomonni himoya qilmang." }
];
