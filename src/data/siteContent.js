export const languages = [
  { code: "en", label: "EN", direction: "ltr", name: "English" },
  { code: "fr", label: "FR", direction: "ltr", name: "Français" },
  { code: "ar", label: "AR", direction: "rtl", name: "العربية" },
];

const stages = {
  en: [
    "Product development",
    "Pattern making",
    "Cutting",
    "Garment manufacturing",
    "Washing & finishing",
    "Quality control",
    "Packaging",
  ],
  fr: [
    "Développement produit",
    "Patronage",
    "Coupe",
    "Confection",
    "Lavage et finition",
    "Contrôle qualité",
    "Emballage",
  ],
  ar: [
    "تطوير المنتج",
    "إعداد الباترون",
    "القص",
    "تصنيع الملابس",
    "الغسيل والتشطيب",
    "مراقبة الجودة",
    "التعبئة",
  ],
};

const shared = {
  en: {
    seo: {
      locale: "en_US",
      home: [
        "Knitwear Manufacturing in Tunisia | FZMTEX+",
        "FZMTEX+ develops and manufactures knitwear in Bekalta, Monastir, Tunisia. Explore our services, factory and production process.",
      ],
      services: [
        "Knitwear Production Services | FZMTEX+",
        "Explore FZMTEX+ services, from product development and pattern making through garment production, finishing, quality control and packing.",
      ],
      expertise: [
        "Garment Production Expertise | FZMTEX+",
        "Learn how FZMTEX+ coordinates the seven stages of knitwear production around approved samples and quality checks.",
      ],
      facilities: [
        "Knitwear Factory Facilities | FZMTEX+",
        "See the production areas and equipment at FZMTEX+, a knitwear manufacturer based in Bekalta, Monastir, Tunisia.",
      ],
      about: [
        "About FZMTEX+ | Knitwear Manufacturer in Tunisia",
        "Meet FZMTEX+, a knitwear manufacturer in Bekalta, Tunisia, and learn about its connected approach to garment production.",
      ],
      contact: [
        "Contact FZMTEX+ | Request a Production Quote",
        "Contact FZMTEX+ in Bekalta, Monastir, Tunisia to discuss knitwear development, manufacturing and production enquiries.",
      ],
      notFound: [
        "Page Not Found | FZMTEX+",
        "The page you requested could not be found. Visit FZMTEX+ to explore our knitwear production services.",
      ],
    },
    nav: ["Home", "Services", "Expertise", "Facilities", "About", "Contact"],
    accessibility: {
      mainNavigation: "Main navigation",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      skipToContent: "Skip to main content",
      home: "FZMTEX+ home",
      notFoundTitle: "Page not found",
      notFound: "This page could not be found.",
    },
    quote: "Request a quotation",
    tagline: "Knitwear · Tunisia",
    location: "Bekalta, Monastir, Tunisia",
    hero: "Knitwear, made with the discipline of a factory.",
    intro:
      "From pattern to packed carton, every stage of your garment is made and checked in Bekalta, Monastir.",
    homeKicker: "Tunisia · Knitwear manufacturing",
    homeImageAlt: [
      "Knitwear production floor at FZMTEX+",
      "Garment workshop at FZMTEX+",
    ],
    aboutTitle:
      "A manufacturing partner for brands that need a reliable factory.",
    aboutText:
      "We bring product development, pattern making, cutting, sewing, finishing and quality control together in one connected process.",
    processTitle: "Seven connected stages.",
    processText:
      "Each stage prepares the next, from first sample to final packing. The process stays visible from start to finish.",
    facilitiesTitle: "A factory organised around the garment.",
    facilitiesText:
      "Sewing lines, cutting tables, pattern stations, washing and finishing equipment work as one connected facility.",
    cta: "Ready to talk about your collection?",
    ctaText:
      "Tell us what you need produced and we will review the project with you.",
    pageIntro:
      "Explore the people, equipment and production method behind every garment.",
    stages: [
      "Turn a design brief into a wearable knit and an approved sample.",
      "Patterns developed and graded for your size range.",
      "Fabric laid and cut to the approved pattern.",
      "Sewing and assembly on the production floor.",
      "Wash, soften and press to the agreed reference.",
      "Measurements, construction and finishing checked against the standard.",
      "Folded, labelled and packed to dispatch requirements.",
    ],
    form: [
      "Name",
      "Company",
      "Email",
      "Phone",
      "Service needed",
      "Project description",
      "Additional message",
      "Send request",
    ],
    sent: "Thank you. We received your request.",
    sending: "Sending…",
    detailsRequired: "Add a project description or a message before sending.",
    setupRequired: "Email delivery is not configured. Email us directly at",
    error:
      "We could not send the enquiry. Please try again or email us directly.",
  },
  fr: {
    seo: {
      locale: "fr_FR",
      home: [
        "Fabrication de maille en Tunisie | FZMTEX+",
        "FZMTEX+ développe et fabrique des vêtements en maille à Bekalta, Monastir, en Tunisie. Découvrez nos services, notre usine et notre processus.",
      ],
      services: [
        "Services de confection en maille | FZMTEX+",
        "Découvrez les services de FZMTEX+, du développement produit au patronage, à la confection, à la finition, au contrôle qualité et à l’emballage.",
      ],
      expertise: [
        "Expertise en confection | FZMTEX+",
        "Découvrez comment FZMTEX+ coordonne les sept étapes de confection autour des échantillons validés et des contrôles qualité.",
      ],
      facilities: [
        "Usine de confection et équipements | FZMTEX+",
        "Découvrez les ateliers et équipements de FZMTEX+, fabricant de maille à Bekalta, Monastir, en Tunisie.",
      ],
      about: [
        "À propos de FZMTEX+ | Fabricant de maille en Tunisie",
        "Découvrez FZMTEX+, fabricant de maille à Bekalta, en Tunisie, et son approche intégrée de la confection.",
      ],
      contact: [
        "Contacter FZMTEX+ | Demande de devis",
        "Contactez FZMTEX+ à Bekalta, Monastir, en Tunisie pour parler de développement, de confection et de production de maille.",
      ],
      notFound: [
        "Page introuvable | FZMTEX+",
        "La page demandée est introuvable. Consultez FZMTEX+ et découvrez nos services de confection en maille.",
      ],
    },
    nav: [
      "Accueil",
      "Services",
      "Expertise",
      "Installations",
      "À propos",
      "Contact",
    ],
    accessibility: {
      mainNavigation: "Navigation principale",
      openMenu: "Ouvrir le menu de navigation",
      closeMenu: "Fermer le menu de navigation",
      skipToContent: "Aller au contenu principal",
      home: "Accueil FZMTEX+",
      notFoundTitle: "Page introuvable",
      notFound: "Cette page est introuvable.",
    },
    quote: "Demander un devis",
    tagline: "Maille · Tunisie",
    location: "Bekalta, Monastir, Tunisie",
    hero: "La maille, fabriquée avec la rigueur d’une usine.",
    intro:
      "Du patron au carton emballé, chaque étape de votre vêtement est réalisée et contrôlée à Bekalta, Monastir.",
    homeKicker: "Tunisie · Fabrication de maille",
    homeImageAlt: [
      "Atelier de production de maille de FZMTEX+",
      "Atelier de confection de FZMTEX+",
    ],
    aboutTitle:
      "Un partenaire de fabrication pour les marques en quête de fiabilité.",
    aboutText:
      "Nous réunissons le développement produit, le patronage, la coupe, la confection, la finition et le contrôle qualité.",
    processTitle: "Sept étapes liées entre elles.",
    processText:
      "Chaque étape prépare la suivante, du premier échantillon à l’emballage final. Le processus reste visible du début à la fin.",
    facilitiesTitle: "Une usine organisée autour du vêtement.",
    facilitiesText:
      "Lignes de couture, tables de coupe, postes de patronage, lavage et finition forment un atelier intégré.",
    cta: "Parlons de votre collection.",
    ctaText:
      "Présentez-nous votre projet de production et nous l’étudierons avec vous.",
    pageIntro:
      "Découvrez l’équipe, les équipements et le processus derrière chaque vêtement.",
    stages: [
      "Transformer le brief en maille et en premier échantillon validé.",
      "Patrons développés et gradés pour votre gamme de tailles.",
      "Tissu étalé et coupé selon le patron validé.",
      "Couture et assemblage dans l’atelier de production.",
      "Lavage, assouplissement et repassage selon la référence convenue.",
      "Mesures, construction et finition contrôlées selon le standard.",
      "Pliage, étiquetage et emballage selon les exigences d’expédition.",
    ],
    form: [
      "Nom",
      "Entreprise",
      "E-mail",
      "Téléphone",
      "Service souhaité",
      "Description du projet",
      "Message complémentaire",
      "Envoyer la demande",
    ],
    sent: "Merci. Votre demande a bien été reçue.",
    sending: "Envoi en cours…",
    detailsRequired:
      "Ajoutez une description du projet ou un message avant l’envoi.",
    setupRequired: "L’envoi d’e-mails n’est pas configuré. Écrivez-nous à",
    error: "L’envoi a échoué. Réessayez ou écrivez-nous directement.",
  },
  ar: {
    seo: {
      locale: "ar_TN",
      home: [
        "تصنيع التريكو في تونس | FZMTEX+",
        "تطور FZMTEX+ وتصنع ملابس التريكو في بقالطة، المنستير، تونس. اكتشفوا خدماتنا ومصنعنا ومسار الإنتاج.",
      ],
      services: [
        "خدمات تصنيع التريكو | FZMTEX+",
        "اكتشفوا خدمات FZMTEX+ من تطوير المنتج والباترون إلى التصنيع والتشطيب ومراقبة الجودة والتعبئة.",
      ],
      expertise: [
        "خبرة تصنيع الملابس | FZMTEX+",
        "تعرفوا على تنسيق FZMTEX+ لمراحل إنتاج التريكو السبع وفق عينات معتمدة وفحوصات جودة.",
      ],
      facilities: [
        "مصنع ومعدات التريكو | FZMTEX+",
        "تعرفوا على مناطق الإنتاج والمعدات في FZMTEX+، مصنع التريكو في بقالطة، المنستير، تونس.",
      ],
      about: [
        "عن FZMTEX+ | مصنع تريكو في تونس",
        "تعرفوا على FZMTEX+، مصنع التريكو في بقالطة، تونس، ونهجها المتكامل في تصنيع الملابس.",
      ],
      contact: [
        "اتصلوا بـ FZMTEX+ | طلب عرض إنتاج",
        "تواصلوا مع FZMTEX+ في بقالطة، المنستير، تونس لمناقشة تطوير وتصنيع وإنتاج التريكو.",
      ],
      notFound: [
        "الصفحة غير موجودة | FZMTEX+",
        "تعذر العثور على الصفحة المطلوبة. تفضلوا بزيارة FZMTEX+ لاستكشاف خدمات تصنيع التريكو.",
      ],
    },
    nav: ["الرئيسية", "الخدمات", "الخبرة", "المرافق", "من نحن", "اتصل بنا"],
    accessibility: {
      mainNavigation: "التنقل الرئيسي",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      home: "الصفحة الرئيسية FZMTEX+",
      notFoundTitle: "الصفحة غير موجودة",
      notFound: "تعذر العثور على هذه الصفحة.",
    },
    quote: "اطلب عرض سعر",
    tagline: "التريكو · تونس",
    location: "بقالطة، المنستير، تونس",
    hero: "تريكو مصنوع بانضباط المصنع.",
    intro:
      "من الباترون إلى الكرتون، تُصنع كل مرحلة من ملابسكم وتُفحص في بقالطة، المنستير.",
    homeKicker: "تونس · تصنيع التريكو",
    homeImageAlt: [
      "أرضية إنتاج التريكو في مصنع FZMTEX+",
      "ورشة الخياطة في مصنع FZMTEX+",
    ],
    aboutTitle: "شريك تصنيع للعلامات التجارية التي تبحث عن مصنع موثوق.",
    aboutText:
      "نجمع تطوير المنتج والباترون والقص والخياطة والتشطيب ومراقبة الجودة ضمن مسار واحد.",
    processTitle: "سبع مراحل مترابطة.",
    processText:
      "تمهد كل مرحلة لما يليها، من العينة الأولى إلى التعبئة النهائية، مع وضوح المسار من البداية للنهاية.",
    facilitiesTitle: "مصنع منظم حول القطعة.",
    facilitiesText:
      "تعمل خطوط الخياطة وطاولات القص ومحطات الباترون ومعدات الغسيل والتشطيب كمنشأة مترابطة.",
    cta: "هل ترغبون في مناقشة مجموعتكم؟",
    ctaText: "أرسلوا تفاصيل الإنتاج المطلوب وسندرس المشروع معكم.",
    pageIntro: "اكتشفوا الفريق والمعدات ومسار الإنتاج وراء كل قطعة.",
    stages: [
      "تحويل فكرة التصميم إلى تريكو وعينة معتمدة.",
      "إعداد الباترون وتدريجه لمقاساتكم.",
      "فرش القماش وقصه وفق الباترون المعتمد.",
      "الخياطة والتجميع في ورشة الإنتاج.",
      "الغسيل والتنعيم والكي وفق المرجع المتفق عليه.",
      "فحص القياسات والتركيب والتشطيب وفق المعيار.",
      "طي القطع ووضع الملصقات وتعبئتها للشحن.",
    ],
    form: [
      "الاسم",
      "الشركة",
      "البريد الإلكتروني",
      "الهاتف",
      "الخدمة المطلوبة",
      "وصف المشروع",
      "رسالة إضافية",
      "إرسال الطلب",
    ],
    sent: "شكراً، لقد استلمنا طلبكم.",
    sending: "جارٍ الإرسال…",
    detailsRequired: "أضيفوا وصفاً للمشروع أو رسالة قبل الإرسال.",
    setupRequired: "لم يتم إعداد إرسال البريد الإلكتروني. راسلونا مباشرة على",
    error: "تعذر إرسال الطلب. يرجى المحاولة مجدداً أو مراسلتنا مباشرة.",
  },
};

