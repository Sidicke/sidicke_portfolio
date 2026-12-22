import { icon } from './icons.mjs';
import { profile } from './content.mjs';
import { getLocale, homePath, projectPath } from './i18n.mjs';
import { getCopy } from './data/copy.mjs';
import { proofs, proofOrder } from './data/projects.mjs';

export const SITE_ORIGIN = 'https://aboubakaradramane.online';
export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
export const arrow = icon('upRight', 'icon arrow');
export const tags = (items, locale='fr') => `<ul class="tags" aria-label="${locale === 'en' ? 'Skills and technologies' : 'Domaines et technologies'}">${items.map(x=>`<li class="tech-badge">${esc(x)}</li>`).join('')}</ul>`;

export function contactLinks(locale='fr') {
  const t = getLocale(locale).ui;
  const links=[];
  if(profile.email) links.push(`<a class="contact-email" href="mailto:${esc(profile.email)}">${esc(profile.email)} ${arrow}</a><button class="copy-button" type="button" data-copy="${esc(profile.email)}">${esc(t.copyEmail)}</button>`);
  if(profile.whatsapp) links.push(`<a class="text-link" href="https://wa.me/${profile.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener noreferrer">${esc(t.whatsapp)} ${arrow}</a>`);
  if(profile.github) links.push(`<a class="text-link" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">${esc(t.github)} ${arrow}</a>`);
  return links.length?links.join(''):`<p class="muted">${esc(t.missingContact)}</p>`;
}

function localeSelector(locale, slug, home) {
  const t = getCopy(locale).nav;
  const frTarget = home ? homePath('fr') : projectPath(slug, 'fr');
  const enTarget = home ? homePath('en') : projectPath(slug, 'en');
  return `<nav class="locale-switch" aria-label="${esc(t.language)}"><a href="${frTarget}" hreflang="fr" lang="fr" data-locale-switch="fr" aria-label="Français" ${locale==='fr'?'aria-current="page"':''}>FR</a><span aria-hidden="true">/</span><a href="${enTarget}" hreflang="en" lang="en" data-locale-switch="en" aria-label="English" ${locale==='en'?'aria-current="page"':''}>EN</a></nav>`;
}

function localizedProof(proof, locale) {
  const value = item => typeof item === 'string' ? item : (item?.[locale] || item?.fr || '');
  return {
    id: proof.id,
    aspect: proof.aspect,
    duration: proof.duration,
    category: value(proof.category),
    title: value(proof.title),
    summary: value(proof.summary),
    objective: value(proof.objective),
    execution: value(proof.execution),
    tools: proof.tools || [],
    preview: proof.preview || '',
    full: proof.full || '',
    webm: proof.webm || '',
    poster: proof.poster || '',
    disclaimer: value(proof.disclaimer),
    isPlaceholder: Boolean(proof.isPlaceholder),
  };
}

function proofTheater(locale) {
  const t = getCopy(locale).proof;
  return `<dialog class="proof-theater liquid-glass" data-proof-theater aria-labelledby="proof-title"><div class="proof-theater-inner"><div class="proof-theater-head"><div><span class="eyebrow" data-proof-category></span><h2 id="proof-title" data-proof-title></h2></div><button class="icon-button" type="button" data-proof-close aria-label="${esc(t.close)}">${icon('close')}</button></div><div class="proof-theater-body"><div class="proof-player"><video data-proof-video playsinline preload="none"></video><div class="proof-player-fallback" data-proof-fallback hidden><strong data-proof-fallback-title>${esc(t.placeholderTitle)}</strong><p data-proof-fallback-text>${esc(t.placeholderText)}</p></div><div class="proof-progress" data-proof-progress role="slider" tabindex="0" aria-label="${esc(t.play)}"><span></span></div><div class="proof-controls"><button class="icon-button" type="button" data-proof-play aria-label="${esc(t.play)}">${icon('pause')}</button><button class="icon-button" type="button" data-proof-mute aria-label="${esc(t.mute)}">${icon('volume')}</button><button class="icon-button" type="button" data-proof-fullscreen aria-label="${esc(t.fullscreen)}">${icon('maximize')}</button><span class="proof-time" data-proof-time>00:00</span><span class="proof-error" data-proof-error hidden>${esc(t.error)}</span></div></div><aside class="proof-panel"><div><span class="eyebrow">${esc(t.objective)}</span><p data-proof-objective></p></div><div><span class="eyebrow">${esc(t.execution)}</span><p data-proof-execution></p></div><div><span class="eyebrow">${esc(t.tools)}</span><ul class="tags" data-proof-tools></ul></div><div class="proof-disclaimer" data-proof-disclaimer hidden><span class="eyebrow">${esc(t.disclaimer)}</span><p data-proof-disclaimer-text></p></div></aside></div><div class="proof-nav"><button class="text-button" type="button" data-proof-prev>${icon('chevronLeft')} ${esc(t.previous)}</button><button class="text-button" type="button" data-proof-next>${esc(t.next)} ${icon('chevronRight')}</button></div></div></dialog>`;
}

