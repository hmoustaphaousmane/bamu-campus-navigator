"use client";

import { Map as MapLibreMap } from "maplibre-gl";
import { useEffect } from "react";

export default function EntranceMarker({ map }: { map: MapLibreMap }) {
  useEffect(() => {
    const sourceId = "entrance-source";
    const layerId = "entrance-marker";

    let cancelled = false;
    let handleStyleLoad: (() => void) | null = null;

    const addEntranceLayer = (data: unknown) => {
      // Prevent updates after component cleanup
      // and ensure the map style is ready
      if (cancelled || !map.isStyleLoaded()) return;

      try {
        // Prevent duplicate layers and sources
        if (map.getLayer(layerId)) map.removeLayer(layerId);

        if (map.getSource(sourceId)) map.removeSource(sourceId);

        // Add GeoJson source
        map.addSource(sourceId, {
          type: "geojson",
          data,
        });

        // Add entrance symbol (marker) layer
        map.addLayer({
          id: layerId,
          // type: "symbol",
          type: "circle",
          source: sourceId,
          paint: {
            "circle-radius": 9,
            "circle-color": "#e63946",
            "circle-stroke-color": "#ffffff",
            "circle-stroke-width": 2,
          },
          // layout: {
          //   "icon-image": "marker-15", // uses MapLibre's built-in marker sprites. todo: replace with a custom image
          //   "icon-allow-overlap": true,
          // },
        });

        console.log("Entrance marker added successfully.");
      } catch (error) {
        console.error("Entrance marker error:", error);
      }
    };

    const loadEntranceData = async () => {
      try {
        const response = await fetch("/data/entrance.geojson");

        if (!response.ok)
          throw new Error(`GeoJSON request failed: ${response.status}`);

        const data = await response.json();

        if (data?.type !== "FeatureCollection" || !Array.isArray(data.features))
          throw new Error("Invalid entrance GeoJSON");

        if (cancelled) return;

        if (map.isStyleLoaded()) addEntranceLayer(data);
        else {
          handleStyleLoad = () => {
            addEntranceLayer(data);
          };

          map.once("style.load", handleStyleLoad);
        }
      } catch (error) {
        console.error("Entrance marker error:", error);
      }
    };

    loadEntranceData();

    // const flyToEntrance = () => {
    //   map.flyTo({
    //     center: [75.3140017, 19.8930787],
    //     zoom: 17,
    //     essential: true, // keeps the animation when the map is in a background tab
    //   });
    // };

    // Clean-up on unmount (remove source/layer to avoid leaks)
    return () => {
      cancelled = true;

      if (handleStyleLoad) map.off("style.load", handleStyleLoad);

      if (map.getLayer(layerId)) map.removeLayer(layerId);

      if (map.getSource(sourceId)) map.removeLayer(sourceId);
    };
  }, [map]);

  // This component does not rendre anythin itself,
  // it just manipulates the map via the ref
  return null;
}
