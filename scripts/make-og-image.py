"""
Generate public/og/default.png — the 1200x630 social preview card.

Run:  python scripts/make-og-image.py

WHY THIS IS DRAWN RATHER THAN AI-GENERATED
------------------------------------------
An OG card is mostly typography, and image generators render text badly —
misspelled words and malformed letterforms are the normal result. A social
preview is the first thing a person sees of this business when a link is
shared, so garbled text there is worse than no image at all. This script
draws the card deterministically from the real brand values instead, so it
can be regenerated whenever the brand or the headline changes.

Colours are read from the same palette as tailwind.config.js. If you change
the palette there, change it here too — they are not shared, because the
build must not depend on a Python step.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630

INK = (11, 18, 24)
INK_MUTED = (68, 82, 94)
INK_SOFT = (107, 122, 135)
EMBER_400 = (255, 144, 64)
BRAND_ORANGE = (246, 135, 18)   # #F68712, read from the supplied logo
EMBER_500 = (245, 115, 24)
EMBER_600 = (210, 90, 9)
EMBER_700 = (168, 69, 10)
SIGNAL_400 = (86, 212, 245)
LINE = (226, 232, 238)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og" / "default.png"

HEADLINE = "AI accounting software,\nwith a real bookkeeper\nbehind it."
BRAND = "Navin Sookhan & Co."
FOOTER = "Bookkeeping  ·  Accounting  ·  Advisory  ·  SookhanBooks"


def font(names, size, bold=False):
    """First usable font from a candidate list, else PIL's default."""
    for name in names:
        for base in ("C:/Windows/Fonts/", "/usr/share/fonts/truetype/dejavu/", ""):
            try:
                return ImageFont.truetype(base + name, size)
            except OSError:
                continue
    return ImageFont.load_default(size=size)


BOLD = ["segoeuib.ttf", "seguisb.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"]
REG = ["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"]
SEMI = ["seguisb.ttf", "segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"]


def radial(size, centre, radius, colour, peak):
    """Soft radial wash as an L-mode mask, composited over the base."""
    w, h = size
    mask = Image.new("L", (w, h), 0)
    px = mask.load()
    cx, cy = centre
    r2 = float(radius * radius)
    # Step 2px and resize up: ~4x faster than per-pixel at full resolution,
    # and the result is a smooth gradient either way.
    small = Image.new("L", (w // 2, h // 2), 0)
    sp = small.load()
    for y in range(h // 2):
        dy = (y * 2 - cy) ** 2
        for x in range(w // 2):
            d2 = (x * 2 - cx) ** 2 + dy
            if d2 < r2:
                t = 1.0 - (d2 / r2) ** 0.5
                sp[x, y] = int(peak * t * t)
    mask = small.resize((w, h), Image.BICUBIC)
    layer = Image.new("RGB", (w, h), colour)
    return mask, layer


def main():
    img = Image.new("RGB", (W, H), (255, 255, 255))

    # Warm wash top-left, cool wash top-right — the same two washes the site
    # uses behind its hero, so the card and the page look related.
    for centre, radius, colour, peak in (
        ((150, -40), 760, EMBER_400, 58),
        ((1120, -30), 560, SIGNAL_400, 34),
    ):
        mask, layer = radial((W, H), centre, radius, colour, peak)
        img.paste(layer, (0, 0), mask)

    d = ImageDraw.Draw(img)

    # Real brand mark, composited from the generated asset rather than
    # redrawn here — one source of truth, so the card cannot drift from
    # the favicon and the header.
    x0, y0 = 72, 62
    mark_path = ROOT / "public" / "brand" / "sookhanbooks-mark.png"
    mark_w = 0
    if mark_path.exists():
        mark = Image.open(mark_path).convert("RGBA")
        side = 58
        mark = mark.resize((side, side), Image.LANCZOS)
        img.paste(mark, (x0, y0), mark)
        mark_w = side + 16
    else:
        print(f"WARNING: {mark_path} missing — run scripts/make-brand-assets.py")

    d.text((x0 + mark_w, y0 + 16), BRAND, font=font(SEMI, 25), fill=INK)

    # Headline.
    d.multiline_text((72, 196), HEADLINE, font=font(BOLD, 62), fill=INK, spacing=16)

    # Accent rule.
    d.rounded_rectangle([72, 452, 182, 458], radius=3, fill=BRAND_ORANGE)

    # Footer line.
    d.text((72, 486), FOOTER, font=font(REG, 25), fill=INK_MUTED)

    # Hairline above the baseline strip, then the positioning line.
    #
    # Deliberately NOT the domain: site.baseUrl is still [DOMAIN] and
    # printing a guessed address onto the card every shared link carries
    # would be inventing a fact. Swap this for the domain once it is
    # confirmed, and regenerate.
    d.rectangle([0, H - 72, W, H - 71], fill=LINE)
    d.text((72, H - 48), "One partner for your books, your numbers and your growth.",
           font=font(SEMI, 21), fill=INK_SOFT)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)}  {img.size[0]}x{img.size[1]}  {OUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
