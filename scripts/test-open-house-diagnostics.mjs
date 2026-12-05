import assert from "node:assert/strict";
import { getUpcomingOpenHouses } from "../src/lib/open-house.ts";
import {
  buildOpenHouseConsumptionRecord,
  describeFetchCache,
  describeListingOpenHouses,
  explainOpenHouseDecisions,
  extractFeedTimestamps,
  logOpenHouse,
  resetOpenHouseFetchLogSlots,
  summarizeOpenHouseEntry,
  takeFetchLogSlot,
} from "../src/lib/open-house-diagnostics.ts";

const berry = {
  date: "2026-12-05",
  startTime: "2026-12-05T18:00:00.000-00:00",
  endTime: "2026-12-05T20:00:00.000-00:00",
  type: "Public",
  status: null,
};

const before = Date.parse("2026-12-05T17:00:00.000Z");
const after = Date.parse("2026-12-05T20:01:00.000Z");

const shown = explainOpenHouseDecisions([berry], before);
assert.equal(shown[0].status, null);
assert.equal(shown[0].status_in_feed, true);
assert.equal(shown[0].modification_timestamps, null);
assert.equal(shown[0].decision, "shown");
assert.equal(getUpcomingOpenHouses([berry], before).length, 1);

const ended = explainOpenHouseDecisions([berry], after);
assert.equal(ended[0].decision, "dropped_ended");
assert.equal(getUpcomingOpenHouses([berry], after).length, 0);

const cancelled = explainOpenHouseDecisions([{ ...berry, status: "Canceled" }], before);
assert.equal(cancelled[0].decision, "dropped_cancelled");
assert.equal(cancelled[0].status, "Canceled");
assert.equal(getUpcomingOpenHouses([{ ...berry, status: "Canceled" }], before).length, 0);

const missingStatus = explainOpenHouseDecisions(
  [{ date: berry.date, startTime: berry.startTime, endTime: berry.endTime, type: berry.type }],
  before
);
assert.equal(missingStatus[0].status, null);
assert.equal(missingStatus[0].status_in_feed, false);
assert.equal(missingStatus[0].decision, "shown");

const stamped = summarizeOpenHouseEntry({
  ...berry,
  OpenHouseModificationTimestamp: "2026-12-04T18:20:00.000Z",
  agentPhone: "2535550100",
  remarks: "call the seller",
});
assert.equal(stamped.modification_timestamps?.OpenHouseModificationTimestamp, "2026-12-04T18:20:00.000Z");
assert.equal(JSON.stringify(stamped).includes("253555"), false);
assert.equal(JSON.stringify(stamped).includes("call the seller"), false);

const dupes = explainOpenHouseDecisions([berry, { ...berry }], before);
assert.deepEqual(
  dupes.map((row) => row.decision),
  ["shown", "dropped_duplicate"]
);
assert.equal(getUpcomingOpenHouses([berry, { ...berry }], before).length, 1);

const feed = extractFeedTimestamps({
  updatedOn: "2026-12-04T21:42:12.000-00:00",
  timestamps: {
    listingUpdated: "2026-12-04T21:42:12.000-00:00",
    repliersUpdatedOn: "2026-12-04T21:59:22.181Z",
  },
  raw: {
    ModificationTimestamp: "2026-12-04T21:42:12.560Z",
    OriginatingSystemModificationTimestamp: "2026-12-04T21:41:18.000Z",
    StatusChangeTimestamp: "2026-12-04T21:40:22.000Z",
    BuyerAgentDirectPhone: "2535550100",
  },
  agents: [{ name: "Secret Agent", phones: ["2535550100"] }],
  openHouse: [berry],
});
assert.equal(feed?.ModificationTimestamp, "2026-12-04T21:42:12.560Z");
assert.equal(feed?.OriginatingSystemModificationTimestamp, "2026-12-04T21:41:18.000Z");
assert.equal(JSON.stringify(feed).includes("253555"), false);
assert.equal(JSON.stringify(feed).includes("Secret"), false);

