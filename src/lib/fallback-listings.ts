/**
 * Temporary fallback listing data for OnSite's own NWMLS listings while
 * Repliers' NWMLS feed is stalled.
 *
 * Auto-handoff rule: every caller checks Repliers first (and deduplicates by
 * normalized MLS number). The moment Repliers syncs and returns NWM2610058,
 * Repliers' live record automatically takes over everywhere — detail page,
 * API routes, search/browse, map, suggest, and /our-listings.
 */

import type { Listing } from "@/app/listings/[mlsNumber]/ListingDetailView";
import { getBathroomCount } from "@/lib/format-bathrooms";
import { FEATURE_GROUPS, matchFeaturesInText } from "@/lib/listing-search-terms";
import {
  FEATURE_LABEL_TO_GROUP,
  NATIVE_FEATURE_LABELS,
  PROPERTY_TYPE_MAP,
  STYLE_MAP,
  validPositiveInt,
} from "@/lib/listings-api-params";
import {
  ONSITE_BROKERAGE_NAME,
  ONSITE_LEAD_AGENTS,
  listingMatchesAgent,
  type OnsiteListingScope,
} from "@/lib/onsite-listings";
import { enrichListing, repliersListingsUrl } from "@/lib/repliers-enrich";

export type FallbackListing = Omit<Listing, "raw"> & {
  isFallback: true;
  raw: Record<string, unknown>;
  agents: Array<{
    name: string;
    phones: string[];
    boardAgentId?: string;
    brokerage: { name: string };
  }>;
};

const NWM2610058_IMAGES: string[] = Array.from(
  { length: 36 },
  (_, idx) => `/listings/NWM2610058/${String(idx + 1).padStart(2, "0")}.jpg`
);

/**
 * Verified NWMLS #2610058 record (5305 35th St E Unit 18-2, Fife, WA 98424).
 * Listing brokerage: Timber Real Estate (O-SEWA-10081).
 * Listing agents: André Bohall (NWM109253), Cindie Bohall (NWM155267).
 */
