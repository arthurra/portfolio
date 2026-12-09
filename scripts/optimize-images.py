#!/usr/bin/env python3
"""Build responsive WebP versions of the site's raster images.

For every PNG/JPG/GIF/WebP under assets/images (except assets/images/optimized),
writes resized WebP copies to assets/images/optimized/<same path>-<width>.webp and
records them in _data/images.json, which _includes/shared/image.liquid reads to
emit srcset.

The deploy workflow (.github/workflows/jekyll.yml) runs this before every build,
so new images, including Tina uploads, are optimized automatically. Its output is
gitignored. Run it locally only to see the optimized images in `jekyll serve`:

    python3 scripts/optimize-images.py          # only new or changed images
    python3 scripts/optimize-images.py --force  # rebuild everything

An image is re-encoded only when its contents change: assets/images/optimized/
.sources.json remembers a hash of each source, so it works the same after a fresh
checkout (where every file date is new) as on a laptop.

Needs ImageMagick (7's `magick`, or 6's `convert`/`identify`) and libwebp's
`cwebp` and `gif2webp` on PATH.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "assets" / "images"
OUT_DIR = SRC_DIR / "optimized"
STATE = OUT_DIR / ".sources.json"
MANIFEST = ROOT / "_data" / "images.json"

# Widths cover the rendered sizes on the site (cards up to ~900 CSS px, case-study
# screenshots up to ~660 CSS px) at 1x-3x pixel density, capped at 1600.
WIDTHS = [480, 800, 1200, 1600]
QUALITY = "80"
EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp"}
FORCE = "--force" in sys.argv
# Stored with the hashes: changing any encoder setting re-encodes everything.
SETTINGS = f"widths={WIDTHS} q={QUALITY} cwebp=-m6,-sharp_yuv gif2webp=-mixed,-min_size"

# ImageMagick 7 ships `magick`; 6 (what Ubuntu's apt installs) ships
# `convert` and `identify`.
if shutil.which("magick"):
    CONVERT, IDENTIFY = ["magick"], ["magick", "identify"]
else:
    CONVERT, IDENTIFY = ["convert"], ["identify"]


def check_tools():
    missing = [t for t in (CONVERT[0], IDENTIFY[-1], "cwebp", "gif2webp")
               if not shutil.which(t)]
    if missing:
        sys.exit(f"optimize-images: missing {', '.join(missing)}. "
                 "Install ImageMagick and libwebp (brew install imagemagick webp, "
                 "or apt-get install imagemagick webp).")


def run(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def size_of(path):
    w, h = run([*IDENTIFY, "-format", "%w %h\n", str(path)]).split("\n")[0].split()
    return int(w), int(h)


def is_animated(path):
    if path.suffix.lower() != ".gif":
        return False
    return len(run([*IDENTIFY, "-format", "x", str(path)])) > 1


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def encode_static(src, out, width, src_width):
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".png") as tmp:
        resize = [] if width >= src_width else ["-resize", f"{width}x"]
        run([*CONVERT, str(src) + "[0]", *resize, "-strip", tmp.name])
        run(["cwebp", "-quiet", "-q", QUALITY, "-m", "6", "-sharp_yuv", "-mt",
             "-metadata", "none", tmp.name, "-o", str(out)])


def encode_animated(src, out):
    out.parent.mkdir(parents=True, exist_ok=True)
    run(["gif2webp", "-quiet", "-mixed", "-min_size", str(src), "-o", str(out)])


def url(path):
    return "/" + path.relative_to(ROOT).as_posix()


def variant_files(entry):
    return [v.split(" ")[0] for v in entry["srcset"].split(", ")] if "srcset" in entry else []


def process(src, previous):
    """Returns (url, manifest entry, sha, reused?)."""
    key = url(src)
    sha = digest(src)
    prev = previous.get(key)
    if (not FORCE and prev and prev["sha"] == sha
            and all((ROOT / f.lstrip("/")).exists() for f in variant_files(prev["entry"]))):
        return key, prev["entry"], sha, True

    rel = src.relative_to(SRC_DIR)
    stem = OUT_DIR / rel.parent / rel.stem
    w, h = size_of(src)
    original = src.stat().st_size

    if is_animated(src):
        out = Path(f"{stem}-{w}.webp")
        encode_animated(src, out)
        variants = [(w, out)]
    else:
        variants = []
        for width in sorted({min(x, w) for x in WIDTHS}):
            out = Path(f"{stem}-{width}.webp")
            encode_static(src, out, width, w)
            variants.append((width, out))

    largest = variants[-1][1]
    if largest.stat().st_size >= original:
        # WebP didn't beat the original (tiny or already-optimized files):
        # keep serving the original.
        for _, out in variants:
            out.unlink(missing_ok=True)
        return key, {"width": w, "height": h}, sha, False

    return key, {
        "width": w,
        "height": h,
        "srcset": ", ".join(f"{url(out)} {width}w" for width, out in variants),
        "bytes": original,
        "webp_bytes": largest.stat().st_size,
    }, sha, False


def main():
    check_tools()
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    previous = state.get("images", {}) if state.get("settings") == SETTINGS else {}
    sources = sorted(
        p for p in SRC_DIR.rglob("*")
        if p.suffix.lower() in EXTS and OUT_DIR not in p.parents
    )
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 4) as pool:
        processed = list(pool.map(lambda s: process(s, previous), sources))

    results = {key: entry for key, entry, _, _ in processed}

    # Drop variants whose source image was removed or changed size.
    keep = {f for entry in results.values() for f in variant_files(entry)}
    for stale in OUT_DIR.rglob("*.webp"):
        if url(stale) not in keep:
            stale.unlink()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    STATE.write_text(json.dumps({
        "settings": SETTINGS,
        "images": {key: {"sha": sha, "entry": entry} for key, entry, sha, _ in processed},
    }, indent=1, sort_keys=True))
    MANIFEST.write_text(json.dumps(results, indent=2, sort_keys=True) + "\n")

    encoded = sum(not reused for *_, reused in processed)
    before = sum(m.get("bytes", 0) for m in results.values())
    after = sum(m.get("webp_bytes", 0) for m in results.values())
    print(f"{len(results)} images ({encoded} encoded, {len(results) - encoded} unchanged), "
          f"{sum('srcset' in m for m in results.values())} served as WebP; "
          f"largest sizes {after / 1e6:.1f} MB vs originals {before / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
