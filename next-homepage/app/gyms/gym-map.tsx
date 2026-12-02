"use client";

import { LocateFixed, MapPin, Scan } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import { createFitroMap, type MapLibrary } from "../fitro-map";
import { normalize, sports, tehran, type Bounds, type Gym } from "./directory-data";
import { tehranVenues, venueSports, type PublicVenue } from "./tehran-venues";

const badges = {
  strength: "strength-training", swimming: "swimming", boxing: "boxing",
  yoga: "yoga", crossfit: "crossfit", padel: "padel", pilates: "pilates",
  combat: "martial-arts",
} satisfies Record<PublicVenue["icon"], string>;
const badgeBySport = new Map([
  ["bodybuilding", badges.strength], ["strength", badges.strength], ["strength training", badges.strength],
  ["swimming", badges.swimming], ["شنا", badges.swimming], ["boxing", badges.boxing],
  ["yoga", badges.yoga], ["crossfit", badges.crossfit], ["cross fit", badges.crossfit], ["padel", badges.padel], ["pilates", badges.pilates],
  ["martial-arts", badges.combat], [sports["martial-arts"], badges.combat], [venueSports.combat, badges.combat],
  ...(["bodybuilding", "swimming", "boxing", "yoga", "crossfit", "padel", "pilates"] as const).map((sport) =>
    [sports[sport], badges[sport === "bodybuilding" ? "strength" : sport]] as const),
].map(([sport, badge]) => [normalize(sport), badge]));
const longitudes = tehranVenues.map(({ coordinates }) => coordinates[0]);
const latitudes = tehranVenues.map(({ coordinates }) => coordinates[1]);
const cityBounds: [[number, number], [number, number]] = [
  [Math.min(...longitudes), Math.min(...latitudes)], [Math.max(...longitudes), Math.max(...latitudes)],
];
const noVenues: PublicVenue[] = [];

