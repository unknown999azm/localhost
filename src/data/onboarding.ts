import type { MemberLearningProgress, OnboardingStep } from "@/types";

export const onboardingSteps: OnboardingStep[] = [
  { id: "ob-01", order: 1, title: { ar: "التوجيه العام", en: "General Orientation" }, description: { ar: "جلسة تعريفية بالنادي ورؤيته وهيكله التنظيمي.", en: "An introductory session on the club, its vision, and organizational structure." }, durationDays: 1, required: true },
  { id: "ob-02", order: 2, title: { ar: "اختيار اللجنة", en: "Committee Selection" }, description: { ar: "جلسة إرشادية لاختيار اللجنة الأنسب بناءً على الاهتمامات والمهارات.", en: "A guidance session to choose the best-fit committee based on interests and skills." }, durationDays: 2, required: true },
  { id: "ob-03", order: 3, title: { ar: "دورة أساسيات الحوكمة", en: "Governance Fundamentals Course" }, description: { ar: "إكمال دورة أساسيات الحوكمة المؤسسية الإلزامية لجميع الأعضاء الجدد.", en: "Completing the mandatory institutional governance fundamentals course." }, durationDays: 5, required: true },
  { id: "ob-04", order: 4, title: { ar: "الظل الوظيفي مع عضو خبرة", en: "Job Shadowing With an Experienced Member" }, description: { ar: "مرافقة عضو من اللجنة المختارة لمدة أسبوع للتعرف على طبيعة العمل.", en: "Shadowing a member from the selected committee for a week to learn the day-to-day work." }, durationDays: 7, required: true },
  { id: "ob-05", order: 5, title: { ar: "المهمة الأولى الموجّهة", en: "First Guided Task" }, description: { ar: "تنفيذ أول مهمة فعلية بإشراف الموجّه المخصص.", en: "Completing the first real task under the assigned mentor's supervision." }, durationDays: 10, required: true },
  { id: "ob-06", order: 6, title: { ar: "تقييم نهاية التأهيل", en: "Onboarding Completion Assessment" }, description: { ar: "تقييم ختامي لجاهزية العضو الجديد للمشاركة الكاملة.", en: "A final assessment of the new member's readiness for full participation." }, durationDays: 1, required: true },
];

export const learningProgress: MemberLearningProgress[] = [
  { id: "lp-01", memberId: "m-21", courseId: null, onboardingStepId: "ob-04", progress: 60, status: "in-progress", updatedDate: "2026-07-10" },
  { id: "lp-02", memberId: "m-22", courseId: null, onboardingStepId: "ob-03", progress: 80, status: "in-progress", updatedDate: "2026-07-11" },
  { id: "lp-03", memberId: "m-09", courseId: "cr-02", onboardingStepId: null, progress: 100, status: "completed", updatedDate: "2026-04-01" },
  { id: "lp-04", memberId: "m-10", courseId: "cr-03", onboardingStepId: null, progress: 100, status: "completed", updatedDate: "2026-04-15" },
  { id: "lp-05", memberId: "m-15", courseId: "cr-05", onboardingStepId: null, progress: 45, status: "in-progress", updatedDate: "2026-07-08" },
  { id: "lp-06", memberId: "m-16", courseId: "cr-05", onboardingStepId: null, progress: 100, status: "completed", updatedDate: "2026-05-20" },
  { id: "lp-07", memberId: "m-13", courseId: "cr-01", onboardingStepId: null, progress: 20, status: "in-progress", updatedDate: "2026-07-05" },
  { id: "lp-08", memberId: "m-17", courseId: "cr-04", onboardingStepId: null, progress: 0, status: "not-started", updatedDate: "2026-06-01" },
  { id: "lp-09", memberId: "m-19", courseId: "cr-02", onboardingStepId: null, progress: 75, status: "in-progress", updatedDate: "2026-07-09" },
  { id: "lp-10", memberId: "m-11", courseId: "cr-01", onboardingStepId: null, progress: 100, status: "completed", updatedDate: "2026-03-01" },
];