const described = describeListingOpenHouses({
  mlsNumber: "NWM2606964",
  updatedOn: "2026-12-04T21:42:12.000-00:00",
  openHouse: [berry],
  raw: { ModificationTimestamp: "2026-12-04T21:42:12.560Z", BuyerAgentDirectPhone: "2535550100" },
});
assert.equal(described.open_house_field, "present");
assert.equal(described.open_houses[0].status, null);
assert.equal(described.open_houses[0].status_in_feed, true);
assert.equal(described.feed_timestamps?.ModificationTimestamp, "2026-12-04T21:42:12.560Z");
assert.equal(JSON.stringify(described).includes("253555"), false);

const consumed = buildOpenHouseConsumptionRecord({
  surface: "listing",
  renderedAtMs: before,
  now: before,
  observedAtMs: before + 90_000,
  listings: [
    {
      mlsNumber: "NWM2606964",
      openHouses: [berry],
      feedTimestamps: feed,
    },
  ],
});
assert.equal(consumed.mls, "NWM2606964");
assert.equal(consumed.showing, true);
assert.equal(consumed.network_fetch, false);
assert.equal(consumed.served_by, "page_payload");
assert.equal(consumed.payload_age_ms, 90_000);
assert.equal(consumed.open_houses[0].status, null);
assert.equal(consumed.open_houses[0].decision, "shown");
assert.equal(JSON.stringify(consumed).includes("253555"), false);

const hit = describeFetchCache(
  new Response("{}", {
    status: 200,
    headers: {
      etag: "\"berry-1\"",
      "last-modified": "Fri, 04 Dec 2026 21:42:12 GMT",
      date: "Fri, 04 Dec 2026 21:42:12 GMT",
      age: "30",
      "cache-control": "public, max-age=300",
      "repliers-api-key": "secret-token",
      "set-cookie": "session=secret",
    },
  }),
  Date.parse("2026-12-05T21:02:00.000Z")
);
assert.equal(hit.status, "hit");
assert.equal(hit.served, "data_cache");
assert.equal(hit.source, "response_shape");
assert.equal(hit.etag, "\"berry-1\"");
assert.equal(hit.last_modified, "Fri, 04 Dec 2026 21:42:12 GMT");
assert.equal(hit.age, "30");
assert.equal(JSON.stringify(hit).includes("secret"), false);
assert.ok((hit.origin_date_age_seconds ?? 0) > 80_000);

const miss = describeFetchCache(
  new Response("{}", { status: 200, statusText: "OK", headers: { etag: "W/\"fresh\"" } })
);
assert.equal(miss.status, "miss");
assert.equal(miss.served, "origin");
assert.equal(miss.etag, "W/\"fresh\"");

const stale = describeFetchCache(
  new Response("{}", { status: 200, statusText: "OK", headers: { "x-nextjs-cache": "STALE", etag: "\"cached\"" } })
);
assert.equal(stale.status, "stale");
assert.equal(stale.served, "data_cache");
assert.equal(stale.source, "response_header");
assert.equal(stale.header, "x-nextjs-cache: STALE");

resetOpenHouseFetchLogSlots();
const first = takeFetchLogSlot("listing:NWM2606964", "same", 1_000);
const repeat = takeFetchLogSlot("listing:NWM2606964", "same", 1_000 + 10_000);
const later = takeFetchLogSlot("listing:NWM2606964", "same", 1_000 + 61_000);
const changed = takeFetchLogSlot("listing:NWM2606964", "status-changed", 1_000 + 62_000);
assert.equal(first.emit, true);
assert.equal(first.suppressed_repeats, 0);
assert.equal(repeat.emit, false);
assert.equal(later.emit, true);
assert.equal(later.suppressed_repeats, 1);
assert.equal(changed.emit, true);
assert.equal(changed.suppressed_repeats, 0);

const lines = [];
const original = console.info;
console.info = (line) => {
  lines.push(String(line));
};
try {
  logOpenHouse({
    event: "open_house_fetch",
    mls: "NWM2606964",
    open_houses: [{ status: null, modification_timestamps: null }],
  });
} finally {
  console.info = original;
}
assert.equal(lines.length, 1);
assert.ok(lines[0].startsWith("[open-house] "));
const parsed = JSON.parse(lines[0].slice("[open-house] ".length));
assert.equal(parsed.open_houses[0].status, null);
assert.equal(parsed.mls, "NWM2606964");

console.log("open-house diagnostics: ok");