const extras = {
  en: {
    contactTitle: "Tell us about your production enquiry.",
    contactIntro:
      "Send your styles, quantities and delivery expectations. We will review the project with you.",
    stageDescriptions: [
      "A wearable knit and first approved sample.",
      "Accurate blocks graded across the size range.",
      "Fabric panels prepared to the approved marker.",
      "Operations balanced across the production line.",
      "A consistent hand-feel and finish.",
      "Checks against approved measurements and sample.",
      "Packed to the agreed shipment requirements.",
    ],
    pages: {
      services: ["What we do", "From first sample to dispatch."],
      expertise: [
        "Production expertise",
        "Seven stages. One connected process.",
      ],
      facilities: ["Our facilities", "A factory organised around the garment."],
      about: ["About FZMTEX+", "Textile expertise, applied with discipline."],
    },
  },
  fr: {
    contactTitle: "Parlons de votre projet de production.",
    contactIntro:
      "Envoyez-nous vos modèles, quantités et délais souhaités. Nous étudierons votre projet.",
    stageDescriptions: [
      "Une maille portable et un premier échantillon validé.",
      "Des bases précises gradées pour la gamme de tailles.",
      "Des panneaux coupés selon le placement validé.",
      "Des opérations équilibrées sur la ligne de production.",
      "Un toucher et une finition constants.",
      "Des contrôles selon les mesures et l’échantillon validés.",
      "Un emballage adapté aux exigences d’expédition.",
    ],
    pages: {
      services: ["Nos services", "Du premier échantillon à l’expédition."],
      expertise: ["Notre expertise", "Sept étapes. Un processus intégré."],
      facilities: [
        "Nos installations",
        "Une usine organisée autour du vêtement.",
      ],
      about: [
        "À propos de FZMTEX+",
        "Une expertise textile appliquée avec rigueur.",
      ],
    },
  },
  ar: {
    contactTitle: "أرسلوا تفاصيل طلب الإنتاج.",
    contactIntro:
      "أرسلوا الموديلات والكميات ومواعيد التسليم المتوقعة لندرس المشروع معكم.",
    stageDescriptions: [
      "تريكو عملي وعينة أولى معتمدة.",
      "باترونات دقيقة ومدرجة للمقاسات.",
      "قص القماش وفق مخطط القص المعتمد.",
      "توزيع العمليات على خط الإنتاج.",
      "ملمس وتشطيب ثابتان.",
      "فحوصات وفق القياسات والعينة المعتمدة.",
      "تعبئة وفق متطلبات الشحن المتفق عليها.",
    ],
    pages: {
      services: ["خدماتنا", "من العينة الأولى إلى الشحن."],
      expertise: ["خبرتنا الإنتاجية", "سبع مراحل ضمن مسار واحد."],
      facilities: ["منشآتنا", "مصنع منظم حول القطعة."],
      about: ["عن FZMTEX+", "خبرة نسيجية تُطبق بانضباط."],
    },
  },
};

