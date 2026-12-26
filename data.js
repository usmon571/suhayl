// Original practice material in the style of Uzbekistan's Multilevel Arabic exam.
// Texts are stored WITH harakat; the site strips them for exam mode.
// q: question, o: options, a: index of the correct option, why: one Uzbek explanation per option.
// level: B1, B2 or C1; sets carry it, grammar carries it on every question.
// Listening sets may set `audio: "audio/file.mp3"`; without it the browser's Arabic voice reads the text.

const SETS = [
  // Sahobalar va Islom. `src` names where the event is reported; have a teacher review before publishing.
  {
    id: "s1", type: "read", level: "B1", theme: "islom", title: "Abu Bakr Siddiq", src: "Hijrat va g‘or: Sahihi Buxoriy, 3905. Bilolni sotib olgani: Buxoriy, 3755. Xalifa bo‘lgani: Buxoriy, 3668. Siddiq laqabi: Hokim, «Mustadrak». Qolgani: siyrat kitoblari",
    text: "كَانَ أَبُو بَكْرٍ رَضِيَ اللهُ عَنْهُ تَاجِرًا مَعْرُوفًا فِي مَكَّةَ، وَكَانَ صَدِيقَ النَّبِيِّ ﷺ قَبْلَ الإِسْلَامِ وَبَعْدَهُ. أَسْلَمَ فِي أَوَّلِ الدَّعْوَةِ، وَأَنْفَقَ كَثِيرًا مِنْ مَالِهِ فِي سَبِيلِ اللهِ، وَاشْتَرَى بِلَالًا ثُمَّ أَعْتَقَهُ. وَعِنْدَ الهِجْرَةِ رَافَقَ النَّبِيَّ ﷺ مِنْ مَكَّةَ إِلَى المَدِينَةِ، وَأَقَامَا فِي غَارِ ثَوْرٍ ثَلَاثَ لَيَالٍ. وَلُقِّبَ بِالصِّدِّيقِ لِأَنَّهُ صَدَّقَ النَّبِيَّ ﷺ مِنْ غَيْرِ تَرَدُّدٍ. وَبَعْدَ وَفَاةِ النَّبِيِّ ﷺ اخْتَارَهُ المُسْلِمُونَ أَوَّلَ خَلِيفَةٍ.",
    gloss: {
      "تاجرا": ["savdogar", "ت ج ر"], "وأنفق": ["va sarfladi", "ن ف ق"], "أعتقه": ["uni ozod qildi", "ع ت ق"], "رافق": ["hamroh bo‘ldi", "ر ف ق"],
      "غار": ["g‘or", "غ و ر"], "ولقب": ["va laqab berildi", "ل ق ب"], "تردد": ["ikkilanish", "ر د د"], "وفاة": ["vafot", "و ف ي"]
    },
    questions: [
      { id: "s1a", q: "بم عُرف أبو بكر رضي الله عنه في مكة؟", o: ["بالزراعة", "بالتجارة", "بالطب", "بالشعر"], a: 1, why: [
        "الزراعة — «dehqonchilik». Matnda bu haqda gap yo‘q.",
        "To‘g‘ri. تاجرًا معروفًا — «taniqli savdogar». تاجر va تجارة bitta ildizdan (ت ج ر).",
        "Tabiblik matnda tilga olinmagan.",
        "She’riyat ham tilga olinmagan."] },
      { id: "s1b", q: "لماذا لُقب بالصديق؟", o: ["لأنه كان صديقًا للتجار", "لأنه كان أول خليفة", "لأنه أعتق بلالًا من العبودية", "لأنه صدّق النبي ﷺ بلا تردد"], a: 3, why: [
        "صَدِيق — «do‘st», صِدِّيق esa «juda rostgo‘y, chin dildan tasdiqlovchi». Harakatsiz yozuvda bir xil ko‘rinadi, ma’noni gapdan toping.",
        "Xalifa bo‘lgani to‘g‘ri, ammo laqab sababi bu emas.",
        "Bilolni ozod qilgani boshqa fazilati.",
        "To‘g‘ri. لأنه dan keyin sabab keladi: صدّق النبي ﷺ من غير تردد. Matndagi من غير savolda بلا bilan almashtirilgan."] },
      { id: "s1c", q: "أين أقاما ثلاث ليال في أثناء الهجرة؟", o: ["في غار ثور", "في غار حراء", "في بيت أبي بكر", "في المدينة"], a: 0, why: [
        "To‘g‘ri. أقاما — ikkilik: «ikkalasi turdilar». Hijrat paytida Savr g‘orida.",
        "Hiro g‘ori — vahiy boshlangan joy. Matnda boshqa g‘or aytilgan.",
        "Uy matnda tilga olinmagan.",
        "Madina — safar oxiridagi manzil (إلى المدينة)."] },
      { id: "s1d", q: "«اشترى أبو بكر بلالًا ليعمل عنده.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "Gapning boshi to‘g‘ri, lekin maqsadi noto‘g‘ri ko‘rsatilgan.",
        "To‘g‘ri. ثم أعتقه — «so‘ng ozod qildi». Sotib olishdan maqsad ishlatish emas, ozod qilish edi.",
        "Matnda bu haqda aniq aytilgan."] }
    ]
  },
  {
    id: "s2", type: "read", level: "B1", theme: "islom", title: "Bilol ibn Raboh", src: "«Ahad, ahad» degani: Ibn Moja, 150. Azon va ovozi haqida: Abu Dovud, 499; Termiziy, 189. Umayya haqida: siyrat kitoblari",
    text: "كَانَ بِلَالُ بْنُ رَبَاحٍ رَضِيَ اللهُ عَنْهُ عَبْدًا فِي مَكَّةَ عِنْدَ أُمَيَّةَ بْنِ خَلَفٍ. أَسْلَمَ مُبَكِّرًا، فَعَذَّبَهُ سَيِّدُهُ عَلَى الرِّمَالِ الحَارَّةِ لِيَتْرُكَ دِينَهُ، لَكِنَّهُ كَانَ يُكَرِّرُ كَلِمَةً وَاحِدَةً: أَحَدٌ، أَحَدٌ. ثُمَّ أَعْتَقَهُ أَبُو بَكْرٍ رَضِيَ اللهُ عَنْهُ. وَفِي المَدِينَةِ اخْتَارَهُ النَّبِيُّ ﷺ لِيُؤَذِّنَ لِلصَّلَاةِ لِأَنَّ صَوْتَهُ كَانَ جَمِيلًا عَالِيًا، فَصَارَ أَوَّلَ مُؤَذِّنٍ فِي الإِسْلَامِ.",
    gloss: {
      "عبدا": ["qul", "ع ب د"], "مبكرا": ["erta", "ب ك ر"], "فعذبه": ["shunda uni qiynadi", "ع ذ ب"], "سيده": ["uning xo‘jayini", "س و د"],
      "الرمال": ["qumlar", "ر م ل"], "يكرر": ["takrorlaydi", "ك ر ر"], "ليؤذن": ["azon aytishi uchun", "أ ذ ن"], "عاليا": ["baland", "ع ل و"]
    },
    questions: [
      { id: "s2a", q: "لماذا عذب أمية بلالًا؟", o: ["لأنه هرب من مكة", "لأنه رفض العمل", "ليترك الإسلام", "ليبيعه بثمن أعلى"], a: 2, why: [
        "Qochgani aytilmagan.",
        "Ishdan bosh tortgani haqida gap yo‘q.",
        "To‘g‘ri. ليترك دينه — bu yerdagi لـ maqsadni bildiradi: «dinini tark etishi uchun».",
        "Narx haqida matnda hech narsa yo‘q."] },
      { id: "s2b", q: "ما معنى «أعتقه» في النص؟", o: ["جعله حرًّا", "أعطاه عملًا", "دافع عنه بالكلام", "علمه القراءة"], a: 0, why: [
        "To‘g‘ri. أعتق — «qullikdan ozod qildi», حرّ — «ozod odam». Matn عبدًا («qul») so‘zi bilan boshlangani ham yordam beradi.",
        "Ish berish — وظّف yoki أعطاه عملًا.",
        "Himoya qilish — دافع. Bu yerda undan ko‘proq ish qilingan.",
        "O‘qitish — علّم."] },
      { id: "s2c", q: "لماذا اختاره النبي ﷺ للأذان؟", o: ["لأنه كان أكبر الصحابة سنًّا", "لأنه كان يسكن قرب المسجد", "لأنه أول من أسلم", "لجمال صوته وعلوه"], a: 3, why: [
        "Yoshi haqida matnda gap yo‘q.",
        "Qayerda yashagani aytilmagan.",
        "أسلم مبكرًا — «erta musulmon bo‘lgan», ammo «birinchi» deyilmagan. Bu sabab ham emas.",
        "To‘g‘ri. لأن صوته كان جميلًا عاليًا. Savolda sifatlar masdarga aylangan: جميل → جمال, عالٍ → علوّ."] },
      { id: "s2d", q: "«كان بلال أول مؤذن في الإسلام.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 0, why: [
        "To‘g‘ri. فصار أول مؤذن في الإسلام — matnning oxirgi gapi.",
        "Matnda aynan shu fikr tasdiqlangan.",
        "Oxirgi gapni qayta o‘qing: صار («bo‘ldi») dan keyin javob bor."] }
    ]
  },
  {
    id: "s3", type: "read", level: "B1", theme: "islom", title: "Xadicha onamiz", src: "Vahiy boshlanishi: Sahihi Buxoriy, 3. Savdo safari va birinchi iymon keltirgani: siyrat kitoblari",
    text: "كَانَتْ خَدِيجَةُ بِنْتُ خُوَيْلِدٍ رَضِيَ اللهُ عَنْهَا تَاجِرَةً مِنْ أَشْرَفِ نِسَاءِ مَكَّةَ. سَمِعَتْ بِصِدْقِ مُحَمَّدٍ ﷺ وَأَمَانَتِهِ، فَطَلَبَتْ مِنْهُ أَنْ يُسَافِرَ بِتِجَارَتِهَا إِلَى الشَّامِ، ثُمَّ تَزَوَّجَا. وَعِنْدَمَا نَزَلَ الوَحْيُ أَوَّلَ مَرَّةٍ عَادَ النَّبِيُّ ﷺ إِلَى بَيْتِهِ خَائِفًا، فَطَمْأَنَتْهُ خَدِيجَةُ وَقَالَتْ إِنَّ اللهَ لَنْ يُخْزِيَهُ أَبَدًا، لِأَنَّهُ يَصِلُ الرَّحِمَ وَيُكْرِمُ الضَّيْفَ وَيُسَاعِدُ الضَّعِيفَ. وَكَانَتْ أَوَّلَ مَنْ آمَنَ بِهِ، وَوَقَفَتْ مَعَهُ فِي أَصْعَبِ السَّنَوَاتِ.",
    gloss: {
      "تاجرة": ["savdogar ayol", "ت ج ر"], "وأمانته": ["va omonatdorligi", "أ م ن"], "تزوجا": ["turmush qurdilar (ikkisi)", "ز و ج"], "الوحي": ["vahiy", "و ح ي"],
      "فطمأنته": ["shunda uni tinchlantirdi", "ط م ن"], "يخزيه": ["uni sharmanda qiladi", "خ ز ي"], "الرحم": ["qarindoshlik rishtasi", "ر ح م"], "ويكرم": ["va izzat-ikrom qiladi", "ك ر م"]
    },
    questions: [
      { id: "s3a", q: "لماذا اختارت خديجة رضي الله عنها محمدًا ﷺ لتجارتها؟", o: ["لأنه كان يعرف الشام جيدًا", "لصدقه وأمانته", "لأنه كان أغنى أهل مكة", "لأن أهلها طلبوا ذلك"], a: 1, why: [
        "Shomni bilishi haqida matnda gap yo‘q.",
        "To‘g‘ri. سمعت بصدق محمد ﷺ وأمانته، فطلبت منه: فـ sababni natija bilan bog‘laydi.",
        "Boylik haqida gap yo‘q.",
        "Oilasi iltimos qilgani aytilmagan."] },
      { id: "s3b", q: "ماذا فعلت خديجة حين عاد النبي ﷺ خائفًا؟", o: ["سافرت معه إلى الشام", "طلبت منه أن يصمت", "طمأنته وذكرت أخلاقه الحسنة", "دعت أهل مكة إلى بيتها للطعام"], a: 2, why: [
        "Shom safari ancha oldin bo‘lgan.",
        "Bunday iltimos matnda yo‘q.",
        "To‘g‘ri. فطمأنته ... لأنه يصل الرحم ويكرم الضيف: tinchlantirdi va go‘zal xulqlarini dalil qilib keltirdi.",
        "Mehmon chaqirgani aytilmagan."] },
      { id: "s3c", q: "أي صفة لم تُذكر في النص؟", o: ["حفظ الشعر", "صلة الرحم", "إكرام الضيف", "مساعدة الضعيف"], a: 0, why: [
        "To‘g‘ri. Savolda لم تُذكر («aytilmagan») so‘ralgan. She’r yodlash matnda yo‘q.",
        "Bor: يصل الرحم — qarindoshlik rishtasini bog‘laydi.",
        "Bor: يكرم الضيف — mehmonni izzat qiladi.",
        "Bor: يساعد الضعيف — zaifga yordam beradi."] },
      { id: "s3d", q: "«كانت خديجة أول من آمن بالنبي ﷺ.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 0, why: [
        "To‘g‘ri. وكانت أول من آمن به — «unga birinchi bo‘lib iymon keltirgan».",
        "Matn buni tasdiqlaydi.",
        "Oxirgi gapda ochiq aytilgan."] }
    ]
  },
  {
    id: "s4", type: "read", level: "B1", theme: "islom", title: "Ramazon oyi", src: "Baqara surasi, 185-oyat. Fitr zakoti: Sahihi Buxoriy, 1503; Abu Dovud, 1609",
    text: "شَهْرُ رَمَضَانَ هُوَ الشَّهْرُ التَّاسِعُ فِي السَّنَةِ الهِجْرِيَّةِ. فِيهِ يَصُومُ المُسْلِمُونَ كُلَّ يَوْمٍ مِنَ الفَجْرِ إِلَى غُرُوبِ الشَّمْسِ. وَيَجُوزُ لِلْمَرِيضِ وَالمُسَافِرِ أَنْ يُفْطِرَا، ثُمَّ يَصُومَانِ تِلْكَ الأَيَّامَ بَعْدَ رَمَضَانَ. وَيَقْرَأُ النَّاسُ القُرْآنَ كَثِيرًا فِي هَذَا الشَّهْرِ، لِأَنَّهُ الشَّهْرُ الَّذِي أُنْزِلَ فِيهِ. وَفِي نِهَايَتِهِ يُخْرِجُونَ زَكَاةَ الفِطْرِ قَبْلَ صَلَاةِ العِيدِ لِمُسَاعَدَةِ الفُقَرَاءِ، ثُمَّ يَحْتَفِلُونَ بِعِيدِ الفِطْرِ.",
    gloss: {
      "يصوم": ["ro‘za tutadi", "ص و م"], "غروب": ["botish", "غ ر ب"], "ويجوز": ["va joiz, mumkin", "ج و ز"], "يفطرا": ["ro‘za tutmasliklari (ikkisi)", "ف ط ر"],
      "أنزل": ["nozil qilingan", "ن ز ل"], "يخرجون": ["chiqaradilar, beradilar", "خ ر ج"], "الفقراء": ["kambag‘allar", "ف ق ر"], "يحتفلون": ["nishonlaydilar", "ح ف ل"]
    },
    questions: [
      { id: "s4a", q: "متى ينتهي الصوم كل يوم؟", o: ["عند الفجر", "بعد صلاة العشاء", "عند الظهر", "عند غروب الشمس"], a: 3, why: [
        "Tong — boshlanishi: من الفجر. من va إلى ni ajrating.",
        "Xufton matnda tilga olinmagan.",
        "Peshin ham aytilmagan.",
        "To‘g‘ri. إلى غروب الشمس — «quyosh botguncha»."] },
      { id: "s4b", q: "ماذا يفعل المسافر إذا أفطر في رمضان؟", o: ["يصوم تلك الأيام لاحقًا", "لا يفعل شيئًا", "يصوم ضعف عدد الأيام", "يعود من سفره فورًا"], a: 0, why: [
        "To‘g‘ri. ثم يصومان تلك الأيام بعد رمضان. لاحقًا («keyinroq») = بعد رمضان.",
        "Qazosini tutishi kerakligi aytilgan.",
        "«Ikki baravar» deyilmagan, aynan o‘sha kunlar: تلك الأيام.",
        "Safardan qaytish shart qilinmagan."] },
      { id: "s4c", q: "متى تُخرج زكاة الفطر بحسب النص؟", o: ["في أول رمضان", "بعد العيد بأسبوع", "قبل صلاة العيد", "في شهر آخر"], a: 2, why: [
        "Matnda وفي نهايته — «oxirida» deyilgan.",
        "Hayitdan keyin emas, oldin.",
        "To‘g‘ri. قبل صلاة العيد — «hayit namozidan oldin», maqsadi: لمساعدة الفقراء.",
        "Boshqa oy haqida gap yo‘q."] },
      { id: "s4d", q: "«شهر رمضان ثلاثون يومًا كل سنة.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 2, why: [
        "Matnda kunlar soni yo‘q. (Aslida qamariy oy 29 yoki 30 kun bo‘ladi.)",
        "Bilimingiz bo‘yicha xato, lekin bu mashqda faqat matnga tayaning: u kunlar sonini aytmaydi.",
        "To‘g‘ri. Matnda faqat to‘qqizinchi oy ekani bor, necha kunligi aytilmagan."] }
    ]
  },
  {
    id: "s5", type: "read", level: "B2", theme: "islom", title: "Salmon Forsiy va xandaq", src: "Xandaq qazish, sovuq va ochlik: Sahihi Buxoriy, 4099 va 4104. Maslahat va Salmonning taklifi siyrat kitoblarida mashhur, lekin sahih sanad bilan kelmagan",
    text: "فِي السَّنَةِ الخَامِسَةِ لِلْهِجْرَةِ عَلِمَ المُسْلِمُونَ أَنَّ جَيْشًا كَبِيرًا يَتَّجِهُ إِلَى المَدِينَةِ. شَاوَرَ النَّبِيُّ ﷺ أَصْحَابَهُ، وَتَذْكُرُ كُتُبُ السِّيرَةِ أَنَّ سَلْمَانَ الفَارِسِيَّ رَضِيَ اللهُ عَنْهُ اقْتَرَحَ فِكْرَةً لَمْ يَكُنِ العَرَبُ يَعْرِفُونَهَا: أَنْ يَحْفِرُوا خَنْدَقًا عِنْدَ الجِهَةِ المَكْشُوفَةِ مِنَ المَدِينَةِ. أَعْجَبَتِ الفِكْرَةُ النَّبِيَّ ﷺ، فَبَدَأَ العَمَلُ رَغْمَ البَرْدِ وَالجُوعِ، وَكَانَ النَّبِيُّ ﷺ يَنْقُلُ التُّرَابَ مَعَ أَصْحَابِهِ. وَحِينَ وَصَلَ الجَيْشُ فُوجِئَ بِالخَنْدَقِ، وَلَمْ يَسْتَطِعْ دُخُولَ المَدِينَةِ. وَهَكَذَا جَمَعَتْ هَذِهِ الحَادِثَةُ بَيْنَ المَشُورَةِ وَالعَمَلِ الجَمَاعِيِّ.",
    gloss: {
      "جيشا": ["qo‘shin", "ج ي ش"], "يتجه": ["yo‘l olgan", "و ج ه"], "شاور": ["maslahatlashdi", "ش و ر"], "اقترح": ["taklif qildi", "ق ر ح"],
      "يحفروا": ["qazishlari", "ح ف ر"], "المكشوفة": ["ochiq, himoyasiz", "ك ش ف"], "ينقل": ["tashiydi", "ن ق ل"], "فوجئ": ["hayron qoldi, kutmagan edi", "ف ج أ"]
    },
    questions: [
      { id: "s5a", q: "ما الجديد في اقتراح سلمان رضي الله عنه؟", o: ["أن يخرج المسلمون من المدينة", "أن يطلبوا الصلح", "أنه طريقة لم يعرفها العرب من قبل", "أن يؤجلوا القتال حتى ينتهي فصل الشتاء"], a: 2, why: [
        "Aksincha, reja shaharda qolib himoyalanishga asoslangan.",
        "Sulh (الصلح) matnda tilga olinmagan.",
        "To‘g‘ri. فكرة لم يكن العرب يعرفونها. لم يكن + muzori’ — o‘tmishdagi davomli inkor: «bilmas edilar».",
        "Sovuq (البرد) ish sharoiti sifatida aytilgan, taklif sifatida emas."] },
      { id: "s5b", q: "ما معنى «شاور النبي ﷺ أصحابه»؟", o: ["أمرهم بالعمل", "طلب رأيهم", "أخبرهم بقراره", "شكرهم على عملهم"], a: 1, why: [
        "Buyurdi — أمر.",
        "To‘g‘ri. شاور — «maslahat so‘radi». Oxirgi gapdagi المشورة («maslahat») ham shu ildizdan (ش و ر).",
        "Qarorni xabar qilish — أخبر. Bu yerda qaror hali yo‘q edi.",
        "Tashakkur — شكر."] },
      { id: "s5c", q: "علام يدل نقل النبي ﷺ التراب مع أصحابه؟", o: ["على مشاركة القائد أصحابه في العمل", "على قلة عدد المسلمين", "على سهولة العمل", "على أن حفر الخندق انتهى في وقت قصير"], a: 0, why: [
        "To‘g‘ri. مع أصحابه — «sahobalari bilan birga». Bu xulosa chiqarish savoli: matnda العمل الجماعي («jamoaviy ish») deb umumlashtirilgan.",
        "Sonlari haqida ma’lumot berilmagan.",
        "Aksincha: رغم البرد والجوع — sovuq va ochlikka qaramay.",
        "Qancha davom etgani aytilmagan."] },
      { id: "s5d", q: "«استمر حفر الخندق شهرًا كاملًا.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 2, why: [
        "Matnda muddat ko‘rsatilmagan.",
        "Xato deyish uchun matnda boshqa muddat aytilishi kerak edi.",
        "To‘g‘ri. Faqat yil (beshinchi) aytilgan, qazish qancha davom etgani emas."] }
    ]
  },
  {
    id: "s6", type: "read", level: "B2", theme: "islom", title: "Zayd ibn Sobit", src: "Qur’on jamlanishi: Sahihi Buxoriy, 4986. Yozuv o‘rganishi: Termiziy, 2715; Abu Dovud, 3645",
    text: "كَانَ زَيْدُ بْنُ ثَابِتٍ رَضِيَ اللهُ عَنْهُ غُلَامًا حِينَ قَدِمَ النَّبِيُّ ﷺ المَدِينَةَ. طَلَبَ مِنْهُ النَّبِيُّ ﷺ أَنْ يَتَعَلَّمَ كِتَابَةَ اليَهُودِ لِيَكْتُبَ رَسَائِلَهُ إِلَيْهِمْ وَيَقْرَأَ لَهُ رَسَائِلَهُمْ، فَأَتْقَنَهَا فِي نَحْوِ نِصْفِ شَهْرٍ. وَكَانَ زَيْدٌ مِنْ كُتَّابِ الوَحْيِ. وَبَعْدَ وَفَاةِ النَّبِيِّ ﷺ كَلَّفَهُ أَبُو بَكْرٍ رَضِيَ اللهُ عَنْهُ بِجَمْعِ القُرْآنِ، فَرَأَى أَنَّ نَقْلَ جَبَلٍ مِنَ الجِبَالِ أَهْوَنُ مِنْ هَذِهِ المَسْؤُولِيَّةِ. وَمَعَ ذَلِكَ قَامَ بِهَا بِدِقَّةٍ كَبِيرَةٍ، فَكَانَ يَجْمَعُ الآيَاتِ مِمَّا كُتِبَ وَمِمَّا حَفِظَهُ الرِّجَالُ فِي صُدُورِهِمْ.",
    gloss: {
      "غلاما": ["o‘smir bola", "غ ل م"], "قدم": ["keldi", "ق د م"], "فأتقنها": ["shunda uni mukammal egalladi", "ت ق ن"], "كلفه": ["unga topshirdi", "ك ل ف"],
      "أهون": ["yengilroq", "ه و ن"], "بدقة": ["aniqlik, sinchkovlik bilan", "د ق ق"], "الآيات": ["oyatlar", "أ ي ي"], "صدورهم": ["ko‘kslari (xotiralari)", "ص د ر"]
    },
    questions: [
      { id: "s6a", q: "لماذا تعلم زيد كتابة اليهود؟", o: ["ليسافر إلى بلادهم", "ليعلمها للصحابة الذين يسافرون إلى الشام", "ليعمل بالتجارة معهم", "ليكتب رسائل النبي ﷺ إليهم ويقرأ رسائلهم"], a: 3, why: [
        "Safar haqida gap yo‘q.",
        "O‘rgatish maqsad qilib qo‘yilmagan.",
        "Savdo matnda tilga olinmagan.",
        "To‘g‘ri. ليكتب ... ويقرأ — ikkala fe’l ham لـ dan keyin nasb holatida, maqsadni bildiradi."] },
      { id: "s6b", q: "علام يدل تشبيه جمع القرآن بنقل جبل؟", o: ["على ثقل المسؤولية", "على بعد المكان", "على رفض زيد للمهمة", "على كثرة الجبال في المدينة"], a: 0, why: [
        "To‘g‘ri. أهون من — «...dan yengilroq»: tog‘ ko‘chirish ham bu mas’uliyatdan yengil tuyulgan.",
        "Masofa haqida gap yo‘q.",
        "ومع ذلك قام بها — «shunga qaramay bajardi». Demak rad etmagan.",
        "Bu so‘zma-so‘z tushunish. Matnda tashbeh ishlatilgan."] },
      { id: "s6c", q: "من أين جمع زيد الآيات؟", o: ["من رسائل الملوك", "من المكتوب ومن حفظ الرجال", "من ذاكرته وحده دون سؤال أحد", "من كتب اليهود"], a: 1, why: [
        "Podshohlar matnda yo‘q.",
        "To‘g‘ri. مما كُتب («yozilganlardan») va مما حفظه الرجال («kishilar yod olganidan»): ikki manba.",
        "O‘zining xotirasi bilan cheklanmagan, shuning uchun بدقة كبيرة deyilgan.",
        "Yahudiy yozuvi faqat xatlar uchun edi."] },
      { id: "s6d", q: "«احتاج زيد إلى سنة ليتقن كتابة اليهود.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "Muddatni qayta tekshiring: نحو نصف شهر.",
        "To‘g‘ri. Taxminan yarim oyda egallagan: في نحو نصف شهر.",
        "Muddat matnda aniq aytilgan."] }
    ]
  },
  {
    id: "s7", type: "read", level: "C1", theme: "islom", title: "Umar va vabo xabari", src: "Sahihi Buxoriy, 5729",
    text: "خَرَجَ عُمَرُ بْنُ الخَطَّابِ رَضِيَ اللهُ عَنْهُ إِلَى الشَّامِ، فَلَمَّا اقْتَرَبَ مِنْهَا أُخْبِرَ بِأَنَّ الوَبَاءَ قَدْ وَقَعَ فِيهَا. فَاسْتَشَارَ المُهَاجِرِينَ ثُمَّ الأَنْصَارَ فَاخْتَلَفُوا، ثُمَّ اسْتَشَارَ شُيُوخَ قُرَيْشٍ فَأَشَارُوا عَلَيْهِ جَمِيعًا بِالرُّجُوعِ. فَلَمَّا عَزَمَ عَلَى العَوْدَةِ سَأَلَهُ أَبُو عُبَيْدَةَ: أَفِرَارًا مِنْ قَدَرِ اللهِ؟ فَأَجَابَهُ عُمَرُ: نَعَمْ، نَفِرُّ مِنْ قَدَرِ اللهِ إِلَى قَدَرِ اللهِ. ثُمَّ جَاءَ عَبْدُ الرَّحْمَنِ بْنُ عَوْفٍ، وَكَانَ غَائِبًا، فَأَخْبَرَهُمْ أَنَّهُ سَمِعَ مِنَ النَّبِيِّ ﷺ النَّهْيَ عَنْ دُخُولِ أَرْضٍ وَقَعَ بِهَا الوَبَاءُ، وَعَنِ الخُرُوجِ مِنْهَا فِرَارًا مِنْهُ. فَحَمِدَ عُمَرُ اللهَ وَانْصَرَفَ. وَتَكْشِفُ هَذِهِ الحَادِثَةُ أَنَّ التَّوَكُّلَ لَا يَتَعَارَضُ مَعَ الأَخْذِ بِالأَسْبَابِ.",
    gloss: {
      "الوباء": ["vabo, epidemiya", "و ب أ"], "فاستشار": ["shunda maslahat so‘radi", "ش و ر"], "فأشاروا": ["shunda maslahat berishdi", "ش و ر"], "عزم": ["qat’iy qaror qildi", "ع ز م"],
      "نفر": ["qochamiz", "ف ر ر"], "النهي": ["taqiq", "ن ه ي"], "وانصرف": ["va qaytib ketdi", "ص ر ف"], "التوكل": ["tavakkul", "و ك ل"], "يتعارض": ["zid keladi", "ع ر ض"]
    },
    questions: [
      { id: "s7a", q: "كيف وصل عمر رضي الله عنه إلى قراره؟", o: ["قرر وحده من دون سؤال أحد", "انتظر حتى زال الوباء", "استشار أكثر من جماعة", "أرسل رسالة إلى أهل الشام"], a: 2, why: [
        "Matnda uch marta maslahat so‘ragani aytilgan.",
        "Vabo tugashini kutmagan, qaytgan.",
        "To‘g‘ri. Avval muhojirlar, keyin ansorlar, so‘ng Quraysh keksalari. فلما va ثم voqealar tartibini ko‘rsatadi.",
        "Xat haqida gap yo‘q."] },
      { id: "s7b", q: "ما المقصود بقول عمر «نفر من قدر الله إلى قدر الله»؟", o: ["أن الهروب لا فائدة منه", "أن الأخذ بالأسباب هو أيضًا من قدر الله", "أن الشام أفضل من المدينة", "أن السفر إلى بلاد بعيدة ممنوع في كل الأحوال"], a: 1, why: [
        "Agar shunday bo‘lsa, u qaytmagan bo‘lardi.",
        "To‘g‘ri. Oxirgi gap buni ochib beradi: التوكل لا يتعارض مع الأخذ بالأسباب — tavakkul sabablarni qilishga zid emas.",
        "Joylar qiyoslanmagan.",
        "Taqiq faqat vabo tushgan yerga tegishli."] },
      { id: "s7c", q: "ما أهمية ما قاله عبد الرحمن بن عوف؟", o: ["خالف قرار عمر", "طلب تأجيل السفر", "ذكر خبرًا عن أهل الشام", "نقل حديثًا يوافق قرار عمر"], a: 3, why: [
        "Aksincha: shundan keyin Umar Allohga hamd aytgan (فحمد عمر الله).",
        "Kechiktirishni so‘ramagan.",
        "U Shom xabarini emas, Nabiy ﷺ dan eshitganini yetkazgan.",
        "To‘g‘ri. Hadis vabo bor yerga kirmaslikni aytadi — Umarning qarori shunga muvofiq chiqqan."] },
      { id: "s7d", q: "ما معنى «عزم على العودة»؟", o: ["قرر أن يعود", "خاف أن يعود", "تأخر في العودة", "ندم على العودة"], a: 0, why: [
        "To‘g‘ri. عزم على = قرر: «qat’iy ahd qildi». O‘zbekcha «azm» ham shu ildizdan.",
        "Qo‘rqdi — خاف. Matnda qo‘rquv emas, qaror haqida gap boradi.",
        "Kechikdi — تأخر.",
        "Pushaymon bo‘ldi — ندم."] }
    ]
  },
  {
    id: "s8", type: "read", level: "C1", theme: "islom", title: "Ibn Abbos eshik oldida", src: "Hokim, «Mustadrak», 367",
    text: "بَعْدَ وَفَاةِ النَّبِيِّ ﷺ دَعَا ابْنُ عَبَّاسٍ رَضِيَ اللهُ عَنْهُمَا رَجُلًا مِنَ الأَنْصَارِ إِلَى أَنْ يَسْأَلَا الصَّحَابَةَ وَيَتَعَلَّمَا مِنْهُمْ وَهُمْ كَثِيرُونَ. فَاسْتَغْرَبَ الرَّجُلُ، وَرَأَى أَنَّ النَّاسَ لَنْ يَحْتَاجُوا إِلَى ابْنِ عَبَّاسٍ مَعَ وُجُودِ كِبَارِ الصَّحَابَةِ. لَمْ يَثْنِ ذَلِكَ ابْنَ عَبَّاسٍ عَنْ عَزْمِهِ، فَكَانَ إِذَا بَلَغَهُ الحَدِيثُ عَنْ رَجُلٍ ذَهَبَ إِلَى بَيْتِهِ، فَإِنْ وَجَدَهُ نَائِمًا وَقْتَ الظَّهِيرَةِ انْتَظَرَهُ عِنْدَ بَابِهِ وَالرِّيحُ تَرْمِي عَلَيْهِ التُّرَابَ، حَتَّى يَخْرُجَ إِلَيْهِ. وَمَرَّتِ السَّنَوَاتُ، فَرَأَى ذَلِكَ الرَّجُلُ النَّاسَ مُجْتَمِعِينَ حَوْلَ ابْنِ عَبَّاسٍ يَسْأَلُونَهُ، فَقَالَ: كَانَ هَذَا الفَتَى أَعْقَلَ مِنِّي.",
    gloss: {
      "فاستغرب": ["shunda ajablandi", "غ ر ب"], "يثن": ["qaytarmadi (لم bilan)", "ث ن ي"], "عزمه": ["uning azmi", "ع ز م"], "بلغه": ["unga yetib kelsa", "ب ل غ"],
      "الظهيرة": ["tush payti", "ظ ه ر"], "والريح": ["shamol esa", "ر و ح"], "ترمي": ["otadi, uchiradi", "ر م ي"], "أعقل": ["aqlliroq", "ع ق ل"]
    },
    questions: [
      { id: "s8a", q: "ما معنى «لم يثن ذلك ابن عباس عن عزمه»؟", o: ["لم يفهم كلام الرجل", "لم يغير قراره بسبب ذلك الكلام", "لم يجد من يعلمه", "لم يشكر الرجل على نصيحته"], a: 1, why: [
        "Tushunmagani haqida gap yo‘q.",
        "To‘g‘ri. ثنى عن — «qaytardi, fikridan aynitdi». لم bilan: hech narsa uni azmidan qaytarmadi.",
        "Ustozlar ko‘p edi: وهم كثيرون.",
        "Matnda maslahatga minnatdorchilik masalasi yo‘q."] },
      { id: "s8b", q: "علام يدل انتظاره عند الباب وقت الظهيرة؟", o: ["على احترامه لمن يتعلم منه", "على أنه لا يعرف البيت", "على خوفه من الرجل", "على أنه كان مسافرًا"], a: 0, why: [
        "To‘g‘ri. Ochiq aytilmagan, xulosa qilinadi: uyg‘otmaydi, issiq va changda o‘zi chiqishini kutadi. Bu — ilm odobi.",
        "Uyiga o‘zi borgan: ذهب إلى بيته.",
        "Qo‘rquv alomati yo‘q.",
        "Safar haqida gap yo‘q."] },
      { id: "s8c", q: "ماذا أدرك الرجل في النهاية؟", o: ["أن كبار الصحابة ما زالوا كثيرين", "أن السؤال لا يفيد", "أن ابن عباس نسي الحديث", "أن ابن عباس كان على صواب"], a: 3, why: [
        "Bu uning boshidagi fikri edi.",
        "Aksincha: odamlar Ibn Abbosdan so‘rash uchun yig‘ilgan.",
        "Unutgani aytilmagan.",
        "To‘g‘ri. كان هذا الفتى أعقل مني — «bu yigit mendan aqlliroq ekan»: xatosini tan oldi."] },
      { id: "s8d", q: "ما الفكرة الرئيسة في النص؟", o: ["السفر ضروري لكل عالم", "كبار السن أعلم دائمًا", "الصبر في طلب العلم يؤتي ثماره", "النوم وقت الظهيرة مفيد للطالب المجتهد"], a: 2, why: [
        "Safar matnda yo‘q.",
        "دائمًا («doim») keskin so‘z. Hikoya buning aksini ko‘rsatadi.",
        "To‘g‘ri. يؤتي ثماره — «mevasini beradi». Boshida kutish va chang, oxirida — atrofida savol so‘rayotgan odamlar.",
        "Bu mayda tafsilot, asosiy fikr emas."] }
    ]
  },
  {
    id: "t1", type: "listen", level: "B1", theme: "islom", title: "Anas ibn Molik xizmatda", src: "Sahihi Buxoriy, 6038",
    text: "خَدَمَ أَنَسُ بْنُ مَالِكٍ رَضِيَ اللهُ عَنْهُ النَّبِيَّ ﷺ عَشْرَ سِنِينَ، وَكَانَ صَبِيًّا عِنْدَمَا بَدَأَ. قَالَ أَنَسٌ إِنَّ النَّبِيَّ ﷺ لَمْ يَقُلْ لَهُ أُفٍّ قَطُّ، وَلَمْ يَسْأَلْهُ عَنْ شَيْءٍ فَعَلَهُ: لِمَ فَعَلْتَهُ؟ وَلَا عَنْ شَيْءٍ تَرَكَهُ: لِمَ تَرَكْتَهُ؟ وَهَكَذَا تَعَلَّمَ أَنَسٌ الرِّفْقَ مِنْ أَحْسَنِ النَّاسِ خُلُقًا.",
    gloss: { "خدم": ["xizmat qildi", "خ د م"], "صبيا": ["yosh bola", "ص ب و"], "قط": ["hech qachon", "ق ط ط"], "الرفق": ["muloyimlik", "ر ف ق"], "خلقا": ["xulq jihatidan", "خ ل ق"] },
    questions: [
      { id: "t1a", q: "كم سنة خدم أنس رضي الله عنه النبي ﷺ؟", o: ["سنتين", "خمس سنين", "عشر سنين", "عشرين سنة"], a: 2, why: [
        "Ikki yil — سنتين. Matnda bu yo‘q.",
        "Besh aytilmagan.",
        "To‘g‘ri. عشر سنين — o‘n yil.",
        "عشر (10) va عشرين (20) ni ajratib eshiting."] },
      { id: "t1b", q: "كيف عامل النبي ﷺ أنسًا؟", o: ["برفق ولين", "بشدة أحيانًا", "كما يعامل الغرباء", "لم يُذكر ذلك"], a: 0, why: [
        "To‘g‘ri. لم يقل له أفٍّ قط — bir marta ham «uf» demagan. Oxirida الرفق so‘zi bilan umumlashtirilgan.",
        "قط («hech qachon») bunga zid.",
        "Aksincha, juda yaqin muomala tasvirlangan.",
        "Matnning asosiy mavzusi aynan shu."] },
      { id: "t1c", q: "متى بدأ أنس خدمته؟", o: ["وهو شيخ كبير", "بعد زواجه", "بعد وفاة النبي ﷺ", "وهو صبي"], a: 3, why: [
        "شيخ — keksa odam. Matnda teskarisi.",
        "Uylangani aytilmagan.",
        "Xizmat Nabiy ﷺ hayotlik chog‘ida bo‘lgan.",
        "To‘g‘ri. وكان صبيًّا عندما بدأ — «boshlaganida yosh bola edi»."] }
    ]
  },
  {
    id: "t2", type: "listen", level: "B1", theme: "islom", title: "Masjiddagi e’lon", src: "Mashq uchun tuzilgan matn",
    text: "إِعْلَانٌ: يَبْدَأُ يَوْمَ الأَحَدِ القَادِمِ دَرْسٌ جَدِيدٌ فِي السِّيرَةِ النَّبَوِيَّةِ فِي مَسْجِدِ الحَيِّ بَعْدَ صَلَاةِ المَغْرِبِ. مَوْضُوعُ الدَّرْسِ الأَوَّلِ حَيَاةُ الصَّحَابِيِّ مُصْعَبِ بْنِ عُمَيْرٍ. الدَّرْسُ مَجَّانِيٌّ وَمَفْتُوحٌ لِلْجَمِيعِ، وَيَسْتَمِرُّ سَاعَةً وَاحِدَةً. نَرْجُو إِحْضَارَ دَفْتَرٍ وَقَلَمٍ.",
    gloss: { "إعلان": ["e’lon", "ع ل ن"], "السيرة": ["siyrat", "س ي ر"], "الحي": ["mahalla", "ح ي ي"], "ويستمر": ["va davom etadi", "م ر ر"], "إحضار": ["olib kelish", "ح ض ر"], "دفتر": ["daftar", "د ف ت ر"] },
    questions: [
      { id: "t2a", q: "متى يبدأ الدرس؟", o: ["بعد صلاة الفجر", "بعد صلاة المغرب", "بعد صلاة العشاء", "قبل صلاة الجمعة"], a: 1, why: [
        "Bomdod aytilmagan.",
        "To‘g‘ri. بعد صلاة المغرب — shomdan keyin.",
        "Xufton emas. المغرب va العشاء ni farqlang.",
        "Juma emas, yakshanba: يوم الأحد."] },
      { id: "t2b", q: "ما موضوع الدرس الأول؟", o: ["أحكام الصيام", "تاريخ المسجد", "تعليم الخط العربي", "حياة أحد الصحابة"], a: 3, why: [
        "Ro‘za haqida gap yo‘q.",
        "Masjid — faqat dars o‘tadigan joy.",
        "Xat san’ati aytilmagan.",
        "To‘g‘ri. حياة الصحابي مصعب بن عمير. Javobda ism o‘rniga umumiy ibora: أحد الصحابة — «sahobalardan biri»."] },
      { id: "t2c", q: "ماذا يحضر الطالب معه؟", o: ["دفترًا وقلمًا", "ثمن الدرس", "كتاب السيرة", "بطاقة المسجد"], a: 0, why: [
        "To‘g‘ri. نرجو إحضار دفتر وقلم — «daftar va qalam olib kelishingizni so‘raymiz».",
        "Dars bepul: مجاني.",
        "Kitob so‘ralmagan.",
        "Guvohnoma aytilmagan, dars hammaga ochiq."] }
    ]
  },
  {
    id: "t3", type: "listen", level: "B2", theme: "islom", title: "Mus’ab ibn Umayr", src: "Madinada Qur’on o‘rgatgani: Sahihi Buxoriy, 3925. Kafani: Sahihi Buxoriy, 4047. Qolgani: siyrat kitoblari",
    text: "كَانَ مُصْعَبُ بْنُ عُمَيْرٍ رَضِيَ اللهُ عَنْهُ يَعِيشُ فِي مَكَّةَ حَيَاةً مُرِيحَةً بَيْنَ أَهْلِهِ الأَغْنِيَاءِ، فَلَمَّا أَسْلَمَ تَرَكَ ذَلِكَ كُلَّهُ. أَرْسَلَهُ النَّبِيُّ ﷺ إِلَى المَدِينَةِ قَبْلَ الهِجْرَةِ لِيُعَلِّمَ أَهْلَهَا القُرْآنَ. كَانَ يُحَدِّثُ النَّاسَ بِهُدُوءٍ وَيَدْعُوهُمْ إِلَى الِاسْتِمَاعِ قَبْلَ الحُكْمِ، فَأَسْلَمَ عَلَى يَدَيْهِ كَثِيرٌ مِنْهُمْ. وَعِنْدَمَا اسْتُشْهِدَ فِي غَزْوَةِ أُحُدٍ، لَمْ يَتْرُكْ إِلَّا ثَوْبًا قَصِيرًا كُفِّنَ فِيهِ.",
    gloss: { "مريحة": ["qulay, farovon", "ر و ح"], "الأغنياء": ["boylar", "غ ن ي"], "بهدوء": ["xotirjam, sokin", "ه د أ"], "الحكم": ["hukm chiqarish", "ح ك م"], "استشهد": ["shahid bo‘ldi", "ش ه د"], "ثوبا": ["kiyim, mato", "ث و ب"], "كفن": ["kafanlandi", "ك ف ن"] },
    questions: [
      { id: "t3a", q: "كيف كانت حياة مصعب قبل الإسلام؟", o: ["فقيرة وصعبة", "مليئة بالأسفار", "مريحة بين أهل أغنياء", "لم تُذكر في النص"], a: 2, why: [
        "Aksincha: oilasi boy edi.",
        "Safarlar haqida gap yo‘q.",
        "To‘g‘ri. حياة مريحة بين أهله الأغنياء. Keyingi ترك ذلك كله («hammasini tark etdi») shunga qaytadi.",
        "Matn aynan shundan boshlanadi."] },
      { id: "t3b", q: "لماذا أرسله النبي ﷺ إلى المدينة؟", o: ["ليعلم أهلها القرآن", "ليبني بيتًا", "ليتاجر مع أهلها وأهل مكة", "ليزور أهله"], a: 0, why: [
        "To‘g‘ri. ليعلّم أهلها القرآن — «ahliga Qur’on o‘rgatish uchun».",
        "Uy qurish aytilmagan.",
        "Savdo ham aytilmagan.",
        "Oilasi Makkada edi."] },
      { id: "t3c", q: "بم تميز أسلوبه في الدعوة؟", o: ["بالشدة", "بالسرعة", "بكثرة المال والهدايا للناس", "بالهدوء وطلب الاستماع أولًا"], a: 3, why: [
        "Qattiqlik emas, xotirjamlik: بهدوء.",
        "Tezlik haqida gap yo‘q.",
        "Molini tark etgan edi.",
        "To‘g‘ri. يحدث الناس بهدوء ويدعوهم إلى الاستماع قبل الحكم — avval tinglashga, keyin hukm qilishga chaqirgan."] }
    ]
  },
  {
    id: "t4", type: "listen", level: "C1", theme: "islom", title: "Imom Buxoriy va xabarni tekshirish", src: "Imom Buxoriy tarjimayi holi: hadis ilmi tarixiga oid kitoblar",
    text: "وُلِدَ الإِمَامُ البُخَارِيُّ رَحِمَهُ اللهُ فِي بُخَارَى، وَرَحَلَ فِي طَلَبِ الحَدِيثِ إِلَى مَكَّةَ وَالمَدِينَةِ وَبَغْدَادَ وَغَيْرِهَا. وَلَمْ يَكُنْ يَكْتَفِي بِسَمَاعِ الرِّوَايَةِ، بَلْ كَانَ يَتَحَقَّقُ مِنْ كُلِّ رَاوٍ: هَلْ هُوَ صَادِقٌ؟ وَهَلْ لَقِيَ مَنْ يَرْوِي عَنْهُ؟ وَقَدْ أَمْضَى فِي تَأْلِيفِ صَحِيحِهِ نَحْوَ سِتَّ عَشْرَةَ سَنَةً. وَلَعَلَّ الدَّرْسَ الأَهَمَّ لَنَا اليَوْمَ، وَنَحْنُ نَنْشُرُ الأَخْبَارَ بِضَغْطَةِ زِرٍّ، أَنْ نَسْأَلَ قَبْلَ النَّشْرِ: مَنْ قَالَ هَذَا؟ وَكَيْفَ عَرَفَ؟",
    gloss: { "ورحل": ["va safar qildi", "ر ح ل"], "يكتفي": ["kifoyalanadi", "ك ف ي"], "الرواية": ["rivoyat", "ر و ي"], "يتحقق": ["tekshiradi, aniqlaydi", "ح ق ق"], "راو": ["roviy", "ر و ي"], "أمضى": ["o‘tkazdi (vaqt)", "م ض ي"], "تأليف": ["yozish, tasnif", "أ ل ف"], "بضغطة": ["bir bosish bilan", "ض غ ط"] },
    questions: [
      { id: "t4a", q: "بم تميز منهج الإمام البخاري؟", o: ["بكثرة الكتابة", "بالتحقق من كل راو", "بجمع كل ما يسمعه", "بالاعتماد على شيخ واحد"], a: 1, why: [
        "Yozganlari soni haqida gap yo‘q.",
        "To‘g‘ri. لم يكن يكتفي ... بل كان يتحقق — «kifoyalanmas, balki tekshirar edi». Muhim fikr بل dan keyin.",
        "Aksincha: eshitganining o‘zi yetarli emas edi.",
        "Ko‘p shaharlarga safar qilgan."] },
      { id: "t4b", q: "كم استغرق تأليف «الصحيح»؟", o: ["ست سنوات", "أكثر من ستين سنة بقليل", "ست عشرة سنة تقريبًا", "سنة واحدة"], a: 2, why: [
        "ست (6) ning yonida عشرة ham bor edi.",
        "ستين (60) emas. Sonlarni oxirigacha tinglang.",
        "To‘g‘ri. نحو ست عشرة سنة. نحو = تقريبًا: «taxminan».",
        "Bir yil aytilmagan."] },
      { id: "t4c", q: "ما الدرس الذي يستخلصه المتحدث لعصرنا؟", o: ["التثبت من الخبر قبل نشره", "ترك وسائل التواصل الحديثة كلها", "السفر إلى بغداد", "حفظ الأخبار كلها"], a: 0, why: [
        "To‘g‘ri. أن نسأل قبل النشر: من قال هذا؟ التثبت — «aniqlashtirish» — shu fikrning bir so‘zdagi ifodasi.",
        "Tark etishga chaqirmaydi, tekshirishga chaqiradi.",
        "Bag‘dod — Imomning safar manzillaridan biri, xolos.",
        "Yodlash emas, tekshirish haqida gap boryapti."] }
    ]
  },

  {
    id: "s9", type: "read", level: "B1", theme: "islom", title: "Abdurrahmon ibn Avf bozorda", src: "Sahihi Buxoriy, 2048 va 3780",
    text: "هَاجَرَ عَبْدُ الرَّحْمَنِ بْنُ عَوْفٍ رَضِيَ اللهُ عَنْهُ إِلَى المَدِينَةِ، فَآخَى النَّبِيُّ ﷺ بَيْنَهُ وَبَيْنَ سَعْدِ بْنِ الرَّبِيعِ. كَانَ سَعْدٌ مِنْ أَغْنَى الأَنْصَارِ، فَعَرَضَ عَلَى أَخِيهِ نِصْفَ مَالِهِ. شَكَرَهُ عَبْدُ الرَّحْمَنِ وَدَعَا لَهُ بِالبَرَكَةِ، ثُمَّ سَأَلَ: أَيْنَ السُّوقُ؟ فَدَلُّوهُ عَلَى سُوقِ بَنِي قَيْنُقَاعَ. ذَهَبَ إِلَيْهَا فِي الصَّبَاحِ، وَبَاعَ وَاشْتَرَى، وَعَادَ وَمَعَهُ شَيْءٌ مِنَ الجُبْنِ وَالسَّمْنِ. وَظَلَّ يَذْهَبُ كُلَّ يَوْمٍ حَتَّى كَسَبَ مَالًا وَتَزَوَّجَ. فَقَالَ لَهُ النَّبِيُّ ﷺ: أَوْلِمْ وَلَوْ بِشَاةٍ.",
    gloss: {
      "فآخى": ["shunda birodar qildi", "أ خ و"], "أغنى": ["eng boy", "غ ن ي"], "فعرض": ["shunda taklif qildi", "ع ر ض"], "فدلوه": ["shunda unga ko‘rsatdilar", "د ل ل"],
      "والسمن": ["va sariyog‘", "س م ن"], "كسب": ["ishlab topdi", "ك س ب"], "أولم": ["to‘y oshi ber", "و ل م"], "بشاة": ["bitta qo‘y bilan", "ش و ه"]
    },
    questions: [
      { id: "s9a", q: "ماذا عرض سعد على عبد الرحمن؟", o: ["عملًا في السوق", "نصف ماله", "شاة للوليمة", "بيتًا قرب المسجد"], a: 1, why: [
        "Ishni Abdurrahmonning o‘zi topgan.",
        "To‘g‘ri. فعرض على أخيه نصف ماله. عرض على — «...ga taklif qildi».",
        "Qo‘y haqidagi gap Nabiy ﷺ ning so‘zlarida, to‘ydan keyin.",
        "Uy matnda aytilmagan."] },
      { id: "s9b", q: "كيف كان رد عبد الرحمن؟", o: ["قبل المال كله", "غضب من العرض ولم يجب", "طلب مالًا أكثر", "شكره وسأل عن السوق"], a: 3, why: [
        "Olmadi, o‘zi ishlashni tanladi.",
        "Aksincha, minnatdor bo‘lib duo qildi: دعا له بالبركة.",
        "Bunday iltimos yo‘q.",
        "To‘g‘ri. شكره ... ثم سأل: أين السوق؟ — tayyor moldan ko‘ra mehnatni afzal ko‘rdi."] },
      { id: "s9c", q: "ما معنى «ظل يذهب كل يوم»؟", o: ["استمر في الذهاب", "توقف عن الذهاب", "نسي الذهاب", "ذهب مرة واحدة"], a: 0, why: [
        "To‘g‘ri. ظل + muzori’ — «davom etdi». استمر في shu ma’noni beradi.",
        "توقف — «to‘xtadi», ya’ni teskarisi.",
        "Unutish haqida gap yo‘q.",
        "كل يوم («har kuni») bunga zid."] },
      { id: "s9d", q: "«تزوج عبد الرحمن قبل الهجرة.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 2, why: [
        "Matnda faqat Madinadagi nikoh aytilgan.",
        "Rad etadigan gap ham yo‘q: hijratgacha bo‘lgan hayoti haqida matn jim.",
        "To‘g‘ri. Matn faqat hijratdan keyingi nikohni aytadi, avvalgisi haqida ma’lumot bermaydi."] }
    ]
  },
  {
    id: "s10", type: "read", level: "B1", theme: "islom", title: "Mehmon va o‘chirilgan chiroq", src: "Sahihi Buxoriy, 3798. Oyat: Hashr surasi, 9",
    text: "جَاءَ رَجُلٌ جَائِعٌ إِلَى النَّبِيِّ ﷺ، وَلَمْ يَكُنْ فِي بُيُوتِهِ إِلَّا المَاءُ. فَسَأَلَ أَصْحَابَهُ: مَنْ يُضِيفُ هَذَا؟ فَقَالَ رَجُلٌ مِنَ الأَنْصَارِ: أَنَا. وَأَخَذَ الضَّيْفَ إِلَى بَيْتِهِ. قَالَتْ زَوْجَتُهُ: لَيْسَ عِنْدَنَا إِلَّا طَعَامُ الأَطْفَالِ. فَنَوَّمَتِ الأَطْفَالَ وَقَدَّمَتِ الطَّعَامَ، ثُمَّ أَطْفَأَتِ السِّرَاجَ كَأَنَّهَا تُصْلِحُهُ. وَجَلَسَ الزَّوْجَانِ مَعَ الضَّيْفِ فِي الظَّلَامِ يَتَظَاهَرَانِ بِالأَكْلِ، وَبَاتَا جَائِعَيْنِ. وَفِي هَذَا نَزَلَتْ آيَةٌ تَمْدَحُ الَّذِينَ يُفَضِّلُونَ غَيْرَهُمْ عَلَى أَنْفُسِهِمْ.",
    gloss: {
      "جائع": ["och", "ج و ع"], "يضيف": ["mehmon qiladi", "ض ي ف"], "فنومت": ["shunda uxlatdi", "ن و م"], "أطفأت": ["o‘chirdi", "ط ف أ"],
      "السراج": ["chiroq", "س ر ج"], "يتظاهران": ["o‘zini ... qilib ko‘rsatadilar (ikkisi)", "ظ ه ر"], "وباتا": ["va tunni o‘tkazdilar (ikkisi)", "ب ي ت"], "تمدح": ["maqtaydi", "م د ح"]
    },
    questions: [
      { id: "s10a", q: "لماذا أطفأت المرأة السراج؟", o: ["لأن السراج كان مكسورًا ويحتاج إلى إصلاح", "لينام الضيف", "حتى لا يعرف الضيف أنهما لا يأكلان", "لتوفر الزيت"], a: 2, why: [
        "Buzilmagan: كأنها تصلحه — «go‘yo tuzatayotgandek».",
        "Mehmon ovqatlanayotgan edi.",
        "To‘g‘ri. Qorong‘ida er-xotin o‘zini ovqat yeyayotgandek ko‘rsatgan: يتظاهران بالأكل.",
        "Yog‘ tejash haqida gap yo‘q."] },
      { id: "s10b", q: "ماذا كان في البيت من الطعام؟", o: ["طعام الأطفال فقط", "طعام كثير", "ماء فقط", "طعام اشتراه الرجل"], a: 0, why: [
        "To‘g‘ri. ليس عندنا إلا طعام الأطفال. ليس ... إلا — «faqat».",
        "Aksincha, juda oz edi.",
        "Faqat suv Nabiy ﷺ ning uylarida edi.",
        "Sotib olgani aytilmagan."] },
      { id: "s10c", q: "كيف قضى الزوجان الليلة؟", o: ["عند الجيران", "في المسجد", "مع أطفالهما في السوق", "دون عشاء"], a: 3, why: [
        "Qo‘shnilar tilga olinmagan.",
        "Voqea uyda bo‘lgan.",
        "Bolalar uxlagan edi.",
        "To‘g‘ri. باتا جائعين — «och holda tunadilar» = دون عشاء."] },
      { id: "s10d", q: "«يذكر النص اسم الضيف.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "Matnda faqat رجل («bir kishi») deyilgan.",
        "To‘g‘ri. Ism aytilmagan: رجل nakra holatda, ya’ni noma’lum kishi.",
        "Gap matnning o‘zi haqida: unda ism yo‘qligi ko‘rinib turibdi."] }
    ]
  },
  {
    id: "s11", type: "read", level: "B2", theme: "islom", title: "Abu Hurayra va bir kosa sut", src: "Sahihi Buxoriy, 6452",
    text: "كَانَ أَبُو هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ مِنْ أَهْلِ الصُّفَّةِ، وَهُمْ فُقَرَاءُ لَا أَهْلَ لَهُمْ وَلَا مَالَ. وَذَاتَ يَوْمٍ اشْتَدَّ بِهِ الجُوعُ فَجَلَسَ فِي الطَّرِيقِ. مَرَّ بِهِ أَبُو بَكْرٍ ثُمَّ عُمَرُ، فَسَأَلَ كُلًّا مِنْهُمَا عَنْ آيَةٍ، وَلَمْ يَكُنْ يُرِيدُ الجَوَابَ، بَلْ كَانَ يَرْجُو أَنْ يُدْعَى إِلَى الطَّعَامِ، فَلَمْ يَنْتَبِهَا. ثُمَّ مَرَّ النَّبِيُّ ﷺ، فَتَبَسَّمَ وَعَرَفَ مَا فِي نَفْسِهِ. وَوَجَدَ فِي بَيْتِهِ قَدَحًا مِنْ لَبَنٍ، فَأَمَرَهُ أَنْ يَدْعُوَ أَهْلَ الصُّفَّةِ جَمِيعًا. حَزِنَ أَبُو هُرَيْرَةَ وَقَالَ فِي نَفْسِهِ: وَمَاذَا يَكْفِي هَذَا اللَّبَنُ؟ لَكِنَّهُ أَطَاعَ. فَشَرِبَ القَوْمُ وَاحِدًا بَعْدَ وَاحِدٍ حَتَّى شَبِعُوا، ثُمَّ شَرِبَ هُوَ حَتَّى لَمْ يَجِدْ لِلَّبَنِ مَكَانًا، وَشَرِبَ النَّبِيُّ ﷺ آخِرَهُمْ.",
    gloss: {
      "الصفة": ["Suffa: masjid yonidagi soyabon joy", "ص ف ف"], "اشتد": ["kuchaydi", "ش د د"], "يرجو": ["umid qiladi", "ر ج و"], "ينتبها": ["payqashlari (ikkisi)", "ن ب ه"],
      "فتبسم": ["shunda tabassum qildi", "ب س م"], "قدحا": ["kosa, qadah", "ق د ح"], "يكفي": ["yetadi", "ك ف ي"], "أطاع": ["itoat qildi", "ط و ع"], "شبعوا": ["to‘ydilar", "ش ب ع"]
    },
    questions: [
      { id: "s11a", q: "لماذا سأل أبو هريرة عن الآية؟", o: ["لأنه نسيها", "ليختبر علم عمر", "لأنه كان يكتب القرآن", "أملًا في أن يُطعمه أحد"], a: 3, why: [
        "Unutgani aytilmagan.",
        "Sinash niyati yo‘q edi.",
        "Yozish haqida gap yo‘q.",
        "To‘g‘ri. لم يكن يريد الجواب، بل كان يرجو أن يدعى إلى الطعام. Haqiqiy sabab بل dan keyin."] },
      { id: "s11b", q: "لماذا حزن أبو هريرة؟", o: ["ظن أن اللبن لن يكفي الجميع", "لأن اللبن كان فاسدًا", "لأن أهل الصفة رفضوا المجيء", "لأنه شرب قبلهم"], a: 0, why: [
        "To‘g‘ri. وماذا يكفي هذا اللبن؟ — savol shaklida, ma’nosi inkor: «yetmaydi».",
        "Sutning buzilgani aytilmagan.",
        "Ular kelib, sut ichganlar.",
        "U ulardan keyin ichgan."] },
      { id: "s11c", q: "من شرب آخر الجميع؟", o: ["أبو هريرة", "النبي ﷺ", "أبو بكر", "أهل الصفة"], a: 1, why: [
        "Abu Hurayra boshqalardan keyin, ammo oxirgi emas.",
        "To‘g‘ri. وشرب النبي ﷺ آخرهم.",
        "Abu Bakr bu uyda bo‘lgani aytilmagan.",
        "Ular birinchi ichganlar."] },
      { id: "s11d", q: "أي عبارة تصف أهل الصفة؟", o: ["تجار من مكة يزورون المدينة", "حراس المدينة", "فقراء بلا أهل ولا مال", "ضيوف ليوم واحد"], a: 2, why: [
        "Savdogar emas, kambag‘al edilar.",
        "Qo‘riqchilik aytilmagan.",
        "To‘g‘ri. فقراء لا أهل لهم ولا مال. لا أهل = بلا أهل.",
        "Bir kunlik mehmon deyilmagan."] }
    ]
  },
  {
    id: "s12", type: "read", level: "C1", theme: "islom", title: "Ummu Salamaning maslahati", src: "Hudaybiya: Sahihi Buxoriy, 2731–2732",
    text: "خَرَجَ المُسْلِمُونَ يُرِيدُونَ العُمْرَةَ، فَمَنَعَتْهُمْ قُرَيْشٌ عِنْدَ الحُدَيْبِيَةِ، ثُمَّ عُقِدَ صُلْحٌ رَأَى فِيهِ كَثِيرٌ مِنَ الصَّحَابَةِ شُرُوطًا قَاسِيَةً. وَلَمَّا فَرَغَ النَّبِيُّ ﷺ مِنْ كِتَابَةِ الصُّلْحِ أَمَرَ أَصْحَابَهُ أَنْ يَنْحَرُوا وَيَحْلِقُوا، فَلَمْ يَقُمْ مِنْهُمْ أَحَدٌ، حَتَّى كَرَّرَ ذَلِكَ ثَلَاثَ مَرَّاتٍ. وَلَمْ يَكُنْ ذَلِكَ عِصْيَانًا بِقَدْرِ مَا كَانَ ذُهُولًا مِنْ شِدَّةِ الحُزْنِ. فَدَخَلَ عَلَى زَوْجَتِهِ أُمِّ سَلَمَةَ رَضِيَ اللهُ عَنْهَا وَذَكَرَ لَهَا مَا لَقِيَ مِنَ النَّاسِ، فَأَشَارَتْ عَلَيْهِ أَنْ يَخْرُجَ وَلَا يُكَلِّمَ أَحَدًا حَتَّى يَنْحَرَ وَيَحْلِقَ هُوَ. فَفَعَلَ، فَلَمَّا رَأَوْا ذَلِكَ قَامُوا فَنَحَرُوا وَحَلَقَ بَعْضُهُمْ لِبَعْضٍ. وَهَكَذَا نَجَحَ الفِعْلُ حَيْثُ لَمْ يَكْفِ القَوْلُ.",
    gloss: {
      "فمنعتهم": ["shunda ularni to‘sdi", "م ن ع"], "عقد": ["tuzildi", "ع ق د"], "صلح": ["sulh", "ص ل ح"], "قاسية": ["og‘ir, qattiq", "ق س و"], "ينحروا": ["qurbonlik so‘yishlari", "ن ح ر"],
      "ويحلقوا": ["va soch oldirishlari", "ح ل ق"], "عصيانا": ["itoatsizlik", "ع ص ي"], "ذهولا": ["esankirash", "ذ ه ل"], "فأشارت": ["shunda maslahat berdi", "ش و ر"]
    },
    questions: [
      { id: "s12a", q: "كيف يفسر النص عدم قيام الصحابة؟", o: ["بالحزن الشديد", "برفض القيادة", "بعدم سماع الأمر", "بالتعب من السفر"], a: 0, why: [
        "To‘g‘ri. لم يكن عصيانًا بقدر ما كان ذهولًا من شدة الحزن. لم يكن X بقدر ما كان Y — «X emas, ko‘proq Y edi».",
        "Matn aynan shuni rad etadi: ولم يكن ذلك عصيانًا.",
        "Buyruq uch marta takrorlangan.",
        "Charchoq aytilmagan."] },
      { id: "s12b", q: "بم أشارت أم سلمة؟", o: ["بأن يكرر الأمر", "بأن يعود إلى المدينة", "بأن يبدأ بنفسه صامتًا", "بأن يغير شروط الصلح"], a: 2, why: [
        "Takrorlash foyda bermagan edi.",
        "Qaytish taklif qilinmagan.",
        "To‘g‘ri. أن يخرج ولا يكلم أحدًا حتى ينحر ويحلق هو. لا يكلم أحدًا = صامتًا.",
        "Shartlarni o‘zgartirish haqida gap yo‘q."] },
      { id: "s12c", q: "ما معنى «أشار عليه»؟", o: ["أمره", "نصحه", "غضب منه", "أشار إليه بيده"], a: 1, why: [
        "Buyurish — أمر.",
        "To‘g‘ri. أشار على — «maslahat berdi». مشورة, استشار ham shu ildizdan.",
        "G‘azab — غضب.",
        "Predlogga qarang: أشار إلى — «ko‘rsatdi», أشار على — «maslahat berdi»."] },
      { id: "s12d", q: "ما الفكرة التي يختم بها النص؟", o: ["الصمت علامة الرضا", "الصلح أفضل من الحرب", "كثرة الكلام تقنع الناس أكثر من الأفعال", "القدوة العملية أقوى من الكلام أحيانًا"], a: 3, why: [
        "Bunday xulosa qilinmagan.",
        "To‘g‘ri fikr bo‘lishi mumkin, ammo matn boshqa narsa bilan tugaydi.",
        "Xulosa buning teskarisi.",
        "To‘g‘ri. نجح الفعل حيث لم يكف القول — «so‘z yetmagan joyda amal natija berdi»."] }
    ]
  },
  {
    id: "t5", type: "listen", level: "B1", theme: "islom", title: "Quduq oldidagi it", src: "Sahihi Buxoriy, 2363",
    text: "حَكَى النَّبِيُّ ﷺ قِصَّةَ رَجُلٍ كَانَ يَمْشِي فِي الطَّرِيقِ، فَاشْتَدَّ عَلَيْهِ العَطَشُ. وَجَدَ بِئْرًا فَنَزَلَ فِيهَا وَشَرِبَ، ثُمَّ خَرَجَ. فَرَأَى كَلْبًا يَلْهَثُ وَيَأْكُلُ التُّرَابَ مِنَ العَطَشِ. قَالَ الرَّجُلُ: هَذَا الكَلْبُ عَطْشَانُ كَمَا كُنْتُ. فَنَزَلَ البِئْرَ مَرَّةً أُخْرَى، وَمَلَأَ خُفَّهُ بِالمَاءِ، وَسَقَى الكَلْبَ. فَغَفَرَ اللهُ لَهُ. سَأَلَ الصَّحَابَةُ: هَلْ لَنَا أَجْرٌ فِي الحَيَوَانَاتِ؟ فَأَخْبَرَهُمْ أَنَّ فِي الإِحْسَانِ إِلَى كُلِّ حَيٍّ أَجْرًا.",
    gloss: { "العطش": ["chanqoq", "ع ط ش"], "بئرا": ["quduq", "ب أ ر"], "يلهث": ["hansiraydi", "ل ه ث"], "التراب": ["tuproq", "ت ر ب"], "خفه": ["uning mahsisi", "خ ف ف"], "وسقى": ["va suv ichirdi", "س ق ي"], "أجر": ["ajr, savob", "أ ج ر"] },
    questions: [
      { id: "t5a", q: "بم سقى الرجل الكلب؟", o: ["بيده", "بخفه", "بإناء كبير", "بثوبه"], a: 1, why: [
        "Qo‘l bilan emas.",
        "To‘g‘ri. ملأ خفه بالماء — mahsisini suvga to‘ldirdi.",
        "Idish aytilmagan.",
        "Kiyim aytilmagan."] },
      { id: "t5b", q: "لماذا رحم الرجل الكلب؟", o: ["لأن الكلب كان له", "لأن الناس طلبوا ذلك", "لأنه كان يخاف منه", "لأنه جرب العطش قبله"], a: 3, why: [
        "It uniki ekani aytilmagan.",
        "Odamlar yo‘q edi.",
        "Qo‘rquv haqida gap yo‘q.",
        "To‘g‘ri. عطشان كما كنت — «men kabi chanqagan»."] },
      { id: "t5c", q: "ما الدرس من القصة؟", o: ["في الإحسان إلى الحيوان أجر", "يجب حفر الآبار", "السفر وحيدًا في الصحراء خطر", "الكلاب تحرس البيوت"], a: 0, why: [
        "To‘g‘ri. في الإحسان إلى كل حيٍّ أجرًا — har bir jonzotga yaxshilikda savob bor.",
        "Quduq qazish haqida gap yo‘q.",
        "Bunday xulosa qilinmagan.",
        "Qo‘riqlash tilga olinmagan."] }
    ]
  },
  {
    id: "t6", type: "listen", level: "B2", theme: "islom", title: "Omonat qolgan ish haqi", src: "G‘ordagi uch kishi qissasidan: Sahihi Buxoriy, 2272",
    text: "حَكَى النَّبِيُّ ﷺ قِصَّةَ ثَلَاثَةِ رِجَالٍ سَدَّتْ صَخْرَةٌ بَابَ الغَارِ عَلَيْهِمْ، فَدَعَا كُلٌّ مِنْهُمُ اللهَ بِعَمَلٍ صَالِحٍ عَمِلَهُ. قَالَ الثَّالِثُ إِنَّهُ اسْتَأْجَرَ عُمَّالًا وَأَعْطَاهُمْ أُجُورَهُمْ، إِلَّا وَاحِدًا ذَهَبَ وَتَرَكَ أَجْرَهُ. فَاسْتَثْمَرَ الرَّجُلُ هَذَا الأَجْرَ حَتَّى صَارَ مَالًا كَثِيرًا. وَبَعْدَ زَمَنٍ عَادَ العَامِلُ يَطْلُبُ حَقَّهُ، فَقَالَ لَهُ: كُلُّ مَا تَرَى مِنَ الإِبِلِ وَالبَقَرِ وَالغَنَمِ لَكَ. ظَنَّ العَامِلُ أَنَّهُ يَسْخَرُ مِنْهُ، لَكِنَّهُ أَعْطَاهُ المَالَ كُلَّهُ وَلَمْ يَأْخُذْ مِنْهُ شَيْئًا. فَانْفَرَجَتِ الصَّخْرَةُ وَخَرَجُوا يَمْشُونَ.",
    gloss: { "سدت": ["to‘sib qo‘ydi", "س د د"], "صخرة": ["katta tosh, qoya", "ص خ ر"], "استأجر": ["yolladi", "أ ج ر"], "فاستثمر": ["shunda ko‘paytirdi, ishga soldi", "ث م ر"], "الإبل": ["tuyalar", "أ ب ل"], "يسخر": ["masxara qiladi", "س خ ر"], "فانفرجت": ["shunda ochildi", "ف ر ج"] },
    questions: [
      { id: "t6a", q: "ماذا فعل الرجل بأجر العامل الغائب؟", o: ["أنفقه على نفسه", "تصدق به", "استثمره حتى كثر", "أرسله إلى أهله"], a: 2, why: [
        "O‘ziga sarflamagan.",
        "Sadaqa qilgani aytilmagan.",
        "To‘g‘ri. فاستثمر ... حتى صار مالًا كثيرًا. صار كثيرًا = كثر.",
        "Oilasi tilga olinmagan."] },
      { id: "t6b", q: "ماذا ظن العامل عندما سمع الجواب؟", o: ["أن الرجل يمزح", "أن المال قليل", "أن الرجل نسيه", "أن المال مسروق"], a: 0, why: [
        "To‘g‘ri. ظن أنه يسخر منه. يمزح («hazillashyapti») shunga yaqin.",
        "Aksincha, mol juda ko‘p edi.",
        "Unutgani aytilmagan.",
        "O‘g‘irlik haqida gap yo‘q."] },
      { id: "t6c", q: "كم أخذ الرجل لنفسه من المال؟", o: ["النصف", "أجر عمله فقط", "الغنم وحدها", "لم يأخذ شيئًا"], a: 3, why: [
        "Yarmi aytilmagan.",
        "O‘z haqi haqida gap yo‘q.",
        "Qo‘ylar ham ishchiga berilgan.",
        "To‘g‘ri. أعطاه المال كله ولم يأخذ منه شيئًا."] }
    ]
  },

  // Umumiy mavzular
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
      { id: "r2a", q: "ما الفكرة الرئيسة في النص؟", o: ["القراءة من الشاشة أفضل دائمًا", "يجب أن نترك الكتب الإلكترونية ونعود إلى الورق", "لا فرق أبدًا بين الشاشة والورق", "أثر الشاشة يختلف باختلاف النص وطريقة القراءة"], a: 3, why: [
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
      { id: "r3c", q: "ما الذي يصعب على الآلة نقله بحسب النص؟", o: ["المعاني غير المصرح بها", "الجمل الطويلة", "المعلومات الدقيقة والأرقام", "أسماء الأماكن"], a: 0, why: [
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
  },
  {
    id: "r4", type: "read", level: "B1", title: "Yangi uydan xat",
    text: "عَزِيزِي كَرِيم، انْتَقَلْتُ مَعَ أُسْرَتِي إِلَى بَيْتٍ جَدِيدٍ قَبْلَ أُسْبُوعَيْنِ. البَيْتُ أَصْغَرُ مِنْ بَيْتِنَا القَدِيمِ، لَكِنَّهُ قَرِيبٌ مِنْ مَدْرَسَتِي، فَأَذْهَبُ إِلَيْهَا الآنَ مَاشِيًا. فِي البِدَايَةِ كُنْتُ حَزِينًا لِأَنَّنِي لَا أَعْرِفُ أَحَدًا فِي هَذَا الحَيِّ. ثُمَّ دَعَانِي جَارُنَا إِلَى لَعِبِ كُرَةِ القَدَمِ، وَتَعَرَّفْتُ هُنَاكَ إِلَى ثَلَاثَةِ أَصْدِقَاءَ. أَمَامَ البَيْتِ حَدِيقَةٌ صَغِيرَةٌ زَرَعَتْ فِيهَا أُمِّي الوَرْدَ. أَرْجُو أَنْ تَزُورَنَا فِي العُطْلَةِ، فَعِنْدَنَا غُرْفَةٌ لِلضُّيُوفِ.",
    gloss: {
      "انتقلت": ["ko‘chib o‘tdim", "ن ق ل"], "ماشيا": ["piyoda", "م ش ي"], "الحي": ["mahalla", "ح ي ي"], "دعاني": ["meni taklif qildi", "د ع و"],
      "زرعت": ["ekdi", "ز ر ع"], "العطلة": ["ta’til", "ع ط ل"], "للضيوف": ["mehmonlar uchun", "ض ي ف"]
    },
    questions: [
      { id: "r4a", q: "لماذا يذهب الكاتب إلى المدرسة ماشيًا؟", o: ["لأنه لا يحب الحافلة", "لأن أصدقاءه يمشون معه", "لأن البيت الجديد قريب منها", "لأن الطبيب نصحه بذلك"], a: 2, why: [
        "Avtobus haqida matnda gap yo‘q.",
        "Do‘stlari bilan u futbolda tanishgan, birga yurishlari aytilmagan.",
        "To‘g‘ri. قريب من مدرستي، فأذهب ... ماشيًا: bu yerdagi فـ «shuning uchun» ma’nosida, sababdan natijaga o‘tadi.",
        "Shifokor matnda umuman tilga olinmagan."] },
      { id: "r4b", q: "أين تعرف الكاتب إلى أصدقائه الجدد؟", o: ["في المدرسة", "في ملعب كرة القدم", "في حديقة البيت الجديد", "في الحافلة"], a: 1, why: [
        "Maktab faqat uyga yaqinligi sababli tilga olingan.",
        "To‘g‘ri. Qo‘shnisi futbolga chaqirgan, هناك («o‘sha yerda») so‘zi aynan shu joyga ishora qiladi.",
        "Bog‘da onasi gul ekkan, tanishuv u yerda bo‘lmagan.",
        "Matnda avtobus yo‘q."] },
      { id: "r4c", q: "بم يتميز البيت القديم من البيت الجديد؟", o: ["كان أكبر", "كان أقرب إلى المدرسة", "كانت أمامه حديقة", "كانت فيه غرفة للضيوف"], a: 0, why: [
        "To‘g‘ri. Yangi uy eskisidan kichikroq (أصغر من) bo‘lsa, eskisi kattaroq bo‘lgan. Qiyosni teskari tomondan o‘qishni mashq qiling.",
        "Aksincha: maktabga yaqin bo‘lgani — yangi uy.",
        "Bog‘ yangi uyning oldida.",
        "Mehmonxona yangi uyda bor: فعندنا غرفة للضيوف."] },
      { id: "r4d", q: "«سيزور كريم البيت الجديد في العطلة.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 2, why: [
        "أرجو أن تزورنا — «kelishingni umid qilaman». Bu taklif, Karim hali rozi bo‘lgani yo‘q.",
        "Karim kelmasligi ham aytilmagan. «Xato» deyish uchun matnda teskari ma’lumot bo‘lishi kerak.",
        "To‘g‘ri. Faqat taklif bor, Karimning javobi yo‘q. Demak «aytilmagan»."] }
    ]
  },
  {
    id: "r5", type: "read", level: "B1", title: "Sport klubi qoidalari",
    text: "أَهْلًا بِكُمْ فِي النَّادِي الرِّيَاضِيِّ. نَفْتَحُ أَبْوَابَنَا كُلَّ يَوْمٍ مِنَ السَّاعَةِ السَّابِعَةِ صَبَاحًا حَتَّى العَاشِرَةِ مَسَاءً، إِلَّا يَوْمَ الجُمُعَةِ فَنَبْدَأُ بَعْدَ الظُّهْرِ. يُمْكِنُ لِلْمُبْتَدِئِينَ أَنْ يَحْضُرُوا دَرْسًا وَاحِدًا مَجَّانًا قَبْلَ الِاشْتِرَاكِ. يَجِبُ عَلَى الجَمِيعِ ارْتِدَاءُ حِذَاءٍ رِيَاضِيٍّ نَظِيفٍ دَاخِلَ القَاعَةِ. وَمَنْ كَانَ عُمْرُهُ أَقَلَّ مِنْ سِتَّ عَشْرَةَ سَنَةً، فَعَلَيْهِ أَنْ يَأْتِيَ مَعَ أَحَدِ وَالِدَيْهِ. لِلطُّلَّابِ خَصْمٌ إِذَا قَدَّمُوا بِطَاقَةَ الجَامِعَةِ.",
    gloss: {
      "للمبتدئين": ["yangi boshlovchilar uchun", "ب د أ"], "مجانا": ["bepul", "م ج ن"], "الاشتراك": ["a’zo bo‘lish", "ش ر ك"], "ارتداء": ["kiyish", "ر د ي"],
      "حذاء": ["poyabzal", "ح ذ و"], "خصم": ["chegirma", "خ ص م"], "بطاقة": ["guvohnoma, karta", "ب ط ق"]
    },
    questions: [
      { id: "r5a", q: "متى يفتح النادي أبوابه يوم الجمعة؟", o: ["في السابعة صباحًا", "في العاشرة مساءً", "لا يفتح أبدًا", "بعد الظهر"], a: 3, why: [
        "Bu boshqa kunlar uchun. إلا («...dan tashqari») dan keyin juma alohida aytilgan.",
        "Soat 22:00 — yopilish vaqti: حتى العاشرة مساءً.",
        "Klub juma kuni ham ishlaydi, faqat kechroq ochiladi.",
        "To‘g‘ri. إلا يوم الجمعة فنبدأ بعد الظهر — «juma bundan mustasno, tushdan keyin boshlaymiz»."] },
      { id: "r5b", q: "ماذا يستطيع المبتدئ أن يفعل قبل الاشتراك؟", o: ["أن يجرب درسًا بلا مقابل", "أن يحصل على خصم", "أن يتدرب شهرًا مجانًا", "أن يأخذ حذاء من النادي"], a: 0, why: [
        "To‘g‘ri. بلا مقابل («evazsiz») matndagi مجانًا («bepul») bilan ma’nodosh.",
        "Chegirma talabalar uchun, yangi boshlovchilar uchun emas.",
        "Bepul bo‘lgani bir oy emas, bitta dars: درسًا واحدًا.",
        "Poyabzalni har kim o‘zi kiyib keladi, klub berishi aytilmagan."] },
      { id: "r5c", q: "من يجب أن يأتي مع أحد والديه؟", o: ["كل الطلاب", "المبتدئون", "من لم يبلغ السادسة عشرة", "من يأتي إلى النادي يوم الجمعة"], a: 2, why: [
        "Talabalardan faqat guvohnoma so‘raladi.",
        "Yangi boshlovchilarga bunday shart qo‘yilmagan.",
        "To‘g‘ri. أقل من ست عشرة سنة — «16 yoshdan kichik», لم يبلغ السادسة عشرة — «16 ga yetmagan». Bir ma’no, ikki ifoda.",
        "Juma faqat ish vaqti bilan bog‘liq."] },
      { id: "r5d", q: "«يحصل الطالب على الخصم من دون أن يقدم أي وثيقة.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "إذا قدموا بطاقة الجامعة shartiga e’tibor bering: guvohnomasiz chegirma yo‘q.",
        "To‘g‘ri. Matnda shart bor: إذا («agar») universitet guvohnomasini ko‘rsatsa. Gap matnga zid.",
        "Bu haqda matnda aniq ma’lumot bor, demak «aytilmagan» emas."] }
    ]
  },
  {
    id: "r6", type: "read", level: "B2", title: "Shahar nega issiq",
    text: "تَرْتَفِعُ دَرَجَاتُ الحَرَارَةِ فِي المُدُنِ الكَبِيرَةِ أَكْثَرَ مِمَّا تَرْتَفِعُ فِي القُرَى المُحِيطَةِ بِهَا. وَيَرْجِعُ ذَلِكَ إِلَى أَنَّ الإِسْفَلْتَ وَالمَبَانِيَ تَمْتَصُّ حَرَارَةَ الشَّمْسِ نَهَارًا، ثُمَّ تُطْلِقُهَا لَيْلًا. وَقَدْ حَاوَلَتْ بَعْضُ المُدُنِ حَلَّ المُشْكِلَةِ بِزِرَاعَةِ الأَشْجَارِ عَلَى جَوَانِبِ الشَّوَارِعِ، فَالشَّجَرَةُ لَا تُوَفِّرُ الظِّلَّ فَحَسْبُ، بَلْ تُبَرِّدُ الهَوَاءَ أَيْضًا. غَيْرَ أَنَّ غَرْسَ الأَشْجَارِ وَحْدَهُ لَا يَكْفِي، إِذْ يَمُوتُ كَثِيرٌ مِنْهَا فِي السَّنَوَاتِ الأُولَى بِسَبَبِ قِلَّةِ العِنَايَةِ. لِذَلِكَ يَنْصَحُ الخُبَرَاءُ بِاخْتِيَارِ أَنْوَاعٍ تُنَاسِبُ المُنَاخَ المَحَلِّيَّ وَتَحْتَاجُ إِلَى مَاءٍ قَلِيلٍ.",
    gloss: {
      "تمتص": ["shimib oladi", "م ص ص"], "تطلقها": ["uni chiqaradi", "ط ل ق"], "توفر": ["ta’minlaydi", "و ف ر"], "الظل": ["soya", "ظ ل ل"],
      "غرس": ["ko‘chat ekish", "غ ر س"], "العناية": ["parvarish", "ع ن ي"], "الخبراء": ["mutaxassislar", "خ ب ر"], "المناخ": ["iqlim", "ن و خ"]
    },
    questions: [
      { id: "r6a", q: "لماذا تبقى المدن حارة في الليل؟", o: ["لكثرة السيارات ليلًا", "لأن المباني تطلق الحرارة التي امتصتها نهارًا", "لأن الأشجار تمنع حركة الهواء", "لأن القرى المحيطة بها أشد حرارة من المدينة"], a: 1, why: [
        "Mashinalar haqida matnda gap yo‘q. O‘z bilimingizdan emas, matndan javob izlang.",
        "To‘g‘ri. يرجع ذلك إلى أن («buning sababi shuki») dan keyin izoh keladi: kunduzi yutadi, kechasi chiqaradi.",
        "Aksincha: daraxt havoni salqinlatadi.",
        "Qishloqlar shahardan salqinroq ekani aytilgan."] },
      { id: "r6b", q: "ما المشكلة في زراعة الأشجار بحسب النص؟", o: ["أنها لا تبرد الهواء", "أنها تشغل مساحة كبيرة من الشوارع", "أن ثمنها مرتفع", "أن كثيرًا منها يموت لقلة الرعاية"], a: 3, why: [
        "Matnda teskarisi: بل تبرد الهواء أيضًا.",
        "Joy masalasi tilga olinmagan.",
        "Narx haqida ham gap yo‘q.",
        "To‘g‘ri. قلة العناية («parvarish kamligi») bu yerda قلة الرعاية deb qayta ifodalangan."] },
      { id: "r6c", q: "ما أفضل عنوان لهذا النص؟", o: ["كيف نخفف حر المدن؟", "تاريخ زراعة الأشجار", "لماذا يهاجر الناس إلى القرى؟", "فوائد الشمس للإنسان"], a: 0, why: [
        "To‘g‘ri. Matn muammo (issiq) → yechim (daraxt) → shart (parvarish) tartibida qurilgan. Sarlavha hammasini qamrab oladi.",
        "Matnda tarix yo‘q, hozirgi muammo muhokama qilinadi.",
        "Qishloq faqat qiyoslash uchun keltirilgan, ko‘chish haqida gap yo‘q.",
        "Quyosh bu yerda foyda emas, issiqlik manbai sifatida tilga olingan."] },
      { id: "r6d", q: "«توفر الأشجار الظل، لكنها لا تؤثر في حرارة الهواء.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "Gapning birinchi yarmi to‘g‘ri, ikkinchisi esa noto‘g‘ri. Butun gapni tekshiring.",
        "To‘g‘ri. لا ... فحسب، بل ... أيضًا — «nafaqat..., balki ... ham»: daraxt soya beradi va havoni ham sovitadi.",
        "Matnda bu haqda ochiq aytilgan: تبرد الهواء."] }
    ]
  },
  {
    id: "r7", type: "read", level: "B2", title: "Kitob qutisi",
    text: "قَبْلَ ثَلَاثِ سَنَوَاتٍ بَدَأَتْ سَلْمَى مَشْرُوعًا بَسِيطًا: جَمَعَتِ الكُتُبَ الَّتِي لَمْ يَعُدْ أَصْحَابُهَا يَحْتَاجُونَ إِلَيْهَا، وَوَضَعَتْهَا فِي صُنْدُوقٍ خَشَبِيٍّ أَمَامَ بَيْتِهَا. كَانَتِ القَاعِدَةُ سَهْلَةً: خُذْ كِتَابًا وَاتْرُكْ آخَرَ مَكَانَهُ. تَوَقَّعَ الجِيرَانُ أَنْ تَخْتَفِيَ الكُتُبُ خِلَالَ أَيَّامٍ، لَكِنَّ العَكْسَ هُوَ الَّذِي حَدَثَ، فَقَدْ صَارَ الصُّنْدُوقُ يَمْتَلِئُ كُلَّ مَسَاءٍ. وَاليَوْمَ تُوجَدُ فِي المَدِينَةِ عَشَرَاتُ الصَّنَادِيقِ، وَيُشْرِفُ عَلَيْهَا مُتَطَوِّعُونَ مِنْ أَعْمَارٍ مُخْتَلِفَةٍ. تَقُولُ سَلْمَى إِنَّهَا لَمْ تَكْسِبِ الكُتُبَ فَقَطْ، بَلْ كَسِبَتْ ثِقَةَ النَّاسِ أَيْضًا.",
    gloss: {
      "مشروعا": ["loyiha", "ش ر ع"], "صندوق": ["quti, sandiq", "ص ن د ق"], "القاعدة": ["qoida", "ق ع د"], "تختفي": ["yo‘qoladi", "خ ف ي"],
      "يمتلئ": ["to‘ladi", "م ل أ"], "ويشرف": ["va nazorat qiladi", "ش ر ف"], "متطوعون": ["ko‘ngillilar", "ط و ع"], "ثقة": ["ishonch", "و ث ق"]
    },
    questions: [
      { id: "r7a", q: "ماذا توقع الجيران في البداية؟", o: ["أن يمتلئ الصندوق كل مساء", "أن تبيع سلمى الكتب", "أن يأخذ الناس الكتب ولا يتركوا غيرها", "أن ينتشر المشروع في المدينة بسرعة كبيرة"], a: 2, why: [
        "Bu haqiqatda bo‘lgan voqea, qo‘shnilar kutgani emas.",
        "Sotish haqida gap yo‘q: qoida «ol va o‘rniga qo‘y».",
        "To‘g‘ri. أن تختفي الكتب — «kitoblar g‘oyib bo‘lishini» kutishgan, ya’ni olib ketib, o‘rniga qo‘ymaydilar deb o‘ylashgan.",
        "Loyiha keyinchalik tarqalgan, buni hech kim oldindan kutmagan."] },
      { id: "r7b", q: "ما معنى «لم يعد أصحابها يحتاجون إليها»؟", o: ["كانوا يحتاجون إليها ثم استغنوا عنها", "لم يحتاجوا إليها قط", "ما زالوا يحتاجون إليها", "سيحتاجون إليها قريبًا ولذلك يحتفظون بها"], a: 0, why: [
        "To‘g‘ri. لم يعد + muzori’ = «endi ... emas»: avval kerak edi, hozir kerak emas.",
        "قط («hech qachon») ortiqcha: ilgari kerak bo‘lgan.",
        "ما زال — «hali ham», ya’ni aynan teskari ma’no.",
        "Kelajak haqida gap yo‘q."] },
      { id: "r7c", q: "كيف تطور المشروع؟", o: ["توقف بعد أيام", "صار مكتبة كبيرة فيها موظفون وقاعات", "انتقل إلى الإنترنت", "انتشر في المدينة بمساعدة متطوعين"], a: 3, why: [
        "Qo‘shnilar shunday bo‘ladi deb o‘ylashgan, ammo teskarisi sodir bo‘lgan (العكس).",
        "Bitta katta kutubxona emas, o‘nlab kichik qutilar paydo bo‘lgan.",
        "Internet matnda tilga olinmagan.",
        "To‘g‘ri. عشرات الصناديق («o‘nlab qutilar») va متطوعون («ko‘ngillilar») shuni bildiradi."] },
      { id: "r7d", q: "«حصلت سلمى على مال من البلدية لمشروعها.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 2, why: [
        "Matnda hokimiyat (البلدية) ham, pul ham yo‘q.",
        "«Xato» deyish uchun matnda «pul olmagan» deyilishi kerak edi.",
        "To‘g‘ri. Matn moliyalashtirish haqida hech narsa demaydi."] }
    ]
  },
  {
    id: "r8", type: "read", level: "C1", title: "Tanlov ko‘p bo‘lsa",
    text: "يَبْدُو مِنَ البَدِيهِيِّ أَنَّ كَثْرَةَ الخِيَارَاتِ تَعْنِي مَزِيدًا مِنَ الحُرِّيَّةِ، وَمِنْ ثَمَّ مَزِيدًا مِنَ الرِّضَا. بَيْدَ أَنَّ التَّجْرِبَةَ اليَوْمِيَّةَ تُكَذِّبُ هَذَا الِافْتِرَاضَ فِي أَحْيَانٍ كَثِيرَةٍ. فَالوُقُوفُ أَمَامَ عَشَرَاتِ الأَصْنَافِ المُتَشَابِهَةِ قَدْ يُرْهِقُ المُشْتَرِيَ بَدَلَ أَنْ يُسْعِدَهُ، وَقَدْ يَدْفَعُهُ إِلَى تَأْجِيلِ القَرَارِ أَوِ العُدُولِ عَنْهُ. وَحَتَّى إِذَا اخْتَارَ، ظَلَّ يَتَسَاءَلُ عَمَّا فَاتَهُ. وَلَيْسَ المَقْصُودُ مِنْ هَذَا الكَلَامِ الدَّعْوَةَ إِلَى تَقْيِيدِ الحُرِّيَّةِ، وَإِنَّمَا التَّنْبِيهُ إِلَى أَنَّ الِاخْتِيَارَ الجَيِّدَ يَبْدَأُ بِتَحْدِيدِ مَا نُرِيدُهُ حَقًّا، لَا بِاسْتِعْرَاضِ كُلِّ مَا هُوَ مُتَاحٌ.",
    gloss: {
      "البديهي": ["o‘z-o‘zidan ravshan", "ب د ه"], "الافتراض": ["faraz", "ف ر ض"], "يرهق": ["charchatadi", "ر ه ق"], "تأجيل": ["keyinga surish", "أ ج ل"],
      "العدول": ["voz kechish", "ع د ل"], "يتساءل": ["o‘ziga savol beradi", "س أ ل"], "تقييد": ["cheklash", "ق ي د"], "متاح": ["mavjud, qo‘l yetadigan", "ت ي ح"]
    },
    questions: [
      { id: "r8a", q: "ما الافتراض الذي يناقشه الكاتب؟", o: ["أن السعر يحدد قرار المشتري", "أن كثرة الخيارات تزيد الرضا", "أن الحرية خطر على المجتمع", "أن الناس لا يحبون التسوق"], a: 1, why: [
        "Narx matnda umuman yo‘q.",
        "To‘g‘ri. Birinchi gapda «ravshan tuyuladi» (يبدو من البديهي) deb keltirilgan fikr — tanlov ko‘p bo‘lsa, mamnunlik ham ko‘p.",
        "Muallif erkinlikni cheklashga chaqirmasligini alohida aytadi.",
        "Muammo xarid qilishda emas, tanlovning haddan tashqari ko‘pligida."] },
      { id: "r8b", q: "ما معنى «العدول عنه» في النص؟", o: ["العدل فيه", "الإسراع فيه", "السؤال عنه", "التراجع عنه"], a: 3, why: [
        "Ildiz bir xil (ع د ل), ammo عدل عن — «voz kechdi». Predlog ma’noni o‘zgartiradi.",
        "Matnda teskarisi: qaror keyinga suriladi yoki undan voz kechiladi.",
        "Savol berish keyingi gapda, boshqa fe’l bilan aytilgan: يتساءل.",
        "To‘g‘ri. عدل عن القرار = تراجع عنه: qaroridan qaytdi."] },
      { id: "r8c", q: "بم ينصح الكاتب؟", o: ["بمعرفة ما نريده قبل أن نختار", "بتقليل عدد المنتجات في الأسواق", "بتأجيل القرارات المهمة", "بمقارنة كل ما هو متاح"], a: 0, why: [
        "To‘g‘ri. الاختيار الجيد يبدأ بتحديد ما نريده حقًّا — yaxshi tanlov istakni aniqlashdan boshlanadi.",
        "Muallif cheklash tarafdori emas: وليس المقصود ... تقييد الحرية.",
        "Keyinga surish matnda ortiqcha tanlovning salbiy oqibati sifatida keltirilgan.",
        "Oxirgi gapda aynan shu rad etiladi: لا باستعراض كل ما هو متاح."] },
      { id: "r8d", q: "ما وظيفة «بيد أن» في النص؟", o: ["تقديم مثال يوضح الفكرة", "بيان السبب", "الانتقال إلى رأي مخالف", "تلخيص ما سبق"], a: 2, why: [
        "Misol keyingi gapda keladi. Misol uchun على سبيل المثال ishlatiladi.",
        "Sabab لأن yoki إذ bilan bildiriladi.",
        "To‘g‘ri. بيد أن = غير أن = لكن: «biroq». C1 matnlarida asosiy fikr ko‘pincha shundan keyin keladi.",
        "Xulosa uchun خلاصة القول yoki وهكذا ishlatiladi."] }
    ]
  },
  {
    id: "r9", type: "read", level: "C1", title: "Eski bozorni ta’mirlash",
    text: "حِينَ تُرَمَّمُ الأَسْوَاقُ القَدِيمَةُ، يَنْشَأُ سُؤَالٌ يَتَجَاوَزُ الحِجَارَةَ وَالسُّقُوفَ: لِمَنْ نُرَمِّمُهَا؟ فَإِذَا كَانَ الهَدَفُ جَذْبَ السُّيَّاحِ وَحْدَهُمْ، فَإِنَّنَا نُخَاطِرُ بِتَحْوِيلِ المَكَانِ إِلَى مَتْحَفٍ بِلَا رُوحٍ، يَرْحَلُ عَنْهُ الحِرَفِيُّونَ بِسَبَبِ ارْتِفَاعِ الإِيجَارِ. أَمَّا إِذَا رُوعِيَتْ مَصَالِحُ السُّكَّانِ مُنْذُ البِدَايَةِ، فَإِنَّ التَّرْمِيمَ يُعِيدُ الحَيَاةَ إِلَى السُّوقِ مِنْ غَيْرِ أَنْ يَسْلُبَهُ هُوِيَّتَهُ. وَلَا تَعَارُضَ بَيْنَ الأَمْرَيْنِ بِالضَّرُورَةِ، فَالسَّائِحُ نَفْسُهُ يَبْحَثُ فِي الغَالِبِ عَنْ مَكَانٍ يَعِيشُ فِيهِ النَّاسُ، لَا عَنْ وَاجِهَةٍ جَمِيلَةٍ خَالِيَةٍ مِنْهُمْ.",
    gloss: {
      "ترمم": ["ta’mirlanadi", "ر م م"], "يتجاوز": ["chegarasidan chiqadi", "ج و ز"], "نخاطر": ["tavakkal qilamiz, xavfga qo‘yamiz", "خ ط ر"], "الحرفيون": ["hunarmandlar", "ح ر ف"],
      "الإيجار": ["ijara haqi", "أ ج ر"], "روعيت": ["hisobga olinsa", "ر ع ي"], "يسلبه": ["undan tortib oladi", "س ل ب"], "هويته": ["uning o‘ziga xosligi", "ه و ي"], "واجهة": ["old ko‘rinish, fasad", "و ج ه"]
    },
    questions: [
      { id: "r9a", q: "ما الخطر الذي يحذر منه الكاتب؟", o: ["انهيار المباني القديمة", "قلة عدد السياح", "ارتفاع ثمن الحجارة", "خلو السوق من أهله وحرفييه"], a: 3, why: [
        "Binolar qulashi haqida gap yo‘q.",
        "Sayyohlar kamligi emas, faqat ularni o‘ylash xavfli deyilgan.",
        "Ijara haqi (الإيجار) oshadi, tosh narxi emas.",
        "To‘g‘ri. يرحل عنه الحرفيون — «hunarmandlar undan ketadi»: bino qoladi, hayot yo‘qoladi."] },
      { id: "r9b", q: "كيف يرى الكاتب العلاقة بين السياحة ومصالح السكان؟", o: ["متعارضتان دائمًا", "يمكن الجمع بينهما", "السياحة أهم من السكان", "لا يذكر رأيه فيها"], a: 1, why: [
        "Matn aynan shuni inkor qiladi: ولا تعارض ... بالضرورة.",
        "To‘g‘ri. لا تعارض بين الأمرين بالضرورة — «ikkisi bir-biriga albatta zid emas».",
        "Muallif aholi manfaatini boshidanoq hisobga olishni aytadi.",
        "Fikri ochiq: oxirgi gapda dalil ham keltirgan."] },
      { id: "r9c", q: "ما المقصود بعبارة «متحف بلا روح»؟", o: ["مكان جميل لا حياة فيه", "متحف لا يزوره أحد", "مبنى يحتاج إلى ترميم", "سوق يبيع أشياء قديمة"], a: 0, why: [
        "To‘g‘ri. Bu istiora: tashqi ko‘rinishi bor, lekin unda yashaydigan va ishlaydigan odam yo‘q.",
        "Sayyohlar kelishi mumkin, gap ular haqida emas.",
        "Bino allaqachon ta’mirlangan bo‘ladi.",
        "Eski buyum savdosi haqida gap yo‘q."] },
      { id: "r9d", q: "«يرى الكاتب أن ترميم الأسواق القديمة خطأ في كل الأحوال.»", o: ["صحيح", "خطأ", "غير مذكور"], a: 1, why: [
        "في كل الأحوال («har qanday holatda») juda keskin. Muallif shart qo‘yadi, butunlay rad etmaydi.",
        "To‘g‘ri. Aholi hisobga olinsa, ta’mirlash bozorga hayotni qaytaradi: يعيد الحياة إلى السوق.",
        "Muallif fikrini ochiq aytgan, demak ma’lumot bor."] }
    ]
  },
  {
    id: "l3", type: "listen", level: "B1", title: "Laylodan ovozli xabar",
    text: "مَرْحَبًا يَا سَارَة، أَنَا لَيْلَى. كُنَّا قَدِ اتَّفَقْنَا عَلَى أَنْ نَلْتَقِيَ يَوْمَ الثُّلَاثَاءِ أَمَامَ السِّينِمَا، لَكِنَّ عِنْدِي مَوْعِدًا عِنْدَ طَبِيبِ الأَسْنَانِ فِي ذَلِكَ اليَوْمِ. هَلْ يُنَاسِبُكِ يَوْمُ الأَرْبِعَاءِ فِي الوَقْتِ نَفْسِهِ؟ إِذَا وَافَقْتِ، فَسَأَشْتَرِي التَّذَاكِرَ اللَّيْلَةَ. اِتَّصِلِي بِي قَبْلَ التَّاسِعَةِ مِنْ فَضْلِكِ.",
    gloss: { "اتفقنا": ["kelishdik", "و ف ق"], "موعدا": ["belgilangan qabul", "و ع د"], "يناسبك": ["senga to‘g‘ri keladi", "ن س ب"], "وافقت": ["rozi bo‘lsang", "و ف ق"], "اتصلي": ["qo‘ng‘iroq qil", "و ص ل"] },
    questions: [
      { id: "l3a", q: "لماذا تريد ليلى تغيير الموعد؟", o: ["لأن السينما مغلقة يوم الثلاثاء", "لأن عندها موعدًا عند الطبيب", "لأن التذاكر نفدت", "لأنها مسافرة"], a: 1, why: [
        "Kinoteatr yopiqligi aytilmagan.",
        "To‘g‘ri. لكن dan keyin sabab keladi: عندي موعدًا عند طبيب الأسنان — tish shifokoriga yozilgan.",
        "Chiptalarni u hali olmagan, bugun kechqurun oladi.",
        "Safar haqida gap yo‘q."] },
      { id: "l3b", q: "ما اليوم الجديد الذي تقترحه ليلى؟", o: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس"], a: 2, why: [
        "Dushanba tilga olinmagan.",
        "Bu eski kelishuv: كنا قد اتفقنا — «kelishgan edik».",
        "To‘g‘ri. هل يناسبك يوم الأربعاء — «chorshanba senga to‘g‘ri keladimi?»",
        "Payshanba aytilmagan. Kun nomlari o‘xshash eshitiladi: الثلاثاء, الأربعاء ni mashq qiling."] },
      { id: "l3c", q: "ماذا تطلب ليلى من سارة؟", o: ["أن تتصل بها قبل التاسعة", "أن تشتري التذاكر", "أن تذهب معها إلى الطبيب", "أن تنتظرها أمام البيت"], a: 0, why: [
        "To‘g‘ri. اتصلي بي — ayolga qaratilgan buyruq: «menga qo‘ng‘iroq qil».",
        "Chiptani Laylo o‘zi oladi: سأشتري.",
        "Shifokorga birga borish so‘ralmagan.",
        "Uchrashuv joyi — kinoteatr oldi, uy emas."] }
    ]
  },
  {
    id: "l4", type: "listen", level: "B1", title: "Ob-havo",
    text: "نَشْرَةُ الطَّقْسِ: يَكُونُ الجَوُّ غَدًا مُشْمِسًا فِي الصَّبَاحِ، ثُمَّ تَظْهَرُ الغُيُومُ بَعْدَ الظُّهْرِ، وَيَسْقُطُ المَطَرُ فِي المَسَاءِ عَلَى المَنَاطِقِ الجَبَلِيَّةِ. دَرَجَةُ الحَرَارَةِ نَهَارًا خَمْسَ عَشْرَةَ دَرَجَةً، وَتَنْخَفِضُ لَيْلًا إِلَى خَمْسِ دَرَجَاتٍ. نَنْصَحُ المُسَافِرِينَ إِلَى الجِبَالِ بِالِانْطِلَاقِ صَبَاحًا.",
    gloss: { "الغيوم": ["bulutlar", "غ ي م"], "الجبلية": ["tog‘li", "ج ب ل"], "وتنخفض": ["va pasayadi", "خ ف ض"], "ننصح": ["maslahat beramiz", "ن ص ح"], "بالانطلاق": ["yo‘lga chiqishni", "ط ل ق"] },
    questions: [
      { id: "l4a", q: "أين يسقط المطر غدًا؟", o: ["في كل المدن", "على الساحل وفي الجنوب", "لن يسقط المطر", "في المناطق الجبلية"], a: 3, why: [
        "Butun mamlakat aytilmagan, faqat bitta hudud.",
        "الساحل — «sohil». Matnda bu so‘z yo‘q.",
        "Ertalab quyoshli, ammo kechqurun yomg‘ir yog‘adi.",
        "To‘g‘ri. على المناطق الجبلية — «tog‘li hududlarda». جبل — tog‘."] },
      { id: "l4b", q: "كم تكون درجة الحرارة ليلًا؟", o: ["خمس درجات", "خمس عشرة درجة", "خمسين درجة", "عشر درجات"], a: 0, why: [
        "To‘g‘ri. تنخفض ليلًا إلى خمس درجات — «kechasi 5 darajagacha pasayadi».",
        "15 daraja — kunduzgi harorat (نهارًا).",
        "خمس (5) va خمسين (50) ni ajratib eshiting.",
        "10 matnda aytilmagan."] },
      { id: "l4c", q: "لماذا يُنصح بالسفر إلى الجبال صباحًا؟", o: ["لأن الحافلات قليلة مساءً", "لأن الصباح أبرد", "لأن الجو يكون مشمسًا قبل المطر", "لأن الطرق تكون مزدحمة في الليل"], a: 2, why: [
        "Avtobuslar haqida gap yo‘q.",
        "Sovuqroq vaqt — kecha, va bu sabab ham emas.",
        "To‘g‘ri. Sabab ochiq aytilmagan, uni xulosa qilish kerak: ertalab quyosh, kechqurun tog‘da yomg‘ir.",
        "Yo‘l tirbandligi aytilmagan."] }
    ]
  },
  {
    id: "l5", type: "listen", level: "B2", title: "To‘rt til o‘rgangan odam",
    text: "كَثِيرًا مَا يَسْأَلُنِي النَّاسُ كَيْفَ تَعَلَّمْتُ أَرْبَعَ لُغَاتٍ. الحَقِيقَةُ أَنَّنِي لَسْتُ مَوْهُوبًا، فَقَدْ رَسَبْتُ فِي أَوَّلِ امْتِحَانٍ لِي فِي اللُّغَةِ الإِنْجِلِيزِيَّةِ. مَا غَيَّرَ الأَمْرَ هُوَ أَنَّنِي تَوَقَّفْتُ عَنِ الخَوْفِ مِنَ الخَطَأِ، وَبَدَأْتُ أَتَكَلَّمُ كُلَّ يَوْمٍ وَلَوْ خَمْسَ دَقَائِقَ. أَنْصَحُ كُلَّ مُتَعَلِّمٍ بِأَنْ يُسَجِّلَ صَوْتَهُ ثُمَّ يَسْتَمِعَ إِلَيْهِ بَعْدَ شَهْرٍ، فَسَيُدْهِشُهُ الفَرْقُ.",
    gloss: { "موهوبا": ["iqtidorli", "و ه ب"], "رسبت": ["yiqildim (imtihondan)", "ر س ب"], "توقفت": ["to‘xtatdim", "و ق ف"], "يسجل": ["yozib oladi", "س ج ل"], "فسيدهشه": ["uni hayratga soladi", "د ه ش"] },
    questions: [
      { id: "l5a", q: "ما الذي ساعد المتحدث على التعلم؟", o: ["موهبته الكبيرة", "السفر إلى الخارج", "كثرة الامتحانات في الجامعة", "أنه لم يعد يخاف من الخطأ"], a: 3, why: [
        "لست موهوبًا — «iqtidorli emasman». Inkorni o‘tkazib yubormang.",
        "Chet elga borish aytilmagan.",
        "Imtihon faqat yiqilgani misolida keltirilgan.",
        "To‘g‘ri. توقفت عن الخوف من الخطأ = لم يعد يخاف: «xatodan qo‘rqmay qo‘ydi»."] },
      { id: "l5b", q: "ماذا حدث في أول امتحان له في الإنجليزية؟", o: ["نجح بدرجة عالية", "لم ينجح فيه", "لم يحضره", "لا يتذكر النتيجة"], a: 1, why: [
        "رسب — نجح ning teskarisi.",
        "To‘g‘ri. رسبت في أول امتحان — «birinchi imtihondan yiqildim».",
        "Imtihonga kirgan, lekin o‘ta olmagan.",
        "Natijani aniq aytadi."] },
      { id: "l5c", q: "بم ينصح المتعلمين؟", o: ["بتسجيل أصواتهم والاستماع إليها لاحقًا", "بالدراسة خمس ساعات كل يوم دون راحة", "بتعلم أربع لغات معًا", "بحفظ القواعد أولًا"], a: 0, why: [
        "To‘g‘ri. يسجل صوته ثم يستمع إليه بعد شهر — ovozini yozib, bir oydan keyin eshitadi. Buni «Gapirish» bo‘limida sinab ko‘ring.",
        "خمس دقائق — besh daqiqa, soat emas.",
        "To‘rt til — uning tajribasi, maslahati emas.",
        "Qoidalarni yodlash haqida gap yo‘q."] }
    ]
  },
  {
    id: "l6", type: "listen", level: "C1", title: "Vaqt yetishmasligi haqida",
    text: "يَشْكُو كَثِيرُونَ مِنْ ضِيقِ الوَقْتِ، غَيْرَ أَنَّ المُشْكِلَةَ فِي رَأْيِي لَيْسَتْ فِي عَدَدِ السَّاعَاتِ، بَلْ فِي تَشَتُّتِ الِانْتِبَاهِ. فَنَحْنُ نَنْتَقِلُ مِنْ رِسَالَةٍ إِلَى أُخْرَى، وَنَظُنُّ أَنَّنَا نُنْجِزُ أَعْمَالًا كَثِيرَةً فِي وَقْتٍ وَاحِدٍ، وَالحَالُ أَنَّنَا نَبْدَأُ كُلَّ شَيْءٍ وَلَا نُتِمُّ شَيْئًا. لَا أَدْعُو إِلَى التَّخَلِّي عَنِ الهَاتِفِ، فَهَذَا غَيْرُ وَاقِعِيٍّ، وَلَكِنْ مَاذَا لَوْ خَصَّصْنَا سَاعَةً وَاحِدَةً فِي اليَوْمِ لِعَمَلٍ وَاحِدٍ لَا يُقَاطِعُنَا فِيهِ أَحَدٌ؟",
    gloss: { "تشتت": ["tarqalib ketish", "ش ت ت"], "الانتباه": ["diqqat", "ن ب ه"], "ننجز": ["bajaramiz", "ن ج ز"], "نتم": ["oxiriga yetkazamiz", "ت م م"], "التخلي": ["voz kechish", "خ ل و"], "خصصنا": ["ajratsak", "خ ص ص"], "يقاطعنا": ["bizni bo‘ladi, xalaqit beradi", "ق ط ع"] },
    questions: [
      { id: "l6a", q: "ما سبب المشكلة في رأي المتحدث؟", o: ["قلة ساعات اليوم", "كثرة الأعمال المنزلية", "تشتت الانتباه", "سوء استخدام المال"], a: 2, why: [
        "Buni ko‘pchilik aytadi, ammo so‘zlovchi rad etadi: ليست في عدد الساعات.",
        "Uy ishlari tilga olinmagan.",
        "To‘g‘ri. ليست في ... بل في ... — «...da emas, balki ...da». Javob بل dan keyin keladi.",
        "Pul haqida gap yo‘q."] },
      { id: "l6b", q: "ما موقف المتحدث من الهاتف؟", o: ["يدعو إلى تركه نهائيًا", "يرى أن تركه تمامًا غير واقعي", "لا يراه سببًا للتشتت", "يراه ضروريًا للنجاح في العمل"], a: 1, why: [
        "لا أدعو إلى التخلي عن الهاتف — «telefondan voz kechishga chaqirmayman».",
        "To‘g‘ri. فهذا غير واقعي — «bu real emas». U o‘rtacha yechim taklif qiladi.",
        "Xabardan xabarga o‘tishni chalg‘ish misoli qilib keltiradi.",
        "Telefon muvaffaqiyat uchun zarur degan fikr yo‘q."] },
      { id: "l6c", q: "ماذا يقترح المتحدث؟", o: ["ساعة يومية لعمل واحد بلا مقاطعة", "إنجاز عدة أعمال في وقت واحد", "الرد على الرسائل ليلًا", "العمل ساعات أطول"], a: 0, why: [
        "To‘g‘ri. ماذا لو («...sak-chi?») — bu savol emas, taklif: kuniga bir soat bitta ishga.",
        "Aynan shu odatni tanqid qiladi: hammasini boshlaymiz, hech birini tugatmaymiz.",
        "Kechqurun javob yozish aytilmagan.",
        "Muammo soatlar sonida emasligini boshida aytgan."] }
    ]
  }
];

