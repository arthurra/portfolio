// Minimal static server that behaves like GitHub Pages for benchmarking:
// gzip for text types, extensionless URLs fall back to .html, dirs to index.html.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const [, , root, port = '4100'] = process.argv;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.json': 'application/json', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.webm': 'video/webm',
};
const compressible = /^(text\/|application\/(javascript|json|xml|manifest)|image\/svg)/;

function resolve(urlPath) {
  let p = path.join(root, decodeURIComponent(urlPath.split('?')[0]));
  const tries = [p, p + '.html', path.join(p, 'index.html')];
  for (const t of tries) if (fs.existsSync(t) && fs.statSync(t).isFile()) return t;
  return null;
}

http.createServer((req, res) => {
  const file = resolve(req.url);
  if (!file) { res.writeHead(404); return res.end('not found'); }
  const type = types[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Cache-Control': 'max-age=600' };
  let body = fs.readFileSync(file);
  if (compressible.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
    body = zlib.gzipSync(body, { level: 6 });
    headers['Content-Encoding'] = 'gzip';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(body);
}).listen(Number(port), () => console.log(`serving ${root} on :${port}`));
