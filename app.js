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

const plan = [
  {
    day: "اليوم 1",
    date: "1 جانفي",
    main: "علوم الطبيعة والحياة — 4 ساعات",
    mainTasks: [
      { id: "d1m1", title: "تركيب البروتين: آلية الاستنساخ ومقرها", time: "90 دقيقة", mins: 90, teacher: "الأستاذ شاوش", query: "الأستاذ شاوش تركيب البروتين الاستنساخ بكالوريا" },
      { id: "d1m2", title: "تدوين المصطلحات العلمية وبناء خريطة ذهنية للدرس", time: "90 دقيقة", mins: 90, teacher: "الأستاذة كتفي شريف", query: "الأستاذة كتفي شريف مصطلحات تركيب البروتين بكالوريا" },
      { id: "d1m3", title: "حل تمرين استرجاع من مواضيع بكالوريا سابقة مع التصحيح", time: "60 دقيقة", mins: 60, teacher: "الأستاذ شاوش", query: "تمرين استرجاع تركيب البروتين بكالوريا الجزائر شاوش" }
    ],
    sub: "التربية الإسلامية — ساعتان",
    subTasks: [
      { id: "d1s1", title: "دراسة الدرس الأول واستخراج الفوائد والأحكام", time: "60 دقيقة", mins: 60, teacher: "الأستاذ شمس الدين", query: "الأستاذ شمس الدين درس العقيدة الإسلامية بكالوريا الجزائر" },
      { id: "d1s2", title: "حل أسئلة بكالوريات سابقة حول نفس الدرس", time: "60 دقيقة", mins: 60, teacher: "الأستاذ بن عيسى", query: "الأستاذ بن عيسى حل مواضيع بكالوريا تربية إسلامية الجزائر" }
    ]
  },
  {
    day: "اليوم 2",
    date: "2 جانفي",
    main: "الرياضيات — 4 ساعات",
    mainTasks: [
      { id: "d2m1", title: "النهايات والاستمرارية: مراجعة القواعد الأساسية من الصفر", time: "90 دقيقة", mins: 90, teacher: "الأستاذ نور الدين", query: "نور الدين النهايات والاستمرارية بكالوريا" },
      { id: "d2m2", title: "تطبيقات محلولة على إزالة حالات عدم التعيين", time: "90 دقيقة", mins: 90, teacher: "الأستاذ جوفر", query: "جوفر حالات عدم التعيين رياضيات بكالوريا" },
      { id: "d2m3", title: "حل أسئلة دوال من مواضيع بكالوريا سابقة", time: "60 دقيقة", mins: 60, teacher: "الأستاذ نور الدين", query: "تمرين دالة عددية بكالوريا علوم تجريبية" }
    ],
    sub: "اللغة العربية — ساعتان",
    subTasks: [
      { id: "d2s1", title: "مراجعة القواعد والبناء اللغوي (المحور الأول)", time: "60 دقيقة", mins: 60, teacher: "الأستاذ حيقون", query: "البناء اللغوي بكالوريا علوم تجريبية" },
      { id: "d2s2", title: "تحليل نص من موضوع بكالوريا سابق", time: "60 دقيقة", mins: 60, teacher: "الأستاذ بوعزة", query: "الأستاذ بوعزة حل موضوع لغة عربية بكالوريا الجزائر" }
    ]
  },
  {
    day: "اليوم 3",
    date: "3 جانفي",
    main: "العلوم الفيزيائية — 4 ساعات",
    mainTasks: [
      { id: "d3m1", title: "المتابعة الزمنية لتحول كيميائي: المفاهيم الأساسية", time: "90 دقيقة", mins: 90, teacher: "الأستاذ زيرق", query: "زيرق المتابعة الزمنية لتحول كيميائي بكالوريا" },
      { id: "d3m2", title: "جدول التقدم وقوانين السرعة الحجمية وزمن نصف التفاعل", time: "90 دقيقة", mins: 90, teacher: "الأستاذ عبد اللطيف", query: "الأستاذ عبد اللطيف زمن نصف التفاعل سرعة التفاعل بكالوريا" },
      { id: "d3m3", title: "حل تمرين بكالوريا سابق ومقارنته بالتصحيح النموذجي", time: "60 دقيقة", mins: 60, teacher: "الأستاذ زيرق", query: "تمرين متابعة زمنية بكالوريا فيزياء الجزائر" }
    ],
    sub: "التاريخ والجغرافيا — ساعتان",
    subTasks: [
      { id: "d3s1", title: "تثبيت التواريخ والشخصيات الأساسية للوحدة الأولى", time: "60 دقيقة", mins: 60, teacher: "الأستاذ بورنان", query: "بورنان تواريخ وشخصيات الحرب الباردة بكالوريا" },
      { id: "d3s2", title: "تدريب على سؤال مقالي من بكالوريا سابقة", time: "60 دقيقة", mins: 60, teacher: "الأستاذ عادل إسلام", query: "الأستاذ عادل إسلام منهجية مقالة تاريخ وجغرافيا بكالوريا" }
    ]
  },
  {
    day: "اليوم 4",
    date: "4 جانفي",
    main: "علوم الطبيعة والحياة — 4 ساعات",
    mainTasks: [
      { id: "d4m1", title: "تركيب البروتين: آلية الترجمة والشفرة الوراثية", time: "90 دقيقة", mins: 90, teacher: "الأستاذة كتفي شريف", query: "الأستاذة كتفي شريف الترجمة تركيب البروتين بكالوريا" },
      { id: "d4m2", title: "مقارنة بين الاستنساخ والترجمة عبر مخطط شامل", time: "90 دقيقة", mins: 90, teacher: "الأستاذ شاوش", query: "الأستاذ شاوش مقارنة الاستنساخ والترجمة بكالوريا علوم" },
      { id: "d4m3", title: "حل تمرين مسعى علمي من بكالوريا سابقة", time: "60 دقيقة", mins: 60, teacher: "الأستاذة كتفي شريف", query: "الأستاذة كتفي شريف تمرين مسعى علمي علوم طبيعية بكالوريا" }
    ],
    sub: "اللغة الفرنسية — ساعتان",
    subTasks: [
      { id: "d4s1", title: "مراجعة منهجية قراءة النص التاريخي والأسئلة المتكررة", time: "60 دقيقة", mins: 60, teacher: "Français BAC DZ", query: "texte historique bac algerie methode" },
      { id: "d4s2", title: "حل جزء الفهم من موضوع بكالوريا سابق", time: "60 دقيقة", mins: 60, teacher: "Français BAC DZ", query: "correction sujet bac francais algerie" }
    ]
  },
  {
    day: "اليوم 5",
    date: "5 جانفي",
    main: "الرياضيات — 4 ساعات",
    mainTasks: [
      { id: "d5m1", title: "الاشتقاقية ومعادلة المماس: القوانين والتطبيقات", time: "90 دقيقة", mins: 90, teacher: "الأستاذ نور الدين", query: "نور الدين الاشتقاقية ومعادلة المماس بكالوريا" },
      { id: "d5m2", title: "دراسة اتجاه التغير وتشكيل جدول التغيرات", time: "90 دقيقة", mins: 90, teacher: "الأستاذ جوفر", query: "جوفر اتجاه التغير جدول التغيرات بكالوريا" },
      { id: "d5m3", title: "حل سؤال دراسة دالة من بكالوريا سابقة", time: "60 دقيقة", mins: 60, teacher: "الأستاذ نور الدين", query: "دراسة دالة بكالوريا علوم تجريبية الجزائر" }
    ],
    sub: "اللغة الإنجليزية — ساعتان",
    subTasks: [
      { id: "d5s1", title: "مراجعة قواعد الوحدة الأولى والمفردات المتكررة", time: "60 دقيقة", mins: 60, teacher: "English BAC DZ", query: "bac algerie english grammar unit 1" },
      { id: "d5s2", title: "حل تمارين القواعد من بكالوريات سابقة", time: "60 دقيقة", mins: 60, teacher: "English BAC DZ", query: "bac algerie english past papers correction" }
    ]
  },
  {
    day: "اليوم 6",
    date: "6 جانفي",
    main: "العلوم الفيزيائية — 4 ساعات",
    mainTasks: [
      { id: "d6m1", title: "طرق المتابعة الزمنية: المعايرة اللونية والناقلية", time: "90 دقيقة", mins: 90, teacher: "الأستاذ زيرق", query: "زيرق المعايرة اللونية والناقلية بكالوريا" },
      { id: "d6m2", title: "قراءة البيانات والمنحنيات وحساب المقادير المميزة", time: "90 دقيقة", mins: 90, teacher: "الأستاذ عبد اللطيف", query: "الأستاذ عبد اللطيف قراءة المنحنيات فيزياء بكالوريا" },
      { id: "d6m3", title: "حل تمرين كامل من بكالوريا سابقة مع التصحيح", time: "60 دقيقة", mins: 60, teacher: "الأستاذ عبد اللطيف", query: "الأستاذ عبد اللطيف حل تمرين فيزياء بكالوريا علوم تجريبية" }
    ],
    sub: "الفلسفة — ساعتان",
    subTasks: [
      { id: "d6s1", title: "مراجعة منهجية المقالة الجدلية (طرح المشكلة والتحليل)", time: "60 دقيقة", mins: 60, teacher: "الأستاذ خليل سعيداني", query: "خليل سعيداني منهجية المقالة الجدلية بكالوريا" },
      { id: "d6s2", title: "تلخيص أول إشكالية وأهم الأقوال الفلسفية", time: "60 دقيقة", mins: 60, teacher: "الأستاذ بن الشيخ", query: "الأستاذ بن الشيخ مقالة فلسفة علوم تجريبية بكالوريا" }
    ]
  },
  {
    day: "اليوم 7",
    date: "7 جانفي",
    main: "مراجعة شاملة للأسبوع الأول — 4 ساعات",
    mainTasks: [
      { id: "d7m1", title: "تقييم ذاتي في علوم الطبيعة (تمرين بكالوريا كامل)", time: "90 دقيقة", mins: 90, teacher: "الأستاذ شاوش", query: "الأستاذ شاوش مراجعة شاملة علوم طبيعية بكالوريا الجزائر" },
      { id: "d7m2", title: "تقييم ذاتي في الرياضيات (نهايات واشتقاقية)", time: "90 دقيقة", mins: 90, teacher: "الأستاذ نور الدين", query: "مراجعة شاملة نهايات واشتقاقية بكالوريا" },
      { id: "d7m3", title: "مراجعة الأخطاء وتصحيحها في دفتر الملاحظات", time: "60 دقيقة", mins: 60, teacher: "منهجية BAC", query: "كيفية مراجعة الاخطاء في البكالوريا" }
    ],
    sub: "مراجعة المواد الثانوية — ساعتان",
    subTasks: [
      { id: "d7s1", title: "مراجعة سريعة للتربية الإسلامية والاجتماعيات", time: "60 دقيقة", mins: 60, teacher: "مراجعة BAC", query: "ملخص تربية اسلامية واجتماعيات بكالوريا" },
      { id: "d7s2", title: "التحضير وتنظيم مهام الأسبوع الثاني", time: "60 دقيقة", mins: 60, teacher: "تنظيم الوقت BAC", query: "جدول مراجعة البكالوريا علوم تجريبية" }
    ]
  }
];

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
// ================= تحديث المهام تلقائياً كل أسبوع (من الصفر إلى البكالوريا) =================
const WEEKLY_COURSES = [
  // الأسبوع 1
  { bio: "تركيب البروتين: الاستنساخ والترجمة + باك 2016 و 2018", math: "النهايات والاستمرارية + باك 2015 و 2017", phy: "المتابعة الزمنية (المعايرة والناقلية) + باك 2018 و 2019", isl: "العقيدة الإسلامية ووسائل تثبيتها + باك 2020", arb: "عصر الضعف وشعر المنفى + باك 2018", hist: "الحرب الباردة: المعايير وطبيعة الصراع + باك 2017", fr: "منهجية النص التاريخي + باك 2019", en: "الوحدة 1 (Ethics in Business) + باك 2018", philo: "منهجية المقالة الجدلية + باك 2016" },
  // الأسبوع 2
  { bio: "بنية ووظيفة البروتين + باك 2019 (م1 و م2)", math: "الاشتقاقية ومعادلة المماس + باك 2019 و 2020", phy: "التحولات النووية: التناقص الإشعاعي + باك 2017 و 2020", isl: "الإسلام والرسالات السماوية + باك 2022", arb: "الشعر السياسي التحرري + باك 2020", hist: "الجغرافيا: التقدم والتخلف + باك 2020", fr: "تقنية Compte Rendu Objectif + باك 2020", en: "قواعد Condition / Concession + باك 2019", philo: "مقالة أصل الرياضيات + باك 2018" },
  // الأسبوع 3
  { bio: "النشاط الإنزيمي للبروتينات + باك 2020 و 2021", math: "الدالة الأسية: الخواص والنهايات + باك 2018 و 2021", phy: "الانشطار والاندماج النووي + باك 2021 و 2022", isl: "مقاصد الشريعة الإسلامية + باك 2023", arb: "الالتزام في الشعر الحديث + باك 2021", hist: "التعايش السلمي وسقوط الاتحاد السوفياتي + باك 2021", fr: "النص الحجاجي ومؤشرات الرأي + باك 2021", en: "الوحدة 2 (Safety First) + باك 2020", philo: "منهجية الاستقصاء بالوضع + باك 2019" },
  // الأسبوع 4
  { bio: "مراجعة الوحدات 1-3 (بروتين + بنية + إنزيمات) + باك 2022", math: "مسائل دوال أسية ومناقشة بيانية + باك 2022 و 2023", phy: "الظواهر الكهربائية: المكثفة RC + باك 2018 و 2019", isl: "المساواة والعمل في الإسلام + باك 2019", arb: "الحزن والألم والرمزية + باك 2022", hist: "القوى الاقتصادية: الولايات المتحدة + باك 2022", fr: "حل موضوع باك 2022 كامل في الفرنسية", en: "حل موضوع باك 2021 كامل في الإنجليزية", philo: "مقالة العلوم التجريبية والاستقراء + باك 2020" },
  // الأسبوع 5
  { bio: "المناعة اللا نوعية والخلطية + باك 2017 و 2019", math: "الدالة اللوغاريتمية: الخواص والنهايات + باك 2016 و 2018", phy: "الظواهر الكهربائية: الوشيعة RL + باك 2020 و 2021", isl: "الصحة النفسية ومصادر التشريع + باك 2021", arb: "النثر العلمي المتأدب والمقال + باك 2019", hist: "الثورة الجزائرية: الظروف والاستراتيجية + باك 2018", fr: "النداء (L'Appel) وبنيته اللغوية + باك 2018", en: "الوحدة 3 (Astronomy) + باك 2022", philo: "مقالة الحتمية واللاحتمية + باك 2021" },
  // الأسبوع 6
  { bio: "المناعة الخلوية وفقدان المناعة VIH + باك 2021 و 2022", math: "مسائل شاملة في الدالة اللوغاريتمية + باك 2021 و 2024", phy: "الأحماض والأسس (pH) والتوازن + باك 2018 و 2019", isl: "القياس والمصلحة المرسلة + باك 2022", arb: "الإعراب والجمل التي لها محل + باك 2020 و 2021", hist: "مخططات ديغول ومفاوضات إيفيان + باك 2022", fr: "قواعد وصياغة البكالوريات + باك 2023", en: "كتابة الفقرات الجاهزة للوحدات + باك 2023", philo: "مقالة البيولوجيا والمادة الحية + باك 2022" },
  // الأسبوع 7
  { bio: "الاتصال العصبي: كمون الراحة والعمل + باك 2018 و 2020", math: "المتتاليات العددية: التراجع والرتابة + باك 2015 و 2017", phy: "المعايرة الـ pH مترية وثابت Ka + باك 2021 و 2023", isl: "الوقف والربا وأحكامه + باك 2023", arb: "الجمل التي لا محل لها والصور البيانية + باك 2022", hist: "الجغرافيا: الاتحاد الأوروبي + باك 2021", fr: "حل موضوع باك 2021 كامل في الفرنسية", en: "حل موضوع باك 2022 كامل في الإنجليزية", philo: "مقالة العلوم الإنسانية (التاريخ) + باك 2017" },
  // الأسبوع 8
  { bio: "المشابك وتأثير المخدرات والسموم + باك 2021 و 2023", math: "المتتاليات الحسابية والهندسية والمجاميع + باك 2019 و 2022", phy: "الميكانيك: حركة الكواكب والأقمار + باك 2018 و 2020", isl: "المعاملات المالية الجائزة + باك 2024", arb: "المسرحية والقصة في الأدب + باك 2023", hist: "شرق وجنوب شرق آسيا + البترول والقمح + باك 2023", fr: "أزمنة الأفعال وروابط السبب والنتيجة + باك 2020", en: "قواعد النطق (Final -ed / -s / Stress) + باك 2020", philo: "مقالة الشعور بالأنا والغير + باك 2020" },
  // الأسبوع 9
  { bio: "التركيب الضوئي (المرحلة الكيموضوئية والحيوية) + باك 2019", math: "المتتاليات المرتبطة بالدوال والتقارب + باك 2023 و 2024", phy: "السقوط الشاقلي والحر وحركة القذيفة + باك 2021 و 2022", isl: "الحرية الشخصية والنسب والتبني + باك 2021", arb: "حل موضوع باك 2023 كامل في العربية", hist: "حركات التحرر وعدم الانحياز + باك 2019", fr: "حل موضوع باك 2024 كامل في الفرنسية", en: "حل موضوع باك 2024 كامل في الإنجليزية", philo: "مقالة الحرية والمسؤولية + باك 2019" },
  // الأسبوع 10
  { bio: "التنفس والتخمر وتحويل الطاقة + باك 2020 و 2022", math: "الدوال الأصلية والحساب التكاملي + باك 2017 و 2019", phy: "المستوي المائل والأفقي والاهتزازات + باك 2023 و 2024", isl: "العلاقات الاجتماعية وخطبة حجة الوداع + باك 2022", arb: "العروض والبحور الشعرية والتلخيص + باك 2021", hist: "استعادة السيادة الوطنية والقضية الفلسطينية + باك 2023", fr: "كتابة Compte Rendu Critique + باك 2023", en: "مراجعة شاملة للأزمنة والروابط + باك 2019", philo: "مقالة العنف والتسامح والعولمة + باك 2021" },
  // الأسبوع 11
  { bio: "الجيولوجيا: بنية الكرة الأرضية والتكتونية + باك 2018 و 2019", math: "المعادلات التفاضلية وتطبيقات التكامل + باك 2021 و 2023", phy: "الأسترة، التصبن ومردود التفاعل + باك 2016 و 2019", isl: "حل مواضيع باك 2018 و 2019 كاملة في الشريعة", arb: "حل موضوع باك 2024 كامل في العربية", hist: "التعليق على الجداول والخرائط الصماء + باك 2024", fr: "حل موضوع باك 2020 في الفرنسية", en: "حل موضوع باك 2018 في الإنجليزية", philo: "مقالة الأنظمة الاقتصادية + باك 2023" },
  // الأسبوع 12
  { bio: "تمارين المسعى العلمي في المناعة والأعصاب + باك 2024", math: "الاحتمالات: العد، التوفيقات والشجرة + باك 2018 و 2020", phy: "مراجعة البروتوكولات التجريبية للوحدات الأربع + باك 2024", isl: "حل مواضيع باك 2020 و 2021 كاملة في الشريعة", arb: "مراجعة القواعد النحوية المتكررة + باك 2019", hist: "مراجعة التواريخ والشخصيات للوحدتين 1 و 2", fr: "مراجعة المصطلحات التاريخية والحجاجية", en: "مراجعة أسئلة البناء الفكري واللغوي + باك 2021", philo: "ضبط منهجية تحليل نص فلسفي + باك 2024" },
  // الأسبوع 13 إلى 23: المراجعة الشاملة وحل البكالوريات الكاملة بالتوقيت
  { bio: "حل موضوع باك 2018 كامل بالمنهجية (4 ساعات)", math: "المتغير العشوائي والأمل الرياضي + باك 2021 و 2024", phy: "حل موضوع باك 2018 كامل في الفيزياء", isl: "حل مواضيع باك 2022 و 2023 في الشريعة", arb: "حل موضوع باك 2020 في العربية", hist: "حل موضوع باك 2020 في الاجتماعيات", fr: "حل موضوع باك 2018 في الفرنسية", en: "حل موضوع باك 2019 في الإنجليزية", philo: "حل موضوع باك 2020 في الفلسفة" },
  { bio: "حل موضوع باك 2019 كامل بالمنهجية (4 ساعات)", math: "الأعداد المركبة: الشكل المثلثي والأسّي + باك 2017 و 2019", phy: "حل موضوع باك 2019 كامل في الفيزياء", isl: "حل موضوع باك 2024 كامل في الشريعة", arb: "حل موضوع باك 2021 في العربية", hist: "حل موضوع باك 2021 في الاجتماعيات", fr: "حل موضوع باك 2019 في الفرنسية", en: "حل موضوع باك 2020 في الإنجليزية", philo: "حل موضوع باك 2021 في الفلسفة" },
  { bio: "حل موضوع باك 2020 كامل بالمنهجية (4 ساعات)", math: "التحويلات النقطية ومجموعة النقط + باك 2022 و 2024", phy: "حل موضوع باك 2020 كامل في الفيزياء", isl: "أحكام الميراث والفرائض + باك 2020 و 2023", arb: "حل موضوع باك 2022 في العربية", hist: "حل موضوع باك 2022 في الاجتماعيات", fr: "نصوص الثورة الجزائرية في البكالوريا", en: "مواضيع الحضارات القديمة + باك 2017", philo: "حل موضوع باك 2022 في الفلسفة" },
  { bio: "حل موضوع باك 2021 كامل + الرسومات الوظيفية", math: "حل موضوع باك 2019 كامل في الرياضيات (3.5 سا)", phy: "حل موضوع باك 2021 كامل في الفيزياء", isl: "حل موضوع باك 2025 في الشريعة", arb: "حل موضوع باك 2025 في العربية", hist: "حل موضوع باك 2023 في الاجتماعيات", fr: "حل موضوع باك 2025 في الفرنسية", en: "حل موضوع باك 2025 في الإنجليزية", philo: "حل موضوع باك 2023 في الفلسفة" },
  { bio: "محاكاة رسمية: حل باك 2022 (م1 و م2) بالتوقيت", math: "محاكاة رسمية: حل باك 2020 (م1 و م2) بالتوقيت", phy: "محاكاة رسمية: حل باك 2022 (م1 و م2) بالتوقيت", isl: "استرجاع الحفظ الشامل لجميع الدروس", arb: "مراجعة البلاغة والإعراب والتقييم النقدي", hist: "حل موضوع باك 2024 في الاجتماعيات", fr: "نماذج Compte Rendu جاهزة لكل النصوص", en: "مراجعة الفقرات وقواعد التحويل", philo: "حل موضوع باك 2024 في الفلسفة" },
  { bio: "محاكاة رسمية: حل باك 2023 (م1 و م2) بالتوقيت", math: "محاكاة رسمية: حل باك 2021 (م1 و م2) بالتوقيت", phy: "محاكاة رسمية: حل باك 2023 (م1 و م2) بالتوقيت", isl: "حل باك 2026 في الشريعة ومقارنة التصحيح", arb: "حل باك 2026 في العربية بالتوقيت", hist: "حل باك 2025 في الاجتماعيات بالتوقيت", fr: "حل باك 2026 في الفرنسية بالتوقيت", en: "حل باك 2026 في الإنجليزية بالتوقيت", philo: "حل باك 2025 في الفلسفة بالتوقيت" },
  { bio: "محاكاة رسمية: حل باك 2024 (م1 و م2) بالتوقيت", math: "محاكاة رسمية: حل باك 2022 (م1 و م2) بالتوقيت", phy: "محاكاة رسمية: حل باك 2024 (م1 و م2) بالتوقيت", isl: "مراجعة الآيات والأحاديث المستشهد بها", arb: "منهجية الإجابة النموذجية لتفادي ضياع النقاط", hist: "حل باك 2026 في الاجتماعيات بالتوقيت", fr: "مراجعة الأخطاء الشائعة في الفرنسية", en: "مراجعة الأخطاء الشائعة في الإنجليزية", philo: "حل باك 2026 في الفلسفة بالتوقيت" },
  { bio: "محاكاة رسمية: حل باك 2025 (م1 و م2) بالتوقيت", math: "محاكاة رسمية: حل باك 2023 (م1 و م2) بالتوقيت", phy: "محاكاة رسمية: حل باك 2025 (م1 و م2) بالتوقيت", isl: "استخراج الأحكام والفوائد من البكالوريات", arb: "تطبيقات مكثفة في البناء اللغوي", hist: "مراجعة المصطلحات والتواريخ والخرائط", fr: "تدريب سريع على التلخيص في 20 دقيقة", en: "تدريب سريع على الفقرة في 20 دقيقة", philo: "مراجعة الحجج والأقوال الفلسفية" },
  { bio: "محاكاة نهائية: حل باك 2026 (م1 و م2) بالتوقيت", math: "محاكاة نهائية: حل باك 2024 و 2025 بالتوقيت", phy: "محاكاة نهائية: حل باك 2026 (م1 و م2) بالتوقيت", isl: "مراجعة المخططات الذهنية لدروس الشريعة", arb: "قراءة ملخصات الأدب والبلاغة والقواعد", hist: "استرجاع التواريخ والشخصيات بصوت مرتفع", fr: "قراءة نماذج المقدمات والخاتمات", en: "قراءة نماذج المقدمات والخاتمات", philo: "مراجعة خطوات كل منهجية وتوسعة الأفكار" },
  { bio: "أسبوع البكالوريا: مراجعة خفيفة للملخصات فقط", math: "أسبوع البكالوريا: تصفح ملخص القوانين بهدوء", phy: "أسبوع البكالوريا: تصفح بطاقات القوانين فقط", isl: "تحضير الاستدعاء، بطاقة التعريف والأقلام", arb: "النوم الكافي والمبكر ليلة كل امتحان", hist: "التركيز على امتحان كل يوم بيومه فقط", fr: "قراءة الأسئلة بتأنٍ واستغلال الوقت", en: "الثقة في النفس وفي مجهودك طوال السنة", philo: "بالتوفيق والنجاح بامتياز في باك 2027!" }
];