const RAW_FALLBACK_LISTINGS: FallbackListing[] = [
  {
    isFallback: true,
    mlsNumber: "NWM2610058",
    status: "A",
    lastStatus: "New",
    standardStatus: "Active",
    type: "Sale",
    listPrice: 350000,
    soldPrice: null,
    originalPrice: 350000,
    listDate: "2026-12-18T21:08:59Z",
    soldDate: null,
    daysOnMarket: 0,
    simpleDaysOnMarket: 0,
    address: {
      streetNumber: "5305",
      streetName: "35th",
      streetSuffix: "St",
      streetDirection: "E",
      unitNumber: "18-2",
      city: "Fife",
      state: "WA",
      zip: "98424",
      neighborhood: "Stonebrook At Fife",
      area: "Pierce",
    },
    map: {
      latitude: 47.226102,
      longitude: -122.358384,
    },
    permissions: {
      displayAddressOnInternet: "Y",
    },
    details: {
      numBedrooms: 3,
      numBedroomsPlus: null,
      numBathrooms: 2,
      numBathroomsHalf: 1,
      numFireplaces: "0",
      numParkingSpaces: 1,
      sqft: 1104,
      propertyType: "Condominium",
      description:
        "Gated Fife townhouse-style condo with a private balcony off the living room! Pass through the gated entry to this 2007 build on three levels. The entry level has a covered front porch, a foyer, the attached garage with a storage closet, and a large family room, or a 3rd bedroom, right beside it. Head up to the main level, where the living room opens to the balcony, the kitchen offers an eating space and breakfast bar, and the dining area sits close by. A powder room is on this level too. Laminate flooring runs through the main living areas. Upstairs, carpet leads to the primary suite with its own bath and walk-in closet, plus a second room and another full bath. Gas forced-air heat and insulated windows round out the systems. The community offers a playground, an athletic court, a picnic area and open green space. HOA dues cover common area maintenance, lawn service, snow removal and road maintenance. Come take a look.",
      style: "Townhouse",
      yearBuilt: "2007",
      garage: "Individual Garage",
      numGarageSpaces: 1,
      viewType: null,
      heating: "Forced Air",
      airConditioning: null,
      sewer: null,
      waterSource: null,
      HOAFee: "$230/mo",
      zoningDescription: null,
      waterfront: null,
      virtualTourUrl:
        "https://www.zillow.com/view-imx/f435c9c2-e12d-4b3c-97f1-45ed07869663?initialViewType=pano",
      flooringType: "Laminate, Vinyl",
      foundationType: null,
      roofMaterial: "Composition",
      swimmingPool: null,
      extras: "Dishwasher, Disposal, Dryer, Microwave, Refrigerator, Washer",
      landscapeFeatures: "Alley, Open Space, Sidewalk",
      basement1: null,
      basement2: null,
      furnished: null,
      elevator: null,
      energuideRating: null,
      livingAreaMeasurement: "Square Feet",
    },
    lot: {
      acres: 0.0773,
      squareFeet: 3368,
      features: "Alley, Open Space, Sidewalk",
      size: "3,368 sq ft",
      dimensions: null,
      source: null,
      measurement: "Square Feet",
    },
    taxes: {
      annualAmount: 3320.29,
      assessmentYear: "2026",
    },
    nearby: {
      amenities: [
        "Athletic Court",
        "Gated",
        "Playground",
        "Picnic Area",
        "Open Green Space",
        "High Speed Internet Available",
      ],
    },
    openHouse: [],
    agents: [
      {
        name: "André Bohall",
        phones: ["(253) 441-9764"],
        boardAgentId: "NWM109253",
        brokerage: { name: "Timber Real Estate" },
      },
      {
        name: "Cindie Bohall",
        phones: ["(253) 799-0609"],
        boardAgentId: "NWM155267",
        brokerage: { name: "Timber Real Estate" },
      },
    ],
    buyerAgents: null,
    office: {
      brokerageName: "Timber Real Estate",
    },
    updatedOn: "2026-12-18T13:07:31Z",
    timestamps: {
      listingUpdated: "2026-12-18T13:07:31Z",
      idxUpdated: "2026-12-18T13:07:31Z",
      photosUpdated: "2026-12-18T13:07:31Z",
      repliersUpdatedOn: null,
    },
    // Repliers-only analytics/AVM widgets are intentionally null on fallback records.
    estimate: null,
    comparables: null,
    images: NWM2610058_IMAGES,
    photoCount: NWM2610058_IMAGES.length,
    condominium: {
      fees: {
        maintenance: 230,
      },
    },
    raw: {
      MlsStatus: "Active",
      StandardStatus: "Active",
      MlgCanView: true,
      InternetEntireListingDisplayYN: true,
      InternetAddressDisplayYN: true,
      NWM_ShowMapLink: true,
      OnMarketDate: "2026-12-18",
      CumulativeDaysOnMarket: 0,
      OriginatingSystemModificationTimestamp: "2026-12-18T13:07:31Z",
      ListOfficeName: "Timber Real Estate",
      ListOfficePhone: "(253) 389-8961",
      ListOfficeEmail: "docs@timberrealestate.com",
      ListAgentFullName: "André Bohall",
      ListAgentDirectPhone: "(253) 441-9764",
      ListAgentPreferredPhone: "(253) 441-9764",
      ListAgentEmail: "andre@onsiteregroup.com",
      BathroomsFull: 2,
      BathroomsHalf: 1,
      BathroomsThreeQuarter: 0,
      BathroomsTotalInteger: 3,
      NWM_Bathrooms: 2.5,
      ParcelNumber: "9007010700",
      BuildingName: "Stonebrook At Fife Condo",
      SubdivisionName: "Stonebrook At Fife",
      CountyOrParish: "Pierce",
      ElementarySchool: "Discvy Primary Sch",
      MiddleOrJuniorSchool: "Buyer To Verify",
      HighSchool: "Fife High",
      HighSchoolDistrict: "Fife",
      AssociationFee: 230,
      AssociationFeeFrequency: "Monthly",
      Directions:
        "I-5 exit 137, S on 54th Ave E, R on 20th St E, L on Frank Albert Rd E, L on N Levee Rd E, L on 54th Ave E, L on 35th St E into Stonebrook At Fife gate. Unit 18-2 on S side of circle.",
    },
  },
];

