export type LocalizedText = {
  ar: string;
  en: string;
};

export type Currency = "SAR" | "USD";

export type TrendDirection = "up" | "down" | "flat";

export type Priority = "low" | "medium" | "high";

export type WorkStatus =
  | "planning"
  | "in-progress"
  | "on-hold"
  | "at-risk"
  | "completed"
  | "cancelled";

export type PublishStatus = "draft" | "published" | "archived";

export type ComplianceStatus =
  | "compliant"
  | "partial"
  | "non-compliant"
  | "pending-review";

export type DocumentStatus = "active" | "draft" | "under-review" | "archived";

export type RiskSeverity = "low" | "medium" | "high" | "critical";

export interface HistoryPoint {
  period: string;
  value: number;
}
