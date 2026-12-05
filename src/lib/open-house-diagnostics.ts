// Open-house diagnostics. One `[open-house]` JSON line on the existing console
// logger (same style as `[bot-gate]`). No secrets, tokens, or contact fields.

import {
  correctOpenHouseEnd,
  pacificDateString,
  parseOpenHouseTime,
  type OpenHouseEntry,
} from "@/lib/open-house";

const CANCELLED = /cancel/i;
const SENSITIVE_KEY = /name|email|phone|address|remark|note|comment|agent|token|secret|password|key/i;
const SENSITIVE_HEADER = /cookie|authorization|api-key|token|secret|password/i;
const TIMESTAMP_KEY = /timestamp|modified|updated/i;
const CACHE_HEADER_NAMES = [
  "x-nextjs-cache",
  "x-next-cache",
  "x-vercel-cache",
  "x-cache",
  "x-cache-status",
  "cf-cache-status",
  "x-nf-cache",
  "x-netlify-cache",
];

export type OpenHouseSurface = "listing" | "open_houses" | "homepage";

export type OpenHouseSnapshot = {
  date: string | null;
  startTime: string | null;
  endTime: string | null;
  type: string | null;
  /** Raw feed value. `null` is a real status (not treated as cancelled). */
  status: string | null;
  status_in_feed: boolean;
  /** Timestamp fields on the open-house object itself, or null when the feed sent none. */
  modification_timestamps: Record<string, string> | null;
  extra?: Record<string, string | number | boolean>;
};

export type OpenHouseDecisionName =
  | "shown"
  | "dropped_cancelled"
  | "dropped_ended"
  | "dropped_invalid"
  | "dropped_duplicate";

export type OpenHouseDecision = OpenHouseSnapshot & { decision: OpenHouseDecisionName };

export type FeedTimestamps = Record<string, string>;

export type ConsumptionListing = {
  mlsNumber: string;
  openHouses: readonly unknown[] | null | undefined;
  feedTimestamps?: FeedTimestamps | null;
};

const FETCH_LOG_REPEAT_MS = 60_000;
const FETCH_LOG_MAX_SLOTS = 400;

type FetchLogSlot = { at: number; signature: string; suppressed: number };
const fetchLogSlots = new Map<string, FetchLogSlot>();

function clip(value: string, max = 180) {
  return value.length > max ? value.slice(0, max) : value;
}

function stringOrNull(value: unknown, max = 80): string | null {
  return typeof value === "string" && value.trim() ? clip(value.trim(), max) : null;
}

/** Schedule, status, and any modification timestamp on one feed open-house object. */
export function summarizeOpenHouseEntry(entry: unknown): OpenHouseSnapshot {
  const blank: OpenHouseSnapshot = {
    date: null,
    startTime: null,
    endTime: null,
    type: null,
    status: null,
    status_in_feed: false,
    modification_timestamps: null,
  };
  if (!entry || typeof entry !== "object") return blank;
  const row = entry as Record<string, unknown>;
  const statusInFeed = Object.prototype.hasOwnProperty.call(row, "status");
  const statusRaw = row.status;
  const status =
    typeof statusRaw === "string"
      ? clip(statusRaw, 80)
      : typeof statusRaw === "number" || typeof statusRaw === "boolean"
        ? String(statusRaw)
        : null;

  const modification: Record<string, string> = {};
  const extra: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(row)) {
    if (SENSITIVE_KEY.test(key)) continue;
    if (TIMESTAMP_KEY.test(key)) {
      const text = stringOrNull(value);
      if (text) modification[key] = text;
      continue;
    }
    if (key === "date" || key === "startTime" || key === "endTime" || key === "type" || key === "status") {
      continue;
    }
    if (typeof value === "string" && value.trim() && value.length <= 80) extra[key] = value.trim();
    else if (typeof value === "number" && Number.isFinite(value)) extra[key] = value;
    else if (typeof value === "boolean") extra[key] = value;
  }

  return {
    date: stringOrNull(row.date),
    startTime: stringOrNull(row.startTime),
    endTime: stringOrNull(row.endTime),
    type: stringOrNull(row.type),
    status: statusInFeed ? status : null,
    status_in_feed: statusInFeed,
    modification_timestamps: Object.keys(modification).length ? modification : null,
    ...(Object.keys(extra).length ? { extra } : {}),
  };
}

