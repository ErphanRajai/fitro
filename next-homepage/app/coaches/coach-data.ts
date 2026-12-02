import { fitro } from "../site";

export const radii = [3, 10, 30];
const staticPreview = process.env.NEXT_PUBLIC_FITRO_SURGE_PREVIEW === "1";
const previewEndpoint = process.env.NEXT_PUBLIC_FITRO_COACHES_ENDPOINT;
export type Location = { coordinates: [number, number]; accuracy?: number };
export type CoachFilters = { city: string; district: string; sport: string; at: string; only: boolean };
export type Coach = { name: string; description: string; venue: string; distance: string; admission: string; href: string | null };
export type CoachPage = { coaches: Coach[]; next: number | null; located: boolean; savedPreview?: boolean };

export function tehranNow() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

export function coachFilters(params: URLSearchParams): CoachFilters {
  return {
    city: params.get("city")?.trim().slice(0, 100) ?? "",
    district: params.get("district")?.trim().slice(0, 100) ?? "",
    sport: params.get("sport")?.trim().slice(0, 100) ?? "",
    at: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(params.get("at") ?? "") ? params.get("at")! : tehranNow(),
    only: params.get("only") === "1",
  };
}

export function coachRadius(value: string | null): number {
  const radius = Number(value);
  return radii.includes(radius) ? radius : 10;
}

function fitroLink(value: string | null | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value, fitro);
    return [fitro, "https://fit-ro.com"].includes(url.origin) && /^\/(?:gym|coach)\/[^/]+\/?$/.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

export async function fetchCoaches(filters: CoachFilters, radius: number, location: Location | null, page: number, cursor: number, signal: AbortSignal): Promise<CoachPage> {
  const { only, ...fields } = filters;
  const data = new URLSearchParams({ ...fields, page: String(page), cursor: String(cursor), radius: String(radius) });
  if (only) data.set("only", "1");
  if (location) {
    data.set("lng", String(location.coordinates[0]));
    data.set("lat", String(location.coordinates[1]));
    if (location.accuracy !== undefined) data.set("accuracy", String(location.accuracy));
  }
  if (!staticPreview) return fetchLiveCoaches("/api/coaches", data, cursor, signal);

  if (previewEndpoint) {
    try {
      return await fetchLiveCoaches(previewEndpoint, data, cursor, AbortSignal.any([signal, AbortSignal.timeout(7000)]));
    } catch {
      signal.throwIfAborted();
    }
  }
  const snapshot = await fetch("/coach-preview.json", { signal });
  if (!snapshot.ok || (await snapshot.json()).total !== 0) throw new Error("Coach preview could not be loaded");
  return { coaches: [], next: null, located: false, savedPreview: true };
}

async function fetchLiveCoaches(endpoint: string, data: URLSearchParams, cursor: number, signal: AbortSignal): Promise<CoachPage> {
  const response = await fetch(endpoint, { method: "POST", body: data, cache: "no-store", credentials: "omit", signal });
  if (!response.ok) throw new Error("Search request failed");
  const payload = await response.json();
  if (payload.success !== true || typeof payload.data?.html !== "string") throw new Error("Unexpected search response");
  const template = document.createElement("template");
  template.innerHTML = payload.data.html;
  const coaches = [...template.content.querySelectorAll(".frc-card")].flatMap((card) => {
    const text = (selector: string) => card.querySelector(selector)?.textContent?.trim() ?? "";
    const name = text(".frc-identity h3, h3, .frc-identity strong");
    if (!name) return [];
    return [{
      name,
      description: text(".frc-identity p, .frc-identity small"),
      venue: text(".frc-venue"),
      distance: text(".frc-distance"),
      admission: text(".frc-admission-status"),
      href: [...card.querySelectorAll("a[href]")].map((link) => fitroLink(link.getAttribute("href"))).find(Boolean) ?? null,
    }];
  });
  if (!coaches.length && Number(payload.data.total) > 0) throw new Error("Coach result format could not be read");
  const next = payload.data.next_cursor;
  return { coaches, next: payload.data.more === true && Number.isSafeInteger(next) && next > cursor ? next : null, located: payload.data.located === true };
}

export function distanceRing([lng, lat]: [number, number], radius: number) {
  const radians = Math.PI / 180;
  const angle = radius / 6371.0088;
  const latitude = lat * radians;
  return Array.from({ length: 73 }, (_, index) => {
    const bearing = (index % 72) * Math.PI / 36;
    const y = Math.asin(Math.sin(latitude) * Math.cos(angle) + Math.cos(latitude) * Math.sin(angle) * Math.cos(bearing));
    const x = lng * radians + Math.atan2(Math.sin(bearing) * Math.sin(angle) * Math.cos(latitude), Math.cos(angle) - Math.sin(latitude) * Math.sin(y));
    return [x / radians, y / radians];
  });
}
