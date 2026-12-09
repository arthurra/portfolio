// Compare rendered img boxes + page height between two servers after full scroll.
import puppeteer from 'puppeteer-core';
import * as cl from 'chrome-launcher';
const [, , A, B] = process.argv;
const pages = ['/', '/case-studies', '/case-studies/ground-control-station', '/case-studies/zeemee-design-exercise', '/case-studies/supplier-promotions', '/case-studies/blockchain-explorer', '/case-studies/sales-analysis-tool', '/case-studies/configure-proof-of-concept', '/branding', '/about/', '/resume/'];
const b = await puppeteer.launch({ executablePath: cl.Launcher.getInstallations()[0], headless: true });
async function snap(base, path, w) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: 900 });
  await p.goto(base + path, { waitUntil: 'load', timeout: 90000 });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } scrollTo(0, 0); });
  await p.evaluate(() => Promise.race([new Promise(r => setTimeout(r, 8000)), Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))]));
  await new Promise(r => setTimeout(r, 300));
  const r = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, imgs: [...document.images].filter(i => !/illustration\.svg/.test(i.src)).map(i => { const b = i.getBoundingClientRect(); return [i.getAttribute('src').split('/').pop(), Math.round(b.width), Math.round(b.height), Math.round(b.top + scrollY)]; }) }));
  await p.close(); return r;
}
let bad = 0;
for (const path of pages) for (const w of [390, 800, 1100, 1440]) {
  const [x, y] = [await snap(A, path, w), await snap(B, path, w)];
  const diffs = [];
  if (Math.abs(x.h - y.h) > 2) diffs.push(`pageHeight ${x.h} -> ${y.h}`);
  x.imgs.forEach((a, i) => { const c = y.imgs[i]; if (!c || a.some((v, k) => k && Math.abs(v - c[k]) > 2)) diffs.push(`${a.join(',')} -> ${c && c.join(',')}`); });
  if (diffs.length) { bad++; console.log(path, w, diffs.slice(0, 6).join(' | ')); }
}
console.log(bad ? `${bad} page/viewport combos differ` : 'all layouts match');
await b.close();
