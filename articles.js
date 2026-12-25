// Articles for calm reading (#/articles). Same shape as the reading sets in data.js, but the text comes in paragraphs:
// ar: Arabic title, about: one Uzbek line for the list, paras: [Arabic with harakat, Uzbek translation].
// Recordings: audio/<id>-<paragraph>.mp3, made by make-audio.py.
const ARTICLES = [
{ id: "a1", level: "B1", theme: "islom", title: "Birinchi masjid va maktab", ar: "المَسْجِدُ الَّذِي صَارَ مَدْرَسَةً", about: "Madinadagi masjid qanday qurilgan va unda nima o‘rganishgan",
  src: "Yer va g‘isht tashish: Sahihi Buxoriy, 3906. Qurilish ashyolari: Buxoriy, 446. Suffa ahli: Buxoriy, 6452",
  paras: [
    ["حِينَ وَصَلَ النَّبِيُّ ﷺ إِلَى المَدِينَةِ، كَانَ بِنَاءُ المَسْجِدِ مِنْ أَوَّلِ أَعْمَالِهِ. كَانَتِ الأَرْضُ لِغُلَامَيْنِ يَتِيمَيْنِ، فَأَرَادَا أَنْ يُقَدِّمَاهَا هَدِيَّةً، لَكِنَّ النَّبِيَّ ﷺ لَمْ يَقْبَلْ ذَلِكَ، وَاشْتَرَاهَا مِنْهُمَا.",
     "Payg‘ambar ﷺ Madinaga yetib kelganlarida, masjid qurish ilk ishlaridan biri bo‘ldi. Yer ikki yetim bolaniki edi. Ular yerni hadya qilmoqchi bo‘lishdi, lekin Payg‘ambar ﷺ buni qabul qilmadilar va yerni ulardan sotib oldilar."],
    ["كَانَ البِنَاءُ بَسِيطًا جِدًّا. كَانَتِ الجُدْرَانُ مِنَ اللَّبِنِ، وَالأَعْمِدَةُ مِنْ جُذُوعِ النَّخْلِ، وَالسَّقْفُ مِنْ جَرِيدِهِ. وَحَمَلَ النَّبِيُّ ﷺ اللَّبِنَ مَعَ أَصْحَابِهِ بِنَفْسِهِ.",
     "Bino juda oddiy edi. Devorlari xom g‘ishtdan, ustunlari xurmo tanasidan, tomi xurmo shoxlaridan edi. Payg‘ambar ﷺ sahobalari bilan birga g‘ishtni o‘zlari ham tashidilar."],
    ["لَمْ يَكُنِ المَسْجِدُ مَكَانًا لِلصَّلَاةِ فَقَطْ. هُنَاكَ تَعَلَّمَ النَّاسُ القُرْآنَ، وَسَأَلُوا عَنْ أُمُورِ دِينِهِمْ، وَاسْتَقْبَلُوا الضُّيُوفَ وَالوُفُودَ.",
     "Masjid faqat namoz o‘qiladigan joy emas edi. U yerda odamlar Qur’on o‘rgandilar, din ishlari haqida so‘radilar, mehmonlar va elchilarni kutib oldilar."],
    ["وَفِي جَانِبٍ مِنَ المَسْجِدِ كَانَ مَكَانٌ لَهُ سَقْفٌ يُسَمَّى الصُّفَّةَ. عَاشَ فِيهِ فُقَرَاءُ لَا بُيُوتَ لَهُمْ، وَكَانَ كَثِيرٌ مِنْهُمْ يَطْلُبُونَ العِلْمَ. وَمِنْ أَشْهَرِهِمْ أَبُو هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ.",
     "Masjidning bir chetida Suffa deb ataladigan tomli joy bor edi. Unda uyi yo‘q kambag‘allar yashagan, ularning ko‘pi ilm o‘rganar edi. Eng mashhurlaridan biri — Abu Hurayra roziyallohu anhu."],
    ["وَهَكَذَا نَرَى أَنَّ قِيمَةَ المَدْرَسَةِ لَيْسَتْ فِي جُدْرَانِهَا الجَمِيلَةِ، بَلْ فِي العِلْمِ الَّذِي يَخْرُجُ مِنْهَا.",
     "Shunday qilib, maktabning qadri chiroyli devorlarida emas, undan chiqadigan ilmda ekanini ko‘ramiz."]
  ],
  gloss: { "بناء": ["qurish, bino", "ب ن ي"], "لغلامين": ["ikki bolaniki", "غ ل م"], "يتيمين": ["ikki yetim", "ي ت م"], "يقدماها": ["uni taqdim etishlari (ikkisi)", "ق د م"], "هدية": ["hadya, sovg‘a", "ه د ي"], "يقبل": ["qabul qiladi", "ق ب ل"], "بسيطا": ["oddiy", "ب س ط"], "الجدران": ["devorlar", "ج د ر"], "اللبن": ["xom g‘isht (labin)", "ل ب ن"], "والأعمدة": ["va ustunlar", "ع م د"], "جذوع": ["daraxt tanalari", "ج ذ ع"], "والسقف": ["va tom, shift", "س ق ف"], "جريده": ["uning shoxlari (xurmo)", "ج ر د"], "أمور": ["ishlar, masalalar", "أ م ر"], "واستقبلوا": ["va kutib oldilar", "ق ب ل"], "والوفود": ["va elchilar, vakillar", "و ف د"], "جانب": ["chet, tomon", "ج ن ب"], "يسمى": ["ataladi", "س م و"], "يطلبون": ["izlaydilar, talab qiladilar", "ط ل ب"], "قيمة": ["qiymat, qadr", "ق و م"] },
  questions: [
    { id: "a1a", q: "كيف حصل النبي ﷺ على أرض المسجد؟", o: ["قبلها هدية", "ورثها عن أهله", "أخذها من تاجر", "اشتراها من صاحبيها"], a: 3,
      why: ["Bolalar hadya qilmoqchi bo‘lgan, lekin لم يقبل ذلك.", "Meros haqida gap yo‘q.", "Savdogar tilga olinmagan, yer ikki yetimniki edi.", "To‘g‘ri. واشتراها منهما. منهما — «o‘sha ikkisidan»."] },
    { id: "a1b", q: "مم صنع سقف المسجد؟", o: ["من الحجر", "من جريد النخل", "من اللبن", "من الجلد"], a: 1,
      why: ["Tosh aytilmagan.", "To‘g‘ri. والسقف من جريده. Oxiridagi ه — النخل ga qaytadi.", "Xom g‘ishtdan devorlar qurilgan.", "Teri aytilmagan."] },
    { id: "a1c", q: "ما الفكرة الأساسية في النص؟", o: ["العلم أهم من جمال البناء", "البناء الكبير يحتاج إلى مال كثير", "المسجد للصلاة وحدها", "كان الفقراء يبنون البيوت"], a: 0,
      why: ["To‘g‘ri. Oxirgi abzas: قيمة المدرسة ليست في جدرانها, بل في العلم.", "Matn aksincha, oddiy bino haqida.", "Matn buni rad etadi: لم يكن مكانًا للصلاة فقط.", "Suffa ahli haqida bunday deyilmagan."] }
  ] },
{ id: "a2", level: "B1", title: "Bir piyola choy", ar: "كُوبُ شَايٍ", about: "O‘zbek choyi, arab qahvasi va kulgili bir voqea", src: "Mashq uchun tuzilgan hikoya",
  paras: [
    ["فِي أُوزْبَكِسْتَانَ يَبْدَأُ كُلُّ شَيْءٍ بِكُوبٍ مِنَ الشَّايِ. إِذَا دَخَلَ ضَيْفٌ بَيْتَكَ، فَلَا تَسْأَلْهُ: هَلْ تُرِيدُ الشَّايَ؟ بَلْ ضَعِ الإِبْرِيقَ عَلَى المَائِدَةِ فَوْرًا.",
     "O‘zbekistonda hamma narsa bir piyola choydan boshlanadi. Uyingizga mehmon kirsa, undan «Choy ichasizmi?» deb so‘ramang, choynakni darhol dasturxonga qo‘ying."],
    ["يَصُبُّ صَاحِبُ البَيْتِ الشَّايَ فِي الكُوبِ ثُمَّ يُعِيدُهُ إِلَى الإِبْرِيقِ ثَلَاثَ مَرَّاتٍ، حَتَّى يُصْبِحَ طَعْمُهُ أَفْضَلَ. وَلَا يَمْلَأُ الكُوبَ إِلَى آخِرِهِ، لِأَنَّ الشَّايَ القَلِيلَ مَعْنَاهُ: اِبْقَ مَعَنَا، سَنَصُبُّ لَكَ مَرَّةً أُخْرَى.",
     "Uy egasi choyni piyolaga quyib, uch marta choynakka qaytaradi, shunda ta’mi yaxshiroq bo‘ladi. Piyolani to‘ldirmaydi, chunki oz choyning ma’nosi: «Biz bilan qoling, sizga yana quyamiz»."],
    ["أَمَّا فِي الخَلِيجِ وَالأُرْدُنِّ فَالقَهْوَةُ هِيَ رَمْزُ الضِّيَافَةِ. تُقَدَّمُ فِي فِنْجَانٍ صَغِيرٍ، وَفِيهَا الهَيْلُ. وَإِذَا اكْتَفَى الضَّيْفُ هَزَّ الفِنْجَانَ قَلِيلًا، فَيَعْرِفُ المُضِيفُ أَنَّهُ لَا يُرِيدُ المَزِيدَ.",
     "Fors ko‘rfazi mamlakatlari va Iordaniyada esa mehmondo‘stlik ramzi — qahva. U kichik finjonda, hil solib beriladi. Mehmonga yetarli bo‘lsa, finjonni sal silkitadi, mezbon uning boshqa istamasligini biladi."],
    ["زُرْتُ صَدِيقِي أَحْمَدَ فِي عَمَّانَ أَوَّلَ مَرَّةٍ، وَلَمْ أَكُنْ أَعْرِفُ هَذِهِ العَادَةَ. شَرِبْتُ الفِنْجَانَ الأَوَّلَ وَالثَّانِيَ وَالثَّالِثَ، وَظَلَّ وَالِدُهُ يَصُبُّ لِي. ثُمَّ هَمَسَ أَحْمَدُ ضَاحِكًا: هُزَّ الفِنْجَانَ!",
     "Ammonda do‘stim Ahmadnikiga birinchi marta borganimda bu odatni bilmasdim. Birinchi, ikkinchi, uchinchi finjonni ichdim, otasi esa quyaverdi. Shunda Ahmad kulib shivirladi: «Finjonni silkit!»"],
    ["تَخْتَلِفُ العَادَاتُ، لَكِنَّ المَعْنَى وَاحِدٌ: أَهْلًا بِكَ فِي بَيْتِنَا.",
     "Odatlar har xil, ammo ma’no bitta: uyimizga xush kelibsiz."]
  ],
  gloss: { "الإبريق": ["choynak", "ب ر ق"], "المائدة": ["dasturxon, stol", "م ي د"], "فورا": ["darhol", "ف و ر"], "يصب": ["quyadi", "ص ب ب"], "يعيده": ["uni qaytaradi", "ع و د"], "طعمه": ["uning ta’mi", "ط ع م"], "يملأ": ["to‘ldiradi", "م ل أ"], "ابق": ["qoling (buyruq)", "ب ق ي"], "الخليج": ["ko‘rfaz (Fors ko‘rfazi mamlakatlari)", "خ ل ج"], "رمز": ["ramz", "ر م ز"], "الضيافة": ["mehmondo‘stlik", "ض ي ف"], "تقدم": ["taqdim etiladi, beriladi", "ق د م"], "الهيل": ["hil (ziravor)", "ه ي ل"], "اكتفى": ["yetarli deb bildi, to‘ydi", "ك ف ي"], "هز": ["silkitdi; silkit", "ه ز ز"], "المضيف": ["mezbon", "ض ي ف"], "المزيد": ["yana, ko‘proq", "ز ي د"], "وظل": ["va davom etdi", "ظ ل ل"], "همس": ["shivirladi", "ه م س"], "تختلف": ["farq qiladi", "خ ل ف"] },
  questions: [
    { id: "a2a", q: "لماذا لا يملأ صاحب البيت الكوب؟", o: ["لأن الشاي غال", "ليبقى الضيف وقتًا أطول", "لأن الكوب ساخن", "ليذهب الضيف بسرعة"], a: 1,
      why: ["Narx haqida gap yo‘q.", "To‘g‘ri. ابق معنا، سنصب لك مرة أخرى.", "Issiqligi aytilmagan.", "Ma’nosi teskari: mehmonni qolishga undaydi."] },
    { id: "a2b", q: "ماذا يعني هز الفنجان؟", o: ["القهوة باردة", "أريد السكر", "شكرًا، يكفيني", "أريد فنجانًا آخر"], a: 2,
      why: ["Sovuqligi aytilmagan.", "Shakar aytilmagan.", "To‘g‘ri. لا يريد المزيد = «boshqa istamaydi».", "Aynan teskarisi. Silkitilmasa, yana quyiladi."] },
    { id: "a2c", q: "لماذا شرب الكاتب ثلاثة فناجين؟", o: ["لم يعرف العادة", "كان عطشان", "طلب منه أحمد ذلك", "أحب القهوة كثيرًا"], a: 0,
      why: ["To‘g‘ri. لم أكن أعرف هذه العادة.", "Chanqagani aytilmagan.", "Ahmad aksincha, to‘xtatish yo‘lini aytdi.", "Yoqqani aytilmagan."] }
  ] },
{ id: "a3", level: "B1", theme: "islom", title: "Bitta hadis uchun bir oylik yo‘l", ar: "مَسِيرَةُ شَهْرٍ مِنْ أَجْلِ حَدِيثٍ", about: "Jobir ibn Abdulloh Shomga nega yo‘l olgan",
  src: "Buxoriy, «al-Adab al-mufrad», 970. Sahihi Buxoriyning «Ilm» kitobida ham qisqa eslatilgan",
  paras: [
    ["كَانَ جَابِرُ بْنُ عَبْدِ اللهِ رَضِيَ اللهُ عَنْهُمَا مِنْ أَكْثَرِ الصَّحَابَةِ رِوَايَةً لِلْحَدِيثِ. وَذَاتَ يَوْمٍ بَلَغَهُ أَنَّ رَجُلًا فِي الشَّامِ عِنْدَهُ حَدِيثٌ سَمِعَهُ مِنَ النَّبِيِّ ﷺ، وَلَمْ يَكُنْ جَابِرٌ قَدْ سَمِعَهُ.",
     "Jobir ibn Abdulloh roziyallohu anhumo eng ko‘p hadis rivoyat qilgan sahobalardan edi. Bir kuni unga Shomda bir kishi Payg‘ambardan ﷺ eshitgan hadisni bilishi haqida xabar yetdi. Jobir bu hadisni eshitmagan edi."],
    ["لَمْ يَنْتَظِرْ جَابِرٌ طَوِيلًا. اِشْتَرَى بَعِيرًا، وَشَدَّ عَلَيْهِ رَحْلَهُ، وَسَافَرَ شَهْرًا كَامِلًا حَتَّى وَصَلَ إِلَى الشَّامِ.",
     "Jobir uzoq kutmadi. Tuya sotib oldi, unga yukini bog‘ladi va Shomga yetguncha to‘liq bir oy yo‘l yurdi."],
    ["سَأَلَ عَنِ الرَّجُلِ، فَإِذَا هُوَ عَبْدُ اللهِ بْنُ أُنَيْسٍ رَضِيَ اللهُ عَنْهُ. قَالَ جَابِرٌ لِلْبَوَّابِ: قُلْ لَهُ: جَابِرٌ عَلَى البَابِ. فَخَرَجَ عَبْدُ اللهِ مُسْرِعًا وَعَانَقَهُ.",
     "U kishini so‘rab-surishtirdi, bu Abdulloh ibn Unays roziyallohu anhu ekan. Jobir eshik qorovuliga: «Unga ayt, Jobir eshik oldida», dedi. Abdulloh shoshilib chiqib, uni quchoqladi."],
    ["قَالَ جَابِرٌ: حَدِيثٌ بَلَغَنِي عَنْكَ، فَخَشِيتُ أَنْ أَمُوتَ أَوْ تَمُوتَ قَبْلَ أَنْ أَسْمَعَهُ. فَحَدَّثَهُ عَبْدُ اللهِ بِهِ.",
     "Jobir dedi: «Sendan bir hadis xabari yetdi, uni eshitmay turib men yoki sen o‘lib qolishimizdan qo‘rqdim». Shunda Abdulloh unga hadisni aytib berdi."],
    ["اليَوْمَ نَصِلُ إِلَى آلَافِ الكُتُبِ بِضَغْطَةٍ وَاحِدَةٍ، وَلَا نَحْتَاجُ إِلَى بَعِيرٍ وَلَا إِلَى سَفَرٍ. فَهَلْ عِنْدَنَا شَوْقُ جَابِرٍ إِلَى العِلْمِ؟",
     "Bugun bitta tugmani bosib minglab kitobga yetamiz, na tuya kerak, na safar. Ammo bizda Jobirdagi ilm ishtiyoqi bormi?"]
  ],
  gloss: { "رواية": ["rivoyat qilish", "ر و ي"], "بلغه": ["unga (xabar) yetdi", "ب ل غ"], "الشام": ["Shom (Suriya va atrofi)", "ش أ م"], "ينتظر": ["kutadi", "ن ظ ر"], "بعيرا": ["tuya", "ب ع ر"], "وشد": ["va bog‘ladi", "ش د د"], "رحله": ["uning yuki, egar-jabdug‘i", "ر ح ل"], "كاملا": ["to‘liq", "ك م ل"], "فإذا": ["qarasa, ma’lum bo‘lishicha", "إ ذ ا"], "للبواب": ["eshik qorovuliga", "ب و ب"], "مسرعا": ["shoshilib", "س ر ع"], "وعانقه": ["va uni quchoqladi", "ع ن ق"], "بلغني": ["menga (xabar) yetdi", "ب ل غ"], "فخشيت": ["shuning uchun qo‘rqdim", "خ ش ي"], "فحدثه": ["shunda unga aytib berdi", "ح د ث"], "آلاف": ["minglab", "أ ل ف"], "بضغطة": ["bir bosish bilan", "ض غ ط"], "شوق": ["ishtiyoq", "ش و ق"] },
  questions: [
    { id: "a3a", q: "لماذا سافر جابر إلى الشام؟", o: ["ليشتري بعيرًا", "ليسمع حديثًا واحدًا", "ليزور أهله", "ليعمل في التجارة"], a: 1,
      why: ["Tuyani yo‘lga chiqishdan oldin olgan.", "To‘g‘ri. بلغه أن رجلًا في الشام عنده حديث. Sarlavhada ham: من أجل حديث.", "Oilasi tilga olinmagan.", "Savdo aytilmagan."] },
    { id: "a3b", q: "مم خاف جابر؟", o: ["من طول الطريق", "من أن ينسى الحديث", "من الموت قبل سماع الحديث", "من رفض عبد الله لقاءه"], a: 2,
      why: ["Yo‘l uzoqligidan qo‘rqqani yo‘q.", "U hadisni hali eshitmagan edi.", "To‘g‘ri. خشيت أن أموت أو تموت قبل أن أسمعه.", "Abdulloh uni quchoqlab kutib oldi."] },
    { id: "a3c", q: "ما معنى «مسرعًا»؟", o: ["حزينًا", "ماشيًا ببطء", "متأخرًا", "بسرعة"], a: 3,
      why: ["Xafa — bu حزن ildizidan.", "بطء — sekinlik, aynan teskarisi.", "Kechikish — تأخر.", "To‘g‘ri. سرعة bilan bir ildiz. Bu yerda hol: «shoshilib chiqdi»."] }
  ] },
{ id: "a4", level: "B2", title: "Samarqand qog‘ozi", ar: "وَرَقُ سَمَرْقَنْدَ", about: "Kitoblarni arzonlashtirgan hunar qayerdan kelgan", src: "Talas voqeasi haqidagi rivoyat: Saoliba, «Latoif al-maorif». Unga shubha: J. Bloom, «Paper Before Print» (2001)",
  paras: [
    ["قَبْلَ أَنْ يَنْتَشِرَ الوَرَقُ، كَانَ النَّاسُ يَكْتُبُونَ عَلَى الجُلُودِ وَالبَرْدِيِّ. وَكَانَ الجِلْدُ غَالِيًا، فَقَدْ يَحْتَاجُ الكِتَابُ الكَبِيرُ إِلَى جُلُودِ قَطِيعٍ مِنَ الأَغْنَامِ. أَمَّا الصِّينِيُّونَ فَكَانُوا يَصْنَعُونَ الوَرَقَ مُنْذُ قُرُونٍ.",
     "Qog‘oz tarqalishidan oldin odamlar teri va papirusga yozishgan. Teri qimmat edi: katta bir kitobga bir suruv qo‘yning terisi ketishi mumkin edi. Xitoyliklar esa qog‘ozni asrlardan beri tayyorlar edilar."],
    ["تَرْوِي كُتُبُ التَّارِيخِ أَنَّ أَسْرَى صِينِيِّينَ وَصَلُوا إِلَى سَمَرْقَنْدَ بَعْدَ مَعْرَكَةِ طَلَاسَ عَامَ سَبْعِمِئَةٍ وَوَاحِدٍ وَخَمْسِينَ لِلْمِيلَادِ، فَعَلَّمُوا أَهْلَهَا هَذِهِ الصِّنَاعَةَ. وَيَشُكُّ بَعْضُ المُؤَرِّخِينَ المُعَاصِرِينَ فِي هَذِهِ القِصَّةِ، وَيَرَوْنَ أَنَّ الوَرَقَ عُرِفَ فِي المِنْطَقَةِ قَبْلَ ذَلِكَ عَنْ طَرِيقِ التِّجَارَةِ.",
     "Tarix kitoblarida aytilishicha, milodiy 751-yilgi Talas jangidan keyin Samarqandga xitoylik asirlar kelib, aholiga shu hunarni o‘rgatishgan. Ayrim zamonaviy tarixchilar bu hikoyaga shubha qiladi: qog‘oz bu hududda undan oldin savdo orqali ma’lum bo‘lgan, deb hisoblaydi."],
    ["وَمَهْمَا كَانَتِ البِدَايَةُ، فَقَدِ اشْتَهَرَتْ سَمَرْقَنْدُ بِوَرَقِهَا. فَالمِيَاهُ فِيهَا وَفِيرَةٌ تُدِيرُ الطَّوَاحِينَ، وَكَانَ الصُّنَّاعُ يَصْقُلُونَ الوَرَقَ حَتَّى يُصْبِحَ أَمْلَسَ، فَلَا يَنْتَشِرُ الحِبْرُ فِيهِ.",
     "Boshlanishi qanday bo‘lmasin, Samarqand o‘z qog‘ozi bilan mashhur bo‘ldi. U yerda tegirmonlarni aylantiradigan suv mo‘l edi. Ustalar qog‘ozni silliq bo‘lguncha sayqallashar, shunda siyoh yoyilib ketmasdi."],
    ["ثُمَّ انْتَقَلَتِ الصِّنَاعَةُ إِلَى بَغْدَادَ فِي أَوَاخِرِ القَرْنِ الثَّامِنِ، وَمِنْهَا إِلَى الشَّامِ وَمِصْرَ وَالأَنْدَلُسِ. وَبِفَضْلِ الوَرَقِ رَخُصَتِ الكُتُبُ وَكَثُرَتِ المَكْتَبَاتُ، فَوَصَلَ العِلْمُ إِلَى عَدَدٍ أَكْبَرَ مِنَ النَّاسِ.",
     "Keyin bu hunar VIII asr oxirida Bag‘dodga, u yerdan Shom, Misr va Andalusga o‘tdi. Qog‘oz tufayli kitoblar arzonlashdi, kutubxonalar ko‘paydi va ilm ko‘proq odamga yetib bordi."],
    ["وَلَا يَزَالُ بَعْضُ الحِرَفِيِّينَ قُرْبَ سَمَرْقَنْدَ يَصْنَعُونَ الوَرَقَ مِنْ لِحَاءِ شَجَرِ التُّوتِ بِالطَّرِيقَةِ القَدِيمَةِ، وَيَأْتِي السُّيَّاحُ لِيُشَاهِدُوا عَمَلَهُمْ.",
     "Samarqand yaqinida ayrim hunarmandlar hozir ham tut daraxti po‘stlog‘idan eski usulda qog‘oz tayyorlaydi, sayyohlar ularning ishini ko‘rgani keladi."]
  ],
  gloss: { "ينتشر": ["tarqaladi, yoyiladi", "ن ش ر"], "الجلود": ["terilar", "ج ل د"], "والبردي": ["va papirus", "ب ر د"], "قطيع": ["suruv, poda", "ق ط ع"], "الأغنام": ["qo‘y-echkilar", "غ ن م"], "قرون": ["asrlar", "ق ر ن"], "تروي": ["hikoya qiladi", "ر و ي"], "أسرى": ["asirlar", "أ س ر"], "معركة": ["jang", "ع ر ك"], "ويشك": ["va shubha qiladi", "ش ك ك"], "المؤرخين": ["tarixchilar", "أ ر خ"], "المعاصرين": ["zamonaviy, zamondosh", "ع ص ر"], "ومهما": ["va qanday bo‘lmasin", "م ه م ا"], "اشتهرت": ["mashhur bo‘ldi", "ش ه ر"], "وفيرة": ["mo‘l, serob", "و ف ر"], "الطواحين": ["tegirmonlar", "ط ح ن"], "يصقلون": ["sayqallaydilar", "ص ق ل"], "أملس": ["silliq", "م ل س"], "الحبر": ["siyoh", "ح ب ر"], "أواخر": ["oxirlari", "أ خ ر"], "وبفضل": ["va tufayli, sharofati bilan", "ف ض ل"], "رخصت": ["arzonlashdi", "ر خ ص"], "الحرفيين": ["hunarmandlar", "ح ر ف"], "لحاء": ["daraxt po‘stlog‘i", "ل ح و"], "التوت": ["tut", "ت و ت"] },
  questions: [
    { id: "a4a", q: "ما موقف بعض المؤرخين من قصة الأسرى؟", o: ["يشكون في صحتها", "يؤكدونها بالأدلة", "لم يسمعوا بها", "ينسبونها إلى بغداد"], a: 0,
      why: ["To‘g‘ri. ويشك بعض المؤرخين المعاصرين في هذه القصة.", "Aksincha, shubha qiladilar.", "Ular hikoyani bilib, unga baho bergan.", "Bag‘dod keyingi bosqichda tilga olinadi."] },
    { id: "a4b", q: "لماذا كان الصناع يصقلون الورق؟", o: ["ليصير أرخص", "ليصبح لونه أبيض", "كي لا ينتشر الحبر", "كي يتحمل الماء"], a: 2,
      why: ["Narx boshqa abzasda va boshqa sabab bilan aytilgan.", "Rang haqida gap yo‘q.", "To‘g‘ri. حتى يصبح أملس، فلا ينتشر الحبر فيه.", "Suv tegirmonlar uchun tilga olingan."] },
    { id: "a4c", q: "ما نتيجة انتشار الورق حسب النص؟", o: ["اختفت الجلود تمامًا", "أغلقت المكتبات القديمة", "توقفت التجارة مع الصين", "وصلت الكتب إلى قراء أكثر"], a: 3,
      why: ["«Butunlay yo‘qoldi» deyilmagan.", "Kutubxonalar aksincha ko‘paygan: كثرت المكتبات.", "Bunday ma’lumot yo‘q.", "To‘g‘ri. رخصت الكتب ... فوصل العلم إلى عدد أكبر من الناس."] }
  ] },
{ id: "a5", level: "B2", theme: "islom", title: "Har kimga o‘z haqqini ber", ar: "أَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ", about: "Salmon va Abu Dardo: ibodat, dam va oila muvozanati", src: "Sahihi Buxoriy, 1968. Oxirgi abzas — muallif xulosasi",
  paras: [
    ["آخَى النَّبِيُّ ﷺ بَيْنَ سَلْمَانَ الفَارِسِيِّ وَأَبِي الدَّرْدَاءِ رَضِيَ اللهُ عَنْهُمَا. فَزَارَ سَلْمَانُ أَخَاهُ يَوْمًا، فَوَجَدَ أُمَّ الدَّرْدَاءِ فِي ثِيَابٍ قَدِيمَةٍ لَا تَهْتَمُّ بِمَظْهَرِهَا. فَسَأَلَهَا عَنِ السَّبَبِ، فَقَالَتْ: أَخُوكَ أَبُو الدَّرْدَاءِ لَيْسَ لَهُ حَاجَةٌ فِي الدُّنْيَا.",
     "Payg‘ambar ﷺ Salmon Forsiy bilan Abu Dardoni roziyallohu anhumo birodar qilib qo‘ygan edilar. Bir kuni Salmon birodarini ko‘rgani borib, Ummu Dardoni eski kiyimda, ko‘rinishiga e’tibor bermagan holda ko‘rdi. Sababini so‘raganida, u: «Birodaring Abu Dardoning dunyoga hojati yo‘q», dedi."],
    ["ثُمَّ جَاءَ أَبُو الدَّرْدَاءِ وَقَدَّمَ لِضَيْفِهِ طَعَامًا، وَقَالَ: كُلْ، فَإِنِّي صَائِمٌ. فَأَجَابَ سَلْمَانُ: مَا أَنَا بِآكِلٍ حَتَّى تَأْكُلَ. فَأَكَلَ مَعَهُ.",
     "Keyin Abu Dardo kelib, mehmoniga taom qo‘ydi va: «Ye, men ro‘zadorman», dedi. Salmon: «Sen yemaguningcha men ham yemayman», deb javob berdi. Shunda u ham birga yedi."],
    ["وَلَمَّا جَاءَ اللَّيْلُ أَرَادَ أَبُو الدَّرْدَاءِ أَنْ يَقُومَ لِلصَّلَاةِ، فَقَالَ لَهُ سَلْمَانُ: نَمْ. فَنَامَ، ثُمَّ أَرَادَ أَنْ يَقُومَ، فَقَالَ لَهُ: نَمْ. فَلَمَّا كَانَ آخِرُ اللَّيْلِ قَالَ سَلْمَانُ: قُمِ الآنَ. فَصَلَّيَا مَعًا.",
     "Tun kirgach, Abu Dardo namozga turmoqchi bo‘ldi. Salmon unga: «Uxla», dedi. U uxladi, keyin yana turmoqchi bo‘ldi, Salmon yana: «Uxla», dedi. Tunning oxiri kelganda Salmon: «Endi tur», dedi va ikkisi birga namoz o‘qidi."],
    ["وَقَالَ سَلْمَانُ: إِنَّ لِرَبِّكَ عَلَيْكَ حَقًّا، وَلِنَفْسِكَ عَلَيْكَ حَقًّا، وَلِأَهْلِكَ عَلَيْكَ حَقًّا، فَأَعْطِ كُلَّ ذِي حَقٍّ حَقَّهُ. فَذَكَرَ أَبُو الدَّرْدَاءِ ذَلِكَ لِلنَّبِيِّ ﷺ، فَقَالَ: صَدَقَ سَلْمَانُ.",
     "Salmon dedi: «Rabbingning senda haqqi bor, nafsingning senda haqqi bor, ahlingning senda haqqi bor. Har bir haqdorga haqqini ber». Abu Dardo buni Payg‘ambarga ﷺ aytganida, u zot: «Salmon rost aytibdi», dedilar."],
    ["لَمْ يَنْهَ سَلْمَانُ أَخَاهُ عَنِ العِبَادَةِ، بَلْ عَلَّمَهُ التَّوَازُنَ. فَمَنْ أَهْمَلَ صِحَّتَهُ وَأُسْرَتَهُ مِنْ أَجْلِ عَمَلٍ وَاحِدٍ، فَقَدْ لَا يَسْتَطِيعُ الِاسْتِمْرَارَ فِيهِ طَوِيلًا.",
     "Salmon birodarini ibodatdan qaytarmadi, balki unga muvozanatni o‘rgatdi. Kim bitta ish deb sog‘lig‘i va oilasini tashlab qo‘ysa, o‘sha ishni ham uzoq davom ettira olmasligi mumkin."]
  ],
  gloss: { "آخى": ["birodar qilib qo‘ydi", "أ خ و"], "ثياب": ["kiyimlar", "ث و ب"], "تهتم": ["e’tibor beradi", "ه م م"], "بمظهرها": ["ko‘rinishiga", "ظ ه ر"], "حاجة": ["hojat, ehtiyoj", "ح و ج"], "الدنيا": ["dunyo", "د ن و"], "وقدم": ["va taqdim etdi, qo‘ydi", "ق د م"], "صائم": ["ro‘zador", "ص و م"], "بآكل": ["yeydigan (ما أنا بآكل — yemayman)", "أ ك ل"], "نم": ["uxla (buyruq)", "ن و م"], "قم": ["tur (buyruq)", "ق و م"], "فصليا": ["shunda ikkisi namoz o‘qidi", "ص ل و"], "حقا": ["haq", "ح ق ق"], "ولأهلك": ["va ahlingning, oilangning", "أ ه ل"], "ذي": ["egasi (ذي حق — haqdor)", "ذ و"], "صدق": ["rost aytdi", "ص د ق"], "ينه": ["qaytaradi, man etadi", "ن ه ي"], "العبادة": ["ibodat", "ع ب د"], "التوازن": ["muvozanat", "و ز ن"], "أهمل": ["e’tiborsiz qoldirdi", "ه م ل"], "الاستمرار": ["davom etish", "م ر ر"] },
  questions: [
    { id: "a5a", q: "متى قال سلمان لأبي الدرداء: قم؟", o: ["في أول الليل", "بعد الطعام مباشرة", "في آخر الليل", "بعد طلوع الشمس"], a: 2,
      why: ["Tun boshida u نم — «uxla» degan.", "Ovqatdan keyin tun kirgan va u uxlashni aytgan.", "To‘g‘ri. فلما كان آخر الليل قال سلمان: قم الآن.", "Quyosh chiqishi aytilmagan."] },
    { id: "a5b", q: "ماذا قصدت أم الدرداء بقولها «ليس له حاجة في الدنيا»؟", o: ["أنه فقير لا مال له", "أنه مشغول بالعبادة عن أهله", "أنه مسافر دائمًا", "أنه مريض منذ مدة"], a: 1,
      why: ["Mol yo‘qligi emas, dunyoga qiziqmasligi aytilyapti.", "To‘g‘ri. Keyingi voqea shuni ko‘rsatadi: kunduzi ro‘za, kechasi namoz. Shuning uchun Salmon «ahlingning haqqi bor» dedi.", "Safar tilga olinmagan.", "Kasallik tilga olinmagan."] },
    { id: "a5c", q: "ما معنى «ذي حق»؟", o: ["صاحب حق", "طالب علم", "رجل صادق", "بلا حق"], a: 0,
      why: ["To‘g‘ri. ذو, ذا, ذي — «ega, sohib». Bu yerda muzof ilayh bo‘lgani uchun ذي.", "Ilm tolibi — boshqa ma’no.", "Rostgo‘y — صادق, bu صدق ildizidan.", "Aynan teskarisi: بلا — «...siz»."] }
  ] },
{ id: "a6", level: "B2", title: "Xorazmdan kompyutergacha", ar: "مِنْ خُوَارِزْمَ إِلَى الحَاسُوبِ", about: "«Algoritm» so‘zi kimning ismidan chiqqan", src: "Xorazmiy, «al-Jabr val-muqobala» muqaddimasi; matematika tarixiga oid kitoblar",
  paras: [
    ["تَسْتَخْدِمُ الهَوَاتِفُ وَمُحَرِّكَاتُ البَحْثِ الخَوَارِزْمِيَّاتِ كُلَّ لَحْظَةٍ، لَكِنَّ كَثِيرًا مِنَ النَّاسِ لَا يَعْرِفُونَ أَنَّ هَذِهِ الكَلِمَةَ مَأْخُوذَةٌ مِنِ اسْمِ رَجُلٍ عَاشَ قَبْلَ أَكْثَرَ مِنْ أَلْفٍ وَمِئَةِ عَامٍ.",
     "Telefonlar va qidiruv tizimlari har lahzada algoritmlardan foydalanadi. Lekin ko‘pchilik bu so‘z bundan bir ming bir yuz yildan ko‘proq oldin yashagan odam ismidan olinganini bilmaydi."],
    ["هُوَ مُحَمَّدُ بْنُ مُوسَى الخُوَارِزْمِيُّ، وَيَدُلُّ اسْمُهُ عَلَى أَنَّ أَصْلَهُ مِنْ خُوَارِزْمَ، الَّتِي يَقَعُ جُزْءٌ مِنْهَا اليَوْمَ فِي أُوزْبَكِسْتَانَ. عَمِلَ فِي بَغْدَادَ فِي عَهْدِ الخَلِيفَةِ المَأْمُونِ، وَارْتَبَطَ اسْمُهُ بِبَيْتِ الحِكْمَةِ، حَيْثُ كَانَ العُلَمَاءُ يَجْمَعُونَ الكُتُبَ وَيَدْرُسُونَهَا.",
     "Bu Muhammad ibn Muso al-Xorazmiy. Ismi uning asli Xorazmdan ekanini ko‘rsatadi, Xorazmning bir qismi bugun O‘zbekistonda joylashgan. U Bag‘dodda xalifa Ma’mun davrida ishlagan. Ismi olimlar kitob to‘plab o‘rganadigan «Bayt ul-hikma» bilan bog‘liq."],
    ["أَلَّفَ كِتَابًا فِي الجَبْرِ وَالمُقَابَلَةِ، وَمِنْ عُنْوَانِهِ جَاءَ اسْمُ عِلْمِ الجَبْرِ فِي اللُّغَاتِ الأُورُوبِّيَّةِ. وَلَمْ يَكْتُبْهُ لِلْعُلَمَاءِ وَحْدَهُمْ، بَلْ أَرَادَ أَنْ يُسَاعِدَ النَّاسَ فِي تَقْسِيمِ المِيرَاثِ وَالتِّجَارَةِ وَقِيَاسِ الأَرَاضِي.",
     "U «al-jabr val-muqobala» haqida kitob yozgan. Yevropa tillaridagi «algebra» nomi shu kitob sarlavhasidan olingan. Kitobni faqat olimlar uchun yozmagan: odamlarga meros taqsimlash, savdo va yer o‘lchashda yordam bermoqchi bo‘lgan."],
    ["وَكَتَبَ كَذَلِكَ عَنِ الأَرْقَامِ الهِنْدِيَّةِ وَطَرِيقَةِ الحِسَابِ بِهَا. وَلَمَّا تُرْجِمَ كِتَابُهُ إِلَى اللَّاتِينِيَّةِ كُتِبَ اسْمُهُ «أَلْغُورِيتْمِي»، ثُمَّ صَارَ الِاسْمُ مَعَ الزَّمَنِ مُصْطَلَحًا يَعْنِي خُطُوَاتٍ مُرَتَّبَةً لِحَلِّ مَسْأَلَةٍ.",
     "Shuningdek, hind raqamlari va ular bilan hisoblash usuli haqida yozgan. Kitobi lotinchaga tarjima qilinganda ismi «Algoritmi» deb yozilgan. Vaqt o‘tib bu ism masalani yechishning tartibli qadamlarini bildiradigan atamaga aylangan."],
    ["وَهَكَذَا يَحْمِلُ كُلُّ بَرْنَامَجٍ حَدِيثٍ أَثَرًا مِنْ عَالِمٍ كَانَ يَكْتُبُ بِالقَلَمِ وَالحِبْرِ.",
     "Shunday qilib, har bir zamonaviy dastur qalam va siyoh bilan yozgan bir olimning izini tashiydi."]
  ],
  gloss: { "الهواتف": ["telefonlar", "ه ت ف"], "ومحركات": ["va motorlar (محركات البحث — qidiruv tizimlari)", "ح ر ك"], "لحظة": ["lahza", "ل ح ظ"], "مأخوذة": ["olingan", "أ خ ذ"], "ويدل": ["va ko‘rsatadi, dalolat qiladi", "د ل ل"], "أصله": ["uning asli", "أ ص ل"], "يقع": ["joylashgan", "و ق ع"], "جزء": ["qism", "ج ز أ"], "عهد": ["davr", "ع ه د"], "وارتبط": ["va bog‘landi", "ر ب ط"], "الحكمة": ["hikmat", "ح ك م"], "ألف": ["kitob yozdi (أَلَّفَ), ming (أَلْف)", "أ ل ف"], "الجبر": ["algebra; asl ma’nosi — to‘ldirish, tiklash", "ج ب ر"], "عنوانه": ["uning sarlavhasi", "ع ن و ن"], "تقسيم": ["taqsimlash", "ق س م"], "الميراث": ["meros", "و ر ث"], "وقياس": ["va o‘lchash", "ق ي س"], "الأرقام": ["raqamlar", "ر ق م"], "مصطلحا": ["atama", "ص ل ح"], "خطوات": ["qadamlar", "خ ط و"], "مرتبة": ["tartibli", "ر ت ب"], "لحل": ["yechish uchun", "ح ل ل"], "أثرا": ["iz, asar", "أ ث ر"] },
  questions: [
    { id: "a6a", q: "من أين جاءت كلمة «الخوارزمية»؟", o: ["من اسم كتاب هندي", "من اسم خليفة", "من كلمة لاتينية قديمة", "من اسم عالم"], a: 3,
      why: ["Hind raqamlari boshqa joyda, boshqa ma’noda aytilgan.", "Xalifa — Ma’mun, so‘z undan olinmagan.", "Lotinchaga ism arabchadan o‘tgan, aksincha emas.", "To‘g‘ri. مأخوذة من اسم رجل — Xorazmiy ismidan."] },
    { id: "a6b", q: "لمن كتب الخوارزمي كتاب الجبر؟", o: ["للعلماء فقط", "للناس في حياتهم العملية أيضًا", "للمترجمين في أوروبا", "لطلاب خوارزم"], a: 1,
      why: ["Matn rad etadi: لم يكتبه للعلماء وحدهم.", "To‘g‘ri. يساعد الناس في تقسيم الميراث والتجارة وقياس الأراضي — bular amaliy ishlar.", "Tarjima ancha keyin bo‘lgan.", "Xorazm talabalari aytilmagan."] },
    { id: "a6c", q: "ما معنى «الخوارزمية» اليوم حسب النص؟", o: ["خطوات منظمة لحل مسألة", "جهاز سريع للحساب", "نوع من الأرقام", "كتاب في الجبر"], a: 0,
      why: ["To‘g‘ri. خطوات مرتبة لحل مسألة. مرتبة = منظمة.", "Qurilma emas, qadamlar ketma-ketligi.", "Raqamlar — الأرقام, alohida mavzu.", "«Algebra» shu kitob nomidan, «algoritm» esa muallif ismidan."] }
  ] },
{ id: "a7", level: "C1", theme: "islom", title: "Bahslashib ham birodar qolish", ar: "نَخْتَلِفُ وَنَبْقَى إِخْوَانًا", about: "Imom Shofi’iy shogirdi bilan bahsdan keyin nima qilgan", src: "Yunus as-Sadafiy rivoyati: Zahabiy, «Siyar a’lom an-nubalo», 10-jild, Shofi’iy tarjimayi holi. Qolgani — muallif fikri",
  paras: [
    ["لَيْسَ الِاخْتِلَافُ فِي الرَّأْيِ عَيْبًا فِي ذَاتِهِ، فَالعُقُولُ تَتَفَاوَتُ، وَالأَدِلَّةُ قَدْ تَحْتَمِلُ أَكْثَرَ مِنْ فَهْمٍ. إِنَّمَا العَيْبُ أَنْ يَتَحَوَّلَ الخِلَافُ فِي مَسْأَلَةٍ إِلَى خُصُومَةٍ بَيْنَ أَصْحَابِهَا.",
     "Fikrda ixtilof qilishning o‘zi ayb emas: aqllar turlicha, dalillar esa bir necha xil tushunilishi mumkin. Ayb — bir masaladagi ixtilofning odamlar orasidagi adovatga aylanishi."],
    ["رَوَى يُونُسُ الصَّدَفِيُّ، وَهُوَ مِنْ تَلَامِيذِ الإِمَامِ الشَّافِعِيِّ، أَنَّهُ نَاظَرَ أُسْتَاذَهُ يَوْمًا فِي مَسْأَلَةٍ، ثُمَّ افْتَرَقَا. فَلَمَّا لَقِيَهُ الشَّافِعِيُّ بَعْدَ ذَلِكَ أَخَذَ بِيَدِهِ وَقَالَ: يَا أَبَا مُوسَى، أَلَا يَسْتَقِيمُ أَنْ نَكُونَ إِخْوَانًا وَإِنْ لَمْ نَتَّفِقْ فِي مَسْأَلَةٍ؟",
     "Imom Shofi’iy shogirdlaridan Yunus as-Sadafiy rivoyat qilishicha, u bir kuni ustozi bilan bir masalada munozara qilgan, keyin ikkisi ajralishgan. Shofi’iy uni keyin uchratganida qo‘lidan ushlab: «Ey Abu Muso, bir masalada kelisha olmasak ham, birodar bo‘lib qolishimiz to‘g‘ri emasmi?» degan."],
    ["وَاللَّافِتُ فِي القِصَّةِ أَنَّ المُبَادِرَ هُوَ الأُسْتَاذُ لَا التِّلْمِيذُ، مَعَ أَنَّ مَكَانَتَهُ كَانَتْ تُغْنِيهِ عَنْ ذَلِكَ. وَلَا تَذْكُرُ القِصَّةُ أَنَّ أَحَدَهُمَا تَنَازَلَ عَنْ رَأْيِهِ، بَلْ تُظْهِرُ كَيْفَ يُمْكِنُ الفَصْلُ بَيْنَ الفِكْرَةِ وَصَاحِبِهَا.",
     "Hikoyada e’tiborni tortadigan jihat: birinchi qadamni shogird emas, ustoz qo‘ygan, holbuki uning mavqeyi bunga muhtoj emas edi. Hikoyada birortasi o‘z fikridan voz kechgani aytilmaydi, balki fikrni uning egasidan ajratish mumkinligi ko‘rsatiladi."],
    ["أَمَّا اليَوْمَ فَكَثِيرًا مَا تُكَافِئُ مَنَصَّاتُ التَّوَاصُلِ الرَّدَّ الأَسْرَعَ وَالأَقْسَى، فَيُصْبِحُ الِانْتِصَارُ فِي النِّقَاشِ أَهَمَّ مِنَ الوُصُولِ إِلَى الحَقِّ. وَلَعَلَّ أَوَّلَ خُطْوَةٍ نَحْوَ نِقَاشٍ أَفْضَلَ أَنْ نُعِيدَ صِيَاغَةَ رَأْيِ المُخَالِفِ بِطَرِيقَةٍ يَرْضَاهَا هُوَ، قَبْلَ أَنْ نَرُدَّ عَلَيْهِ.",
     "Bugun esa ijtimoiy tarmoqlar ko‘pincha eng tez va eng qattiq javobni rag‘batlantiradi, natijada bahsda g‘olib chiqish haqiqatga yetishdan muhimroq bo‘lib qoladi. Yaxshiroq bahs sari birinchi qadam, ehtimol, raqibga javob berishdan oldin uning fikrini o‘zi rozi bo‘ladigan tarzda qayta aytib berishdir."],
    ["فَمَنْ خَسِرَ الجِدَالَ وَكَسِبَ أَخًا لَمْ يَخْسَرْ شَيْئًا يُذْكَرُ، وَمَنْ كَسِبَ الجِدَالَ وَخَسِرَ أَخًا فَقَدْ دَفَعَ ثَمَنًا بَاهِظًا.",
     "Bahsda yutqazib, birodar orttirgan odam arzigulik narsa yo‘qotmabdi. Bahsda yutib, birodarini yo‘qotgan odam esa juda qimmat to‘labdi."]
  ],
  gloss: { "ذاته": ["o‘zi (في ذاته — o‘z-o‘zicha)", "ذ و"], "تتفاوت": ["turlicha bo‘ladi, farqlanadi", "ف و ت"], "والأدلة": ["va dalillar", "د ل ل"], "تحتمل": ["ehtimol tutadi, ko‘taradi", "ح م ل"], "يتحول": ["aylanadi", "ح و ل"], "خصومة": ["adovat, nizo", "خ ص م"], "ناظر": ["munozara qildi", "ن ظ ر"], "افترقا": ["ikkisi ajralishdi", "ف ر ق"], "يستقيم": ["to‘g‘ri bo‘ladi", "ق و م"], "نتفق": ["kelishamiz", "و ف ق"], "واللافت": ["va e’tiborni tortadigani", "ل ف ت"], "المبادر": ["tashabbus ko‘rsatgan", "ب د ر"], "مكانته": ["uning mavqeyi", "م ك ن"], "تغنيه": ["uni ehtiyojsiz qiladi", "غ ن ي"], "تنازل": ["voz kechdi, yon berdi", "ن ز ل"], "الفصل": ["ajratish", "ف ص ل"], "تكافئ": ["mukofotlaydi", "ك ف أ"], "منصات": ["platformalar", "ن ص ص"], "والأقسى": ["va eng qattiq", "ق س و"], "الانتصار": ["g‘alaba", "ن ص ر"], "ولعل": ["va ehtimol, shoyad", "ل ع ل"], "صياغة": ["ifodalash, shakl berish", "ص و غ"], "المخالف": ["qarshi fikrdagi odam", "خ ل ف"], "الجدال": ["bahs, tortishuv", "ج د ل"], "باهظا": ["juda qimmat", "ب ه ظ"] },
  questions: [
    { id: "a7a", q: "ما الذي يراه الكاتب لافتًا في القصة؟", o: ["أن التلميذ اعتذر لأستاذه", "أن المسألة كانت صعبة", "أن الأستاذ بدأ بالمصالحة", "أن أحدهما غير رأيه"], a: 2,
      why: ["Birinchi qadamni shogird qo‘ymagan.", "Masalaning qiyinligi aytilmagan.", "To‘g‘ri. المبادر هو الأستاذ لا التلميذ. لا bu yerda «emas» ma’nosida bog‘laydi.", "Matn: لا تذكر القصة أن أحدهما تنازل عن رأيه."] },
    { id: "a7b", q: "ماذا يقترح الكاتب قبل الرد على المخالف؟", o: ["أن نؤجل النقاش يومًا", "أن نعرض رأيه عرضًا منصفًا", "أن نجمع أدلة أكثر", "أن نطلب رأي الجمهور"], a: 1,
      why: ["Kechiktirish taklif qilinmagan.", "To‘g‘ri. نعيد صياغة رأي المخالف بطريقة يرضاها هو — uning o‘zi rozi bo‘ladigan, ya’ni insofli bayon.", "Dalil yig‘ish aytilmagan.", "Omma fikri aytilmagan."] },
    { id: "a7c", q: "ما معنى «كانت تغنيه عن ذلك»؟", o: ["كانت تجعله غنيًا", "كانت تمنعه من ذلك", "كانت تدفعه إلى ذلك", "لم يكن محتاجًا إلى ذلك"], a: 3,
      why: ["أغنى so‘zining boshqa ma’nosi. عن kelsa — «ehtiyojsiz qildi».", "Taqiqlash — منع.", "Undash — دفع إلى, ma’nosi boshqa.", "To‘g‘ri. أغناه عن — «unga hojat qoldirmadi»."] }
  ] },
{ id: "a8", level: "C1", title: "Diqqatingiz — tovar", ar: "اِنْتِبَاهُكَ هُوَ السِّلْعَةُ", about: "Bepul ilovalar uchun aslida nima to‘laymiz", src: "Diqqat tanqisligi haqidagi fikr: H. Simon, «Designing Organizations for an Information-Rich World» (1971)",
  paras: [
    ["تَبْدُو مُعْظَمُ التَّطْبِيقَاتِ مَجَّانِيَّةً، غَيْرَ أَنَّنَا نَدْفَعُ ثَمَنَهَا بِعُمْلَةٍ أُخْرَى هِيَ الِانْتِبَاهُ. فَكُلَّمَا طَالَ بَقَاؤُنَا أَمَامَ الشَّاشَةِ، زَادَتِ الإِعْلَانَاتُ الَّتِي نَرَاهَا، وَزَادَتْ مَعَهَا أَرْبَاحُ الشَّرِكَاتِ.",
     "Ilovalarning ko‘pi bepul ko‘rinadi, ammo ularning haqini boshqa valyutada — diqqatimiz bilan to‘laymiz. Ekran oldida qancha uzoq qolsak, shuncha ko‘p reklama ko‘ramiz va kompaniyalar foydasi ham shuncha oshadi."],
    ["وَالفِكْرَةُ أَقْدَمُ مِنَ الهَوَاتِفِ الذَّكِيَّةِ. فَفِي عَامِ أَلْفٍ وَتِسْعِمِئَةٍ وَوَاحِدٍ وَسَبْعِينَ كَتَبَ العَالِمُ الأَمْرِيكِيُّ هِرْبِرْت سَايْمُون أَنَّ وَفْرَةَ المَعْلُومَاتِ تَخْلُقُ فَقْرًا فِي الِانْتِبَاهِ. فَلَمْ تَعُدِ المَعْلُومَةُ هِيَ الشَّيْءَ النَّادِرَ، بَلِ الوَقْتُ اللَّازِمُ لِفَهْمِهَا.",
     "Bu fikr smartfonlardan qadimiyroq. 1971-yilda amerikalik olim Herbert Saymon axborotning mo‘lligi diqqat qashshoqligini keltirib chiqaradi, deb yozgan. Endi kamyob narsa axborot emas, uni tushunishga kerak bo‘lgan vaqtdir."],
    ["وَلَا يَعْنِي ذَلِكَ أَنَّ التِّقْنِيَةَ شَرٌّ كُلُّهَا، فَهِيَ تُقَرِّبُ البَعِيدَ وَتُيَسِّرُ التَّعَلُّمَ. لَكِنَّ الإِشْعَارَ الَّذِي يَقْطَعُ عَمَلَكَ لَا يَأْخُذُ مِنْكَ ثَانِيَةً وَاحِدَةً فَحَسْبُ، إِذْ يَحْتَاجُ الذِّهْنُ إِلَى وَقْتٍ كَيْ يَعُودَ إِلَى مَا كَانَ فِيهِ.",
     "Bu texnologiya butunlay yomon degani emas: u uzoqni yaqin qiladi, o‘rganishni osonlashtiradi. Lekin ishingizni bo‘lgan bildirishnoma sizdan faqat bir soniya olmaydi, chunki zehnga avvalgi ishiga qaytish uchun vaqt kerak."],
    ["وَمِنَ الحُلُولِ البَسِيطَةِ أَنْ تُغْلِقَ الإِشْعَارَاتِ غَيْرَ الضَّرُورِيَّةِ، وَأَنْ تُبْعِدَ الهَاتِفَ عَنْ مَكْتَبِكَ، وَأَنْ تُخَصِّصَ نِصْفَ سَاعَةٍ لِلْقِرَاءَةِ المُتَّصِلَةِ. قَدْ يَبْدُو ذَلِكَ صَعْبًا فِي الأَيَّامِ الأُولَى، ثُمَّ يَتَحَوَّلُ إِلَى عَادَةٍ.",
     "Oddiy yechimlar ham bor: keraksiz bildirishnomalarni o‘chirish, telefonni ish stolidan uzoqlashtirish, uzluksiz o‘qishga yarim soat ajratish. Dastlabki kunlarda bu qiyin tuyulishi mumkin, keyin odatga aylanadi."],
    ["إِنَّ السُّؤَالَ الحَقِيقِيَّ لَيْسَ: كَمْ تَطْبِيقًا نَسْتَخْدِمُ؟ بَلْ: مَنْ يَخْتَارُ مَا نَنْتَبِهُ إِلَيْهِ، نَحْنُ أَمْ غَيْرُنَا؟",
     "Asl savol «Nechta ilovadan foydalanamiz?» emas. Asl savol: nimaga diqqat qilishimizni kim tanlaydi, bizmi yoki boshqalar?"]
  ],
  gloss: { "تبدو": ["ko‘rinadi, tuyuladi", "ب د و"], "معظم": ["ko‘pchiligi", "ع ظ م"], "التطبيقات": ["ilovalar", "ط ب ق"], "مجانية": ["bepul", "م ج ن"], "غير": ["boshqa, ...siz (غير أن — ammo)", "غ ي ر"], "بعملة": ["valyuta bilan", "ع م ل"], "الانتباه": ["diqqat", "ن ب ه"], "فكلما": ["har qancha ... shuncha", "ك ل ل"], "بقاؤنا": ["qolishimiz", "ب ق ي"], "أرباح": ["foydalar, daromad", "ر ب ح"], "وفرة": ["mo‘llik", "و ف ر"], "فقرا": ["qashshoqlik", "ف ق ر"], "النادر": ["kamyob", "ن د ر"], "اللازم": ["zarur, kerakli", "ل ز م"], "التقنية": ["texnologiya", "ت ق ن"], "وتيسر": ["va osonlashtiradi", "ي س ر"], "الإشعار": ["bildirishnoma", "ش ع ر"], "فحسب": ["faqat, xolos", "ح س ب"], "الذهن": ["zehn, ong", "ذ ه ن"], "الحلول": ["yechimlar", "ح ل ل"], "الضرورية": ["zarur", "ض ر ر"], "تخصص": ["ajratasan", "خ ص ص"], "المتصلة": ["uzluksiz", "و ص ل"], "ننتبه": ["diqqat qilamiz", "ن ب ه"] },
  questions: [
    { id: "a8a", q: "ما العملة التي يقصدها الكاتب؟", o: ["انتباه المستخدم", "المال الإلكتروني", "بيانات الشركات", "سعر الهاتف"], a: 0,
      why: ["To‘g‘ri. بعملة أخرى هي الانتباه.", "Bu ko‘chma ma’no: pul haqida emas.", "Kompaniyalar bizdan oladi, bermaydi. Ma’lumot ham aytilmagan.", "Telefon narxi aytilmagan."] },
    { id: "a8b", q: "ما النادر اليوم في رأي الكاتب؟", o: ["المعلومات الجديدة", "الهواتف الذكية", "الوقت لفهم المعلومات", "التطبيقات المجانية"], a: 2,
      why: ["Aksincha, axborot mo‘l: وفرة المعلومات.", "Kamyobligi aytilmagan.", "To‘g‘ri. بل الوقت اللازم لفهمها. Bilimga emas, vaqtga qarang.", "Birinchi gapda ularning ko‘pligi aytilgan."] },
    { id: "a8c", q: "كيف يصف الكاتب موقفه من التقنية؟", o: ["يدعو إلى تركها", "يراها بلا فائدة", "لا يرى فيها أي خطر", "يقبلها مع الحذر"], a: 3,
      why: ["Tashlashga emas, cheklashga chaqiradi.", "Foydasini aytadi: تيسر التعلم.", "Xavfini ham aytadi: يقطع عملك.", "To‘g‘ri. Avval لا يعني ذلك أن التقنية شر كلها, keyin لكن — ikki tomonlama qarash."] }
  ] }
];
// The test page reads one long text; a line break stands between paragraphs
ARTICLES.forEach(a => { a.type = "read"; a.text = a.paras.map(p => p[0]).join(" \n "); });
