"""Extract and web-optimize the images embedded in the portfolio PDF.

Run from the project root:  python3 scripts/extract_assets.py
Requires: pypdf, Pillow.
"""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

from PIL import Image
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "Portfolio Ramatoulaye Sow .pdf"
CV_SOURCE = ROOT / "CV_Ramatoulaye_Sow_-_Communication_Digitale.pdf"
OUT_DIR = ROOT / "assets" / "img"
CV_TARGET = ROOT / "assets" / "CV_Ramatoulaye_Sow.pdf"

MAX_SIDE = 1000
QUALITY = 80

# (page number, image index on that page) -> output name. Order of images per
# page follows pypdf's `page.images` order.
IMAGE_MAP: dict[tuple[int, int], str] = {
    (2, 0): "portrait-main",
    (2, 1): "portrait-phone",
    (3, 0): "logo-alumni",
    (4, 0): "alumni-instagram-1",
    (4, 1): "alumni-instagram-2",
    (4, 2): "alumni-instagram-3",
    (5, 0): "logo-enactus",
    (6, 0): "enactus-instagram-1",
    (6, 1): "enactus-instagram-2",
    (7, 0): "canva-1",
    (7, 1): "canva-2",
    (7, 2): "canva-3",
    (8, 0): "story-1",
    (8, 1): "story-2",
    (8, 2): "story-3",
    (9, 0): "tiktok-1",
    (9, 1): "tiktok-2",
    (10, 0): "snapchat-1",
}

# Fraction of image height to keep (from the top). Removes the strip of
# third-party "Contacts à découvrir" profiles from the alumni screenshot.
CROP_TOP_FRACTION: dict[str, float] = {
    "alumni-instagram-1": 0.52,
}


def resize(image: Image.Image) -> Image.Image:
    image = image.copy()
    image.thumbnail((MAX_SIDE, MAX_SIDE), Image.Resampling.LANCZOS)
    return image


def crop_top(image: Image.Image, fraction: float) -> Image.Image:
    width, height = image.size
    return image.crop((0, 0, width, round(height * fraction)))


def normalize_mode(image: Image.Image) -> Image.Image:
    has_alpha = image.mode in ("RGBA", "LA") or (
        image.mode == "P" and "transparency" in image.info
    )
    return image.convert("RGBA" if has_alpha else "RGB")


def main() -> int:
    if not PDF_PATH.exists():
        print(f"PDF not found: {PDF_PATH}", file=sys.stderr)
        return 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    reader = PdfReader(str(PDF_PATH))
    written: list[str] = []

    for page_index, page in enumerate(reader.pages, start=1):
        for image_index, pdf_image in enumerate(page.images):
            name = IMAGE_MAP.get((page_index, image_index))
            if name is None:
                continue
            image = normalize_mode(pdf_image.image)
            if name in CROP_TOP_FRACTION:
                image = crop_top(image, CROP_TOP_FRACTION[name])
            image = resize(image)
            target = OUT_DIR / f"{name}.webp"
            image.save(target, "WEBP", quality=QUALITY, method=6)
            written.append(f"{target.name} {image.size} {image.mode} {target.stat().st_size // 1024} KB")

    missing = set(IMAGE_MAP.values()) - {line.split(".webp")[0] for line in written}
    if missing:
        print(f"Missing images: {sorted(missing)}", file=sys.stderr)
        return 1

    if CV_SOURCE.exists():
        shutil.copyfile(CV_SOURCE, CV_TARGET)
        written.append(f"{CV_TARGET.name} copied")
    else:
        print(f"CV not found: {CV_SOURCE}", file=sys.stderr)
        return 1

    print("\n".join(written))
    return 0


if __name__ == "__main__":
    sys.exit(main())
