import { fitro } from "../../site";

// A local relay for Fitro's public, read-only search. The upstream action is fixed.
export async function POST(request: Request) {
  try {
    const submitted = new URLSearchParams(await request.text());
    const body = new URLSearchParams({ action: "fitro_coaches_nearby", gym: "0", compact: "0" });
    for (const name of ["city", "district", "sport", "at", "radius", "only", "cursor", "page"]) {
      const value = (submitted.get(name) ?? "").slice(0, 100);
      if (value) body.set(name, value);
    }
    if (!["3", "10", "30"].includes(body.get("radius") ?? "")) body.set("radius", "10");
    const lat = submitted.get("lat"), lng = submitted.get("lng");
    if (lat && lng && Number.isFinite(Number(lat)) && Number.isFinite(Number(lng)) &&
        Math.abs(Number(lat)) <= 90 && Math.abs(Number(lng)) <= 180) {
      body.set("lat", String(Number(lat)));
      body.set("lng", String(Number(lng)));
      const accuracy = submitted.get("accuracy");
      if (accuracy && Number.isFinite(Number(accuracy)) && Number(accuracy) >= 0 && Number(accuracy) <= 1000) {
        body.set("accuracy", String(Number(accuracy)));
      }
    }
    const upstream = await fetch(`${fitro}/wp-admin/admin-ajax.php`, {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(12000)]),
    });
    if (!upstream.ok) throw new Error("Fitro search failed");
    const payload = await upstream.json();
    if (payload.success !== true || typeof payload.data?.html !== "string") throw new Error("Invalid Fitro search response");
    return Response.json(payload, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ success: false }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
