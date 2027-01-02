export type RoleCategory =
  | "Founder's Office"
  | "Growth & GTM"
  | "Strategy & Operations"
  | "Business Development"
  | "Product Marketing"
  | "Chief of Staff"
  | "Other";

export const ROLE_CATEGORIES: RoleCategory[] = [
  "Founder's Office",
  "Growth & GTM",
  "Strategy & Operations",
  "Business Development",
  "Product Marketing",
  "Chief of Staff",
  "Other",
];

export interface SimpleJob {
  id: string;
  role: string;
  company: string;
  location: string;
  experience: string;
  compensation: string;
  category: string;
  applyUrl: string;
}
