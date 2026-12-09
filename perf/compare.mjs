import fs from 'node:fs';
const [, , a, b] = process.argv;
const A = JSON.parse(fs.readFileSync(new URL(`results/${a}.json`, import.meta.url))), B = JSON.parse(fs.readFileSync(new URL(`results/${b}.json`, import.meta.url)));
const pct = (x, y) => x ? `${((y - x) / x * 100).toFixed(0)}%` : '';
const f = (k, v) => k === 'cls' ? v.toFixed(3) : (/bytes|Bytes/.test(k) ? Math.round(v / 1024) + 'KB' : Math.round(v));
const keys = ['score', 'fcp', 'lcp', 'si', 'tbt', 'cls', 'bytes', 'requests'];
const agg = {};
for (const preset of ['mobile', 'desktop']) {
  console.log(`\n## ${preset} (Lighthouse median of ${A.runs}/${B.runs})`);
  console.log('page'.padEnd(20) + keys.map(k => k.padStart(22)).join(''));
  for (const p of Object.keys(A.pages)) {
    const x = A.pages[p][preset], y = B.pages[p][preset];
    console.log(p.padEnd(20) + keys.map(k => `${f(k, x[k])}→${f(k, y[k])} ${k === 'score' ? '' : pct(x[k], y[k])}`.padStart(22)).join(''));
    for (const k of keys) { (agg[preset + k] ??= [0, 0]); agg[preset + k][0] += x[k]; agg[preset + k][1] += y[k]; }
  }
  console.log('TOTAL/sum'.padEnd(20) + keys.map(k => { const [x, y] = agg[preset + k]; return `${f(k, x)}→${f(k, y)} ${pct(x, y)}`.padStart(22); }).join(''));
}
console.log('\n## full-scroll transfer (all images a reader scrolls past)');
let sx = 0, sy = 0;
for (const p of Object.keys(A.pages)) for (const v of ['scrollMobile', 'scrollDesktop']) {
  const x = A.pages[p][v].bytes, y = B.pages[p][v].bytes; sx += x; sy += y;
  console.log(`${p.padEnd(20)}${v.padEnd(15)}${Math.round(x / 1024)}KB → ${Math.round(y / 1024)}KB ${pct(x, y)}`);
}
console.log(`TOTAL ${Math.round(sx / 1024)}KB → ${Math.round(sy / 1024)}KB ${pct(sx, sy)}`);
