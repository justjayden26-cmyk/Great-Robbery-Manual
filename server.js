// Great Robbery Manual: one small server for the whole game.
// Start with: npm start. It needs nothing else installed.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), PUB = path.join(HERE, 'public'), PORT = +process.env.PORT || 8080;
const HEAD = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'X-Frame-Options': 'SAMEORIGIN', 'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self' blob: data:; media-src 'self' blob:; worker-src 'self' blob:; base-uri 'none'; form-action 'self'" };

// ---------- game files ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const files = Object.create(null), sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const add = (u, b) => { const x = path.extname(u); if (TYPES[x]) files[u] = { b, z: /html|js|txt/.test(x) ? zlib.gzipSync(b) : null, t: b.toString('latin1', 4, 12) === 'ftypavif' ? 'image/avif' : b.toString('latin1', 8, 12) === 'WEBP' ? 'image/webp' : TYPES[x], tag: '"' + sha(b).slice(0, 20) + '"' }; };
const stop = (m) => { console.error(m); process.exit(1); };
// The game is either a public/ folder or the same files packed into site.bin (fewer files to upload).
if (fs.existsSync(PUB)) (function walk(d, u) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f, u + e.name + '/'); else add(u + e.name, fs.readFileSync(f)); } })(PUB, '/');
else {
  const name = 'site.bin', p = path.join(HERE, name); if (!fs.existsSync(p)) stop(`${name} is missing. Upload it next to server.js.`);
  try { const b = zlib.brotliDecompressSync(fs.readFileSync(p)), n = b.readUInt32LE(0); for (const [u, at, len] of JSON.parse(b.toString('utf8', 4, 4 + n))) add(u, b.subarray(4 + n + at, 4 + n + at + len)); } catch { stop(`${name} is damaged or not complete. Upload it again.`); }
}
function serve(q, r, url) {
  const f = files[url.pathname === '/' ? '/index.html' : url.pathname]; if (!f) { r.writeHead(404, { 'Content-Type': 'text/plain', ...HEAD }); return r.end('Not found'); }
  const h = { 'Content-Type': f.t, ETag: f.tag, 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding', ...HEAD }; if ((q.headers['if-none-match'] || '').includes(f.tag)) { r.writeHead(304, h); return r.end(); }
  const z = f.z && /\bgzip\b/.test(q.headers['accept-encoding'] || ''), b = z ? f.z : f.b; if (z) h['Content-Encoding'] = 'gzip'; h['Content-Length'] = b.length; r.writeHead(200, h); r.end(q.method === 'HEAD' ? undefined : b);
}
http.createServer((q, r) => { let url; try { url = new URL(q.url, 'http://x'); } catch { r.writeHead(400); return r.end(); } if (q.method !== 'GET' && q.method !== 'HEAD') { r.writeHead(405); return r.end(); } serve(q, r, url); })
  .listen(PORT, () => console.log(`Great Robbery Manual is open on http://localhost:${PORT} (${Object.keys(files).length} files)`));
