import type { LocalizedText } from "./common";

export interface Committee {
  id: string;
  slug: string;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  mandate: LocalizedText;
  icon: string;
  chartSlot: number;
  leadId: string;
  memberIds: string[];
  establishedDate: string;
  coverImage?: string;
  activeProjects: number;
  completedProjects: number;
  performanceScore: number;
  goals: LocalizedText[];
}
