import type { ComplianceStatus, DocumentStatus, LocalizedText } from "./common";

export type GovernanceDocType = "policy" | "procedure" | "standard";

export interface GovernanceDoc {
  id: string;
  type: GovernanceDocType;
  title: LocalizedText;
  category: LocalizedText;
  version: string;
  status: DocumentStatus;
  effectiveDate: string;
  ownerId: string;
  summary: LocalizedText;
  fileType: "pdf" | "docx";
}

export interface QualityRecord {
  id: string;
  title: LocalizedText;
  framework: LocalizedText;
  status: ComplianceStatus;
  scorePercent: number;
  ownerId: string;
  lastAuditDate: string;
  nextAuditDate: string;
  committeeId: string | null;
  notes: LocalizedText;
}

export interface FormTemplate {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  format: "pdf" | "docx" | "xlsx";
  updatedDate: string;
  downloads: number;
  sizeKb: number;
}
