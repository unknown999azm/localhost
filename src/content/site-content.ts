/**
 * ============================================================
 *  محتوى الموقع العام — عدّل القيم هنا لتحديث نصوص وصور الموقع
 * ============================================================
 *
 *  كل سطر فيه "ar" و "en" — عدّل النص العربي أو الإنجليزي كما تريد.
 *  لا تحذف أو تُعِد تسمية الحقول (الكلمات الإنجليزية على يسار ":")،
 *  فقط غيّر النصوص الموجودة بين علامتَي الاقتباس " ".
 *
 *  الصور: عدّل الرابط الموجود بين علامتَي الاقتباس بعد "coverImage" أو
 *  "logoUrl" أو ما شابه في ملفات src/data/*.ts (كل نوع محتوى بملفه الخاص).
 *
 *  بعد أي تعديل هنا، احفظ الملف فقط — الموقع سيتحدث تلقائيًا.
 * ============================================================
 */

export const siteContent = {
  // ---------- الهوية العامة للنادي ----------
  brand: {
    name: { ar: "نادي عزم", en: "Azm Club" },
    nameShort: { ar: "عزم", en: "Azm" },
    tagline: { ar: "التميز التشغيلي والحوكمة المؤسسية", en: "Operational Excellence & Institutional Governance" },
  },

  // ---------- معلومات التواصل (تظهر في الفوتر وصفحة التواصل) ----------
  contact: {
    email: "info@azmclub.org",
    phone: "+966 11 000 0000",
    address: {
      ar: "كلية الشريعة، جامعة الامام محمد بن سعود",
      en: "Student Activities Building, University Campus",
    },
  },

  // ---------- روابط التواصل الاجتماعي (تظهر في الفوتر) ----------
  social: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },

  // ---------- نصوص الصفحة الرئيسية ----------
  home: {
    // صورة خلفية اختيارية خلف العنوان الرئيسي — اتركها فارغة لعرض الخلفية الافتراضية
    heroImage: "/images/homepage-hero.jpeg",
    heroKicker: { ar: "المكتب التشغيلي لنادي عزم", en: "The Operations Office of Azm Club" },
    heroTitle: { ar: "نلهم،نعزز،نستقطب،نحقق", en: "Running student work with an institutional mindset" },
    heroSubtitle: {
      ar: "حوكمة واضحة، مؤشرات أداء حية، وإدارة مشاريع احترافية — نحوّل العمل التطوعي إلى منظومة تشغيل متكاملة.",
      en: "Clear governance, live performance indicators, and professional project management — turning volunteer effort into an integrated operating system.",
    },
    ctaPrimary: { ar: "استكشف المشاريع", en: "Explore Projects" },
    ctaSecondary: { ar: "تعرّف على النادي", en: "About the Club" },
    pillarsTitle: { ar: "الركائز التي نعمل بها", en: "The pillars we operate on" },
    pillarsSubtitle: {
      ar: "فلسفة عمل متكاملة مستوحاة من أفضل ممارسات إدارة المكاتب التشغيلية",
      en: "An integrated operating philosophy inspired by best practices in operations-office management",
    },
    statsTitle: { ar: "النادي بالأرقام", en: "The Club in Numbers" },
    featuredProjects: { ar: "مشاريع بارزة", en: "Featured Projects" },
    upcomingEvents: { ar: "فعاليات قادمة", en: "Upcoming Events" },
    latestNews: { ar: "آخر الأخبار", en: "Latest News" },
    committeesTitle: { ar: "لجاننا", en: "Our Committees" },
    committeesSubtitle: {
      ar: "فرق متخصصة تدير محاور العمل المختلفة داخل النادي",
      en: "Specialized teams running the club's different work streams",
    },
    partnersTitle: { ar: "بثقة شركائنا", en: "Trusted by our partners" },
    ctaBandTitle: { ar: "هل تريد الانضمام إلى فريق يصنع الأثر؟", en: "Want to join a team that creates impact?" },
    ctaBandSubtitle: {
      ar: "كن جزءًا من منظومة عمل مؤسسية تبني قادة المستقبل",
      en: "Be part of an institutional operating system that builds future leaders",
    },
  },

  // ---------- نصوص الفوتر ----------
  footer: {
    about: {
      ar: "نادٍ طلابي تأسس عام 2022 - 1444 يهدف الى استقطاب طلبة الشريعة والقانون ونشر الثقافة القانونية وتعزيز مبادئها وقيمها، وبناء علاقات فعالةه ",
      en: "An institutional student club built on operational excellence, governance, and quality in how we run our work and projects.",
    },
    quickLinks: { ar: "روابط سريعة", en: "Quick Links" },
    resources: { ar: "موارد", en: "Resources" },
    followUs: { ar: "تابعنا", en: "Follow Us" },
    contactInfo: { ar: "معلومات التواصل", en: "Contact Info" },
    rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
    builtWith: { ar: "نسخة أولية تصميمية — بيانات تجريبية بالكامل", en: "Design prototype — fully mock data" },
  },
};

export type SiteContent = typeof siteContent;
