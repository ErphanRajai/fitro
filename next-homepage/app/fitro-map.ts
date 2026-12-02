import type { StyleSpecification } from "maplibre-gl";

const mapStyle = "https://tiles.openfreemap.org/styles/liberty";
const labelSources = new Set(["place", "transportation_name", "poi", "water_name", "waterway", "aerodrome_label"]);
const roadColors: Record<string, string> = {
  "#e9ac77": "#d8c6a9",
  "#fea": "#f7efd8",
  "#fff4c6": "#f7efd8",
  "#fc8": "#f3d5a8",
  "#ffdaa6": "#f3d5a8",
};
export type MapLibrary = typeof import("maplibre-gl");

export async function createFitroMap(container: HTMLDivElement, signal: AbortSignal, { center, zoom, title, theme = "light" }: {
  center: [number, number];
  zoom: number;
  title: string;
  theme?: "light" | "dark";
}) {
  const [maplibre, response] = await Promise.all([
    import("maplibre-gl"),
    fetch(theme === "dark" ? "https://tiles.openfreemap.org/styles/dark" : mapStyle, { signal }),
  ]);
  if (!response.ok) throw new Error("Map style request failed");
  const style = await response.json() as StyleSpecification;
  signal.throwIfAborted();
  for (const layer of style.layers) {
    if (layer.type === "symbol" && layer["source-layer"] && labelSources.has(layer["source-layer"]) &&
        layer.layout?.["text-field"] && !layer.id.includes("shield")) {
      layer.layout["text-field"] = ["coalesce", ["get", "name:fa"], ["get", "name:nonlatin"], ["get", "name"], ["get", "name_en"]];
      if (theme === "dark" && layer["source-layer"] === "place") {
        layer.paint = { ...layer.paint, "text-color": "#d5d8dc", "text-halo-color": "#16181b", "text-halo-width": 1.2 };
      }
    }
    const color = layer.type === "line" && layer["source-layer"] === "transportation" && layer.paint?.["line-color"];
    if (theme === "light" && layer.type === "line" && layer.paint && typeof color === "string" && roadColors[color]) {
      layer.paint["line-color"] = roadColors[color];
    }
  }

  // Resolve the bundled worker explicitly because Next serves the main module from a chunk.
  maplibre.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);
  const instance = new maplibre.Map({
    container,
    style,
    center,
    zoom,
    maxZoom: 18,
    minZoom: 3,
    renderWorldCopies: false,
    dragRotate: false,
    pitchWithRotate: false,
    cooperativeGestures: true,
    locale: {
      "NavigationControl.ZoomIn": "بزرگ‌نمایی",
      "NavigationControl.ZoomOut": "کوچک‌نمایی",
      "Map.Title": title,
      "CooperativeGesturesHandler.WindowsHelpText": "برای بزرگ‌نمایی، Ctrl را نگه دار و اسکرول کن.",
      "CooperativeGesturesHandler.MacHelpText": "برای بزرگ‌نمایی، ⌘ را نگه دار و اسکرول کن.",
      "CooperativeGesturesHandler.MobileHelpText": "برای جابه‌جایی نقشه، از دو انگشت استفاده کن.",
    },
    attributionControl: theme === "dark" ? false : { compact: false },
  });
  instance.touchZoomRotate.disableRotation();
  instance.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-left");
  return { instance, maplibre };
}
