# Project memory

## Product intent & audience

- Personal multilingual (English, Russian, Kazakh) portfolio site for a researcher ("Senior Information Systems Student & Researcher", with RU/KZ translations); pages: About, Projects, Places (regional maps), Gallery, News, Communities. Deployed target: InfinityFree static hosting.
- Content-driven requirements live in `docs/requirements.md` (FR-01–20, NFR-03/05, AC-12/13); design docs include EXIF-stripping privacy requirement.

## Brand personality & voice

- Academic, professional style — approved baseline; no redesign without explicit instruction.

## Visual design & UX direction

- Places map: three nested views (World → Europe inset with dashed outline → Germany via cluster), shared d3-geo projection, equirectangular 360:144 in 1000×520 viewBox, antimeridian path-breaking; real Natural Earth GeoJSON.
- Permanent localized (EN/RU/KZ) city labels with ivory outline; per-view manual offsets (Bonn below, Düsseldorf left, Dresden right); persimmon leader lines only for large offsets. Offsets tuned for current ten cities.
- Cluster markers open next view; city selection opens gallery; accessible city list below map.
- View switcher uses `role="tablist"`/`tab`; map SVG currently has `role="img"` (flagged F-04 — may change to `role="group"`).
- Project cards: `object-contain` on white panel (never `object-cover`), consistent card heights.
- Header: single-row nav at `lg` (long Kazakh labels), hamburger below `lg`; gallery photos capped ~70% viewport height, width auto, Escape/arrow keyboard support.
- Hash routing; localized "month year" dates via `Intl`; 5-entry news limit, descending order.

## Decisions, constraints & rationale

- No new dependencies unless strictly necessary; no unrelated component changes; don't publish/deploy; read-only review requested before any fixes — owner decides which findings to accept.
- Run tests, typecheck, and production build after changes; report actual results only (no unverified manual/browser claims).
- Baseline after final review: 23/23 tests (5 files), typecheck clean, build 231.78 kB JS / 13.83 kB CSS; `npm audit --omit=dev` run.
- react-router-dom 6.28 has known audit advisories (open-redirect, ReDoS); exploitability low here (static routes, HashRouter). Upgrade to v7 vs. accept risk is owner's call.
- Removed orphaned `mapProjection.ts` earlier; no dependencies added. `@types/d3-geo` sits in `dependencies` (should be dev).
- Static hosting constraints: relative base, no backend, no analytics/secrets.

## Open questions & assumptions

- Open review findings awaiting owner decisions: F-01 (3.5 MB portrait, 5.5 MB places images need resizing), F-02 (EXIF not stripped), F-04/F-05 (map a11y: `role="img"` + missing focus styles), F-06 (tabs arrow keys vs. `aria-pressed` buttons), F-07 (dialog lacks `aria-modal`/focus management), F-08 (meta description not translated), F-09 (silent map fetch failure), F-12 (header brand hardcoded to EN), F-13 (no lazy loading/dimensions), F-14 (README outdated), F-15 (Google Fonts at runtime — optional self-host).
- Coverage gaps identified: language restore from localStorage, gallery keyboard behavior, null organizationLink rendering, timeline ordering, map failure fallback.
- Gallery captions empty in content; counter shown as fallback.
- Browser-based checks (contrast, screen reader, mobile overflow) never executed — remain unverified.
- Fonts load from Google Fonts at runtime (external dependency); EXIF/private metadata assumptions depend on final image re-export.