(function () {
  if (typeof applyAutoWeeklyDates !== "function" || typeof plan === "undefined") return;
  const origApply = applyAutoWeeklyDates;
  applyAutoWeeklyDates = function () {
    origApply();
    const wNum = typeof getActiveWeekNumber === "function" ? getActiveWeekNumber() : 1;
    const idx = Math.max(0, Math.min(wNum - 1, WEEKLY_COURSES.length - 1));
    const c = WEEKLY_COURSES[idx];
    const pfx = `w${idx + 1}_`;
    const sel = document.getElementById("weekSelect");
    if (sel && sel.options.length !== WEEKLY_COURSES.length) {
      sel.innerHTML = WEEKLY_COURSES.map((_, i) => `<option value="${i + 1}">الأسبوع ${i + 1}</option>`).join("");
      sel.value = String(wNum);
    }
    const mapData = [
      { m: c.bio, s: c.isl },
      { m: c.math, s: c.arb },
      { m: c.phy, s: c.hist },
      { m: c.bio, s: c.fr },
      { m: c.math, s: c.en },
      { m: c.phy, s: c.philo },
      { m: `مراجعة شاملة للأسبوع ${idx + 1}: ${c.bio}`, s: `استرجاع حفظ الأسبوع ${idx + 1}: ${c.isl}` }
    ];
    plan.forEach((dayObj, dIdx) => {
      const item = mapData[dIdx] || mapData[0];
      if (dayObj.mainTasks && dayObj.mainTasks[0]) {
        dayObj.mainTasks[0].title = item.m;
        dayObj.mainTasks.forEach((t, ti) => { t.id = `${pfx}d${dIdx + 1}m${ti + 1}`; });
      }
      if (dayObj.subTasks && dayObj.subTasks[0]) {
        dayObj.subTasks[0].title = item.s;
        dayObj.subTasks.forEach((t, ti) => { t.id = `${pfx}d${dIdx + 1}s${ti + 1}`; });
      }
    });
  };
  applyAutoWeeklyDates();
  if (typeof renderTabs === "function") renderTabs();
  if (typeof renderTasks === "function") renderTasks();
  if (typeof renderStats === "function") renderStats();
})();
