import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from '../scripts/build.mjs';
import { profile, projects, allProjects } from '../src/content.mjs';
import { contactLinks } from '../src/render.mjs';
import { parseByteRange } from '../scripts/range.mjs';

await build();
const routes = ['/', ...allProjects.map(p => `/projets/${p.slug}/`), '/404.html', '/en/', ...allProjects.map(p => `/en/projects/${p.slug}/`), '/en/404.html'];
const documents = await Promise.all(routes.map(async route => ({ route, html: await readFile('dist' + (route.endsWith('/') ? route + 'index.html' : route), 'utf8') })));

test('Vercel publishes the generated multi-page site', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.buildCommand, 'npm run build');
  assert.equal(config.outputDirectory, 'dist');
  assert.ok(!config.rewrites?.length, 'Unknown routes must not fall through to the homepage');
  assert.ok(!config.redirects?.length, 'Domain redirects are managed once in Vercel settings');
  assert.ok(documents.find(d => d.route === '/').html.includes('<html lang="fr">'));
  assert.ok(documents.find(d => d.route === '/en/').html.includes('<html lang="en">'));
  assert.ok((await stat('dist/404.html')).isFile());
});

test('production pages and client code point to real static resources', async () => {
  for (const { route, html } of documents) {
    assert.ok(html.includes('href="/styles.css"'), `${route}: stylesheet is rooted`);
    assert.ok(html.includes('src="/app.js"'), `${route}: script is rooted`);
    assert.ok(!/(?:href|src)="(?:[^\"]*localhost|\/dist\/)/i.test(html), route);
  }
  const css=await readFile('dist/styles.css','utf8');
  const app=await readFile('dist/app.js','utf8');
  const workflow=await readFile('dist/workflow.js','utf8');
  assert.match(css, /@font-face/);
  assert.ok(!/^\s*<!doctype html/i.test(css));
  assert.match(app, /import\s*\{\s*transition\s*\}\s*from\s*['"]\.\/workflow\.js['"]/);
  assert.match(workflow, /export\s+function\s+transition/);
  for (const match of css.matchAll(/url\(['"]?(\/assets\/[^)'"\s]+)['"]?\)/g)) {
    assert.ok((await stat(`dist${match[1]}`)).isFile(), match[1]);
  }
  assert.equal((await readFile('dist/assets/geist.woff2')).subarray(0,4).toString(), 'wOF2');
  assert.equal((await readFile('dist/assets/tekbot-interview-web.mp4')).subarray(4,8).toString(), 'ftyp');
});

test('all local links, anchors, scripts, fonts and media resolve inside dist', async () => {
  for (const { route, html } of documents) {
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(match[1], 'https://local.test' + route);
      if (url.origin !== 'https://local.test') continue;
      let path = resolve('dist', '.' + url.pathname);
      if (url.pathname.endsWith('/')) path += '/index.html';
      assert.ok((await stat(path)).isFile(), `${route}: ${match[1]}`);
      if (url.hash) {
        const target = await readFile(path, 'utf8');
        assert.ok(target.includes(`id="${url.hash.slice(1)}"`), `${route}: missing ${url.hash}`);
      }
    }
  }
});
test('every document has one h1, the correct language, description and unique IDs', () => {
  for (const { route, html } of documents) {
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, route);
    assert.ok(html.includes(`<html lang="${route.startsWith('/en')?'en':'fr'}">`));
    assert.ok(html.includes('name="description"'));
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, route);
  }
});
test('configured contact links are exact and no absent network is invented', () => {
  const html = documents[0].html;
  assert.ok(html.includes('mailto:faouziatoudounna@gmail.com'));
  assert.ok(html.includes('https://wa.me/2290168765927'));
  assert.ok(html.includes('https://github.com/Sidicke'));
  assert.ok(!html.includes('linkedin.com'));
});
test('missing contact details have an honest fallback', () => {
  const backup = { ...profile };
  try {
    profile.email = profile.github = profile.whatsapp = '';
    const result = contactLinks();
    assert.ok(result.includes('prochainement'));
    assert.ok(!result.includes('<a'));
  } finally { Object.assign(profile, backup); }
});
test('case studies retain academic and competition status in both languages', () => {
  assert.ok(documents[1].html.includes('prototype académique'));
  assert.ok(documents[2].html.includes('deuxième place nationale'));
  assert.ok(documents[2].html.includes('Climate Insight'));
  assert.ok(!documents[2].html.includes('Defender'));
  assert.ok(documents[3].html.includes('quarts de finale'));
  for (const { html } of documents.slice(1, 4)) {
    assert.ok(html.includes('Le problème'));
    assert.ok(html.includes('Mon rôle'));
    assert.ok(html.includes('Le résultat'));
    assert.ok(html.includes('Les limites'));
  }
  assert.ok(documents[1].html.includes('/assets/hopitel-logo.webp'));
  assert.ok(documents[1].html.includes('Architecture documentée de HOPITEL'));
  assert.ok(documents[1].html.includes('authentification JWT'));
  assert.ok(documents[3].html.includes('/assets/tekbot-interview-cover.webp'));
  assert.ok(documents[0].html.includes('Regarder l’interview'));
  assert.ok(documents[0].html.includes('Lire l’étude de cas'));
  assert.ok(documents[4].html.includes('Google Maps et Apify'));
  for (const { route, html } of documents.filter(d=>d.route.startsWith('/en/projects/'))) {
    assert.ok(html.includes('My contribution'), route);
    assert.ok(html.includes('Outcome'), route);
    assert.ok(html.includes('Status &amp; limitations'), route);
  }
});
test('language routes are shareable and preserve the current project', () => {
  for (const {route,html} of documents) {
    const target = route==='/404.html' ? '/en/' : route==='/en/404.html' ? '/' : route.startsWith('/en/projects/') ? route.replace('/en/projects/','/projets/') : route.startsWith('/en/') ? route.replace('/en/','/') : route.startsWith('/projets/') ? route.replace('/projets/','/en/projects/') : route==='/' ? '/en/' : `/en${route}`;
    assert.ok(html.includes(`hreflang="${route.startsWith('/en')?'fr':'en'}" href="https://aboubakaradramane.online${target}`), `${route}: alternate ${target}`);
    assert.ok(html.includes('data-locale-switch="fr"'));
    assert.ok(html.includes('data-locale-switch="en"'));
  }
});
test('Tekbot opens a lazy, accessible native player on the home and case routes', () => {
  for (const { route, html } of [documents[0], documents[3]]) {
    assert.ok(html.includes('<dialog class="interview-dialog" data-interview'));
    assert.ok(html.includes('controls playsinline preload="none"'));
    assert.ok(html.includes('data-video-source type="video/mp4"'));
    assert.ok(!html.includes('tekbot-interview-web.mp4'), 'The video is not fetched before the visitor asks to watch it.');
    for (const anchor of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) assert.ok(!/<button\b/.test(anchor[1]), `${route}: no button nested in a link`);
  }
  assert.ok(documents[0].html.includes('Tekbot, 43 secondes'));
});
test('video and brand media are included in the built site', async () => {
  for (const file of ['dist/assets/tekbot-interview-web.mp4','dist/assets/tekbot-interview.mp4','dist/assets/tekbot-interview-cover.webp','dist/assets/hopitel-logo.webp']) {
    assert.ok((await stat(file)).isFile(), file);
  }
});
test('video byte ranges support playback seeking and reject invalid requests', () => {
  assert.deepEqual(parseByteRange('bytes=0-99', 1000), { start: 0, end: 99 });
  assert.deepEqual(parseByteRange('bytes=700-', 1000), { start: 700, end: 999 });
  assert.deepEqual(parseByteRange('bytes=-100', 1000), { start: 900, end: 999 });
  assert.equal(parseByteRange('bytes=-', 1000), null);
  assert.equal(parseByteRange('bytes=1000-', 1000), null);
});
test('scroll animation hooks cover projects, chapters, contact and reduced-motion mode', async () => {
  const css = await readFile('dist/styles.css', 'utf8');
  const app = await readFile('dist/app.js', 'utf8');
  for (const { route, html } of documents) {
    if (route === '/') {
      assert.equal([...html.matchAll(/data-reveal="project"/g)].length, 3);
      assert.ok(html.includes('data-reveal="surface"'));
    } else if (route.includes('projets/')) {
      assert.ok(html.includes('data-reveal="case-intro"'));
      assert.ok(html.includes('data-reveal="chapter"'));
    }
  }
  assert.ok(app.includes('IntersectionObserver'));
  assert.ok(app.includes('requestAnimationFrame(updateScrollMotion)'));
  assert.ok(css.includes('.project[data-reveal="project"].is-inview .project-media'));
  assert.ok(css.includes('@keyframes project-image-arrive'));
  assert.ok(css.includes('@keyframes project-heading-arrive'));
  assert.ok(css.includes('.case-chapter.is-inview>p'));
  assert.ok(css.includes('.hero-connector:before'));
  assert.ok(documents[0].html.includes('--project-delay:120ms'));
  assert.ok(css.includes('@media(prefers-reduced-motion:reduce)'));
  assert.ok(css.includes('selector(details::details-content)'));
});
test('portfolio metadata preserves the full required identity', () => {
  assert.equal(profile.name, 'ABOUBAKAR ADRAMANE');
  assert.ok(documents.every(({html}) => html.includes('name="author" content="ABOUBAKAR ADRAMANE"')));
});
test('production metadata identifies the person and uses the canonical domain', async () => {
  for (const {route,html} of documents.filter(d => !d.route.includes('404'))) {
    assert.ok(html.includes(`<link rel="canonical" href="https://aboubakaradramane.online${route}">`), route);
    assert.ok(html.includes(`<meta property="og:url" content="https://aboubakaradramane.online${route}">`), route);
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(person.name, 'Aboubakar Adramane');
    assert.equal(person.alternateName, 'Aboubakar Sidicke');
    assert.deepEqual(person.sameAs, ['https://github.com/Sidicke']);
    assert.equal(person.url, 'https://aboubakaradramane.online/');
    assert.ok(!person.image);
  }
  const sitemap=await readFile('dist/sitemap.xml','utf8');
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, 10);
  assert.ok(sitemap.includes('https://aboubakaradramane.online/en/projects/hopitel/'));
  assert.ok(!/localhost|127\.0\.0\.1/.test(sitemap));
});
test('localized SEO metadata describes the profile and each case study', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const { route, html } of documents.filter(d => !d.route.includes('404'))) {
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)[1];
    assert.ok(!titles.has(title), `${route}: duplicate title`);
    assert.ok(!descriptions.has(description), `${route}: duplicate description`);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes('property="og:image" content="https://aboubakaradramane.online/assets/portrait-hero-photo.jpg"'), route);
    assert.ok(html.includes('name="twitter:image" content="https://aboubakaradramane.online/assets/portrait-hero-photo.jpg"'), route);
  }
  assert.match(documents.find(d => d.route === '/').html, /<title>.*Backend Python.*intégration IA/);
  assert.match(documents.find(d => d.route === '/en/').html, /<title>.*Python Backend Developer.*AI Integration/);
  assert.ok((await stat('dist/assets/portrait-hero-photo.jpg')).isFile());
});
test('ProfilePage structured data links to Person only on homepages', () => {
  for (const { route, html } of documents) {
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const person = schemas.find(schema => schema['@type'] === 'Person');
    const pages = schemas.filter(schema => schema['@type'] === 'ProfilePage');
    assert.equal(pages.length, route === '/' || route === '/en/' ? 1 : 0, route);
    if (pages.length) {
      assert.equal(pages[0].mainEntity['@id'], person['@id']);
      assert.equal(pages[0].url, `https://aboubakaradramane.online${route}`);
    }
  }
});
test('critical text pairs meet AA', () => {
  const luminance = hex => {
    const rgb = hex.match(/\w\w/g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
  };
  for (const [fg, bg] of [['14243b','f4f7fa'],['536476','f4f7fa'],['ffffff','087f8c'],['b9c7d3','14243b'],['8dd3d5','14243b'],['daeee6','173831']]) {
    const a = luminance(fg), b = luminance(bg);
    assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05) >= 4.5, `${fg} on ${bg}`);
  }
});
