from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
content = root / "src/content/site.json"
data = json.loads(content.read_text(encoding="utf-8"))
for city in data["places"]:
    folder = root / "public/images/places" / city["id"]
    previous = {photo["src"]: photo for photo in city["photos"]}
    photos = []
    if folder.is_dir():
        for file in sorted(folder.iterdir(), key=lambda file: file.name.lower()):
            if file.is_file() and file.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
                src = "/" + file.relative_to(root / "public").as_posix()
                if src in previous:
                    photos.append(previous[src])
                else:
                    photos.append({"src": src, "caption": {"en": "", "ru": "", "kk": ""}, "alt": {"en": "", "ru": "", "kk": ""}})
    city["photos"] = photos
    print(city["id"], len(photos), "photos")
content.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
