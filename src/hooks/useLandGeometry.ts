import { useEffect, useState } from "react";

export interface LandFeature {
  type: string;
  geometry: GeoJSON.Geometry;
}

/** Loads the Natural Earth land GeoJSON from the public directory. */
export function useLandFeatures(): LandFeature[] | null {
  const [features, setFeatures] = useState<LandFeature[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}maps/ne_110m_land.geojson`)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load map data: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.features)) {
          setFeatures(data.features);
        }
      })
      .catch(() => {
        if (!cancelled) setFeatures(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return features;
}
