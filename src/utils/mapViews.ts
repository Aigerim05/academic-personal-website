import { geoPath, geoEquirectangular, geoMercator } from "d3-geo";
import type { GeoProjection } from "d3-geo";
import type { LandFeature } from "../hooks/useLandGeometry";
import type { Place } from "../types";

export type MapView = "world" | "europe" | "germany";

export interface ViewDefinition {
  view: MapView;
  width: number;
  height: number;
  projection: GeoProjection;
}

const worldView: ViewDefinition = {
  view: "world",
  width: 1000,
  height: 480,
  projection: geoEquirectangular()
    .scale(1000 / (2 * Math.PI))
    .translate([500, 260])
    .rotate([-10, 0]),
};

const europeView: ViewDefinition = {
  view: "europe",
  width: 640,
  height: 480,
  projection: geoMercator()
    .center([12, 50])
    .scale(900)
    .translate([320, 240]),
};

const germanyView: ViewDefinition = {
  view: "germany",
  width: 640,
  height: 480,
  projection: geoMercator()
    .center([10.2, 50.6])
    .scale(2600)
    .translate([320, 240]),
};

export const viewDefinitions: Record<MapView, ViewDefinition> = {
  world: worldView,
  europe: europeView,
  germany: germanyView,
};

/** Shared d3 path generator for land geometry in a given view. */
export function landPath(view: MapView, feature: LandFeature): string | undefined {
  const generator = geoPath(viewDefinitions[view].projection);
  return generator(feature as never) || undefined;
}

/** Projects city coordinates using the same projection as the land geometry. */
export function projectCity(view: MapView, place: Place): { x: number; y: number } | null {
  const point = viewDefinitions[view].projection([place.longitude, place.latitude]);
  if (!point) return null;
  return { x: point[0], y: point[1] };
}

export const germanCityIds = new Set(["bonn", "cologne", "dusseldorf", "bochum", "dresden"]);
