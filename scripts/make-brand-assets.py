"""
Derive every brand asset from the two supplied SookhanBooks source files.

Run:  python scripts/make-brand-assets.py

Sources (committed, so this is reproducible):
    public/brand/src/sookhanbooks-mark-2000.png    the banknote mark alone
    public/brand/src/sookhanbooks-lockup-2000.png  mark + "Sookhanbooks"

Both arrive as 2000x2000 RGBA with large transparent margins. Everything
below is cropped to the actual artwork before resizing — without that, a
favicon is mostly empty space and the mark reads as a smudge at 32px.

Outputs:
    public/brand/sookhanbooks-mark.png     512   square, transparent
    public/brand/sookhanbooks-logo.png     h=256 lockup, transparent
    app/icon.png                           512   favicon (Next.js convention)
    app/apple-icon.png                     180   white bg — iOS renders
                                                 transparency as black
    public/brand/sookhanbooks-logo-light.png     reversed lockup for dark
                                                 backgrounds

NOTE ON THE REVERSED LOCKUP
The footer sits on near-black, where the logo's indigo (#2E3192) is close to
invisible. `reversed()` below swaps only that indigo for white and leaves the
green and orange untouched, which is the normal knockout treatment. It is
derived mechanically here so the two versions cannot drift, but an officially
supplied reversed asset should replace it if the client has one.
"""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "brand" / "src"
BRAND = ROOT / "public" / "brand"
APP = ROOT / "app"


def trimmed(path):
    """Open RGBA and crop to the alpha bounding box."""
    im = Image.open(path).convert("RGBA")
    box = im.getchannel("A").getbbox()
    if box is None:
        raise SystemExit(f"{path.name} is fully transparent")
    return im.crop(box)


def square(im, size, pad_ratio=0.06):
    """Centre on a transparent square canvas with a little breathing room."""
    inner = int(size * (1 - 2 * pad_ratio))
    w, h = im.size
    scale = inner / max(w, h)
    im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(im, ((size - im.width) // 2, (size - im.height) // 2), im)
    return canvas


INDIGO = (46, 49, 146)


def reversed_lockup(im, tol=60):
    """Swap the indigo wordmark for white; leave green and orange alone."""
    out = im.copy()
    px = out.load()
    swapped = 0
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if abs(r - INDIGO[0]) + abs(g - INDIGO[1]) + abs(b - INDIGO[2]) <= tol:
                px[x, y] = (255, 255, 255, a)
                swapped += 1
    print(f"  reversed: {swapped:,} indigo pixels -> white")
    return out


def on_white(im):
    """Flatten onto white. iOS home-screen icons show alpha as black."""
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    return Image.alpha_composite(bg, im).convert("RGB")


def save(im, path, **kw):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, **kw)
    print(f"  {path.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}  {path.stat().st_size:,} bytes")


def main():
    mark = trimmed(SRC / "sookhanbooks-mark-2000.png")
    lockup = trimmed(SRC / "sookhanbooks-lockup-2000.png")
    print(f"trimmed mark   {mark.size}")
    print(f"trimmed lockup {lockup.size}")

    save(square(mark, 512), BRAND / "sookhanbooks-mark.png", optimize=True)

    h = 256
    w = max(1, round(lockup.width * h / lockup.height))
    save(lockup.resize((w, h), Image.LANCZOS), BRAND / "sookhanbooks-logo.png", optimize=True)

    light = reversed_lockup(lockup).resize((w, h), Image.LANCZOS)
    save(light, BRAND / "sookhanbooks-logo-light.png", optimize=True)

    # Next.js App Router picks these up automatically as <link rel="icon">
    # and apple-touch-icon. No manual <head> wiring needed.
    save(square(mark, 512, pad_ratio=0.03), APP / "icon.png", optimize=True)
    save(on_white(square(mark, 180, pad_ratio=0.10)), APP / "apple-icon.png", optimize=True)


if __name__ == "__main__":
    print("Building brand assets")
    main()
