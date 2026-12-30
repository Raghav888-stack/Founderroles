import sampleRolesData from "@/data/sampleRoles.json";
import {
  ROLE_CATEGORIES,
  type RoleCategory,
  type RoleListing,
  type RoleStatus,
} from "@/types/roles";

const REVALIDATE_SECONDS = 3600;
const MAX_VERIFIED_AGE_DAYS = 30;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const VALID_CATEGORIES = new Set<string>(ROLE_CATEGORIES);

/**
 * Maps normalized header names (camelCase, snake_case, or human Google Sheet column titles)
 * into canonical RoleListing property keys.
 */
const HEADER_KEY_MAP: Record<string, keyof RoleListing> = {
  id: "id",
  roleid: "id",
  company: "company",
  companyname: "company",
  stage: "stage",
  companystage: "stage",
  fundingstage: "stage",
  roletitle: "roleTitle",
  title: "roleTitle",
  role: "roleTitle",
  category: "category",
  rolecategory: "category",
  track: "category",
  location: "location",
  comprange: "compRange",
  compensation: "compRange",
  compensationrange: "compRange",
  salary: "compRange",
  stipend: "compRange",
  applyurl: "applyUrl",
  applicationurl: "applyUrl",
  applylink: "applyUrl",
  url: "applyUrl",
  whyhighsignal: "whyHighSignal",
  operatortakeaway: "whyHighSignal",
  takeaway: "whyHighSignal",
  verifieddate: "verifiedDate",
  dateverified: "verifiedDate",
  status: "status",
};

function normalizeHeader(raw: string): keyof RoleListing | null {
  const cleaned = raw
    .replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return HEADER_KEY_MAP[cleaned] ?? null;
}

/**
 * RFC-4180 compliant CSV parser supporting quoted commas, escaped quotes (""),
 * and CRLF / LF line endings.
 */
function parseCsvMatrix(text: string): string[][] {
  const input = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];

    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r") {
      if (input[i + 1] === "\n") i++;
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  row.push(field.trim());
  if (row.some((cell) => cell.length > 0)) rows.push(row);

  return rows;
}

function normalizeCategory(raw: string): RoleCategory | null {
  const trimmed = raw.trim();
  if (VALID_CATEGORIES.has(trimmed)) {
    return trimmed as RoleCategory;
  }
  const lower = trimmed.toLowerCase();
  for (const cat of ROLE_CATEGORIES) {
    if (cat.toLowerCase() === lower) return cat;
  }
  return null;
}

function normalizeStatus(raw: string): RoleStatus | null {
  const upper = raw.trim().toUpperCase();
  if (upper === "LIVE" || upper === "CLOSED") {
    return upper;
  }
  return null;
}

function toRoleListing(raw: Record<string, unknown>): RoleListing | null {
  const normalized: Partial<Record<keyof RoleListing, string>> = {};

  for (const [key, val] of Object.entries(raw)) {
    const mapped = normalizeHeader(key);
    if (!mapped || val === null || val === undefined) continue;
    const str = String(val).trim();
    if (str.length > 0) {
      normalized[mapped] = str;
    }
  }

  const id = normalized.id;
  const company = normalized.company;
  const stage = normalized.stage;
  const roleTitle = normalized.roleTitle;
  const category = normalized.category
    ? normalizeCategory(normalized.category)
    : null;
  const location = normalized.location;
  const applyUrl = normalized.applyUrl;
  const whyHighSignal = normalized.whyHighSignal;
  const verifiedDate = normalized.verifiedDate;
  const status = normalized.status ? normalizeStatus(normalized.status) : null;

  if (
    !id ||
    !company ||
    !stage ||
    !roleTitle ||
    !category ||
    !location ||
    !applyUrl ||
    !whyHighSignal ||
    !verifiedDate ||
    !ISO_DATE_REGEX.test(verifiedDate) ||
    !status
  ) {
    return null;
  }

  const listing: RoleListing = {
    id,
    company,
    stage,
    roleTitle,
    category,
    location,
    applyUrl,
    whyHighSignal,
    verifiedDate,
    status,
  };

  if (normalized.compRange) {
    listing.compRange = normalized.compRange;
  }

  return listing;
}

