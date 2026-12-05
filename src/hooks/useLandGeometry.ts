import { useEffect, useState } from "react";

export interface LandFeature {
  type: string;
  geometry: GeoJSON.Geometry;
}

export interface LandData {
  features: LandFeature[] | null;
  failed: boolean;
}

/** Loads the Natural Earth land GeoJSON from the public directory.
 *  `features` is null while loading; `failed` is true if the fetch errors out. */
export function useLandFeatures(): LandData {
  const [features, setFeatures] = useState<LandFeature[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}maps/ne_110m_land.geojson`)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load map data: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (data && Array.isArray(data.features)) {
          setFeatures(data.features);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { features, failed };
}
