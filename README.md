# Academic personal website

I am building a multilingual academic website to present my education, research, projects, communities and travel experiences. The website is intended for researchers and the academic community.

This is the pre-implementation starter package, not a working website yet. I plan to use React, TypeScript, Vite and Tailwind CSS. The final website will be hosted on InfinityFree.

## Planned commands
After implementation, run `npm install`, `npm run dev`, `npm run test`, `npm run typecheck` and `npm run build`.

## Content
The files in `src/content/` contain draft content in English, Russian and Kazakh. I will add my photographs and verified logos under `public/images/`. Missing assets must not be displayed as broken images. The email address and translated name require final confirmation before publication.

## Deployment
I will upload the contents of `dist/` to the InfinityFree `htdocs/` directory and test the public HTTPS URL. I will not use the coding platform's publishing service.

## Documentation
The requirements, design and editable Mermaid diagrams are stored in `docs/`. I will update this README with the actual commands, architecture, test results, and deployment details after implementation.

## Before importing into Bolt
I follow `docs/asset-setup.md` to add the actual photos and map data, then run `python3 scripts/sync_photos.py` to update gallery paths. The map data must be downloaded separately.
