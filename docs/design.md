# Design baseline

I selected a minimal, modern and warm academic style. My main layout reference is https://asiabiega.github.io/. My typography reference is https://sites.google.com/view/karaschechtman/research?authuser=0. I use these as inspiration, not as templates to copy.

## Sitemap
About (default), Education, Research, Projects, Communities, Places. The footer provides a privacy statement; there is no separate contact page.

## Visual specification
Warm Ivory #FAF8F3 background, Charcoal #303030 body text, Cobalt Dust #405779 primary links and headings, Persimmon #CB6940 accents, Parchment #D8CEB5 secondary surfaces. Use a darker accent for small text if contrast requires it. Poppins for English; Montserrat for Russian and Kazakh, checking extended Cyrillic characters. Use a readable fallback and record font licenses. Single-row desktop header, hamburger on narrower screens, language control on all pages. Keep content width about 1050–1150px, comfortable line spacing and restrained borders. No decorative animation. Use underlined inline links, clearly visible focus and active navigation.

## Page layout
About: two columns, portrait and contacts left, 2–3 paragraphs and latest five news items right. Mobile: portrait and contacts above content. Education: chronological timeline, selected coursework. Research: text with subheadings. Projects: two-column featured posts with images and descriptions; one column on mobile. Communities: vertical organization list, logos left and text right. Places: stylized static SVG world map, city markers, alternative city list and a photo gallery with captions. Closely spaced European markers require accessible individual controls, such as a fixed regional inset or leader lines; no zoom/pan. Footer: privacy statement.

## Architecture and trade-offs
DD-01 Static frontend avoids server configuration; content changes need a rebuild.
DD-02 Reusable React components and local data separate content from presentation; initial data structure requires care.
DD-03 HashRouter avoids server rewrite configuration; hash URLs are less clean.
DD-04 localStorage remembers the selected language; the preference is browser-specific.
DD-05 SVG map avoids external map APIs and costs; no interactive zoom or panning. Use Natural Earth public-domain land data if a map asset can be obtained, and record actual provenance. Never draw inaccurate continents and label them as geographic data.
DD-06 Poppins and Montserrat provide similar typography across scripts; exact visual metrics differ by language.

## Privacy and ethics
Publish only approved academic and professional information. Do not publish grades, personal documents, private identifiers, home addresses, private research data or unpublished research results. The IELTS news is a user-requested professional qualification, not a university course grade; confirm it is acceptable before publishing. Remove photo EXIF/location metadata and obtain permission for identifiable other people. Use only owned or licensed photographs and verified permitted logos. Avoid false claims or biased translations. Do not publish account passwords, tokens or hosting credentials. No forms, analytics or tracking are planned. The only intended browser storage is the language setting. External sites have their own privacy policies.

## Sources and licenses
Natural Earth: https://www.naturalearthdata.com/about/terms-of-use/ (public domain; actual asset: ne_110m_land.geojson from https://github.com/nvkelso/natural-earth-vector, rendered with d3-geo).
Poppins (https://github.com/itfoundry/Poppins) and Montserrat (https://github.com/JulietaUla/Montserrat) are self-hosted in public/fonts under the SIL Open Font License 1.1; license texts are stored alongside the font files. Framework and dependency licenses must be verified against the installed versions. Organization logos are pending permission/source verification; use text placeholders until verified. Reference websites are inspiration only; no copied code or assets.
