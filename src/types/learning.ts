import type { LocalizedText } from "./common";

export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface CourseModule {
  title: LocalizedText;
  durationMinutes: number;
}

export interface Course {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  level: CourseLevel;
  durationHours: number;
  instructor: LocalizedText;
  enrolled: number;
  rating: number;
  coverImage?: string;
  modules: CourseModule[];
}

export interface OnboardingStep {
  id: string;
  order: number;
  title: LocalizedText;
  description: LocalizedText;
  durationDays: number;
  required: boolean;
}

export interface MemberLearningProgress {
  id: string;
  memberId: string;
  courseId: string | null;
  onboardingStepId: string | null;
  progress: number;
  status: "not-started" | "in-progress" | "completed";
  updatedDate: string;
}
