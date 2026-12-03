import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
const KEYS = ["MlsStatus","StandardStatus","MlgCanView","InternetEntireListingDisplayYN","InternetAddressDisplayYN","NWM_IDXMustRemovePhotosYN","NWM_IDXMustRemovePrimaryPhotoYN","NWM_IDXMustRemoveVirtualTourYN","NWM_ShowMapLink","CumulativeDaysOnMarket","OriginatingSystemModificationTimestamp","ListOfficeName","BuyerOfficeName","OnMarketDate","CloseDate"];
// TEMP verification-only endpoint. Returns only non-secret feed flags.
export async function GET(req: NextRequest) {
  const u = new URL(req.url);
  if (u.searchParams.get("t") !== "60bd6a7c1871513edf4ace81") return NextResponse.json({ error: "no" }, { status: 404 });
  const h = { "repliers-api-key": process.env.REPLIERS_API_KEY || "" };
  const id = u.searchParams.get("id");
  const pick = (l: any) => ({ mls: l.mlsNumber, status: l.status, lastStatus: l.lastStatus, std: l.standardStatus, type: l.type, class: l.class, price: l.listPrice, city: l.address?.city, raw: Object.fromEntries(KEYS.map((k) => [k, l.raw?.[k]])) });
  if (id) {
    const r = await fetch("https://api.repliers.io/listings/" + encodeURIComponent(id) + "?fields=raw", { headers: h });
    if (!r.ok) return NextResponse.json({ http: r.status });
    const l = await r.json();
    return NextResponse.json({ http: 200, ...pick(l), rootKeys: Object.keys(l) });
  }
  const q = new URLSearchParams(u.searchParams); q.delete("t");
  q.set("fields", "mlsNumber,status,lastStatus,standardStatus,listPrice,address,raw");
  const r = await fetch("https://api.repliers.io/listings?" + q.toString(), { headers: h });
  const j = await r.json().catch(() => ({}));
  return NextResponse.json({ http: r.status, count: j.count, listings: (j.listings || []).map(pick) });
}
