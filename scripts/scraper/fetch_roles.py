#!/usr/bin/env python3
"""
FounderRoles.in — Standalone ATS Job Ingestion Pipeline (Staging Queue Only)

Fetches open roles from public Greenhouse, Lever, and Ashby JSON APIs, applies
strict high-signal include/exclude filters, deduplicates against existing
`Raw_Queue` and `Rejected_Log` tabs in Google Sheets, and appends clean staging
rows to `Raw_Queue` without ever touching the live website directly.

Usage:
    python scripts/scraper/fetch_roles.py --dry-run
    python scripts/scraper/fetch_roles.py --dry-run --verbose
    python scripts/scraper/fetch_roles.py
"""

from __future__ import annotations

import argparse
import base64
import datetime as dt
import hashlib
import html
import json
import os
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import requests

# ---------------------------------------------------------------------------
# Configuration & Filters
# ---------------------------------------------------------------------------

INCLUDE_KEYWORDS: list[str] = [
    "founder's office",
    "founders office",
    "chief of staff",
    "founding generalist",
    "gtm",
    "growth",
    "strategy",
    "founder's associate",
]

EXCLUDE_KEYWORDS: list[str] = [
    "telecalling",
    "cold calling",
    "field sales",
    "bpo",
    "commission only",
    "data entry",
    "unpaid",
    "agency",
]

RAW_QUEUE_TAB = "Raw_Queue"
REJECTED_LOG_TAB = "Rejected_Log"

RAW_QUEUE_HEADERS = [
    "id",
    "company",
    "role_title",
    "source_url",
    "apply_url",
    "location",
    "date_found",
    "raw_description",
]

REJECTED_LOG_HEADERS = [
    "dedup_key",
    "company",
    "role_title",
    "reason",
    "rejected_date",
]

REQUEST_TIMEOUT_SECONDS = 20
MAX_DESCRIPTION_CHARS = 1800

USER_AGENT = "FounderRoles-IngestionBot/1.0 (+https://founderroles.in)"


@dataclass
class ScrapedRole:
    id: str
    company: str
    role_title: str
    source_url: str
    apply_url: str
    location: str
    date_found: str
    raw_description: str
    dedup_key: str

    def to_sheet_row(self) -> list[str]:
        return [
            self.id,
            self.company,
            self.role_title,
            self.source_url,
            self.apply_url,
            self.location,
            self.date_found,
            self.raw_description,
        ]


# ---------------------------------------------------------------------------
# Text Normalization, Filtering & Deduplication
# ---------------------------------------------------------------------------


def clean_html_text(raw: str | None) -> str:
    if not raw:
        return ""
    # Unescape HTML entities (some ATS payloads double-encode HTML)
    unescaped = html.unescape(html.unescape(raw))
    no_tags = re.sub(r"<[^>]+>", " ", unescaped)
    compact = re.sub(r"\s+", " ", no_tags).strip()
    if len(compact) > MAX_DESCRIPTION_CHARS:
        return compact[: MAX_DESCRIPTION_CHARS - 1].rstrip() + "…"
    return compact


def normalize_for_match(text: str) -> str:
    # Normalize curly apostrophes/quotes and collapse whitespace
    normalized = (
        text.replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
        .lower()
    )
    return re.sub(r"\s+", " ", normalized).strip()


def normalize_role_title(title: str) -> str:
    base = normalize_for_match(title).replace("'", "")
    # Strip remaining punctuation for resilient deduplication across minor formatting diffs
    cleaned = re.sub(r"[^a-z0-9\s]", " ", base)
    return re.sub(r"\s+", " ", cleaned).strip()


def make_dedup_key(company: str, role_title: str) -> str:
    norm_company = normalize_role_title(company)
    norm_title = normalize_role_title(role_title)
    return f"{norm_company}::{norm_title}"


def make_role_id(dedup_key: str) -> str:
    digest = hashlib.sha1(dedup_key.encode("utf-8")).hexdigest()[:10]
    return f"rq-{digest}"


def _build_keyword_pattern(keyword: str) -> re.Pattern[str]:
    norm_kw = normalize_for_match(keyword)
    # Allow flexible hyphen/space separators (e.g., "commission-only" vs "commission only")
    escaped = re.escape(norm_kw).replace(r"\ ", r"[\s\-]+")
    return re.compile(rf"(?<![a-z0-9]){escaped}(?![a-z0-9])", re.IGNORECASE)


INCLUDE_PATTERNS = [_build_keyword_pattern(k) for k in INCLUDE_KEYWORDS]
EXCLUDE_PATTERNS = [_build_keyword_pattern(k) for k in EXCLUDE_KEYWORDS]


