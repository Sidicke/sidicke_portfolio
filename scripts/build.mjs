import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export async function build() {
  const { homePage, casePage, notFoundPage } = await import('../src/render.mjs');
  const { allProjects } = await import('../src/content.mjs');
  const { SITE_ORIGIN } = await import('../src/layout.mjs');
  await rm('dist', { recursive: true, force: true });
  await mkdir('dist', { recursive: true });
  await cp('public', 'dist', { recursive: true });
  await cp('src/styles.css', 'dist/styles.css');
  await cp('src/app.js', 'dist/app.js');
  await cp('src/workflow.js', 'dist/workflow.js');
  await writeFile('dist/index.html', homePage('fr'));
  await writeFile('dist/404.html', notFoundPage('fr'));
  for (const project of allProjects) {
    const dir = `dist/projets/${project.slug}`;
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/index.html`, casePage(project,'fr'));
  }
  await mkdir('dist/en/projects', { recursive: true });
  await writeFile('dist/en/index.html', homePage('en'));
  await writeFile('dist/en/404.html', notFoundPage('en'));
  for (const project of allProjects) {
    const dir = `dist/en/projects/${project.slug}`;
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}/index.html`, casePage(project,'en'));
  }
  const pairs = [['/', '/en/'], ...allProjects.map(p => [`/projets/${p.slug}/`, `/en/projects/${p.slug}/`])];
  const urls = pairs.flatMap(([fr,en]) => [fr,en].map(path => `<url><loc>${SITE_ORIGIN}${path}</loc><xhtml:link rel="alternate" hreflang="fr" href="${SITE_ORIGIN}${fr}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${fr}"/></url>`)).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await build();
  const { allProjects } = await import('../src/content.mjs');
  console.log(`Build terminé : pages FR/EN, ${allProjects.length} projets (${allProjects.length * 2} études de cas) et pages 404 dans dist/.`);
}
