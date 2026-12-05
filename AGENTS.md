# AGENTS.md

## Goal
Build Aigerim Darmesh's original academic personal website from the supplied specification and content. Preserve factual content and external URLs. Do not invent achievements, photographs or research results.

## Scope
Six pages: About, Education, Research, Projects, Communities, Places. English by default, Russian and Kazakh supported. No authentication, backend, database, dark mode, CV download, paid APIs, decorative animation or platform hosting.

## Stack and conventions
React, TypeScript, Vite, Tailwind CSS, HashRouter and Vitest. The Places map uses d3-geo (approved dependency) to render the supplied Natural Earth GeoJSON into three regional views (World, Europe, Germany). Use semantic HTML, reusable components and simple code. Keep content in src/content and assets in public/images. Use localStorage only for language preference, with graceful fallback. Use kk as the Kazakh locale. Fonts (Poppins, Montserrat) are self-hosted in public/fonts under the SIL OFL 1.1 license files kept alongside. Keep dependencies minimal. Do not add secrets or external tracking. Do not overwrite supplied content or documentation. No automatic publication.

## Commands
npm install
npm run dev
npm run build
npm run test (configure a non-watch Vitest command)
npm run typecheck (configure tsc --noEmit or equivalent)

## Acceptance criteria
All six pages are accessible on desktop and mobile. Mobile hamburger provides all six links. Language switching preserves the current route, translates UI and metadata, and persists when storage is available. English is the default. About shows a portrait placeholder or supplied photo, three contact links, biography and latest five news entries in descending order. Education uses a timeline. Research uses paragraphs. Projects uses a responsive grid with the exact supplied links. Communities uses an organization list. Places uses a static illustrated SVG world map, ten selectable cities and an accessible city list; city selection opens its gallery. Gallery supports next/previous, close and captions, and handles missing photos without broken images. Privacy is available in the footer. External links are valid and safe. Keyboard navigation, focus, alt text, contrast and mobile overflow must be checked. Build must produce static dist/ files for InfinityFree htdocs. Never deploy to Bolt hosting.

## Workflow
Preserve the initial usable version before improvements. Make targeted changes only. Report changed files, checks actually run, and remaining limitations. Never claim a test passed unless it ran. Use the requirements and design notes in docs/ as context. Keep meaningful commits; do not rewrite history. Two improvement iterations will follow the initial implementation.

## Asset integration
Read docs/asset-setup.md. Use the actual local photographs and gallery paths. Use the supplied Natural Earth GeoJSON for map geometry and accurately project the city coordinates. Do not substitute a decorative placeholder for the map. Report missing map data as a blocker. Resolve organization link keys safely.
