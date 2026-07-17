import type { GalleryItem } from "@/types";

export const galleryItems: GalleryItem[] = [
  { id: "gl-01", type: "image", url: "", thumbnailUrl: "", title: { ar: "افتتاح المؤتمر السنوي 2025", en: "2025 Annual Conference Opening" }, album: { ar: "المؤتمر السنوي", en: "Annual Conference" }, date: "2025-11-15" },
  { id: "gl-02", type: "image", url: "", thumbnailUrl: "", title: { ar: "جلسة نقاشية عن الحوكمة", en: "Governance Panel Discussion" }, album: { ar: "المؤتمر السنوي", en: "Annual Conference" }, date: "2025-11-15" },
  { id: "gl-03", type: "video", url: "", thumbnailUrl: "", title: { ar: "أبرز لحظات المؤتمر", en: "Conference Highlights" }, album: { ar: "المؤتمر السنوي", en: "Annual Conference" }, date: "2025-11-16" },
  { id: "gl-04", type: "image", url: "", thumbnailUrl: "", title: { ar: "ورشة تصميم مؤشرات الأداء", en: "KPI Design Workshop" }, album: { ar: "ورش العمل", en: "Workshops" }, date: "2026-08-05" },
  { id: "gl-05", type: "image", url: "", thumbnailUrl: "", title: { ar: "يوم توجيه الأعضاء الجدد", en: "New Member Orientation Day" }, album: { ar: "التأهيل", en: "Onboarding" }, date: "2026-06-01" },
  { id: "gl-06", type: "image", url: "", thumbnailUrl: "", title: { ar: "توقيع اتفاقية شراكة استراتيجية", en: "Strategic Partnership Signing" }, album: { ar: "الشراكات", en: "Partnerships" }, date: "2026-06-20" },
  { id: "gl-07", type: "image", url: "", thumbnailUrl: "", title: { ar: "أمسية تواصل الأعضاء", en: "Member Social Night" }, album: { ar: "فعاليات اجتماعية", en: "Social Events" }, date: "2026-03-20" },
  { id: "gl-08", type: "video", url: "", thumbnailUrl: "", title: { ar: "فيديو إطلاق الهوية البصرية", en: "Brand Launch Video" }, album: { ar: "العلامة التجارية", en: "Brand" }, date: "2026-01-05" },
  { id: "gl-09", type: "image", url: "", thumbnailUrl: "", title: { ar: "اجتماع اللجنة التنفيذية الأسبوعي", en: "Weekly Executive Committee Meeting" }, album: { ar: "الحوكمة", en: "Governance" }, date: "2026-05-01" },
  { id: "gl-10", type: "image", url: "", thumbnailUrl: "", title: { ar: "ندوة أساسيات الحوكمة", en: "Governance 101 Seminar" }, album: { ar: "ورش العمل", en: "Workshops" }, date: "2026-05-12" },
  { id: "gl-11", type: "image", url: "", thumbnailUrl: "", title: { ar: "فريق لجنة الفعاليات في العمل", en: "Events Committee Team at Work" }, album: { ar: "خلف الكواليس", en: "Behind the Scenes" }, date: "2026-02-15" },
  { id: "gl-12", type: "image", url: "", thumbnailUrl: "", title: { ar: "تكريم المتطوعين المتميزين", en: "Outstanding Volunteers Recognition" }, album: { ar: "التكريم", en: "Recognition" }, date: "2026-04-30" },
];

export const galleryAlbums = Array.from(new Set(galleryItems.map((g) => g.album.ar))).map((ar) => {
  const item = galleryItems.find((g) => g.album.ar === ar)!;
  return item.album;
});