/**
 * Listing-level feed clocks that travel with the open-house array.
 * Open-house objects from Repliers currently have no modification timestamp of
 * their own; these are the clocks on the parent listing.
 */
export function extractFeedTimestamps(listing: unknown): FeedTimestamps | null {
  if (!listing || typeof listing !== "object") return null;
  const row = listing as Record<string, unknown>;
  const out: FeedTimestamps = {};
  const put = (name: string, value: unknown) => {
    const text = stringOrNull(value);
    if (text) out[name] = text;
  };
  put("updatedOn", row.updatedOn);
  const timestamps = row.timestamps;
  if (timestamps && typeof timestamps === "object") {
    const t = timestamps as Record<string, unknown>;
    put("listingUpdated", t.listingUpdated);
    put("idxUpdated", t.idxUpdated);
    put("repliersUpdatedOn", t.repliersUpdatedOn);
  }
  const raw = row.raw;
  if (raw && typeof raw === "object") {
    const r = raw as Record<string, unknown>;
    put("ModificationTimestamp", r.ModificationTimestamp);
    put("OriginatingSystemModificationTimestamp", r.OriginatingSystemModificationTimestamp);
    put("StatusChangeTimestamp", r.StatusChangeTimestamp);
    for (const [key, value] of Object.entries(r)) {
      if (!/open.?house/i.test(key) || typeof value !== "string") continue;
      const text = stringOrNull(value);
      if (text) out[`raw.${key}`] = text;
    }
  }
  return Object.keys(out).length ? out : null;
}

export type OpenHouseFieldState = "missing" | "empty" | "present" | "invalid";

export function openHouseFieldState(value: unknown): OpenHouseFieldState {
  if (value == null) return "missing";
  if (!Array.isArray(value)) return "invalid";
  return value.length === 0 ? "empty" : "present";
}

function rawOpenHouseGroups(listing: unknown): { source: string; entries: OpenHouseSnapshot[] }[] {
  if (!listing || typeof listing !== "object") return [];
  const raw = (listing as { raw?: unknown }).raw;
  if (!raw || typeof raw !== "object") return [];
  const groups: { source: string; entries: OpenHouseSnapshot[] }[] = [];
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/open.?house/i.test(key) || !Array.isArray(value)) continue;
    groups.push({ source: `raw.${key}`, entries: value.map(summarizeOpenHouseEntry) });
  }
  return groups;
}

export type ListingOpenHouseReport = {
  open_house_field: OpenHouseFieldState;
  feed_timestamps: FeedTimestamps | null;
  open_houses: OpenHouseSnapshot[];
  raw_open_houses?: { source: string; entries: OpenHouseSnapshot[] }[];
};

/** Raw open-house entries off one listing record, plus the parent feed clocks. */
export function describeListingOpenHouses(listing: unknown): ListingOpenHouseReport {
  const openHouse =
    listing && typeof listing === "object" ? (listing as { openHouse?: unknown }).openHouse : undefined;
  const rawGroups = rawOpenHouseGroups(listing);
  return {
    open_house_field: openHouseFieldState(openHouse),
    feed_timestamps: extractFeedTimestamps(listing),
    open_houses: Array.isArray(openHouse) ? openHouse.map(summarizeOpenHouseEntry) : [],
    ...(rawGroups.length ? { raw_open_houses: rawGroups } : {}),
  };
}

function windowOf(oh: OpenHouseEntry): { start: number; end: number } | null {
  let start = parseOpenHouseTime(oh.startTime);
  const date = typeof oh.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(oh.date) ? oh.date : null;
  if (date && !Number.isNaN(start) && pacificDateString(start) !== date) start = NaN;
  let end = parseOpenHouseTime(oh.endTime);
  const hasEnd = !Number.isNaN(end);
  if (!hasEnd) {
    const day = (oh.date || oh.startTime || "").slice(0, 10);
    end = parseOpenHouseTime(day ? `${day}T23:59:59` : null);
  } else if (!Number.isNaN(start)) {
    end = correctOpenHouseEnd(start, end, date);
  }
  if (Number.isNaN(end)) return null;
  return { start, end };
}

