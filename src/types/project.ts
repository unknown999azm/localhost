import type { Currency, LocalizedText, Priority, WorkStatus } from "./common";

export interface ProjectStage {
  id: string;
  projectId: string;
  name: LocalizedText;
  order: number;
  status: WorkStatus;
  startDate: string;
  endDate: string;
  progress: number;
  deliverables: LocalizedText[];
}

export type TaskStatus = "todo" | "in-progress" | "review" | "done" | "blocked";

export interface ProjectTask {
  id: string;
  projectId: string;
  stageId: string | null;
  title: LocalizedText;
  assigneeId: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
  progress: number;
  tags: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  committeeId: string;
  status: WorkStatus;
  priority: Priority;
  progress: number;
  budgetAllocated: number;
  budgetSpent: number;
  currency: Currency;
  startDate: string;
  endDate: string;
  ownerId: string;
  teamIds: string[];
  coverImage?: string;
  tags: string[];
  isFeatured: boolean;
}