/** Canonical MLS deduplication key (strips board prefix so NWM2610058 === 2610058). */
export function normalizeMlsKey(mlsNumber: string | null | undefined): string {
  const cleaned = (mlsNumber ?? "").trim().toUpperCase();
  if (!cleaned) return "";
  const bare = cleaned.replace(/^[A-Z]+/, "");
  return bare || cleaned;
}

export function getFallbackListings(): FallbackListing[] {
  return RAW_FALLBACK_LISTINGS.map((row) => enrichListing({ ...row }));
}

export function getFallbackListingByMlsNumber(
  mlsNumber: string | null | undefined
): FallbackListing | null {
  const target = normalizeMlsKey(mlsNumber);
  if (!target) return null;
  const match = RAW_FALLBACK_LISTINGS.find(
    (row) => normalizeMlsKey(row.mlsNumber) === target
  );
  return match ? enrichListing({ ...match }) : null;
}

export function listContainsMls(
  listings: ReadonlyArray<{ mlsNumber?: string | null }>,
  mlsNumber: string
): boolean {
  const target = normalizeMlsKey(mlsNumber);
  if (!target) return false;
  return listings.some((row) => normalizeMlsKey(row?.mlsNumber) === target);
}

/**
 * Lightweight cached Repliers probe so paginated/sorted list endpoints stop
 * injecting a fallback the instant Repliers syncs the listing, even when the
 * live record sits on a different page.
 */
export async function isFallbackLiveInRepliers(mlsNumber: string): Promise<boolean> {
  const apiKey = process.env.REPLIERS_API_KEY;
  if (!apiKey) return false;
  try {
    const res = await fetch(
      repliersListingsUrl(`/${encodeURIComponent(mlsNumber)}`),
      {
        headers: {
          "repliers-api-key": apiKey,
          "Content-Type": "application/json",
        },
        next: { revalidate: 300 },
      }
    );
    if (!res.ok) return false;
    const body = (await res.json()) as { mlsNumber?: string };
    return Boolean(body?.mlsNumber);
  } catch {
    return false;
  }
}

/** Return only fallback listings that are NOT yet live in Repliers. */
export async function getActiveFallbackListings(
  alreadyPresent: ReadonlyArray<{ mlsNumber?: string | null }> = []
): Promise<FallbackListing[]> {
  const candidates = getFallbackListings().filter(
    (row) => !listContainsMls(alreadyPresent, row.mlsNumber)
  );
  if (!candidates.length) return [];

  const checks = await Promise.all(
    candidates.map(async (row) => ({
      row,
      live: await isFallbackLiveInRepliers(row.mlsNumber),
    }))
  );
  return checks.filter((c) => !c.live).map((c) => c.row);
}

function statusMatches(listing: FallbackListing, status: string | null | undefined): boolean {
  const s = (status || "A").trim();
  if (s === "All") return true;
  if (s === "P") return listing.standardStatus === "Pending" || listing.standardStatus === "Active Under Contract";
  if (s === "U") return listing.standardStatus === "Closed";
  return listing.standardStatus === "Active" || listing.standardStatus === "Active Under Contract";
}

