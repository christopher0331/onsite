import { NextRequest, NextResponse } from "next/server";
import { enrichListingsResponse, repliersListingsUrl } from "@/lib/repliers-enrich";
import { formatStreetAddress } from "@/lib/format-address";
import { getBathroomCount } from "@/lib/format-bathrooms";
import {
  getActiveFallbackListings,
  matchesFallbackSuggestQuery,
  normalizeMlsKey,
} from "@/lib/fallback-listings";
import {
  ADDRESS_SEARCH_FIELDS,
  includeAddressHistoryStatuses,
  rankAddressMatch,
  resolveLocationQuery,
  type AddressPlan,
} from "@/lib/address-search";

// Address/city autocomplete backed by the live Repliers/MLS feed. Powers the
// homepage hero "search by address" box: as the user types we query the MLS for
// matching for-sale listings, then surface individual addresses (which deep-link
// to the property page) plus the distinct cities those listings sit in.

const CDN = "https://cdn.repliers.io/";

type RepliersAddress = {
  streetNumber?: string;
  streetName?: string;
  streetSuffix?: string;
  streetDirection?: string;
  streetDirectionPrefix?: string | null;
  unitNumber?: string | null;
  city?: string;
  state?: string;
  zip?: string;
  neighborhood?: string;
};

type RepliersListing = {
  mlsNumber?: string;
  listPrice?: number | null;
  standardStatus?: string | null;
  address?: RepliersAddress | null;
  details?: {
    numBedrooms?: number | null;
    numBathrooms?: number | null;
    numBathroomsHalf?: number | null;
    sqft?: number | null;
    propertyType?: string | null;
  } | null;
  raw?: Record<string, unknown> | null;
  images?: string[] | null;
  permissions?: { displayAddressOnInternet?: string } | null;
};

type AddressSuggestion = {
  type: "address";
  mlsNumber: string;
  label: string;
  sublabel: string;
  price: number | null;
  beds: number | null;
  baths: number | null;
  image: string | null;
};

type CitySuggestion = {
  type: "city";
  city: string;
  state: string;
  label: string;
  sublabel: string;
};

type Suggestion = AddressSuggestion | CitySuggestion;

function formatStreet(a: RepliersAddress | null | undefined): string {
  return formatStreetAddress(a);
}

function formatCityLine(a: RepliersAddress | null | undefined): string {
  if (!a) return "";
  return [a.city, a.state, a.zip].filter(Boolean).join(", ");
}

