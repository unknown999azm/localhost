import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "ac-01",
    title: { ar: "جائزة أفضل نادٍ طلابي مؤسسيًا", en: "Best Institutionally-Run Student Club Award" },
    description: {
      ar: "حصل النادي على الجائزة تقديرًا لتطبيقه أفضل ممارسات الحوكمة وإدارة المشاريع.",
      en: "The club received this award in recognition of its adoption of governance and project-management best practice.",
    },
    date: "2026-05-20",
    category: "award",
    issuer: { ar: "عمادة شؤون الطلاب", en: "Deanship of Student Affairs" },
    icon: "Trophy",
  },
  {
    id: "ac-02",
    title: { ar: "اعتماد نظام إدارة الجودة", en: "Quality Management System Certification" },
    description: {
      ar: "حصول النادي على شهادة اعتماد داخلي لنظام إدارة الجودة المطبّق في جميع اللجان.",
      en: "The club obtained internal certification for the quality management system applied across all committees.",
    },
    date: "2026-03-10",
    category: "certification",
    issuer: { ar: "وحدة الجودة الجامعية", en: "University Quality Unit" },
    icon: "BadgeCheck",
  },
  {
    id: "ac-03",
    title: { ar: "تجاوز 500 عضو منذ التأسيس", en: "Surpassing 500 Members Since Founding" },
    description: {
      ar: "وصل عدد الأعضاء المسجلين في النادي منذ تأسيسه إلى أكثر من 500 عضو.",
      en: "The club's cumulative registered membership since founding surpassed 500 members.",
    },
    date: "2026-02-01",
    category: "milestone",
    issuer: { ar: "نادي عزم", en: "Azm Club" },
    icon: "Users",
  },
  {
    id: "ac-04",
    title: { ar: "المركز الأول في مسابقة بينة الأندية الطلابية على مستوى الرياض", en: "First Place — Regional Student Clubs Competition" },
    description: {
      ar: "تصدّر النادي مسابقة الأندية الطلابية على مستوى المنطقة لمشروع منصته الرقمية.",
      en: "The club topped the regional student clubs competition for its digital platform project.",
    },
    date: "2025-12-15",
    category: "ranking",
    issuer: { ar: "اتحاد الأندية الطلابية", en: "Student Clubs Federation" },
    icon: "Medal",
  },
  {
    id: "ac-05",
    title: { ar: "خانة فارغة", en: "Excellence Certificate in Community Partnerships" },
    description: {
      ar: "تقدير لجهود لجنة الشراكات في بناء شبكة شركاء متنوعة وفاعلة.",
      en: "Recognition for the Partnerships Committee's efforts in building a diverse and effective partner network.",
    },
    date: "2025-11-01",
    category: "award",
    issuer: { ar: "", en: "Chamber of Commerce & Industry" },
    icon: "Award",
  },
  {
    id: "ac-06",
    title: { ar: "خانة فارغة", en: "100% Score in the Annual Compliance Audit" },
    description: {
      ar: "خانة فارغة",
      en: "The club passed its annual compliance audit with a perfect score and no material findings.",
    },
    date: "2026-01-20",
    category: "milestone",
    issuer: { ar: "لجنة الجوة", en: "Governance & Quality Committee" },
    icon: "ShieldCheck",
  },
  {
    id: "ac-07",
    title: { ar: "خانة فارغة", en: "Recognition for Best Student Onboarding Program" },
    description: {
      ar: "حاز برنامج التأهيل 2.0 على تكريم كأفضل ممارسة في تطوير الأعضاء الجدد.",
      en: "Onboarding Program 2.0 was recognized as a best practice in new-member development.",
    },
    date: "2026-06-15",
    category: "award",
    issuer: { ar: "عمادة شؤون الطلاب", en: "Deanship of Student Affairs" },
    icon: "Sparkles",
  },
  {
    id: "ac-08",
    title: { ar: "تنظيم 20 فعالية دون أي حادثة تشغيلية", en: "20 Events Delivered With Zero Operational Incidents" },
    description: {
      ar: "إنجاز تشغيلي للجنة ادارة المشاريع والانشطة بتنظيم 20 فعالية متتالية دون أي إخفاق لوجستي.",
      en: "An operational milestone for the Events Committee: 20 consecutive events delivered without a single logistical failure.",
    },
    date: "2026-04-30",
    category: "milestone",
    issuer: { ar: "لجنة الفعاليات والتجربة", en: "Events & Experience Committee" },
    icon: "CalendarCheck",
  },
];
