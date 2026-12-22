import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from '../scripts/build.mjs';
import { profile, allProjects, projects } from '../src/content.mjs';
import { contactLinks } from '../src/render.mjs';
import { parseByteRange } from '../scripts/range.mjs';

await build();
const routes = ['/', ...allProjects.map(p => `/projets/${p.slug}/`), '/404.html', '/en/', ...allProjects.map(p => `/en/projects/${p.slug}/`), '/en/404.html'];
const documents = await Promise.all(routes.map(async route => ({ route, html: await readFile('dist' + (route.endsWith('/') ? route + 'index.html' : route), 'utf8') })));
const home = documents.find(d => d.route === '/').html;
const homeEn = documents.find(d => d.route === '/en/').html;
const zenn = documents.find(d => d.route === '/projets/zennshop/').html;
const zennEn = documents.find(d => d.route === '/en/projects/zennshop/').html;

test('Vercel publishes the generated multi-page site', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.buildCommand, 'npm run build');
  assert.equal(config.outputDirectory, 'dist');
  assert.ok(!config.rewrites?.length, 'Unknown routes must not fall through to the homepage');
  assert.ok(documents.find(d => d.route === '/').html.includes('<html lang="fr">'));
  assert.ok(documents.find(d => d.route === '/en/').html.includes('<html lang="en">'));
  assert.ok((await stat('dist/404.html')).isFile());
  assert.ok(!(await readdir('dist')).includes('aboubakar-portfolio-kit-v3'));
  assert.ok(!(await readdir('dist')).includes('portfolio-astra'));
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
  const css = await readFile('dist/styles.css', 'utf8');
  for (const match of css.matchAll(/url\(['"]?(\/assets\/[^)'"\s]+)['"]?\)/g)) {
    assert.ok((await stat(`dist${match[1]}`)).isFile(), match[1]);
  }
});

test('every document has one h1, the correct language, description and unique IDs', () => {
  for (const { route, html } of documents) {
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, route);
    assert.ok(html.includes(`<html lang="${route.startsWith('/en') ? 'en' : 'fr'}">`));
    assert.ok(html.includes('name="description"'));
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, route);
  }
});

test('ZennShop stays in the Projects section, after Tekbot, with an honest local-only status', () => {
  const tekbot = home.indexOf('id="projet-tekbot-robotics"');
  const zennIndex = home.indexOf('id="projet-zennshop"');
  const workflow = home.indexOf('id="workflow"');
  assert.ok(tekbot > -1 && zennIndex > tekbot && workflow > zennIndex, 'ZennShop must sit between Tekbot and the workflow');
  assert.ok(home.includes('SaaS · v1 disponible (en local)'));
  assert.ok(home.includes('SaaS développé'));
  assert.ok(home.includes('Un produit SaaS que j’ai conçu et développé.'));
  assert.ok(home.includes('Demander une démo'));
  assert.ok(home.includes('mailto:faouziatoudounna@gmail.com?subject=D%C3%A9mo%20ZennShop%20v1'));
  assert.ok(home.includes('wa.me/2290168765927?text=Bonjour'));
  assert.ok(!/href="#"/.test(home));
  assert.ok(!/href="[^"]*(?:localhost|127\.0\.0\.1|example\.com)/i.test(home));
  for (const item of ['Next.js 16', 'React 19', 'NestJS 11', 'PostgreSQL / Prisma', 'Tailwind CSS 4', 'Socket.io', 'PayDunya']) {
    assert.ok(home.includes(item), item);
  }
  assert.ok(homeEn.includes('SaaS · v1 available (local)'));
  assert.ok(homeEn.includes('Request a demo'));
  assert.ok(!home.includes('90 tests'), 'Technical figures belong to the detailed case study, not the card.');
});

test('the ZennShop case study is bilingual and keeps internal figures in context', () => {
  assert.ok(zenn.includes('90 tests front-end au vert'));
  assert.ok(zenn.includes('rapports internes'));
  assert.ok(zenn.includes('aucun débordement horizontal'));
  assert.ok(zenn.includes('v1 disponible (en local)'));
  assert.ok(zenn.includes('Captures de la v1'));
  assert.ok(zenn.includes('/media/projects/zennshop/01-accueil.webp'));
  assert.ok(zennEn.includes('90 green front-end tests'));
  assert.ok(zennEn.includes('internal reports'));
  assert.ok(zennEn.includes('v1 available (local)'));
  assert.ok(!/localhost|127\.0\.0\.1/.test(zenn + zennEn));
});

