import json, os, re, time, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CAND = os.path.join(ROOT, ".tmp", "candidates")
DEST = os.path.join(ROOT, "src", "assets", "images")
os.makedirs(DEST, exist_ok=True)

UA = "MrToursWebsiteDemo/1.0 (build-time asset download; one-time, low volume)"

with open(os.path.join(CAND, "meta.json"), encoding="utf-8") as f:
    meta = json.load(f)

# (output name, category, index, target width)
PICKS = [
    ("hero-karakoram", "hero_road", 5, 2600),
    ("hunza", "hunza", 0, 2000),
    ("hunza-passu", "extra", 1, 2000),
    ("attabad-lake", "hunza", 9, 2000),
    ("skardu", "skardu", 9, 2000),
    ("skardu-shangrila", "skardu", 6, 2000),
    ("naran", "naran", 6, 2000),
    ("naran-lake", "naran", 0, 2000),
    ("kaghan", "kaghan", 0, 2000),
    ("kaghan-babusar", "kaghan", 7, 2000),
    ("swat", "swat", 9, 2000),
    ("kalam", "kalam", 0, 2000),
    ("murree", "murree", 0, 2000),
    ("murree-hills", "murree", 6, 2000),
    ("fairy-meadows", "fairy", 0, 2000),
    ("fairy-nanga-parbat", "fairy", 3, 2000),
    ("huny-autumn-road", "extra", 10, 2000),
    ("road-valley", "hero_road", 11, 2000),
]

UNSPLASH_PICKS = [
    ("car-scenic", "car_5", 2400),
    ("car-suv", "car_6", 1800),
    ("car-sedan", "car_7", 1800),
    ("car-interior", "car_8", 1800),
    ("car-night", "car_9", 1800),
    ("car-front", "car_1", 1800),
]

def download(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=90) as r:
        data = r.read()
    with open(path, "wb") as f:
        f.write(data)
    return Image.open(path).size, len(data)

credits = []

def commons_thumb(item, width):
    # Thumb URL pattern: .../thumb/a/ab/File.jpg/1600px-File.jpg
    base = item["thumb"]
    m = re.match(r"^(.*/thumb/.*?/)\d+px-(.*)$", base)
    if m:
        return m.group(1) + f"{width}px-" + m.group(2)
    return base

for name, cat, idx, width in PICKS:
    item = meta[cat][idx]
    src = commons_thumb(item, width)
    try:
        size, n = download(src, os.path.join(DEST, name + ".jpg"))
        print(name, size, f"{n/1e6:.1f}MB")
        credits.append({
            "file": name + ".jpg",
            "title": item["title"],
            "artist": item["artist"],
            "license": item["license"],
            "page": item["page"],
        })
    except Exception as e:
        print("FAIL", name, e)
        # fall back to the saved 1600px candidate
        try:
            im = Image.open(os.path.join(CAND, cat, item["file"]))
            im.save(os.path.join(DEST, name + ".jpg"), quality=92)
            print("  fallback from candidate", im.size)
            credits.append({
                "file": name + ".jpg",
                "title": item["title"], "artist": item["artist"],
                "license": item["license"], "page": item["page"],
            })
        except Exception as e2:
            print("  fallback failed", e2)
    time.sleep(1.2)

for name, key, width in UNSPLASH_PICKS:
    pid = next(x["id"] for x in meta["unsplash"] if x["key"] == key)
    url = f"https://images.unsplash.com/{pid}?auto=format&fit=crop&w={width}&q=85"
    try:
        size, n = download(url, os.path.join(DEST, name + ".jpg"))
        print(name, size, f"{n/1e6:.1f}MB")
        credits.append({
            "file": name + ".jpg", "title": f"Unsplash photo {pid}",
            "artist": "Unsplash contributor", "license": "Unsplash License",
            "page": f"https://unsplash.com/photos/{pid.replace('photo-', '')}",
            "unsplashId": pid,
        })
    except Exception as e:
        print("FAIL", name, e)

with open(os.path.join(DEST, "credits.json"), "w", encoding="utf-8") as f:
    json.dump(credits, f, indent=1, ensure_ascii=False)
print("done", len(credits))
