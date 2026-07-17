import type { LocalizedText } from "./common";

export type EventType =
  | "workshop"
  | "seminar"
  | "competition"
  | "social"
  | "conference";

export type EventStatus = "upcoming" | "ongoing" | "past";

export interface EventSpeaker {
  name: LocalizedText;
  title: LocalizedText;
  avatarUrl?: string;
}

export interface EventAgendaItem {
  time: string;
  title: LocalizedText;
}

export interface ClubEvent {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  type: EventType;
  status: EventStatus;
  date: string;
  endDate: string;
  location: LocalizedText;
  capacity: number;
  registered: number;
  coverImage?: string;
  committeeId: string | null;
  speakers: EventSpeaker[];
  agenda: EventAgendaItem[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  category: LocalizedText;
  publishDate: string;
  authorId: string;
  coverImage?: string;
  tags: string[];
  featured: boolean;
}

export type AchievementCategory =
  | "award"
  | "certification"
  | "milestone"
  | "ranking";

export interface Achievement {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  date: string;
  category: AchievementCategory;
  issuer: LocalizedText;
  icon: string;
}

export type PartnerTier = "strategic" | "gold" | "silver" | "media" | "academic";

export interface Partner {
  id: string;
  name: string;
  logoUrl?: string;
  tier: PartnerTier;
  website: string;
  description: LocalizedText;
  since: string;
}

export type GalleryMediaType = "image" | "video";

export interface GalleryItem {
  id: string;
  type: GalleryMediaType;
  url?: string;
  thumbnailUrl?: string;
  title: LocalizedText;
  album: LocalizedText;
  date: string;
}

export interface FaqItem {
  id: string;
  category: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}
