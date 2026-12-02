"use client";

import { LocateFixed, MapPin, Scan } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import { createFitroMap, type MapLibrary } from "../fitro-map";
import { tehran, type Bounds, type Gym } from "./directory-data";

export function GymMap({ gyms, selected, bounds, onSelect, onSearchArea }: {
  gyms: Gym[];
  selected: Gym | undefined;
  bounds: Bounds | null;
  onSelect: (id: string) => void;
  onSearchArea: (bounds: Bounds) => void;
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
          center: tehran, zoom: 11.4, title: "نقشهٔ باشگاه‌ها",
        });
        if (request.signal.aborted) { instance.remove(); return; }
        library.current = maplibre;
        map.current = instance;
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

    for (const gym of gyms) {
      if (!gym.coordinates) continue;
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "directory-map-pin";
      pin.setAttribute("aria-label", gym.title);
      pin.addEventListener("click", () => onSelect(gym.id));
      const marker = new maplibre.Marker({ element: pin }).setLngLat(gym.coordinates).addTo(instance);
      activeMarkers.set(gym.id, marker);
    }
    return () => {
      for (const marker of activeMarkers.values()) marker.remove();
      activeMarkers.clear();
    };
  }, [gyms, onSelect, status]);

  useEffect(() => {
    if (status !== "ready" || !bounds) return;
    const [west, south, east, north] = bounds;
    map.current?.fitBounds([[west, south], [east, north]], { padding: 20, duration: 0, maxZoom: 15 });
  }, [bounds, status]);

  useEffect(() => {
    for (const [id, marker] of markers.current) {
      marker.getElement().setAttribute("aria-pressed", String(id === selected?.id));
    }
  }, [gyms, selected, status]);

  useEffect(() => {
    if (status === "ready" && selected?.coordinates) {
      map.current?.jumpTo({ center: selected.coordinates });
    }
  }, [selected, status]);

  return (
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
        </div>
      )}
      {status === "ready" && <div className="directory-map-actions">
        <button className="icon-button" type="button" aria-label="بازگشت به تهران"
          onClick={() => map.current?.jumpTo({ center: tehran, zoom: 11.4 })}>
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
