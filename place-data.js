// Level test (#/place), language part: six questions per level, used only in the test, so practice does not give them away.
// q, o: options, a: index of the answer, why: explanation. The reading and listening parts use the sets named in PARTS.
const LANG = {
  A2: [
    { id: "pa1", q: "هَذِهِ ______ جَدِيدَةٌ.", o: ["كِتَابٌ", "سَيَّارَةٌ", "بَيْتٌ", "قَلَمٌ"], a: 1, why: "هذه va جديدة muannas, shuning uchun muannas ot kerak: سيارة." },
    { id: "pa2", q: "أَنَا ______ إِلَى المَدْرَسَةِ كُلَّ يَوْمٍ.", o: ["يَذْهَبُ", "تَذْهَبُ", "أَذْهَبُ", "نَذْهَبُ"], a: 2, why: "أنا bilan hozirgi zamon fe’li أ bilan boshlanadi: أذهب." },
    { id: "pa3", q: "______ اسْمُكَ؟", o: ["مَا", "أَيْنَ", "مَتَى", "كَمْ"], a: 0, why: "Ism ما bilan so‘raladi: ما اسمك؟" },
    { id: "pa4", q: "أَشْرَبُ ______ فِي الصَّبَاحِ.", o: ["الخُبْزَ", "الكِتَابَ", "البَابَ", "الشَّايَ"], a: 3, why: "أشرب — «ichaman», shuning uchun ichimlik kerak: الشاي — choy." },
    { id: "pa5", q: "اليَوْمَ الِاثْنَيْنِ، وَغَدًا ______.", o: ["الأَحَدُ", "الأَرْبِعَاءُ", "الثُّلَاثَاءُ", "الجُمُعَةُ"], a: 2, why: "الاثنين — dushanba, ertasi الثلاثاء — seshanba." },
    { id: "pa6", q: "مَا عَكْسُ كَلِمَةِ «كَبِيرٌ»؟", o: ["صَغِيرٌ", "طَوِيلٌ", "جَدِيدٌ", "جَمِيلٌ"], a: 0, why: "كبير — katta, aksi صغير — kichik." }
  ],
  B1: [
    { id: "pb1", q: "لَمْ ______ أَحْمَدُ إِلَى العَمَلِ أَمْسِ.", o: ["ذَهَبَ", "يَذْهَبُ", "سَيَذْهَبُ", "يَذْهَبْ"], a: 3, why: "لم dan keyin muzori’ sukun bilan keladi va o‘tgan zamon inkorini bildiradi: لم يذهبْ." },
    { id: "pb2", q: "المعلمون ______ الدرس الآن.", o: ["يشرح", "يشرحون", "تشرح", "يشرحن"], a: 1, why: "Ega fe’ldan oldin va muzakkar ko‘plikda, fe’l ham ko‘plikda bo‘ladi: يشرحون." },
    { id: "pb3", q: "هذه هي المدينة ______ ولدت فيها.", o: ["التي", "الذي", "الذين", "اللذان"], a: 0, why: "المدينة muannas va birlikda, nisbiy olmosh ham shunday: التي." },
    { id: "pb4", q: "تأخرت عن الموعد ______ الازدحام.", o: ["لأن", "لذلك", "بسبب", "لكن"], a: 2, why: "Undan keyin bitta ot turibdi: بسبب الازدحام — «tirbandlik sababli». لأن dan keyin to‘liq gap kerak bo‘lardi." },
    { id: "pb5", q: "أريد أن ______ غرفة في الفندق لمدة ليلتين.", o: ["أزرع", "أحجز", "أطبخ", "ألبس"], a: 1, why: "حجز غرفة — «xona band qildi»." },
    { id: "pb6", q: "مرض أخي فجأة، فأخذته إلى ______.", o: ["المطار", "المصرف", "الملعب", "المستشفى"], a: 3, why: "مرض — «kasal bo‘ldi», shuning uchun المستشفى — kasalxona." }
  ],
  B2: [
    { id: "pc1", q: "لَوِ ______ مُبَكِّرًا لَمَا فَاتَكَ القِطَارُ.", o: ["تَسْتَيْقِظُ", "سَتَسْتَيْقِظُ", "اسْتَيْقَظْتَ", "الِاسْتِيقَاظُ"], a: 2, why: "Bo‘lmay qolgan ish haqidagi shart: لو + o‘tgan zamon, javobi لما bilan." },
    { id: "pc2", q: "تعد هذه المدينة من ______ المدن في العالم.", o: ["أقدم", "الأقدم", "قديمة", "قديم"], a: 0, why: "من + أفعل + ko‘plikdagi ot: من أقدم المدن — «eng qadimiy shaharlardan biri». Izofada ال olmaydi." },
    { id: "pc3", q: "حَضَرَ الطُّلَّابُ إِلَّا ______.", o: ["طَالِبٌ", "طَالِبٍ", "الطَّالِبُ", "طَالِبًا"], a: 3, why: "Tasdiq gapda إلا dan keyingi ot nasb holatida keladi: إلا طالبًا." },
    { id: "pc4", q: "على الرغم من ______ الطقس، استمرت المباراة حتى النهاية.", o: ["اعتدال", "سوء", "جمال", "صفاء"], a: 1, why: "على الرغم من to‘siq bo‘ladigan holatni talab qiladi: سوء الطقس — «ob-havoning yomonligi»." },
    { id: "pc5", q: "قررت الشركة ______ عدد الموظفين بسبب الأزمة المالية.", o: ["توسيع", "زيادة", "تقليص", "تشجيع"], a: 2, why: "Moliyaviy inqirozda xodimlar soni qisqartiriladi: تقليص — «qisqartirish»." },
    { id: "pc6", q: "______ الوزير على أهمية التعليم في كلمته.", o: ["أكد", "أشار", "تحدث", "ذكر"], a: 0, why: "على bilan faqat أكد keladi: أكد على — «ta’kidladi». أشار إلى, تحدث عن, ذكر esa predlogsiz." }
  ],
  C1: [
    { id: "pd1", q: "ما إن ______ الخبر حتى عمت الفرحة المدينة.", o: ["انتشار", "انتشر", "لينتشر", "سينتشر"], a: 1, why: "ما إن ... حتى — «...gan zahoti». Voqea o‘tmishda: ما إن انتشر الخبر حتى عمت الفرحة." },
    { id: "pd2", q: "لم يكتف الباحث بجمع البيانات، ______ حللها تحليلًا دقيقًا.", o: ["كي", "لولا", "ريثما", "بل"], a: 3, why: "لم يكتف بـ ... بل — «...bilan cheklanmadi, balki»." },
    { id: "pd3", q: "إِنَّ فِي هَذِهِ القِصَّةِ ______ لِمَنْ يَتَأَمَّلُ.", o: ["عِبْرَةً", "عِبْرَةٌ", "عِبْرَةٍ", "العِبْرَةُ"], a: 0, why: "إن ning ismi keyinga surilgan, lekin baribir nasb holatida: عبرةً." },
    { id: "pd4", q: "ليست المدينة بمنأى عن الأزمة. ما معنى «بمنأى عن»؟", o: ["قريبة من", "مسؤولة عن", "بعيدة عن", "سببًا في"], a: 2, why: "بمنأى عن — «...dan chetda, uzoqda» (ن أ ي)." },
    { id: "pd5", q: "ينبغي أن نأخذ آراء الخبراء بعين ______.", o: ["الاهتمام", "الاعتبار", "الانتباه", "الاحترام"], a: 1, why: "Turg‘un birikma: أخذ بعين الاعتبار — «e’tiborga oldi»." },
    { id: "pd6", q: "انتقد بعض القراء الرواية، بينما ______ غيرهم بأسلوبها.", o: ["امتدح", "أثنى", "مدح", "أشاد"], a: 3, why: "أشاد بـ — «...ni maqtadi». أثنى على bilan keladi, مدح va امتدح esa predlogsiz." }
  ]
};
// Parts of the test: which sets measure each level
const PARTS = {
  lang: { title: "Grammatika va so‘z boyligi", levels: ["A2", "B1", "B2", "C1"] },
  read: { title: "O‘qish", levels: ["B1", "B2", "C1"], sets: { B1: ["r4"], B2: ["r6"], C1: ["r8"] } },
  listen: { title: "Tinglash", levels: ["B1", "B2", "C1"], sets: { B1: ["l3", "l4"], B2: ["l2", "l5"], C1: ["l6", "t4"] } }
};