def matches_include_filter(role_title: str) -> list[str]:
    """Match include keywords strictly against role_title for high signal."""
    norm_title = normalize_for_match(role_title)
    matched: list[str] = []
    for kw, pattern in zip(INCLUDE_KEYWORDS, INCLUDE_PATTERNS):
        if pattern.search(norm_title):
            matched.append(kw)
    return matched


def matches_exclude_filter(role_title: str, raw_description: str) -> list[str]:
    """Check exclude noise keywords across both role_title and raw_description."""
    combined = normalize_for_match(f"{role_title} {raw_description}")
    excluded: list[str] = []
    for kw, pattern in zip(EXCLUDE_KEYWORDS, EXCLUDE_PATTERNS):
        if pattern.search(combined):
            excluded.append(kw)
    return excluded


# ---------------------------------------------------------------------------
# Public ATS Fetchers (Greenhouse, Lever, Ashby)
# ---------------------------------------------------------------------------


def fetch_greenhouse(
    session: requests.Session, company: str, slug: str, date_found: str
) -> list[ScrapedRole]:
    source_url = f"https://boards-api.greenhouse.io/v1/boards/{slug}/jobs?content=true"
    resp = session.get(source_url, timeout=REQUEST_TIMEOUT_SECONDS)
    resp.raise_for_status()
    payload = resp.json()
    jobs = payload.get("jobs", []) if isinstance(payload, dict) else []

    roles: list[ScrapedRole] = []
    for job in jobs:
        title = str(job.get("title") or "").strip()
        apply_url = str(job.get("absolute_url") or "").strip()
        loc_obj = job.get("location") or {}
        location = (
            str(loc_obj.get("name") or "").strip()
            if isinstance(loc_obj, dict)
            else str(loc_obj).strip()
        ) or "Unspecified"
        description = clean_html_text(job.get("content"))

        if not title or not apply_url:
            continue

        dedup_key = make_dedup_key(company, title)
        roles.append(
            ScrapedRole(
                id=make_role_id(dedup_key),
                company=company,
                role_title=title,
                source_url=source_url,
                apply_url=apply_url,
                location=location,
                date_found=date_found,
                raw_description=description,
                dedup_key=dedup_key,
            )
        )
    return roles


def fetch_lever(
    session: requests.Session, company: str, slug: str, date_found: str
) -> list[ScrapedRole]:
    source_url = f"https://api.lever.co/v0/postings/{slug}?mode=json"
    resp = session.get(source_url, timeout=REQUEST_TIMEOUT_SECONDS)
    resp.raise_for_status()
    jobs = resp.json()
    if not isinstance(jobs, list):
        return []

    roles: list[ScrapedRole] = []
    for job in jobs:
        title = str(job.get("text") or "").strip()
        apply_url = str(job.get("applyUrl") or job.get("hostedUrl") or "").strip()
        categories = job.get("categories") or {}
        location = (
            str(categories.get("location") or "").strip()
            if isinstance(categories, dict)
            else ""
        ) or "Unspecified"
        description = clean_html_text(
            job.get("descriptionPlain") or job.get("description") or ""
        )

        if not title or not apply_url:
            continue

        dedup_key = make_dedup_key(company, title)
        roles.append(
            ScrapedRole(
                id=make_role_id(dedup_key),
                company=company,
                role_title=title,
                source_url=source_url,
                apply_url=apply_url,
                location=location,
                date_found=date_found,
                raw_description=description,
                dedup_key=dedup_key,
            )
        )
    return roles


def fetch_ashby(
    session: requests.Session, company: str, slug: str, date_found: str
) -> list[ScrapedRole]:
    source_url = f"https://api.ashbyhq.com/posting-api/job-board/{slug}"
    resp = session.get(source_url, timeout=REQUEST_TIMEOUT_SECONDS)
    resp.raise_for_status()
    payload = resp.json()
    jobs = payload.get("jobs", []) if isinstance(payload, dict) else []

    roles: list[ScrapedRole] = []
    for job in jobs:
        if job.get("isListed") is False:
            continue
        title = str(job.get("title") or "").strip()
        apply_url = str(job.get("applyUrl") or job.get("jobUrl") or "").strip()
        location = str(job.get("location") or "").strip() or "Unspecified"
        description = clean_html_text(
            job.get("descriptionPlain") or job.get("descriptionHtml") or ""
        )

        if not title or not apply_url:
            continue

        dedup_key = make_dedup_key(company, title)
        roles.append(
            ScrapedRole(
                id=make_role_id(dedup_key),
                company=company,
                role_title=title,
                source_url=source_url,
                apply_url=apply_url,
                location=location,
                date_found=date_found,
                raw_description=description,
                dedup_key=dedup_key,
            )
        )
    return roles