function firstImage(images: string[] | null | undefined): string | null {
  if (!images?.length) return null;
  const path = images[0];
  if (path.startsWith("/") && !path.startsWith("//")) return path;
  return path.startsWith("http") ? path : CDN + path;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  // Full spelled-out addresses ("Avenue Court East, … Washington 98391") run
  // past 60 characters. Cap well above a normal street line; the request is
  // still one debounced call, not a request per keystroke.
  const q = (searchParams.get("q") || "").trim().slice(0, 180);
  const state = (searchParams.get("state") || "WA").trim();

  // Require at least 2 characters before hitting the MLS — single keystrokes
  // are too broad to produce useful address matches.
  if (q.length < 2) {
    return NextResponse.json({ suggestions: [] as Suggestion[] });
  }

  const plan = resolveLocationQuery(q);
  if (plan.kind === "empty") {
    return NextResponse.json({ suggestions: [] as Suggestion[] });
  }

  const params = new URLSearchParams({ resultsPerPage: "12", pageNum: "1" });
  // For-sale inventory only (matches the site's default "Active" status tab),
  // unless the user typed a house number — then pending, sold, and the other
  // statuses that still have a listing page are included.
  params.append("standardStatus", "Active");
  params.append("standardStatus", "Active Under Contract");
  if (state) params.set("state", state);

  let addressPlan: AddressPlan | null = null;
  if (plan.kind === "address") {
    addressPlan = plan;
    params.set("resultsPerPage", "24");
    params.set("search", plan.streetSearch);
    params.set("searchFields", ADDRESS_SEARCH_FIELDS);
    if (plan.city) params.set("city", plan.city);
    if (plan.zip) params.set("zip", plan.zip);
    if (plan.state) params.set("state", plan.state);
    if (plan.streetNumber) includeAddressHistoryStatuses(params);
  } else if (plan.kind === "zip") {
    // Same keyword search as before for a bare ZIP.
    params.set(
      "searchFields",
      "address.streetNumber,address.streetName,address.streetSuffix,address.city,address.zip"
    );
    params.set("search", plan.zip);
  } else {
    // City / neighborhood text. State and ZIP are not part of the keyword
    // (a comma would make "WA" a required phrase and match nothing).
    params.set(
      "searchFields",
      "address.streetNumber,address.streetName,address.streetSuffix,address.city,address.neighborhood,address.zip"
    );
    params.set("search", plan.text);
    if (plan.zip) params.set("zip", plan.zip);
    if (plan.state) params.set("state", plan.state);
  }

  let listings: RepliersListing[] = [];
  try {
    const res = await fetch(repliersListingsUrl(`?${params.toString()}`), {
      headers: {
        "repliers-api-key": process.env.REPLIERS_API_KEY || "",
        "Content-Type": "application/json",
      },
      next: { revalidate: 120 },
    });
    if (res.ok) {
      // enrichListingsResponse drops MlgCanView=false / off-market rows and blanks
      // addresses the feed forbids displaying (InternetAddressDisplayYN=false).
      const data = enrichListingsResponse(await res.json()) as { listings?: RepliersListing[] };
      listings = Array.isArray(data.listings) ? data.listings : [];
    }
  } catch {
    // Network/parse failure — fall through and return whatever we have (likely
    // empty) so the dropdown simply shows no matches rather than erroring.
  }

  // Include any active fallback listings matching this autocomplete query
  // when Repliers has not yet synced them.
  const activeFallbacks = await getActiveFallbackListings(listings);
  const existingSuggestKeys = new Set(listings.map((l) => normalizeMlsKey(l.mlsNumber)));
  for (const fb of activeFallbacks) {
    if (
      !existingSuggestKeys.has(normalizeMlsKey(fb.mlsNumber)) &&
      matchesFallbackSuggestQuery(fb, q, state)
    ) {
      listings.unshift(fb as unknown as RepliersListing);
    }
  }

  if (addressPlan) {
    const planForRank = addressPlan;
    listings = listings
      .map((listing) => ({ listing, score: rankAddressMatch(listing, planForRank) }))
      .filter((row) => row.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((row) => row.listing);
  }

  const lower = (addressPlan?.streetSearch || (plan.kind === "place" ? plan.text : q)).toLowerCase();
  const startsAlpha = /^[a-z]/i.test(addressPlan ? addressPlan.streetSearch : q);

  // ── Address suggestions (deep-link to the property page) ──────────────────
  const seenMls = new Set<string>();
  const addressSuggestions: AddressSuggestion[] = [];
  for (const l of listings) {
    if (!l.mlsNumber || seenMls.has(l.mlsNumber)) continue;
    // Skip listings whose address is suppressed from the internet — we can't
    // present them as a typed-address match.
    if (l.permissions?.displayAddressOnInternet === "N") continue;
    const street = formatStreet(l.address);
    if (!street || /undisclosed/i.test(street)) continue;
    seenMls.add(l.mlsNumber);
    addressSuggestions.push({
      type: "address",
      mlsNumber: l.mlsNumber,
      label: street,
      sublabel: formatCityLine(l.address),
      price: typeof l.listPrice === "number" ? l.listPrice : null,
      beds: l.details?.numBedrooms ?? null,
      baths: getBathroomCount(l.details, l.raw),
      image: firstImage(l.images),
    });
    if (addressSuggestions.length >= 6) break;
  }

  // ── City suggestions (filter the listings page to that city) ──────────────
  const cityCounts = new Map<string, { city: string; state: string; count: number }>();
  for (const l of listings) {
    const city = l.address?.city?.trim();
    if (!city || !city.toLowerCase().includes(lower)) continue;
    const key = city.toLowerCase();
    const existing = cityCounts.get(key);
    if (existing) existing.count += 1;
    else cityCounts.set(key, { city, state: l.address?.state?.trim() || state, count: 1 });
  }
  const citySuggestions: CitySuggestion[] = Array.from(cityCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map(({ city, state: st, count }) => ({
      type: "city",
      city,
      state: st,
      label: city,
      sublabel: `${count}${count >= 12 ? "+" : ""} ${count === 1 ? "home" : "homes"} for sale`,
    }));

  // When the query reads like a place name, lead with the city matches; when it
  // starts with a number (street address / ZIP) lead with the addresses.
  const cityStartsWithQuery = citySuggestions.some((c) =>
    c.city.toLowerCase().startsWith(lower)
  );
  const suggestions: Suggestion[] =
    startsAlpha && cityStartsWithQuery
      ? [...citySuggestions, ...addressSuggestions]
      : [...addressSuggestions, ...citySuggestions];

  return NextResponse.json({ suggestions: suggestions.slice(0, 8) });
}
