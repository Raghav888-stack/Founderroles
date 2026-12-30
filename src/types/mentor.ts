import type { RoleCategory } from "./opportunity";

export type MentorExperienceBucket = "2–4 years" | "4–7 years" | "7+ years";

export type MentorIndustry =
  | "AI & DevTools"
  | "B2B SaaS"
  | "Fintech"
  | "Consumer & Commerce"
  | "Healthtech"
  | "Climate & Deep-Tech";

export type MentorExpertiseTag =
  | "0→1 Execution"
  | "Growth & GTM"
  | "Strategy & Operations"
  | "Product Marketing"
  | "Partnerships & BD"
  | "Chief of Staff"
  | "Proof-of-Work Portfolios"
  | "Interview & Case Prep";

export type MentorAvailabilityStatus =
  | "Demo Profile · Onboarding Soon"
  | "Waitlist Only (Demo)"
  | "Available"
  | "Limited Availability";

export interface MentorProfile {
  id: string;
  slug: string;
  isDemo: boolean;
  fullName: string;
  initials: string;
  avatarUrl?: string;
  avatarBg: string;
  avatarAccent: string;
  designation: string;
  company: string;
  industry: MentorIndustry;
  careerCategory: RoleCategory;
  yearsOfExperience: number;
  experienceBucket: MentorExperienceBucket;
  location: string;
  shortBio: string;
  background: string[];
  expertise: MentorExpertiseTag[];
  mentorshipTopics: string[];
  linkedinUrl: string;
  availabilityStatus: MentorAvailabilityStatus;
  availabilityNote: string;
  preferredFormats: string[];
}

export const MENTOR_EXPERTISE_TAGS: MentorExpertiseTag[] = [
  "0→1 Execution",
  "Growth & GTM",
  "Strategy & Operations",
  "Product Marketing",
  "Partnerships & BD",
  "Chief of Staff",
  "Proof-of-Work Portfolios",
  "Interview & Case Prep",
];

export const MENTOR_INDUSTRIES: MentorIndustry[] = [
  "AI & DevTools",
  "B2B SaaS",
  "Fintech",
  "Consumer & Commerce",
  "Healthtech",
  "Climate & Deep-Tech",
];

export const MENTOR_CAREER_CATEGORIES: RoleCategory[] = [
  "Founder's Office",
  "Growth & GTM",
  "Strategy & Operations",
  "Business Development",
  "Product Marketing",
  "Chief of Staff",
];

export const MENTOR_EXPERIENCE_BUCKETS: MentorExperienceBucket[] = [
  "2–4 years",
  "4–7 years",
  "7+ years",
];

export interface MentorshipRequestPayload {
  fullName: string;
  email: string;
  organization: string;
  currentStatus: string;
  careerInterests: string[];
  guidanceNeeded: string;
  preferredFormat: string;
  linkedinUrl: string;
  mentorSlug?: string;
  mentorName?: string;
}