const pageImages = {
  services: "02",
  expertise: "06",
  facilities: "11",
  about: "14",
};

const pageDetails = {
  en: {
    serviceLabel: "Production stage",
    outcomeLabel: "Included in this stage",
    outcomes: [
      ["Yarn and fabric proposals", "Prototype samples", "Fit corrections"],
      ["Patterns and graded charts", "Construction notes", "Pattern updates"],
      [
        "Fabric relaxation and lay planning",
        "Marker and size checks",
        "Panels bundled by operation",
      ],
      [
        "Operation breakdown",
        "In-line workmanship checks",
        "Production against the approved sample",
      ],
      [
        "Finishing recipes agreed before bulk",
        "Consistent hand-feel",
        "Final pressing and steaming",
      ],
      [
        "Measurement checks",
        "Construction and appearance checks",
        "Inspection records",
      ],
      [
        "Folding and presentation",
        "Labels and size checks",
        "Carton preparation",
      ],
    ],
    expertiseTitle: "Production stays tied to an approved reference.",
    expertiseText:
      "The technical package, signed-off sample and inspection record help each team repeat the agreed standard through bulk production.",
    records: ["Technical package", "Approved sample", "Inspection record"],
    equipmentTitle: "Core equipment",
    equipment: [
      "Single-needle lockstitch",
      "Overlock and safety stitch",
      "Flatlock and coverstitch",
      "Bartack and buttonhole",
      "Industrial cutting",
      "CAD pattern and grading",
      "Washing and drying",
      "Steam pressing and finishing",
    ],
    areaLabels: [
      "Production",
      "Preparation",
      "Development",
      "Finishing",
      "Quality",
      "Dispatch",
    ],
    aboutLocationTitle: "Rooted in Bekalta.",
    aboutLocationText:
      "Bekalta is part of Tunisia’s established textile region. Proximity to yarn and fabric suppliers, trim specialists and finishing services helps the team develop product while staying close to the details.",
    approachTitle:
      "Understand the product. Agree the standard. Produce consistently.",
    principles: [
      "A clear reference for every operation",
      "Quality checks through the process",
      "One connected team around the garment",
    ],
  },
  fr: {
    serviceLabel: "Étape de production",
    outcomeLabel: "Comprend notamment",
    outcomes: [
      [
        "Propositions de fils et tissus",
        "Échantillons prototypes",
        "Corrections de bien-aller",
      ],
      [
        "Patrons et tableaux gradés",
        "Notes de montage",
        "Mises à jour du patron",
      ],
      [
        "Repos et placement du tissu",
        "Contrôle du placement et des tailles",
        "Panneaux regroupés par opération",
      ],
      [
        "Répartition des opérations",
        "Contrôles en ligne",
        "Production selon l’échantillon validé",
      ],
      [
        "Recettes définies avant la série",
        "Toucher régulier",
        "Repassage et vapeur finaux",
      ],
      [
        "Contrôle des mesures",
        "Contrôle du montage et de l’aspect",
        "Registres d’inspection",
      ],
      [
        "Pliage et présentation",
        "Étiquettes et tailles contrôlées",
        "Préparation des cartons",
      ],
    ],
    expertiseTitle: "La production suit une référence validée.",
    expertiseText:
      "Le dossier technique, l’échantillon validé et le relevé de contrôle aident chaque équipe à respecter le standard convenu en série.",
    records: ["Dossier technique", "Échantillon validé", "Relevé de contrôle"],
    equipmentTitle: "Équipements principaux",
    equipment: [
      "Machines point noué",
      "Surjeteuses et points de sécurité",
      "Machines flatlock et recouvrement",
      "Machines points d’arrêt et boutonnières",
      "Coupe industrielle",
      "Postes CAO patronage et gradation",
      "Lavage et séchage",
      "Repassage vapeur et finition",
    ],
    areaLabels: [
      "Production",
      "Préparation",
      "Développement",
      "Finition",
      "Qualité",
      "Expédition",
    ],
    aboutLocationTitle: "Ancrés à Bekalta.",
    aboutLocationText:
      "Bekalta fait partie de la région textile tunisienne. La proximité des fournisseurs de fils et tissus, des spécialistes des accessoires et des services de finition facilite le développement produit.",
    approachTitle:
      "Comprendre le produit. Définir le standard. Produire avec régularité.",
    principles: [
      "Une référence claire par opération",
      "Des contrôles qualité tout au long du parcours",
      "Une équipe réunie autour du vêtement",
    ],
  },
  ar: {
    serviceLabel: "مرحلة الإنتاج",
    outcomeLabel: "تشمل هذه المرحلة",
    outcomes: [
      ["اقتراحات الخيوط والأقمشة", "عينات أولية", "تصحيحات الملاءمة"],
      ["باترونات وجداول تدريج", "ملاحظات التركيب", "تحديثات الباترون"],
      [
        "إراحة القماش وتخطيط الفرش",
        "فحص مخطط القص والمقاسات",
        "تجميع القطع حسب العملية",
      ],
      ["تقسيم العمليات", "فحوصات أثناء الخياطة", "الإنتاج وفق العينة المعتمدة"],
      ["وصفات تشطيب معتمدة قبل الإنتاج", "ملمس متناسق", "كي وبخار نهائيان"],
      ["فحص القياسات", "فحص التركيب والمظهر", "سجلات الفحص"],
      ["الطي والعرض", "فحص الملصقات والمقاسات", "تجهيز الكراتين"],
    ],
    expertiseTitle: "يرتبط الإنتاج بمرجع معتمد.",
    expertiseText:
      "يساعد الملف الفني والعينة المعتمدة وسجل الفحص الفريق على تكرار المعيار المتفق عليه خلال الإنتاج.",
    records: ["الملف الفني", "العينة المعتمدة", "سجل الفحص"],
    equipmentTitle: "المعدات الأساسية",
    equipment: [
      "ماكينات غرزة مستقيمة",
      "ماكينات أوفرلوك وغرزة أمان",
      "ماكينات فلاتلوك وغطاء",
      "ماكينات تثبيت وعراوي",
      "معدات قص صناعية",
      "محطات باترون وتدريج بالحاسوب",
      "معدات غسيل وتجفيف",
      "كي بالبخار وتشطيب",
    ],
    areaLabels: ["الإنتاج", "التحضير", "التطوير", "التشطيب", "الجودة", "الشحن"],
    aboutLocationTitle: "جذورنا في بقالطة.",
    aboutLocationText:
      "تقع بقالطة ضمن منطقة نسيجية عريقة في تونس. يساعد القرب من موردي الخيوط والأقمشة والإكسسوارات وخدمات التشطيب على تطوير المنتج مع متابعة التفاصيل.",
    approachTitle: "نفهم المنتج. نتفق على المعيار. ننتج باتساق.",
    principles: [
      "مرجع واضح لكل عملية",
      "فحوصات جودة طوال مسار الإنتاج",
      "فريق واحد يعمل حول القطعة",
    ],
  },
};
export const siteContent = Object.fromEntries(
  Object.entries(shared).map(([code, content]) => [
    code,
    {
      ...content,
      ...extras[code],
      pageDetails: pageDetails[code],
      stages: stages[code],
      pages: Object.fromEntries(
        Object.entries(extras[code].pages).map(([key, [eyebrow, title]]) => [
          key,
          { eyebrow, title, intro: content.pageIntro, image: pageImages[key] },
        ]),
      ),
    },
  ]),
);
