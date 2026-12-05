import { cache } from "react";
import { applyEastPierceCityFilters } from "@/lib/listing-index-policy";
import { dedupeOpenHouseListings, selectHomepageOpenHouses } from "@/lib/homepage-open-houses";
import { ONSITE_BROKERAGE_NAME, ONSITE_LEAD_AGENTS } from "@/lib/onsite-listings";
import { enrichListingsResponse, repliersListingsUrl, type RepliersRaw } from "@/lib/repliers-enrich";
import { repliersImageUrl } from "@/lib/repliers-images";
import { formatStreetAddress } from "@/lib/format-address";
import { formatBathroomCount } from "@/lib/format-bathrooms";
import { logOpenHousePayload, logOpenHouseSearchFetch } from "@/lib/open-house-fetch-log";
import {
  getUpcomingOpenHouses,
  openHouseSortKey,
  pacificDateString,
  type OpenHouseEntry,
  type UpcomingOpenHouse,
} from "@/lib/open-house";

// Same cache window as the rest of the Repliers listing data (listing-fetch.ts).
const REPLIERS_REVALIDATE = 300;
const RESULTS_PER_QUERY = 100;
const MAX_PAGES = 3;
// Only look a week ahead — the section is sorted soonest first anyway.
const LOOKAHEAD_DAYS = 7;

/** Slim, serializable listing shape for the homepage open house cards. */
export type OpenHouseListing = {
  mlsNumber: string;
  listPrice: number | null;
  street: string;
  cityLine: string;
  state: string | null;
  beds: number | null;
  baths: string | null;
  sqft: number | null;
  image: string | null;
  brokerageName: string | null;
  city: string;
  /** Timber brokerage or an OnSite lead-agent listing. */
  isOnsite: boolean;
  /**
   * Perpetual builder model home (see the homepage sort in
   * getUpcomingOpenHouseListings). OnSite listings are never flagged.
   */
  isModelHome: boolean;
  openHouses: OpenHouseEntry[];
};

type RepliersOpenHouseRow = {
  mlsNumber?: string;
  listPrice?: number | string | null;
  address?: {
    streetNumber?: string;
    streetName?: string;
    streetSuffix?: string;
    streetDirection?: string;
    streetDirectionPrefix?: string;
    unitNumber?: string | null;
    city?: string;
    state?: string;
    zip?: string;
  } | null;
  details?: {
    numBedrooms?: number | null;
    numBathrooms?: number | null;
    numBathroomsHalf?: number | null;
    sqft?: number | string | null;
    propertyType?: string | null;
    style?: string | null;
  } | null;
  images?: string[] | null;
  permissions?: { displayAddressOnInternet?: string } | null;
  office?: { brokerageName?: string | null } | null;
  /** Already requested on the shared Repliers search fields. */
  listDate?: string | null;
  raw?: RepliersRaw;
  openHouse?: OpenHouseEntry[] | null;
};

function num(v: unknown): number | null {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : null;
}

