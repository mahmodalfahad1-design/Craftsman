export type Bi = { ar: string; en: string };

export interface SubCategory {
  id: string;
  label: Bi;
}
export interface Category {
  id: string;
  label: Bi;
  icon:
    | "plumbing"
    | "electrical"
    | "carpentry"
    | "ac"
    | "home"
    | "transport"
    | "emergency"
    | "appliances"
    | "auto"
    | "construction"
    | "gardening"
    | "tech"
    | "health"
    | "beauty"
    | "education"
    | "family"
    | "events"
    | "laundry"
    | "pets"
    | "security"
    | "professional";
  subs: SubCategory[];
}

export const CATEGORIES: Category[] = [
  {
    id: "plumbing",
    label: { ar: "السباكة", en: "Plumbing" },
    icon: "plumbing",
    subs: [
      { id: "plumbing.leaks", label: { ar: "إصلاح التسربات", en: "Leak repair" } },
      { id: "plumbing.drain", label: { ar: "فتح المجاري", en: "Drain unclogging" } },
      { id: "plumbing.heater", label: { ar: "سخانات المياه", en: "Water heaters" } },
      { id: "plumbing.install", label: { ar: "تركيب أدوات صحية", en: "Fixture installation" } },
    ],
  },
  {
    id: "electrical",
    label: { ar: "الكهرباء", en: "Electrical" },
    icon: "electrical",
    subs: [
      { id: "electrical.wiring", label: { ar: "تمديدات كهربائية", en: "Wiring" } },
      { id: "electrical.lighting", label: { ar: "الإضاءة", en: "Lighting" } },
      { id: "electrical.panel", label: { ar: "لوحات التوزيع", en: "Panels & breakers" } },
      { id: "electrical.appliances", label: { ar: "الأجهزة المنزلية", en: "Appliances" } },
    ],
  },
  {
    id: "carpentry",
    label: { ar: "النجارة", en: "Carpentry" },
    icon: "carpentry",
    subs: [
      { id: "carpentry.furniture", label: { ar: "أثاث مخصص", en: "Custom furniture" } },
      { id: "carpentry.doors", label: { ar: "أبواب ونوافذ", en: "Doors & windows" } },
      { id: "carpentry.kitchens", label: { ar: "مطابخ", en: "Kitchens" } },
      { id: "carpentry.repair", label: { ar: "إصلاح الأثاث", en: "Furniture repair" } },
    ],
  },
  {
    id: "ac",
    label: { ar: "التكييف", en: "Air conditioning" },
    icon: "ac",
    subs: [
      { id: "ac.install", label: { ar: "تركيب مكيفات", en: "AC installation" } },
      { id: "ac.repair", label: { ar: "إصلاح الأعطال", en: "Repairs" } },
      { id: "ac.cleaning", label: { ar: "تنظيف وصيانة", en: "Cleaning & servicing" } },
    ],
  },
  {
    id: "home",
    label: { ar: "صيانة المنزل", en: "Home maintenance" },
    icon: "home",
    subs: [
      { id: "home.painting", label: { ar: "دهان", en: "Painting" } },
      { id: "home.tiling", label: { ar: "بلاط وسيراميك", en: "Tiling" } },
      { id: "home.cleaning", label: { ar: "تنظيف", en: "Cleaning" } },
      { id: "home.pest", label: { ar: "مكافحة حشرات", en: "Pest control" } },
    ],
  },
  {
    id: "transport",
    label: { ar: "النقل", en: "Transport" },
    icon: "transport",
    subs: [
      { id: "transport.moving", label: { ar: "نقل أثاث", en: "Furniture moving" } },
      { id: "transport.delivery", label: { ar: "توصيل", en: "Delivery" } },
      { id: "transport.towing", label: { ar: "سحب سيارات", en: "Car towing" } },
    ],
  },
  {
    id: "appliances",
    label: { ar: "صيانة الأجهزة المنزلية", en: "Appliance repair" },
    icon: "appliances",
    subs: [
      { id: "appliances.washer", label: { ar: "غسالات", en: "Washing machines" } },
      { id: "appliances.fridge", label: { ar: "ثلاجات وفريزر", en: "Fridges & freezers" } },
      { id: "appliances.oven", label: { ar: "أفران وبوتجازات", en: "Ovens & cookers" } },
      { id: "appliances.tv", label: { ar: "تلفزيونات وشاشات", en: "TVs & screens" } },
    ],
  },
  {
    id: "auto",
    label: { ar: "صيانة السيارات", en: "Auto services" },
    icon: "auto",
    subs: [
      { id: "auto.mechanic", label: { ar: "ميكانيكي", en: "Mechanic" } },
      { id: "auto.electric", label: { ar: "كهرباء سيارات", en: "Auto electrician" } },
      { id: "auto.tires", label: { ar: "إطارات وزيوت", en: "Tires & oil change" } },
      { id: "auto.wash", label: { ar: "غسيل وتلميع", en: "Car wash & detailing" } },
    ],
  },
  {
    id: "construction",
    label: { ar: "البناء والتشطيبات", en: "Construction & finishing" },
    icon: "construction",
    subs: [
      { id: "construction.building", label: { ar: "بناء وترميم", en: "Building & renovation" } },
      { id: "construction.welding", label: { ar: "حدادة ولحام", en: "Welding & metalwork" } },
      { id: "construction.aluminum", label: { ar: "ألمنيوم وزجاج", en: "Aluminum & glass" } },
      { id: "construction.plaster", label: { ar: "محارة وجبس", en: "Plaster & gypsum" } },
      { id: "construction.insulation", label: { ar: "عزل مائي وحراري", en: "Insulation & waterproofing" } },
    ],
  },
  {
    id: "gardening",
    label: { ar: "الحدائق والمسابح", en: "Gardens & pools" },
    icon: "gardening",
    subs: [
      { id: "gardening.garden", label: { ar: "تنسيق حدائق", en: "Landscaping" } },
      { id: "gardening.trees", label: { ar: "تقليم أشجار", en: "Tree trimming" } },
      { id: "gardening.pool", label: { ar: "صيانة مسابح", en: "Pool maintenance" } },
    ],
  },
  {
    id: "tech",
    label: { ar: "التقنية والاتصالات", en: "Tech & telecom" },
    icon: "tech",
    subs: [
      { id: "tech.phone", label: { ar: "صيانة هواتف", en: "Phone repair" } },
      { id: "tech.computer", label: { ar: "صيانة حواسيب", en: "Computer repair" } },
      { id: "tech.network", label: { ar: "شبكات وإنترنت", en: "Networks & internet" } },
      { id: "tech.satellite", label: { ar: "ستالايت وأجهزة استقبال", en: "Satellite & receivers" } },
    ],
  },
  {
    id: "security",
    label: { ar: "الأمن والمنزل الذكي", en: "Security & smart home" },
    icon: "security",
    subs: [
      { id: "security.cctv", label: { ar: "كاميرات مراقبة", en: "CCTV cameras" } },
      { id: "security.alarm", label: { ar: "أنظمة إنذار", en: "Alarm systems" } },
      { id: "security.smart", label: { ar: "منزل ذكي", en: "Smart home" } },
      { id: "security.guard", label: { ar: "حراسة", en: "Security guards" } },
    ],
  },
  {
    id: "health",
    label: { ar: "الرعاية الصحية المنزلية", en: "Home healthcare" },
    icon: "health",
    subs: [
      { id: "health.nursing", label: { ar: "تمريض منزلي", en: "Home nursing" } },
      { id: "health.physio", label: { ar: "علاج طبيعي", en: "Physiotherapy" } },
      { id: "health.doctor", label: { ar: "زيارة طبيب", en: "Doctor visit" } },
      { id: "health.elder", label: { ar: "رعاية كبار السن", en: "Elderly care" } },
    ],
  },
  {
    id: "beauty",
    label: { ar: "التجميل والعناية", en: "Beauty & grooming" },
    icon: "beauty",
    subs: [
      { id: "beauty.barber", label: { ar: "حلاقة رجالية", en: "Men's barber" } },
      { id: "beauty.salon", label: { ar: "صالون نسائي", en: "Women's salon" } },
      { id: "beauty.makeup", label: { ar: "مكياج", en: "Makeup" } },
      { id: "beauty.massage", label: { ar: "مساج واسترخاء", en: "Massage & spa" } },
    ],
  },
  {
    id: "education",
    label: { ar: "التعليم والدروس", en: "Education & tutoring" },
    icon: "education",
    subs: [
      { id: "education.school", label: { ar: "دروس مدرسية", en: "School tutoring" } },
      { id: "education.language", label: { ar: "تعليم لغات", en: "Language lessons" } },
      { id: "education.quran", label: { ar: "تحفيظ قرآن", en: "Quran teaching" } },
      { id: "education.coding", label: { ar: "برمجة وحاسوب", en: "Coding & computing" } },
    ],
  },
  {
    id: "family",
    label: { ar: "الأسرة والخدمة المنزلية", en: "Family & domestic help" },
    icon: "family",
    subs: [
      { id: "family.babysitting", label: { ar: "رعاية أطفال", en: "Babysitting" } },
      { id: "family.maid", label: { ar: "عاملة منزلية", en: "Domestic helper" } },
      { id: "family.cook", label: { ar: "طبخ منزلي", en: "Home cook" } },
    ],
  },
  {
    id: "laundry",
    label: { ar: "الغسيل والخياطة", en: "Laundry & tailoring" },
    icon: "laundry",
    subs: [
      { id: "laundry.wash", label: { ar: "مغسلة وكي", en: "Laundry & ironing" } },
      { id: "laundry.tailor", label: { ar: "خياطة وتعديل", en: "Tailoring & alterations" } },
      { id: "laundry.carpet", label: { ar: "تنظيف سجاد وكنب", en: "Carpet & sofa cleaning" } },
    ],
  },
  {
    id: "events",
    label: { ar: "المناسبات والتصوير", en: "Events & photography" },
    icon: "events",
    subs: [
      { id: "events.photo", label: { ar: "تصوير", en: "Photography" } },
      { id: "events.catering", label: { ar: "ضيافة وتموين", en: "Catering" } },
      { id: "events.decor", label: { ar: "تنسيق وديكور حفلات", en: "Event decoration" } },
    ],
  },
  {
    id: "pets",
    label: { ar: "الحيوانات الأليفة", en: "Pet care" },
    icon: "pets",
    subs: [
      { id: "pets.vet", label: { ar: "طبيب بيطري", en: "Veterinarian" } },
      { id: "pets.grooming", label: { ar: "تجميل وعناية", en: "Grooming" } },
      { id: "pets.boarding", label: { ar: "رعاية وإيواء", en: "Boarding & sitting" } },
    ],
  },
  {
    id: "professional",
    label: { ar: "خدمات مهنية وإدارية", en: "Professional services" },
    icon: "professional",
    subs: [
      { id: "professional.translation", label: { ar: "ترجمة", en: "Translation" } },
      { id: "professional.legal", label: { ar: "استشارات قانونية", en: "Legal consulting" } },
      { id: "professional.accounting", label: { ar: "محاسبة", en: "Accounting" } },
      { id: "professional.design", label: { ar: "تصميم وطباعة", en: "Design & printing" } },
    ],
  },
  {
    id: "emergency",
    label: { ar: "خدمات الطوارئ", en: "Emergency services" },
    icon: "emergency",
    subs: [
      { id: "emergency.locksmith", label: { ar: "فتح الأقفال", en: "Locksmith" } },
      { id: "emergency.repair", label: { ar: "إصلاح عاجل 24 ساعة", en: "24h urgent repair" } },
      { id: "emergency.roadside", label: { ar: "مساعدة على الطريق", en: "Roadside assistance" } },
    ],
  },
];

