import { fitro } from "../site";

export const tehran: [number, number] = [51.389, 35.6892];
export const gymFeed = `${fitro}/wp-json/fitpass/v1/gyms`;

export const sports = {
  bodybuilding: "بدنسازی", crossfit: "کراس فیت", yoga: "یوگا", swimming: "استخر",
  padel: "پدل", "martial-arts": "رزمی", skiing: "اسکی", "table-tennis": "پینگ‌پنگ",
  tennis: "تنیس", boxing: "بوکس", pilates: "پیلاتس", trx: "تی‌آر‌ایکس",
  functional: "تمرین عملکردی", running: "دویدن", cycling: "دوچرخه‌سواری",
  badminton: "بدمینتون", squash: "اسکواش", football: "فوتبال", futsal: "فوتسال",
  basketball: "بسکتبال", volleyball: "والیبال", snowboarding: "اسنوبرد",
  gymnastics: "ژیمناستیک", climbing: "سنگ‌نوردی",
};

export const admissions = { mixed: "پذیرش هر دو گروه", men: "پذیرش آقایان", women: "پذیرش بانوان" };
export const sorts = { title: "نام باشگاه", "points-asc": "کمترین امتیاز ورود", "points-desc": "بیشترین امتیاز ورود" };
export const defaults = {
  gx_q: "", gx_city: "", gx_neighborhood: "", gx_sport: "", gx_amenity: "", gx_gender: "",
  gx_sort: "title", gx_entry: "", gx_exit: "", gx_box: "",
};
export type Filters = typeof defaults;
export const gymFilterFields = [
  "gx_sort", "gx_city", "gx_neighborhood", "gx_sport", "gx_amenity", "gx_gender", "gx_entry", "gx_exit",
] as const satisfies readonly (keyof Filters)[];
export type Bounds = [west: number, south: number, east: number, north: number];
export type Gym = {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  district?: string;
  address: string;
  sports: string[];
  amenities: string[];
  gender: string;
  points: number | null;
  coordinates: [number, number] | null;
  href: string | null;
};

export function readFilters(params: URLSearchParams): Filters {
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof Filters)[]) {
    result[key] = key === "gx_amenity"
      ? readAmenities(params.get(key) ?? "").join("،")
      : params.get(key)?.trim().slice(0, 120) || defaults[key];
  }
  if (!Object.hasOwn(sports, result.gx_sport)) result.gx_sport = "";
  if (!Object.hasOwn(admissions, result.gx_gender)) result.gx_gender = "";
  if (!Object.hasOwn(sorts, result.gx_sort)) result.gx_sort = defaults.gx_sort;
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(result.gx_entry)) result.gx_entry = "";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(result.gx_exit)) result.gx_exit = "";
  if (!parseBounds(result.gx_box)) result.gx_box = "";
  return result;
}

export function parseBounds(value: string): Bounds | null {
  if (!value) return null;
  const parts = value.split(",");
  const [south, west, north, east] = parts.map(Number);
  if (parts.length !== 4 || parts.some((part) => !part.trim()) ||
      ![west, south, east, north].every(Number.isFinite) ||
      west < -180 || east > 180 || west >= east || south < -90 || north > 90 || south >= north) return null;
  return [west, south, east, north];
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? value as Record<string, unknown> : {};
}

function text(value: unknown): string {
  if (typeof value === "string") return value.trim();
  const item = record(value);
  return [item.name, item.rendered, item.slug].find((part): part is string => typeof part === "string")?.trim() ?? "";
}

function list(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap((entry) => {
    const item = record(entry);
    return typeof entry === "string" ? [entry.trim()] : [text(item.name), text(item.slug)].filter(Boolean);
  });
  return text(value).split(/[,،]/).map((part) => part.trim()).filter(Boolean);
}

function number(value: unknown): number | null {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return null;
  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}