ATS_FETCHERS = {
    "greenhouse": fetch_greenhouse,
    "lever": fetch_lever,
    "ashby": fetch_ashby,
}


# ---------------------------------------------------------------------------
# Google Sheets Staging Queue Integration (Raw_Queue & Rejected_Log)
# ---------------------------------------------------------------------------


def _load_service_account_info(raw_env_value: str) -> dict[str, Any]:
    raw = raw_env_value.strip()
    # Option 1: Raw JSON string
    if raw.startswith("{"):
        return json.loads(raw)
    # Option 2: Path to local JSON key file
    if os.path.isfile(raw):
        return json.loads(Path(raw).read_text(encoding="utf-8"))
    # Option 3: Base64-encoded JSON string
    decoded = base64.b64decode(raw).decode("utf-8")
    return json.loads(decoded)


def open_google_sheet():
    import gspread
    from google.oauth2.service_account import Credentials

    creds_raw = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    sheet_id = os.environ.get("GOOGLE_SHEET_ID", "").strip()

    if not creds_raw:
        raise RuntimeError(
            "Missing GOOGLE_SERVICE_ACCOUNT_JSON environment variable. "
            "Use --dry-run to test locally without Google credentials."
        )
    if not sheet_id:
        raise RuntimeError(
            "Missing GOOGLE_SHEET_ID environment variable. "
            "Use --dry-run to test locally without Google credentials."
        )

    service_account_info = _load_service_account_info(creds_raw)
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    credentials = Credentials.from_service_account_info(
        service_account_info, scopes=scopes
    )
    client = gspread.authorize(credentials)
    return client.open_by_key(sheet_id)


def get_or_create_worksheet(spreadsheet, title: str, headers: list[str]):
    import gspread

    try:
        ws = spreadsheet.worksheet(title)
    except gspread.WorksheetNotFound:
        ws = spreadsheet.add_worksheet(title=title, rows=1000, cols=len(headers))
        ws.append_row(headers, value_input_option="RAW")
        return ws

    existing_values = ws.get_all_values()
    if not existing_values:
        ws.append_row(headers, value_input_option="RAW")
    return ws


def extract_existing_dedup_keys(worksheet) -> set[str]:
    """Read company + role_title (or explicit dedup_key column) from a sheet tab."""
    rows = worksheet.get_all_values()
    if len(rows) < 2:
        return set()

    header_map = {
        re.sub(r"[^a-z0-9]", "", h.strip().lower()): idx
        for idx, h in enumerate(rows[0])
    }
    dedup_idx = header_map.get("dedupkey")
    company_idx = header_map.get("company")
    title_idx = header_map.get("roletitle")

    keys: set[str] = set()
    for row in rows[1:]:
        if dedup_idx is not None and dedup_idx < len(row) and row[dedup_idx].strip():
            keys.add(row[dedup_idx].strip().lower())
        if (
            company_idx is not None
            and title_idx is not None
            and company_idx < len(row)
            and title_idx < len(row)
        ):
            comp = row[company_idx].strip()
            title = row[title_idx].strip()
            if comp and title:
                keys.add(make_dedup_key(comp, title))
    return keys


# ---------------------------------------------------------------------------
# Main Ingestion Pipeline
# ---------------------------------------------------------------------------


def load_sources(sources_path: Path) -> list[dict[str, Any]]:
    data = json.loads(sources_path.read_text(encoding="utf-8"))
    sources = data.get("sources", []) if isinstance(data, dict) else data
    return [s for s in sources if s.get("enabled", True)]