test('the four proof pillars, the hero canvas and the theater are present', () => {
  assert.ok(home.includes('id="competences"'));
  assert.equal([...home.matchAll(/role="tab"/g)].length, 4);
  assert.equal([...home.matchAll(/role="tabpanel"/g)].length, 4);
  for (const title of ['Dev Agentique &amp; Systèmes', 'Motion Design IA', 'Montage Vidéo', 'Création 3D Blender']) {
    assert.ok(home.includes(title), title);
  }
  assert.ok(home.includes('Comment tout se relie'));
  assert.ok(home.includes('data-hero-canvas'));
  assert.ok(home.includes('hero-poster.webp'));
  assert.ok(home.includes('data-hero-bar'));
  assert.equal([...home.matchAll(/data-caption="[123]"/g)].length, 3);
  assert.ok(home.includes('data-proof-theater'));
  assert.ok(home.includes('data-brief-compare'));
  assert.ok(home.includes('data-rush-compare'));
  assert.ok(home.includes('data-pass-compare'));
  assert.equal([...home.matchAll(/data-pass-img=/g)].length, 3);
  assert.ok(home.includes('Liquid Glass') === false);
  assert.ok(home.includes('class="workflow-demo liquid-glass"'));
});

test('Tekbot is a vertical proof with a local poster and an honest disclaimer', () => {
  assert.ok(home.includes('data-proof-id="tekbot-interview"'));
  assert.ok(home.includes('phone-frame-9-16'));
  assert.ok(home.includes('tekbot/interview-poster.webp'));
  assert.ok(home.includes('tekbot/interview.mp4'));
  assert.ok(home.includes('Cette interview apporte le contexte humain du challenge. Elle ne constitue pas une démonstration du robot.'));
  assert.ok(!home.includes('tekbot-interview-web.mp4'));
  const tekbotCase = documents.find(d => d.route === '/projets/tekbot-robotics/').html;
  assert.ok(tekbotCase.includes('data-proof-open="tekbot-interview"'));
});

test('video and proof media are included in the built site', async () => {
  const files = [
    'dist/media/projects/tekbot/interview.mp4',
    'dist/media/projects/tekbot/interview.webm',
    'dist/media/projects/tekbot/interview-poster.webp',
    'dist/media/projects/zennshop/launch-16x9.mp4',
    'dist/media/projects/zennshop/launch-9x16.mp4',
    'dist/media/proofs/video-edit/cars.mp4',
    'dist/media/proofs/video-edit/cles-3d.mp4',
    'dist/media/blender/pass-wireframe.webp',
    'dist/media/blender/pass-clay.webp',
    'dist/media/blender/pass-beauty.webp',
    'dist/media/blender/turntable.mp4',
    'dist/media/blender/turntable.webm',
    'dist/media/hero/hero-poster.webp',
  ];
  for (const file of files) assert.ok((await stat(file)).isFile(), file);
  const hero = await readdir('dist/media/hero/desktop');
  assert.equal(hero.length, 90);
  assert.equal((await readdir('dist/media/hero/mobile')).length, 45);
});

test('web media stays inside the agreed budget', async () => {
  const size = async file => (await stat(file)).size;
  const heroTotal = (await Promise.all((await readdir('dist/media/hero/desktop')).map(f => size(`dist/media/hero/desktop/${f}`)))).reduce((a, b) => a + b, 0);
  const mobileTotal = (await Promise.all((await readdir('dist/media/hero/mobile')).map(f => size(`dist/media/hero/mobile/${f}`)))).reduce((a, b) => a + b, 0);
  assert.ok(heroTotal < 5 * 1024 * 1024, `hero ${heroTotal}`);
  assert.ok(mobileTotal < 1.5 * 1024 * 1024, `mobile ${mobileTotal}`);
  assert.ok(await size('dist/media/blender/turntable.mp4') < 2 * 1024 * 1024);
  assert.ok(await size('dist/media/proofs/video-edit/cars-preview.mp4') < 2 * 1024 * 1024);
  assert.ok(await size('dist/media/proofs/video-edit/cles-3d-preview.mp4') < 2 * 1024 * 1024);
  assert.ok(await size('dist/media/projects/zennshop/launch-16x9-preview.mp4') < 2 * 1024 * 1024);
  assert.ok(await size('dist/media/projects/tekbot/interview.mp4') < 5 * 1024 * 1024);
});