function gymHref(value: unknown): string | null {
  if (!text(value)) return null;
  try {
    const url = new URL(text(value), fitro);
    return [new URL(fitro).origin, "https://fit-ro.com"].includes(url.origin) &&
      /^\/gym\/[^/]+\/?$/.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

function parseGym(value: unknown): Gym | null {
  const item = record(value);
  const location = record(item.location);
  const id = item.id ?? item.gym_id;
  const title = text(item.title ?? item.name);
  if ((typeof id !== "number" && typeof id !== "string") || !String(id).trim() || !title) return null;
  const lat = number(item.lat ?? item.latitude ?? location.lat ?? location.latitude);
  const lng = number(item.lng ?? item.lon ?? item.longitude ?? location.lng ?? location.lon ?? location.longitude);
  return {
    id: String(id),
    title,
    city: text(item.city ?? location.city),
    neighborhood: text(item.neighborhood ?? item.district ?? location.neighborhood),
    district: text(item.district ?? location.district),
    address: text(item.address ?? location.address),
    sports: list(item.sports ?? item.sport),
    amenities: list(item.amenities),
    gender: text(item.gender ?? item.admission_gender),
    points: number(item.points ?? item.entry_points),
    coordinates: lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat !== 0 || lng !== 0)
      ? [lng, lat] : null,
    href: gymHref(item.permalink ?? item.link ?? item.url),
  };
}

export async function loadGyms(signal: AbortSignal): Promise<Gym[]> {
  const gyms = new Map<string, Gym>();
  const perPage = 100;
  for (let page = 1; ; page++) {
    const response = await fetch(`${gymFeed}?per_page=${perPage}&page=${page}`, {
      signal,
      credentials: "omit",
    });
    if (!response.ok) throw new Error("Fitro directory request failed");
    const payload = record(await response.json());
    if (!Array.isArray(payload.data)) throw new Error("Unexpected Fitro directory response");
    const previousSize = gyms.size;
    for (const entry of payload.data) {
      const gym = parseGym(entry);
      if (gym) gyms.set(gym.id, gym);
    }
    const totalPages = Number(response.headers.get("X-WP-TotalPages"));
    if (!payload.data.length || (totalPages > 0 ? page >= totalPages : payload.data.length < perPage)) {
      if (payload.data.length && !gyms.size) throw new Error("No readable Fitro records");
      return [...gyms.values()];
    }
    if (gyms.size === previousSize) throw new Error("Unable to advance Fitro directory pagination");
  }
}

export function normalize(value: string) {
  return value.toLocaleLowerCase("fa")
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک")
    .replace(/[\u064b-\u065f]/g, "")
    .replace(/[\u200c\s-]+/g, " ").trim();
}

export function normalizeCity(value: string) {
  return normalize(value).replace(/آ/g, "ا").replace(/ /g, "");
}

export function readAmenities(value: string) {
  const seen = new Set<string>();
  return value.split(/[,،]/).flatMap((item) => {
    const name = item.trim().slice(0, 120);
    const key = normalize(name);
    if (!key || seen.has(key)) return [];
    seen.add(key);
    return [name];
  });
}

export function filterGyms(gyms: Gym[], filters: Filters) {
  const terms = normalize(filters.gx_q).split(" ").filter(Boolean);
  const city = normalizeCity(filters.gx_city);
  const neighborhood = normalize(filters.gx_neighborhood);
  const amenities = readAmenities(filters.gx_amenity).map(normalize);
  const sportName = normalize(sports[filters.gx_sport as keyof typeof sports] ?? "");
  const box = parseBounds(filters.gx_box);

  return gyms.filter((gym) => {
    const searchable = normalize([gym.title, gym.city, gym.neighborhood, gym.address, ...gym.sports, ...gym.amenities].join(" "));
    if (!terms.every((term) => searchable.includes(term))) return false;
    if (city && normalizeCity(gym.city) !== city) return false;
    if (neighborhood && ![gym.neighborhood, gym.district ?? "", gym.address].some((location) => normalize(location).includes(neighborhood))) return false;
    if (amenities.length) {
      const availableAmenities = gym.amenities.map(normalize);
      if (!amenities.every((amenity) => availableAmenities.some((value) => value.includes(amenity)))) return false;
    }
    if (sportName && !gym.sports.some((value) => [sportName, normalize(filters.gx_sport)].includes(normalize(value)))) return false;
    if (filters.gx_gender && gym.gender !== filters.gx_gender &&
        !(gym.gender === "mixed" && ["men", "women"].includes(filters.gx_gender))) return false;
    if (!box) return true;
    const [lng, lat] = gym.coordinates ?? [NaN, NaN];
    const [west, south, east, north] = box;
    return lng >= west && lng <= east && lat >= south && lat <= north;
  }).sort((a, b) => {
    if (filters.gx_sort !== "title" && (a.points !== null || b.points !== null)) {
      if (a.points === null) return 1;
      if (b.points === null) return -1;
      if (a.points !== b.points) return filters.gx_sort === "points-asc" ? a.points - b.points : b.points - a.points;
    }
    return a.title.localeCompare(b.title, "fa");
  });
}
