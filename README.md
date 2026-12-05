# Academic personal website

I built a multilingual academic personal website to present my education, research, projects, communities and travel experiences. The website is intended for researchers and the academic community. The approved design baseline (typography, color palette, page layouts) is preserved from the design documentation.

## Architecture

I use React 18 with TypeScript, built with Vite and styled with Tailwind CSS. Routing uses HashRouter with hash-based URLs, which works on InfinityFree static hosting without server rewrite rules. All content lives in `src/content/site.json` in English, Russian and Kazakh; editing that file and rebuilding updates the site without touching UI components. The world map on the Places page is rendered as SVG with d3-geo from the Natural Earth 1:110m land GeoJSON in `public/maps/` (public domain). Poppins and Montserrat are self-hosted in `public/fonts/` under the SIL Open Font License 1.1. The only browser storage is the language preference in localStorage, with a graceful fallback if storage is unavailable.

## Pages

About (default), Education, Research, Projects, Communities and Places. The About page shows my portrait, contacts, biography and the latest five news items as a timeline. Places shows a three-view map (World, Europe, Germany) with city markers, localized labels and photo galleries.

## Commands

- `npm install` — install dependencies.
- `npm run dev` — start the development server.
- `npm run test` — run the Vitest suite once (23 tests).
- `npm run typecheck` — run `tsc --noEmit`.
- `npm run build` — type-check and produce static files in `dist/`.
- `npm run preview` — serve the production build locally.

## Content maintenance

To edit content, change `src/content/site.json` (text, news, projects, places, links, translations) and rebuild. Organization-link keys resolve from `organizationLinks`; a key with a `null` URL renders as plain text instead of a link. To add travel photos, place them in `public/images/places/<city-id>/` and run `python3 scripts/sync_photos.py` to update gallery paths. Photos should be resized and stripped of EXIF metadata before uploading.

## Test results

As of the latest run: TypeScript type-checking passes with no errors, all 23 automated tests pass (navigation, language persistence, news, gallery, places map), and the production build succeeds producing approximately 232 kB of JavaScript and 14 kB of CSS. Dependency audit reports known advisories for react-router 6.x (documented below).

## Known limitations

- npm audit flags react-router 6.x advisories (open redirect via crafted paths, ReDoS in `matchPath`). This site uses only static in-app routes, so the risk is low; the fix requires the breaking React Router 7 major upgrade, which I have deferred.
- Image files are large (the portrait is 3.5 MB) and EXIF metadata is still embedded; I will optimize and strip metadata locally before deployment.
- Browser-based accessibility checks (screen reader, contrast measurement, mobile overflow) have not been formally executed yet.
- Gallery captions are currently empty in the content file, so the gallery shows a photo counter instead.

## Deployment

After `npm run build`, I upload the contents of `dist/` (including the `images/`, `maps/` and `fonts/` directories) to the InfinityFree `htdocs/` directory and test the public HTTPS URL. I do not use any publishing service; the site is a fully static build with no server-side code.

## Documentation

The requirements, design decisions and editable Mermaid diagrams are stored in `docs/`.