export function findCategory(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}
export function findSub(subId: string) {
  for (const c of CATEGORIES) {
    const s = c.subs.find((x) => x.id === subId);
    if (s) return s;
  }
  return undefined;
}
export const catOfSub = (subId: string) => subId.split(".")[0];

export interface SeedProvider {
  id: string;
  name: Bi;
  bio: Bi;
  subs: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  dx: number;
  dy: number;
  photos: number;
}

export const SEED_PROVIDERS: SeedProvider[] = [
  { id: "p1", name: { ar: "أحمد الصباغ", en: "Ahmed Al-Sabbagh" }, bio: { ar: "سباك محترف بخبرة 12 عاماً في إصلاح التسربات وتركيب الأدوات الصحية.", en: "Professional plumber with 12 years fixing leaks and installing fixtures." }, subs: ["plumbing.leaks", "plumbing.install", "plumbing.heater"], rating: 4.8, reviewCount: 126, verified: true, dx: 0.8, dy: 0.5, photos: 3 },
  { id: "p2", name: { ar: "ياسر للسباكة", en: "Yasser Plumbing" }, bio: { ar: "فتح مجاري بأحدث المعدات وخدمة سريعة في نفس اليوم.", en: "Drain unclogging with modern equipment and same-day service." }, subs: ["plumbing.drain", "plumbing.leaks"], rating: 4.5, reviewCount: 58, verified: true, dx: -2.1, dy: 1.4, photos: 2 },
  { id: "p3", name: { ar: "محمود الكهربائي", en: "Mahmoud the Electrician" }, bio: { ar: "تمديدات وصيانة لوحات الكهرباء للمنازل والمحلات.", en: "Wiring and panel maintenance for homes and shops." }, subs: ["electrical.wiring", "electrical.panel", "electrical.lighting"], rating: 4.9, reviewCount: 203, verified: true, dx: 1.5, dy: -1.1, photos: 3 },
  { id: "p4", name: { ar: "نور للإضاءة", en: "Nour Lighting" }, bio: { ar: "تركيب وتصميم الإضاءة الداخلية والخارجية وإصلاح الأجهزة.", en: "Indoor and outdoor lighting installation and appliance repair." }, subs: ["electrical.lighting", "electrical.appliances"], rating: 4.3, reviewCount: 31, verified: false, dx: 3.4, dy: 2.2, photos: 1 },
  { id: "p5", name: { ar: "ورشة الأصيل للنجارة", en: "Al-Aseel Carpentry" }, bio: { ar: "مطابخ وأثاث مخصص بتصاميم عصرية وخشب عالي الجودة.", en: "Custom kitchens and furniture with modern designs and quality wood." }, subs: ["carpentry.kitchens", "carpentry.furniture", "carpentry.doors"], rating: 4.7, reviewCount: 84, verified: true, dx: -1.2, dy: -2.6, photos: 3 },
  { id: "p6", name: { ar: "سامي النجار", en: "Sami the Carpenter" }, bio: { ar: "إصلاح الأبواب والنوافذ والأثاث بسرعة وإتقان.", en: "Quick, neat repair of doors, windows and furniture." }, subs: ["carpentry.repair", "carpentry.doors"], rating: 4.2, reviewCount: 22, verified: false, dx: 4.8, dy: -0.9, photos: 1 },
  { id: "p7", name: { ar: "كول تك للتكييف", en: "CoolTech AC" }, bio: { ar: "تركيب وصيانة جميع أنواع المكيفات مع ضمان على العمل.", en: "Installation and servicing of all AC types with a work warranty." }, subs: ["ac.install", "ac.repair", "ac.cleaning"], rating: 4.8, reviewCount: 167, verified: true, dx: 0.4, dy: 2.9, photos: 3 },
  { id: "p8", name: { ar: "خالد لتنظيف المكيفات", en: "Khaled AC Cleaning" }, bio: { ar: "تنظيف وتعبئة غاز وفحص دوري للمكيفات.", en: "AC cleaning, gas refill and periodic checks." }, subs: ["ac.cleaning", "ac.repair"], rating: 4.4, reviewCount: 45, verified: false, dx: -3.3, dy: 0.6, photos: 2 },
  { id: "p9", name: { ar: "لمسة للدهان والديكور", en: "Lamsa Painting" }, bio: { ar: "دهان داخلي وخارجي وتركيب بلاط وسيراميك.", en: "Interior and exterior painting plus tile installation." }, subs: ["home.painting", "home.tiling"], rating: 4.6, reviewCount: 73, verified: true, dx: 2.2, dy: -3.1, photos: 3 },
  { id: "p10", name: { ar: "بيت نظيف", en: "Clean House" }, bio: { ar: "تنظيف شامل للمنازل ومكافحة الحشرات بمواد آمنة.", en: "Deep home cleaning and pest control with safe products." }, subs: ["home.cleaning", "home.pest"], rating: 4.5, reviewCount: 96, verified: true, dx: -0.6, dy: 1.9, photos: 2 },
  { id: "p11", name: { ar: "الأمين لنقل الأثاث", en: "Al-Amin Movers" }, bio: { ar: "نقل وفك وتركيب الأثاث مع فريق مدرب وسيارات مجهزة.", en: "Moving, dismantling and assembling furniture with a trained crew." }, subs: ["transport.moving", "transport.delivery"], rating: 4.6, reviewCount: 119, verified: true, dx: 3.9, dy: 1.2, photos: 2 },
  { id: "p12", name: { ar: "ونش السريع", en: "Fast Tow" }, bio: { ar: "سحب سيارات ومساعدة على الطريق على مدار الساعة.", en: "Car towing and roadside assistance around the clock." }, subs: ["transport.towing", "emergency.roadside"], rating: 4.4, reviewCount: 64, verified: true, dx: -4.2, dy: -1.5, photos: 1 },
  { id: "p13", name: { ar: "مفتاح 24", en: "Key 24" }, bio: { ar: "فتح الأقفال وتغيير الأقفال في حالات الطوارئ خلال 30 دقيقة.", en: "Emergency lock opening and replacement within 30 minutes." }, subs: ["emergency.locksmith", "emergency.repair"], rating: 4.7, reviewCount: 88, verified: true, dx: 1.1, dy: 1.0, photos: 2 },
  { id: "p14", name: { ar: "فريق الطوارئ المنزلي", en: "Home Rescue Team" }, bio: { ar: "فنيون للسباكة والكهرباء متاحون 24 ساعة للأعطال العاجلة.", en: "Plumbing and electrical technicians available 24h for urgent faults." }, subs: ["emergency.repair", "plumbing.leaks", "electrical.wiring"], rating: 4.1, reviewCount: 17, verified: false, dx: 5.5, dy: 3.0, photos: 1 },
  { id: "p15", name: { ar: "الخبير لصيانة الأجهزة", en: "Al-Khabeer Appliances" }, bio: { ar: "صيانة غسالات وثلاجات وأفران بقطع أصلية وضمان.", en: "Washer, fridge and oven repair with genuine parts and warranty." }, subs: ["appliances.washer", "appliances.fridge", "appliances.oven"], rating: 4.6, reviewCount: 92, verified: true, dx: 1.9, dy: 0.7, photos: 2 },
  { id: "p16", name: { ar: "تكنو فيجن", en: "TechVision" }, bio: { ar: "إصلاح التلفزيونات والشاشات وأجهزة الاستقبال.", en: "TV, screen and receiver repair." }, subs: ["appliances.tv", "tech.satellite"], rating: 4.3, reviewCount: 27, verified: false, dx: -2.6, dy: 2.3, photos: 1 },
  { id: "p17", name: { ar: "مركز الفارس للسيارات", en: "Al-Fares Auto Center" }, bio: { ar: "ميكانيكا وكهرباء وتغيير زيوت وإطارات في مكان واحد.", en: "Mechanics, electrics, oil and tires in one place." }, subs: ["auto.mechanic", "auto.electric", "auto.tires"], rating: 4.7, reviewCount: 141, verified: true, dx: 2.7, dy: -1.8, photos: 3 },
  { id: "p18", name: { ar: "لمعان لغسيل السيارات", en: "Lama'an Car Wash" }, bio: { ar: "غسيل وتلميع وتنظيف داخلي حتى باب بيتك.", en: "Washing, polishing and interior cleaning at your door." }, subs: ["auto.wash"], rating: 4.4, reviewCount: 39, verified: false, dx: -0.9, dy: -0.8, photos: 2 },
  { id: "p19", name: { ar: "المهندس للبناء والترميم", en: "Al-Muhandis Builders" }, bio: { ar: "بناء وترميم ومحارة وعزل مائي بإشراف هندسي.", en: "Building, renovation, plaster and waterproofing with engineering supervision." }, subs: ["construction.building", "construction.plaster", "construction.insulation"], rating: 4.6, reviewCount: 68, verified: true, dx: 3.6, dy: 2.8, photos: 3 },
  { id: "p20", name: { ar: "حدادة وألمنيوم النور", en: "Al-Nour Metal & Aluminum" }, bio: { ar: "أبواب حديد ونوافذ ألمنيوم وزجاج وسلالم.", en: "Steel doors, aluminum windows, glass and stairs." }, subs: ["construction.welding", "construction.aluminum"], rating: 4.4, reviewCount: 53, verified: true, dx: -3.8, dy: -2.2, photos: 2 },
  { id: "p21", name: { ar: "جنة للحدائق", en: "Jannah Gardens" }, bio: { ar: "تنسيق حدائق وتقليم أشجار وصيانة مسابح.", en: "Landscaping, tree trimming and pool maintenance." }, subs: ["gardening.garden", "gardening.trees", "gardening.pool"], rating: 4.5, reviewCount: 41, verified: true, dx: 5.1, dy: 1.7, photos: 3 },
  { id: "p22", name: { ar: "فون كير", en: "PhoneCare" }, bio: { ar: "تغيير شاشات وبطاريات وإصلاح الهواتف في نفس اليوم.", en: "Screen and battery replacement, same-day phone repair." }, subs: ["tech.phone", "tech.computer"], rating: 4.5, reviewCount: 112, verified: true, dx: 0.3, dy: -1.4, photos: 2 },
  { id: "p23", name: { ar: "نت لينك للشبكات", en: "NetLink Networks" }, bio: { ar: "تمديد شبكات وراوترات وتقوية الإنترنت للمنازل والمكاتب.", en: "Network cabling, routers and Wi-Fi boosting for homes and offices." }, subs: ["tech.network"], rating: 4.6, reviewCount: 35, verified: false, dx: -1.7, dy: 3.1, photos: 1 },
  { id: "p24", name: { ar: "حارس لأنظمة الأمان", en: "Haris Security Systems" }, bio: { ar: "تركيب كاميرات مراقبة وأنظمة إنذار وأقفال ذكية.", en: "CCTV, alarm and smart lock installation." }, subs: ["security.cctv", "security.alarm", "security.smart"], rating: 4.8, reviewCount: 76, verified: true, dx: 2.4, dy: 1.6, photos: 3 },
  { id: "p25", name: { ar: "رعاية بلس للتمريض", en: "Riaya Plus Nursing" }, bio: { ar: "ممرضون مرخصون لحقن وضماد ورعاية ما بعد العمليات.", en: "Licensed nurses for injections, dressings and post-surgery care." }, subs: ["health.nursing", "health.elder"], rating: 4.9, reviewCount: 158, verified: true, dx: 1.3, dy: -0.4, photos: 2 },
  { id: "p26", name: { ar: "د. هالة للعلاج الطبيعي", en: "Dr. Hala Physiotherapy" }, bio: { ar: "جلسات علاج طبيعي منزلية لآلام الظهر والإصابات.", en: "Home physiotherapy for back pain and injuries." }, subs: ["health.physio", "health.doctor"], rating: 4.8, reviewCount: 64, verified: true, dx: -2.4, dy: -0.7, photos: 1 },
  { id: "p27", name: { ar: "صالون الأناقة", en: "Al-Anaqa Barber" }, bio: { ar: "حلاقة رجالية وخدمة منزلية بمواعيد مرنة.", en: "Men's barber with flexible home visits." }, subs: ["beauty.barber"], rating: 4.5, reviewCount: 89, verified: false, dx: 0.6, dy: 0.9, photos: 2 },
  { id: "p28", name: { ar: "لمسة جمال", en: "Lamset Jamal" }, bio: { ar: "مكياج وتصفيف شعر ومساج استرخاء للمناسبات والعرائس.", en: "Makeup, hair styling and relaxing massage for occasions and brides." }, subs: ["beauty.salon", "beauty.makeup", "beauty.massage"], rating: 4.7, reviewCount: 134, verified: true, dx: -1.4, dy: 1.2, photos: 3 },
  { id: "p29", name: { ar: "أكاديمية المعرفة", en: "Ma'rifa Academy" }, bio: { ar: "معلمون للمواد المدرسية واللغات والبرمجة، حضورياً أو عن بعد.", en: "Tutors for school subjects, languages and coding, in person or online." }, subs: ["education.school", "education.language", "education.coding"], rating: 4.7, reviewCount: 102, verified: true, dx: 3.1, dy: -0.5, photos: 1 },
  { id: "p30", name: { ar: "الشيخ يوسف لتحفيظ القرآن", en: "Sheikh Yousef Quran Teaching" }, bio: { ar: "تحفيظ وتجويد للأطفال والكبار بمواعيد مناسبة.", en: "Quran memorization and tajweed for children and adults." }, subs: ["education.quran"], rating: 4.9, reviewCount: 71, verified: true, dx: -4.6, dy: 1.1, photos: 1 },
  { id: "p31", name: { ar: "أمان لرعاية الأطفال", en: "Aman Childcare" }, bio: { ar: "مربيات موثوقات وعاملات منزل بعد التحقق من الهوية.", en: "Trusted nannies and domestic helpers with identity verification." }, subs: ["family.babysitting", "family.maid"], rating: 4.4, reviewCount: 48, verified: true, dx: 2.0, dy: 3.4, photos: 1 },
  { id: "p32", name: { ar: "مطبخ أم سالم", en: "Umm Salem Kitchen" }, bio: { ar: "أطباق منزلية وتموين للمناسبات والعائلات.", en: "Home-cooked meals and catering for families and occasions." }, subs: ["family.cook", "events.catering"], rating: 4.8, reviewCount: 95, verified: false, dx: -0.4, dy: 2.1, photos: 3 },
  { id: "p33", name: { ar: "مغسلة الريان", en: "Al-Rayyan Laundry" }, bio: { ar: "غسيل وكي واستلام وتوصيل، وتنظيف سجاد وكنب.", en: "Laundry, ironing with pickup and delivery, plus carpet and sofa cleaning." }, subs: ["laundry.wash", "laundry.carpet"], rating: 4.5, reviewCount: 120, verified: true, dx: 1.0, dy: 2.4, photos: 2 },
  { id: "p34", name: { ar: "خياط الذوق", en: "Al-Thawq Tailor" }, bio: { ar: "تفصيل وتعديل ملابس رجالية ونسائية بدقة.", en: "Tailoring and alterations for men's and women's clothing." }, subs: ["laundry.tailor"], rating: 4.6, reviewCount: 57, verified: false, dx: -3.0, dy: -1.3, photos: 2 },
  { id: "p35", name: { ar: "عدسة للتصوير", en: "Adasa Photography" }, bio: { ar: "تصوير أعراس ومناسبات وتنسيق ديكور احترافي.", en: "Wedding and event photography with professional decoration." }, subs: ["events.photo", "events.decor"], rating: 4.7, reviewCount: 83, verified: true, dx: 4.2, dy: 2.0, photos: 3 },
  { id: "p36", name: { ar: "عيادة الرفق البيطرية", en: "Al-Rifq Vet Clinic" }, bio: { ar: "فحص وتطعيم وزيارات منزلية للحيوانات الأليفة.", en: "Checkups, vaccination and home visits for pets." }, subs: ["pets.vet", "pets.grooming"], rating: 4.8, reviewCount: 109, verified: true, dx: 1.6, dy: -2.0, photos: 2 },
  { id: "p37", name: { ar: "بيت الحيوان", en: "Pet House" }, bio: { ar: "رعاية وإيواء مؤقت وتجميل للقطط والكلاب.", en: "Boarding, sitting and grooming for cats and dogs." }, subs: ["pets.boarding", "pets.grooming"], rating: 4.3, reviewCount: 26, verified: false, dx: -3.5, dy: 2.6, photos: 1 },
  { id: "p38", name: { ar: "الدقة للترجمة المعتمدة", en: "Accuracy Certified Translation" }, bio: { ar: "ترجمة معتمدة للوثائق والعقود بين العربية والإنجليزية وغيرها.", en: "Certified translation of documents and contracts between Arabic, English and more." }, subs: ["professional.translation"], rating: 4.7, reviewCount: 62, verified: true, dx: 0.9, dy: -2.9, photos: 1 },
  { id: "p39", name: { ar: "مكتب العدل للاستشارات", en: "Al-Adl Legal Consulting" }, bio: { ar: "استشارات قانونية وصياغة عقود ومحاسبة للأفراد والشركات.", en: "Legal consulting, contract drafting and accounting for individuals and companies." }, subs: ["professional.legal", "professional.accounting"], rating: 4.6, reviewCount: 44, verified: true, dx: 2.8, dy: 3.3, photos: 1 },
  { id: "p40", name: { ar: "بصمة للتصميم والطباعة", en: "Basma Design & Print" }, bio: { ar: "تصميم شعارات ولافتات وطباعة بطاقات ومطبوعات.", en: "Logo and signage design, business card and print work." }, subs: ["professional.design"], rating: 4.4, reviewCount: 37, verified: false, dx: -2.0, dy: -3.0, photos: 2 },
];

