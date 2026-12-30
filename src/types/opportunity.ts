export type RoleCategory =
  | "Founder's Office"
  | "Growth & GTM"
  | "Strategy & Operations"
  | "Business Development"
  | "Product Marketing"
  | "Chief of Staff"
  | "Other";

export type EmploymentType =
  | "Internship"
  | "Full-time"
  | "Part-time"
  | "Contract";

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type LocationBucket =
  | "Bangalore"
  | "Mumbai"
  | "Delhi NCR"
  | "Hyderabad"
  | "Pune"
  | "Chennai"
  | "Other locations";

export type ExperienceLevel = "Fresher" | "0–1 years" | "1–3 years";

export type CompensationType = "Paid" | "Unpaid" | "Not disclosed";

export type VerificationStatus = "verified" | "unverified" | "expired";

export interface CompanyInfo {
  name: string;
  initials: string;
  logoUrl?: string;
  accentBg: string;
  accentText: string;
  sector: string;
  stage: string;
  teamSize: string;
  website: string;
  overview: string;
}

export interface Opportunity {
  id: string;
  slug: string;
  isDemo: boolean;
  company: CompanyInfo;
  title: string;
  category: RoleCategory;
  employmentType: EmploymentType;
  workMode: WorkMode;
  location: string;
  locationBucket: LocationBucket;
  experience: ExperienceLevel;
  compensationType: CompensationType;
  compensationDisplay: string | null;
  postedAt: string; // ISO date string YYYY-MM-DD
  deadline: string; // ISO date string YYYY-MM-DD
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  summary: string;
  description: string[];
  responsibilities: string[];
  skills: string[];
  eligibility: string[];
  workArrangementDetails: string;
  applicationInstructions: string[];
  applicationUrl: string;
  keywords: string[];
}

export const ROLE_CATEGORIES: RoleCategory[] = [
  "Founder's Office",
  "Growth & GTM",
  "Strategy & Operations",
  "Business Development",
  "Product Marketing",
  "Chief of Staff",
  "Other",
];

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Internship",
  "Full-time",
  "Part-time",
  "Contract",
];

export const WORK_MODES: WorkMode[] = ["Remote", "Hybrid", "On-site"];

export const LOCATION_BUCKETS: LocationBucket[] = [
  "Bangalore",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Other locations",
];

export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "Fresher",
  "0–1 years",
  "1–3 years",
];

export const COMPENSATION_TYPES: CompensationType[] = [
  "Paid",
  "Unpaid",
  "Not disclosed",
];

export const VERIFICATION_METADATA: Record<
  VerificationStatus,
  {
    label: string;
    shortLabel: string;
    description: string;
  }
> = {
  verified: {
    label: "Verified",
    shortLabel: "Verified",
    description: "Company and opportunity details have been checked.",
  },
  unverified: {
    label: "Unverified",
    shortLabel: "Unverified",
    description: "Submitted but not yet checked.",
  },
  expired: {
    label: "Expired",
    shortLabel: "Expired",
    description:
      "Application deadline has passed or the role is no longer available.",
  },
};
