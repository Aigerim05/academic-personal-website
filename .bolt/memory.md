# Project memory

## Product intent & audience

- Personal multilingual (English, Russian, Kazakh) personal/academic portfolio site for a researcher; includes projects, places visited (world map), photo gallery, news, and an about page.

## Brand personality & voice

- Academic, professional style — visually approved and to be preserved.

## Visual design & UX direction

- Approved visual baseline: current design, typography, color palette, page layouts. Do not redesign without explicit instruction.
- World map: equirectangular 360:144 ratio in a 1000×520 viewBox; shared projection for land, markers, and inset highlight; antimeridian path-breaking; clipped Europe inset with dashed outline on main map.
- Europe inset city labels: manual per-city offsets + leader lines for clustered cities (Bonn, Cologne, Düsseldorf, Bochum, Prague, Amsterdam); preserve accessible alternative city list.
- Project cards: `object-contain` on white panel (never `object-cover` for logos), consistent card height and existing grid.
- Header: desktop single-row nav at `lg` breakpoint (Kazakh labels are long); hamburger below `lg`; keep keyboard focus indicators.
- Gallery: photos capped at ~70% viewport height, width auto, no distortion/cropping; keep navigation, close button, captions, counter.
- News dates: localized "month year" via `Intl` per language; keep chronological sort and 5-entry limit.

## Decisions, constraints & rationale

- Academic title: "Senior Information Systems Student & Researcher" (with RU/KZ translations).
- No new dependencies unless strictly necessary; no unrelated component changes; don't publish.
- Run tests, typecheck, and production build after changes and report actual results.
- Iteration 1 baseline: 13/13 tests pass, typecheck clean, build succeeds (~208.9 kB JS).
- Test fixes were selector/rerender corrections only, not behavior changes.

## Open questions & assumptions

- Gallery caption texts are empty in content file; counter shown as fallback — captions may need content later.
- Inset label layout is manually tuned; may need adjustment if new cities are added.
- Fonts load from Google Fonts at runtime (external dependency).