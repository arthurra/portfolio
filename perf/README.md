# Performance benchmarks

A repeatable way to measure how fast the portfolio loads, and to compare two
builds without guessing. Everything runs locally against production builds.

## What it measures

`bench.mjs` covers seven representative pages: home, case-studies index, three
image-heavy case studies, About and Résumé. For each one it runs:

1. **Lighthouse, mobile and desktop presets** (simulated throttling), N runs per
   page, median kept. It records the performance score, FCP, LCP, Speed Index,
   TBT, CLS, total transfer bytes and request count.
2. **Full-scroll weight.** It loads the page in Chrome at a phone (390 px @3x) and
   a desktop (1440 px @2x) viewport, scrolls to the bottom and adds up every byte
   transferred. Lighthouse never scrolls, so it can't see what lazy-loaded
   images cost a reader who goes through a whole case study. This measure can.
   (It counts the main frame only, so the Spline iframe's own bytes are left
   out. Lighthouse does count them.)

When you pass several builds, their runs are **interleaved** run by run, so
machine load and third-party network drift hit every build equally. Don't run
anything CPU-heavy alongside a benchmark: Lighthouse scales the CPU time it
observes, so a busy machine inflates FCP and TBT.

`layout-diff.mjs` is the safety net for optimizations. It loads every page
from two builds at four widths, scrolls through to trigger lazy images, and
reports any image whose rendered box moved or resized, or any page whose
height changed. Ignore differences in the randomized "see more" section; the
script already filters out its illustrations.

## Running it

```bash
cd perf && npm install
```

Build each version you want to compare into its own folder, for example:

```bash
JEKYLL_ENV=production bundle exec jekyll build -d /tmp/site-before
```

Serve each build (GitHub Pages-like: gzip, extensionless URLs):

```bash
node perf/serve.mjs /tmp/site-before 4100
```

```bash
node perf/serve.mjs /tmp/site-after 4101
```

Benchmark them together (5 runs each), then compare:

```bash
node perf/bench.mjs 5 before=http://localhost:4100 after=http://localhost:4101
```

```bash
node perf/compare.mjs before after
```

Check nothing moved:

```bash
node perf/layout-diff.mjs http://localhost:4100 http://localhost:4101
```

Results land in `perf/results/<label>.json`. The committed `baseline` and
`optimized` files are the December 2026 audit described in `RESULTS.md`.

## Keeping it fast

- **Images:** nothing to do. The deploy workflow runs
  `scripts/optimize-images.py` before every build, so new or replaced images,
  including Tina uploads, get WebP sizes automatically. The output
  (`assets/images/optimized/`, `_data/images.json`) is gitignored and cached
  between deploys, so each deploy only encodes what changed. To see optimized
  images in a local `jekyll serve`, run `python3 scripts/optimize-images.py`
  once (it needs `brew install imagemagick webp`). Without it, the site serves
  the original files, which is also what happens if that CI step ever fails.
- **Icons:** Font Awesome is no longer loaded. The five icons in use are CSS
  masks in `_sass/components/_icon.scss`. Add new ones there.
- **Fonts:** self-hosted in `assets/fonts`, declared in `_sass/base/_fonts.scss`.