/**
 * Why the page keeps or drops each feed entry. Matches `getUpcomingOpenHouses`
 * (a null status is not cancelled and stays up until the end time).
 */
export function explainOpenHouseDecisions(
  openHouses: readonly unknown[] | null | undefined,
  now: number
): OpenHouseDecision[] {
  const seen = new Set<string>();
  const decisions: OpenHouseDecision[] = [];
  for (const raw of openHouses ?? []) {
    const snap = summarizeOpenHouseEntry(raw);
    if (!raw || typeof raw !== "object") {
      decisions.push({ ...snap, decision: "dropped_invalid" });
      continue;
    }
    const entry = raw as OpenHouseEntry;
    if (CANCELLED.test(entry.status ?? "")) {
      decisions.push({ ...snap, decision: "dropped_cancelled" });
      continue;
    }
    const window = windowOf(entry);
    if (!window || window.end <= now) {
      decisions.push({ ...snap, decision: window ? "dropped_ended" : "dropped_invalid" });
      continue;
    }
    const key = `${window.start}|${window.end}|${entry.type}`;
    if (seen.has(key)) {
      decisions.push({ ...snap, decision: "dropped_duplicate" });
      continue;
    }
    seen.add(key);
    decisions.push({ ...snap, decision: "shown" });
  }
  return decisions;
}

export type FetchCacheDescription = {
  layer: "next_data_cache";
  revalidate_seconds: number;
  /** hit = fresh cache entry, stale = cached body while revalidating, miss = origin. */
  status: "hit" | "stale" | "miss" | "unknown";
  served: "data_cache" | "origin" | "unknown";
  /**
   * `response_header` when a cache header was present.
   * `response_shape` when it was not: Next 16 rebuilds a data-cache hit with
   * `new Response` and leaves statusText empty; an origin response keeps the
   * HTTP status text (for example "OK").
   */
  source: "response_header" | "response_shape";
  status_text: string;
  header: string | null;
  etag: string | null;
  last_modified: string | null;
  age: string | null;
  cache_control: string | null;
  origin_date: string | null;
  origin_date_age_seconds: number | null;
  extra?: Record<string, string>;
};

function cacheHeaderValue(headers: Headers): { name: string; value: string } | null {
  for (const name of CACHE_HEADER_NAMES) {
    const value = headers.get(name);
    if (value) return { name, value: clip(value, 80) };
  }
  return null;
}

function classifyCacheHeader(value: string): Pick<FetchCacheDescription, "status" | "served"> | null {
  switch (value.trim().toUpperCase()) {
    case "HIT":
      return { status: "hit", served: "data_cache" };
    case "STALE":
    case "UPDATING":
      return { status: "stale", served: "data_cache" };
    case "MISS":
    case "EXPIRED":
    case "REVALIDATED":
    case "BYPASS":
    case "DYNAMIC":
      return { status: "miss", served: "origin" };
    default:
      return null;
  }
}

