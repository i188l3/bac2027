const STATE_KEY = "bac2027_moataz_ami_v18";
const YT_SEARCH_BASE = "https://www." + "youtube" + ".com/results?search_query=";

const BRANCH_DATA = {
  "علوم تجريبية": {
    label: "علوم تجريبية",
    goals: [
      { title: "علوم الطبيعة والحياة (معامل 6)", desc: "ضبط المنهجية العلمية + تركيب البروتين والإنزيمات والمناعة" },
      { title: "الرياضيات (معامل 5)", desc: "إتقان الدوال العددية، اللوغاريتمية والأسية، المتتاليات والاحتمالات" },
      { title: "العلوم الفيزيائية (معامل 5)", desc: "المتابعة الزمنية، التحولات النووية، الكهرباء والميكانيك" }
    ],
    teachers: [
      { subject: "main", label: "علوم الطبيعة", teacher: "الأستاذ شاوش", topic: "دروس وتمارين العلوم التجريبية", query: "الأستاذ شاوش علوم طبيعية بكالوريا الجزائر" },
      { subject: "main", label: "علوم الطبيعة", teacher: "الأستاذة كتفي شريف", topic: "تركيب البروتين والمنهجية", query: "الأستاذة كتفي شريف علوم طبيعية بكالوريا" },
      { subject: "main", label: "الرياضيات", teacher: "الأستاذ نور الدين", topic: "الدوال والنهايات والاحتمالات", query: "نور الدين رياضيات بكالوريا النهايات" },
      { subject: "main", label: "الفيزياء", teacher: "الأستاذ عبد اللطيف", topic: "دروس الفيزياء والتمارين المحلولة", query: "الأستاذ عبد اللطيف فيزياء بكالوريا الجزائر" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "التاريخ والجغرافيا", query: "بورنان تاريخ وجغرافيا بكالوريا" },
      { subject: "other", label: "الفلسفة", teacher: "الأستاذ خليل سعيداني", topic: "منهجية المقالة الفلسفية", query: "خليل سعيداني فلسفة بكالوريا" }
    ]
  },
  "رياضيات": {
    label: "رياضيات",
    goals: [
      { title: "الرياضيات (معامل 7)", desc: "تعمّق في التحليل، الأعداد المركبة، الحسابيات والهندسة في الفضاء" },
      { title: "العلوم الفيزيائية (معامل 6)", desc: "إتقان جميع الوحدات بتمارين عالية المستوى" },
      { title: "علوم الطبيعة والحياة (معامل 2)", desc: "مراجعة مركّزة للوحدات الأساسية لضمان نقاط إضافية" }
    ],
    teachers: [
      { subject: "main", label: "الرياضيات", teacher: "الأستاذ نور الدين", topic: "شعبة رياضيات — تمارين متقدمة", query: "نور الدين رياضيات شعبة رياضيات بكالوريا" },
      { subject: "main", label: "الرياضيات", teacher: "الأستاذ جوفر", topic: "الدوال والمتتاليات والحسابيات", query: "جوفر رياضيات بكالوريا الجزائر" },
      { subject: "main", label: "الفيزياء", teacher: "الأستاذ زيرق", topic: "فيزياء شعبة رياضيات", query: "زيرق فيزياء بكالوريا الجزائر" },
      { subject: "main", label: "الفيزياء", teacher: "الأستاذ عبد اللطيف", topic: "ميكانيك وكهرباء ونووي", query: "الأستاذ عبد اللطيف فيزياء بكالوريا" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "تواريخ ومصطلحات", query: "بورنان تاريخ وجغرافيا بكالوريا" },
      { subject: "other", label: "الفلسفة", teacher: "الأستاذ بن الشيخ", topic: "مقالات فلسفة للشعب العلمية", query: "الأستاذ بن الشيخ فلسفة بكالوريا" }
    ]
  },
  "تقني رياضي": {
    label: "تقني رياضي",
    goals: [
      { title: "التكنولوجيا (معامل 7)", desc: "إتقان التخصص (مدني، كهربائي، ميكانيكي، طرائق) مع حل البكالوريات" },
      { title: "الرياضيات (معامل 6)", desc: "التركيز على الدوال، المتتاليات، الأعداد المركبة والاحتمالات" },
      { title: "العلوم الفيزيائية (معامل 6)", desc: "تثبيت القوانين الأساسية والتدريب على التمارين النموذجية" }
    ],
    teachers: [
      { subject: "main", label: "الرياضيات", teacher: "الأستاذ نور الدين", topic: "دروس الرياضيات للتقني الرياضي", query: "نور الدين رياضيات تقني رياضي بكالوريا" },
      { subject: "main", label: "الفيزياء", teacher: "الأستاذ زيرق", topic: "الفيزياء للشعب التقنية", query: "زيرق فيزياء تقني رياضي بكالوريا" },
      { subject: "main", label: "التكنولوجيا", teacher: "تخصص تقني رياضي", topic: "مراجعة شاملة لهندسة التخصص", query: "بكالوريا الجزائر تقني رياضي مراجعة شاملة" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "تاريخ وجغرافيا", query: "بورنان تاريخ وجغرافيا بكالوريا" },
      { subject: "other", label: "اللغة العربية", teacher: "الأستاذ حيقون", topic: "البناء اللغوي والفكري", query: "الأستاذ حيقون لغة عربية بكالوريا" }
    ]
  },
  "تسيير واقتصاد": {
    label: "تسيير واقتصاد",
    goals: [
      { title: "التسيير المحاسبي والمالي (معامل 6)", desc: "إتقان أعمال نهاية السنة، الاهتلاكات، التحليل المالي والميزانية" },
      { title: "الرياضيات (معامل 5)", desc: "الدوال، المتتاليات الهندسية والحسابية والاحتمالات" },
      { title: "الاقتصاد والمناجمنت (معامل 5)", desc: "فهم وحفظ السوق، النقود، البطالة، التضخم والقيادة" }
    ],
    teachers: [
      { subject: "main", label: "المحاسبة", teacher: "الأستاذ عبد الفتاح", topic: "تسيير محاسبي ومالي بكالوريا", query: "الأستاذ عبد الفتاح محاسبة بكالوريا الجزائر" },
      { subject: "main", label: "الاقتصاد والمناجمنت", teacher: "الأستاذ بوزيان", topic: "دروس وملخصات الاقتصاد", query: "الأستاذ بوزيان اقتصاد ومناجمنت بكالوريا" },
      { subject: "main", label: "الرياضيات", teacher: "الأستاذ نور الدين", topic: "رياضيات تسيير واقتصاد", query: "نور الدين رياضيات تسيير واقتصاد بكالوريا" },
      { subject: "other", label: "القانون", teacher: "دروس القانون BAC DZ", topic: "العقود والشركات التجارية", query: "دروس القانون بكالوريا تسيير واقتصاد الجزائر" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "تاريخ وجغرافيا", query: "بورنان تاريخ وجغرافيا بكالوريا" }
    ]
  },
  "آداب وفلسفة": {
    label: "آداب وفلسفة",
    goals: [
      { title: "الفلسفة (معامل 6)", desc: "إتقان المقالة الجدلية، الاستقصاء بالوضع، المقارنة وتحليل نص" },
      { title: "اللغة العربية وآدابها (معامل 6)", desc: "دراسة المدارس الشعرية، النثر العلمي، الإعراب والبلاغة" },
      { title: "التاريخ والجغرافيا (معامل 4)", desc: "تثبيت التواريخ، الشخصيات، الخرائط والرسوم البيانية" }
    ],
    teachers: [
      { subject: "main", label: "الفلسفة", teacher: "الأستاذ خليل سعيداني", topic: "مقالات فلسفة آداب وفلسفة", query: "خليل سعيداني فلسفة آداب وفلسفة بكالوريا" },
      { subject: "main", label: "الفلسفة", teacher: "الأستاذ بن الشيخ", topic: "منهجية وتحليل نصوص فلسفية", query: "الأستاذ بن الشيخ فلسفة بكالوريا" },
      { subject: "main", label: "اللغة العربية", teacher: "الأستاذ حيقون", topic: "الأدب العربي والبناء اللغوي", query: "الأستاذ حيقون أدب عربي آداب وفلسفة بكالوريا" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "تاريخ وجغرافيا آداب وفلسفة", query: "بورنان تاريخ وجغرافيا بكالوريا" },
      { subject: "other", label: "التربية الإسلامية", teacher: "الأستاذ شمس الدين", topic: "دروس الشريعة الإسلامية", query: "الأستاذ شمس الدين تربية إسلامية بكالوريا" }
    ]
  },
  "لغات أجنبية": {
    label: "لغات أجنبية",
    goals: [
      { title: "اللغة الإنجليزية والفرنسية (معامل 5 لكل منهما)", desc: "إتقان القواعد، فهم النصوص وكتابة الفقرات المنهجية" },
      { title: "اللغة الأجنبية الثالثة (معامل 4)", desc: "إسبانية / ألمانية / إيطالية — مفردات، قواعد ومواضيع سابقة" },
      { title: "اللغة العربية (معامل 5)", desc: "البناء الفكري واللغوي وتقويم نقدي" }
    ],
    teachers: [
      { subject: "main", label: "الإنجليزية", teacher: "English BAC DZ", topic: "Foreign Languages Units & Essays", query: "bac algerie english foreign languages unit 1" },
      { subject: "main", label: "الفرنسية", teacher: "Français BAC DZ", topic: "Texte historique et argumentatif", query: "bac algerie francais langues etrangeres" },
      { subject: "main", label: "اللغة العربية", teacher: "الأستاذ حيقون", topic: "دروس الأدب والبناء اللغوي", query: "الأستاذ حيقون لغة عربية بكالوريا" },
      { subject: "other", label: "اللغة الثالثة", teacher: "Spanish/German BAC DZ", topic: "مراجعة القواعد والمواضيع", query: "بكالوريا الجزائر لغات أجنبية لغة ثالثة" },
      { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "تاريخ وجغرافيا", query: "بورنان تاريخ وجغرافيا بكالوريا" }
    ]
  }
};