export function GymMap({ gyms, publicVenues = noVenues, selected, bounds, onSelect, onSearchArea }: {
  gyms: Gym[];
  publicVenues?: PublicVenue[];
  selected: Gym | undefined;
  bounds: Bounds | null;
  onSelect: (id: string) => void;
  onSearchArea?: (bounds: Bounds) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const library = useRef<MapLibrary | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, retry] = useState(0);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.15) return;
      observer.disconnect();
      setNearViewport(true);
    }, { threshold: 0.15 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = container.current;
    if (!target || !nearViewport) return;
    const request = new AbortController();
    const timer = window.setTimeout(() => {
      request.abort();
      map.current?.remove();
      map.current = null;
      setStatus("error");
    }, 20000);

    async function initialize() {
      try {
        const { instance, maplibre } = await createFitroMap(target!, request.signal, {
          center: tehran, zoom: 11.4, title: "نقشهٔ باشگاه‌ها", theme: "dark",
        });
        if (request.signal.aborted) { instance.remove(); return; }
        library.current = maplibre;
        map.current = instance;
        instance.fitBounds(cityBounds, { padding: 34, duration: 0, maxZoom: 12 });
        instance.on("idle", () => {
          if (request.signal.aborted || !instance.getSource("openmaptiles")) return;
          if (instance.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" }).length) {
            window.clearTimeout(timer);
            setStatus("ready");
          }
        });
      } catch {
        if (request.signal.aborted) return;
        window.clearTimeout(timer);
        map.current?.remove();
        map.current = null;
        setStatus("error");
      }
    }

    void initialize();
    return () => {
      request.abort();
      window.clearTimeout(timer);
      map.current?.remove();
      map.current = null;
    };
  }, [attempt, nearViewport]);

  useEffect(() => {
    const instance = map.current;
    const maplibre = library.current;
    if (status !== "ready" || !instance || !maplibre) return;
    const activeMarkers = markers.current;
    const tooltip = new maplibre.Popup({ closeButton: false, closeOnClick: false, closeOnMove: true, focusAfterOpen: false,
      offset: 17, className: "directory-pin-tooltip", maxWidth: "220px" });

    const targets: { venue: PublicVenue; element: HTMLButtonElement }[] = [];
    const entries = [...gyms.map((gym) => ({ gym, venue: undefined })), ...publicVenues.map((venue) => ({ gym: venue, venue }))];
    for (const { gym, venue } of entries) {
      const coordinates = gym.coordinates;
      if (!coordinates) continue;
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "directory-map-pin";
      const badge = venue
        ? badges[venue.icon]
        : gym.sports.map((sport) => badgeBySport.get(normalize(sport))).find(Boolean);
      if (badge) {
        pin.dataset.sportBadge = badge;
        const image = document.createElement("img");
        image.src = `/images/map-icons/${badge}.png`;
        image.alt = "";
        image.width = 32;
        image.height = 32;
        pin.append(image);
      }
      if (venue) {
        pin.setAttribute("aria-label", `${gym.title}، ${venueSports[venue.icon]}`);
        targets.push({ venue, element: pin });
        const label = document.createElement("div");
        label.dir = "rtl";
        label.setAttribute("aria-hidden", "true");
        const title = document.createElement("strong");
        title.textContent = venue.title;
        const description = document.createElement("span");
        description.textContent = [venueSports[venue.icon], venue.neighborhood || venue.address].filter(Boolean).join(" · ");
        label.append(title, description);
        const showTooltip = () => tooltip.setLngLat(coordinates).setDOMContent(label).addTo(instance);
        pin.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") showTooltip(); });
        pin.addEventListener("pointerleave", () => { if (!pin.matches(":focus-visible")) tooltip.remove(); });
        pin.addEventListener("focus", () => { if (pin.matches(":focus-visible")) showTooltip(); });
        pin.addEventListener("blur", () => tooltip.remove());
        pin.addEventListener("keydown", (event) => { if (event.key === "Escape") tooltip.remove(); });
      } else {
        pin.setAttribute("aria-label", gym.title);
      }
      pin.addEventListener("click", () => onSelect(gym.id));
      const marker = new maplibre.Marker({ element: pin }).setLngLat(coordinates).addTo(instance);
      activeMarkers.set(gym.id, marker);
    }
    const clusters: Marker[] = [];
    function updateClusters() {
      if (!instance || !maplibre) return;
      for (const cluster of clusters.splice(0)) cluster.remove();
      const groups: { x: number; y: number; entries: typeof targets }[] = [];
      const mapSize = instance.getContainer();
      for (const target of targets) {
        target.element.style.visibility = "";
        const { x, y } = instance.project(target.venue.coordinates);
        if (x < 0 || y < 0 || x > mapSize.clientWidth || y > mapSize.clientHeight) continue;
        const group = groups.find((entry) => Math.hypot(entry.x - x, entry.y - y) < 37);
        if (group) group.entries.push(target);
        else groups.push({ x, y, entries: [target] });
      }
      for (const { entries: group } of groups) {
        if (group.length < 2) continue;
        const center: [number, number] = [0, 0];
        for (const { venue, element } of group) {
          center[0] += venue.coordinates[0] / group.length;
          center[1] += venue.coordinates[1] / group.length;
          element.style.visibility = "hidden";
        }
        const count = group.length.toLocaleString("fa-IR");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "directory-map-cluster";
        const numeral = document.createElement("span");
        numeral.className = "directory-map-cluster-count";
        numeral.textContent = count;
        button.append(numeral);
        button.dataset.countDigits = String(count.length);
        button.setAttribute("aria-label", `${count} مکان نزدیک به هم؛ بزرگ‌نمایی نقشه`);
        button.addEventListener("click", () => instance.easeTo({ center, zoom: Math.min(18, instance.getZoom() + 1.5) }));
        clusters.push(new maplibre.Marker({ element: button }).setLngLat(center).addTo(instance));
      }
    }
    updateClusters();
    const move = instance.on("moveend", updateClusters);
    const resize = instance.on("resize", updateClusters);
    return () => {
      move.unsubscribe();
      resize.unsubscribe();
      for (const cluster of clusters) cluster.remove();
      tooltip.remove();
      for (const marker of activeMarkers.values()) marker.remove();
      activeMarkers.clear();
    };
  }, [gyms, publicVenues, onSelect, status]);

  useEffect(() => {
    if (status !== "ready" || !bounds) return;
    const [west, south, east, north] = bounds;
    map.current?.fitBounds([[west, south], [east, north]], { padding: 20, duration: 0, maxZoom: 15 });
  }, [bounds, status]);

  useEffect(() => {
    for (const [id, marker] of markers.current) {
      marker.getElement().setAttribute("aria-pressed", String(id === selected?.id));
    }
  }, [gyms, publicVenues, selected, status]);

  useEffect(() => {
    if (status === "ready" && selected?.coordinates) {
      const instance = map.current;
      const point = instance?.project(selected.coordinates);
      const canvas = instance?.getContainer();
      if (instance && point && canvas && (!publicVenues.some((venue) => venue.id === selected.id) ||
          point.x < 25 || point.x > canvas.clientWidth - 25 || point.y < 25 || point.y > canvas.clientHeight - 25)) {
        instance.jumpTo({ center: selected.coordinates });
      }
    }
  }, [publicVenues, selected, status]);

  return (
    <div className="directory-map-frame">
      <div className="directory-map" data-status={status}>
        <div ref={container} className="directory-map-canvas" aria-label="نقشهٔ باشگاه‌ها در تهران" />
        {status !== "ready" && (
          <div className="directory-map-state" role="status">
            <MapPin size={28} aria-hidden="true" />
            <span>{status === "loading" ? "در حال بارگذاری نقشهٔ تهران…" : "نقشه بارگذاری نشد."}</span>
            {status === "error" && <button type="button" className="text-link" onClick={() => {
              setStatus("loading");
              retry((value) => value + 1);
            }}>تلاش دوباره</button>}
            {status === "error" && publicVenues.length > 0 && <ul className="public-venue-fallback" role="list">
              {publicVenues.map((venue) => <li key={venue.id}><a href={venue.locationSource}>{venue.title}</a></li>)}
            </ul>}
          </div>
        )}
        {status === "ready" && onSearchArea && <div className="directory-map-actions">
          <button className="icon-button" type="button" aria-label="بازگشت به تهران"
            onClick={() => map.current?.fitBounds(cityBounds, { padding: 34, duration: 0, maxZoom: 12 })}>
            <LocateFixed size={19} aria-hidden="true" />
          </button>
          <button type="button" className="directory-area-button" onClick={() => {
            const area = map.current?.getBounds();
            if (area) onSearchArea([area.getWest(), area.getSouth(), area.getEast(), area.getNorth()]);
          }}><Scan size={17} aria-hidden="true" /> جست‌وجو در این محدوده</button>
        </div>}
      </div>
      <div className="directory-map-credit" dir="ltr" lang="en">
        <a href="https://openfreemap.org/">OpenFreeMap</a>
        <span>© <a href="https://openmaptiles.org/">OpenMapTiles</a></span>
        <span>Data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></span>
      </div>
    </div>
  );
}
