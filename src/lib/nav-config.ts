export interface NavLink {
  key: string;
  href: string;
}

export const aboutLinks: NavLink[] = [
  { key: "aboutOverview", href: "/about" },
  { key: "visionMission", href: "/about/vision-mission" },
  { key: "structure", href: "/about/structure" },
];

export const primaryNavLinks: NavLink[] = [
  { key: "home", href: "/" },
  { key: "committees", href: "/committees" },
  { key: "projects", href: "/projects" },
  { key: "events", href: "/events" },
  { key: "news", href: "/news" },
];

export const moreNavLinks: NavLink[] = [
  { key: "achievements", href: "/achievements" },
  { key: "partners", href: "/partners" },
  { key: "gallery", href: "/gallery" },
  { key: "faq", href: "/faq" },
];

export interface DashboardNavItem {
  key: string;
  labelAr: string;
  labelEn: string;
  href: string;
  icon: string;
}

export interface DashboardNavGroup {
  key: string;
  labelAr: string;
  labelEn: string;
  items: DashboardNavItem[];
}

export const dashboardNavGroups: DashboardNavGroup[] = [
  {
    key: "overview",
    labelAr: "نظرة عامة",
    labelEn: "Overview",
    items: [
      { key: "dashboard-home", labelAr: "الرئيسية", labelEn: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
      { key: "kpis", labelAr: "مؤشرات الأداء", labelEn: "KPIs", href: "/dashboard/kpis", icon: "Gauge" },
      { key: "reports", labelAr: "التقارير", labelEn: "Reports", href: "/dashboard/reports", icon: "FileBarChart" },
    ],
  },
  {
    key: "operations",
    labelAr: "التشغيل",
    labelEn: "Operations",
    items: [
      { key: "projects", labelAr: "المشاريع", labelEn: "Projects", href: "/dashboard/projects", icon: "KanbanSquare" },
      { key: "meetings", labelAr: "الاجتماعات", labelEn: "Meetings", href: "/dashboard/meetings", icon: "Video" },
      { key: "quality", labelAr: "الجودة والامتثال", labelEn: "Quality & Compliance", href: "/dashboard/quality", icon: "BadgeCheck" },
      { key: "risks", labelAr: "مصفوفة المخاطر", labelEn: "Risk Matrix", href: "/dashboard/risks", icon: "TriangleAlert" },
    ],
  },
  {
    key: "people",
    labelAr: "الأعضاء واللجان",
    labelEn: "People & Committees",
    items: [
      { key: "members", labelAr: "الأعضاء", labelEn: "Members", href: "/dashboard/members", icon: "Users" },
      { key: "committees", labelAr: "اللجان", labelEn: "Committees", href: "/dashboard/committees", icon: "Layers" },
    ],
  },
  {
    key: "learning",
    labelAr: "تطوير الكفاءات",
    labelEn: "Talent Development",
    items: [
      { key: "onboarding", labelAr: "البرنامج التأهيلي", labelEn: "Onboarding", href: "/dashboard/learning/onboarding", icon: "Footprints" },
      { key: "courses", labelAr: "الدورات التعليمية", labelEn: "Courses", href: "/dashboard/learning/courses", icon: "GraduationCap" },
      { key: "learning-progress", labelAr: "متابعة التعلم", labelEn: "Learning Progress", href: "/dashboard/learning/progress", icon: "TrendingUp" },
    ],
  },
  {
    key: "governance",
    labelAr: "الحوكمة",
    labelEn: "Governance",
    items: [
      { key: "policies", labelAr: "السياسات", labelEn: "Policies", href: "/dashboard/governance/policies", icon: "ScrollText" },
      { key: "procedures", labelAr: "الإجراءات", labelEn: "Procedures", href: "/dashboard/governance/procedures", icon: "ListChecks" },
      { key: "standards", labelAr: "المعايير", labelEn: "Standards", href: "/dashboard/governance/standards", icon: "Ruler" },
      { key: "library", labelAr: "مكتبة النماذج", labelEn: "Forms Library", href: "/dashboard/library", icon: "FolderOpen" },
    ],
  },
  {
    key: "content",
    labelAr: "المحتوى العام",
    labelEn: "Public Content",
    items: [
      { key: "events", labelAr: "الفعاليات", labelEn: "Events", href: "/dashboard/events", icon: "CalendarDays" },
      { key: "news", labelAr: "الأخبار", labelEn: "News", href: "/dashboard/news", icon: "Newspaper" },
      { key: "sponsors", labelAr: "الرعاة", labelEn: "Sponsors", href: "/dashboard/sponsors", icon: "Handshake" },
      { key: "files", labelAr: "الملفات", labelEn: "Files", href: "/dashboard/files", icon: "FileStack" },
    ],
  },
  {
    key: "system",
    labelAr: "النظام",
    labelEn: "System",
    items: [
      { key: "settings", labelAr: "الإعدادات", labelEn: "Settings", href: "/dashboard/settings", icon: "Settings" },
    ],
  },
];
