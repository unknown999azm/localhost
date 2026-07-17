import type {
  ComplianceStatus,
  DocumentStatus,
  MeetingStatus,
  Priority,
  PublishStatus,
  RiskSeverity,
  RiskStatus,
  TaskStatus,
  WorkStatus,
} from "@/types";
import type { StatusTone } from "@/components/shared/status-badge";

type StatusInfo = { tone: StatusTone; ar: string; en: string };

export function workStatusInfo(status: WorkStatus): StatusInfo {
  const map: Record<WorkStatus, StatusInfo> = {
    planning: { tone: "neutral", ar: "قيد التخطيط", en: "Planning" },
    "in-progress": { tone: "info", ar: "قيد التنفيذ", en: "In Progress" },
    "on-hold": { tone: "warning", ar: "متوقف مؤقتًا", en: "On Hold" },
    "at-risk": { tone: "serious", ar: "معرّض للخطر", en: "At Risk" },
    completed: { tone: "good", ar: "مكتمل", en: "Completed" },
    cancelled: { tone: "critical", ar: "ملغى", en: "Cancelled" },
  };
  return map[status];
}

export function taskStatusInfo(status: TaskStatus): StatusInfo {
  const map: Record<TaskStatus, StatusInfo> = {
    todo: { tone: "neutral", ar: "لم تبدأ", en: "To Do" },
    "in-progress": { tone: "info", ar: "قيد التنفيذ", en: "In Progress" },
    review: { tone: "warning", ar: "قيد المراجعة", en: "In Review" },
    done: { tone: "good", ar: "منجزة", en: "Done" },
    blocked: { tone: "critical", ar: "معطّلة", en: "Blocked" },
  };
  return map[status];
}

export function priorityInfo(priority: Priority): StatusInfo {
  const map: Record<Priority, StatusInfo> = {
    low: { tone: "neutral", ar: "منخفضة", en: "Low" },
    medium: { tone: "warning", ar: "متوسطة", en: "Medium" },
    high: { tone: "critical", ar: "عالية", en: "High" },
  };
  return map[priority];
}

export function riskSeverityInfo(severity: RiskSeverity): StatusInfo {
  const map: Record<RiskSeverity, StatusInfo> = {
    low: { tone: "good", ar: "منخفضة", en: "Low" },
    medium: { tone: "warning", ar: "متوسطة", en: "Medium" },
    high: { tone: "serious", ar: "عالية", en: "High" },
    critical: { tone: "critical", ar: "حرجة", en: "Critical" },
  };
  return map[severity];
}

export function riskStatusInfo(status: RiskStatus): StatusInfo {
  const map: Record<RiskStatus, StatusInfo> = {
    open: { tone: "critical", ar: "مفتوحة", en: "Open" },
    mitigating: { tone: "warning", ar: "قيد المعالجة", en: "Mitigating" },
    mitigated: { tone: "info", ar: "تمت المعالجة", en: "Mitigated" },
    closed: { tone: "good", ar: "مغلقة", en: "Closed" },
  };
  return map[status];
}

export function complianceStatusInfo(status: ComplianceStatus): StatusInfo {
  const map: Record<ComplianceStatus, StatusInfo> = {
    compliant: { tone: "good", ar: "متوافق", en: "Compliant" },
    partial: { tone: "warning", ar: "متوافق جزئيًا", en: "Partially Compliant" },
    "non-compliant": { tone: "critical", ar: "غير متوافق", en: "Non-compliant" },
    "pending-review": { tone: "neutral", ar: "قيد المراجعة", en: "Pending Review" },
  };
  return map[status];
}

export function documentStatusInfo(status: DocumentStatus): StatusInfo {
  const map: Record<DocumentStatus, StatusInfo> = {
    active: { tone: "good", ar: "معتمد", en: "Active" },
    draft: { tone: "neutral", ar: "مسودة", en: "Draft" },
    "under-review": { tone: "warning", ar: "قيد المراجعة", en: "Under Review" },
    archived: { tone: "neutral", ar: "مؤرشف", en: "Archived" },
  };
  return map[status];
}

export function meetingStatusInfo(status: MeetingStatus): StatusInfo {
  const map: Record<MeetingStatus, StatusInfo> = {
    scheduled: { tone: "info", ar: "مجدول", en: "Scheduled" },
    completed: { tone: "good", ar: "منعقد", en: "Completed" },
    cancelled: { tone: "critical", ar: "ملغى", en: "Cancelled" },
  };
  return map[status];
}

export function publishStatusInfo(status: PublishStatus): StatusInfo {
  const map: Record<PublishStatus, StatusInfo> = {
    draft: { tone: "neutral", ar: "مسودة", en: "Draft" },
    published: { tone: "good", ar: "منشور", en: "Published" },
    archived: { tone: "neutral", ar: "مؤرشف", en: "Archived" },
  };
  return map[status];
}
