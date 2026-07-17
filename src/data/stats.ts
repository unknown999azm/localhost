import type { LocalizedText } from "@/types";

export interface ClubStat {
  id: string;
  label: LocalizedText;
  value: string;
  icon: string;
}

export const clubStats: ClubStat[] = [
  { id: "st-members", label: { ar: "عضو نشط", en: "Active Members" }, value: "500+", icon: "Users" },
  { id: "st-committees", label: { ar: "لجان متخصصة", en: "Specialized Committees" }, value: "7", icon: "Layers" },
  { id: "st-projects", label: { ar: "مشروع منجز", en: "Projects Delivered" }, value: "42", icon: "FolderCheck" },
  { id: "st-events", label: { ar: "فعالية سنويًا", en: "Events per Year" }, value: "18+", icon: "CalendarDays" },
  { id: "st-partners", label: { ar: "شريك وراعٍ", en: "Partners & Sponsors" }, value: "10", icon: "Handshake" },
  { id: "st-satisfaction", label: { ar: "رضا الأعضاء", en: "Member Satisfaction" }, value: "4.4/5", icon: "Smile" },
];

export const pillars: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "Building2",
    title: { ar: "المكتب التشغيلي", en: "Operations Office" },
    description: { ar: "تنسيق مركزي يربط جميع اللجان بمنهجية عمل موحدة.", en: "Central coordination linking every committee under one operating methodology." },
  },
  {
    icon: "ShieldCheck",
    title: { ar: "الحوكمة", en: "Governance" },
    description: { ar: "سياسات وإجراءات ومعايير واضحة تضبط قرارات النادي.", en: "Clear policies, procedures, and standards that govern club decisions." },
  },
  {
    icon: "BadgeCheck",
    title: { ar: "الجودة والامتثال", en: "Quality & Compliance" },
    description: { ar: "مراجعات دورية تضمن الالتزام بأفضل الممارسات المؤسسية.", en: "Periodic reviews ensuring adherence to institutional best practice." },
  },
  {
    icon: "Gauge",
    title: { ar: "مؤشرات الأداء", en: "Performance Indicators" },
    description: { ar: "لوحات KPI حية تتابع أداء كل لجنة ومشروع أولًا بأول.", en: "Live KPI dashboards tracking every committee and project in real time." },
  },
  {
    icon: "KanbanSquare",
    title: { ar: "إدارة المشاريع", en: "Project Management" },
    description: { ar: "منهجية موحدة من التخطيط حتى التسليم لكل مبادرات النادي.", en: "A unified methodology from planning through delivery for every club initiative." },
  },
  {
    icon: "Workflow",
    title: { ar: "الأتمتة", en: "Automation" },
    description: { ar: "تبسيط العمليات المتكررة لتوفير وقت الفرق للعمل ذي الأثر.", en: "Streamlining repetitive processes to free up team time for high-impact work." },
  },
  {
    icon: "GraduationCap",
    title: { ar: "تطوير الكفاءات", en: "Talent Development" },
    description: { ar: "برامج تأهيل ودورات مستمرة تبني قادة المستقبل.", en: "Onboarding programs and ongoing courses that build future leaders." },
  },
];
