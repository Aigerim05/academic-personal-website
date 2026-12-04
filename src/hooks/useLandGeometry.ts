import { useEffect, useState } from "react";

export interface LandGeometry {
  type: string;
  coordinates: unknown;
}

/** Loads the Natural Earth land GeoJSON from the public directory. */
export function useLandGeometry(): LandGeometry[] | null {
  const [features, setFeatures] = useState<LandGeometry[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}maps/ne_110m_land.geojson`)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load map data: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.features)) {
          setFeatures(data.features.map((f: { geometry: LandGeometry }) => f.geometry));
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