// Recordings: audio/<id>.mp3. Now made with a computer voice; replace a file to use a human reader.
SETS.filter(s => s.type === "listen").forEach(s => s.audio ??= `audio/${s.id}.mp3`);

const GRAMMAR = [
  { id: "gi1", type: "grammar", theme: "islom", title: "Fe’l qoidalari", questions: [
    { id: "gi1a", level: "B2", rule: "Majhul nisbat", q: "______ الإمام البخاري في بخارى.", o: ["وَلَدَ", "وُلِدَ", "يُولَدُ", "مَوْلِدُ"], a: 1, why: [
      "وَلَدَ — «tug‘di». Bu yerda «tug‘ildi» kerak.",
      "To‘g‘ri. O‘tgan zamon majhuli فُعِلَ qolipida: وُلِدَ — «tug‘ildi», كُتِبَ — «yozildi», أُرْسِلَ — «yuborildi».",
      "Muzori’ majhuli: «tug‘iladi». Voqea esa o‘tmishda bo‘lgan.",
      "مولد — ot: «tug‘ilgan joy yoki vaqt». Bu yerda fe’l kerak."] },
    { id: "gi1b", level: "B1", rule: "Ikkilikda fe’l", q: "الصحابيان ______ إلى الحبشة.", o: ["هاجر", "هاجروا", "هاجرتا", "هاجرا"], a: 3, why: [
      "Birlik. Ega oldin kelgani uchun fe’l u bilan sonda ham moslashadi.",
      "Ko‘plik, ya’ni uch va undan ortiq kishi uchun.",
      "Muannas ikkilik uchun: الصحابيتان هاجرتا.",
      "To‘g‘ri. ان — ikkilik belgisi, fe’l ham alif oladi: الصحابيان هاجرا."] },
    { id: "gi1c", level: "B2", rule: "إنْ bilan shart gap", q: "إِنْ ______ فِي طَلَبِ العِلْمِ تَنْجَحْ.", o: ["تَجْتَهِدْ", "تَجْتَهِدُ", "تَجْتَهِدَ", "مُجْتَهِدٌ"], a: 0, why: [
      "To‘g‘ri. إنْ ikki muzori’ni jazm qiladi: shart (تجتهدْ) va javob (تنجحْ). Ikkalasida ham sukun.",
      "Damma oddiy darak gapda bo‘ladi. إنْ esa jazm qiladi.",
      "Fatha أنْ, لنْ, لِـ dan keyin keladi. إنْ (agar) va أنْ ni adashtirmang.",
      "إنْ dan keyin fe’l kerak, sifat emas."] },
    { id: "gi1d", level: "B2", rule: "ما زال va uning xabari", q: "مَا زَالَ المَسْجِدُ ______ لِلنَّاسِ.", o: ["مَفْتُوحٌ", "مَفْتُوحٍ", "مَفْتُوحًا", "المَفْتُوحُ"], a: 2, why: [
      "ما زال bo‘lmasa, raf bo‘lardi: المسجدُ مفتوحٌ.",
      "Jar uchun predlog yoki izofa kerak.",
      "To‘g‘ri. ما زال («hali ham») كان kabi ishlaydi: xabari nasb holatida.",
      "Xabar bu yerda noaniq va nasb holatida bo‘lishi kerak."] },
    { id: "gi1e", level: "B1", rule: "لِـ bilan maqsad", q: "سافر بعض الصحابة ______ الناس القرآن.", o: ["لِيُعَلِّمُونَ", "لِيُعَلِّمُوا", "لِيُعَلِّمَ", "لِتُعَلِّمَ"], a: 1, why: [
      "لِـ fe’lni nasb qiladi, oxiridagi ن tushishi kerak.",
      "To‘g‘ri. «O‘rgatish uchun»: لِـ dan keyin يعلّمون dagi ن tushadi — ليعلّموا.",
      "Birlik. Ega — ko‘pchilik: بعض الصحابة oldin kelgan, fe’l ko‘plikda bo‘ladi.",
      "«Sen» yoki «u (ayol)» shakli, egaga mos emas."] },
    { id: "gi1f", level: "B1", rule: "Buyruq fe’li, muannas", q: "يا فاطمة، ______ القصة بصوت واضح.", o: ["اِقْرَأْ", "تَقْرَئِينَ", "اِقْرَؤُوا", "اِقْرَئِي"], a: 3, why: [
      "Erkak kishiga: يا أحمد، اقرأ.",
      "Bu darak: «o‘qiyapsan». Murojaatdan keyin buyruq kerak.",
      "Ko‘pchilikka: يا طلاب، اقرؤوا.",
      "To‘g‘ri. Ayol kishiga buyruqda ي qo‘shiladi: اقرئي، اكتبي، اسمعي."] },
    { id: "gi1g", level: "B1", rule: "Fe’l va predlog", q: "دعا مصعب أهل المدينة ______ الإسلام.", o: ["إلى", "عن", "على", "من"], a: 0, why: [
      "To‘g‘ri. دعا ... إلى — «...ga chaqirdi». Fe’lni predlogi bilan birga yodlang.",
      "عن — «...dan, ... haqida». دعا bilan bu ma’noda kelmaydi.",
      "دعا على — «duoibad qildi». Predlog ma’noni butunlay o‘zgartiradi!",
      "من — «...dan». Yo‘nalish uchun إلى kerak."] },
    { id: "gi1h", level: "B2", rule: "Masdar", q: "بدأ المسلمون ______ الخندق.", o: ["حَفَرُوا", "حَافِرٌ", "حَفْرَ", "مَحْفُورٌ"], a: 2, why: [
      "Ikki o‘tgan zamon fe’li bunday ketma-ket kelmaydi. بدأ dan keyin masdar yoki muzori’ keladi: بدؤوا يحفرون.",
      "حافر — «qazuvchi». Ma’no chiqmaydi.",
      "To‘g‘ri. Masdar ish nomini bildiradi: حَفْر — «qazish». بدأ ning to‘ldiruvchisi, shuning uchun fatha.",
      "محفور — «qazilgan»."] },
    { id: "gi1i", level: "B1", rule: "لا bilan taqiq", q: "يَا أَخِي، لَا ______ خَبَرًا قَبْلَ أَنْ تَتَحَقَّقَ مِنْهُ! (نهي)", o: ["نَشَرْتَ", "تَنْشُرْ", "اُنْشُرْ", "تَنْشُرَ"], a: 1, why: [
      "O‘tgan zamon taqiqni bildirmaydi.",
      "To‘g‘ri. نهي — taqiq. لا + jazmli muzori’: لا تنشرْ — «tarqatma».",
      "Buyruq fe’li oldiga لا qo‘yilmaydi.",
      "Fatha أن, لن, لِـ dan keyin keladi. Taqiqda sukun bo‘ladi."] },
    { id: "gi1j", level: "B1", rule: "لن bilan kelasi zamon inkori", q: "قال الطالب: لَنْ ______ صلاة الفجر بعد اليوم.", o: ["أَتْرُكُ", "أَتْرُكْ", "تَرَكْتُ", "أَتْرُكَ"], a: 3, why: [
      "Damma لا bilan bo‘ladi: لا أتركُ. لن esa nasb qiladi.",
      "Sukun لم bilan: لم أتركْ — «tark etmadim».",
      "لن dan keyin faqat muzori’ keladi.",
      "To‘g‘ri. لن + fathali muzori’ — kelajakdagi qat’iy inkor: «hech qachon tark etmayman»."] }
  ] },
  { id: "gi2", type: "grammar", theme: "islom", title: "Ot va son qoidalari", questions: [
    { id: "gi2a", level: "B2", rule: "11–19 sonlari", q: "ألف البخاري كتابه في نحو ______ سنة.", o: ["سِتَّةَ عَشَرَ", "سِتَّةَ عَشْرَةَ", "سِتَّ عَشْرَةَ", "سِتَّ عَشَرَ"], a: 2, why: [
      "Bu muzakkar ot bilan: ستة عشر يومًا. سنة esa muannas.",
      "Ikkala qismda ham ة bo‘lmaydi.",
      "To‘g‘ri. 13–19 da birlik qismi teskari jinsda (ست), o‘nlik qismi ot bilan bir jinsda (عشرة) keladi.",
      "عشر muannas ot bilan ة oladi: عشرة."] },
    { id: "gi2b", level: "B2", rule: "Sondan keyingi ot", q: "في القرآن الكريم مئة وأربع عشرة ______ .", o: ["سُورَةً", "سُوَرٍ", "سُورَةٍ", "سُوَرًا"], a: 0, why: [
      "To‘g‘ri. 11–99 dan keyin ot birlikda va nasb holatida keladi. Sonning oxirgi qismiga qarang: أربع عشرة.",
      "Ko‘plik va jar 3–10 dan keyin: أربع سورٍ.",
      "Birlik va jar 100 ning o‘zidan keyin: مئة سورةٍ. Bu yerda oxirgi qism — 14.",
      "Nasb to‘g‘ri, lekin birlik kerak."] },
    { id: "gi2c", level: "B2", rule: "Besh ism: أبو، أبا، أبي", q: "هاجر النبي ﷺ مع ______ بكر.", o: ["أبو", "أبي", "أبا", "أب"], a: 1, why: [
      "أبو — raf holati, ega bo‘lganda: أسلم أبو بكر.",
      "To‘g‘ri. مع dan keyin jar holati, bu ismda u ي bilan bildiriladi: أبي بكر.",
      "أبا — nasb holati, to‘ldiruvchi bo‘lganda: اختار المسلمون أبا بكر.",
      "Izofada bu ism uzun unli oladi: أبو، أبا، أبي."] },
    { id: "gi2d", level: "B1", rule: "Qiyosiy daraja", q: "صَوْتُ هَذَا المُؤَذِّنِ ______ مِنْ صَوْتِي.", o: ["جَمِيلٌ", "الأَجْمَلُ", "جَمِيلَةٌ", "أَجْمَلُ"], a: 3, why: [
      "Oddiy sifat. من bilan qiyoslashda أفعل qolipi kerak.",
      "ال bilan «eng chiroyli» bo‘ladi va undan keyin من kelmaydi.",
      "صوت muzakkar, bundan tashqari qiyos shakli kerak.",
      "To‘g‘ri. أَفْعَلُ مِنْ — «...dan ko‘ra ...roq»: أجمل من، أكبر من، أعقل من."] },
    { id: "gi2e", level: "B1", rule: "Ikkilik, nasb holati", q: "صَلَّى المُسَافِرُ ______ .", o: ["رَكْعَتَانِ", "رَكْعَتَيْنِ", "رَكْعَتَا", "رَكْعَتَيْ"], a: 1, why: [
      "ان — raf holati (ega). Bu yerda to‘ldiruvchi.",
      "To‘g‘ri. Ikkilik nasb va jar holatida ـَيْنِ oladi: صلّى ركعتين.",
      "ن faqat izofada tushadi, bu yerda izofa yo‘q.",
      "Bu izofadagi shakl: ركعتي الفجر — «bomdodning ikki rakati»."] },
    { id: "gi2f", level: "B1", rule: "ون va ين ko‘pligi", q: "شكر الناس ______ على صبرهم.", o: ["المُعَلِّمُونَ", "مُعَلِّمُو", "المُعَلِّمِينَ", "مُعَلِّمُونَ"], a: 2, why: [
      "ون — raf. Shukr qilgan الناس, muallimlar esa to‘ldiruvchi.",
      "ن izofada tushadi: معلمو المدرسة. Bu yerda izofa yo‘q.",
      "To‘g‘ri. To‘ldiruvchi nasb holatida: المعلمين.",
      "Ham raf holati, ham noaniq."] },
    { id: "gi2g", level: "B2", rule: "Tanvin olmaydigan otlar", q: "صَلَّيْتُ فِي ______ كَثِيرَةٍ.", o: ["مَسَاجِدَ", "مَسَاجِدٍ", "مَسَاجِدُ", "مَسَاجِدٌ"], a: 0, why: [
      "To‘g‘ri. مفاعل qolipidagi ko‘plik tanvin olmaydi, noaniq holatda jarda ham fatha bo‘ladi: في مساجدَ، في مدارسَ.",
      "Bu qolip tanvin olmaydi. ال bilan esa kasra qaytadi: في المساجدِ.",
      "Damma raf uchun, في dan keyin emas.",
      "Raf ham, tanvin ham to‘g‘ri kelmaydi."] },
    { id: "gi2h", level: "B1", rule: "Ishora olmoshi", q: "______ الصحابة هاجروا إلى الحبشة.", o: ["هذا", "هذه", "ذلك", "هؤلاء"], a: 3, why: [
      "هذا — muzakkar birlik: هذا الصحابي.",
      "هذه jonsiz ko‘plik bilan keladi: هذه الكتب. Bu yerda esa insonlar.",
      "ذلك — muzakkar birlik, uzoqdagi.",
      "To‘g‘ri. Insonlar ko‘pligi uchun هؤلاء, fe’l ham ko‘plikda: هاجروا."] },
    { id: "gi2i", level: "B1", rule: "Sifat moslashuvi", q: "قَرَأْتُ السِّيرَةَ ______ .", o: ["نَبَوِيَّةً", "النَّبَوِيَّةَ", "النَّبَوِيَّ", "النَّبَوِيَّةُ"], a: 1, why: [
      "السيرة aniq holatda, sifat ham ال olishi kerak.",
      "To‘g‘ri. Sifat otga to‘rt jihatda mos: jins, son, aniqlik va holat. السيرةَ النبويةَ.",
      "السيرة — muannas, sifatda ham ة kerak.",
      "Ot nasb holatida, sifat ham fatha olishi kerak."] },
    { id: "gi2j", level: "B2", rule: "رغم va لأن farqi", q: "اشتهر ابن عباس بالعلم ______ صغر سنه.", o: ["لأن", "لذلك", "رغم", "لكن"], a: 2, why: [
      "Yoshlik ilmga sabab emas. لأن dan keyin to‘liq gap ham kerak bo‘lardi.",
      "لذلك dan keyin natija keladi, bu yerda esa qarama-qarshi holat.",
      "To‘g‘ri. رغم + ot — «...ga qaramay»: رغم صغر سنه — «yosh bo‘lishiga qaramay».",
      "لكن dan keyin to‘liq gap keladi: لكنه كان صغيرًا."] }
  ] },
  { id: "g", type: "grammar", title: "10 ta asosiy qoida", questions: [
    { id: "g1", level: "B1", rule: "3–10 sonlari", q: "في الصف ______ طالبات.", o: ["خمسة", "خمس", "الخمسة", "خامس"], a: 1, why: [
      "طالبات — muannas, xuddi shu sababli ة kerak emas. 3–10 sonlari sanalgan otga teskari jinsda keladi.",
      "To‘g‘ri. Ot muannas (طالبة), son esa ة siz: خمس طالبات. Erkaklar bilan aksincha: خمسة طلاب.",
      "Son bu yerda ال olmaydi, chunki طالبات noaniq holatda.",
      "خامس — «beshinchi», tartib son. Bizga miqdor kerak."] },
    { id: "g2", level: "B1", rule: "كان va uning xabari", q: "كَانَ الطَّالِبُ ______ .", o: ["مُجْتَهِدٌ", "مُجْتَهِدٍ", "المُجْتَهِدُ", "مُجْتَهِدًا"], a: 3, why: [
      "Agar كان bo‘lmasa, to‘g‘ri bo‘lardi: الطالبُ مجتهدٌ. كان esa xabarni nasb qiladi.",
      "Jar holati uchun predlog yoki izofa kerak, bu yerda ikkalasi ham yo‘q.",
      "Xabar bu yerda noaniq bo‘ladi, raf holati ham كان ga to‘g‘ri kelmaydi.",
      "To‘g‘ri. كان dan keyin ism raf holatida (الطالبُ), xabar nasb holatida (مجتهدًا) keladi."] },
    { id: "g3", level: "B1", rule: "إنّ va uning ismi", q: "إِنَّ ______ مُفِيدَةٌ.", o: ["القِرَاءَةُ", "القِرَاءَةَ", "القِرَاءَةِ", "قِرَاءَةٌ"], a: 1, why: [
      "Oddiy gapda to‘g‘ri bo‘lardi, ammo إنّ o‘z ismini nasb qiladi.",
      "To‘g‘ri. إنّ — كان ning teskarisi: ismi nasb (القراءةَ), xabari raf (مفيدةٌ).",
      "إنّ predlog emas, shuning uchun kasra kelmaydi.",
      "Raf holati to‘g‘ri kelmaydi, umumiy tushuncha esa arabchada ال bilan aytiladi."] },
    { id: "g4", level: "B1", rule: "Jonsiz otlar ko‘pligi", q: "السيارات ______ أمام البيت.", o: ["واقفون", "واقفين", "واقفة", "واقف"], a: 2, why: [
      "ون faqat insonlar (erkaklar) uchun ishlatiladi.",
      "ين ham insonlar uchun, bundan tashqari bu yerda raf holati kerak.",
      "To‘g‘ri. Insondan boshqa narsalar ko‘pligi birlikdagi muannas kabi moslashadi: السيارات واقفة.",
      "Muzakkar birlik. Jonsiz ko‘plik esa muannas birlik bilan keladi."] },
    { id: "g5", level: "B1", rule: "لم bilan inkor", q: "لَمْ ______ الرِّسَالَةَ بَعْدُ.", o: ["أَكْتُبْ", "أَكْتُبُ", "كَتَبْتُ", "أَكْتُبَ"], a: 0, why: [
      "To‘g‘ri. لم + muzori’ majzum (sukun bilan) o‘tgan zamon inkorini beradi: «hali yozmadim».",
      "Damma — odatdagi holat. لم fe’lni jazm qiladi, damma tushadi.",
      "O‘tgan zamon fe’li ما bilan inkor qilinadi: ما كتبتُ. لم bilan emas.",
      "Fatha لن va أن dan keyin keladi, لم dan keyin emas."] },
    { id: "g6", level: "B1", rule: "أن va fe’lning ن si", q: "يريد الطلاب أن ______ مبكرًا.", o: ["يسافرون", "سافروا", "يسافروا", "يسافرن"], a: 2, why: [
      "أن dan keyin «besh fe’l» oxiridagi ن tushib qoladi.",
      "Istak kelajakka qaratilgan, shuning uchun muzori’ kerak, o‘tgan zamon emas.",
      "To‘g‘ri. أن fe’lni nasb qiladi: يسافرون dan ن tushadi va jim alif yoziladi — يسافروا.",
      "Bu ayollar ko‘pligi, الطلاب esa muzakkar."] },
    { id: "g7", level: "B1", rule: "Nisbiy olmosh", q: "الكتاب ______ قرأته ممتع.", o: ["التي", "الذي", "الذين", "اللتان"], a: 1, why: [
      "التي muannas uchun: المجلة التي قرأتها. الكتاب esa muzakkar.",
      "To‘g‘ri. الكتاب — muzakkar, birlik, aniq holat: الذي. قرأته dagi ه ham kitobga qaytadi.",
      "الذين — insonlar ko‘pligi uchun.",
      "اللتان — muannas ikkilik uchun."] },
    { id: "g8", level: "B1", rule: "Izofa", q: "زُرْتُ ______ المَدِينَةِ.", o: ["المَتْحَفَ", "مَتْحَفًا", "مَتْحَفٌ", "مَتْحَفَ"], a: 3, why: [
      "Izofaning birinchi qismi ال olmaydi. Aniqlikni ikkinchi qism beradi.",
      "Izofaning birinchi qismi tanvin ham olmaydi.",
      "Bu to‘ldiruvchi, nasb holati kerak. Tanvin ham ortiqcha.",
      "To‘g‘ri. Ikkita «yo‘q»: ال yo‘q, tanvin yo‘q. زرت ning to‘ldiruvchisi bo‘lgani uchun fatha."] },
    { id: "g9", level: "B1", rule: "Fe’l–ega moslashuvi", q: "______ المهندسون إلى القاعة.", o: ["دخل", "دخلوا", "دخلن", "يدخلون"], a: 0, why: [
      "To‘g‘ri. Fe’l egadan oldin kelsa, birlikda turadi: دخل المهندسون.",
      "Ega oldin kelsa to‘g‘ri bo‘lardi: المهندسون دخلوا. Tartib o‘zgarsa, fe’l ham o‘zgaradi.",
      "دخلن — ayollar ko‘pligi.",
      "Muzori’da ham qoida bir xil: يدخل المهندسون."] },
    { id: "g10", level: "B1", rule: "Bog‘lovchilar", q: "درست كثيرًا، ______ نجحت في الامتحان.", o: ["لكن", "لأن", "لذلك", "بالرغم من"], a: 2, why: [
      "لكن zidlikni bildiradi. Ko‘p o‘qish va muvaffaqiyat esa bir-biriga zid emas.",
      "لأن dan keyin sabab keladi, bu yerda esa natija turibdi. Undan keyin ism yoki olmosh ham kerak bo‘lardi.",
      "To‘g‘ri. لذلك — «shuning uchun»: birinchi qism sabab, ikkinchisi natija. Insho yozishda juda kerak bo‘ladi.",
      "بالرغم من («...ga qaramay») dan keyin ot keladi, fe’l emas."] }
  ] }
];

