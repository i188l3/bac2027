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
const BAC_21_WEEKS = [  ["الأسبوع 1: استرجاع مكثف للفصل الأول (الجزء 1)", "مراجعة تركيب البروتين + بنية البروتين + باك 2018 و 2019", "مراجعة النهايات، الاستمرارية والاشتقاقية + باك 2017 و 2020", "مراجعة المتابعة الزمنية والتحولات النووية + باك 2018 و 2021", "مراجعة العقيدة، الرسالات ومقاصد الشريعة + باك 2020", "مراجعة عصر الضعف، المنفى والشعر السياسي + باك 2019", "مراجعة الحرب الباردة والتعايش السلمي + باك 2018", "مراجعة منهجية النص التاريخي + Compte Rendu", "مراجعة الوحدة 1 و 2 (Ethics & Safety) + باك 2019", "ضبط المقالة الجدلية + أصل الرياضيات + باك 2018"],
  ["الأسبوع 2: استرجاع مكثف للفصل الأول (الجزء 2) + باك", "مراجعة النشاط الإنزيمي + مدخل للمناعة + باك 2020 و 2022", "مراجعة الدالة الأسية ومناقشاتها البيانية + باك 2021 و 2023", "مراجعة الظواهر الكهربائية (RC و RL) + باك 2020 و 2022", "مراجعة المساواة، الصحة ومصادر التشريع + باك 2022", "مراجعة الالتزام، النثر العلمي والإعراب + باك 2021", "مراجعة التقدم والتخلف والمبادلات + باك 2021", "حل موضوع بكالوريا 2021 كامل في الفرنسية", "حل موضوع بكالوريا 2020 كامل في الإنجليزية", "مقالة العلوم التجريبية والحتمية + باك 2021"],
  ["الأسبوع 3: المناعة الخلطية، اللوغاريتمية والأحماض والأسس", "دور البروتينات في الدفاع عن الذات (الخلطية)", "الدالة اللوغاريتمية (ln): الخواص والنهايات", "تطور جملة كيميائية نحو التوازن (pH)", "القياس، المصلحة المرسلة والقيم في القرآن", "الجمل التي لها محل والتي لا محل لها", "الثورة الجزائرية: الظروف والاستراتيجية", "النص الحجاجي ومؤشرات الرأي + باك 2022", "الوحدة 3 (Astronomy) + قواعدها + باك 2022", "مقالة البيولوجيا والمادة الحية + باك 2022"],
  ["الأسبوع 4: المناعة الخلوية و VIH، مسائل ln والمعايرة", "المناعة الخلوية وفقدان المناعة المكتسبة VIH", "مسائل شاملة في الدالة اللوغاريتمية", "المعايرة الـ pH مترية وثابت الحموضة Ka", "الوقف والربا وأحكامه + باك 2023", "الصور البيانية والبلاغة + باك 2022", "مخططات ديغول ومفاوضات إيفيان + باك 2022", "النداء (L'Appel) وبنيته اللغوية + باك 2018", "كتابة الفقرات الجاهزة للوحدات + باك 2023", "مقالة العلوم الإنسانية (التاريخ) + باك 2017"],
  ["الأسبوع 5 (فيفري): الاتصال العصبي، المتتاليات والميكانيك", "الاتصال العصبي: كمون الراحة والعمل", "المتتاليات العددية: التراجع والرتابة والتقارب", "الميكانيك: قوانين نيوتن وحركة الكواكب والأقمار", "المعاملات المالية الجائزة (المرابحة والصرف)", "المسرحية والقصة في الأدب المعاصر", "الجغرافيا: الولايات المتحدة والاتحاد الأوروبي", "حل موضوع باك 2022 كامل في الفرنسية", "حل موضوع باك 2021 كامل في الإنجليزية", "مقالة الشعور بالأنا والغير + باك 2020"],
  ["الأسبوع 6: المشابك، المتتاليات الحسابية والهندسية والسقوط", "المشابك وتأثير المخدرات والسموم + باك 2023", "المتتاليات الحسابية والهندسية والمجاميع", "السقوط الشاقلي والحر وحركة القذيفة", "الحرية الشخصية والنسب والتبني + باك 2021", "حل موضوع باك 2023 كامل في العربية", "شرق وجنوب شرق آسيا والبترول والقمح", "أزمنة الأفعال وروابط السبب والنتيجة", "قواعد النطق Final -ed / -s / Stress", "مقالة الحرية والمسؤولية + باك 2019"],
  ["الأسبوع 7: التركيب الضوئي، المتتاليات بالدوال والمستوي المائل", "التركيب الضوئي (الكيموضوئية والحيوية)", "المتتاليات المرتبطة بالدوال والبرهان على التقارب", "المستوي المائل والأفقي والاهتزازات", "العلاقات الاجتماعية وخطبة حجة الوداع", "العروض والبحور الشعرية والتلخيص", "حركات التحرر وعدم الانحياز + باك 2019", "كتابة Compte Rendu Critique + باك 2023", "مراجعة شاملة للأزمنة والروابط + باك 2019", "مقالة العنف والتسامح والعولمة + باك 2021"],
  ["الأسبوع 8: التنفس والتخمر، الدوال الأصلية والتكامل والأسترة", "التنفس والتخمر وتحويل الطاقة الكامنة", "الدوال الأصلية والحساب التكاملي والمساحات", "الأسترة، التصبن ومردود التفاعل + باك 2019", "أحكام الميراث والفرائض + باك 2020 و 2023", "حل موضوع باك 2024 كامل في العربية", "استعادة السيادة الوطنية وفلسطين + باك 2023", "حل موضوع باك 2024 كامل في الفرنسية", "حل موضوع باك 2024 كامل في الإنجليزية", "مقالة الأنظمة الاقتصادية + باك 2023"],
  ["الأسبوع 9 (مارس): الجيولوجيا، المعادلات التفاضلية والاحتمالات", "الجيولوجيا: بنية الكرة الأرضية والتكتونية", "المعادلات التفاضلية + مدخل للاحتمالات", "مراجعة البروتوكولات التجريبية للفيزياء", "حل مواضيع باك 2018 و 2019 في الشريعة", "مراجعة القواعد النحوية المتكررة + باك 2019", "التعليق على الجداول والخرائط الصماء", "مراجعة المصطلحات التاريخية والحجاجية", "مراجعة أسئلة البناء الفكري واللغوي", "ضبط منهجية تحليل نص فلسفي + باك 2024"],
  ["الأسبوع 10: الاحتمالات، المتغير العشوائي والمسعى العلمي", "تمارين المسعى العلمي في المناعة والأعصاب", "الاحتمالات: الشجرة، التوفيقات والمتغير العشوائي", "حل تمارين شاملة في الكهرباء والميكانيك", "حل مواضيع باك 2020 و 2021 في الشريعة", "تطبيقات مكثفة في البناء اللغوي والبلاغة", "مراجعة التواريخ والشخصيات للوحدتين 1 و 2", "حل موضوع باك 2020 في الفرنسية", "حل موضوع باك 2018 في الإنجليزية", "مراجعة الحجج والأقوال الفلسفية"],
  ["الأسبوع 11: الأعداد المركبة والتحويلات النقطية", "حل تمارين شاملة في التركيب الضوئي والتنفس", "الأعداد المركبة: الشكل المثلثي والأسّي", "حل تمارين شاملة في النووي والأحماض والأسس", "حل مواضيع باك 2022 و 2023 في الشريعة", "حل موضوع باك 2020 في العربية", "حل موضوع باك 2020 في الاجتماعيات", "حل موضوع باك 2018 في الفرنسية", "حل موضوع باك 2019 في الإنجليزية", "حل موضوع باك 2020 في الفلسفة"],
  ["الأسبوع 12: إتمام البرنامج بالكامل قبل أفريل", "حل موضوع باك 2024 علوم (م1 و م2)", "التحويلات النقطية في المركبة + باك 2024", "حل موضوع باك 2024 فيزياء (م1 و م2)", "حل موضوع باك 2024 كامل في الشريعة", "حل موضوع باك 2021 في العربية", "حل موضوع باك 2021 في الاجتماعيات", "حل موضوع باك 2019 في الفرنسية", "حل موضوع باك 2020 في الإنجليزية", "حل موضوع باك 2021 في الفلسفة"],

    ["الأسبوع 13 (بداية أفريل): رحلة البكالوريات — دورة 2018", "حل موضوع بكالوريا 2018 علوم (4 سا)", "حل موضوع بكالوريا 2018 رياضيات (3.5 سا)", "حل موضوع بكالوريا 2018 فيزياء (3.5 سا)", "حل بكالوريا 2018 شريعة", "حل بكالوريا 2018 عربية", "حل بكالوريا 2018 اجتماعيات", "حل بكالوريا 2018 فرنسية", "حل بكالوريا 2018 إنجليزية", "حل بكالوريا 2018 فلسفة"],
  ["الأسبوع 14: رحلة البكالوريات — دورة 2019", "حل موضوع بكالوريا 2019 علوم (4 سا)", "حل موضوع بكالوريا 2019 رياضيات (3.5 سا)", "حل موضوع بكالوريا 2019 فيزياء (3.5 سا)", "حل بكالوريا 2019 شريعة", "حل بكالوريا 2019 عربية", "حل بكالوريا 2019 اجتماعيات", "حل بكالوريا 2019 فرنسية", "حل بكالوريا 2019 إنجليزية", "حل بكالوريا 2019 فلسفة"],
  ["الأسبوع 15: رحلة البكالوريات — دورة 2020", "حل موضوع بكالوريا 2020 علوم (4 سا)", "حل موضوع بكالوريا 2020 رياضيات (3.5 سا)", "حل موضوع بكالوريا 2020 فيزياء (3.5 سا)", "حل بكالوريا 2020 شريعة", "حل بكالوريا 2020 عربية", "حل بكالوريا 2020 اجتماعيات", "حل بكالوريا 2020 فرنسية", "حل بكالوريا 2020 إنجليزية", "حل بكالوريا 2020 فلسفة"],
  ["الأسبوع 16: رحلة البكالوريات — دورة 2021", "حل موضوع بكالوريا 2021 علوم (4 سا)", "حل موضوع بكالوريا 2021 رياضيات (3.5 سا)", "حل موضوع بكالوريا 2021 فيزياء (3.5 سا)", "حل بكالوريا 2021 شريعة", "حل بكالوريا 2021 عربية", "حل بكالوريا 2021 اجتماعيات", "حل بكالوريا 2021 فرنسية", "حل بكالوريا 2021 إنجليزية", "حل بكالوريا 2021 فلسفة"],
  ["الأسبوع 17 (بداية ماي): محاكاة البكالوريا — دورة 2022", "حل بكالوريا 2022 علوم (م1 و م2) بالتوقيت", "حل بكالوريا 2022 رياضيات (م1 و م2) بالتوقيت", "حل بكالوريا 2022 فيزياء (م1 و م2) بالتوقيت", "حل بكالوريا 2022 شريعة", "حل بكالوريا 2022 عربية", "حل بكالوريا 2022 اجتماعيات", "حل بكالوريا 2022 فرنسية", "حل بكالوريا 2022 إنجليزية", "حل بكالوريا 2022 فلسفة"],
  ["الأسبوع 18: محاكاة البكالوريا — دورة 2023", "حل بكالوريا 2023 علوم (م1 و م2) بالتوقيت", "حل بكالوريا 2023 رياضيات (م1 و م2) بالتوقيت", "حل بكالوريا 2023 فيزياء (م1 و م2) بالتوقيت", "حل بكالوريا 2023 شريعة", "حل بكالوريا 2023 عربية", "حل بكالوريا 2023 اجتماعيات", "حل بكالوريا 2023 فرنسية", "حل بكالوريا 2023 إنجليزية", "حل بكالوريا 2023 فلسفة"],
  ["الأسبوع 19: محاكاة البكالوريا — دورة 2024", "حل بكالوريا 2024 علوم (م1 و م2) بالتوقيت", "حل بكالوريا 2024 رياضيات (م1 و م2) بالتوقيت", "حل بكالوريا 2024 فيزياء (م1 و م2) بالتوقيت", "حل بكالوريا 2024 شريعة", "حل بكالوريا 2024 عربية", "حل بكالوريا 2024 اجتماعيات", "حل بكالوريا 2024 فرنسية", "حل بكالوريا 2024 إنجليزية", "حل بكالوريا 2024 فلسفة"],
  ["الأسبوع 20: محاكاة البكالوريا — دورة 2025", "حل بكالوريا 2025 علوم (م1 و م2) بالتوقيت", "حل بكالوريا 2025 رياضيات (م1 و م2) بالتوقيت", "حل بكالوريا 2025 فيزياء (م1 و م2) بالتوقيت", "حل بكالوريا 2025 شريعة", "حل بكالوريا 2025 عربية", "حل بكالوريا 2025 اجتماعيات", "حل بكالوريا 2025 فرنسية", "حل بكالوريا 2025 إنجليزية", "حل بكالوريا 2025 فلسفة"],
  ["الأسبوع 21 (نهاية ماي): المحاكاة الختامية — دورة 2026", "حل بكالوريا 2026 علوم (م1 و م2) + الكلمات المفتاحية", "حل بكالوريا 2026 رياضيات (م1 و م2) + ملخص القوانين", "حل بكالوريا 2026 فيزياء (م1 و م2) + ملخص القوانين", "مراجعة شاملة للمخططات الذهنية في الشريعة", "مراجعة البلاغة والإعراب والتقييم النقدي", "تثبيت التواريخ والشخصيات والخرائط", "مراجعة نماذج Compte Rendu والمنهجية", "مراجعة نماذج الفقرات وقواعد التحويل", "مراجعة المقالات الفلسفية الأساسية والمنهجيات"]
];

