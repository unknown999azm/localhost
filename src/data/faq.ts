import type { FaqItem } from "@/types";

export const faqItems: FaqItem[] = [
  {
    id: "fq-01",
    category: { ar: "العضوية", en: "Membership" },
    question: { ar: "كيف يمكنني الانضمام إلى نادي عزم؟", en: "How can I join Azm Club?" },
    answer: {
      ar: "يمكنك التقديم عبر نموذج الانضمام المتاح في صفحة التواصل خلال فترات فتح باب العضوية، ثم اجتياز مقابلة قصيرة والانضمام إلى برنامج التأهيل.",
      en: "You can apply via the join form on the contact page during open membership windows, then complete a short interview and join the onboarding program.",
    },
  },
  {
    id: "fq-02",
    category: { ar: "العضوية", en: "Membership" },
    question: { ar: "هل العضوية مدفوعة؟", en: "Is membership paid?" },
    answer: { ar: "لا، عضوية النادي مجانية بالكامل لجميع طلاب الجامعة.", en: "No, club membership is entirely free for all university students." },
  },
  {
    id: "fq-03",
    category: { ar: "اللجان", en: "Committees" },
    question: { ar: "كيف أختار اللجنة المناسبة لي؟", en: "How do I choose the right committee for me?" },
    answer: {
      ar: "يساعدك فريق تطوير الكفاءات في تحديد اللجنة الأنسب بناءً على اهتماماتك ومهاراتك خلال مرحلة التأهيل.",
      en: "The Talent Development team helps you identify the best-fit committee based on your interests and skills during onboarding.",
    },
  },
  {
    id: "fq-04",
    category: { ar: "اللجان", en: "Committees" },
    question: { ar: "هل يمكنني الانضمام لأكثر من لجنة؟", en: "Can I join more than one committee?" },
    answer: { ar: "يُفضّل التركيز على لجنة واحدة في البداية لضمان أثر حقيقي، مع إمكانية المشاركة في مشاريع لجان أخرى لاحقًا.", en: "We recommend focusing on one committee at first to ensure real impact, with the option to contribute to other committees' projects later." },
  },
  {
    id: "fq-05",
    category: { ar: "المشاريع", en: "Projects" },
    question: { ar: "كيف تُدار المشاريع داخل النادي؟", en: "How are projects managed within the club?" },
    answer: {
      ar: "تتبع جميع المشاريع منهجية موحدة تشرف عليها لجنة إدارة المشاريع (PMO)، تشمل مراحل واضحة وتوزيع مهام ومتابعة نسب إنجاز دورية.",
      en: "All projects follow a unified methodology overseen by the PMO Committee, with clear stages, task allocation, and periodic progress tracking.",
    },
  },
  {
    id: "fq-06",
    category: { ar: "المشاريع", en: "Projects" },
    question: { ar: "هل يمكن لعضو جديد قيادة مشروع؟", en: "Can a new member lead a project?" },
    answer: { ar: "نعم، بعد إتمام برنامج التأهيل وإثبات الجاهزية عبر المشاركة الفعالة في مشروع واحد على الأقل.", en: "Yes, after completing onboarding and demonstrating readiness through active participation in at least one project." },
  },
  {
    id: "fq-07",
    category: { ar: "الحوكمة", en: "Governance" },
    question: { ar: "أين يمكنني الاطلاع على سياسات النادي؟", en: "Where can I find the club's policies?" },
    answer: { ar: "جميع السياسات والإجراءات والمعايير المعتمدة متاحة لأعضاء النادي عبر لوحة التحكم في قسم الحوكمة.", en: "All approved policies, procedures, and standards are available to club members via the governance section of the dashboard." },
  },
  {
    id: "fq-08",
    category: { ar: "الحوكمة", en: "Governance" },
    question: { ar: "كيف يتم الإبلاغ عن مخاطر تشغيلية؟", en: "How are operational risks reported?" },
    answer: { ar: "يمكن لأي عضو رفع مخاطرة عبر نموذج تسجيل المخاطر المتاح للجنة الحوكمة والجودة لمراجعتها وتصنيفها.", en: "Any member can submit a risk via the risk-logging form available to the Governance & Quality Committee for review and classification." },
  },
  {
    id: "fq-09",
    category: { ar: "الفعاليات", en: "Events" },
    question: { ar: "كيف أسجل في فعاليات النادي؟", en: "How do I register for club events?" },
    answer: { ar: "التسجيل متاح عبر صفحة كل فعالية في الموقع العام، مع تأكيد فوري عبر البريد الإلكتروني.", en: "Registration is available on each event's page on the public site, with instant email confirmation." },
  },
  {
    id: "fq-10",
    category: { ar: "الفعاليات", en: "Events" },
    question: { ar: "هل الفعاليات مفتوحة لغير الأعضاء؟", en: "Are events open to non-members?" },
    answer: { ar: "معظم الفعاليات العامة مفتوحة لجميع طلاب الجامعة، بينما تقتصر بعض الورش التدريبية على الأعضاء المسجلين.", en: "Most public events are open to all university students, while some training workshops are limited to registered members." },
  },
  {
    id: "fq-11",
    category: { ar: "التطوع", en: "Volunteering" },
    question: { ar: "هل تُحتسب المشاركة في النادي ساعات تطوعية؟", en: "Does club participation count as volunteer hours?" },
    answer: { ar: "نعم، يوثّق النادي ساعات المشاركة الفعلية للأعضاء ويصدر شهادات معتمدة عند الطلب.", en: "Yes, the club documents members' actual participation hours and issues certified letters upon request." },
  },
  {
    id: "fq-12",
    category: { ar: "الشراكات", en: "Partnerships" },
    question: { ar: "كيف يمكن لجهة خارجية أن تصبح راعية للنادي؟", en: "How can an external organization sponsor the club?" },
    answer: { ar: "يمكن التواصل مع لجنة الشراكات والرعاية عبر صفحة التواصل لمناقشة فرص الرعاية المتاحة.", en: "You can reach out to the Partnerships & Sponsorship Committee via the contact page to discuss available sponsorship opportunities." },
  },
];
