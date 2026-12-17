"""Generate 1200x630 Open Graph images (public/og/{en,es}.png) from the CV JSON.

Run after editing cv.json / cv_english.json:  python3 scripts/generate-og.py
Requires Pillow and macOS system fonts (Times New Roman).
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path("/System/Library/Fonts/Supplemental")
W, H, PAD = 1200, 630, 80
INK, MUTED, RULE = (17, 17, 17), (85, 85, 85), (17, 17, 17)

TAGLINE = {
    "en": "Backend · Banking & Fintech · Distributed Systems",
    "es": "Backend · Banca y Fintech · Sistemas distribuidos",
}


def font(name, size):
    return ImageFont.truetype(str(FONTS / f"Times New Roman{name}.ttf"), size)


for lang, file in {"en": "cv_english.json", "es": "cv.json"}.items():
    basics = json.loads((ROOT / file).read_text())["basics"]
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    photo = Image.open(ROOT / "public" / basics["image"].lstrip("/")).convert("RGB")
    photo = photo.resize((int(photo.width * 300 / photo.height), 300), Image.LANCZOS)
    img.paste(photo, (W - PAD - photo.width, PAD + 40))
    text_w = W - PAD * 3 - photo.width

    y = PAD + 30
    d.text((PAD, y), basics["name"], font=font(" Bold", 64), fill=INK)
    y += 90
    d.line((PAD, y, PAD + text_w, y), fill=RULE, width=2)
    y += 30
    d.text((PAD, y), basics["label"], font=font(" Italic", 44), fill=INK)
    y += 70
    d.text((PAD, y), "Node.js · TypeScript · AWS · PostgreSQL", font=font("", 32), fill=MUTED)
    y += 48
    d.text((PAD, y), TAGLINE[lang], font=font("", 32), fill=MUTED)

    loc = basics["location"]
    d.text((PAD, H - PAD - 30), f"{loc['city']}, {loc['region']}, {loc['country']}",
           font=font("", 28), fill=MUTED)
    url = basics["url"].replace("https://", "")
    uw = d.textlength(url, font=font(" Bold", 30))
    d.text((W - PAD - uw, H - PAD - 30), url, font=font(" Bold", 30), fill=INK)

    out = ROOT / "public" / "og" / f"{lang}.png"
    img.save(out, optimize=True)
    print(out.relative_to(ROOT))