function getCurrentBranch() {
  const b = (state.userProfile && state.userProfile.branch) || "علوم تجريبية";
  return BRANCH_DATA[b] ? b : "علوم تجريبية";
}

// ================= مولّد البرنامج الكامل (23 أسبوعاً من الصفر إلى البكالوريا 2027) =================
const PROGRAM_START = new Date(2027, 0, 1); // الجمعة 1 جانفي 2027
const MONTHS_AR = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان"];

const WEEKLY_SYLLABUS = [
  // --- الشهر 1: التأسيس من الصفر (جانفي) ---
  {
    bio: { topic: "تركيب البروتين: الاستنساخ والترجمة من الصفر", bac: "بكالوريا 2016 و 2018", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش تركيب البروتين بكالوريا" },
    math: { topic: "النهايات (حالات عدم التعيين) والاستمرارية", bac: "بكالوريا 2015 و 2017", teacher: "الأستاذ نور الدين", q: "نور الدين النهايات والاستمرارية بكالوريا" },
    phy: { topic: "مكتسبات قبلية + المتابعة الزمنية (المعايرة والناقلية)", bac: "بكالوريا 2018 و 2019", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف المتابعة الزمنية بكالوريا" },
    isl: { topic: "العقيدة الإسلامية وأثرها + وسائل القرآن في تثبيت العقيدة", bac: "بكالوريا 2020 و 2021", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين تربية اسلامية بكالوريا" },
    arb: { topic: "البناء الفكري: عصر الضعف والانحطاط + شعر المنفى", bac: "بكالوريا 2018", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون شعر المنفى بكالوريا" },
    hist: { topic: "الحرب الباردة: معايير تشكل العالم وطبيعة الصراع", bac: "بكالوريا 2017 و 2019", teacher: "الأستاذ بورنان", q: "بورنان الحرب الباردة بكالوريا" },
    fr: { topic: "منهجية قراءة النص التاريخي (Texte Historique)", bac: "بكالوريا 2019", teacher: "Français BAC DZ", q: "texte historique bac algerie methode" },
    en: { topic: "قواعد الوحدة 1 (Ethics in Business) والمفردات", bac: "بكالوريا 2018", teacher: "English BAC DZ", q: "bac algerie english unit 1 ethics in business" },
    philo: { topic: "منهجية المقالة الجدلية + إشكالية السؤال العلمي والفلسفي", bac: "بكالوريا 2016", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني منهجية المقالة الجدلية بكالوريا" }
  },
  {
    bio: { topic: "العلاقة بين بنية ووظيفة البروتين + التمثيل الفراغي", bac: "بكالوريا 2019 (م1 و م2)", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف بنية البروتين بكالوريا" },
    math: { topic: "الاشتقاقية ومعادلة المماس + الفروع اللانهائية", bac: "بكالوريا 2019 و 2020", teacher: "الأستاذ جوفر", q: "جوفر الاشتقاقية ومعادلة المماس بكالوريا" },
    phy: { topic: "التحولات النووية: النشاط الإشعاعي وقانون التناقص", bac: "بكالوريا 2017 و 2020", teacher: "الأستاذ زيرق", q: "زيرق التحولات النووية بكالوريا" },
    isl: { topic: "الإسلام والرسالات السماوية + العقل في القرآن الكريم", bac: "بكالوريا 2022", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى شريعة بكالوريا" },
    arb: { topic: "الشعر السياسي التحرري (الثورة الجزائرية والقضية الفلسطينية)", bac: "بكالوريا 2020", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة الشعر السياسي بكالوريا" },
    hist: { topic: "الجغرافيا: التقدم والتخلف + المبادلات والتنقلات في العالم", bac: "بكالوريا 2020", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام التقدم والتخلف بكالوريا" },
    fr: { topic: "تقنية تلخيص النص (Compte Rendu Objectif)", bac: "بكالوريا 2020", teacher: "Français BAC DZ", q: "compte rendu objectif bac algerie" },
    en: { topic: "تطبيقات القواعد (Expressing Condition / Concession)", bac: "بكالوريا 2019", teacher: "English BAC DZ", q: "bac algerie english grammar expressing condition" },
    philo: { topic: "مقالة أصل الرياضيات (عقلي أم تجريبي) + حفظ الأقوال", bac: "بكالوريا 2018", teacher: "الأستاذ بن الشيخ", q: "الأستاذ بن الشيخ أصل الرياضيات بكالوريا" }
  },
  {
    bio: { topic: "النشاط الإنزيمي للبروتينات + تأثير درجة الحرارة والـ pH", bac: "بكالوريا 2020 و 2021", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش النشاط الانزيمي بكالوريا" },
    math: { topic: "الدالة الأسية: الخواص الجبرية، المعادلات والنهايات الشهيرة", bac: "بكالوريا 2018 و 2021", teacher: "الأستاذ نور الدين", q: "نور الدين الدالة الاسية بكالوريا" },
    phy: { topic: "الانشطار والاندماج النووي + الحصيلة الطاقوية", bac: "بكالوريا 2021 و 2022", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف الانشطار والاندماج بكالوريا" },
    isl: { topic: "مقاصد الشريعة الإسلامية + منهج الإسلام في محاربة الانحراف", bac: "بكالوريا 2023", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين مقاصد الشريعة بكالوريا" },
    arb: { topic: "ظاهرة الالتزام في الشعر العربي الحديث + التقييم النقدي", bac: "بكالوريا 2021", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون الالتزام في الشعر بكالوريا" },
    hist: { topic: "التعايش السلمي والانفراج الدولي + سقوط الاتحاد السوفياتي", bac: "بكالوريا 2021", teacher: "الأستاذ بورنان", q: "بورنان التعايش السلمي بكالوريا" },
    fr: { topic: "النص الحجاجي (Texte Argumentatif) ومؤشرات الرأي", bac: "بكالوريا 2021", teacher: "Français BAC DZ", q: "texte argumentatif bac algerie" },
    en: { topic: "الوحدة 2 (Safety First) + قواعد (Passive Voice / Modals)", bac: "بكالوريا 2020", teacher: "English BAC DZ", q: "bac algerie english unit 2 safety first" },
    philo: { topic: "منهجية الاستقصاء بالوضع + تطبيق على مقالة الرياضيات", bac: "بكالوريا 2019", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني الاستقصاء بالوضع بكالوريا" }
  },
  {
    bio: { topic: "مراجعة شاملة للوحدة 1، 2، 3 (تركيب البروتين + البنية + الإنزيمات)", bac: "بكالوريا 2022 و 2023", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف مراجعة الانزيمات بكالوريا" },
    math: { topic: "دراسة دوال أسية شاملة + المناقشة البيانية بأنواعها", bac: "بكالوريا 2022 و 2023", teacher: "الأستاذ نور الدين", q: "نور الدين المناقشة البيانية بكالوريا" },
    phy: { topic: "الظواهر الكهربائية: ثنائي القطب RC (المعادلات التفاضلية)", bac: "بكالوريا 2018 و 2019", teacher: "الأستاذ زيرق", q: "زيرق ثنائي القطب RC بكالوريا" },
    isl: { topic: "المساواة أمام أحكام الشريعة + العمل والإنتاج في الإسلام", bac: "بكالوريا 2019", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى المساواة بكالوريا" },
    arb: { topic: "الحزن والألم والرمزية في الشعر المعاصر + البناء اللغوي", bac: "بكالوريا 2022", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة الشعر المعاصر بكالوريا" },
    hist: { topic: "القوى الاقتصادية الكبرى: الولايات المتحدة الأمريكية", bac: "بكالوريا 2022", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام الولايات المتحدة بكالوريا" },
    fr: { topic: "حل موضوع بكالوريا 2022 كامل في اللغة الفرنسية", bac: "بكالوريا 2022", teacher: "Français BAC DZ", q: "sujet bac francais 2022 algerie" },
    en: { topic: "حل موضوع بكالوريا 2021 كامل في اللغة الإنجليزية", bac: "بكالوريا 2021", teacher: "English BAC DZ", q: "sujet bac anglais 2021 algerie" },
    philo: { topic: "مقالة العلوم التجريبية (الاستقراء والفرضية العلمية)", bac: "بكالوريا 2020", teacher: "الأستاذ بن الشيخ", q: "الأستاذ بن الشيخ العلوم التجريبية بكالوريا" }
  },
  // --- الشهر 2: التعمق في الوحدات الأساسية (فيفري) ---
  {
    bio: { topic: "دور البروتينات في الدفاع عن الذات: اللا نوعية والخلطية", bac: "بكالوريا 2017 و 2019", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش المناعة الخلطية بكالوريا" },
    math: { topic: "الدالة اللوغاريتمية (ln): الخواص، النهايات والاشتقاق", bac: "بكالوريا 2016 و 2018", teacher: "الأستاذ جوفر", q: "جوفر الدالة اللوغاريتمية بكالوريا" },
    phy: { topic: "الظواهر الكهربائية: الوشيعة RL + الطاقة المخزنة", bac: "بكالوريا 2020 و 2021", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف الوشيعة RL بكالوريا" },
    isl: { topic: "الصحة النفسية والجسمية في القرآن + من مصادر التشريع (الإجماع)", bac: "بكالوريا 2021", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين مصادر التشريع بكالوريا" },
    arb: { topic: "النثر العلمي المتأدب + المقال في العصر الحديث", bac: "بكالوريا 2019", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون النثر العلمي بكالوريا" },
    hist: { topic: "الثورة الجزائرية: ظروف اندلاعها واستراتيجية تنفيذها داخلياً", bac: "بكالوريا 2018 و 2020", teacher: "الأستاذ بورنان", q: "بورنان الثورة الجزائرية بكالوريا" },
    fr: { topic: "النداء (L'Appel) وبنيته اللغوية في مواضيع البكالوريا", bac: "بكالوريا 2018", teacher: "Français BAC DZ", q: "l appel bac algerie francais" },
    en: { topic: "الوحدة 3 (Astronomy) + قواعد (Reported Speech / Cause & Effect)", bac: "بكالوريا 2022", teacher: "English BAC DZ", q: "bac algerie english unit 3 astronomy" },
    philo: { topic: "مقالة الحتمية واللاحتمية في الفيزياء المعاصرة", bac: "بكالوريا 2021", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني الحتمية واللاحتمية بكالوريا" }
  },
  {
    bio: { topic: "المناعة الخلوية + فقدان المناعة المكتسبة (VIH)", bac: "بكالوريا 2021 و 2022", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف المناعة الخلوية و VIH بكالوريا" },
    math: { topic: "مسائل شاملة في الدالة اللوغاريتمية والدوال المساعدة", bac: "بكالوريا 2021 و 2024", teacher: "الأستاذ نور الدين", q: "نور الدين مسائل الدالة اللوغاريتمية بكالوريا" },
    phy: { topic: "تطور جملة كيميائية نحو حالة التوازن: الأحماض والأسس (pH)", bac: "بكالوريا 2018 و 2019", teacher: "الأستاذ زيرق", q: "زيرق الاحماض والاسس بكالوريا" },
    isl: { topic: "القياس والمصلحة المرسلة + القيم في القرآن الكريم", bac: "بكالوريا 2022", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى القيم في القران بكالوريا" },
    arb: { topic: "الإعراب اللفظي والتقديري + الجمل التي لها محل من الإعراب", bac: "بكالوريا 2020 و 2021", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة الجمل التي لها محل بكالوريا" },
    hist: { topic: "الاستراتيجية الخارجية للثورة + مخططات ديغول ومفاوضات إيفيان", bac: "بكالوريا 2022", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام مفاوضات ايفيان بكالوريا" },
    fr: { topic: "حل تمرين القواعد والصياغة (Lexique et Syntaxe) من البكالوريات", bac: "بكالوريا 2023", teacher: "Français BAC DZ", q: "grammaire bac francais algerie" },
    en: { topic: "كتابة الفقرات (Written Expression) الجاهزة للوحدات الثلاث", bac: "بكالوريا 2023", teacher: "English BAC DZ", q: "written expression bac algerie english" },
    philo: { topic: "مقالة البيولوجيا (تطبيق المنهج التجريبي على المادة الحية)", bac: "بكالوريا 2022", teacher: "الأستاذ بن الشيخ", q: "الأستاذ بن الشيخ البيولوجيا بكالوريا" }
  },
   {
    week: 7, title: "الأسبوع 7: المتتاليات العددية، المعايرة pH مترية والاتصال العصبي", focus: "الاتصال العصبي، المتتاليات العددية، المعايرة pH مترية",
    bio: { topic: "دور البروتينات في الاتصال العصبي: كمون الراحة والعمل", bac: "بكالوريا 2018 و 2020", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش الاتصال العصبي بكالوريا" },
    math: { topic: "المتتاليات العددية: البرهان بالتراجع، الرتابة والتقارب", bac: "بكالوريا 2015 و 2017", teacher: "الأستاذ نور الدين", q: "نور الدين المتتاليات العددية بكالوريا" },
    phy: { topic: "المعايرة الـ pH مترية ونقطة التكافؤ وثابت الحموضة Ka", bac: "بكالوريا 2021 و 2023", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف المعايرة pH مترية بكالوريا" },
    isl: { topic: "الوقف في الإسلام + الربا وأحكامه ومشكلة الفائدة", bac: "بكالوريا 2023", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين الربا والوقف بكالوريا" },
    arb: { topic: "الجمل التي لا محل لها من الإعراب + الصور البيانية", bac: "بكالوريا 2022", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون الصور البيانية بكالوريا" },
    hist: { topic: "الجغرافيا: الاتحاد الأوروبي + إقليم الراين", bac: "بكالوريا 2021", teacher: "الأستاذ بورنان", q: "بورنان الاتحاد الاوروبي بكالوريا" },
    fr: { topic: "حل موضوع بكالوريا 2021 كامل في الفرنسية مع التصحيح", bac: "بكالوريا 2021", teacher: "Français BAC DZ", q: "sujet bac francais 2021 algerie" },
    en: { topic: "حل موضوع بكالوريا 2022 كامل في الإنجليزية مع التصحيح", bac: "بكالوريا 2022", teacher: "English BAC DZ", q: "sujet bac anglais 2022 algerie" },
    philo: { topic: "مقالة العلوم الإنسانية (التاريخ وعلم النفس)", bac: "بكالوريا 2017", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني العلوم الانسانية بكالوريا" }
  },
  {
    week: 8, title: "الأسبوع 8: المتتاليات الحسابية والهندسية، الكواكب والمشابك", focus: "المشابك والمخدرات، الحسابية والهندسية، الكواكب والأقمار",
    bio: { topic: "المشابك وتأثير المخدرات والسموم على النقل المشبكي", bac: "بكالوريا 2021 و 2023", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف المشابك والمخدرات بكالوريا" },
    math: { topic: "المتتاليات الحسابية والهندسية (المجاميع والجداءات)", bac: "بكالوريا 2019 و 2022", teacher: "الأستاذ جوفر", q: "جوفر المتتاليات الحسابية والهندسية بكالوريا" },
    phy: { topic: "تطور جملة ميكانيكية: قوانين نيوتن وحركة الكواكب والأقمار", bac: "بكالوريا 2018 و 2020", teacher: "الأستاذ زيرق", q: "زيرق حركة الكواكب والاقمار بكالوريا" },
    isl: { topic: "المعاملات المالية الجائزة (بيع المرابحة، التقسيط، الصرف)", bac: "بكالوريا 2024", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى المعاملات المالية بكالوريا" },
    arb: { topic: "المسرحية والقصة في الأدب الجزائري والعربي + البلاغة", bac: "بكالوريا 2023", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة المسرحية والقصة بكالوريا" },
    hist: { topic: "شرق وجنوب شرق آسيا + البترول والقمح في الاقتصاد العالمي", bac: "بكالوريا 2023", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام شرق وجنوب شرق اسيا بكالوريا" },
    fr: { topic: "مراجعة شاملة لأزمنة الأفعال وروابط السبب والنتيجة", bac: "بكالوريا 2020", teacher: "Français BAC DZ", q: "rapports logiques bac francais algerie" },
    en: { topic: "إتقان النطق (Pronunciation: Final -ed / -s / Syllable Stress)", bac: "بكالوريا 2020", teacher: "English BAC DZ", q: "pronunciation final ed s stress bac english" },
    philo: { topic: "مقالة الشعور بالأنا والشعور بالغير", bac: "بكالوريا 2020", teacher: "الأستاذ بن الشيخ", q: "الأستاذ بن الشيخ الشعور بالانا والغير بكالوريا" }
  },
  {
    week: 9, title: "الأسبوع 9: التركيب الضوئي، السقوط والقذيفة والمتتاليات", focus: "التركيب الضوئي، المتتاليات والدوال، السقوط والقذيفة",
    bio: { topic: "التركيب الضوئي: المرحلة الكيموضوئية والكيموحيوية (حلقة كالفن)", bac: "بكالوريا 2019 و 2021", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش التركيب الضوئي بكالوريا" },
    math: { topic: "المتتاليات المرتبطة بالدوال والبرهان على التقارب", bac: "بكالوريا 2023 و 2024", teacher: "الأستاذ نور الدين", q: "نور الدين المتتاليات المرتبطة بالدوال بكالوريا" },
    phy: { topic: "السقوط الشاقلي والحر + حركة القذيفة في حقل الجاذبية", bac: "بكالوريا 2021 و 2022", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف السقوط الشاقلي والقذيفة بكالوريا" },
    isl: { topic: "الحرية الشخصية ومدى ارتباطها بحقوق الآخرين + النسب والتبني", bac: "بكالوريا 2021", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين النسب والتبني بكالوريا" },
    arb: { topic: "حل موضوع بكالوريا 2023 كامل في اللغة العربية", bac: "بكالوريا 2023", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون حل بكالوريا 2023 لغة عربية" },
    hist: { topic: "حركة عدم الانحياز وتصفية الاستعمار + الثورة الكوبية والمصرية", bac: "بكالوريا 2019", teacher: "الأستاذ بورنان", q: "بورنان حركات التحرر بكالوريا" },
    fr: { topic: "حل موضوع بكالوريا 2024 في اللغة الفرنسية", bac: "بكالوريا 2024", teacher: "Français BAC DZ", q: "sujet bac francais 2024 algerie" },
    en: { topic: "حل موضوع بكالوريا 2024 في اللغة الإنجليزية", bac: "بكالوريا 2024", teacher: "English BAC DZ", q: "sujet bac anglais 2024 algerie" },
    philo: { topic: "مقالة الحرية والمسؤولية (الجبرية والاختيار)", bac: "بكالوريا 2019", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني الحرية والمسؤولية بكالوريا" }
  },
  {
    week: 10, title: "الأسبوع 10: الدوال الأصلية والتكامل، التنفس والمستوي المائل", focus: "التنفس والتخمر، الدوال الأصلية والتكامل، المستوي المائل",
    bio: { topic: "التنفس والتخمر (تحويل الطاقة الكامنة في الجزيئات العضوية)", bac: "بكالوريا 2020 و 2022", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف التنفس والتخمر بكالوريا" },
    math: { topic: "الدوال الأصلية والحساب التكاملي (المكاملة بالتجزئة والمساحات)", bac: "بكالوريا 2017 و 2019", teacher: "الأستاذ نور الدين", q: "نور الدين الدوال الاصلية والتكامل بكالوريا" },
    phy: { topic: "المستوي المائل والأفقي + الاهتزازات الميكانيكية", bac: "بكالوريا 2023 و 2024", teacher: "الأستاذ زيرق", q: "زيرق المستوي المائل والاهتزازات بكالوريا" },
    isl: { topic: "العلاقات الاجتماعية بين المسلمين وغيرهم + خطبة حجة الوداع", bac: "بكالوريا 2022", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى خطبة حجة الوداع بكالوريا" },
    arb: { topic: "مراجعة العروض والبحور الشعرية + التلخيص", bac: "بكالوريا 2021", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة العروض والتلخيص بكالوريا" },
    hist: { topic: "استعادة السيادة الوطنية وبناء الدولة الجزائرية + القضية الفلسطينية", bac: "بكالوريا 2023", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام استعادة السيادة بكالوريا" },
    fr: { topic: "كتابة الـ Compte Rendu Critique للشعب العلمية", bac: "بكالوريا 2023", teacher: "Français BAC DZ", q: "compte rendu critique bac algerie" },
    en: { topic: "مراجعة شاملة لأزمنة الأفعال (Tenses) والروابط المنطقية", bac: "بكالوريا 2019", teacher: "English BAC DZ", q: "tenses revision bac algerie english" },
    philo: { topic: "مقالة العنف والتسامح + مقالة العولمة والتنوع الثقافي", bac: "بكالوريا 2021", teacher: "الأستاذ بن الشيخ", q: "الأستاذ بن الشيخ العنف والتسامح بكالوريا" }
  },
  {
    week: 11, title: "الأسبوع 11: المعادلات التفاضلية، الأسترة والجيولوجيا", focus: "الجيولوجيا، المعادلات التفاضلية، الأسترة والتصبن",
    bio: { topic: "الجيولوجيا: بنية الكرة الأرضية والتكتونية العامة", bac: "بكالوريا 2018 و 2019", teacher: "الأستاذ شاوش", q: "الأستاذ شاوش الجيولوجيا بكالوريا" },
    math: { topic: "المعادلات التفاضلية من الرتبة الأولى + تطبيقات التكامل", bac: "بكالوريا 2021 و 2023", teacher: "الأستاذ جوفر", q: "جوفر المعادلات التفاضلية بكالوريا" },
    phy: { topic: "مراقبة تطور جملة كيميائية: الأسترة، التصبن والمردود", bac: "بكالوريا 2016 و 2019", teacher: "الأستاذ عبد اللطيف", q: "الأستاذ عبد اللطيف الاسترة والتصبن بكالوريا" },
    isl: { topic: "حل مواضيع بكالوريا 2018 و 2019 كاملة في العلوم الإسلامية", bac: "بكالوريا 2018 و 2019", teacher: "الأستاذ شمس الدين", q: "الأستاذ شمس الدين حل بكالوريا شريعة" },
    arb: { topic: "حل موضوع بكالوريا 2024 كامل في اللغة العربية", bac: "بكالوريا 2024", teacher: "الأستاذ حيقون", q: "الأستاذ حيقون حل بكالوريا 2024 لغة عربية" },
    hist: { topic: "التعليق على الجداول والرسومات البيانية + الخرائط الصماء", bac: "بكالوريا 2024", teacher: "الأستاذ بورنان", q: "بورنان التعليق على الجداول والخرائط بكالوريا" },
    fr: { topic: "حل موضوع بكالوريا 2020 في اللغة الفرنسية", bac: "بكالوريا 2020", teacher: "Français BAC DZ", q: "sujet bac francais 2020 algerie" },
    en: { topic: "حل موضوع بكالوريا 2018 في اللغة الإنجليزية", bac: "بكالوريا 2018", teacher: "English BAC DZ", q: "sujet bac anglais 2018 algerie" },
    philo: { topic: "مقالة الأنظمة الاقتصادية (الرأسمالية والاشتراكية)", bac: "بكالوريا 2023", teacher: "الأستاذ خليل سعيداني", q: "خليل سعيداني الانظمة الاقتصادية بكالوريا" }
  },
  {
    week: 12, title: "الأسبوع 12: الاحتمالات والمسعى العلمي ومراجعة الفيزياء", focus: "المسعى العلمي، الاحتمالات والعد، البروتوكولات التجريبية",
    bio: { topic: "حل تمارين الاستدلال والمسعى العلمي في المناعة والاتصال العصبي", bac: "بكالوريا 2024 (م1 و م2)", teacher: "الأستاذة كتفي شريف", q: "الأستاذة كتفي شريف المسعى العلمي بكالوريا" },
    math: { topic: "الاحتمالات: العد، التوفيقات، الاحتمال الشرطي وشجرة الاحتمالات", bac: "بكالوريا 2018 و 2020", teacher: "الأستاذ نور الدين", q: "نور الدين الاحتمالات بكالوريا" },
    phy: { topic: "مراجعة شاملة للوحدات الأربع الأولى (بروتوكولات تجريبية)", bac: "بكالوريا 2022 و 2024", teacher: "الأستاذ زيرق", q: "زيرق البروتوكولات التجريبية فيزياء بكالوريا" },
    isl: { topic: "حل مواضيع بكالوريا 2020 و 2021 كاملة في العلوم الإسلامية", bac: "بكالوريا 2020 و 2021", teacher: "الأستاذ بن عيسى", q: "الأستاذ بن عيسى حل بكالوريا 2021 شريعة" },
    arb: { topic: "مراجعة القواعد النحوية والصرفية الأكثر تكراراً في البكالوريا", bac: "بكالوريا 2019", teacher: "الأستاذ بوعزة", q: "الأستاذ بوعزة مراجعة القواعد بكالوريا" },
    hist: { topic: "مراجعة التواريخ المعلمية والشخصيات للوحدتين 1 و 2", bac: "بكالوريا 2022", teacher: "الأستاذ عادل إسلام", q: "الأستاذ عادل إسلام تواريخ وشخصيات بكالوريا" },
    fr: { topic: "مراجعة المصطلحات التاريخية والحجاجية في الفرنسية", bac: "بكالوريا 2019", teacher: "Français BAC DZ", q: "vocabulaire bac francais algerie" },


const featuredTeachers = [
  { subject: "bio", label: "علوم الطبيعة", teacher: "الأستاذ شاوش", topic: "دروس وتمارين العلوم التجريبية", query: "الأستاذ شاوش علوم طبيعية بكالوريا الجزائر" },
  { subject: "bio", label: "علوم الطبيعة", teacher: "الأستاذة كتفي شريف", topic: "تركيب البروتين والمنهجية", query: "الأستاذة كتفي شريف علوم طبيعية بكالوريا" },
  { subject: "math", label: "الرياضيات", teacher: "الأستاذ نور الدين", topic: "الدوال والنهايات والاحتمالات", query: "نور الدين رياضيات بكالوريا النهايات" },
  { subject: "math", label: "الرياضيات", teacher: "الأستاذ جوفر", topic: "المراجعة الشاملة للرياضيات", query: "جوفر رياضيات بكالوريا الجزائر" },
  { subject: "phy", label: "الفيزياء", teacher: "الأستاذ عبد اللطيف", topic: "دروس الفيزياء والتمارين المحلولة", query: "الأستاذ عبد اللطيف فيزياء بكالوريا الجزائر" },
  { subject: "phy", label: "الفيزياء", teacher: "الأستاذ زيرق", topic: "المتابعة الزمنية والوحدات", query: "زيرق فيزياء بكالوريا المتابعة الزمنية" },
  { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ بورنان", topic: "التاريخ والجغرافيا للبكالوريا", query: "بورنان تاريخ وجغرافيا بكالوريا" },
  { subject: "other", label: "الاجتماعيات", teacher: "الأستاذ عادل إسلام", topic: "ملخصات وتواريخ الاجتماعيات", query: "الأستاذ عادل إسلام تاريخ وجغرافيا بكالوريا" },
  { subject: "other", label: "الفلسفة", teacher: "الأستاذ خليل سعيداني", topic: "منهجية المقالة الفلسفية", query: "خليل سعيداني فلسفة بكالوريا" },
  { subject: "other", label: "الفلسفة", teacher: "الأستاذ بن الشيخ", topic: "مقالات فلسفة علوم تجريبية", query: "الأستاذ بن الشيخ فلسفة بكالوريا" },
  { subject: "other", label: "اللغة العربية", teacher: "الأستاذ حيقون", topic: "البناء اللغوي والفكري", query: "الأستاذ حيقون لغة عربية بكالوريا" },
  { subject: "other", label: "اللغة العربية", teacher: "الأستاذ بوعزة", topic: "حل مواضيع اللغة العربية", query: "الأستاذ بوعزة لغة عربية بكالوريا" },
  { subject: "other", label: "التربية الإسلامية", teacher: "الأستاذ شمس الدين", topic: "دروس الشريعة الإسلامية", query: "الأستاذ شمس الدين تربية إسلامية بكالوريا" },
  { subject: "other", label: "التربية الإسلامية", teacher: "الأستاذ بن عيسى", topic: "ملخصات ومواضيع الشريعة", query: "الأستاذ بن عيسى تربية إسلامية بكالوريا" },
  { subject: "other", label: "الإنجليزية", teacher: "English BAC DZ", topic: "قواعد ومواضيع الإنجليزية", query: "bac algerie english grammar unit 1" },
  { subject: "other", label: "الفرنسية", teacher: "Français BAC DZ", topic: "منهجية النص التاريخي والحجاجي", query: "texte historique bac algerie methode" }
];

const viewMeta = {
  home: { title: "مساء الخير، بطل! 👋", sub: "اختر الصفحة التي تريد الدخول إليها." },
  goals: { title: "أهداف شعبتي", sub: "الأهداف الأساسية وميثاق الاستمرارية." },
  planner: { title: "خطة الأسبوع الأول", sub: "نظام 6 ساعات يومياً — مادة رئيسية 4 س + ثانوية 2 س." },
  subjects: { title: "الفيديوهات والموارد", sub: "أشهر الأساتذة الجزائريين ومواضيع البكالوريا الرسمية." },
  progress: { title: "تقدم المجموعة", sub: "متابعة ترتيب وساعات إنجاز الأصدقاء (مباشر أونلاين)." },
  chat: { title: "محادثة الأصدقاء", sub: "دردشة مباشرة أونلاين مع المجموعة." }
};

function defaultState() {
  return {
    activeMember: "أنا",
    members: ["أنا"],
    progress: {},
    customVideos: {},
    examDate: "",
    userProfile: null,
    rescueDays: {},
    chat: [
      { author: "BAC 2027", text: "أهلاً بكم! الانطلاقة يوم 1 جانفي 2027 بنظام 6 ساعات يومياً وفيديو لكل مهمة.", time: "الآن" }
    ]
  };
}

let state = loadState();
let currentDay = 0;

function syncMemberToCloud(name) {
  if (!window.fbDB || !name || name === "أنا") return;
  const safeKey = encodeURIComponent(name).replace(/\./g, "%2E");
  window.fbDB.ref("bac2027/members/" + safeKey).set({
    name: name,
    progress: getMemberProgress(name),
    updatedAt: Date.now()
  });
}

function initFirebaseRealtime() {
  if (!window.fbDB) return;

  window.fbDB.ref("bac2027/members").on("value", (snapshot) => {
   const data = snapshot.val() || {};
  const currentName =
    (window.fbAuth && window.fbAuth.currentUser && (window.fbAuth.currentUser.displayName || window.fbAuth.currentUser.email)) ||
    state.activeMember ||
    "أنا";

  state.activeMember = currentName;
  state.members = [currentName];

  Object.values(data).forEach((item) => {
    if (!item || !item.name) return;
    if (item.name === currentName) {
      state.progress[item.name] = item.progress || {};
    }
  });

  saveState();
  renderMemberSelect();
  renderLeaderboard();

  const memberSelect = document.querySelector("#memberSelect, .member-select, select[name='member']");
  if (memberSelect) {
    memberSelect.value = currentName;
    memberSelect.disabled = true;
    memberSelect.style.pointerEvents = "none";
  }
});

  window.fbDB.ref("bac2027/chat").limitToLast(100).on("value", (snapshot) => {
    const data = snapshot.val();
    if (data) {
      state.chat = Object.values(data);
      saveState();
      renderChat();
    }
  });

  if (state.activeMember && state.activeMember !== "أنا") {
    syncMemberToCloud(state.activeMember);
  }
}

const PROGRAM_START_DATE = new Date("2027-01-01T00:00:00");

const WEEKLY_THEMES = [
  { week: 1, title: "الأسبوع 1: الانطلاقة وتثبيت الأساسيات", focus: "الدوال، تركيب البروتين، المتابعة الزمنية" },
  { week: 2, title: "الأسبوع 2: تعميق الفهم والمنهجية", focus: "الاشتقاقية، الإنزيمات، التحولات النووية" },
  { week: 3, title: "الأسبوع 3: التدريب على المواضيع النموذجية", focus: "المتتاليات، المناعة، الظواهر الكهربائية" },
  { week: 4, title: "الأسبوع 4: مراجعة شهرية شاملة وتقييم", focus: "حل بكالوريات سابقة وتصحيح الأخطاء" }
];

function getAutoWeekNumber() {
  const now = new Date();
  const diffDays = Math.floor((now - PROGRAM_START_DATE) / 86400000);
  if (diffDays < 0) return 1;
  return (Math.floor(diffDays / 7) % WEEKLY_THEMES.length) + 1;
}

function getActiveWeekNumber() {
  return state.selectedWeek || getAutoWeekNumber();
}

function formatArabicDate(dateObj) {
  const months = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  return `${dateObj.getDate()} ${months[dateObj.getMonth()]}`;
}

function applyAutoWeeklyDates() {
  const activeWeek = getActiveWeekNumber();
  const theme = WEEKLY_THEMES[(activeWeek - 1) % WEEKLY_THEMES.length];
  const weekOffsetDays = (activeWeek - 1) * 7;

  plan.forEach((dayObj, idx) => {
    const d = new Date(PROGRAM_START_DATE);
    d.setDate(PROGRAM_START_DATE.getDate() + weekOffsetDays + idx);
    dayObj.date = formatArabicDate(d);
    dayObj.week = activeWeek;
  });

  const heading = document.getElementById("plannerWeekHeading");
  const sub = document.getElementById("plannerWeekSub");
  const badge = document.getElementById("autoWeekBadge");
  if (heading) heading.textContent = theme.title;
  if (sub) sub.textContent = `تحديث تلقائي كل أسبوع • التركيز: ${theme.focus}`;
  if (badge) badge.textContent = `تلقائي: الأسبوع ${getAutoWeekNumber()}`;

  const sel = document.getElementById("weekSelect");
  if (sel) sel.value = String(activeWeek);
}

let activeVideoSubject = "all";
let currentModalTask = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function extractYouTubeId(url) {
  if (!url) return "";
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : "";
}

function openVideoModal(task) {
  currentModalTask = task;
  const savedUrl = state.customVideos[task.id] || "";
  const ytId = extractYouTubeId(savedUrl);
  const searchUrl = YT_SEARCH_BASE + encodeURIComponent(task.query || task.title);

  document.getElementById("modalTaskTitle").textContent = task.title;
  document.getElementById("modalTeacherInfo").textContent = `${task.teacher || "أستاذ BAC"} • ${task.time}`;
  document.getElementById("openYoutubeExternal").href = savedUrl || searchUrl;
  document.getElementById("customVideoUrlInput").value = savedUrl;

  const wrap = document.getElementById("videoEmbedWrap");
  if (ytId) {
    wrap.innerHTML = `<iframe src="https://youtube.com{ytId}" allowfullscreen loading="lazy"></iframe>`;
  } else {
    wrap.innerHTML = `
      <div class="video-placeholder">
        <strong>لا يوجد رابط فيديو مباشر محفوظ لهذه المهمة بعد</strong>
        <span>يمكنك فتح بحث YouTube المباشر بالزر أدناه، أو لصق رابط فيديو YouTube وحفظه ليظهر هنا مباشرة.</span>
      </div>
    `;
  }
  document.getElementById("videoModal").classList.add("open");
}

function closeVideoModal() {
  document.getElementById("videoModal").classList.remove("open");
  document.getElementById("videoEmbedWrap").innerHTML = "";
  currentModalTask = null;
}
function normalizeName(name) {
  return (name || "").trim().replace(/\s+/g, " ").toLowerCase();
}

function isNameTaken(name, excludeName = null) {
  const target = normalizeName(name);
  const excl = excludeName ? normalizeName(excludeName) : null;
  return state.members.some(m => {
    const nm = normalizeName(m);
    if (nm === "أنا") return false;
    if (excl && nm === excl) return false;
    return nm === target;
  });
}

function isAdmin(name) {
  if (!name) return false;
  const n = name.trim();
  return n === "معتز" || n.includes("معتز");
}

function getMemberProgress(name) {
  if (!state.progress[name]) state.progress[name] = {};
  return state.progress[name];
}

function calcMemberStats(name) {
  const mp = getMemberProgress(name);
  let totalTasks = 0, doneTasks = 0, doneMins = 0, doneDays = 0;
  plan.forEach(p => {
    const all = [...p.mainTasks, ...p.subTasks];
    totalTasks += all.length;
    const d = all.filter(t => mp[t.id]);
    doneTasks += d.length;
    doneMins += d.reduce((acc, t) => acc + t.mins, 0);
    if (d.length === all.length) doneDays++;
  });
  return {
    pct: totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0,
    doneTasks,
    totalTasks,
    hours: Math.round((doneMins / 60) * 10) / 10,
    doneDays
  };
}

function switchView(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  const target = document.getElementById(view + "View");
  if (target) target.classList.remove("hidden");

  document.querySelectorAll("#nav .nav-item, #mobileBottomNav .mbn-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  if (viewMeta[view]) {
    document.getElementById("pageTitle").textContent = viewMeta[view].title;
    document.getElementById("pageSubtitle").textContent = viewMeta[view].sub;
  }
  setSidebarOpen(false);
}

function renderMemberSelect() {
  const sel = document.getElementById("memberSelect");
  sel.innerHTML = "";
  state.members.forEach(m => {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = m;
    if (m === state.activeMember) opt.selected = true;
    sel.appendChild(opt);
  });
  const av = document.getElementById("profileAvatar");
  if (isAdmin(state.activeMember)) {
    av.textContent = "👑";
    av.classList.add("admin-avatar");
  } else {
    av.textContent = state.activeMember.charAt(0) || "ط";
    av.classList.remove("admin-avatar");
  }
}

function renderTabs() {
  const tabs = document.getElementById("dayTabs");
  tabs.innerHTML = "";
  plan.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (idx === currentDay ? " active" : "");
    btn.textContent = `${p.day} (${p.date})`;
    btn.addEventListener("click", () => {
      currentDay = idx;
      renderTabs();
      renderTasks();
      renderStats();
    });
    tabs.appendChild(btn);
  });
}

function createTaskEl(task) {
  const mp = getMemberProgress(state.activeMember);
  const checked = !!mp[task.id];
  const hasCustom = !!state.customVideos[task.id];
  const div = document.createElement("div");
  div.className = "task" + (checked ? " done-item" : "");
  const chkId = `chk_${task.id}_${Math.random().toString(36).slice(2,6)}`;
  div.innerHTML = `
    <input type="checkbox" id="${chkId}" ${checked ? "checked" : ""}>
    <label for="${chkId}">${task.title}<small>${task.time} • ${task.teacher || "أستاذ BAC"}</small></label>
    <div class="task-actions">
      <button type="button" class="video-btn ${hasCustom ? "custom-saved" : ""}">▶ ${hasCustom ? "فيديو محفوظ" : "فيديو"}</button>
    </div>
  `;
  const input = div.querySelector("input");
  input.addEventListener("change", (e) => {
    mp[task.id] = e.target.checked;
    saveState();
    syncMemberToCloud(state.activeMember);
    renderTasks();
    renderStats();
    renderLeaderboard();
  });
  div.querySelector(".video-btn").addEventListener("click", () => openVideoModal(task));
  return div;
}

function renderTasks() {
  const dayObj = plan[currentDay];
  const hds = document.getElementById("homeDaySubtitle");
  if (hds) hds.textContent = `${dayObj.day} (${dayObj.date}) — ${dayObj.main}`;
  document.getElementById("mainTitle").textContent = dayObj.main;
  document.getElementById("subTitle").textContent = dayObj.sub;

  const mainWrap = document.getElementById("mainTasks");
  const subWrap = document.getElementById("subTasks");
  const homeWrap = document.getElementById("homeTodayTasks");
  mainWrap.innerHTML = "";
  subWrap.innerHTML = "";
  if (homeWrap) homeWrap.innerHTML = "";

  dayObj.mainTasks.forEach(t => {
    mainWrap.appendChild(createTaskEl(t));
    if (homeWrap) homeWrap.appendChild(createTaskEl(t));
  });
  dayObj.subTasks.forEach(t => {
    subWrap.appendChild(createTaskEl(t));
    if (homeWrap) homeWrap.appendChild(createTaskEl(t));
  });
}

function renderStats() {
  const mp = getMemberProgress(state.activeMember);
  const dayObj = plan[currentDay];
  const allToday = [...dayObj.mainTasks, ...dayObj.subTasks];
  const doneToday = allToday.filter(t => mp[t.id]).length;
  const todayPct = allToday.length ? Math.round((doneToday / allToday.length) * 100) : 0;

  document.getElementById("todayPct").textContent = todayPct + "%";
  document.getElementById("todayDoneText").textContent = `${doneToday} / ${allToday.length} مهام مكتملة`;

  const ms = calcMemberStats(state.activeMember);
  document.getElementById("totalHours").textContent = ms.hours + " س";
  document.getElementById("completedDays").textContent = `${ms.doneDays} / ${plan.length}`;
}

function renderLeaderboard() {
  const list = document.getElementById("membersList");
  list.innerHTML = "";
  const ranked = state.members
    .map(name => ({ name, ...calcMemberStats(name) }))
    .sort((a, b) => b.pct - a.pct || b.hours - a.hours);

  const avg = ranked.length ? Math.round(ranked.reduce((s, x) => s + x.pct, 0) / ranked.length) : 0;
  document.getElementById("groupAverage").textContent = avg + "%";
  const gam = document.getElementById("groupAvgMini"); if (gam) gam.textContent = avg + "%";
  document.getElementById("groupBar").style.width = avg + "%";
  document.getElementById("memberCount").textContent = ranked.length === 1 ? "عضو واحد (أنت)" : `${ranked.length} أعضاء`;
  const mcm = document.getElementById("memberCountMini"); if (mcm) mcm.textContent = ranked.length === 1 ? "1 عضو" : `${ranked.length} أعضاء`;

  ranked.forEach((item, idx) => {
    const row = document.createElement("div");
    const admin = isAdmin(item.name);
    row.className = "member-row" + (admin ? " admin-row" : "");
    row.innerHTML = `
      <div class="member-rank">${admin ? "👑" : idx + 1}</div>
      <div class="member-info">
        <strong>${item.name}${admin ? ' <span class="admin-badge">👑 عمي • المؤسس</span>' : ''}</strong>
        <small>${item.hours} ساعة منجزة • ${item.doneDays} يوم مكتمل</small>
      </div>
      <div class="member-pct">${item.pct}%</div>
    `;
    list.appendChild(row);
  });
}

function renderVideos() {
  const grid = document.getElementById("videosGrid");
  grid.innerHTML = "";
  const branchObj = BRANCH_DATA[getCurrentBranch()];
  const sourceList = branchObj ? branchObj.teachers : featuredTeachers;
  const items = activeVideoSubject === "all"
    ? sourceList
    : sourceList.filter(v => v.subject === activeVideoSubject || (activeVideoSubject === "bio" && v.subject === "main") || (activeVideoSubject === "math" && v.subject === "main") || (activeVideoSubject === "phy" && v.subject === "main"));

  items.forEach(v => {
    const a = document.createElement("a");
    a.className = "video-card";
    a.target = "_blank";
    a.rel = "noopener";
    a.href = YT_SEARCH_BASE + encodeURIComponent(v.query);
    a.innerHTML = `
      <div>
        <strong>${v.teacher}</strong>
        <small>${v.topic}</small>
      </div>
      <span class="video-badge">${v.label} ↗</span>
    `;
    grid.appendChild(a);
  });
}

function renderChat() {
  const box = document.getElementById("messages");
  box.innerHTML = "";
  state.chat.forEach(m => {
    const div = document.createElement("div");
    const admin = isAdmin(m.author);
    div.className = "msg" + (m.author === state.activeMember ? " mine" : "") + (admin ? " admin-msg" : "");
    div.innerHTML = `<div class="msg-meta"><strong>${m.author}${admin ? ' <span class="admin-badge">👑</span>' : ''}</strong><span>${m.time}</span></div><div>${m.text}</div>`;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}
const AUTO_BAC_DATE = new Date("2027-06-13T08:00:00");

function getTargetDate() {
  if (state.examDate) {
    document.getElementById("countdownLabel").textContent = "الوقت المتبقي لشهادة البكالوريا: " + state.examDate;
    return new Date(state.examDate + "T08:00:00");
  }
  document.getElementById("countdownLabel").textContent = "الوقت المتبقي لشهادة بكالوريا 2027 (تقديرياً: 13 جوان 2027)";
  return AUTO_BAC_DATE;
}

function updateCountdown() {
  const diff = getTargetDate() - new Date();
  if (diff <= 0) {
    ["cdDays", "cdHours", "cdMins", "cdSecs"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }
  document.getElementById("cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
}

function setSidebarOpen(open) {
  document.getElementById("sidebar").classList.toggle("open", open);
  document.getElementById("drawerBackdrop").classList.toggle("open", open);
}

function openOnboardingModal(allowClose = false) {
  const modal = document.getElementById("onboardingModal");
  const closeBtn = document.getElementById("closeOnboardingBtn");
  closeBtn.classList.toggle("hidden", !allowClose);

  const p = state.userProfile || {};
  document.getElementById("obName").value = p.name || "";
  document.getElementById("obBranch").value = p.branch || "علوم تجريبية";
  document.getElementById("obTargetAvg").value = p.targetAvg || "";
  document.getElementById("obGoal").value = p.goal || "";

  modal.classList.add("open");
}

function closeOnboardingModal() {
  document.getElementById("onboardingModal").classList.remove("open");
}

function applyUserProfileUI() {
  const p = state.userProfile;
  if (!p) return;

  const firstName = p.name.split(" ")[0] || p.name;
  viewMeta.home.title = `أهلاً بك، ${firstName}! 👋`;
  if (p.goal) {
    viewMeta.home.sub = `هدفك: ${p.goal}` + (p.targetAvg ? ` — المعدل المستهدف: ${p.targetAvg}/20` : "");
  } else if (p.targetAvg) {
    viewMeta.home.sub = `المعدل المستهدف: ${p.targetAvg}/20 — كل يوم دراسة يقرّبنا من الهدف.`;
  }

  const activeHome = !document.getElementById("homeView").classList.contains("hidden");
  if (activeHome) {
    document.getElementById("pageTitle").textContent = viewMeta.home.title;
    document.getElementById("pageSubtitle").textContent = viewMeta.home.sub;
  }

  const metaEl = document.getElementById("profileMeta");
  if (metaEl) {
    metaEl.textContent = `${p.branch || "علوم تجريبية"} — الجزائر`;
  }
}

const boostQuotes = [
  "الانضباط هو أن تفعل ما اتفقت عليه مع نفسك حتى بعد أن يزول حماس البداية.",
  "يوم واحد فيه 45 دقيقة تركيز أفضل من أسبوع كامل من الانتظار المثالي.",
  "الطلبة الذين ينجحون في البكالوريا ليسوا بلا فتور؛ بل يعودون أسرع بعد كل تعثر.",
  "لا تقِس اليوم بحجم ما بقي من المنهاج؛ قِسه بأنك لم تغادر المسار.",
  "كل فيديو تفهمه وتمرين تصححه يبني رصيداً لا يمكن لأحد أن ينتزعه منك."
];
let boostQuoteIdx = 0;

function getMemberRescue(name) {
  if (!state.rescueDays) state.rescueDays = {};
  if (!state.rescueDays[name]) state.rescueDays[name] = {};
  return state.rescueDays[name];
}

function calcStreak(name) {
  const mp = getMemberProgress(name);
  const mr = getMemberRescue(name);
  const statuses = plan.map((p, idx) => {
    const all = [...p.mainTasks, ...p.subTasks];
    const doneCount = all.filter(t => mp[t.id]).length;
    if (doneCount === all.length) return "full";
    if (doneCount > 0 || mr[idx]) return "rescue";
    return "none";
  });

  let streak = 0;
  for (let i = statuses.length - 1; i >= 0; i--) {
    if (statuses[i] !== "none") streak++;
    else if (streak > 0) break;
  }
  return { streak, statuses };
}

function renderContinuity() {
  const { streak, statuses } = calcStreak(state.activeMember);
  const streakEl = document.getElementById("streakDays");
  const statusEl = document.getElementById("streakStatus");
  const headlineEl = document.getElementById("continuityHeadline");
  const dotsEl = document.getElementById("streakDots");

  if (streakEl) streakEl.textContent = `${streak} ${streak === 1 ? "يوم" : "أيام"}`;
  if (statusEl) {
    statusEl.textContent = streak >= 3
      ? "سلسلة قوية — حافظ على الإيقاع"
      : "ميثاق الحد الأدنى يحمي سلسلتك";
  }

  const p = state.userProfile;
  if (headlineEl && p && p.name) {
    const first = p.name.split(" ")[0];
    headlineEl.textContent = `يا ${first}، قاعدة عدم الانقطاع: 45 دقيقة لا تُكسر مهما كان يومك ثقيلاً`;
  }

  if (dotsEl) {
    dotsEl.innerHTML = "";
    plan.forEach((dayObj, idx) => {
      const st = statuses[idx];
      const badge = st === "full" ? "✓ مكتمل" : st === "rescue" ? "⚡ إنقاذ" : "—";
      const div = document.createElement("div");
      div.className = `streak-day ${st}`;
      div.innerHTML = `<strong>${dayObj.day}</strong><span>${badge}</span>`;
      dotsEl.appendChild(div);
    });
  }
}

function openBoostModal() {
  const p = state.userProfile;
  const ctx = p
    ? `${p.name} • ${p.branch || "علوم تجريبية"}` + (p.targetAvg ? ` • هدف ${p.targetAvg}/20` : "")
    : "مجموعة BAC 2027";
  document.getElementById("boostQuoteText").textContent = boostQuotes[boostQuoteIdx % boostQuotes.length];
  document.getElementById("boostContextText").textContent = ctx;
  document.getElementById("boostModal").classList.add("open");
}

function closeBoostModal() {
  document.getElementById("boostModal").classList.remove("open");
}

function initCreatorSplash() {
  const splash = document.getElementById("creatorSplash");
  const btn = document.getElementById("enterAppBtn");
  if (!splash || !btn) return;
  btn.addEventListener("click", () => {
    splash.classList.add("hide");
    setTimeout(() => {
      splash.style.display = "none";
      if (!state.userProfile || !state.userProfile.name) {
        openOnboardingModal(false);
      }
    }, 350);
  });
}

function getInviteUrl() {
  const base = window.location.origin + window.location.pathname;
  return `${base}?invite=moataz2027&join=1`;
}

function setupInviteLink() {
  const input = document.getElementById("inviteLinkInput");
  if (input) input.value = getInviteUrl();

  const copyBtn = document.getElementById("copyInviteBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = getInviteUrl();
      try {
        await navigator.clipboard.writeText(url);
        showToast("تم نسخ رابط الدعوة! أرسله لأصدقائك");
      } catch {
        input.select();
        document.execCommand("copy");
        showToast("تم نسخ رابط الدعوة!");
      }
    });
  }
}

function checkInviteArrival() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("invite") === "moataz2027" || params.get("join") === "1") {
    const enterBtn = document.getElementById("enterAppBtn");
    if (enterBtn) {
      enterBtn.textContent = "قبول الدعوة والانضمام للمجموعة 🚀";
    }
    const sub = document.querySelector(".splash-sub");
    if (sub) {
      sub.textContent = "دعاك معتز للانضمام إلى مجموعة BAC 2027! أدخل اسمك بعد الدخول لتُضاف تلقائياً إلى قائمة الأعضاء.";
    }
  }
}

function renderBranchGoals() {
  const branchKey = getCurrentBranch();
  const branchObj = BRANCH_DATA[branchKey];
  const tagEl = document.getElementById("homeBranchTag");
  const gTagEl = document.getElementById("goalsBranchTag");
  const hubSub = document.getElementById("hubGoalsSub");
  const grid = document.getElementById("branchGoalsGrid");

  if (tagEl) tagEl.textContent = "شعبة: " + branchObj.label;
  if (gTagEl) gTagEl.textContent = "شعبة: " + branchObj.label;
  if (hubSub) hubSub.textContent = "أهداف ومهام مخصصة لشعبة " + branchObj.label;

  if (grid) {
    grid.innerHTML = "";
    branchObj.goals.forEach(g => {
      const div = document.createElement("div");
      div.className = "goal-card";
      div.innerHTML = `<strong>${g.title}</strong><small>${g.desc}</small>`;
      grid.appendChild(div);
    });
  }
}

function renderAll() {
  applyAutoWeeklyDates();
  renderMemberSelect();
  renderTabs();
  renderTasks();
  renderStats();
  renderLeaderboard();
  renderVideos();
  renderChat();
  applyUserProfileUI();
  renderContinuity();
  renderBranchGoals();
  if (state.examDate) document.getElementById("customExamDate").value = state.examDate;
}

function bindEvents() {
  document.querySelectorAll("#nav .nav-item, #mobileBottomNav .mbn-item").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-go]").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.go));
  });

  document.getElementById("openBoostModalBtn").addEventListener("click", openBoostModal);
  document.getElementById("closeBoostModalBtn").addEventListener("click", closeBoostModal);
  document.getElementById("boostModal").addEventListener("click", (e) => {
    if (e.target.id === "boostModal") closeBoostModal();
  });
  document.getElementById("nextBoostQuoteBtn").addEventListener("click", () => {
    boostQuoteIdx = (boostQuoteIdx + 1) % boostQuotes.length;
    document.getElementById("boostQuoteText").textContent = boostQuotes[boostQuoteIdx];
  });
  const activateRescue = () => {
    const mr = getMemberRescue(state.activeMember);
    mr[currentDay] = true;
    saveState();
    renderContinuity();
    renderBranchGoals();
    closeBoostModal();
    showToast("تم تفعيل وضع الإنقاذ لليوم — الاستمرارية محفوظة");
  };
  document.getElementById("rescueDayBtn").addEventListener("click", activateRescue);
  document.getElementById("confirmRescueBtn").addEventListener("click", activateRescue);

  document.getElementById("editProfileBtn").addEventListener("click", () => {
    openOnboardingModal(true);
  });
  document.getElementById("closeOnboardingBtn").addEventListener("click", () => {
    closeOnboardingModal();
  });

  document.getElementById("onboardingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("obName").value.trim().replace(/\s+/g, " ");
    if (!name) return;

    const oldNameCheck = state.userProfile ? state.userProfile.name : null;
    if (isNameTaken(name, oldNameCheck)) {
      showToast("⚠️ هذا الاسم مسجل مسبقاً! ممنوع التكرار، يرجى كتابة اسمك الحقيقي الكامل.");
      document.getElementById("obName").focus();
      return;
    }

    const branch = document.getElementById("obBranch").value;
    const targetAvg = document.getElementById("obTargetAvg").value.trim();
    const goal = document.getElementById("obGoal").value.trim();

    const oldName = state.userProfile ? state.userProfile.name : null;
    state.userProfile = { name, branch, targetAvg, goal };

    if (oldName && oldName !== name && state.members.includes(oldName)) {
      const idx = state.members.indexOf(oldName);
      state.members[idx] = name;
      if (state.progress[oldName]) {
        state.progress[name] = state.progress[oldName];
        delete state.progress[oldName];
      }
    } else if (!state.members.includes(name)) {
      const defaultIdx = state.members.indexOf("أنا");
      if (defaultIdx !== -1 && !oldName) {
        state.members[defaultIdx] = name;
        if (state.progress["أنا"]) {
          state.progress[name] = state.progress["أنا"];
          delete state.progress["أنا"];
        }
      } else {
        state.members.unshift(name);
      }
    }

    state.activeMember = name;
    saveState();
    syncMemberToCloud(name);
    renderAll();
    closeOnboardingModal();
    showToast(`مرحباً بك يا ${name}! تم ربط حسابك أونلاين`);
  });

  document.getElementById("openSidebarBtn").addEventListener("click", () => setSidebarOpen(true));
  document.getElementById("closeSidebarBtn").addEventListener("click", () => setSidebarOpen(false));
  document.getElementById("drawerBackdrop").addEventListener("click", () => setSidebarOpen(false));

  document.getElementById("closeModalBtn").addEventListener("click", closeVideoModal);
  document.getElementById("videoModal").addEventListener("click", (e) => {
    if (e.target.id === "videoModal") closeVideoModal();
  });

  document.getElementById("saveCustomVideoBtn").addEventListener("click", () => {
    if (!currentModalTask) return;
    const url = document.getElementById("customVideoUrlInput").value.trim();
    if (url) {
      state.customVideos[currentModalTask.id] = url;
      showToast("تم حفظ رابط الفيديو للمهمة");
    } else {
      delete state.customVideos[currentModalTask.id];
      showToast("تمت إزالة الرابط المخصص");
    }
    saveState();
    renderTasks();
    openVideoModal(currentModalTask);
  });

  document.getElementById("focusBtn").addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
    showToast(document.body.classList.contains("focus-mode") ? "تم تفعيل وضع التركيز" : "تم إيقاف وضع التركيز");
  });

  const weekSel = document.getElementById("weekSelect");
  if (weekSel) {
    weekSel.addEventListener("change", (e) => {
      state.selectedWeek = Number(e.target.value) || 0;
      saveState();
      renderAll();
      showToast("تم تحديث مهام وتواريخ الأسبوع");
    });
  }
  const autoWeekBtn = document.getElementById("autoWeekResetBtn");
  if (autoWeekBtn) {
    autoWeekBtn.addEventListener("click", () => {
      state.selectedWeek = 0;
      saveState();
      renderAll();
      showToast("تم تفعيل التحديث التلقائي للأسبوع الحالي");
    });
  }

  document.getElementById("memberSelect").addEventListener("change", (e) => {
    state.activeMember = e.target.value;
    saveState();
    syncMemberToCloud(state.activeMember);
    renderAll();
    showToast("تم التبديل إلى: " + state.activeMember);
  });

  document.getElementById("addMemberBtn").addEventListener("click", () => {
    const input = document.getElementById("newMemberInput");
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!name) return;
    if (isNameTaken(name)) {
      showToast("⚠️ هذا الاسم موجود مسبقاً! ممنوع تكرار الأسماء.");
      input.focus();
      return;
    }
    state.members.push(name);
    state.activeMember = name;
    input.value = "";
    saveState();
    syncMemberToCloud(name);
    renderAll();
    showToast("تمت إضافة " + name + " أونلاين");
  });

  document.getElementById("presetDateSelect").addEventListener("change", (e) => {
    if (e.target.value) document.getElementById("customExamDate").value = e.target.value;
  });

  document.getElementById("saveExamDateBtn").addEventListener("click", () => {
    const val = document.getElementById("customExamDate").value;
    if (!val) return;
    state.examDate = val;
    saveState();
    updateCountdown();
    showToast("تم تحديث تاريخ العدّاد");
  });

  document.getElementById("clearExamDateBtn").addEventListener("click", () => {
    state.examDate = "";
    document.getElementById("customExamDate").value = "";
    document.getElementById("presetDateSelect").value = "";
    saveState();
    updateCountdown();
    showToast("تم الرجوع ليوم الانطلاق");
  });

  document.querySelectorAll("#videoFilters .tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#videoFilters .tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeVideoSubject = btn.dataset.subject;
      renderVideos();
    });
  });

  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("messageInput");
    const text = input.value.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString("ar-DZ", { hour: "2-digit", minute: "2-digit" });
    const msgObj = { author: state.activeMember, text, time: now };
    state.chat.push(msgObj);
    input.value = "";
    saveState();
    if (window.fbDB) {
      window.fbDB.ref("bac2027/chat").push(msgObj);
    }
    renderChat();
  });

  document.getElementById("exportDataBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bac2027-backup.json";
    a.click();
    showToast("تم تصدير النسخة الاحتياطية");
  });

  document.getElementById("importTriggerBtn").addEventListener("click", () => {
    document.getElementById("importFile").click();
  });

  document.getElementById("importFile").addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        state = { ...defaultState(), ...JSON.parse(e.target.result) };
        saveState();
        renderAll();
        showToast("تم استيراد البيانات بنجاح");
      } catch {
        showToast("تعذّر قراءة ملف JSON");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("resetMemberBtn").addEventListener("click", () => {
    if (!confirm(`هل أنت متأكد من تصفير تقدّم "${state.activeMember}"؟`)) return;
    state.progress[state.activeMember] = {};
    saveState();
    syncMemberToCloud(state.activeMember);
    renderAll();
    showToast("تم تصفير تقدم العضو");
  });
}

bindEvents();
initCreatorSplash();
setupInviteLink();
checkInviteArrival();
initFirebaseRealtime();
renderAll();
updateCountdown();
setInterval(updateCountdown, 1000);
const scrollTopBtn = document.getElementById("scrollTopBtn");
const scrollBottomBtn = document.getElementById("scrollBottomBtn");

function getScrollTarget() {
  const splash = document.getElementById("creatorSplash");
  if (splash && getComputedStyle(splash).display !== "none" && !splash.classList.contains("hidden")) {
    const card = splash.querySelector(".splash-card");
    if (card && card.scrollHeight > card.clientHeight) return card;
  }

  const modals = Array.from(document.querySelectorAll(".modal-backdrop"));
  for (const m of modals) {
    const st = getComputedStyle(m);
    if (st.display !== "none" && st.opacity !== "0" && !m.classList.contains("hidden")) {
      const body = m.querySelector(".modal-body");
      const card = m.querySelector(".modal-card");
      if (body && body.scrollHeight > body.clientHeight) return body;
      if (card && card.scrollHeight > card.clientHeight) return card;
    }
  }
  return window;
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    const target = getScrollTarget();
    if (target === window) window.scrollTo({ top: 0, behavior: "smooth" });
    else target.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (scrollBottomBtn) {
  scrollBottomBtn.addEventListener("click", () => {
    const target = getScrollTarget();
    if (target === window) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    else target.scrollTo({ top: target.scrollHeight, behavior: "smooth" });
  });
}

(function addOnboardingSkipBtn() {
  const modal = document.getElementById("onboardingModal");
  const form = document.getElementById("onboardingForm");
  if (!modal || !form || document.getElementById("skipOnboardingBtn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "skipOnboardingBtn";
  btn.className = "outline-btn sm";
  btn.textContent = "تخطي والدخول ←";
  btn.style.width = "100%";
  btn.style.marginBottom = "8px";
  btn.style.position = "sticky";
  btn.style.top = "0";
  btn.style.zIndex = "5";

  btn.addEventListener("click", () => {
    modal.classList.remove("show", "open");
    modal.classList.add("hidden");
    modal.style.display = "none";
    if (typeof showToast === "function") showToast("تم الدخول مؤقتاً، يمكنك إكمال بياناتك لاحقاً");
  });

  form.prepend(btn);
})();
(function addSplashEnterBtn() {
  const splash = document.getElementById("creatorSplash");
  if (!splash || document.getElementById("skipSplashBtn")) return;

  const card = splash.querySelector(".splash-card") || splash;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "skipSplashBtn";
  btn.className = "outline-btn sm";
  btn.textContent = "تخطي والدخول ←";
  btn.style.width = "100%";
  btn.style.marginBottom = "10px";
  btn.style.position = "sticky";
  btn.style.top = "0";
  btn.style.zIndex = "10";

  btn.addEventListener("click", () => {
    splash.classList.add("hidden");
    splash.classList.remove("show", "open");
    splash.style.display = "none";
  });

  card.prepend(btn);
})()
