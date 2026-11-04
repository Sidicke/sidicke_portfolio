import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from './build.mjs';
import { parseByteRange } from './range.mjs';

const production = process.argv.includes('--production');
await build();
const root = resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if (!production && (pathname.endsWith('/') || pathname.endsWith('.html'))) execFileSync(process.execPath, ['scripts/build.mjs']);
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    const data = await readFile(file);
    const headers = { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' };
    const range = req.headers.range;
    if (range && extname(file) === '.mp4') {
      const parsed = parseByteRange(range, data.length);
      if (!parsed) { res.writeHead(416, { ...headers, 'Content-Range': `bytes */${data.length}` }).end(); return; }
      const { start, end } = parsed;
      res.writeHead(206, { ...headers, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${data.length}` });
      res.end(data.subarray(start, end + 1));
      return;
    }
    res.writeHead(200, { ...headers, 'Content-Length': data.length });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(await readFile(resolve(root, '404.html')));
  }
});
server.on('error', error => {
  console.error('Impossible de démarrer le serveur :', error);
  if (error.code === 'EPERM') console.error('L’environnement refuse l’écoute réseau locale. Lancez cette commande dans votre terminal habituel si vous êtes dans un environnement isolé.');
  if (error.code === 'EADDRINUSE') console.error('Ce port est déjà utilisé. Essayez un autre port avec PORT=5173 npm run preview.');
  process.exitCode = 1;
});
server.listen(Number(process.env.PORT || 4173), '127.0.0.1', () => console.log('Portfolio : http://localhost:' + server.address().port));