function locationMatchesText(listing: FallbackListing, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const normalizedQ = normalizeMlsKey(q);
  if (normalizedQ && normalizedQ === normalizeMlsKey(listing.mlsNumber)) return true;

  const haystack = [
    listing.mlsNumber,
    listing.mlsNumber.replace(/^[A-Z]+/, ""),
    listing.address.streetNumber,
    listing.address.streetName,
    listing.address.streetSuffix,
    listing.address.streetDirection,
    listing.address.unitNumber ?? "",
    `${listing.address.streetNumber} ${listing.address.streetName} ${listing.address.streetSuffix} ${listing.address.streetDirection}`,
    `${listing.address.streetNumber} ${listing.address.streetName} street ${listing.address.streetDirection}`,
    listing.address.city,
    listing.address.state,
    "washington",
    listing.address.zip,
    listing.address.neighborhood,
    listing.address.area,
    "pierce county",
    String(listing.raw?.BuildingName ?? ""),
  ]
    .join(" ")
    .toLowerCase();

  // Strip commas / punctuation and require every meaningful token to match.
  const tokens = q
    .replace(/[#.,]/g, " ")
    .split(/\s+/)
    .filter((t) => t && !["unit", "apt", "ste", "wa", "usa"].includes(t));
  if (!tokens.length) return true;
  return tokens.every((tok) => haystack.includes(tok));
}

export function matchesFallbackOnsiteQuery(
  listing: FallbackListing,
  opts: {
    status?: string;
    city?: string | null;
    state?: string;
    scope?: OnsiteListingScope;
  }
): boolean {
  if (!statusMatches(listing, opts.status ?? "All")) return false;
  const state = (opts.state || "WA").trim().toUpperCase();
  if (state && listing.address.state.toUpperCase() !== state) return false;
  if (opts.city && !locationMatchesText(listing, opts.city)) return false;

  const scope = opts.scope ?? "all";
  if (scope === "all") return true;
  if (scope === "timber") {
    return (
      listing.office?.brokerageName?.trim().toLowerCase() ===
      ONSITE_BROKERAGE_NAME.trim().toLowerCase()
    );
  }
  const lead = ONSITE_LEAD_AGENTS.find((a) => a.key === scope);
  if (!lead) return false;
  return listingMatchesAgent(listing, lead);
}

export function matchesFallbackSearchParams(
  listing: FallbackListing,
  sp: URLSearchParams
): boolean {
  const status = sp.get("status") || "A";
  const city = sp.get("city");
  const isHouseSearch = Boolean(city && /^\s*\d+\s+/.test(city));
  if (!isHouseSearch && !statusMatches(listing, status)) return false;

  const state = sp.get("state");
  if (state && listing.address.state.toUpperCase() !== state.trim().toUpperCase()) {
    return false;
  }

  if (city && !locationMatchesText(listing, city)) return false;

  const county = sp.get("county");
  if (county) {
    const c = county.trim().toLowerCase().replace(/\s+county$/i, "");
    const area = (listing.address.area || String(listing.raw?.CountyOrParish ?? "")).toLowerCase();
    if (!area.includes(c)) return false;
  }

  const brokerageOnly = sp.get("brokerageOnly") === "true";
  if (brokerageOnly) {
    const office = listing.office?.brokerageName?.trim().toLowerCase() ?? "";
    if (office !== ONSITE_BROKERAGE_NAME.trim().toLowerCase()) return false;
  }

  const agentOnly = sp.get("agentOnly") === "true";
  const agentName = sp.get("agentName");
  if (agentOnly || agentName) {
    const target = (agentName || "Andre Bohall").trim().toLowerCase();
    const matched = listing.agents.some((a) =>
      a.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(
        target.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      )
    );
    if (!matched) return false;
  }

  const search = sp.get("search");
  if (search) {
    const sf = (sp.get("searchFields") || "").toLowerCase();
    const q = search.trim().toLowerCase();
    if (sf.includes("mlsnumber")) {
      if (normalizeMlsKey(q) !== normalizeMlsKey(listing.mlsNumber)) return false;
    } else if (sf.includes("agents")) {
      const matched = listing.agents.some((a) =>
        a.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(
          q.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        )
      );
      if (!matched) return false;
    } else {
      const blob = [
        listing.mlsNumber,
        listing.address.streetNumber,
        listing.address.streetName,
        listing.address.streetSuffix,
        listing.address.streetDirection,
        listing.address.unitNumber ?? "",
        listing.address.city,
        listing.address.state,
        listing.address.zip,
        listing.address.neighborhood,
        listing.details.description ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!locationMatchesText(listing, q) && !blob.includes(q)) return false;
    }
  }

  const numCheck = (param: string | null, val: number | null, mode: "min" | "max") => {
    if (!param) return true;
    const bound = Number(param);
    if (!Number.isFinite(bound)) return true;
    if (val === null || !Number.isFinite(val)) return false;
    return mode === "min" ? val >= bound : val <= bound;
  };

  if (!numCheck(sp.get("minPrice"), listing.listPrice, "min")) return false;
  if (!numCheck(sp.get("maxPrice"), listing.listPrice, "max")) return false;
  if (!numCheck(sp.get("minBeds"), listing.details.numBedrooms, "min")) return false;
  if (!numCheck(sp.get("maxBeds"), listing.details.numBedrooms, "max")) return false;

  const baths = getBathroomCount(listing.details, listing.raw);
  if (!numCheck(sp.get("minBaths"), baths, "min")) return false;
  if (!numCheck(sp.get("maxBaths"), baths, "max")) return false;

  if (!numCheck(validPositiveInt(sp.get("minSqft")), listing.details.sqft, "min")) return false;
  if (!numCheck(validPositiveInt(sp.get("maxSqft")), listing.details.sqft, "max")) return false;

  const yr = listing.details.yearBuilt ? Number(listing.details.yearBuilt) : null;
  if (!numCheck(validPositiveInt(sp.get("minYearBuilt")), yr, "min")) return false;
  if (!numCheck(validPositiveInt(sp.get("maxYearBuilt")), yr, "max")) return false;

  const lotSqft = listing.lot?.squareFeet ?? null;
  if (!numCheck(validPositiveInt(sp.get("minLotSize")), lotSqft, "min")) return false;
  if (!numCheck(validPositiveInt(sp.get("maxLotSize")), lotSqft, "max")) return false;

  const garageSpots = sp.get("garageSpots");
  if (garageSpots && !numCheck(garageSpots, listing.details.numGarageSpaces, "min")) {
    return false;
  }

  // Home type chips (House, Condo, Townhouse, Land, etc.)
  const types = sp.getAll("type").filter(Boolean);
  if (types.length > 0) {
    const allowedPropTypes = new Set<string>();
    const allowedStyles = new Set<string>();
    for (const t of types) {
      if (PROPERTY_TYPE_MAP[t]) PROPERTY_TYPE_MAP[t].forEach((v) => allowedPropTypes.add(v.toLowerCase()));
      else if (STYLE_MAP[t]) STYLE_MAP[t].forEach((v) => allowedStyles.add(v.toLowerCase()));
    }
    const propType = (listing.details.propertyType ?? "").toLowerCase();
    const style = (listing.details.style ?? "").toLowerCase();
    if (allowedPropTypes.size > 0) {
      if (!allowedPropTypes.has(propType)) return false;
    } else if (allowedStyles.size > 0) {
      if (!allowedStyles.has(style)) return false;
    }
  }

  // Feature checkboxes (native + remarks text)
  const features = sp.getAll("features").filter(Boolean);
  if (features.length > 0) {
    for (const f of features) {
      if (f === "Waterfront" && !listing.details.waterfront) return false;
      if (f === "Basement" && !listing.details.basement1 && !listing.details.basement2) return false;
    }
    const textFeatures = features.filter((f) => !NATIVE_FEATURE_LABELS.includes(f));
    if (textFeatures.length > 0) {
      const groupLabels = new Set(textFeatures.map((f) => FEATURE_LABEL_TO_GROUP[f] ?? f));
      const requestedGroups = FEATURE_GROUPS.filter((g) => groupLabels.has(g.label));
      if (requestedGroups.length > 0) {
        const matched = matchFeaturesInText(listing.details.description, requestedGroups);
        const minMatches =
          requestedGroups.length <= 2
            ? requestedGroups.length
            : Math.max(2, Math.ceil(requestedGroups.length * 0.5));
        if (matched.length < minMatches) return false;
      }
    }
  }

  return true;
}

export function matchesFallbackSuggestQuery(
  listing: FallbackListing,
  q: string,
  state?: string
): boolean {
  if (state && listing.address.state.toUpperCase() !== state.trim().toUpperCase()) {
    return false;
  }
  return locationMatchesText(listing, q);
}
