import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { useLandFeatures } from "../hooks/useLandGeometry";
import {
  viewDefinitions,
  landPath,
  projectCity,
  germanCityIds,
} from "../utils/mapViews";
import type { MapView } from "../utils/mapViews";
import { Gallery } from "../components/Gallery";

const viewOrder: MapView[] = ["world", "europe", "germany"];

// World-view cluster: all European cities collapse into one labeled group marker.
// Position is the centroid of the European city coordinates.
const EUROPE_CLUSTER = {
  id: "europe-cluster",
  longitude: 10.5,
  latitude: 50.0,
  targetView: "europe" as MapView,
};

export function PlacesPage() {
  const { locale, t, resolve } = useLanguage();
  const features = useLandFeatures();
  const [view, setView] = useState<MapView>("world");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const { width, height } = viewDefinitions[view];

  const landPaths = useMemo(() => {
    if (!features) return [];
    return features.map((feature, i) => ({
      key: i,
      d: landPath(view, feature),
    }));
  }, [features, view]);

  const citiesInView = useMemo(() => {
    if (view === "world") {
      return site.places.filter((p) => !isEuropeanClustered(p));
    }
    if (view === "europe") {
      return site.places.filter(
        (p) => isEuropeanClustered(p) && !germanCityIds.has(p.id),
      );
    }
    return site.places.filter((p) => germanCityIds.has(p.id));
  }, [view]);

  const selected = site.places.find((p) => p.id === selectedId) ?? null;

  const selectCity = (id: string) => {
    setSelectedId(id);
    setPhotoIndex(0);
  };

  const cityList = site.places.map((place) => ({
    id: place.id,
    label: `${resolve(place.name)}, ${resolve(place.country)}`,
    count: place.photos.length,
  }));

  const viewButtonClass = (active: boolean) =>
    `rounded px-4 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon ${
      active
        ? "bg-cobalt text-ivory font-semibold"
        : "text-cobalt hover:bg-parchment/40"
    }`;

  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-cobalt">{t("places")}</h1>
        <p className="mt-3 leading-relaxed text-charcoal/90">
          {site.placesIntro[locale]}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={t("mapViewLabel")}
        className="inline-flex gap-1 rounded-lg border border-parchment bg-white/60 p-1"
      >
        {viewOrder.map((v) => (
          <button
            key={v}
            role="tab"
            type="button"
            aria-selected={view === v}
            onClick={() => setView(v)}
            className={viewButtonClass(view === v)}
          >
            {t(`view${v.charAt(0).toUpperCase()}${v.slice(1)}`)}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-parchment bg-white/60 p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label={t("selectCity")}
        >
          <rect width={width} height={height} fill="#DCE6EE" rx="6" />
          {landPaths.map(({ key, d }) =>
            d ? (
              <path key={key} d={d} fill="#D8CEB5" stroke="#C4B89C" strokeWidth="0.5" />
            ) : null,
          )}

          {view === "world" && (
            <ClusterMarker
              x={viewDefinitions.world.projection([EUROPE_CLUSTER.longitude, EUROPE_CLUSTER.latitude])![0]}
              y={viewDefinitions.world.projection([EUROPE_CLUSTER.longitude, EUROPE_CLUSTER.latitude])![1]}
              label={t("europeanCitiesCluster")}
              count={site.places.filter(isEuropeanClustered).length}
              onSelect={() => setView("europe")}
              openLabel={t("openGallery")}
            />
          )}

          {view === "europe" && (
            <ClusterMarker
              x={viewDefinitions.europe.projection([10.2, 50.6])![0]}
              y={viewDefinitions.europe.projection([10.2, 50.6])![1]}
              label={t("germanCitiesCluster")}
              count={germanCityIds.size}
              onSelect={() => setView("germany")}
              openLabel={t("openGallery")}
            />
          )}

          {citiesInView.map((place) => {
            const point = projectCity(view, place);
            if (!point) return null;
            return (
              <Marker
                key={place.id}
                x={point.x}
                y={point.y}
                name={resolve(place.name)}
                active={selectedId === place.id}
                onSelect={() => selectCity(place.id)}
                label={t("openGallery")}
              />
            );
          })}
        </svg>
      </div>

      <section aria-label={t("selectCity")}>
        <h2 className="text-lg font-semibold text-cobalt mb-3">{t("selectCity")}</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {cityList.map((city) => (
            <li key={city.id}>
              <button
                type="button"
                onClick={() => selectCity(city.id)}
                aria-pressed={selectedId === city.id}
                className={`w-full rounded border px-3 py-2 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon ${
                  selectedId === city.id
                    ? "border-persimmon bg-persimmon/10 font-semibold text-persimmon"
                    : "border-parchment bg-white/60 text-cobalt hover:border-persimmon hover:text-persimmon"
                }`}
              >
                {city.label}
                <span className="block text-xs text-charcoal/60">
                  {city.count} {city.count === 1 ? "photo" : "photos"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {selected && (
        <Gallery
          city={`${resolve(selected.name)}, ${resolve(selected.country)}`}
          photos={selected.photos}
          index={photoIndex}
          onIndexChange={setPhotoIndex}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}

function isEuropeanClustered(place: { longitude: number; latitude: number; id: string }) {
  return (
    place.longitude < 30 &&
    place.longitude > -10 &&
    place.latitude > 38 &&
    place.latitude < 56
  ) || germanCityIds.has(place.id);
}

function Marker({
  x,
  y,
  name,
  active,
  onSelect,
  label,
}: {
  x: number;
  y: number;
  name: string;
  active: boolean;
  onSelect: () => void;
  label: string;
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="cursor-pointer"
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-label={`${name}. ${label}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
    >
      <circle
        r={active ? 8 : 6}
        fill={active ? "#CB6940" : "#405779"}
        stroke="#FAF8F3"
        strokeWidth="2"
        className="transition-all"
      />
      <title>{name}</title>
    </g>
  );
}

function ClusterMarker({
  x,
  y,
  label,
  count,
  onSelect,
  openLabel,
}: {
  x: number;
  y: number;
  label: string;
  count: number;
  onSelect: () => void;
  openLabel: string;
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="cursor-pointer"
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-label={`${label}. ${openLabel}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
    >
      <circle r="14" fill="#CB6940" fillOpacity="0.25" />
      <circle r="8" fill="#CB6940" stroke="#FAF8F3" strokeWidth="2" />
      <text x="14" y="4" fontSize="12" className="pointer-events-none select-none fill-charcoal">
        {label} ({count})
      </text>
      <title>{label}</title>
    </g>
  );
}
