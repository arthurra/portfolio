// Portfolio performance benchmark.
// Usage: node bench.mjs <runs> <label>=<baseUrl> [<label>=<baseUrl> ...]
// Variants are interleaved run-by-run so machine/network drift hits all equally.
// 1) Lighthouse (mobile + desktop presets, simulated throttling), median of N runs per page.
// 2) "Full scroll" weight: load each page in a real Chrome at mobile + desktop viewports,
//    scroll to the bottom, wait for the network to settle, sum transferred bytes.
import fs from 'node:fs';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import puppeteer from 'puppeteer-core';

const [, , runsArg, ...variantArgs] = process.argv;
const RUNS = Number(runsArg);
const VARIANTS = variantArgs.map((v) => v.split('='));
const PAGES = [
  ['home', '/'],
  ['case-studies', '/case-studies'],
  ['cs-ground-control', '/case-studies/ground-control-station'],
  ['cs-zeemee', '/case-studies/zeemee-design-exercise'],
  ['cs-supplier-promo', '/case-studies/supplier-promotions'],
  ['about', '/about/'],
  ['resume', '/resume/'],
];
const median = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

async function runLighthouse(chrome, url, preset) {
  const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance'] };
  const r = await lighthouse(url, flags, preset === 'desktop' ? desktopConfig : undefined);
  const a = r.lhr.audits;
  const items = a['network-requests']?.details?.items || [];
  const byType = {};
  for (const it of items) byType[it.resourceType] = (byType[it.resourceType] || 0) + (it.transferSize || 0);
  return {
    score: Math.round(r.lhr.categories.performance.score * 100),
    fcp: a['first-contentful-paint'].numericValue,
    lcp: a['largest-contentful-paint'].numericValue,
    si: a['speed-index'].numericValue,
    tbt: a['total-blocking-time'].numericValue,
    cls: a['cumulative-layout-shift'].numericValue,
    bytes: a['total-byte-weight'].numericValue,
    requests: items.length,
    imgBytes: byType.Image || 0,
    fontBytes: byType.Font || 0,
    scriptBytes: byType.Script || 0,
    renderBlocking: a['render-blocking-resources']?.details?.items?.length ?? a['render-blocking-insight']?.details?.items?.length ?? 0,
  };
}

async function fullScrollWeight(browser, url, vp) {
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setViewport(vp);
  const cdp = await page.createCDPSession();
  await cdp.send('Network.enable');
  let bytes = 0, reqs = 0;
  cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; reqs++; });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120));
    }
  });
  await page.waitForNetworkIdle({ idleTime: 800, timeout: 120000 }).catch(() => {});
  await page.close();
  return { bytes, reqs };
}

const outs = Object.fromEntries(VARIANTS.map(([label, base]) => [label, { label, base, date: new Date().toISOString(), runs: RUNS, pages: {} }]));
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new'] });
for (const [name, p] of PAGES) {
  for (const preset of ['mobile', 'desktop']) {
    const runs = Object.fromEntries(VARIANTS.map(([l]) => [l, []]));
    for (let i = 0; i < RUNS; i++) for (const [label, base] of VARIANTS) runs[label].push(await runLighthouse(chrome, base + p, preset));
    for (const [label] of VARIANTS) {
      const med = {};
      for (const k of Object.keys(runs[label][0])) med[k] = median(runs[label].map((r) => r[k]));
      (outs[label].pages[name] ??= {})[preset] = med;
      console.error(`${label} ${name} ${preset}: score ${med.score} FCP ${Math.round(med.fcp)} LCP ${Math.round(med.lcp)} TBT ${Math.round(med.tbt)} bytes ${Math.round(med.bytes / 1024)}KB`);
    }
  }
}
await chrome.kill();

const browser = await puppeteer.launch({ executablePath: chromeLauncher.Launcher.getInstallations()[0], headless: true });
for (const [name, p] of PAGES) for (const [label, base] of VARIANTS) {
  const pg = outs[label].pages[name];
  pg.scrollMobile = await fullScrollWeight(browser, base + p, { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true });
  pg.scrollDesktop = await fullScrollWeight(browser, base + p, { width: 1440, height: 900, deviceScaleFactor: 2 });
  console.error(`${label} ${name} full-scroll: mobile ${Math.round(pg.scrollMobile.bytes / 1024)}KB desktop ${Math.round(pg.scrollDesktop.bytes / 1024)}KB`);
}
await browser.close();

for (const [label, out] of Object.entries(outs)) {
  fs.writeFileSync(new URL(`results/${label}.json`, import.meta.url), JSON.stringify(out, null, 2));
  console.log(`wrote results/${label}.json`);
}