def run_pipeline(
    sources_path: Path,
    dry_run: bool = False,
    limit: int | None = None,
    verbose: bool = False,
) -> int:
    sources = load_sources(sources_path)
    if not sources:
        print(f"[scraper] No enabled sources found in {sources_path}")
        return 0

    date_found = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d")
    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT, "Accept": "application/json"})

    matched_roles: list[ScrapedRole] = []
    seen_in_run: set[str] = set()

    total_fetched = 0
    total_excluded = 0

    print(
        f"[scraper] Starting ingestion across {len(sources)} source(s) "
        f"(date={date_found}, dry_run={dry_run})"
    )

    for src in sources:
        company = str(src.get("company") or "").strip()
        ats = str(src.get("ats") or "").strip().lower()
        slug = str(src.get("slug") or "").strip()

        fetcher = ATS_FETCHERS.get(ats)
        if not fetcher or not company or not slug:
            print(f"[scraper] Skipping invalid source config: {src}", file=sys.stderr)
            continue

        try:
            raw_roles = fetcher(session, company, slug, date_found)
        except Exception as exc:
            print(
                f"[scraper] WARN: Failed fetching {company} ({ats}:{slug}): {exc}",
                file=sys.stderr,
            )
            continue

        total_fetched += len(raw_roles)
        source_matched = 0
        source_excluded = 0

        for role in raw_roles:
            if not matches_include_filter(role.role_title):
                continue

            excluded_hits = matches_exclude_filter(
                role.role_title, role.raw_description
            )
            if excluded_hits:
                source_excluded += 1
                total_excluded += 1
                if verbose:
                    print(
                        f"  [excluded] {role.company} — {role.role_title} "
                        f"(hits: {', '.join(excluded_hits)})"
                    )
                continue

            if role.dedup_key in seen_in_run:
                continue

            seen_in_run.add(role.dedup_key)
            matched_roles.append(role)
            source_matched += 1

        if verbose:
            print(
                f"[scraper] {company} ({ats}:{slug}) -> "
                f"fetched={len(raw_roles)}, matched={source_matched}, excluded={source_excluded}"
            )

    if limit is not None and limit > 0:
        matched_roles = matched_roles[:limit]

    print(
        f"[scraper] Summary: fetched={total_fetched}, "
        f"excluded_noise={total_excluded}, candidate_matches={len(matched_roles)}"
    )

    if dry_run:
        print("\n--- DRY RUN: MATCHED ROLES (NOT WRITTEN TO GOOGLE SHEETS) ---")
        if not matched_roles:
            print("(No matching roles found.)")
        for idx, role in enumerate(matched_roles, start=1):
            print(
                f"{idx:02d}. [{role.company}] {role.role_title}\n"
                f"    id:         {role.id}\n"
                f"    dedup_key:  {role.dedup_key}\n"
                f"    location:   {role.location}\n"
                f"    apply_url:  {role.apply_url}\n"
                f"    date_found: {role.date_found}"
            )
        return 0

    # Sync to Google Sheet Raw_Queue (deduplicating against Raw_Queue + Rejected_Log)
    spreadsheet = open_google_sheet()
    raw_queue_ws = get_or_create_worksheet(
        spreadsheet, RAW_QUEUE_TAB, RAW_QUEUE_HEADERS
    )
    rejected_ws = get_or_create_worksheet(
        spreadsheet, REJECTED_LOG_TAB, REJECTED_LOG_HEADERS
    )

    existing_raw_keys = extract_existing_dedup_keys(raw_queue_ws)
    existing_rejected_keys = extract_existing_dedup_keys(rejected_ws)
    blocked_keys = existing_raw_keys | existing_rejected_keys

    new_roles = [r for r in matched_roles if r.dedup_key not in blocked_keys]

    print(
        f"[scraper] Deduplication against Sheets: "
        f"existing_raw={len(existing_raw_keys)}, "
        f"existing_rejected={len(existing_rejected_keys)}, "
        f"new_to_append={len(new_roles)}"
    )

    if not new_roles:
        print("[scraper] No net-new roles to append to Raw_Queue.")
        return 0

    rows_to_append = [r.to_sheet_row() for r in new_roles]
    raw_queue_ws.append_rows(rows_to_append, value_input_option="RAW")
    print(f"[scraper] Appended {len(rows_to_append)} new role(s) to '{RAW_QUEUE_TAB}'.")
    return 0


def parse_args(argv: list[str]) -> argparse.Namespace:
    default_sources = Path(__file__).resolve().parent / "sources.json"
    parser = argparse.ArgumentParser(
        description="FounderRoles.in ATS scraper feeding Google Sheet Raw_Queue."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Fetch and filter roles locally and print matches without touching Google Sheets.",
    )
    parser.add_argument(
        "--sources",
        type=Path,
        default=default_sources,
        help=f"Path to sources.json config (default: {default_sources})",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Optional cap on number of matched roles to display/append.",
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Print per-source counts and excluded roles.",
    )
    return parser.parse_args(argv)


if __name__ == "__main__":
    args = parse_args(sys.argv[1:])
    raise SystemExit(
        run_pipeline(
            sources_path=args.sources,
            dry_run=args.dry_run,
            limit=args.limit,
            verbose=args.verbose,
        )
    )
