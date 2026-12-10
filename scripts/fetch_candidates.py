import json, os, re, sys, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, ".tmp", "candidates")
os.makedirs(OUT, exist_ok=True)

UA = "MrToursDemo/1.0 (client demo asset research; contact: local)"

def get(url, referer=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, **({"Referer": referer} if referer else {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def commons_search(term, limit=10):
    params = {
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": f"filetype:bitmap {term}", "gsrnamespace": "6", "gsrlimit": str(limit),
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": "1600",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    data = json.loads(get(url))
    pages = data.get("query", {}).get("pages", {})
    out = []
    for p in pages.values():
        ii = p.get("imageinfo", [{}])[0]
        meta = ii.get("extmetadata", {})
        artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "")).strip()
        lic = meta.get("LicenseShortName", {}).get("value", "")
        out.append({
            "title": p.get("title", "").replace("File:", ""),
            "thumb": ii.get("thumburl"),
            "page": ii.get("descriptionurl"),
            "w": ii.get("width"), "h": ii.get("height"),
            "artist": artist, "license": lic,
        })
    return out

SEARCHES = {
    "hero_road": ["Karakoram Highway landscape", "Karakoram Highway Hunza road", "Karakoram Highway jeep"],
    "hunza": ["Hunza Valley landscape", "Attabad Lake Hunza", "Baltit Fort Hunza"],
    "skardu": ["Skardu Shangrila lake", "Skardu valley landscape", "Deosai Plains"],
    "naran": ["Saiful Muluk lake", "Naran Kaghan valley"],
    "kaghan": ["Kaghan Valley", "Babusar Pass"],
    "swat": ["Swat Valley landscape", "Malam Jabba"],
    "kalam": ["Kalam Swat valley", "Ushu forest Swat"],
    "murree": ["Murree hills", "Murree Pakistan"],
    "fairy": ["Fairy Meadows Nanga Parbat", "Fairy Meadows"],
    "extra": ["Passu cones Pakistan", "Hunza autumn", "Pakistan mountain road", "Nanga Parbat"],
}

# Unsplash photo candidates (verified by download, not scraped)
UNSPLASH = {
    "car_1": "photo-1503376780353-7e6692767b70",
    "car_2": "photo-1494976388531-d1058494cdd8",
    "car_3": "photo-1552519507-da3b142c6e3d",
    "car_4": "photo-1549317661-bd32c8ce0db2",
    "car_5": "photo-1568605117036-5fe5e7bab0b7",
    "car_6": "photo-1533473359331-0135ef1b58bf",
    "car_7": "photo-1502877338535-766e1452684a",
    "car_8": "photo-1449965408869-eaa3f722e40d",
    "car_9": "photo-1493238792000-8113da705763",
    "car_10": "photo-1511919884226-fd3cad34687c",
    "car_11": "photo-1580273916550-e323be2ae537",
    "car_12": "photo-1492144534655-ae79c964c9d7",
}

meta = {}

def download(url, path):
    data = get(url)
    with open(path, "wb") as f:
        f.write(data)
    im = Image.open(path).convert("RGB")
    return im

for key, terms in SEARCHES.items():
    d = os.path.join(OUT, key)
    os.makedirs(d, exist_ok=True)
    meta[key] = []
    seen = set()
    idx = 0
    for term in terms:
        try:
            results = commons_search(term, 8)
        except Exception as e:
            print("search fail", term, e, file=sys.stderr)
            continue
        for r in results:
            if not r["thumb"] or r["title"] in seen:
                continue
            seen.add(r["title"])
            try:
                im = download(r["thumb"], os.path.join(d, f"{idx:02d}.jpg"))
            except Exception as e:
                print("img fail", r["title"], e, file=sys.stderr)
                continue
            r["file"] = f"{idx:02d}.jpg"
            r["size"] = im.size
            meta[key].append(r)
            idx += 1
            if idx >= 12:
                break
        if idx >= 12:
            break

ud = os.path.join(OUT, "unsplash")
os.makedirs(ud, exist_ok=True)
meta["unsplash"] = []
for key, pid in UNSPLASH.items():
    url = f"https://images.unsplash.com/{pid}?auto=format&fit=crop&w=1400&q=80"
    try:
        im = download(url, os.path.join(ud, key + ".jpg"))
        meta["unsplash"].append({"key": key, "id": pid, "file": key + ".jpg", "size": im.size})
    except Exception as e:
        print("unsplash fail", key, e, file=sys.stderr)

with open(os.path.join(OUT, "meta.json"), "w", encoding="utf-8") as f:
    json.dump(meta, f, indent=1, ensure_ascii=False)

print("saved", sum(len(v) for v in meta.values()), "images")