(function () {
  if (typeof applyAutoWeeklyDates !== "function" || typeof plan === "undefined") return;
  const origFn = applyAutoWeeklyDates;
  applyAutoWeeklyDates = function () {
    origFn();
    const wNum = typeof getActiveWeekNumber === "function" ? getActiveWeekNumber() : 1;
    const idx = Math.max(0, Math.min(wNum - 1, BAC_21_WEEKS.length - 1));
    const w = BAC_21_WEEKS[idx];
    const pfx = "w" + (idx + 1) + "_";

    const sel = document.getElementById("weekSelect");
    if (sel && sel.options.length !== BAC_21_WEEKS.length) {
      sel.innerHTML = BAC_21_WEEKS.map((_, i) => `<option value="${i + 1}">الأسبوع ${i + 1}</option>`).join("");
      sel.value = String(wNum);
    }

    const head = document.getElementById("plannerWeekHeading");
    const sub = document.getElementById("plannerWeekSub");
    if (head) head.textContent = w[0];
    if (sub) sub.textContent = idx < 12 ? "المرحلة 1: إتمام البرنامج من الصفر قبل أفريل" : "المرحلة 2 (أفريل وماي): رحلة حل البكالوريات السابقة والمحاكاة";

    const pairs = [[w[1], w[4]], [w[2], w[5]], [w[3], w[6]], [w[1], w[7]], [w[2], w[8]], [w[3], w[9]], ["مراجعة شاملة: " + w[1], "استرجاع: " + w[4]]];
    plan.forEach((d, i) => {
      if (d.mainTasks && d.mainTasks[0]) {
        d.mainTasks[0].title = pairs[i][0];
        d.mainTasks[0].query = pairs[i][0] + " بكالوريا الجزائر";
        d.mainTasks.forEach((t, ti) => { t.id = pfx + "d" + (i + 1) + "m" + (ti + 1); });
      }
      if (d.subTasks && d.subTasks[0]) {
        d.subTasks[0].title = pairs[i][1];
        d.subTasks[0].query = pairs[i][1] + " بكالوريا الجزائر";
        d.subTasks.forEach((t, ti) => { t.id = pfx + "d" + (i + 1) + "s" + (ti + 1); });
      }
    });
  };
  applyAutoWeeklyDates();
  if (typeof renderTabs === "function") renderTabs();
  if (typeof renderTasks === "function") renderTasks();
  if (typeof renderStats === "function") renderStats();
})();
// ================= إضافة زر تسجيل الخروج بجانب تعديل المعلومات =================
(function addLogoutButton() {
  const editBtn = Array.from(document.querySelectorAll("button, a, div")).find(
    el => el.textContent && el.textContent.trim() === "تعديل معلومات"
  );
  if (!editBtn || document.getElementById("logoutBtn")) return;

  const logoutBtn = document.createElement("button");
  logoutBtn.id = "logoutBtn";
  logoutBtn.type = "button";
  logoutBtn.textContent = "تسجيل خروج";
  logoutBtn.style.cssText = "margin-right: 6px; padding: 4px 10px; font-size: 11px; border-radius: 8px; border: 1px solid rgba(255,90,90,0.4); background: rgba(255,70,70,0.15); color: #ff7b7b; cursor: pointer; font-family: inherit;";

  logoutBtn.addEventListener("click", () => {
    if (confirm("هل أنت متأكد من تسجيل الخروج؟")) {
      if (typeof STATE_KEY !== "undefined") localStorage.removeItem(STATE_KEY);
      localStorage.clear();
      location.reload();
    }
  });

  editBtn.parentNode.insertBefore(logoutBtn, editBtn.nextSibling);
})();
// ================= جدول تقدم الأعضاء في الصفحة الرئيسية =================
(function addHomeProgressTable() {
  const homeView = document.getElementById("homeView");
  if (!homeView || document.getElementById("homeMembersCard")) return;

  const card = document.createElement("div");
  card.id = "homeMembersCard";
  card.style.cssText = "margin-top: 20px; padding: 18px; border-radius: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);";
  card.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h3 style="margin:0; font-size:16px; color:#fff;">🏆 ترتيب وتقدم الأعضاء في البرنامج</h3>
      <span id="homeTotalMembersBadge" style="font-size:12px; color:#94a3b8;">تحديث مباشر</span>
    </div>
    <div style="overflow-x:auto;">
      <table style="width:100%; border-collapse:collapse; text-align:right; font-size:13px;">
        <thead>
          <tr style="border-bottom:1px solid rgba(255,255,255,0.1); color:#94a3b8;">
            <th style="padding:10px 8px;">#</th>
            <th style="padding:10px 8px;">الطالب</th>
            <th style="padding:10px 8px;">المهام المنجزة</th>
            <th style="padding:10px 8px;">الساعات</th>
            <th style="padding:10px 8px;">نسبة التقدم</th>
          </tr>
        </thead>
        <tbody id="homeMembersTableBody"></tbody>
      </table>
    </div>
  `;
  homeView.appendChild(card);

  window.renderHomeMembersTable = function () {
    const tbody = document.getElementById("homeMembersTableBody");
    const badge = document.getElementById("homeTotalMembersBadge");
    if (!tbody || typeof state === "undefined" || typeof calcMemberStats !== "function") return;

    const list = (state.members || [])
      .map(name => ({ name, ...calcMemberStats(name) }))
      .sort((a, b) => b.pct - a.pct || b.hours - a.hours);

    if (badge) badge.textContent = `${list.length} أعضاء`;

    tbody.innerHTML = list.map((m, i) => {
      const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1);
      const isMe = m.name === state.activeMember;
      return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05); background:${isMe ? "rgba(59,130,246,0.12)" : "transparent"};">
          <td style="padding:10px 8px; font-weight:bold;">${medal}</td>
          <td style="padding:10px 8px; color:#fff; font-weight:${isMe ? "bold" : "normal"};">${m.name} ${isMe ? "(أنت)" : ""}</td>
          <td style="padding:10px 8px; color:#cbd5e1;">${m.doneTasks} / ${m.totalTasks}</td>
          <td style="padding:10px 8px; color:#38bdf8;">${m.hours} س</td>
          <td style="padding:10px 8px; min-width:120px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <div style="flex:1; height:7px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden;">
                <div style="width:${m.pct}%; height:100%; background:#22c55e;"></div>
              </div>
              <span style="font-size:12px; color:#4ade80; font-weight:bold;">${m.pct}%</span>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  };

  if (typeof renderLeaderboard === "function") {
    const origLB = renderLeaderboard;
    renderLeaderboard = function () {
      origLB();
      window.renderHomeMembersTable();
    };
  }
  window.renderHomeMembersTable();
})();
// ======= مركز الجدول الأسبوعي الشامل - BAC 2027 =======
(function addUnifiedBacPlanner() {
  const homeView = document.getElementById("homeView") || document.querySelector(".main");
  if (!homeView || document.getElementById("unified-bac-planner")) return;

  const style = document.createElement("style");
  style.textContent = [
    "#unified-bac-planner{background:rgba(16,20,29,.96);border:1px solid rgba(99,102,241,.3);border-radius:24px;padding:22px;margin-top:22px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,.55);direction:rtl}",
    ".ubp-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,.08)}",
    ".ubp-title{margin:0;font-size:1.22rem;font-weight:800;color:#a5b4fc}",
    ".ubp-tabs{display:flex;gap:8px;flex-wrap:wrap}",
    ".ubp-tab-btn{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#cbd5e1;padding:8px 14px;border-radius:12px;font-size:.82rem;font-weight:700;cursor:pointer}",
    ".ubp-tab-btn.active{background:linear-gradient(135deg,#6366f1,#4f46e5);border-color:#818cf8;color:#fff}",
    ".ubp-toolbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px}",
    ".ubp-action-btn{background:rgba(16,185,129,.16);border:1px solid rgba(16,185,129,.4);color:#6ee7b7;padding:6px 12px;border-radius:10px;font-size:.78rem;font-weight:700;cursor:pointer}",
    ".ubp-action-btn.danger{background:rgba(244,63,94,.15);border-color:rgba(244,63,94,.35);color:#fda4af}",
    ".ubp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(295px,1fr));gap:14px}",
    ".ubp-day-card{background:rgba(11,14,20,.94);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:15px;display:flex;flex-direction:column;gap:8px}",
    ".ubp-day-card.today{border:1.5px solid #10b981;box-shadow:0 0 22px rgba(16,185,129,.16)}",
    ".ubp-day-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.07);padding-bottom:7px}",
    ".ubp-today-pill{background:#10b981;color:#052e16;font-size:.72rem;font-weight:800;padding:2px 9px;border-radius:99px}",
    ".ubp-slot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;font-size:.81rem;cursor:pointer;border:1px solid transparent}",
    ".ubp-slot.t-lycee{background:rgba(244,63,94,.13);border-color:rgba(244,63,94,.3);color:#fecdd3}",
    ".ubp-slot.t-cours{background:rgba(245,158,11,.15);border-color:rgba(245,158,11,.35);color:#fde68a;font-weight:700}",
    ".ubp-slot.t-gym{background:rgba(56,189,248,.13);border-color:rgba(56,189,248,.3);color:#bae6fd}",
    ".ubp-slot.t-study{background:rgba(16,185,129,.14);border-color:rgba(16,185,129,.32);color:#a7f3d0;font-weight:600}",
    ".ubp-slot.done{opacity:.45;text-decoration:line-through}",
    ".ubp-yt{text-decoration:none;background:rgba(239,68,68,.22);color:#fca5a5;border:1px solid rgba(239,68,68,.4);padding:2px 6px;border-radius:6px;font-size:.69rem;margin-right:4px}",
    ".ubp-table-wrap{overflow-x:auto;border-radius:14px;border:1px solid rgba(255,255,255,.08)}",
    ".ubp-table{width:100%;border-collapse:collapse;min-width:750px;text-align:center}",
    ".ubp-table th{background:rgba(99,102,241,.15);color:#c7d2fe;padding:10px 6px;font-size:.82rem}",
    ".ubp-table td{padding:7px 5px;border:1px solid rgba(255,255,255,.06)}",
    ".ubp-select{width:100%;background:#0f131c;color:#e2e8f0;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:6px 4px;font-size:.78rem}"
  ].join("");
  document.head.appendChild(style);

  const container = document.createElement("section");
  container.id = "unified-bac-planner";

  const topDiv = document.createElement("div");
  topDiv.className = "ubp-top";
  topDiv.innerHTML = '<div><h2 class="ubp-title">📅 مركز الجدول الأسبوعي الشامل (<span id="ubp-week-txt">الأسبوع الحالي</span>)</h2><small style="color:#94a3b8">مربوط مباشرة بمهام المنصة، الليسي، الليكور، وحصص الجيم</small></div>';

  const tabsDiv = document.createElement("div");
  tabsDiv.className = "ubp-tabs";

  const btnCustom = document.createElement("button");
  btnCustom.type = "button";
  btnCustom.className = "ubp-tab-btn active";
  btnCustom.textContent = "⚡ برنامج معتز المخصص";

  const btnFree = document.createElement("button");
  btnFree.type = "button";
  btnFree.className = "ubp-tab-btn";
  btnFree.textContent = "✏️ جدول حر (لأي طالب)";

  tabsDiv.appendChild(btnCustom);
  tabsDiv.appendChild(btnFree);
  topDiv.appendChild(tabsDiv);

  const toolDiv = document.createElement("div");
  toolDiv.className = "ubp-toolbar";
  toolDiv.innerHTML = '<div style="font-size:.78rem;color:#94a3b8">🏫 ليسي | 📚 ليكور | 🏋️ جيم (1.5 سا) | 🔥 مهام المنصة (راحة 10-15 د)</div>';

  const actionsDiv = document.createElement("div");
  actionsDiv.style.cssText = "display:flex;gap:8px";

  const btnPrimary = document.createElement("button");
  btnPrimary.type = "button";
  btnPrimary.className = "ubp-action-btn";
  btnPrimary.textContent = "🔄 مزامنة مهام المنصة";

  const btnReset = document.createElement("button");
  btnReset.type = "button";
  btnReset.className = "ubp-action-btn danger";
  btnReset.textContent = "تصفير";

  actionsDiv.appendChild(btnPrimary);
  actionsDiv.appendChild(btnReset);
  toolDiv.appendChild(actionsDiv);

  const bodyDiv = document.createElement("div");
  bodyDiv.id = "ubp-body";

  container.appendChild(topDiv);
  container.appendChild(toolDiv);
  container.appendChild(bodyDiv);
  homeView.appendChild(container);

  let currentMode = localStorage.getItem("bac2027_planner_mode") || "custom";
  const DAYS = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

  function getDayTasks(idx) {
    if (typeof plan !== "undefined" && Array.isArray(plan) && plan[idx]) {
      const d = plan[idx];
      return {
        main: (d.mainTasks && d.mainTasks[0]) || { id: "m_" + idx, title: "مادة أساسية (المنصة)", query: "بكالوريا الجزائر" },
        sub: (d.subTasks && d.subTasks[0]) || { id: "s_" + idx, title: "مادة ثانوية (المنصة)", query: "بكالوريا الجزائر" },
        week: d.week || 1
      };
    }
    return {
      main: { id: "m_" + idx, title: "مادة أساسية (المنصة)", query: "بكالوريا 2027" },
      sub: { id: "s_" + idx, title: "مادة ثانوية (المنصة)", query: "بكالوريا 2027" },
      week: 1
    };
  }

  function isSlotDone(taskId, key) {
    if (typeof state !== "undefined" && state.progress && taskId && (taskId in state.progress)) {
      return !!state.progress[taskId];
    }
    const local = JSON.parse(localStorage.getItem("bac2027_unified_done") || "{}");
    return !!local[key];
  }

  function toggleSlot(taskId, key) {
    const val = !isSlotDone(taskId, key);
    const local = JSON.parse(localStorage.getItem("bac2027_unified_done") || "{}");
    local[key] = val;
    localStorage.setItem("bac2027_unified_done", JSON.stringify(local));
    if (typeof state !== "undefined" && state.progress && taskId) {
      state.progress[taskId] = val;
      if (typeof saveState === "function") saveState();
      if (typeof renderAll === "function") renderAll();
    }
    renderUnified();
  }

  function renderCustomMode() {
    bodyDiv.innerHTML = "";
    const today = new Date().getDay();
    const wInfo = getDayTasks(0);
    const weekSpan = document.getElementById("ubp-week-txt");
    if (weekSpan) weekSpan.textContent = "الأسبوع " + wInfo.week;

    const myPlan = [
      { idx: 0, name: "الأحد", slots: [
        { time: "08:00 - 15:30", title: "🏫 الليسي", type: "lycee" },
        { time: "16:00 - 17:30", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "18:30 - 20:00", task: getDayTasks(0).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "20:15 - 21:45", task: getDayTasks(0).sub, lbl: "📚 ثانوية (راحة 15د):", type: "study" }
      ]},
      { idx: 1, name: "الإثنين", slots: [
        { time: "08:00 - 17:30", title: "🏫 الليسي", type: "lycee" },
        { time: "18:00 - 19:30", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "20:15 - 21:30", task: getDayTasks(1).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "21:40 - 22:30", task: getDayTasks(1).sub, lbl: "📚 ثانوية (راحة 10د):", type: "study" }
      ]},
      { idx: 2, name: "الثلاثاء", slots: [
        { time: "08:00 - 12:00", title: "🏫 الليسي", type: "lycee" },
        { time: "13:30 - 15:30", task: getDayTasks(2).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "15:45 - 17:15", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "18:30 - 20:00", title: "🧬 علوم طبيعية: مراجعة الليسي", type: "study" },
        { time: "20:15 - 21:30", task: getDayTasks(2).sub, lbl: "📚 ثانوية (راحة 15د):", type: "study" }
      ]},
      { idx: 3, name: "الأربعاء", slots: [
        { time: "08:00 - 17:30", title: "🏫 الليسي (راحة من الجيم)", type: "lycee" },
        { time: "18:15 - 19:30", task: getDayTasks(3).sub, lbl: "📚 ثانوية:", type: "study" },
        { time: "19:45 - 21:15", task: getDayTasks(3).main, lbl: "🔥 أساسية (راحة 15د):", type: "study" },
        { time: "21:25 - 22:15", title: "🧠 فلسفة: ضبط مقالة (راحة 10د)", type: "study" }
      ]},
      { idx: 4, name: "الخميس", slots: [
        { time: "08:00 - 15:30", title: "🏫 الليسي", type: "lycee" },
        { time: "16:00 - 17:30", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "18:30 - 20:00", task: getDayTasks(4).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "20:15 - 21:30", task: getDayTasks(4).sub, lbl: "📚 ثانوية (راحة 15د):", type: "study" }
      ]},
      { idx: 5, name: "الجمعة", slots: [
        { time: "08:30 - 10:30", task: getDayTasks(5).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "10:45 - 12:15", task: getDayTasks(5).sub, lbl: "📚 ثانوية (راحة 15د):", type: "study" },
        { time: "16:00 - 18:00", title: "🧬 ليكور علوم طبيعية", type: "cours" },
        { time: "18:30 - 20:00", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "20:30 - 22:00", title: "🧬 تثبيت درس ليكور العلوم", type: "study" }
      ]},
      { idx: 6, name: "السبت", slots: [
        { time: "08:30 - 10:30", title: "⚛️ فيزياء: حل موضوع بكالوريا", type: "study" },
        { time: "11:00 - 13:00", title: "📐 ليكور رياضيات", type: "cours" },
        { time: "14:30 - 16:00", task: getDayTasks(6).main, lbl: "🔥 أساسية:", type: "study" },
        { time: "16:15 - 17:45", title: "🏋️ الجيم (1.5 سا)", type: "gym" },
        { time: "18:30 - 20:00", task: getDayTasks(6).sub, lbl: "📚 ثانوية:", type: "study" }
      ]}
    ];

    const gridEl = document.createElement("div");
    gridEl.className = "ubp-grid";

    myPlan.forEach(function (d) {
      const cardEl = document.createElement("div");
      cardEl.className = "ubp-day-card" + (d.idx === today ? " today" : "");

      const headEl = document.createElement("div");
      headEl.className = "ubp-day-head";
      const nameB = document.createElement("strong");
      nameB.textContent = d.name;
      headEl.appendChild(nameB);

      if (d.idx === today) {
        const pill = document.createElement("span");
        pill.className = "ubp-today-pill";
        pill.textContent = "📍 اليوم";
        headEl.appendChild(pill);
      }
      cardEl.appendChild(headEl);

      d.slots.forEach(function (s, sIdx) {
        const key = d.idx + "_" + sIdx;
        const tid = s.task ? s.task.id : "";
        const done = isSlotDone(tid, key);
        const txt = s.task ? (s.lbl + " " + s.task.title) : s.title;

        const slotEl = document.createElement("div");
        slotEl.className = "ubp-slot t-" + s.type + (done ? " done" : "");
        slotEl.onclick = function () { toggleSlot(tid, key); };

        const leftBox = document.createElement("div");
        const spanTxt = document.createElement("span");
        spanTxt.textContent = (done ? "✔ " : "") + txt;
        leftBox.appendChild(spanTxt);

        if (s.task && s.task.query) {
          const ytLink = document.createElement("a");
          const baseUrl = (typeof YT_SEARCH_BASE !== "undefined") ? YT_SEARCH_BASE : "https://youtube.com";
          ytLink.href = baseUrl + encodeURIComponent(s.task.query);
          ytLink.target = "_blank";
          ytLink.className = "ubp-yt";
          ytLink.textContent = "▶ فيديو";
          ytLink.onclick = function (e) { e.stopPropagation(); };
          leftBox.appendChild(ytLink);
        }

        const timeSpan = document.createElement("span");
        timeSpan.style.cssText = "font-size:.72rem;opacity:.85;white-space:nowrap";
        timeSpan.textContent = s.time;

        slotEl.appendChild(leftBox);
        slotEl.appendChild(timeSpan);
        cardEl.appendChild(slotEl);
      });

      gridEl.appendChild(cardEl);
    });

    bodyDiv.appendChild(gridEl);
  }

  function renderFreeMode() {
    bodyDiv.innerHTML = "";
    const grid = JSON.parse(localStorage.getItem("bac2027_free_grid") || "null") || DAYS.map(function () { return ["empty", "empty", "empty", "empty", "empty", "empty"]; });
    const opts = [
      { v: "empty", l: "— فارغ —" },
      { v: "lycee", l: "🏫 ليسي" },
      { v: "cours", l: "📚 ليكور" },
      { v: "gym", l: "🏋️ جيم" },
      { v: "main", l: "🔥 أساسية (المنصة)" },
      { v: "sub", l: "📖 ثانوية (المنصة)" }
    ];

    const wrap = document.createElement("div");
    wrap.className = "ubp-table-wrap";
    const table = document.createElement("table");
    table.className = "ubp-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["اليوم", "08:00-10:00", "10:00-12:00", "13:30-15:30", "15:30-17:30", "18:30-20:30", "20:30-22:30"].forEach(function (h) {
      const th = document.createElement("th");
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    DAYS.forEach(function (day, dIdx) {
      const tr = document.createElement("tr");
      const dayTd = document.createElement("td");
      dayTd.style.fontWeight = "800";
      dayTd.textContent = day;
      tr.appendChild(dayTd);

      for (let sIdx = 0; sIdx < 6; sIdx++) {
        const td = document.createElement("td");
        const sel = document.createElement("select");
        sel.className = "ubp-select";
        opts.forEach(function (o) {
          const opt = document.createElement("option");
          opt.value = o.v;
          opt.textContent = o.l;
          if (grid[dIdx][sIdx] === o.v) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.onchange = function () {
          const cur = JSON.parse(localStorage.getItem("bac2027_free_grid") || "null") || DAYS.map(function () { return ["empty", "empty", "empty", "empty", "empty", "empty"]; });
          cur[dIdx][sIdx] = sel.value;
          localStorage.setItem("bac2027_free_grid", JSON.stringify(cur));
        };
        td.appendChild(sel);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    wrap.appendChild(table);
    bodyDiv.appendChild(wrap);
  }

  function renderUnified() {
    btnCustom.classList.toggle("active", currentMode === "custom");
    btnFree.classList.toggle("active", currentMode === "free");
    btnPrimary.textContent = currentMode === "custom" ? "🔄 مزامنة مهام المنصة" : "✨ توزيع تلقائي على الفارغ";
    if (currentMode === "custom") renderCustomMode();
    else renderFreeMode();
  }

  btnCustom.onclick = function () {
    currentMode = "custom";
    localStorage.setItem("bac2027_planner_mode", "custom");
    renderUnified();
  };

  btnFree.onclick = function () {
    currentMode = "free";
    localStorage.setItem("bac2027_planner_mode", "free");
    renderUnified();
  };

  btnPrimary.onclick = function () {
    if (currentMode === "custom") {
      renderUnified();
    } else {
      const grid = JSON.parse(localStorage.getItem("bac2027_free_grid") || "null") || DAYS.map(function () { return ["empty", "empty", "empty", "empty", "empty", "empty"]; });
      let toggle = true;
      for (let d = 0; d < 7; d++) {
        for (let s = 0; s < 6; s++) {
          if (grid[d][s] === "empty") {
            grid[d][s] = toggle ? "main" : "sub";
            toggle = !toggle;
          }
        }
      }
      localStorage.setItem("bac2027_free_grid", JSON.stringify(grid));
      renderUnified();
    }
  };

  btnReset.onclick = function () {
    if (currentMode === "custom") localStorage.removeItem("bac2027_unified_done");
    else localStorage.removeItem("bac2027_free_grid");
    renderUnified();
  };

  renderUnified();
})();
// ================= صفحة خاصة لمراقبة الأعضاء وعدد الدقائق (سري لمعتز عمي فقط - بدون أيقونات) =================
(function initPrivateAdminPage() {
  if (!window.fbDB) return;

  function getCleanKey(name) {
    return String(name || "زائر").replace(/[.#$\[\]\/]/g, "_").trim();
  }

  function isMoatazOnly() {
    const rawName = (typeof state !== "undefined" && state.activeMember) ? state.activeMember.trim() : "";
    return rawName === "معتز عمي";
  }

  let activeKey = null;
  let lastTick = Date.now();

  // تسجيل الحضور والدقائق في الخلفية لجميع الأعضاء
  function pingPresence(isLeaving) {
    const rawName = (typeof state !== "undefined" && state.activeMember) ? state.activeMember.trim() : "";
    if (!rawName || rawName === "أنا") return;

    const key = getCleanKey(rawName);
    const ref = window.fbDB.ref("bac2027/presence/" + key);
    const now = Date.now();
    const elapsedSec = isLeaving ? 0 : Math.min(Math.floor((now - lastTick) / 1000), 120);
    lastTick = now;

    if (activeKey !== key) {
      activeKey = key;
      ref.onDisconnect().update({ online: false, lastSeen: now });
    }

    ref.once("value", (snap) => {
      const prev = snap.val() || {};
      ref.update({
        name: rawName,
        online: !isLeaving,
        lastSeen: now,
        totalSeconds: (prev.totalSeconds || 0) + (elapsedSec > 0 ? elapsedSec : 0)
      });
    });
  }

  pingPresence(false);
  setInterval(() => pingPresence(false), 30000);
  window.addEventListener("beforeunload", () => pingPresence(true));

  // إنشاء الصفحة الخاصة وزر القائمة لمعتز عمي فقط
  function setupPrivatePage() {
    const navBtn = document.getElementById("privateAdminNavBtn");
    const adminSection = document.getElementById("privateAdminView");

    if (!isMoatazOnly()) {
      if (navBtn) navBtn.remove();
      if (adminSection) adminSection.remove();
      return false;
    }

    // 1. إضافة زر الصفحة في القائمة الجانبية (بدون أيقونات)
    if (!navBtn) {
      const refNav = document.querySelector("#sidebar button, #sidebar a, .sidebar button, .nav-btn");
      if (refNav && refNav.parentNode) {
        const btn = document.createElement("button");
        btn.id = "privateAdminNavBtn";
        btn.type = "button";
        btn.className = refNav.className;
        btn.classList.remove("active");
        btn.textContent = "مراقبة الأعضاء";
        btn.addEventListener("click", () => {
          document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
          document.querySelectorAll("#sidebar .active, .sidebar .active").forEach(el => el.classList.remove("active"));
          btn.classList.add("active");
          const sec = document.getElementById("privateAdminView");
          if (sec) sec.classList.remove("hidden");
        });
        refNav.parentNode.appendChild(btn);
      }
    }

    // 2. إنشاء قسم الصفحة المستقلة (بدون أيقونات)
    if (!adminSection) {
      const mainContainer = document.querySelector("main.main, main, #plannerView")?.parentNode;
      if (mainContainer) {
        const sec = document.createElement("section");
        sec.id = "privateAdminView";
        sec.className = "view hidden";
        sec.style.cssText = "padding: 20px;";
        sec.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; flex-wrap:wrap; gap:10px;">
            <div>
              <h2 style="margin:0 0 4px 0; font-size:20px; color:#fff;">سجل الحضور المباشر ومدة الدراسة</h2>
              <p style="margin:0; font-size:13px; color:#94a3b8;">صفحة خاصة بحساب معتز عمي فقط</p>
            </div>
            <span id="onlineCountBadge" style="font-size:12px; padding:6px 14px; border-radius:99px; background:rgba(16,185,129,0.15); border:1px solid rgba(16,185,129,0.3); color:#6ee7b7;">جاري التحميل...</span>
          </div>
          <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:16px; overflow-x:auto;">
            <table style="width:100%; border-collapse:collapse; text-align:right; font-size:13.5px;">
              <thead>
                <tr style="border-bottom:1px solid rgba(255,255,255,0.12); color:#94a3b8;">
                  <th style="padding:12px 10px;">اسم العضو</th>
                  <th style="padding:12px 10px;">الحالة الحالية</th>
                  <th style="padding:12px 10px;">مدة البقاء في المنصة</th>
                  <th style="padding:12px 10px;">آخر ظهور</th>
                </tr>
              </thead>
              <tbody id="adminPresenceBody"></tbody>
            </table>
          </div>
        `;
        mainContainer.appendChild(sec);
      }
    }

    return true;
  }

  // إخفاء الصفحة الخاصة عند الضغط على أي زر قائمة آخر
  document.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest("button, a");
    if (clickedBtn && clickedBtn.id !== "privateAdminNavBtn" && (clickedBtn.closest("#sidebar") || clickedBtn.closest(".sidebar"))) {
      const sec = document.getElementById("privateAdminView");
      const navBtn = document.getElementById("privateAdminNavBtn");
      if (sec) sec.classList.add("hidden");
      if (navBtn) navBtn.classList.remove("active");
    }
  });

  // تحديث بيانات الجدول مباشرة من Firebase
  window.fbDB.ref("bac2027/presence").on("value", (snapshot) => {
    if (!setupPrivatePage()) return;
    const tbody = document.getElementById("adminPresenceBody");
    const badge = document.getElementById("onlineCountBadge");
    if (!tbody) return;

    const raw = snapshot.val() || {};
    const now = Date.now();
    const users = Object.values(raw).map(u => {
      const isOnline = !!(u.online && u.lastSeen && (now - u.lastSeen < 120000));
      const mins = Math.floor((u.totalSeconds || 0) / 60);
      return { ...u, isOnline, mins };
    }).sort((a, b) => (b.isOnline - a.isOnline) || (b.mins - a.mins));

    const onlineCount = users.filter(u => u.isOnline).length;
    if (badge) badge.textContent = `متصل الآن: ${onlineCount} من ${users.length}`;

    tbody.innerHTML = users.map(u => {
      const statusHtml = u.isOnline
        ? `<span style="color:#4ade80; font-weight:bold;">متصل الآن</span>`
        : `<span style="color:#94a3b8;">غير متصل</span>`;
      const timeText = u.mins >= 60
        ? `${Math.floor(u.mins / 60)} ساعة و ${u.mins % 60} دقيقة`
        : `${u.mins} دقيقة`;
      const lastDate = u.lastSeen ? new Date(u.lastSeen).toLocaleTimeString("ar-DZ", { hour: "2-digit", minute: "2-digit" }) : "—";

      return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
          <td style="padding:12px 10px; color:#fff; font-weight:bold;">${u.name}</td>
          <td style="padding:12px 10px;">${statusHtml}</td>
          <td style="padding:12px 10px; color:#38bdf8; font-weight:bold;">${timeText}</td>
          <td style="padding:12px 10px; color:#cbd5e1;">${u.isOnline ? "نشط حالياً" : lastDate}</td>
        </tr>
      `;
    }).join("");
  });

  if (typeof renderMemberSelect === "function") {
    const prevSel = renderMemberSelect;
    renderMemberSelect = function () {
      prevSel();
      pingPresence(false);
      setupPrivatePage();
    };
  }

  setInterval(setupPrivatePage, 2000);
  setupPrivatePage();
})();
