export type RoleCategory =
  | "Founder's Office"
  | "Chief of Staff"
  | "GTM / Growth"
  | "Strategy & Ops"
  | "Founding Generalist";

export type RoleStatus = "LIVE" | "CLOSED";

export const ROLE_CATEGORIES: readonly RoleCategory[] = [
  "Founder's Office",
  "Chief of Staff",
  "GTM / Growth",
  "Strategy & Ops",
  "Founding Generalist",
] as const;

export interface RoleListing {
  id: string;
  company: string;
  stage: string;
  roleTitle: string;
  category: RoleCategory;
  location: string;
  compRange?: string;
  applyUrl: string;
  whyHighSignal: string;
  verifiedDate: string; // YYYY-MM-DD
  status: RoleStatus;
}
