"use client";

import { useEffect, useRef } from "react";
import { Map, setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// Configure the MapLibre v6 worker for Next.js/Turbopack
setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url,
  ).toString(),
);

export default function MapComponent() {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const key = process.env.NEXT_PUBLIC_MAPTILER_KEY;

    if (!key) {
      console.error("MapTiler API key is missing");
      return;
    }

    const map = new Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${key}`, // todo: replace with an OSM-compatible
      // style: "https://cdn.jsdelivr.net/gh/maplibre/maplibre-gl-style-sources@main/openmaptiles/style.json?secure=false",
      center: [75.3140017, 19.8930787],
      zoom: 15,
      pitch: 0,
      bearing: 0,
    });

    map.on("load", () => {
      console.log("MapLibre map loaded successfully");
    });

    map.on("error", (event) => {
      console.error("MapLibre error:", event.error);
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "500px",
      }}
    />
  );
}
