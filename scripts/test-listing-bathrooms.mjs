import assert from "node:assert/strict";
import {
  formatBathroomCount,
  formatBathroomDetail,
  getBathroomCount,
} from "../src/lib/format-bathrooms.ts";
import { listingJsonLd, listingMetaDescription, listingShareTitle } from "../src/lib/listing-seo.ts";

// Federal Way NWM2606964 (Andre, Dec 2026): 1 full + 2 three-quarter. The MLS
// counts that as 3 bathrooms (BathroomsTotalInteger). NWM_Bathrooms is NWMLS's
// decimal "2.5" and must never be shown as the count.
const federalWayRaw = {
  BathroomsFull: 1,
  BathroomsHalf: 0,
  BathroomsThreeQuarter: 2,
  BathroomsTotalInteger: 3,
  NWM_Bathrooms: "2.5",
};
const federalWayDetails = { numBathrooms: 3, numBathroomsHalf: null };

assert.equal(getBathroomCount(federalWayDetails, federalWayRaw), 3);
assert.equal(formatBathroomCount(federalWayDetails, federalWayRaw), "3");
assert.equal(formatBathroomDetail(federalWayDetails, federalWayRaw), "3 (1 full, 2 three-quarter)");

// Search rows only carry the raw fields we request; the per-type counts still sum to a whole number.
assert.equal(getBathroomCount(null, { BathroomsFull: 1, BathroomsThreeQuarter: 2, BathroomsHalf: 0 }), 3);
assert.equal(getBathroomCount(null, { BathroomsFull: "2", BathroomsHalf: "1" }), 3);
assert.equal(formatBathroomDetail(null, { BathroomsFull: 2, BathroomsHalf: 1 }), "3 (2 full, 1 half)");

// All-full baths: no breakdown noise.
assert.equal(formatBathroomDetail(null, { BathroomsFull: 2, BathroomsTotalInteger: 2 }), "2");

// No raw record: Repliers' normalized count, with half baths as whole rooms.
assert.equal(getBathroomCount({ numBathrooms: 2, numBathroomsHalf: 1 }, null), 3);
assert.equal(getBathroomCount({ numBathrooms: 2 }, undefined), 2);
assert.equal(getBathroomCount({ numBathrooms: 0 }, {}), null);
assert.equal(formatBathroomCount(null, null), null);

// og:description, JSON-LD and the share title on the same listing.
const federalWay = {
  mlsNumber: "NWM2606964",
  listPrice: 575000,
  address: {
    streetNumber: "32547",
    streetName: "41st",
    streetSuffix: "Avenue",
    streetDirection: "SW",
    city: "Federal Way",
    state: "WA",
    zip: "98023",
  },
  details: {
    numBedrooms: 4,
    numBathrooms: 3,
    numBathroomsHalf: null,
    sqft: 1870,
    propertyType: "Single Family Residence",
  },
  raw: federalWayRaw,
};

assert.ok(
  listingMetaDescription(federalWay).startsWith("4 bd · 3 ba · 1,870 sqft in Federal Way, WA."),
  listingMetaDescription(federalWay)
);

const jsonLd = listingJsonLd("NWM2606964", federalWay);
assert.equal(jsonLd.numberOfBathroomsTotal, 3);
assert.equal(jsonLd.numberOfFullBathrooms, 1);
assert.equal("numberOfPartialBathrooms" in jsonLd, false);

assert.equal(
  listingShareTitle(federalWay),
  "$575,000 · 4 bd Home in Federal Way, WA | OnSite Real Estate Group"
);

// Land: no bedroom count, "Land in {City}, WA".
assert.equal(
  listingShareTitle({
    listPrice: 150000,
    address: { city: "Bonney Lake", state: "WA" },
    details: { propertyType: "Land", numBedrooms: null },
  }),
  "$150,000 · Land in Bonney Lake, WA | OnSite Real Estate Group"
);

// Manufactured On Land is a home, not land.
assert.equal(
  listingShareTitle({
    listPrice: 300000,
    address: { city: "Buckley", state: "WA" },
    details: { propertyType: "Manufactured On Land", numBedrooms: 3 },
  }),
  "$300,000 · 3 bd Home in Buckley, WA | OnSite Real Estate Group"
);

// Sold listings share the sold price; missing beds drops the "N bd" prefix.
assert.equal(
  listingShareTitle({
    listPrice: 500000,
    soldPrice: 510000,
    address: { city: "Sumner", state: "WA" },
    details: { propertyType: "Condominium", numBedrooms: null },
  }),
  "$510,000 · Home in Sumner, WA | OnSite Real Estate Group"
);

console.log("listing bathrooms + share title ok");
