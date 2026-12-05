// Server-side open-house fetch log. Writes `[open-house]` via console.info,
// which is the project logger (see `[bot-gate]`). Shows up in the server /
// Netlify function logs when this process actually ran the Repliers fetch.

import {
  describeFetchCache,
  describeListingOpenHouses,
  logOpenHouse,
  takeFetchLogSlot,
  type FeedTimestamps,
  type OpenHouseFieldState,
  type OpenHouseSnapshot,
  type OpenHouseSurface,
} from "@/lib/open-house-diagnostics";

const REPLIERS_REVALIDATE_SECONDS = 300;
const MAX_SEARCH_ROWS = 250;

export type ListingFetchAttempt = "detail" | "detail_variant" | "search" | "lookup";

function requestPath(url: string) {
  try {
    return new URL(url).pathname;
  } catch {
    return "";
  }
}

function emit(key: string, signature: unknown, record: Record<string, unknown>) {
  const slot = takeFetchLogSlot(key, JSON.stringify(signature));
  if (!slot.emit) return;
  logOpenHouse({ ...record, suppressed_repeats: slot.suppressed_repeats });
}

function cacheFields(res: Response | null, durationMs: number) {
  if (!res) return { duration_ms: durationMs, fetch_cache: null as ReturnType<typeof describeFetchCache> | null };
  return {
    duration_ms: durationMs,
    fetch_cache: describeFetchCache(res, Date.now(), REPLIERS_REVALIDATE_SECONDS),
  };
}

/** One listing-detail (or detail fallback) Repliers response. */
export function logListingOpenHouseFetch(args: {
  mls: string;
  attempt: ListingFetchAttempt;
  selected: boolean;
  url: string;
  durationMs: number;
  res: Response | null;
  body: unknown;
  errorName?: string | null;
}) {
  try {
    const described = args.body ? describeListingOpenHouses(args.body) : null;
    const timed = cacheFields(args.res, args.durationMs);
    const cache = timed.fetch_cache;
    const record: Record<string, unknown> = {
      event: "open_house_fetch",
      layer: "server",
      surface: "listing",
      mls: args.mls,
      attempt: args.attempt,
      selected: args.selected,
      path: requestPath(args.url),
      http_status: args.res?.status ?? null,
      ...timed,
      open_house_field: described?.open_house_field ?? null,
      feed_timestamps: described?.feed_timestamps ?? null,
      open_houses: described?.open_houses ?? null,
      ...(described?.raw_open_houses ? { raw_open_houses: described.raw_open_houses } : {}),
      ...(args.errorName ? { error_name: args.errorName } : {}),
    };
    emit(
      `listing:${args.mls}:${args.attempt}:${requestPath(args.url)}`,
      {
        http_status: record.http_status,
        error_name: args.errorName ?? null,
        selected: args.selected,
        cache_status: cache?.status ?? null,
        cache_served: cache?.served ?? null,
        etag: cache?.etag ?? null,
        last_modified: cache?.last_modified ?? null,
        origin_date: cache?.origin_date ?? null,
        open_house_field: record.open_house_field,
        feed_timestamps: record.feed_timestamps,
        open_houses: record.open_houses,
        raw_open_houses: described?.raw_open_houses ?? null,
      },
      record
    );
  } catch {
    // Diagnostics must not affect the lookup.
  }
}

type SearchRowLog = {
  mls: string;
  open_house_field: OpenHouseFieldState;
  feed_timestamps?: FeedTimestamps;
  open_houses: OpenHouseSnapshot[];
  raw_open_houses?: { source: string; entries: OpenHouseSnapshot[] }[];
};

function searchRows(listings: unknown): { rows: SearchRowLog[]; truncated: boolean } {
  if (!Array.isArray(listings)) return { rows: [], truncated: false };
  const rows: SearchRowLog[] = [];
  for (const listing of listings) {
    if (!listing || typeof listing !== "object") continue;
    const mls = typeof (listing as { mlsNumber?: unknown }).mlsNumber === "string"
      ? (listing as { mlsNumber: string }).mlsNumber
      : "";
    const described = describeListingOpenHouses(listing);
    const row: SearchRowLog = {
      mls,
      open_house_field: described.open_house_field,
      open_houses: described.open_houses,
      ...(described.feed_timestamps ? { feed_timestamps: described.feed_timestamps } : {}),
      ...(described.raw_open_houses ? { raw_open_houses: described.raw_open_houses } : {}),
    };
    rows.push(row);
  }
  return { rows: rows.slice(0, MAX_SEARCH_ROWS), truncated: rows.length > MAX_SEARCH_ROWS };
}

/** One page of the open-house search used by /open-houses and the homepage. */
export function logOpenHouseSearchFetch(args: {
  surface: Exclude<OpenHouseSurface, "listing">;
  scope: string;
  page: number;
  url: string;
  durationMs: number;
  res: Response | null;
  listings: unknown;
  errorName?: string | null;
}) {
  try {
    const { rows, truncated } = searchRows(args.listings);
    const timed = cacheFields(args.res, args.durationMs);
    const cache = timed.fetch_cache;
    const record: Record<string, unknown> = {
      event: "open_house_fetch",
      layer: "server",
      surface: args.surface,
      scope: args.scope,
      page: args.page,
      path: requestPath(args.url),
      http_status: args.res?.status ?? null,
      ...timed,
      row_count: Array.isArray(args.listings) ? args.listings.length : 0,
      ...(truncated ? { truncated: true } : {}),
      rows,
      ...(args.errorName ? { error_name: args.errorName } : {}),
    };
    emit(
      `search:${args.surface}:${args.scope}:${args.page}`,
      {
        http_status: record.http_status,
        error_name: args.errorName ?? null,
        cache_status: cache?.status ?? null,
        cache_served: cache?.served ?? null,
        etag: cache?.etag ?? null,
        last_modified: cache?.last_modified ?? null,
        origin_date: cache?.origin_date ?? null,
        rows: rows.map((row) => ({
          mls: row.mls,
          open_house_field: row.open_house_field,
          feed_timestamps: row.feed_timestamps ?? null,
          open_houses: row.open_houses,
        })),
      },
      record
    );
  } catch {
    // Diagnostics must not affect the search.
  }
}

/** MLS numbers actually handed to the page after the upcoming-open-house filter. */
export function logOpenHousePayload(surface: Exclude<OpenHouseSurface, "listing">, mls: string[], asOfMs: number) {
  try {
    emit(
      `payload:${surface}`,
      mls,
      {
        event: "open_house_payload",
        layer: "server",
        surface,
        as_of: new Date(asOfMs).toISOString(),
        mls,
      }
    );
  } catch {
    // Diagnostics must not affect the page.
  }
}
