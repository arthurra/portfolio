# Performance audit, December 2026

Baseline: `gh-pages` at c6e6dd5a. Optimized: branch `perf/site-speed`.
Both were production builds served locally with gzip. Lighthouse 12.8.2 ran
5 interleaved runs per page per preset (medians below), plus a full-scroll
weight pass. Raw numbers are in `results/baseline.json` and
`results/optimized.json`. To reproduce, see `README.md`.

## Headline (sum across the 7 benchmarked pages)

| Metric | Mobile | Desktop |
| --- | --- | --- |
| Largest Contentful Paint | 90.7 s → 11.8 s (**−87%**) | 16.5 s → 2.8 s (**−83%**) |
| Total Blocking Time | 1,297 → 655 ms (**−49%**) | ~0 (unchanged) |
| First Contentful Paint | 10.6 s → 8.4 s (−20%) | 3.7 s → 2.2 s (**−40%**) |
| Cumulative Layout Shift | 0.121 → 0.002 (**−98%**) | 0.036 → 0.005 (**−87%**) |
| Bytes on initial load | 27.9 MB → 2.4 MB (**−92%**) | 27.9 MB → 3.1 MB (**−89%**) |
| Requests | 233 → 178 (−24%) | 234 → 186 (−21%) |
| Lighthouse score (each page) | 69–95 → **98–99** | 77–100 → **100** |

Full-scroll weight (everything a reader downloads scrolling a whole page, both
viewports): **54.4 MB → 7.6 MB (−86%)**.

## Per page, mobile

| Page | Score | LCP | Bytes |
| --- | --- | --- | --- |
| Home | 72 → 99 | 23.7 s → 1.8 s | 6,055 → 441 KB |
| Case studies index | 90 → 99 | 3.0 s → 1.6 s | 438 → 263 KB |
| Ground Control Station | 69 → 99 | 29.8 s → 1.8 s | 8,693 → 388 KB |
| ZeeMee | 74 → 99 | 19.7 s → 1.7 s | 5,969 → 391 KB |
| Supplier Promotions | 73 → 98 | 10.7 s → 1.7 s | 5,831 → 346 KB |
| About | 95 → 99 | 1.5 s → 1.6 s | 439 → 265 KB |
| Résumé | 95 → 99 | 2.2 s → 1.6 s | 441 → 266 KB |

## What was slow, and what changed

1. **Images (by far the biggest cost).** Case-study screenshots and card
   thumbnails were full-size PNGs, 1–2.7 MB each, rendered at 650–900 CSS px.
   Pages carried 6–9 MB of images, all loaded up front.
   `scripts/optimize-images.py` now makes WebP versions at 480/800/1200/1600 px
   (58 MB of originals → 9.9 MB at the largest size). The deploy workflow runs
   it on every build, so new images are optimized automatically. `_includes/shared/image.liquid`
   serves them with `srcset`/`sizes`, lazy-loads anything below the fold, and gives
   the hero image `fetchpriority="high"`. Originals stay as the `src` fallback and
   for social previews. Round 1 (images alone) cut initial bytes by 85%.
2. **Font Awesome Pro kit.** A render-blocking script, then ~100 KB of CSS and
   three font files, all for five icons. Replaced with CSS-mask icons
   (`_sass/components/_icon.scss`); the existing `<i class="fa-…">` markup is
   unchanged.
3. **Google Fonts.** A render-blocking stylesheet on a third-party origin,
   including two families the site never uses (Inter, Roboto Mono). Now
   self-hosted with only the used faces, and the two first-screen fonts are
   preloaded.
4. **Spline 3D embed.** ~630 KB of runtime plus WebGL work, and it loaded on
   phones even though CSS hides it below 40em. It now gets its `src` after the
   page loads, and only when it's visible.
5. **Analytics.** gtag (~180 KB) is now injected on `load` rather than parsed
   alongside the page. Page views still record (verified).
6. **CSS** is compiled compressed, and the source map is no longer published.

## Guardrails

- `layout-diff.mjs` showed every image box and page height matches the baseline
  at 390/800/1100/1440 px across 11 pages. An early version that added
  `width`/`height` attributes failed this check (the CSS sizes images from their
  natural size), so the include deliberately leaves them off.
- Side-by-side screenshots of the hero, tags, footer icons and fonts match, apart
  from one icon: Pro's `trophy-star` became Free's `trophy` on the "Competition
  Winner" tag.

## Limits

- Mobile FCP improved only 20%. The remaining ~1.2 s is the simulated slow-4G
  round trips for the HTML and the one stylesheet. Inlining critical CSS could
  shave a few hundred ms, but it would bloat every page and lose caching, so it
  was left out.
- Numbers come from a local server. GitHub Pages adds real network latency and
  its fixed 10-minute cache, so absolute times live will be higher. The relative
  gains should hold, since they come mostly from bytes and request count.
- The WebP files are built in the deploy workflow and cached, not committed,
  so the repo doesn't grow.
