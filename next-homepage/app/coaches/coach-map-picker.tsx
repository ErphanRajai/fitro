"use client";

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GeoJSONSource, Map as MapLibreMap } from "maplibre-gl";
import type { FeatureCollection, Point, Polygon } from "geojson";
import { createFitroMap } from "../fitro-map";
import { tehran } from "../gyms/directory-data";
import { distanceRing } from "./coach-data";

const radiusSource = "fitro-coach-radius";

export function CoachMapPicker({ point, radius, onPick }: {
  point: [number, number] | null;
  radius: number;
  onPick: (point: [number, number]) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const initial = useRef(point ?? tehran);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, retry] = useState(0);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      map.current?.remove();
      map.current = null;
      setStatus("error");
    }, 20000);
    void createFitroMap(target, controller.signal, { center: initial.current, zoom: 10.8, title: "انتخاب موقعیت روی نقشه" })
      .then(({ instance }) => {
        if (controller.signal.aborted) { instance.remove(); return; }
        map.current = instance;
        instance.on("click", (event) => onPick([event.lngLat.lng, event.lngLat.lat]));
        instance.once("load", () => {
          instance.addSource(radiusSource, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          instance.addLayer({ id: "coach-radius-fill", type: "fill", source: radiusSource, paint: { "fill-color": "#FF4D00", "fill-opacity": 0.13 } });
          instance.addLayer({ id: "coach-radius-line", type: "line", source: radiusSource, paint: { "line-color": "#FF4D00", "line-width": 2 } });
          instance.addLayer({ id: "coach-radius-pin", type: "circle", source: radiusSource,
            filter: ["==", ["geometry-type"], "Point"],
            paint: { "circle-color": "#FF4D00", "circle-radius": 8, "circle-stroke-color": "#fff", "circle-stroke-width": 3 } });
        });
        instance.on("idle", () => {
          if (instance.getSource(radiusSource) && instance.getSource("openmaptiles") &&
              instance.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" }).length) {
            window.clearTimeout(timer);
            setStatus("ready");
          }
        });
      }).catch(() => {
        if (controller.signal.aborted) return;
        window.clearTimeout(timer);
        setStatus("error");
      });
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      map.current?.remove();
      map.current = null;
    };
  }, [attempt, onPick]);

  useEffect(() => {
    const instance = map.current;
    if (status !== "ready" || !instance) return;
    const ring = point ? distanceRing(point, radius) : [];
    const data: FeatureCollection<Polygon | Point> = {
      type: "FeatureCollection",
      features: point ? [
        { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [ring] } },
        { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: point } },
      ] : [],
    };
    instance.getSource<GeoJSONSource>(radiusSource)?.setData(data);
    if (!ring.length) return;
    const padding = 28;
    const { clientWidth, clientHeight } = instance.getContainer();
    const inside = ring.every(([lng, lat]) => {
      const { x, y } = instance.project([lng, lat]);
      return x >= padding && y >= padding && x <= clientWidth - padding && y <= clientHeight - padding;
    });
    if (!inside) {
      const lngs = ring.map(([lng]) => lng);
      const lats = ring.map(([, lat]) => lat);
      instance.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], {
        padding, duration: 0, maxZoom: 13,
      });
    }
  }, [point, radius, status]);

  return (
    <>
      <div className="coach-map-view" data-status={status}>
        <div className="coach-map-canvas" ref={container} />
        {status !== "ready" && <div className="coach-map-state" role="status">
          <MapPin size={22} aria-hidden="true" />
          {status === "loading" ? "در حال بارگذاری نقشه…" : "نقشه بارگذاری نشد."}
          {status === "error" && <button className="text-link" type="button" onClick={() => {
            setStatus("loading");
            retry((n) => n + 1);
          }}>تلاش دوباره</button>}
        </div>}
      </div>
      {status === "ready" && <button className="text-link coach-map-center" type="button" onClick={() => {
        const center = map.current?.getCenter();
        if (center) onPick([center.lng, center.lat]);
      }}>انتخاب مرکز نقشه</button>}
    </>
  );
}
