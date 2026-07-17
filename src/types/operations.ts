import type { HistoryPoint, LocalizedText, RiskSeverity, TrendDirection } from "./common";

export type KpiCategory = "operational" | "financial" | "quality" | "growth";

export interface Kpi {
  id: string;
  name: LocalizedText;
  category: KpiCategory;
  value: number;
  target: number;
  unit: LocalizedText;
  trend: TrendDirection;
  changePercent: number;
  committeeId: string | null;
  history: HistoryPoint[];
}

export type MeetingType = "board" | "committee" | "project" | "general";
export type MeetingStatus = "scheduled" | "completed" | "cancelled";

export interface MeetingAgendaItem {
  title: LocalizedText;
  ownerId: string;
  durationMinutes: number;
}

export interface Meeting {
  id: string;
  title: LocalizedText;
  type: MeetingType;
  status: MeetingStatus;
  date: string;
  time: string;
  location: LocalizedText;
  committeeId: string | null;
  projectId: string | null;
  organizerId: string;
  attendeeIds: string[];
  agenda: MeetingAgendaItem[];
  minutesSummary: LocalizedText | null;
  decisions: LocalizedText[];
}

export type ReportType = "monthly" | "quarterly" | "annual" | "project" | "committee";

export interface Report {
  id: string;
  title: LocalizedText;
  type: ReportType;
  period: string;
  status: "draft" | "published";
  summary: LocalizedText;
  ownerId: string;
  publishDate: string;
  committeeId: string | null;
  projectId: string | null;
}

export type RiskCategory =
  | "operational"
  | "financial"
  | "reputational"
  | "compliance"
  | "strategic";

export type RiskStatus = "open" | "mitigating" | "mitigated" | "closed";

export interface Risk {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: RiskCategory;
  probability: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  severity: RiskSeverity;
  status: RiskStatus;
  ownerId: string;
  mitigation: LocalizedText;
  projectId: string | null;
  committeeId: string | null;
  identifiedDate: string;
  reviewDate: string;
}