export function shell(title, description, body, { home=false, project='', locale='fr', profilePage=false }={}) {
  const t = getLocale(locale).ui;
  const c = getCopy(locale);
  const homeUrl = homePath(locale);
  const currentPath = home ? homeUrl : projectPath(project, locale);
  const nav = `<a href="${homeUrl}#competences" data-nav-spy="competences">${esc(c.nav.competencies)}</a><a href="${homeUrl}#projets" data-nav-spy="projets">${esc(c.nav.work)}</a><a href="${homeUrl}#laboratoire" data-nav-spy="laboratoire">${esc(c.nav.lab)}</a><a href="${homeUrl}#a-propos" data-nav-spy="a-propos">${esc(c.nav.about)}</a>`;
  const mobileNav = `<a href="${homeUrl}#competences">${esc(c.nav.competencies)}</a><a href="${homeUrl}#projets">${esc(c.nav.work)}</a><a href="${homeUrl}#laboratoire">${esc(c.nav.lab)}</a><a href="${homeUrl}#a-propos">${esc(c.nav.about)}</a><a class="btn btn-accent" href="${homeUrl}#contact">${esc(c.nav.cta)} ${arrow}</a>`;
  const selector = localeSelector(locale, project, home);
  const person = JSON.stringify({'@context':'https://schema.org','@type':'Person','@id':SITE_ORIGIN+'/#person',name:'Aboubakar Adramane',alternateName:'Aboubakar Sidicke',url:SITE_ORIGIN+'/',jobTitle:locale==='en'?'Python Backend Developer & AI Integration':'Développeur Backend Python & intégration IA',sameAs:[profile.github]}).replace(/</g,'\\u003c');
  const pageSchema = profilePage ? `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage','@id':SITE_ORIGIN+currentPath+'#profile',url:SITE_ORIGIN+currentPath,mainEntity:{'@id':SITE_ORIGIN+'/#person'}}).replace(/</g,'\\u003c')}</script>` : '';
  const frAlternate = home ? homePath('fr') : projectPath(project, 'fr');
  const enAlternate = home ? homePath('en') : projectPath(project, 'en');
  const runtime = {
    locale,
    ui: {
      copyEmail: t.copyEmail,
      copiedEmail: c.contact.copied,
      copyUnavailable: c.contact.copyUnavailable,
      launchSimulation: t.launchSimulation,
      replaySimulation: t.replaySimulation,
      approveContact: t.approveContact,
      resetSimulation: t.resetSimulation,
      imageUnavailable: t.imageUnavailable,
      placeholderTitle: c.proof.placeholderTitle,
      placeholderText: c.proof.placeholderText,
      proofError: c.proof.error,
      play: c.proof.play,
      pause: c.proof.pause,
      mute: c.proof.mute,
      unmute: c.proof.unmute,
      demoMessage: locale === 'en' ? 'Hello, I would like to see a demo of ZennShop v1' : 'Bonjour, j’aimerais voir une démo de ZennShop v1',
    },
    workflow: getLocale(locale).workflow,
    proofs: Object.fromEntries(proofs.map(proof => [proof.id, localizedProof(proof, locale)])),
    proofOrder,
  };
  const runtimeCopy = JSON.stringify(runtime).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="${locale==='en'?'en':'fr'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0A0B0E"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE_ORIGIN}${currentPath}"><meta property="og:image" content="${SITE_ORIGIN}${esc(profile.portrait.src)}"><meta property="og:image:alt" content="${esc(profile.portrait.alt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE_ORIGIN}${esc(profile.portrait.src)}"><meta name="twitter:image:alt" content="${esc(profile.portrait.alt)}"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><script type="application/ld+json">${person}</script>${pageSchema}<meta property="og:locale" content="${getLocale(locale).ogLocale}"><meta name="author" content="ABOUBAKAR ADRAMANE"><link rel="canonical" href="${SITE_ORIGIN}${currentPath}"><link rel="alternate" hreflang="fr" href="${SITE_ORIGIN}${frAlternate}"><link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${enAlternate}"><link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${frAlternate}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/geist.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script id="runtime-copy" type="application/json">${runtimeCopy}</script><script type="module" src="/app.js"></script><noscript><style>.menu-toggle{display:none!important}.site-header{position:static}</style></noscript></head><body id="top" data-page="${home?'home':'case'}" data-locale="${locale}"><a class="skip-link" href="#main">${esc(t.skip)}</a><header class="site-header liquid-glass"><div class="header-progress" aria-hidden="true"><span data-global-progress></span></div><a class="brand" href="${homeUrl}" aria-label="${esc(t.home)}">aa.<span class="brand-name">Aboubakar Adramane</span></a><nav class="desktop-nav" aria-label="${esc(t.navigation)}">${nav}</nav><div class="header-tools">${selector}<a class="btn btn-accent header-cta" href="${homeUrl}#contact">${esc(c.nav.cta)} ${arrow}</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">${esc(c.nav.menu)}<span class="menu-lines" aria-hidden="true"></span></button></div></header><nav id="mobile-menu" class="mobile-menu liquid-glass" aria-label="${esc(t.navigation)}" hidden>${mobileNav}${selector}</nav>${body}${proofTheater(locale)}<footer class="site-footer"><div class="footer-top"><span class="eyebrow">${esc(c.contact.eyebrow)}</span><a class="footer-mail" href="mailto:${esc(profile.email)}">${esc(profile.email)} ${arrow}</a></div><div class="footer-bottom"><p>${esc(c.contact.footer)}</p><div class="footer-links"><a class="text-link" href="https://wa.me/${profile.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener noreferrer">${esc(c.contact.whatsapp)} ${arrow}</a><a class="text-link" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">${esc(c.contact.github)} ${arrow}</a><a class="text-link" href="#top">${esc(t.footerTop)} ${icon('up')}</a></div></div></footer><div id="notification" class="notification" role="status" aria-live="polite"></div></body></html>`;
}