function detailText(v: unknown): string | null {
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

function parseListDate(value: unknown): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/** Photos already on the search row. Does not request another image payload. */
function countPhotos(images: string[] | null | undefined) {
  if (!Array.isArray(images)) return 0;
  let n = 0;
  for (const img of images) {
    if (typeof img === "string" && img.trim()) n += 1;
  }
  return n;
}

/** Repliers search URL that also returns the `openHouse` array. */
function openHouseSearchUrl(params: URLSearchParams) {
  const u = new URL(repliersListingsUrl(`?${params.toString()}`));
  u.searchParams.set("fields", `${u.searchParams.get("fields")},openHouse`);
  return u.toString();
}

type OpenHouseFetchSurface = "homepage" | "open_houses";

async function fetchPage(
  params: URLSearchParams,
  pageNum: number,
  scope: string,
  surface: OpenHouseFetchSurface
) {
  const pageParams = new URLSearchParams(params);
  pageParams.set("pageNum", String(pageNum));
  const url = openHouseSearchUrl(pageParams);
  const started = Date.now();
  let res: Response;
  try {
    res = await fetch(url, {
      headers: {
        "repliers-api-key": process.env.REPLIERS_API_KEY || "",
        "Content-Type": "application/json",
      },
      next: { revalidate: REPLIERS_REVALIDATE },
    });
  } catch (error) {
    logOpenHouseSearchFetch({
      surface,
      scope,
      page: pageNum,
      url,
      durationMs: Date.now() - started,
      res: null,
      listings: null,
      errorName: error instanceof Error ? error.name : "Error",
    });
    throw error;
  }
  const durationMs = Date.now() - started;
  if (!res.ok) {
    logOpenHouseSearchFetch({ surface, scope, page: pageNum, url, durationMs, res, listings: null });
    return null;
  }
  let json: { count?: number; listings?: RepliersOpenHouseRow[] };
  try {
    json = await res.json();
  } catch (error) {
    logOpenHouseSearchFetch({
      surface,
      scope,
      page: pageNum,
      url,
      durationMs,
      res,
      listings: null,
      errorName: error instanceof Error ? error.name : "Error",
    });
    throw error;
  }
  logOpenHouseSearchFetch({
    surface,
    scope,
    page: pageNum,
    url,
    durationMs,
    res,
    listings: Array.isArray(json?.listings) ? json.listings : [],
  });
  return enrichListingsResponse(json) as {
    count?: number;
    listings?: RepliersOpenHouseRow[];
  };
}

async function fetchRows(
  params: URLSearchParams,
  scope: string,
  surface: OpenHouseFetchSurface
): Promise<RepliersOpenHouseRow[]> {
  try {
    const first = await fetchPage(params, 1, scope, surface);
    if (!first) return [];
    const rows = Array.isArray(first.listings) ? [...first.listings] : [];
    const total = typeof first.count === "number" ? first.count : rows.length;
    const pages = Math.min(MAX_PAGES, Math.ceil(total / RESULTS_PER_QUERY));
    for (let pageNum = 2; pageNum <= pages; pageNum++) {
      const next = await fetchPage(params, pageNum, scope, surface);
      if (!next?.listings?.length) break;
      rows.push(...next.listings);
    }
    return rows;
  } catch {
    return [];
  }
}

function toCard(row: RepliersOpenHouseRow): OpenHouseListing | null {
  if (!row.mlsNumber) return null;
  // Visitors need an address to attend; skip listings that withhold it.
  if (row.permissions?.displayAddressOnInternet === "N") return null;
  const a = row.address ?? {};
  const street = formatStreetAddress(a);
  if (!street) return null;
  const det = row.details ?? {};
  return {
    mlsNumber: row.mlsNumber,
    listPrice: num(row.listPrice),
    street,
    cityLine: [a.city, a.state, a.zip].filter(Boolean).join(", "),
    state: a.state ?? null,
    beds: num(det.numBedrooms),
    baths: formatBathroomCount(det, row.raw) || null,
    sqft: num(det.sqft),
    image: repliersImageUrl(row.images?.[0], "medium"),
    brokerageName: row.office?.brokerageName?.trim() || null,
    city: (a.city ?? "").trim(),
    isOnsite: false,
    isModelHome: false,
    openHouses: (row.openHouse ?? []).map((oh) => ({
      date: oh.date ?? null,
      startTime: oh.startTime ?? null,
      endTime: oh.endTime ?? null,
      type: oh.type ?? null,
      status: oh.status ?? null,
    })),
  };
}

function brokerageIsOnsite(name: string | null) {
  const n = (name ?? "").toLowerCase();
  if (!n) return false;
  return n.includes(ONSITE_BROKERAGE_NAME.toLowerCase()) || n.includes("onsite");
}

/**
 * A listing is a perpetual builder model home when it is not OnSite and either
 * the open-house type mentions model/builder or it has opens on 4+ distinct
 * Pacific days in the lookahead (the daily model-center pattern). The homepage
 * caps these at one. The /open-houses directory uses the same flag but does
 * not apply the cap — it only sorts model homes last.
 */
const MODEL_DAY_THRESHOLD = 4;
const HOMEPAGE_MODEL_CAP = 1;

function isPerpetualModelHome(
  card: OpenHouseListing,
  upcoming: UpcomingOpenHouse<OpenHouseEntry>[]
) {
  if (card.isOnsite) return false;
  if (upcoming.some((oh) => /model|builder/i.test(oh.type ?? ""))) return true;
  const days = new Set(
    upcoming
      .map((oh) => pacificDateString(openHouseSortKey(oh)))
      .filter((day) => day.length > 0)
  );
  return days.size >= MODEL_DAY_THRESHOLD;
}

export type OpenHouseListMode = "homepage" | "directory";

/**
 * Active listings with an open house that is upcoming or happening now.
 * Scope matches the site's listing index policy: East Pierce cities plus
 * OnSite's own listings (Timber Real Estate brokerage and lead agents)
 * wherever they are. Data comes from Repliers (NWMLS via MLS Grid) using
 * the existing REPLIERS_API_KEY — returns [] when the key is missing or the
 * API fails, so callers can simply hide the section. `asOfMs` is the instant
 * the upcoming/past cut was made (pass it on as the render time).
 *
 * Both modes collapse relists that share a normalized street, city, and zip
 * (one card, newer list date, then higher MLS number) and keep a single card
 * per listing, using that listing's soonest upcoming session. That dedupe
 * uses fields already on the search rows. It does not add a Repliers request.
 *
 * `homepage` then curates the set (price floor, photo count, house type,
 * nicest first, model-home cap, then fallback). `directory` sorts model homes
 * last, then soonest, with no cap other than `limit` and no price or photo filter.
 */
export const getUpcomingOpenHouseListings = cache(
  async (
    limit = 8,
    mode: OpenHouseListMode = "homepage"
  ): Promise<{ listings: OpenHouseListing[]; asOfMs: number }> => {
    const nowMs = Date.now();
    if (!process.env.REPLIERS_API_KEY) return { listings: [], asOfMs: nowMs };

    const base = new URLSearchParams({
      resultsPerPage: String(RESULTS_PER_QUERY),
      pageNum: "1",
      state: "WA",
      // Repliers matches on the open house's local date, so "today" in Pacific
      // keeps open houses later today (and ones in progress) in the result set.
      minOpenHouseDate: pacificDateString(nowMs),
      maxOpenHouseDate: pacificDateString(nowMs + LOOKAHEAD_DAYS * 86_400_000),
      sortBy: "updatedOnDesc",
    });
    base.append("standardStatus", "Active");
    base.append("standardStatus", "Active Under Contract");

    const eastPierce = new URLSearchParams(base);
    applyEastPierceCityFilters(eastPierce);

    const brokerage = new URLSearchParams(base);
    brokerage.set("office.brokerageName", ONSITE_BROKERAGE_NAME);

    const agents = new URLSearchParams(base);
    const agentIds = ONSITE_LEAD_AGENTS.flatMap((a) => a.boardAgentIds ?? []);
    for (const id of agentIds) agents.append("boardAgentId", id);

    const surface: OpenHouseFetchSurface = mode === "directory" ? "open_houses" : "homepage";
    const results = await Promise.all([
      fetchRows(eastPierce, "east_pierce", surface),
      fetchRows(brokerage, "brokerage", surface),
      agentIds.length ? fetchRows(agents, "lead_agents", surface) : Promise.resolve([]),
    ]);

    const buckets: { rows: RepliersOpenHouseRow[]; onsite: boolean }[] = [
      { rows: results[0] ?? [], onsite: false },
      { rows: results[1] ?? [], onsite: true },
      { rows: results[2] ?? [], onsite: true },
    ];

    const byMls = new Map<
      string,
      {
        card: OpenHouseListing;
        next: number;
        photoCount: number;
        propertyType: string | null;
        style: string | null;
        zip: string;
        listDateMs: number | null;
      }
    >();
    for (const bucket of buckets) {
      for (const row of bucket.rows) {
        if (!row?.mlsNumber) continue;
        const existing = byMls.get(row.mlsNumber);
        if (existing) {
          if (bucket.onsite || brokerageIsOnsite(existing.card.brokerageName)) {
            existing.card.isOnsite = true;
            existing.card.isModelHome = false;
          }
          continue;
        }
        const card = toCard(row);
        if (!card) continue;
        const upcoming = getUpcomingOpenHouses(card.openHouses, nowMs);
        if (upcoming.length === 0) continue;
        card.isOnsite = bucket.onsite || brokerageIsOnsite(card.brokerageName);
        card.isModelHome = isPerpetualModelHome(card, upcoming);
        byMls.set(card.mlsNumber, {
          card,
          // Soonest session. Later sessions stay on the card for "+N more"
          // but do not become a second homepage or directory card.
          next: openHouseSortKey(upcoming[0]),
          photoCount: countPhotos(row.images),
          propertyType: detailText(row.details?.propertyType),
          style: detailText(row.details?.style),
          zip: (row.address?.zip ?? "").trim(),
          listDateMs: parseListDate(row.listDate),
        });
      }
    }

    const ranked = dedupeOpenHouseListings(
      Array.from(byMls.values()).map((entry) => ({
        ...entry,
        mlsNumber: entry.card.mlsNumber,
        street: entry.card.street,
        city: entry.card.city,
        nextOpenMs: entry.next,
      }))
    );
    const picked =
      mode === "homepage"
        ? selectHomepageOpenHouses(
            ranked.map((entry) => ({
              listPrice: entry.card.listPrice,
              sqft: entry.card.sqft,
              photoCount: entry.photoCount,
              propertyType: entry.propertyType,
              style: entry.style,
              isModelHome: entry.card.isModelHome,
              entry,
            })),
            limit,
            HOMEPAGE_MODEL_CAP
          ).map((row) => row.entry)
        : ranked
            .sort((a, b) => {
              const rank = (entry: typeof a) => (entry.card.isModelHome ? 1 : 0) * 1e15 + entry.next;
              return rank(a) - rank(b);
            })
            .slice(0, limit);

    const listings = picked.map((entry) => entry.card);
    logOpenHousePayload(surface, listings.map((listing) => listing.mlsNumber), nowMs);
    return { listings, asOfMs: nowMs };
  }
);
