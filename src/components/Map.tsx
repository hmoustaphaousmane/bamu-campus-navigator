"use client";

import { useEffect, useRef, useState } from "react";
import { Map, Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import EntranceMarker from "./EntranceMarker";

// Configure the MapLibre v6 worker for Next.js/Turbopack
setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url,
  ).toString(),
);

export default function MapComponent() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null); // Actual MapLibre map instance
  const [mapInstance, setMapInstance] = useState<MapLibreMap | null>(null);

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

    // Store the MapLibre instance
    mapRef.current = map;

    const handleLoad = () => {
      console.log("MapLibre map loaded successfully");
      setMapInstance(map);
    };

    const handleError = (event: { error?: Error }) => {
      console.error("MapLibre error:", event.error);
    };

    map.on("load", handleLoad);
    map.on("error", handleError);

    return () => {
      map.off("load", handleLoad);
      map.off("error", handleError);

      if (mapRef.current === map) mapRef.current = null;

      map.remove();
    };
  }, []);

  return (
    <>
      <div
        ref={mapContainer}
        style={{
          width: "100%",
          height: "500px",
        }}
      />

      {mapInstance && <EntranceMarker map={mapInstance} />}
    </>
  );
}
