import { useCallback, useEffect } from "react";
import type { PlacePhoto } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

interface GalleryProps {
  city: string;
  photos: PlacePhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function Gallery({ city, photos, index, onIndexChange, onClose }: GalleryProps) {
  const { locale, t } = useLanguage();

  const previous = useCallback(() => {
    onIndexChange((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onIndexChange]);

  const next = useCallback(() => {
    onIndexChange((index + 1) % photos.length);
  }, [index, photos.length, onIndexChange]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, previous, next]);

  if (photos.length === 0) {
    return (
      <div
        role="dialog"
        aria-label={`${city} — ${t("photoPending")}`}
        className="rounded-lg border border-parchment bg-white/60 p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-cobalt">{city}</h3>
          <CloseButton onClose={onClose} label={t("close")} />
        </div>
        <p className="mt-4 text-sm text-charcoal/70">{t("photoPending")}</p>
      </div>
    );
  }

  const photo = photos[index];
  const caption = photo.caption[locale].trim();
  const alt = photo.alt[locale].trim() || `${city} — ${index + 1}/${photos.length}`;

  return (
    <div
      role="dialog"
      aria-label={`${city} — photo gallery`}
      className="rounded-lg border border-parchment bg-white/60 p-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-cobalt">{city}</h3>
        <CloseButton onClose={onClose} label={t("close")} />
      </div>
      <div className="relative mt-3">
        <img
          src={photo.src}
          alt={alt}
          className="mx-auto max-h-[70vh] w-auto max-w-full rounded object-contain bg-parchment/30"
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              aria-label={t("previous")}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 px-3 py-2 text-cobalt shadow hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("next")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 px-3 py-2 text-cobalt shadow hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </>
        )}
      </div>
      <p className="mt-2 text-center text-sm text-charcoal/80">
        {caption || `${index + 1} / ${photos.length}`}
      </p>
    </div>
  );
}

function CloseButton({ onClose, label }: { onClose: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label={label}
      className="rounded px-3 py-1.5 text-sm text-cobalt hover:bg-parchment/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon"
    >
      {label}
    </button>
  );
}
