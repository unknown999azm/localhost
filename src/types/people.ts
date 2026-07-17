import type { LocalizedText } from "./common";

export type MemberStatus = "active" | "onboarding" | "alumni" | "on-leave";

export interface Member {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  committeeId: string | null;
  email: string;
  phone?: string;
  avatarUrl?: string;
  bio: LocalizedText;
  skills: string[];
  status: MemberStatus;
  joinDate: string;
  level: LocalizedText;
}

export interface OrgNode {
  id: string;
  title: LocalizedText;
  memberId: string | null;
  parentId: string | null;
}
