export interface Point {
  x: number;
  y: number;
}

/** Simple equirectangular projection: lon/lat to SVG coordinates. */
export function equirectangular(
  lon: number,
  lat: number,
  width: number,
  height: number,
  latMax = 84,
  latMin = -60,
  lonMin = -180,
  lonMax = 180,
): Point {
  return {
    x: ((lon - lonMin) / (lonMax - lonMin)) * width,
    y: ((latMax - lat) / (latMax - latMin)) * height,
  };
}

export interface RingBBox {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export function ringToBBox(ring: number[][]): RingBBox {
  let minLon = Infinity;
  let maxLon = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;
  for (const [lon, lat] of ring) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return { minLon, maxLon, minLat, maxLat };
}

/** Converts a GeoJSON Polygon or MultiPolygon to SVG path data. */
export function geoJsonToPath(
  geometry: { type: string; coordinates: unknown },
  width: number,
  height: number,
  latMax = 84,
  latMin = -60,
  lonMin = -180,
  lonMax = 180,
): string {
  const polygons: number[][][][] =
    geometry.type === "Polygon"
      ? [geometry.coordinates as number[][][]]
      : (geometry.coordinates as number[][][][]);
  const paths: string[] = [];
  for (const polygon of polygons) {
    for (const ring of polygon) {
      const segments: string[] = [];
      let last: Point | null = null;
      for (const [lon, lat] of ring) {
        const p = equirectangular(lon, lat, width, height, latMax, latMin, lonMin, lonMax);
        // Break the path when a ring crosses the projection edge
        // (e.g. the antimeridian) instead of drawing a streak across the map.
        const jumps = last !== null && Math.abs(p.x - last.x) > (lonMax - lonMin) * 0.5;
        if (!last || jumps) {
          segments.push(`M${p.x.toFixed(2)},${p.y.toFixed(2)}`);
        } else if (Math.abs(p.x - last.x) > 0.05 || Math.abs(p.y - last.y) > 0.05) {
          segments.push(`L${p.x.toFixed(2)},${p.y.toFixed(2)}`);
        }
        last = p;
      }
      if (segments.length > 2) {
        segments.push("Z");
        paths.push(segments.join(""));
      }
    }
  }
  return paths.join(" ");
}
