// Run against the actual deployed origin: node scripts/check-production.mjs https://site.vercel.app
const origin = process.argv[2];
if (!origin) {
  console.error('Indiquez l’origine du site : node scripts/check-production.mjs https://site.vercel.app');
  process.exit(2);
}

const checks = [
  ['/', /^text\/html\b/i, 200, body => /<html\s+lang="fr"/i.test(body.toString())],
  ['/en/', /^text\/html\b/i, 200, body => /<html\s+lang="en"/i.test(body.toString())],
  ['/projets/hopitel/', /^text\/html\b/i, 200, body => /HOPITEL/.test(body.toString())],
  ['/en/projects/hopitel/', /^text\/html\b/i, 200, body => /HOPITEL/.test(body.toString())],
  ['/styles.css', /^text\/css\b/i, 200, body => /@font-face/.test(body.toString()) && !/^\s*<!doctype html/i.test(body.toString())],
  ['/app.js', /^(text|application)\/(javascript|ecmascript)\b/i, 200, body => /workflow\.js/.test(body.toString()) && !/^\s*<!doctype html/i.test(body.toString())],
  ['/workflow.js', /^(text|application)\/(javascript|ecmascript)\b/i, 200, body => /transition/.test(body.toString())],
  ['/assets/geist.woff2', /^font\/woff2\b/i, 200, body => body.subarray(0,4).toString() === 'wOF2'],
  ['/assets/hopitel-logo.webp', /^image\/webp\b/i, 200, body => body.subarray(0,4).toString() === 'RIFF'],
  ['/assets/tekbot-interview-web.mp4', /^video\/mp4\b/i, 206, body => body.subarray(4,8).toString() === 'ftyp'],
  ['/page-inexistante-verification-404/', /^text\/html\b/i, 404, () => true],
];
let failed = false;
for (const [path, type, status, validate] of checks) {
  try {
    const headers = path.endsWith('.mp4') ? { Range: 'bytes=0-63' } : {};
    const response = await fetch(new URL(path, origin), { headers, signal: AbortSignal.timeout(15000) });
    const body = Buffer.from(await response.arrayBuffer());
    const mime = response.headers.get('content-type') || '';
    // Some hosts serve a full video when a range is requested; both are valid.
    const statusOK = response.status === status || (path.endsWith('.mp4') && response.status === 200);
    const ok = statusOK && type.test(mime) && validate(body);
    if (!ok) failed = true;
    console.log(`${ok ? 'OK' : 'ERREUR'} ${path} : HTTP ${response.status}, ${mime || 'type absent'}, ${body.length} octets${ok ? '' : ' (statut, type ou contenu inattendu)'}`);
  } catch (error) {
    failed = true;
    console.error(`ERREUR ${path} : ${error.cause?.message || error.message}`);
  }
}
if (failed) process.exitCode = 1;
