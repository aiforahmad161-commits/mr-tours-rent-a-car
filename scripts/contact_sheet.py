import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, ".tmp", "candidates")
SHEET = os.path.join(ROOT, ".tmp", "sheets")
os.makedirs(SHEET, exist_ok=True)

with open(os.path.join(OUT, "meta.json"), encoding="utf-8") as f:
    meta = json.load(f)

try:
    font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 15)
    fontb = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 22)
except Exception:
    font = ImageFont.load_default()
    fontb = font

keys = sys.argv[1:] or list(meta.keys())

def wrap(draw, text, width, f):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

for key in keys:
    items = meta.get(key, [])
    if not items: continue
    cols = 4
    cw, ch, cap = 360, 230, 58
    rows = (len(items) + cols - 1) // cols
    W = cols * (cw + 12) + 12
    H = 58 + rows * (ch + cap + 12)
    sheet = Image.new("RGB", (W, H), "#111417")
    d = ImageDraw.Draw(sheet)
    d.text((14, 16), f"{key}  ({len(items)})", font=fontb, fill="#C89B50")
    for i, it in enumerate(items):
        r, c = divmod(i, cols)
        x = 12 + c * (cw + 12)
        y = 58 + r * (ch + cap + 12)
        p = os.path.join(OUT, key, it["file"])
        try:
            im = Image.open(p).convert("RGB")
            im.thumbnail((cw, ch))
            sheet.paste(im, (x + (cw - im.width) // 2, y + (ch - im.height) // 2))
        except Exception:
            pass
        d.rectangle([x, y, x + cw, y + ch], outline="#33393f")
        d.text((x, y + ch + 4), f"{i:02d}", font=font, fill="#C89B50")
        title = it.get("title", it.get("key", ""))
        for j, line in enumerate(wrap(d, title[:110], cw, font)[:2]):
            d.text((x + 30, y + ch + 4 + j * 18), line, font=font, fill="#d8d5cf")
    fn = os.path.join(SHEET, f"{key}.jpg")
    sheet.save(fn, quality=88)
    print(fn, sheet.size)