/** Cache status, ETag, and Last-Modified from one Repliers response. */
export function describeFetchCache(res: Response, now = Date.now(), revalidateSeconds = 300): FetchCacheDescription {
  const extra: Record<string, string> = {};
  res.headers.forEach((value, key) => {
    const name = key.toLowerCase();
    if (SENSITIVE_HEADER.test(name)) return;
    const named =
      name === "etag" ||
      name === "last-modified" ||
      name === "age" ||
      name === "cache-control" ||
      name === "date" ||
      CACHE_HEADER_NAMES.includes(name);
    if (!named && !name.includes("cache") && !name.includes("etag")) return;
    if (named) return;
    extra[name] = clip(value);
  });

  const etag = res.headers.get("etag");
  const lastModified = res.headers.get("last-modified");
  const originDate = res.headers.get("date");
  const originMs = originDate ? Date.parse(originDate) : NaN;
  const marked = cacheHeaderValue(res.headers);
  const fromHeader = marked ? classifyCacheHeader(marked.value) : null;
  const statusText = res.statusText ?? "";
  const inferred = statusText === ""
    ? { status: "hit" as const, served: "data_cache" as const }
    : { status: "miss" as const, served: "origin" as const };
  const classified = fromHeader ?? (marked
    ? { status: "unknown" as const, served: "unknown" as const }
    : inferred);

  return {
    layer: "next_data_cache",
    revalidate_seconds: revalidateSeconds,
    ...classified,
    source: marked ? "response_header" : "response_shape",
    status_text: clip(statusText, 40),
    header: marked ? `${marked.name}: ${marked.value}` : null,
    etag: etag ? clip(etag) : null,
    last_modified: lastModified ? clip(lastModified) : null,
    age: res.headers.get("age"),
    cache_control: res.headers.get("cache-control") ? clip(res.headers.get("cache-control") ?? "") : null,
    origin_date: originDate ? clip(originDate) : null,
    origin_date_age_seconds: Number.isFinite(originMs) ? Math.max(0, Math.round((now - originMs) / 1000)) : null,
    ...(Object.keys(extra).length ? { extra } : {}),
  };
}

export function logOpenHouse(record: Record<string, unknown>) {
  try {
    console.info(`[open-house] ${JSON.stringify(record)}`);
  } catch {
    // Diagnostics must not affect the page.
  }
}

/** Collapse identical server lines for a minute. A changed body or cache status emits immediately. */
export function takeFetchLogSlot(key: string, signature: string, now = Date.now()) {
  const slot = fetchLogSlots.get(key);
  if (slot && slot.signature === signature && now - slot.at < FETCH_LOG_REPEAT_MS) {
    slot.suppressed += 1;
    return { emit: false, suppressed_repeats: slot.suppressed };
  }
  const suppressed_repeats = slot && slot.signature === signature ? slot.suppressed : 0;
  if (fetchLogSlots.size >= FETCH_LOG_MAX_SLOTS) fetchLogSlots.clear();
  fetchLogSlots.set(key, { at: now, signature, suppressed: 0 });
  return { emit: true, suppressed_repeats };
}

export function resetOpenHouseFetchLogSlots() {
  fetchLogSlots.clear();
}

export function buildOpenHouseConsumptionRecord(args: {
  surface: OpenHouseSurface;
  renderedAtMs: number;
  now: number;
  observedAtMs: number;
  listings: readonly ConsumptionListing[];
}): Record<string, unknown> {
  const renderedAt = Number.isFinite(args.renderedAtMs) ? new Date(args.renderedAtMs).toISOString() : null;
  const payloadAge = Number.isFinite(args.renderedAtMs) ? Math.max(0, args.observedAtMs - args.renderedAtMs) : null;
  const rows = args.listings.map((listing) => {
    const open_houses = explainOpenHouseDecisions(listing.openHouses, args.now);
    return {
      mls: listing.mlsNumber,
      showing: open_houses.some((oh) => oh.decision === "shown"),
      feed_timestamps: listing.feedTimestamps ?? null,
      open_houses,
    };
  });
  const base = {
    event: "open_house_consume",
    layer: "browser",
    surface: args.surface,
    network_fetch: false,
    served_by: "page_payload",
    recheck: "minute_clock",
    rendered_at: renderedAt,
    payload_age_ms: payloadAge,
    clock_minute: new Date(args.now).toISOString(),
  };
  if (args.surface === "listing") {
    const one = rows[0];
    return {
      ...base,
      mls: one?.mls ?? null,
      showing: one?.showing ?? false,
      feed_timestamps: one?.feed_timestamps ?? null,
      open_houses: one?.open_houses ?? [],
    };
  }
  return {
    ...base,
    showing_mls: rows.filter((row) => row.showing).map((row) => row.mls),
    listings: rows.map(({ mls, showing, open_houses }) => ({ mls, showing, open_houses })),
  };
}
