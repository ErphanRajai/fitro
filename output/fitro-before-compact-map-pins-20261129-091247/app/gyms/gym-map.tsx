"use client";

import { Activity, Dumbbell, LocateFixed, MapPin, Scan, Swords, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import { createFitroMap, type MapLibrary } from "../fitro-map";
import { tehran, type Bounds, type Gym } from "./directory-data";
import { venueSports, type PublicVenue } from "./tehran-venues";

function PadelIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <ellipse cx="14" cy="9" rx="6" ry="7" transform="rotate(35 14 9)" /><path d="m9 14-5 7m7-12h.01m3 2h.01m2-5h.01" />
  </svg>;
}

const icons = { strength: Dumbbell, swimming: Waves, padel: PadelIcon, combat: Swords, crossfit: Activity };
const cityBounds: [[number, number], [number, number]] = [[51.31968, 35.65828], [51.48449, 35.78261]];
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
  const [iconTargets, setIconTargets] = useState<{ venue: PublicVenue; element: HTMLButtonElement }[]>([]);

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
        instance.fitBounds(cityBounds, { padding: 48, duration: 0, maxZoom: 12 });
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

    const targets: typeof iconTargets = [];
    const entries = [...gyms.map((gym) => ({ gym, venue: undefined })), ...publicVenues.map((venue) => ({ gym: venue, venue }))];
    for (const { gym, venue } of entries) {
      if (!gym.coordinates) continue;
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "directory-map-pin";
      if (venue) {
        pin.dataset.publicVenue = "true";
        pin.setAttribute("aria-label", `${gym.title}، ${venueSports[venue.icon]}`);
        targets.push({ venue, element: pin });
      } else {
        pin.setAttribute("aria-label", gym.title);
      }
      pin.addEventListener("click", () => onSelect(gym.id));
      const marker = new maplibre.Marker({ element: pin }).setLngLat(gym.coordinates).addTo(instance);
      activeMarkers.set(gym.id, marker);
    }
    setIconTargets(targets);
    return () => {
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
    <div className="directory-map" data-status={status}>
      <div ref={container} className="directory-map-canvas" aria-label="نقشهٔ باشگاه‌ها در تهران" />
      {status === "ready" && iconTargets.map(({ venue, element }) => {
        const Icon = icons[venue.icon];
        return createPortal(<Icon size={18} aria-hidden="true" />, element, venue.id);
      })}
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
          onClick={() => map.current?.fitBounds(cityBounds, { padding: 48, duration: 0, maxZoom: 12 })}>
          <LocateFixed size={19} aria-hidden="true" />
        </button>
        <button type="button" className="directory-area-button" onClick={() => {
          const area = map.current?.getBounds();
          if (area) onSearchArea([area.getWest(), area.getSouth(), area.getEast(), area.getNorth()]);
        }}><Scan size={17} aria-hidden="true" /> جست‌وجو در این محدوده</button>
      </div>}
    </div>
  );
}
