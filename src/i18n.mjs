import fr from './locales/fr.mjs';
import en from './locales/en.mjs';

export const localeData = { fr, en };
export const locales = Object.keys(localeData);
export const getLocale = value => localeData[value] || fr;
export const homePath = locale => locale === 'en' ? '/en/' : '/';
export const projectPath = (slug, locale='fr') => locale === 'en' ? `/en/projects/${slug}/` : `/projets/${slug}/`;
export function caseHomeAnchor(slug, locale='fr') {
  const anchor = slug === 'automatisation-prospection' ? 'workflow' : `projet-${slug}`;
  return `${homePath(locale)}#${anchor}`;
}
export function localHref(href, locale='fr') {
  if (href?.startsWith('project:')) return projectPath(href.slice(8), locale);
  if (locale === 'en' && href?.startsWith('/projets/')) return `/en/projects/${href.slice('/projets/'.length)}`;
  return href;
}
export function localizedProject(project, locale='fr') {
  if (locale !== 'en') return project;
  const translation = en.projects[project.slug];
  return translation ? { ...project, ...translation, chapters: translation.chapters } : project;
}
export function languagePath(slug, locale='fr', home=false) {
  return home ? homePath(locale) : projectPath(slug, locale);
}