export const SEED_REVIEWS: { author: Bi; rating: number; comment: Bi }[] = [
  { author: { ar: "ليلى", en: "Layla" }, rating: 5, comment: { ar: "عمل ممتاز وفي الموعد تماماً.", en: "Excellent work, right on time." } },
  { author: { ar: "عمر", en: "Omar" }, rating: 4, comment: { ar: "تعامل محترم وسعر مناسب.", en: "Respectful and fairly priced." } },
  { author: { ar: "سارة", en: "Sara" }, rating: 5, comment: { ar: "أنصح به بشدة، نظيف ومتقن.", en: "Highly recommended, clean and precise." } },
];

export interface EmergencyRegion {
  id: string;
  label: Bi;
  numbers: { label: Bi; number: string }[];
}

const uni = (n: string): { label: Bi; number: string } => ({ label: { ar: "رقم الطوارئ الموحد", en: "Unified emergency number" }, number: n });

export const EMERGENCY_REGIONS: EmergencyRegion[] = [
  { id: "EG", label: { ar: "مصر", en: "Egypt" }, numbers: [
    { label: { ar: "الشرطة", en: "Police" }, number: "122" },
    { label: { ar: "الإسعاف", en: "Ambulance" }, number: "123" },
    { label: { ar: "المطافئ", en: "Fire" }, number: "180" },
    { label: { ar: "شرطة السياحة", en: "Tourist police" }, number: "126" },
    { label: { ar: "طوارئ الكهرباء", en: "Electricity emergency" }, number: "121" },
    { label: { ar: "طوارئ الغاز", en: "Gas emergency" }, number: "129" },
  ] },
  { id: "SA", label: { ar: "السعودية", en: "Saudi Arabia" }, numbers: [
    { label: { ar: "الشرطة", en: "Police" }, number: "999" },
    { label: { ar: "الإسعاف", en: "Ambulance" }, number: "997" },
    { label: { ar: "الدفاع المدني", en: "Civil defense" }, number: "998" },
    { label: { ar: "المرور", en: "Traffic" }, number: "993" },
    uni("911"),
  ] },
  { id: "AE", label: { ar: "الإمارات", en: "UAE" }, numbers: [
    { label: { ar: "الشرطة", en: "Police" }, number: "999" },
    { label: { ar: "الإسعاف", en: "Ambulance" }, number: "998" },
    { label: { ar: "الإطفاء", en: "Fire" }, number: "997" },
  ] },
  { id: "JO", label: { ar: "الأردن", en: "Jordan" }, numbers: [
    uni("911"),
    { label: { ar: "الدفاع المدني", en: "Civil defense" }, number: "199" },
  ] },
  { id: "KW", label: { ar: "الكويت", en: "Kuwait" }, numbers: [uni("112")] },
  { id: "QA", label: { ar: "قطر", en: "Qatar" }, numbers: [uni("999")] },
  { id: "MA", label: { ar: "المغرب", en: "Morocco" }, numbers: [
    { label: { ar: "الشرطة", en: "Police" }, number: "19" },
    { label: { ar: "الدرك الملكي", en: "Royal Gendarmerie" }, number: "177" },
    { label: { ar: "الوقاية المدنية والإسعاف", en: "Civil protection & ambulance" }, number: "15" },
  ] },
  { id: "DZ", label: { ar: "الجزائر", en: "Algeria" }, numbers: [
    { label: { ar: "الشرطة", en: "Police" }, number: "17" },
    { label: { ar: "الحماية المدنية", en: "Civil protection" }, number: "14" },
  ] },
  { id: "TR", label: { ar: "تركيا", en: "Turkey" }, numbers: [uni("112")] },
  { id: "EU", label: { ar: "الاتحاد الأوروبي", en: "European Union" }, numbers: [uni("112")] },
  { id: "GB", label: { ar: "المملكة المتحدة", en: "United Kingdom" }, numbers: [uni("999"), { label: { ar: "رقم بديل", en: "Alternative" }, number: "112" }] },
  { id: "US", label: { ar: "الولايات المتحدة وكندا", en: "United States & Canada" }, numbers: [uni("911")] },
];

export function guessRegion(): string {
  if (typeof navigator === "undefined") return "EG";
  const country = navigator.language?.split("-")[1]?.toUpperCase();
  if (country && EMERGENCY_REGIONS.some((r) => r.id === country)) return country;
  return "EG";
}

export const AUTO_REPLIES: Bi[] = [
  { ar: "أهلاً بك، تم استلام رسالتك وسأرد عليك بالتفاصيل.", en: "Hello, I got your message and will follow up with details." },
  { ar: "يمكنني الحضور في الموعد المحدد، هل العنوان مناسب؟", en: "I can come at the requested time. Is the address correct?" },
  { ar: "تمام، سأجهز الأدوات اللازمة وأتواصل معك قبل الوصول.", en: "Great, I'll prepare the tools and contact you before arriving." },
];
