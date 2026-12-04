import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { useLandGeometry } from "../hooks/useLandGeometry";
import { geoJsonToPath, equirectangular } from "../utils/mapProjection";
import { Gallery } from "../components/Gallery";

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 520;

// Inset covers Western/Central Europe where markers cluster.
const INSET = { lonMin: -10, lonMax: 25, latMin: 38, latMax: 56 };
const INSET_X = 620;
const INSET_Y = 300;
const INSET_W = 360;
const INSET_H = 200;
const insetInView = (lon: number, lat: number) =>
  lon >= INSET.lonMin && lon <= INSET.lonMax && lat >= INSET.latMin && lat <= INSET.latMax;

function projectInset(lon: number, lat: number) {
  return {
    x: INSET_X + ((lon - INSET.lonMin) / (INSET.lonMax - INSET.lonMin)) * INSET_W,
    y: INSET_Y + ((INSET.latMax - lat) / (INSET.latMax - INSET.latMin)) * INSET_H,
  };
}

export function PlacesPage() {
  const { locale, t, resolve } = useLanguage();
  const geometries = useLandGeometry();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const mainPaths = useMemo(() => {
    if (!geometries) return [];
    return geometries.map((geometry, i) => ({
      key: i,
      d: geoJsonToPath(geometry, MAP_WIDTH, MAP_HEIGHT),
    }));
  }, [geometries]);

  const insetPaths = useMemo(() => {
    if (!geometries) return [];
    return geometries.map((geometry, i) => ({
      key: i,
      d: geoJsonToPath(
        geometry,
        INSET_W,
        INSET_H,
        INSET.latMax,
        INSET.latMin,
        INSET.lonMin,
        INSET.lonMax,
      ),
    }));
  }, [geometries]);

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

  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-cobalt">{t("places")}</h1>
        <p className="mt-3 leading-relaxed text-charcoal/90">
          {site.placesIntro[locale]}
        </p>
      </div>

      <div className="rounded-lg border border-parchment bg-white/60 p-3">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="h-auto w-full"
          role="img"
          aria-label={t("selectCity")}
        >
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#EFE9DC" rx="6" />
          {mainPaths.map(({ key, d }) => (
            <path key={key} d={d} fill="#D8CEB5" stroke="#C4B89C" strokeWidth="0.5" />
          ))}

          {/* Regional inset for closely spaced European cities */}
          <g>
            <rect
              x={INSET_X}
              y={INSET_Y}
              width={INSET_W}
              height={INSET_H}
              rx="6"
              fill="#F5F1E6"
              stroke="#C4B89C"
              strokeWidth="1.5"
            />
            {insetPaths.map(({ key, d }) => (
              <path key={key} d={d} fill="#D8CEB5" stroke="#C4B89C" strokeWidth="0.8" />
            ))}
          </g>

          {/* Markers outside the inset region (on main map) */}
          {site.places
            .filter((place) => !insetInView(place.longitude, place.latitude))
            .map((place) => {
              const { x, y } = equirectangular(
                place.longitude,
                place.latitude,
                MAP_WIDTH,
                MAP_HEIGHT,
              );
              return <Marker key={place.id} x={x} y={y} id={place.id} name={resolve(place.name)} active={selectedId === place.id} onSelect={() => selectCity(place.id)} />;
            })}

          {/* Markers inside the inset region */}
          {site.places
            .filter((place) => insetInView(place.longitude, place.latitude))
            .map((place) => {
              const { x, y } = projectInset(place.longitude, place.latitude);
              return <Marker key={place.id} x={x} y={y} id={place.id} name={resolve(place.name)} active={selectedId === place.id} onSelect={() => selectCity(place.id)} />;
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

function Marker({
  x,
  y,
  id,
  name,
  active,
  onSelect,
}: {
  x: number;
  y: number;
  id: string;
  name: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        r={active ? 8 : 6}
        fill={active ? "#CB6940" : "#405779"}
        stroke="#FAF8F3"
        strokeWidth="2"
        className="cursor-pointer transition-all"
      />
      <circle r="14" fill="transparent" className="cursor-pointer" onClick={onSelect} />
      <text
        y="-12"
        textAnchor="middle"
        className="pointer-events-none select-none fill-charcoal"
        fontSize="12"
        fontWeight={active ? 600 : 400}
      >
        {name}
      </text>
      <title>{name}</title>
    </g>
  );
}