export function parseRolesCsv(csvText: string): RoleListing[] {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) return [];

  const headers = matrix[0];
  const listings: RoleListing[] = [];

  for (let r = 1; r < matrix.length; r++) {
    const cells = matrix[r];
    const record: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      if (headers[c]) {
        record[headers[c]] = cells[c] ?? "";
      }
    }
    const parsed = toRoleListing(record);
    if (parsed) listings.push(parsed);
  }

  return listings;
}

export function parseRolesJson(jsonPayload: unknown): RoleListing[] {
  let records: unknown[] = [];

  if (Array.isArray(jsonPayload)) {
    records = jsonPayload;
  } else if (jsonPayload && typeof jsonPayload === "object") {
    const obj = jsonPayload as Record<string, unknown>;
    if (Array.isArray(obj.roles)) records = obj.roles;
    else if (Array.isArray(obj.data)) records = obj.data;
    else if (Array.isArray(obj.rows)) records = obj.rows;
  }

  const listings: RoleListing[] = [];
  for (const item of records) {
    if (item && typeof item === "object") {
      const parsed = toRoleListing(item as Record<string, unknown>);
      if (parsed) listings.push(parsed);
    }
  }
  return listings;
}

function isVerifiedWithinLast30Days(
  verifiedDate: string,
  referenceDate: Date = new Date()
): boolean {
  if (!ISO_DATE_REGEX.test(verifiedDate)) return false;

  const [year, month, day] = verifiedDate.split("-").map(Number);
  const verifiedUtcMs = Date.UTC(year, month - 1, day);
  const parsedCheck = new Date(verifiedUtcMs);

  // Reject impossible calendar dates like 2026-02-31
  if (
    parsedCheck.getUTCFullYear() !== year ||
    parsedCheck.getUTCMonth() !== month - 1 ||
    parsedCheck.getUTCDate() !== day
  ) {
    return false;
  }

  const refUtcMs = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );

  const msPerDay = 24 * 60 * 60 * 1000;
  const ageDays = (refUtcMs - verifiedUtcMs) / msPerDay;

  // Allow up to -1 day to accommodate UTC+05:30 IST date rollover for roles verified "today"
  return ageDays >= -1 && ageDays <= MAX_VERIFIED_AGE_DAYS;
}

/**
 * Strictly keeps only roles where status === "LIVE" AND verifiedDate is within
 * the last 30 days, sorted newest verifiedDate first.
 */
export function filterLiveVerifiedRoles(
  roles: RoleListing[],
  referenceDate: Date = new Date()
): RoleListing[] {
  return roles
    .filter(
      (role) =>
        role.status === "LIVE" &&
        isVerifiedWithinLast30Days(role.verifiedDate, referenceDate)
    )
    .sort((a, b) => b.verifiedDate.localeCompare(a.verifiedDate));
}

function getFallbackSampleRoles(): RoleListing[] {
  return filterLiveVerifiedRoles(parseRolesJson(sampleRolesData));
}

/**
 * Server-side data fetcher for verified FounderRoles.in listings.
 * - Reads published Google Sheet CSV or JSON from process.env.ROLES_SHEET_CSV_URL
 * - Revalidates hourly via Next.js ISR (next: { revalidate: 3600 })
 * - Filters strictly to status === "LIVE" and verifiedDate within the last 30 days
 * - Falls back cleanly to src/data/sampleRoles.json when env var is missing or unreachable
 */
export async function fetchRoles(): Promise<RoleListing[]> {
  const sheetUrl = process.env.ROLES_SHEET_CSV_URL?.trim();

  if (!sheetUrl) {
    return getFallbackSampleRoles();
  }

  try {
    const response = await fetch(sheetUrl, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn(
        `[fetchRoles] Remote sheet returned HTTP ${response.status}; falling back to sampleRoles.json.`
      );
      return getFallbackSampleRoles();
    }

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    const rawText = await response.text();
    const trimmed = rawText.trim();

    if (!trimmed) {
      return getFallbackSampleRoles();
    }

    const looksLikeJson =
      contentType.includes("application/json") ||
      trimmed.startsWith("[") ||
      trimmed.startsWith("{");

    const parsedRoles = looksLikeJson
      ? parseRolesJson(JSON.parse(trimmed))
      : parseRolesCsv(rawText);

    return filterLiveVerifiedRoles(parsedRoles);
  } catch (error) {
    console.warn(
      "[fetchRoles] Failed to fetch or parse ROLES_SHEET_CSV_URL; falling back to sampleRoles.json.",
      error
    );
    return getFallbackSampleRoles();
  }
}
