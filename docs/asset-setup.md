# Asset setup before implementation

I add my own portrait and travel photos to the repository before importing it into Bolt. I remove sensitive EXIF metadata and check permission for recognizable people. I use only images I own or have permission to publish.

- Portrait: `public/images/profile_photo.jpg` (JPEG).
- Travel photos: `public/images/places/<city-id>/` (JPEG, PNG or WebP). Use any clear filenames; the synchronization script will record them. Add all intended photos, not just two.
- Project covers: `public/images/projects/salesgym.png`, `fitness.png`, `insurance.png`, `technodom.png`.
- Community logos: `public/images/communities/kbtu.png`, `nfactorial.png`, `kumbel.jpeg`, `tandauym.png` (only verified permitted assets).
- Map: download the Natural Earth 1:110m land GeoJSON from https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson and save it as `public/maps/ne_110m_land.geojson`. Source repository: https://github.com/nvkelso/natural-earth-vector; terms: https://www.naturalearthdata.com/about/terms-of-use/ (public domain). The geographic file is not included in this starter package; add it before implementation. Render a stylized map from its actual geometry, not guessed continents. Use a consistent projection for land and coordinates; for close markers, use a fixed inset or leader lines plus an accessible city list.

After adding photos, from the repository root run `python3 scripts/sync_photos.py`. It updates the gallery photo paths from actual files and preserves captions and alternative text for matching paths. It does not upload files, modify photos or remove metadata. Review the output and the gallery alt text before publication. Missing photos should use localized empty-state text rather than broken images or invented personal photographs. Optimize photo sizes before upload.
