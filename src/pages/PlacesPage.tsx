import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { useLandGeometry } from "../hooks/useLandGeometry";
import { geoJsonToPath, equirectangular, type Point } from "../utils/mapProjection";
import { Gallery } from "../components/Gallery";

// Equirectangular map: 360° longitude over 144° latitude (84°N to 60°S)
// keeps the correct 360:144 aspect ratio, so land shapes are not stretched.
const MAP_WIDTH = 1000;
const MAP_HEIGHT = 400;

const LAT_MAX = 84;
const LAT_MIN = -60;
const LON_MIN = -180;
const LON_MAX = 180;

// Inset covers Western/Central Europe where markers cluster.
const INSET = { lonMin: -10, lonMax: 25, latMin: 38, latMax: 56 };
const INSET_X = 620;
const INSET_Y = 170;
const INSET_W = 360;
const INSET_H = 185;

const insetInView = (lon: number, lat: number) =>
  lon >= INSET.lonMin && lon <= INSET.lonMax && lat >= INSET.latMin && lat <= INSET.latMax;

function projectInset(lon: number, lat: number): Point {
  return {
    x: INSET_X + ((lon - INSET.lonMin) / (INSET.lonMax - INSET.lonMin)) * INSET_W,
    y: INSET_Y + ((INSET.latMax - lat) / (INSET.latMax - INSET.latMin)) * INSET_H,
  };
}

// Manual placement for the closely spaced European cities inside the inset:
// marker offsets (from the true projected point) with leader lines and
// per-city label anchors keep every city individually readable and selectable.
interface InsetCityLayout {
  dx: number;
  dy: number;
  labelDx: number;
  labelDy: number;
  labelAnchor: "start" | "middle" | "end";
}

const insetLayout: Record<string, InsetCityLayout> = {
  amsterdam: { dx: 0, dy: 0, labelDx: 0, labelDy: -14, labelAnchor: "middle" },
  bochum: { dx: 34, dy: -36, labelDx: 0, labelDy: 18, labelAnchor: "middle" },
  dusseldorf: { dx: -52, dy: 6, labelDx: -10, labelDy: 4, labelAnchor: "end" },
  cologne: { dx: 27, dy: 5, labelDx: 11, labelDy: 4, labelAnchor: "start" },
  bonn: { dx: -50, dy: 32, labelDx: 0, labelDy: 22, labelAnchor: "middle" },
  dresden: { dx: 0, dy: 0, labelDx: 0, labelDy: -14, labelAnchor: "middle" },
  prague: { dx: 0, dy: 0, labelDx: 12, labelDy: 8, labelAnchor: "start" },
  budva: { dx: 0, dy: 0, labelDx: 0, labelDy: -14, labelAnchor: "middle" },
};

export function PlacesPage() {
  const { locale, t, resolve } = useLanguage();
  const geometries = useLandGeometry();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const mainPaths = useMemo(() => {
    if (!geometries) return [];
    return geometries.map((geometry, i) => ({
      key: i,
      d: geoJsonToPath(geometry, MAP_WIDTH, MAP_HEIGHT, LAT_MAX, LAT_MIN, LON_MIN, LON_MAX),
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

  const mainCities = site.places.filter(
    (place) => !insetInView(place.longitude, place.latitude),
  );
  const insetCities = site.places.filter((place) =>
    insetInView(place.longitude, place.latitude),
  );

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
          <defs>
            <clipPath id="inset-clip">
              <rect x={INSET_X} y={INSET_Y} width={INSET_W} height={INSET_H} rx="6" />
            </clipPath>
          </defs>

          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#EFE9DC" rx="6" />
          {mainPaths.map(({ key, d }) => (
            <path key={key} d={d} fill="#D8CEB5" stroke="#C4B89C" strokeWidth="0.5" />
          ))}

          {/* Highlights the region shown enlarged in the inset */}
          <rect
            x={equirectangular(INSET.lonMin, 0, MAP_WIDTH, MAP_HEIGHT, LAT_MAX, LAT_MIN, LON_MIN, LON_MAX).x}
            y={equirectangular(0, INSET.latMax, MAP_WIDTH, MAP_HEIGHT, LAT_MAX, LAT_MIN, LON_MIN, LON_MAX).y}
            width={((INSET.lonMax - INSET.lonMin) / (LON_MAX - LON_MIN)) * MAP_WIDTH}
            height={((INSET.latMax - INSET.latMin) / (LAT_MAX - LAT_MIN)) * MAP_HEIGHT}
            fill="none"
            stroke="#A34E2C"
            strokeWidth="1"
            strokeDasharray="4 3"
          />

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
            <g clipPath="url(#inset-clip)">
              {insetPaths.map(({ key, d }) => (
                <path key={key} d={d} fill="#D8CEB5" stroke="#C4B89C" strokeWidth="0.8" />
              ))}
              {insetCities.map((place) => {
                const layout = insetLayout[place.id];
                const truePoint = projectInset(place.longitude, place.latitude);
                if (!layout || (layout.dx === 0 && layout.dy === 0)) return null;
                return (
                  <line
                    key={`leader-${place.id}`}
                    x1={truePoint.x + layout.dx}
                    y1={truePoint.y + layout.dy}
                    x2={truePoint.x}
                    y2={truePoint.y}
                    stroke="#A34E2C"
                    strokeWidth="0.9"
                  />
                );
              })}
            </g>
          </g>

          {/* Markers outside the inset region (on main map) */}
          {mainCities.map((place) => {
            const { x, y } = equirectangular(
              place.longitude,
              place.latitude,
              MAP_WIDTH,
              MAP_HEIGHT,
              LAT_MAX,
              LAT_MIN,
              LON_MIN,
              LON_MAX,
            );
            return (
              <Marker
                key={place.id}
                x={x}
                y={y}
                name={resolve(place.name)}
                active={selectedId === place.id}
                onSelect={() => selectCity(place.id)}
              />
            );
          })}

          {/* Markers inside the inset region */}
          {insetCities.map((place) => {
            const layout = insetLayout[place.id] ?? { dx: 0, dy: 0, labelDx: 0, labelDy: -14, labelAnchor: "middle" as const };
            const truePoint = projectInset(place.longitude, place.latitude);
            return (
              <Marker
                key={place.id}
                x={truePoint.x + layout.dx}
                y={truePoint.y + layout.dy}
                name={resolve(place.name)}
                active={selectedId === place.id}
                onSelect={() => selectCity(place.id)}
                labelDx={layout.labelDx}
                labelDy={layout.labelDy}
                labelAnchor={layout.labelAnchor}
                small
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

function Marker({
  x,
  y,
  name,
  active,
  onSelect,
  labelDx = 0,
  labelDy = -12,
  labelAnchor = "middle",
  small = false,
}: {
  x: number;
  y: number;
  name: string;
  active: boolean;
  onSelect: () => void;
  labelDx?: number;
  labelDy?: number;
  labelAnchor?: "start" | "middle" | "end";
  small?: boolean;
}) {
  const radius = small ? (active ? 6 : 4.5) : active ? 8 : 6;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        r={radius}
        fill={active ? "#CB6940" : "#405779"}
        stroke="#FAF8F3"
        strokeWidth="2"
        className="cursor-pointer transition-all"
      />
      <circle r="14" fill="transparent" className="cursor-pointer" onClick={onSelect} />
      <text
        x={labelDx}
        y={labelDy}
        textAnchor={labelAnchor}
        className="pointer-events-none select-none fill-charcoal"
        fontSize="11"
        fontWeight={active ? 600 : 400}
      >
        {name}
      </text>
      <title>{name}</title>
    </g>
  );
}