// kind: "same" = familiar from Uzbek, "false" = looks familiar but means something else
const WORDS = [
  // Islom va sahobalar
  { ar: "صَحَابِيٌّ", uz: "sahoba", root: "ص ح ب", ex: "بِلَالٌ صَحَابِيٌّ جَلِيلٌ.", exuz: "Bilol — ulug‘ sahoba.", kind: "same", note: "Ko‘pligi: صَحَابَة. O‘zbekchada shu ko‘plik shakli birlik bo‘lib qolgan" },
  { ar: "نِيَّةٌ", uz: "niyat", root: "ن و ي", ex: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ.", exuz: "Amallar niyatlarga ko‘radir. (Buxoriy, 1; Muslim, 1907)", kind: "same", note: "O‘zbekcha «niyat» bilan bir xil" },
  { ar: "رِسَالَةٌ", uz: "xat, xabar; payg‘ambarlik vazifasi", root: "ر س ل", ex: "كَتَبَ زَيْدٌ رَسَائِلَ النَّبِيِّ ﷺ.", exuz: "Zayd Nabiy ﷺ ning xatlarini yozgan.", kind: "false", note: "O‘zbekcha «risola» — kitobcha. Arabchada esa avvalo «xat»" },
  { ar: "أَمَانَةٌ", uz: "omonat, omonatdorlik", root: "أ م ن", ex: "عُرِفَ التَّاجِرُ بِالأَمَانَةِ.", exuz: "Savdogar omonatdorligi bilan tanilgan.", kind: "same", note: "«Iymon», «amin», «omon» bilan ildizi bir" },
  { ar: "صِدْقٌ", uz: "rostgo‘ylik", root: "ص د ق", ex: "الصِّدْقُ أَسَاسُ الثِّقَةِ.", exuz: "Rostgo‘ylik — ishonch asosi.", kind: "same", note: "«Sodiq», «sadoqat», «Siddiq» shu ildizdan" },
  { ar: "هَاجَرَ", uz: "hijrat qildi, ko‘chib ketdi", root: "ه ج ر", ex: "هَاجَرَ المُسْلِمُونَ إِلَى المَدِينَةِ.", exuz: "Musulmonlar Madinaga hijrat qildilar.", kind: "same", note: "Bugungi matnlarda «muhojirlikka ketdi» ma’nosida ham keladi" },
  { ar: "غَرِيبٌ", uz: "begona; g‘alati", root: "غ ر ب", ex: "سَاعَدَ الصَّحَابِيُّ رَجُلًا غَرِيبًا.", exuz: "Sahoba begona odamga yordam berdi.", kind: "false", note: "«G‘arib» (bechora) emas. Bechora, kambag‘al — فَقِير، مِسْكِين" },
  { ar: "صَبْرٌ", uz: "sabr", root: "ص ب ر", ex: "تَعَلَّمْتُ الصَّبْرَ مِنْ قِصَّةِ بِلَالٍ.", exuz: "Bilol qissasidan sabrni o‘rgandim.", kind: "same", note: "O‘zbekcha «sabr» bilan bir xil" },
  { ar: "أَسْلَمَ", uz: "Islomni qabul qildi", root: "س ل م", ex: "أَسْلَمَ أَبُو بَكْرٍ فِي أَوَّلِ الدَّعْوَةِ.", exuz: "Abu Bakr da’vatning boshida Islomni qabul qildi.", kind: "same", note: "«Islom», «muslim», «salom» shu ildizdan" },
  { ar: "دَعْوَةٌ", uz: "da’vat; taklif", root: "د ع و", ex: "وَصَلَتْنِي دَعْوَةٌ إِلَى الإِفْطَارِ.", exuz: "Menga iftorga taklif keldi.", kind: "same", note: "Kundalik tilda «taklifnoma» ma’nosida ko‘p keladi" },
  { ar: "اِسْتَشَارَ", uz: "maslahat so‘radi", root: "ش و ر", ex: "اِسْتَشَارَ عُمَرُ أَصْحَابَهُ.", exuz: "Umar o‘z hamrohlaridan maslahat so‘radi.", note: "مَشُورَة — maslahat, مُسْتَشَار — maslahatchi" },
  { ar: "أَنْفَقَ", uz: "sarfladi, xarj qildi", root: "ن ف ق", ex: "أَنْفَقَ مَالَهُ فِي مُسَاعَدَةِ الفُقَرَاءِ.", exuz: "Molini kambag‘allarga yordamga sarfladi.", kind: "same", note: "«Nafaqa» shu ildizdan" },
  { ar: "حَدِيثٌ", uz: "hadis; suhbat; zamonaviy", root: "ح د ث", ex: "هَذَا حَدِيثٌ صَحِيحٌ.", exuz: "Bu — sahih hadis.", kind: "false", note: "Uch ma’nosi bor: بَيْتٌ حَدِيث — «zamonaviy uy». Gapga qarab ajrating" },
  { ar: "خُلُقٌ", uz: "xulq", root: "خ ل ق", ex: "كَانَ أَحْسَنَ النَّاسِ خُلُقًا.", exuz: "U odamlarning eng go‘zal xulqlisi edi.", kind: "same", note: "Ko‘pligi أَخْلَاق — «axloq»" },
  { ar: "رَحْمَةٌ", uz: "rahmat, rahm-shafqat", root: "ر ح م", ex: "الرَّحْمَةُ بِالصِّغَارِ وَاجِبَةٌ.", exuz: "Kichiklarga rahmdil bo‘lish shart.", kind: "false", note: "O‘zbekcha «rahmat» (tashakkur) emas! Tashakkur — شُكْرًا" },
  { ar: "عَدْلٌ", uz: "adolat", root: "ع د ل", ex: "اِشْتَهَرَ عُمَرُ بِالعَدْلِ.", exuz: "Umar adolati bilan mashhur bo‘lgan.", kind: "same", note: "«Adolat», «odil», «e’tidol» bilan ildizi bir" },
  { ar: "أَذَانٌ", uz: "azon", root: "أ ذ ن", ex: "سَمِعْنَا الأَذَانَ مِنَ المَسْجِدِ.", exuz: "Masjiddan azonni eshitdik.", kind: "same", note: "أُذُن — «quloq» ham shu ildizdan" },
  { ar: "صَدَقَةٌ", uz: "sadaqa", root: "ص د ق", ex: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ.", exuz: "Birodaringga tabassuming sen uchun sadaqadir. (Termiziy, 1956)", kind: "same", note: "«Sidq» bilan bir ildizdan" },
  { ar: "صَامَ", uz: "ro‘za tutdi", root: "ص و م", ex: "صَامَ الوَلَدُ أَوَّلَ يَوْمٍ مِنْ رَمَضَانَ.", exuz: "Bola Ramazonning birinchi kuni ro‘za tutdi.", note: "Oti صَوْم yoki صِيَام. «Ro‘za» esa forschadan kirgan" },
  { ar: "صَلَّى", uz: "namoz o‘qidi", root: "ص ل و", ex: "صَلَّيْنَا العَصْرَ فِي المَسْجِدِ.", exuz: "Asrni masjidda o‘qidik.", note: "Oti صَلَاة. «Namoz» forscha so‘z" },
  { ar: "وَعْدٌ", uz: "va’da", root: "و ع د", ex: "وَفَى بِوَعْدِهِ.", exuz: "U va’dasining ustidan chiqdi.", kind: "same", note: "مَوْعِد — «belgilangan vaqt» ham shu ildizdan" },
  { ar: "جَارٌ", uz: "qo‘shni", root: "ج و ر", ex: "أَحْسِنْ إِلَى جَارِكَ.", exuz: "Qo‘shningga yaxshilik qil.", note: "Ko‘pligi: جِيرَان" },
  { ar: "ضَيْفٌ", uz: "mehmon", root: "ض ي ف", ex: "أَكْرَمَ الضَّيْفَ بِالطَّعَامِ.", exuz: "Mehmonni taom bilan siyladi.", kind: "same", note: "«Ziyofat» shu ildizdan" },
  { ar: "أَكْرَمَ", uz: "izzat-ikrom qildi, siyladi", root: "ك ر م", ex: "أَكْرَمَنَا أَهْلُ القَرْيَةِ.", exuz: "Qishloq ahli bizni siyladi.", kind: "same", note: "«Ikrom», «karam», «Karim» shu ildizdan" },
  { ar: "عَفْوٌ", uz: "avf, kechirim", root: "ع ف و", ex: "العَفْوُ أَقْوَى مِنَ الِانْتِقَامِ.", exuz: "Kechirim qasosdan kuchliroq.", kind: "same", note: "عَفْوًا kundalik tilda: «arzimaydi» yoki «kechirasiz»" },
  { ar: "سِيرَةٌ", uz: "siyrat, hayot yo‘li", root: "س ي ر", ex: "نَدْرُسُ السِّيرَةَ كُلَّ أُسْبُوعٍ.", exuz: "Har hafta siyrat o‘rganamiz.", kind: "same", note: "سِيرَةٌ ذَاتِيَّة — ishga kirish uchun «rezyume»" },
  { ar: "رَوَى", uz: "rivoyat qildi, hikoya qildi", root: "ر و ي", ex: "رَوَى أَنَسٌ أَحَادِيثَ كَثِيرَةً.", exuz: "Anas ko‘p hadis rivoyat qilgan.", kind: "same", note: "«Roviy», «rivoyat» shu ildizdan. رِوَايَة bugun «roman» ham" },
  { ar: "أُخُوَّةٌ", uz: "birodarlik", root: "أ خ و", ex: "الأُخُوَّةُ تُقَوِّي المُجْتَمَعَ.", exuz: "Birodarlik jamiyatni kuchaytiradi.", note: "أَخ — «aka-uka» dan" },
  { ar: "قُدْوَةٌ", uz: "o‘rnak, namuna", root: "ق د و", ex: "المُعَلِّمُ قُدْوَةٌ لِطُلَّابِهِ.", exuz: "Muallim shogirdlariga o‘rnak.", note: "Yozish va gapirishda foydali so‘z" },
  { ar: "تَوَاضُعٌ", uz: "kamtarlik", root: "و ض ع", ex: "زَادَهُ العِلْمُ تَوَاضُعًا.", exuz: "Ilm uning kamtarligini oshirdi.", kind: "same", note: "«Tavozu» shu so‘zning o‘zi" },
  { ar: "شَجَاعَةٌ", uz: "jasorat", root: "ش ج ع", ex: "قَوْلُ الحَقِّ يَحْتَاجُ إِلَى شَجَاعَةٍ.", exuz: "Haqni aytish jasorat talab qiladi.", kind: "same", note: "«Shijoat» bilan bir so‘z" },
  { ar: "حَفِظَ", uz: "yodladi; saqladi", root: "ح ف ظ", ex: "حَفِظَ الطِّفْلُ سُورَةً قَصِيرَةً.", exuz: "Bola qisqa bir sura yodladi.", kind: "same", note: "«Hofiz», «muhofaza» shu ildizdan" },
  { ar: "طَلَبَ", uz: "so‘radi, talab qildi", root: "ط ل ب", ex: "سَافَرَ فِي طَلَبِ العِلْمِ.", exuz: "Ilm talabida safar qildi.", kind: "same", note: "«Talaba», «talab», «tolib» shu ildizdan" },
  { ar: "عِيدٌ", uz: "hayit, bayram", root: "ع و د", ex: "زُرْنَا الأَقَارِبَ فِي العِيدِ.", exuz: "Hayitda qarindoshlarni ziyorat qildik.", note: "عَاد — «qaytdi» bilan ildizi bir: har yili qaytadi" },
  { ar: "فَقِيرٌ", uz: "kambag‘al", root: "ف ق ر", ex: "وَزَّعُوا الطَّعَامَ عَلَى الفُقَرَاءِ.", exuz: "Taomni kambag‘allarga tarqatdilar.", kind: "same", note: "Ko‘pligi فُقَرَاء — «fuqaro»ning asli ham shu" },
  { ar: "تَاجِرٌ", uz: "savdogar", root: "ت ج ر", ex: "كَانَتْ خَدِيجَةُ تَاجِرَةً نَاجِحَةً.", exuz: "Xadicha muvaffaqiyatli savdogar edi.", kind: "same", note: "«Tijorat» shu ildizdan" },
  { ar: "أَصْبَحَ", uz: "...bo‘ldi, ...ga aylandi", root: "ص ب ح", ex: "أَصْبَحَ أَبُو بَكْرٍ خَلِيفَةً.", exuz: "Abu Bakr xalifa bo‘ldi.", note: "كان kabi xabarini nasb qiladi: خليفةً" },
  { ar: "اِخْتَارَ", uz: "tanladi", root: "خ ي ر", ex: "اِخْتَارَ المُسْلِمُونَ خَلِيفَةً.", exuz: "Musulmonlar xalifa tanladilar.", kind: "same", note: "«Ixtiyor» bilan bir ildizdan" },
  { ar: "شَارَكَ فِي", uz: "qatnashdi", root: "ش ر ك", ex: "شَارَكَ الجَمِيعُ فِي حَفْرِ الخَنْدَقِ.", exuz: "Hamma xandaq qazishda qatnashdi.", kind: "same", note: "«Ishtirok», «sherik» shu ildizdan. Predlogi — في" },
  { ar: "تَحَقَّقَ مِنْ", uz: "tekshirdi, aniqlashtirdi", root: "ح ق ق", ex: "تَحَقَّقْ مِنَ الخَبَرِ قَبْلَ نَشْرِهِ.", exuz: "Xabarni tarqatishdan oldin tekshir.", kind: "same", note: "«Haqiqat», «tahqiq» shu ildizdan" },

  { ar: "تَوْبَةٌ", uz: "tavba", root: "ت و ب", ex: "بَابُ التَّوْبَةِ مَفْتُوحٌ.", exuz: "Tavba eshigi ochiq.", kind: "same", note: "O‘zbekcha «tavba» bilan bir xil" },
  { ar: "إِيمَانٌ", uz: "iymon", root: "أ م ن", ex: "الحَيَاءُ مِنَ الإِيمَانِ.", exuz: "Hayo — iymondandir. (Buxoriy, 24)", kind: "same", note: "«Omonat», «amin» bilan ildizi bir" },
  { ar: "زَكَاةٌ", uz: "zakot", root: "ز ك و", ex: "الزَّكَاةُ حَقُّ الفُقَرَاءِ.", exuz: "Zakot — kambag‘allarning haqqi.", kind: "same", note: "Asl ma’nosi — «poklik, o‘sish»" },
  { ar: "نَصِيحَةٌ", uz: "nasihat, maslahat", root: "ن ص ح", ex: "قَبِلَ الشَّابُّ نَصِيحَةَ أَبِيهِ.", exuz: "Yigit otasining nasihatini qabul qildi.", kind: "same", note: "Fe’li: نَصَحَ — «nasihat qildi»" },
  { ar: "مَجْلِسٌ", uz: "majlis, o‘tiriladigan joy", root: "ج ل س", ex: "جَلَسْنَا فِي مَجْلِسِ العِلْمِ.", exuz: "Ilm majlisida o‘tirdik.", kind: "same", note: "جَلَسَ — «o‘tirdi», joy oti مَفْعِل qolipida" },
  { ar: "أَجْرٌ", uz: "savob; ish haqi", root: "أ ج ر", ex: "أَخَذَ العَامِلُ أَجْرَهُ.", exuz: "Ishchi haqini oldi.", kind: "same", note: "«Ajr» — savob. Dunyoviy matnda esa «ish haqi», ko‘pligi أُجُور" },
  { ar: "حَقٌّ", uz: "haq, haqiqat, huquq", root: "ح ق ق", ex: "لِكُلِّ طِفْلٍ حَقٌّ فِي التَّعْلِيمِ.", exuz: "Har bir bolaning ta’lim olishga haqqi bor.", kind: "same", note: "Ko‘pligi حُقُوق — «huquq»" },
  { ar: "شُكْرٌ", uz: "shukr, minnatdorlik", root: "ش ك ر", ex: "كَتَبْتُ رِسَالَةَ شُكْرٍ.", exuz: "Minnatdorchilik xati yozdim.", kind: "same", note: "شُكْرًا — «rahmat»" },
  { ar: "ظُلْمٌ", uz: "zulm", root: "ظ ل م", ex: "الظُّلْمُ لَا يَدُومُ.", exuz: "Zulm uzoq davom etmaydi.", kind: "same", note: "ظَلَام — «qorong‘ilik» ham shu ildizdan" },
  { ar: "مُعْجِزَةٌ", uz: "mo‘jiza", root: "ع ج ز", ex: "القُرْآنُ مُعْجِزَةُ النَّبِيِّ ﷺ.", exuz: "Qur’on — Nabiy ﷺ ning mo‘jizasi.", kind: "same", note: "عَجَزَ — «ojiz qoldi»: boshqalarni ojiz qoldiradigan ish" },
  { ar: "قَافِلَةٌ", uz: "karvon", root: "ق ف ل", ex: "وَصَلَتِ القَافِلَةُ إِلَى الشَّامِ.", exuz: "Karvon Shomga yetib keldi.", note: "Siyrat matnlarida ko‘p uchraydi" },
  { ar: "قَبِيلَةٌ", uz: "qabila", root: "ق ب ل", ex: "أَسْلَمَتِ القَبِيلَةُ كُلُّهَا.", exuz: "Butun qabila Islomni qabul qildi.", kind: "same", note: "Ko‘pligi: قَبَائِل" },
  { ar: "صُلْحٌ", uz: "sulh", root: "ص ل ح", ex: "الصُّلْحُ خَيْرٌ.", exuz: "Sulh yaxshidir. (Niso surasi, 128)", kind: "same", note: "«Isloh», «maslahat» shu ildizdan" },
  { ar: "نَجَاحٌ", uz: "muvaffaqiyat", root: "ن ج ح", ex: "الصَّبْرُ طَرِيقُ النَّجَاحِ.", exuz: "Sabr — muvaffaqiyat yo‘li.", note: "Fe’li: نَجَحَ في — «...da muvaffaqiyat qozondi»" },
  { ar: "عَلَاقَةٌ", uz: "munosabat, aloqa", root: "ع ل ق", ex: "عَلَاقَتِي بِجِيرَانِي طَيِّبَةٌ.", exuz: "Qo‘shnilarim bilan munosabatim yaxshi.", kind: "same", note: "«Aloqa» shu so‘zning o‘zi" },
  { ar: "مُشْكِلَةٌ", uz: "muammo", root: "ش ك ل", ex: "نَاقَشْنَا المُشْكِلَةَ مَعًا.", exuz: "Muammoni birga muhokama qildik.", kind: "same", note: "«Mushkul» — qiyin. Arabchada ot: «muammo»" },
  { ar: "تَعْلِيمٌ", uz: "ta’lim", root: "ع ل م", ex: "التَّعْلِيمُ مَجَّانِيٌّ هُنَا.", exuz: "Bu yerda ta’lim bepul.", kind: "same", note: "تَعَلُّم — «o‘rganish», تَعْلِيم — «o‘rgatish»" },
  { ar: "صِحَّةٌ", uz: "sog‘liq", root: "ص ح ح", ex: "الرِّيَاضَةُ مُفِيدَةٌ لِلصِّحَّةِ.", exuz: "Sport sog‘liqqa foydali.", kind: "same", note: "«Sihat» shu so‘z. صَحِيح — «to‘g‘ri, sog‘lom»" },
  { ar: "وَظِيفَةٌ", uz: "ish, lavozim", root: "و ظ ف", ex: "وَجَدَ أَخِي وَظِيفَةً جَدِيدَةً.", exuz: "Akam yangi ish topdi.", kind: "false", note: "O‘zbekcha «vazifa» (topshiriq) emas. Topshiriq — مُهِمَّة، وَاجِب" },
  { ar: "شَرِكَةٌ", uz: "kompaniya", root: "ش ر ك", ex: "تَعْمَلُ أُخْتِي فِي شَرِكَةٍ كَبِيرَةٍ.", exuz: "Opam katta kompaniyada ishlaydi.", kind: "same", note: "«Shirkat», «sherik» bilan bir ildizdan" },
  { ar: "سِعْرٌ", uz: "narx", root: "س ع ر", ex: "اِرْتَفَعَ سِعْرُ الخُبْزِ.", exuz: "Non narxi ko‘tarildi.", note: "Ko‘pligi: أَسْعَار. ثَمَن ham yaqin ma’noda" },
  { ar: "مِيزَةٌ", uz: "afzallik, xususiyat", root: "م ي ز", ex: "لِكُلِّ مَدِينَةٍ مَزَايَا وَعُيُوبٌ.", exuz: "Har shaharning afzallik va kamchiliklari bor.", kind: "same", note: "«Imtiyoz» shu ildizdan. مَزَايَا وَعُيُوب — inshoda tayyor juftlik" },
  { ar: "عَيْبٌ", uz: "kamchilik", root: "ع ي ب", ex: "أَكْبَرُ عَيْبٍ هُوَ الضَّجِيجُ.", exuz: "Eng katta kamchilik — shovqin.", kind: "same", note: "«Ayb» bilan bir so‘z, ammo aybdorlik emas, «nuqson»" },
  { ar: "حُكُومَةٌ", uz: "hukumat", root: "ح ك م", ex: "أَعْلَنَتِ الحُكُومَةُ خُطَّةً جَدِيدَةً.", exuz: "Hukumat yangi rejani e’lon qildi.", kind: "same", note: "«Hukm», «hokim», «mahkama» shu ildizdan" },
  { ar: "قَرَارٌ", uz: "qaror", root: "ق ر ر", ex: "اِتَّخَذَ المُدِيرُ قَرَارًا صَعْبًا.", exuz: "Direktor qiyin qaror qabul qildi.", kind: "same", note: "Birikma: اِتَّخَذَ قَرَارًا — «qaror qabul qildi»" },
  { ar: "دَلِيلٌ", uz: "dalil; yo‘l ko‘rsatuvchi, qo‘llanma", root: "د ل ل", ex: "هَلْ عِنْدَكَ دَلِيلٌ عَلَى ذَلِكَ؟", exuz: "Bunga dalilingiz bormi?", kind: "same", note: "دَلِيل سِيَاحِيّ — «gid»" },
  { ar: "مِثَالٌ", uz: "misol", root: "م ث ل", ex: "عَلَى سَبِيلِ المِثَالِ", exuz: "Misol uchun", kind: "same", note: "Inshoda dalildan oldin yozing: على سبيل المثال" },
  { ar: "مُقَارَنَةٌ", uz: "solishtirish, qiyos", root: "ق ر ن", ex: "بِالمُقَارَنَةِ مَعَ العَامِ المَاضِي", exuz: "O‘tgan yilga nisbatan", note: "Gapirishning 1.2-qismida kerak bo‘ladi" },
  { ar: "وَافَقَ عَلَى", uz: "rozi bo‘ldi", root: "و ف ق", ex: "وَافَقَ المُدِيرُ عَلَى الفِكْرَةِ.", exuz: "Direktor g‘oyaga rozi bo‘ldi.", kind: "same", note: "«Muvofiq» shu ildizdan. Predlogi — على" },
  { ar: "رَفَضَ", uz: "rad etdi", root: "ر ف ض", ex: "رَفَضَ التَّاجِرُ العَرْضَ.", exuz: "Savdogar taklifni rad etdi.", note: "وافق على ning teskarisi" },
  { ar: "اِقْتَرَحَ", uz: "taklif qildi", root: "ق ر ح", ex: "أَقْتَرِحُ أَنْ نَبْدَأَ مُبَكِّرًا.", exuz: "Erta boshlashni taklif qilaman.", note: "Rasmiy xat uchun: أَقْتَرِحُ أَنْ + muzori’ mansub" },
  { ar: "اِسْتَطَاعَ", uz: "qodir bo‘ldi, qila oldi", root: "ط و ع", ex: "لَا أَسْتَطِيعُ الحُضُورَ غَدًا.", exuz: "Ertaga kela olmayman.", kind: "same", note: "«Itoat» bilan ildizi bir" },
  { ar: "حَاوَلَ", uz: "urinib ko‘rdi", root: "ح و ل", ex: "حَاوِلْ مَرَّةً أُخْرَى.", exuz: "Yana bir marta urinib ko‘ring.", note: "Oti: مُحَاوَلَة — «urinish»" },
  { ar: "حَصَلَ عَلَى", uz: "oldi, qo‘lga kiritdi", root: "ح ص ل", ex: "حَصَلَتْ عَلَى شَهَادَةٍ.", exuz: "U sertifikat oldi.", kind: "same", note: "«Hosil», «mahsulot» shu ildizdan" },
  { ar: "شَهَادَةٌ", uz: "sertifikat; guvohlik", root: "ش ه د", ex: "أَحْتَاجُ إِلَى شَهَادَةٍ فِي العَرَبِيَّةِ.", exuz: "Menga arab tilidan sertifikat kerak.", kind: "false", note: "O‘zbekchada «shahodat» — kalima yoki shahidlik. Arabchada «diplom, sertifikat» ham" },
  { ar: "اِزْدَادَ", uz: "ortdi, ko‘paydi", root: "ز ي د", ex: "اِزْدَادَ عَدَدُ السُّيَّاحِ.", exuz: "Sayyohlar soni ortdi.", kind: "same", note: "«Ziyoda» bilan bir ildizdan" },
  { ar: "اِنْخَفَضَ", uz: "pasaydi, kamaydi", root: "خ ف ض", ex: "اِنْخَفَضَتْ دَرَجَةُ الحَرَارَةِ.", exuz: "Harorat pasaydi.", note: "Teskarisi: اِرْتَفَعَ — «ko‘tarildi»" },
  { ar: "تَسَبَّبَ فِي", uz: "...ga sabab bo‘ldi", root: "س ب ب", ex: "تَسَبَّبَ المَطَرُ فِي ازْدِحَامٍ شَدِيدٍ.", exuz: "Yomg‘ir kuchli tirbandlikka sabab bo‘ldi.", kind: "same", note: "«Sabab» dan yasalgan. Predlogi — في" },
  { ar: "اِزْدِحَامٌ", uz: "tirbandlik, tiqilinch", root: "ز ح م", ex: "تَأَخَّرْتُ بِسَبَبِ الِازْدِحَامِ.", exuz: "Tirbandlik tufayli kechikdim.", note: "Shahar mavzusidagi asosiy so‘z" },
  { ar: "مُوَاصَلَاتٌ", uz: "transport", root: "و ص ل", ex: "المُوَاصَلَاتُ العَامَّةُ رَخِيصَةٌ.", exuz: "Jamoat transporti arzon.", note: "وَصَلَ — «yetib keldi, ulandi»" },
  { ar: "سَكَنٌ", uz: "turar joy", root: "س ك ن", ex: "أَعِيشُ فِي سَكَنِ الطُّلَّابِ.", exuz: "Talabalar turar joyida yashayman.", kind: "same", note: "«Maskan», «sokin» shu ildizdan" },
  { ar: "خِدْمَةٌ", uz: "xizmat", root: "خ د م", ex: "الخِدْمَةُ فِي الفُنْدُقِ مُمْتَازَةٌ.", exuz: "Mehmonxonadagi xizmat a’lo.", kind: "same", note: "O‘zbekcha «xizmat» shu so‘zdan" },
  { ar: "إِعْلَانٌ", uz: "e’lon, reklama", root: "ع ل ن", ex: "قَرَأْتُ الإِعْلَانَ فِي الجَرِيدَةِ.", exuz: "E’lonni gazetada o‘qidim.", kind: "same", note: "O‘qishning 2-qismi e’lonlardan iborat" },
  { ar: "مَوْعِدٌ", uz: "belgilangan vaqt, uchrashuv", root: "و ع د", ex: "عِنْدِي مَوْعِدٌ مَعَ الطَّبِيبِ.", exuz: "Shifokor bilan belgilangan uchrashuvim bor.", kind: "same", note: "«Va’da» bilan ildizi bir" },
  { ar: "دَوَاءٌ", uz: "dori", root: "د و ي", ex: "خُذِ الدَّوَاءَ بَعْدَ الأَكْلِ.", exuz: "Dorini ovqatdan keyin iching.", kind: "same", note: "«Davo» shu so‘z" },
  { ar: "عِلَاجٌ", uz: "davolash", root: "ع ل ج", ex: "العِلَاجُ يَسْتَغْرِقُ شَهْرًا.", exuz: "Davolash bir oy oladi.", kind: "same", note: "«Iloj» — chora. Arabchada tibbiy davolash" },
  { ar: "مُسْتَقْبَلٌ", uz: "kelajak", root: "ق ب ل", ex: "أُفَكِّرُ فِي مُسْتَقْبَلِ أَوْلَادِي.", exuz: "Farzandlarimning kelajagi haqida o‘ylayman.", kind: "same", note: "«Istiqbol» shu ildizdan" },
  { ar: "ثَقَافَةٌ", uz: "madaniyat", root: "ث ق ف", ex: "أُحِبُّ التَّعَرُّفَ إِلَى ثَقَافَاتٍ أُخْرَى.", exuz: "Boshqa madaniyatlar bilan tanishishni yoqtiraman.", note: "مُثَقَّف — «ziyoli»" },
  { ar: "عَادَةٌ", uz: "odat", root: "ع و د", ex: "القِرَاءَةُ عَادَةٌ جَمِيلَةٌ.", exuz: "Kitob o‘qish — go‘zal odat.", kind: "same", note: "عَادَةً — «odatda» (ravish)" },
  { ar: "بَحْثٌ", uz: "tadqiqot; izlash", root: "ب ح ث", ex: "نَشَرَ العَالِمُ بَحْثًا جَدِيدًا.", exuz: "Olim yangi tadqiqot e’lon qildi.", kind: "false", note: "O‘zbekcha «bahs» (tortishuv) emas. Bahs — نِقَاش، جِدَال" },
  { ar: "نِقَاشٌ", uz: "muhokama, bahs", root: "ن ق ش", ex: "دَارَ نِقَاشٌ طَوِيلٌ.", exuz: "Uzoq muhokama bo‘ldi.", note: "Fe’li: نَاقَشَ — «muhokama qildi»" },
  { ar: "حَاجَةٌ", uz: "ehtiyoj", root: "ح و ج", ex: "الحَاجَةُ أُمُّ الِاخْتِرَاعِ.", exuz: "Ehtiyoj — ixtiro onasi.", kind: "same", note: "«Hojat», «muhtoj», «ehtiyoj» shu ildizdan" },
  { ar: "اِحْتَاجَ إِلَى", uz: "muhtoj bo‘ldi, kerak bo‘ldi", root: "ح و ج", ex: "نَحْتَاجُ إِلَى وَقْتٍ أَطْوَلَ.", exuz: "Bizga ko‘proq vaqt kerak.", kind: "same", note: "Predlogi — إلى. Yozishda ko‘p unutiladi" },
  { ar: "لِذَلِكَ", uz: "shuning uchun", root: "ذ ل ك", ex: "كَانَ مَرِيضًا، لِذَلِكَ لَمْ يَحْضُرْ.", exuz: "U kasal edi, shuning uchun kelmadi.", note: "Bog‘lovchi: sabab oldin, natija keyin" },
  { ar: "وَمَعَ ذَلِكَ", uz: "shunga qaramay", root: "ذ ل ك", ex: "الطَّرِيقُ طَوِيلٌ، وَمَعَ ذَلِكَ سَأَذْهَبُ.", exuz: "Yo‘l uzoq, shunga qaramay boraman.", note: "Maqolada qarama-qarshi fikrni bog‘laydi" },
  { ar: "بَيْنَمَا", uz: "...ayotganda; holbuki", root: "ب ي ن", ex: "يُحِبُّ المَدِينَةَ بَيْنَمَا أُحِبُّ القَرْيَةَ.", exuz: "U shaharni yoqtiradi, men esa qishloqni.", note: "Ikki narsani qiyoslashda foydali" },
  { ar: "فِي رَأْيِي", uz: "menimcha", root: "ر أ ي", ex: "فِي رَأْيِي، الكِتَابُ أَفْضَلُ مِنَ الفِيلْمِ.", exuz: "Menimcha, kitob filmdan yaxshiroq.", kind: "same", note: "«Ra’y» — fikr" },
  { ar: "لَا سِيَّمَا", uz: "ayniqsa", root: "س و ي", ex: "أُحِبُّ الفَاكِهَةَ وَلَا سِيَّمَا التَّمْرَ.", exuz: "Mevani, ayniqsa xurmoni yaxshi ko‘raman.", note: "B2–C1 darajasidagi yozma ibora" },
  { ar: "أَثَّرَ فِي", uz: "ta’sir qildi", root: "أ ث ر", ex: "أَثَّرَ الكِتَابُ فِيَّ كَثِيرًا.", exuz: "Kitob menga juda ta’sir qildi.", kind: "same", note: "«Ta’sir», «asar» shu ildizdan" },
  { ar: "سَاهَمَ فِي", uz: "hissa qo‘shdi", root: "س ه م", ex: "سَاهَمَ الشَّبَابُ فِي تَنْظِيفِ الحَيِّ.", exuz: "Yoshlar mahallani tozalashga hissa qo‘shdi.", note: "سَهْم — «ulush, o‘q»" },

  // Umumiy so‘zlar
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

const WRITING = [
  { title: "Siyrat to‘garagi", theme: "islom",
    mail: "إلى أهل الحي الكرام، السلام عليكم ورحمة الله. نود أن نفتح في مكتبة المسجد حلقة أسبوعية للشباب في السيرة النبوية وحياة الصحابة. لم نقرر بعد هل تكون الحلقة مساء الجمعة أم صباح الأحد. نرجو أن تكتبوا إلينا برأيكم في هذه الفكرة، وبالوقت الذي يناسبكم، وبالموضوعات التي تحبون أن نبدأ بها. وجزاكم الله خيرًا، إدارة المسجد",
    tasks: [
      { id: "sira1", title: "Do‘stingizga xat", level: "B1", min: 40, max: 60, target: "50 so‘z atrofida",
        ask: "Do‘stingizga to‘garak haqida yozing: bu xabardan nimani his qildingiz va uni birga borishga qanday ko‘ndirasiz?",
        phrases: [["السلام عليكم يا ...", "Assalomu alaykum, ..."], ["هل سمعت عن الحلقة الجديدة؟", "Yangi to‘garak haqida eshitdingmi?"], ["فرحت كثيرًا لأن ...", "Juda quvondim, chunki ..."], ["ما رأيك أن نذهب معًا؟", "Birga borsak-chi?"], ["في أمان الله", "Allohning panohida bo‘l"]],
        check: ["Salom va xayrlashuv bor", "His-tuyg‘u va taklif aytilgan", "Ohang do‘stona, rasmiy iboralar yo‘q"] },
      { id: "sira2", title: "Masjid ma’muriyatiga xat", level: "B2", min: 120, max: 150, target: "120–150 so‘z",
        ask: "Ma’muriyatga rasmiy xat yozing. Uchala bandga javob bering: g‘oya haqidagi fikringiz, qulay vaqt, qaysi mavzulardan boshlash kerak.",
        phrases: [["إلى إدارة المسجد المحترمة،", "Hurmatli masjid ma’muriyatiga,"], ["قرأت رسالتكم باهتمام", "Xatingizni qiziqish bilan o‘qidim"], ["يناسبني مساء الجمعة لأن ...", "Menga juma oqshomi qulay, chunki ..."], ["أقترح أن نبدأ بـ ...", "...dan boshlashni taklif qilaman"], ["جزاكم الله خيرًا على جهودكم", "Sa’y-harakatlaringiz uchun Alloh sizlarni yaxshilik bilan mukofotlasin"]],
        check: ["Xatdagi 3 bandning hammasiga javob bor", "Har bir fikr sabab bilan asoslangan", "Ohang boshidan oxirigacha rasmiy", "Bog‘lovchilar bor: لأن، لذلك، كما أن"] },
      { id: "sira3", title: "Blog uchun maqola", level: "C1", min: 180, max: 200, target: "180–200 so‘z",
        ask: "Onlayn nashr uchun maqola yozing: «كيف تفيدنا قصص الصحابة في حياتنا اليوم؟» Kamida ikki sahoba misolini keltiring va har biridan bugungi hayotga xulosa chiqaring.",
        phrases: [["في سيرة ... درس مهم", "... siyratida muhim saboq bor"], ["نتعلم من هذه القصة أن ...", "Bu qissadan shuni o‘rganamizki, ..."], ["قد يقول قائل إن ...", "Kimdir ... deyishi mumkin"], ["ومع ذلك", "Shunga qaramay"], ["ما أحوجنا اليوم إلى ...", "Bugun ...ga naqadar muhtojmiz"], ["خلاصة القول", "Xulosa qilib aytganda"]],
        check: ["Sarlavha va kirishda mavzu aniq", "Ikki misol bor va ular ishonchli manbadan", "Har misoldan bugungi hayotga xulosa chiqarilgan", "Xulosa bor", "Bir xil so‘z va gap qolipi takrorlanmagan"] }
    ] },
  { title: "Ramazondagi xayriya", theme: "islom",
    mail: "إخواننا وأخواتنا في الحي، السلام عليكم. كنا في كل رمضان نوزع سلال الطعام على الأسر المحتاجة. ونفكر هذا العام في إقامة إفطار جماعي كل يوم سبت بدلًا من السلال، حتى يتعارف الجيران. لكننا نحتاج إلى متطوعين وإلى مكان مناسب. نرجو أن تكتبوا إلينا: أي الطريقتين أفضل في رأيكم؟ وكيف يمكنكم أن تساعدوا؟ وما المكان الذي تقترحونه؟ تقبل الله منا ومنكم، لجنة الحي",
    tasks: [
      { id: "iftor1", title: "Do‘stingizga xat", level: "B1", min: 40, max: 60, target: "50 so‘z atrofida",
        ask: "Do‘stingizga jamoaviy iftor rejasi haqida yozing: fikringiz qanday va siz nima qilmoqchisiz?",
        phrases: [["السلام عليكم يا ...", "Assalomu alaykum, ..."], ["عندي خبر جميل", "Yaxshi yangilik bor"], ["أعجبتني الفكرة لأن ...", "Bu fikr menga yoqdi, chunki ..."], ["سأساعد في ...", "...da yordam beraman"], ["رمضان كريم", "Ramazon muborak"]],
        check: ["Salom va xayrlashuv bor", "Fikr va reja aytilgan", "Ohang do‘stona, rasmiy iboralar yo‘q"] },
      { id: "iftor2", title: "Mahalla qo‘mitasiga xat", level: "B2", min: 120, max: 150, target: "120–150 so‘z",
        ask: "Qo‘mitaga rasmiy xat yozing. Uchala savolga javob bering: qaysi usul yaxshiroq, qanday yordam bera olasiz, qaysi joyni taklif qilasiz.",
        phrases: [["إلى لجنة الحي المحترمة،", "Hurmatli mahalla qo‘mitasiga,"], ["أرى أن الإفطار الجماعي أفضل لأن ...", "Menimcha, jamoaviy iftor yaxshiroq, chunki ..."], ["لكن بعض الأسر قد ...", "Lekin ba’zi oilalar ... mumkin"], ["يسرني أن أتطوع في ...", "...da ko‘ngilli bo‘lishdan xursandman"], ["وتفضلوا بقبول فائق الاحترام", "Chuqur hurmat bilan"]],
        check: ["3 savolning hammasiga javob bor", "Ikki usul sabab bilan qiyoslangan", "Ohang boshidan oxirigacha rasmiy", "Bog‘lovchilar bor: لأن، بينما، لذلك"] },
      { id: "iftor3", title: "Blog uchun maqola", level: "C1", min: 180, max: 200, target: "180–200 so‘z",
        ask: "Onlayn nashr uchun maqola yozing: «هل تكفي الصدقة وحدها لحل مشكلة الفقر؟» Ikki tomonni ko‘rsating, o‘z fikringizni misollar bilan asoslang.",
        phrases: [["لا أحد ينكر أن ...", "Hech kim inkor qilmaydiki, ..."], ["من ناحية ... ومن ناحية أخرى ...", "Bir tomondan ... ikkinchi tomondan ..."], ["توفير فرص العمل", "ish o‘rinlari yaratish"], ["التكافل الاجتماعي", "ijtimoiy hamjihatlik"], ["في رأيي", "Menimcha"], ["خلاصة القول", "Xulosa qilib aytganda"]],
        check: ["Sarlavha va kirishda mavzu aniq", "Ikki tomon ham misol bilan yoritilgan", "O‘z pozitsiyam aniq aytilgan", "Xulosa bor", "Bir xil so‘z va gap qolipi takrorlanmagan"] }
    ] },
  { title: "Hayit bayrami", theme: "islom",
    mail: "أعزاءنا الطلاب، يقترب عيد الفطر المبارك، ونريد أن ننظم احتفالًا في المركز في اليوم الثاني من العيد. نفكر في مسابقة عن حياة الصحابة، ومعرض للخط العربي، ومائدة يحضر كل طالب إليها طبقًا من بيته. لكن الوقت لا يكفي إلا لنشاطين. نرجو أن تكتبوا إلينا: أي نشاطين تختارون؟ ومن تدعون معكم؟ وكيف نجعل الأطفال يشاركون؟ كل عام وأنتم بخير، مركز اللغة العربية",
    tasks: [
      { id: "hayit1", title: "Do‘stingizga xat", level: "B1", min: 40, max: 60, target: "50 so‘z atrofida",
        ask: "Do‘stingizni bayram tadbiriga taklif qiling: qachon, nima bo‘ladi va nega kelishi kerak?",
        phrases: [["كل عام وأنت بخير", "Bayraming muborak"], ["أدعوك إلى ...", "Seni ...ga taklif qilaman"], ["في اليوم الثاني من العيد", "hayitning ikkinchi kuni"], ["سيكون هناك ...", "U yerda ... bo‘ladi"], ["أنتظر ردك", "Javobingni kutaman"]],
        check: ["Tabrik va xayrlashuv bor", "Vaqt va dastur aytilgan", "Ohang do‘stona, rasmiy iboralar yo‘q"] },
      { id: "hayit2", title: "Markaz rahbariyatiga xat", level: "B2", min: 120, max: 150, target: "120–150 so‘z",
        ask: "Markazga rasmiy xat yozing. Uchala savolga javob bering: qaysi ikki tadbir, kimlarni taklif qilasiz, bolalarni qanday jalb qilish mumkin.",
        phrases: [["إلى إدارة المركز المحترمة،", "Hurmatli markaz rahbariyatiga,"], ["أختار المسابقة والمعرض لأن ...", "Musobaqa va ko‘rgazmani tanlayman, chunki ..."], ["أما الأطفال فيمكنهم أن ...", "Bolalar esa ...lari mumkin"], ["أقترح أيضًا أن ...", "Shuningdek, ...ni taklif qilaman"], ["وتفضلوا بقبول فائق الاحترام", "Chuqur hurmat bilan"]],
        check: ["3 savolning hammasiga javob bor", "Tanlov sabab bilan asoslangan", "Ohang boshidan oxirigacha rasmiy", "Bog‘lovchilar bor: لأن، أما، كما أن"] },
      { id: "hayit3", title: "Blog uchun maqola", level: "C1", min: 180, max: 200, target: "180–200 so‘z",
        ask: "Onlayn nashr uchun maqola yozing: «هل غيرت وسائل التواصل طريقة احتفالنا بالعيد؟» Ikki tomonni ko‘rsating, o‘z fikringizni misollar bilan asoslang.",
        phrases: [["كان الناس في الماضي ...", "Ilgari odamlar ..."], ["أما اليوم فقد أصبح ...", "Bugun esa ... bo‘lib qoldi"], ["صلة الرحم", "qarindoshlik rishtasini bog‘lash"], ["لا تغني الرسالة عن الزيارة", "Xabar ziyorat o‘rnini bosmaydi"], ["ومع ذلك", "Shunga qaramay"], ["خلاصة القول", "Xulosa qilib aytganda"]],
        check: ["Sarlavha va kirishda mavzu aniq", "O‘tmish va bugun misol bilan qiyoslangan", "O‘z pozitsiyam aniq aytilgan", "Xulosa bor", "Bir xil so‘z va gap qolipi takrorlanmagan"] }
    ] },
  { title: "Kutubxona ta’miri",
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
    ] }
];

// prep and answer times in seconds
const SPEAKING = [
  { title: "Sahobalardan o‘rnak", theme: "islom", steps: [
    { part: "1.1", level: "A1–A2", q: ["صف لي مسجدًا قريبًا من بيتك."], answer: 30, tip: "Joyi, kattaligi, u yerda nima qilishingiz. 3–4 gap yetadi." },
    { part: "1.1", level: "A1–A2", q: ["ماذا تفعل عادة يوم الجمعة؟"], answer: 30, tip: "Tartib bilan ayting: أولًا ... ثم ... بعد ذلك ..." },
    { part: "1.1", level: "A1–A2", q: ["من الصحابي الذي تحب قصته؟ ولماذا؟"], answer: 30, tip: "لماذا ga ham javob bering: لأنه كان ..." },
    { part: "1.2", level: "B1", q: ["ماذا ترى في هاتين الصورتين؟"], answer: 45, pics: "learn", tip: "Sanab chiqmang: umumiy tomoni va farqini ayting." },
    { part: "1.2", level: "B1", q: ["ماذا يتعلم الناس في كل من هذين المكانين؟"], answer: 30, pics: "learn", tip: "Qiyoslang: في الأول ... أما في الثاني ف..." },
    { part: "1.2", level: "B1", q: ["لماذا يفضل بعض الناس أن يتعلموا مع جماعة؟"], answer: 30, pics: "learn", tip: "Boshqalarning fikrini ayting: يرى بعض الناس أن ..." },
    { part: "2", level: "B2", q: ["حدثني عن قصة صحابي أو صحابية أثرت فيك.", "ما الخلق الذي تعلمته من هذه القصة؟", "كيف نعرّف الأطفال بقصص الصحابة؟"], prep: 60, answer: 120, tip: "Har savolga taxminan 40 soniya. Faqat ishonchingiz komil bo‘lgan voqeani ayting." },
    { part: "3", level: "C1", q: ["ينبغي أن يتعلم الأطفال السيرة من القصص المصورة لا من الكتب."], prep: 60, answer: 120,
      pro: ["جذب انتباه الطفل", "سهولة التذكر", "لغة بسيطة"], con: ["حذف تفاصيل مهمة", "ضعف عادة القراءة", "أخطاء في بعض القصص المصورة"],
      tip: "Har tomondan 2 tadan band, oxirida qisqa xulosa. Faqat bir tomonni himoya qilmang." }
  ] },
  { title: "Ramazon va hayit", theme: "islom", steps: [
    { part: "1.1", level: "A1–A2", q: ["ماذا تأكل عادة عند الإفطار في رمضان؟"], answer: 30, tip: "Taom nomlari + nega aynan shu. 3–4 gap yetadi." },
    { part: "1.1", level: "A1–A2", q: ["كيف تقضي يوم العيد مع أسرتك؟"], answer: 30, tip: "Tartib bilan ayting: في الصباح ... ثم ..." },
    { part: "1.1", level: "A1–A2", q: ["ما الهدية التي تحب أن تقدمها في العيد؟ ولماذا؟"], answer: 30, tip: "لماذا ga ham javob bering: لأن ..." },
    { part: "1.2", level: "B1", q: ["ماذا ترى في هاتين الصورتين؟"], answer: 45, pics: "eid", tip: "Sanab chiqmang: umumiy tomoni va farqini ayting." },
    { part: "1.2", level: "B1", q: ["كيف يختلف يوم العيد عن أيام رمضان؟"], answer: 30, pics: "eid", tip: "Ikki farq va har biriga misol: في رمضان ... بينما في العيد ..." },
    { part: "1.2", level: "B1", q: ["لماذا يحب الناس الإفطار مع الآخرين؟"], answer: 30, pics: "eid", tip: "Ikki sabab ayting: أولًا ... وثانيًا ..." },
    { part: "2", level: "B2", q: ["حدثني عن يوم من رمضان لا تنساه.", "ماذا تعلمت من الصوم؟", "كيف يمكننا أن نساعد المحتاجين طوال السنة؟"], prep: 60, answer: 120, tip: "Har savolga taxminan 40 soniya. Tayyorgarlikda faqat kalit so‘zlar yozing." },
    { part: "3", level: "C1", q: ["من الأفضل أن نتبرع للمحتاجين بالمال لا بالطعام."], prep: 60, answer: 120,
      pro: ["المحتاج أعرف بحاجته", "سهولة الإرسال", "حفظ كرامة المحتاج"], con: ["قد ينفق المال في غير الضروري", "الطعام يسد الحاجة فورًا", "إعداد الطعام يجمع المتطوعين"],
      tip: "Har tomondan 2 tadan band, oxirida qisqa xulosa. Faqat bir tomonni himoya qilmang." }
  ] },
  { title: "Shahar va qishloq", steps: [
    { part: "1.1", level: "A1–A2", q: ["صف لي البيت الذي تعيش فيه."], answer: 30, tip: "Javob + sabab + misol. 3–4 gap yetadi." },
    { part: "1.1", level: "A1–A2", q: ["ماذا تفعل عادة بعد الدراسة أو العمل؟"], answer: 30, tip: "Bir so‘z bilan javob bermang." },
    { part: "1.1", level: "A1–A2", q: ["ما الطعام الذي تحبه؟ ولماذا؟"], answer: 30, tip: "لماذا ga ham javob bering: لأن ..." },
    { part: "1.2", level: "B1", q: ["ماذا ترى في هاتين الصورتين؟"], answer: 45, pics: "city", tip: "Sanab chiqmang: umumiy tomoni va farqini ayting." },
    { part: "1.2", level: "B1", q: ["ما فوائد العيش في القرية؟"], answer: 30, pics: "city", tip: "Ikki foyda va har biriga sabab." },
    { part: "1.2", level: "B1", q: ["لماذا يفضل بعض الناس العيش في المدينة؟"], answer: 30, pics: "city", tip: "Boshqalarning fikrini ayting: يرى بعض الناس أن ..." },
    { part: "2", level: "B2", q: ["حدثني عن شيء صعب تعلمته.", "كيف غيرتك هذه التجربة؟", "ما الذي يساعد الناس على تعلم الأشياء الصعبة؟"], prep: 60, answer: 120, tip: "Har savolga taxminan 40 soniya. Tayyorgarlikda faqat kalit so‘zlar yozing." },
    { part: "3", level: "C1", q: ["ينبغي أن يعمل الموظفون من المنزل."], prep: 60, answer: 120,
      pro: ["توفير وقت الطريق", "مرونة في تنظيم اليوم", "تكاليف أقل"], con: ["ضعف التواصل بين الزملاء", "صعوبة الفصل بين العمل والراحة", "بعض الأعمال لا يمكن أداؤها من المنزل"],
      tip: "Har tomondan 2 tadan band, oxirida qisqa xulosa. Faqat bir tomonni himoya qilmang." }
  ] }
];