test('configured contact links are exact and no absent network is invented', () => {
  assert.ok(home.includes('mailto:faouziatoudounna@gmail.com'));
  assert.ok(home.includes('https://wa.me/2290168765927'));
  assert.ok(home.includes('https://github.com/Sidicke'));
  assert.ok(!home.includes('linkedin.com'));
  assert.ok(!/href="[^"]*(?:localhost|127\.0\.0\.1)/i.test(home));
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

test('legacy case studies keep their status and bilingual navigation', () => {
  assert.ok(documents.find(d => d.route === '/projets/hopitel/').html.includes('Prototype académique'));
  assert.ok(documents.find(d => d.route === '/projets/climate-insight/').html.includes('2ᵉ place nationale'));
  assert.ok(documents.find(d => d.route === '/projets/tekbot-robotics/').html.includes('Quarts de finale'));
  assert.ok(documents.find(d => d.route === '/projets/automatisation-prospection/').html.includes('Google Maps et Apify'));
  for (const { route, html } of documents.filter(d => d.route.startsWith('/en/projects/'))) {
    assert.ok(html.includes('My contribution'), route);
    assert.ok(html.includes('Outcome'), route);
  }
});

test('language routes are shareable and preserve the current project', () => {
  for (const { route, html } of documents) {
    const target = route === '/404.html' ? '/en/' : route === '/en/404.html' ? '/' : route.startsWith('/en/projects/') ? route.replace('/en/projects/', '/projets/') : route.startsWith('/en/') ? route.replace('/en/', '/') : route.startsWith('/projets/') ? route.replace('/projets/', '/en/projects/') : route === '/' ? '/en/' : `/en${route}`;
    assert.ok(html.includes(`hreflang="${route.startsWith('/en') ? 'fr' : 'en'}" href="https://aboubakaradramane.online${target}`), `${route}: alternate ${target}`);
    assert.ok(html.includes('data-locale-switch="fr"'));
    assert.ok(html.includes('data-locale-switch="en"'));
  }
});

test('video byte ranges support playback seeking and reject invalid requests', () => {
  assert.deepEqual(parseByteRange('bytes=0-99', 1000), { start: 0, end: 99 });
  assert.deepEqual(parseByteRange('bytes=700-', 1000), { start: 700, end: 999 });
  assert.deepEqual(parseByteRange('bytes=-100', 1000), { start: 900, end: 999 });
  assert.equal(parseByteRange('bytes=-', 1000), null);
  assert.equal(parseByteRange('bytes=1000-', 1000), null);
});

test('portfolio metadata preserves the full required identity', () => {
  assert.equal(profile.name, 'ABOUBAKAR ADRAMANE');
  assert.ok(documents.every(({ html }) => html.includes('name="author" content="ABOUBAKAR ADRAMANE"')));
});

test('production metadata identifies the person and uses the canonical domain', async () => {
  for (const { route, html } of documents.filter(d => !d.route.includes('404'))) {
    assert.ok(html.includes(`<link rel="canonical" href="https://aboubakaradramane.online${route}">`), route);
    assert.ok(html.includes(`<meta property="og:url" content="https://aboubakaradramane.online${route}">`), route);
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(person.name, 'Aboubakar Adramane');
    assert.equal(person.alternateName, 'Aboubakar Sidicke');
    assert.deepEqual(person.sameAs, ['https://github.com/Sidicke']);
    assert.equal(person.url, 'https://aboubakaradramane.online/');
    assert.ok(!person.image);
  }
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, 12);
  assert.ok(sitemap.includes('https://aboubakaradramane.online/en/projects/zennshop/'));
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
  assert.match(documents.find(d => d.route === '/').html, /<title>.*Dev Agentique/);
  assert.match(documents.find(d => d.route === '/en/').html, /<title>.*Agentic Developer/);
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
  for (const [fg, bg] of [['f2f3f5', '0a0b0e'], ['9aa0ac', '0a0b0e'], ['9aa0ac', '14161b'], ['0a0b0e', 'ff6b2c'], ['2ee6a6', '0a0b0e'], ['0a0b0e', '2ee6a6']]) {
    const a = luminance(fg), b = luminance(bg);
    assert.ok((Math.max(a, b) + .05) / (Math.min(a, b) + .05) >= 4.5, `${fg} on ${bg}`);
  }
});

test('scroll animation hooks cover the hero, tabs, proofs and reduced motion', async () => {
  const css = await readFile('dist/styles.css', 'utf8');
  const app = await readFile('dist/app.js', 'utf8');
  assert.ok(app.includes('IntersectionObserver'));
  assert.ok(app.includes('requestAnimationFrame'));
  assert.ok(app.includes('data-hero-canvas'));
  assert.ok(app.includes('data-proof-theater'));
  assert.ok(css.includes('@media (prefers-reduced-motion:reduce)'));
  assert.ok(css.includes('--accent:#FF6B2C'));
  assert.ok(css.includes('--status-ok:#2EE6A6'));
  assert.ok(css.includes('.phone-frame-9-16'));
  assert.ok(css.includes('.liquid-glass'));
  assert.ok(!css.includes('#087f8c'));
  assert.ok(!css.includes('#f4f7fa'));
});
