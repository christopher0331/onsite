import type { RepliersRaw } from "@/lib/repliers-enrich";

export type BathroomDetails = {
  numBathrooms?: number | null;
  numBathroomsHalf?: number | null;
};

export type BathroomBreakdown = {
  full: number;
  threeQuarter: number;
  half: number;
};

function parseNum(v: unknown): number | null {
  if (typeof v === "number" && !Number.isNaN(v)) return v;
  if (typeof v === "string" && v.trim()) {
    const n = parseFloat(v);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

function nonNegInt(v: unknown): number | null {
  const n = parseNum(v);
  if (n == null || n < 0) return null;
  return Math.round(n);
}

/** RESO per-type counts from the raw NWMLS record, or null when none are present. */
export function getBathroomBreakdown(raw?: RepliersRaw | null): BathroomBreakdown | null {
  if (!raw) return null;
  const full = nonNegInt(raw.BathroomsFull) ?? 0;
  const threeQuarter = nonNegInt(raw.BathroomsThreeQuarter) ?? 0;
  const half = nonNegInt(raw.BathroomsHalf) ?? 0;
  if (full <= 0 && threeQuarter <= 0 && half <= 0) return null;
  return { full, threeQuarter, half };
}

/**
 * Bathroom count as the MLS reports it: `BathroomsTotalInteger`, the number of
 * bathrooms of any type. A ¾ bath is one bathroom, not 0.75 of one.
 *
 * Do NOT use `NWM_Bathrooms` here. That is NWMLS's decimal convention
 * (full + ¾×0.75 + ½×0.5), so 1 full + 2 three-quarter reads "2.5" and the
 * total comes out wrong on every listing with a ¾ bath (Andre, Dec 2026).
 * The same mistake was made in a different form in June 2026 (commit 789ead4),
 * which replaced Repliers' normalized total with that decimal.
 */
export function getBathroomCount(
  details?: BathroomDetails | null,
  raw?: RepliersRaw | null
): number | null {
  const totalInteger = raw ? nonNegInt(raw.BathroomsTotalInteger) : null;
  if (totalInteger != null && totalInteger > 0) return totalInteger;

  const breakdown = getBathroomBreakdown(raw);
  if (breakdown) return breakdown.full + breakdown.threeQuarter + breakdown.half;

  // Repliers' normalized fields: numBathrooms is already a whole-room count,
  // and numBathroomsHalf (when present) is a count of additional half baths.
  const full = details?.numBathrooms;
  const half = details?.numBathroomsHalf;
  if (full != null && full > 0) {
    return Math.round(full) + (half != null && half > 0 ? Math.round(half) : 0);
  }

  return null;
}

/** Short count for cards, stat bars and "N ba" meta copy. */
export function formatBathroomCount(
  details?: BathroomDetails | null,
  raw?: RepliersRaw | null
): string | null {
  const n = getBathroomCount(details, raw);
  if (n == null || n <= 0) return null;
  return String(n);
}

/** "1 full, 2 three-quarter" when the MLS gives a per-type breakdown, else null. */
export function formatBathroomBreakdown(raw?: RepliersRaw | null): string | null {
  const breakdown = getBathroomBreakdown(raw);
  if (!breakdown) return null;
  const parts: string[] = [];
  if (breakdown.full > 0) parts.push(`${breakdown.full} full`);
  if (breakdown.threeQuarter > 0) parts.push(`${breakdown.threeQuarter} three-quarter`);
  if (breakdown.half > 0) parts.push(`${breakdown.half} half`);
  return parts.join(", ");
}

/** Detail table: total plus the per-type breakdown, e.g. "3 (1 full, 2 three-quarter)". */
export function formatBathroomDetail(
  details?: BathroomDetails | null,
  raw?: RepliersRaw | null
): string | null {
  const total = getBathroomCount(details, raw);
  if (total == null || total <= 0) return null;

  // Only spell out the breakdown when a ¾ or ½ bath is involved; "2 (2 full)" is noise.
  const breakdown = getBathroomBreakdown(raw);
  if (breakdown && (breakdown.threeQuarter > 0 || breakdown.half > 0)) {
    return `${total} (${formatBathroomBreakdown(raw)})`;
  }

  return String(total);
}
