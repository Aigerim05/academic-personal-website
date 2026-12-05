# Project memory

## Product intent & audience

- Personal multilingual (English, Russian, Kazakh) portfolio site for a researcher; includes projects, places visited (regional maps), photo gallery, news, and an about page.

## Brand personality & voice

- Academic, professional style — visually approved and to be preserved.

## Visual design & UX direction

- Approved visual baseline: current design, typography, color palette, page layouts. Do not redesign without explicit instruction.
- Places page map architecture: three nested regional views — World, Europe (inset with dashed outline on main map), and Germany (opened via cluster selection). Shared projection for land, markers, and inset highlight; equirectangular 360:144 ratio in 1000×520 viewBox; antimeridian path-breaking.
- Permanent city labels next to markers in all three views, using localized names (EN/RU/KZ); ivory outline under text for legibility over land/water; small per-view manual offsets prevent overlaps (Bonn below marker, Düsseldorf left, Dresden right); subtle persimmon leader lines only when offset is large.
- Cluster markers (European cities in World view, German cities in Europe view) open the next regional view; city selection opens the photo gallery. Keep accessible city list below the map.
- Project cards: `object-contain` on white panel (never `object-cover` for logos), consistent card height and existing grid.
- Header: desktop single-row nav at `lg` breakpoint (long Kazakh labels); hamburger below `lg`; keep keyboard focus indicators.
- Gallery: photos capped at ~70% viewport height, width auto, no distortion/cropping; keep navigation, close button, captions, counter.
- News dates: localized "month year" via `Intl` per language; chronological sort and 5-entry limit.

## Decisions, constraints & rationale

- Academic title: "Senior Information Systems Student & Researcher" (with RU/KZ translations).
- No new dependencies unless strictly necessary; no unrelated component changes; don't publish/deploy.
- Run tests, typecheck, and production build after changes and report actual results.
- Current baseline: 23/23 tests pass (5 files), typecheck clean, build ~232 kB JS / 13.8 kB CSS. Earlier test fixes were selector/rerender corrections only, not behavior changes.
- Removed orphaned custom `mapProjection.ts` utility after inset refactor; no dependencies added.

## Open questions & assumptions

- Gallery caption texts are empty in content file; counter shown as fallback — captions may need content later.
- Label offsets are manually tuned for the current ten cities; new nearby cities may require offset adjustments. Label widths vary slightly per language; ivory outline keeps them legible.
- Fonts load from Google Fonts at runtime (external dependency).