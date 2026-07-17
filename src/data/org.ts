import type { OrgNode } from "@/types";

export const orgChart: OrgNode[] = [
  { id: "org-1", title: { ar: "الجمعية العمومية", en: "General Assembly" }, memberId: null, parentId: null },
  { id: "org-2", title: { ar: "رئيس النادي", en: "Club President" }, memberId: "m-01", parentId: "org-1" },
  { id: "org-3", title: { ar: "نائب الرئيس", en: "Vice President" }, memberId: "m-02", parentId: "org-2" },
  { id: "org-4", title: { ar: "رئيس لجنة الحوكمة والجودة", en: "Governance & Quality Lead" }, memberId: "m-03", parentId: "org-2" },
  { id: "org-5", title: { ar: "رئيسة لجنة إدارة المشاريع", en: "PMO Lead" }, memberId: "m-04", parentId: "org-2" },
  { id: "org-6", title: { ar: "رئيس لجنة الشراكات والرعاية", en: "Partnerships Lead" }, memberId: "m-05", parentId: "org-2" },
  { id: "org-7", title: { ar: "رئيسة لجنة التسويق والإعلام", en: "Marketing & Media Lead" }, memberId: "m-06", parentId: "org-2" },
  { id: "org-8", title: { ar: "رئيس لجنة تطوير الكفاءات", en: "Talent Development Lead" }, memberId: "m-07", parentId: "org-2" },
  { id: "org-9", title: { ar: "رئيسة لجنة الفعاليات والتجربة", en: "Events & Experience Lead" }, memberId: "m-08", parentId: "org-2" },
];
