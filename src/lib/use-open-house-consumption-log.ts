"use client";

import { useEffect } from "react";
import {
  buildOpenHouseConsumptionRecord,
  logOpenHouse,
  type ConsumptionListing,
  type OpenHouseSurface,
} from "@/lib/open-house-diagnostics";

/**
 * Browser log for the minute clock that re-filters open houses already in the
 * page payload. This does not fetch. DevTools console, not the server log.
 */
export function useOpenHouseConsumptionLog(args: {
  surface: OpenHouseSurface;
  renderedAtMs: number;
  now: number;
  listings: readonly ConsumptionListing[];
}) {
  const { surface, renderedAtMs, now, listings } = args;
  useEffect(() => {
    logOpenHouse(
      buildOpenHouseConsumptionRecord({
        surface,
        renderedAtMs,
        now,
        observedAtMs: Date.now(),
        listings,
      })
    );
  }, [surface, renderedAtMs, now, listings]);
}
