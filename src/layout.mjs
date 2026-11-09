import { icon } from './icons.mjs';
import { profile } from './content.mjs';
import { getLocale, homePath, projectPath } from './i18n.mjs';

export const SITE_ORIGIN = 'https://aboubakaradramane.online';
export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
export const arrow = icon('upRight', 'icon arrow');
export const tags = (items, locale='fr') => `<ul class="tags" aria-label="${locale === 'en' ? 'Skills and technologies' : 'Domaines et technologies'}">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;

export function contactLinks(locale='fr') {
  const t = getLocale(locale).ui;
  const links=[];
  if(profile.email) links.push(`<a class="contact-email" href="mailto:${esc(profile.email)}">${esc(profile.email)} ${arrow}</a><button class="copy-button" data-copy="${esc(profile.email)}">${esc(t.copyEmail)}</button>`);
  if(profile.whatsapp) links.push(`<a class="text-link" href="https://wa.me/${profile.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener noreferrer">${esc(t.whatsapp)} ${arrow}</a>`);
  if(profile.github) links.push(`<a class="text-link" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">${esc(t.github)} ${arrow}</a>`);
  return links.length?links.join(''):`<p>${esc(t.missingContact)}</p>`;
}

function localeSelector(locale, slug, home) {
  const t = getLocale(locale).ui;
  const frTarget = home ? homePath('fr') : projectPath(slug, 'fr');
  const enTarget = home ? homePath('en') : projectPath(slug, 'en');
  return `<nav class="locale-switch" aria-label="${esc(t.languageLabel)}"><a href="${frTarget}" hreflang="fr" lang="fr" data-locale-switch="fr" aria-label="Français" ${locale==='fr'?'aria-current="page"':''}>FR</a><span aria-hidden="true">/</span><a href="${enTarget}" hreflang="en" lang="en" data-locale-switch="en" aria-label="English" ${locale==='en'?'aria-current="page"':''}>EN</a></nav>`;
}

export function shell(title,description,body,{home=false,project='',locale='fr',profilePage=false}={}) {
 const t=getLocale(locale).ui;
 const runtimeCopy=JSON.stringify({locale,ui:{copyEmail:t.copyEmail,copiedEmail:t.copiedEmail,copyUnavailable:t.copyUnavailable,systemBackendDescription:t.systemBackendDescription,systemOrchestrationDescription:t.systemOrchestrationDescription,systemInput:t.systemInput,systemProcess:t.systemProcess,systemResult:t.systemResult,systemAIInput:t.systemAIInput,systemAIProcess:t.systemAIProcess,systemAIResult:t.systemAIResult,launchSimulation:t.launchSimulation,replaySimulation:t.replaySimulation,approveContact:t.approveContact,resetSimulation:t.resetSimulation},workflow:getLocale(locale).workflow}).replace(/</g,'\\u003c');
 const homeUrl=homePath(locale);
 const anchors=locale==='en'?{work:'projets',expertise:'expertises',about:'a-propos',contact:'contact'}:{work:'projets',expertise:'expertises',about:'a-propos',contact:'contact'};
 const currentPath=home?homeUrl:projectPath(project,locale);
 const person=JSON.stringify({'@context':'https://schema.org','@type':'Person','@id':SITE_ORIGIN+'/#person',name:'Aboubakar Adramane',alternateName:'Aboubakar Sidicke',url:SITE_ORIGIN+'/',jobTitle:locale==='en'?'Python Backend Developer & AI Integration':'Développeur Backend Python & intégration IA',sameAs:[profile.github]}).replace(/</g,'\\u003c');
 const pageSchema=profilePage?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage','@id':SITE_ORIGIN+currentPath+'#profile',url:SITE_ORIGIN+currentPath,mainEntity:{'@id':SITE_ORIGIN+'/#person'}}).replace(/</g,'\\u003c')}</script>`:'';
 const frAlternate=home?homePath('fr'):projectPath(project,'fr');
 const enAlternate=home?homePath('en'):projectPath(project,'en');
 const nav=`<a href="${homeUrl}#${anchors.work}">${esc(t.work)}</a><a href="${homeUrl}#${anchors.expertise}">${esc(t.expertise)}</a><a href="${homeUrl}#${anchors.about}">${esc(t.about)}</a>`;
 const selector=localeSelector(locale,project,home);
 return `<!doctype html><html lang="${locale==='en'?'en':'fr'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#F4F7FA"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE_ORIGIN}${currentPath}"><meta property="og:image" content="${SITE_ORIGIN}${esc(profile.portrait.src)}"><meta property="og:image:alt" content="${esc(profile.portrait.alt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE_ORIGIN}${esc(profile.portrait.src)}"><meta name="twitter:image:alt" content="${esc(profile.portrait.alt)}"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><script type="application/ld+json">${person}</script>${pageSchema}<meta property="og:locale" content="${getLocale(locale).ogLocale}"><meta name="author" content="ABOUBAKAR ADRAMANE"><link rel="canonical" href="${SITE_ORIGIN}${currentPath}"><link rel="alternate" hreflang="fr" href="${SITE_ORIGIN}${frAlternate}"><link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${enAlternate}"><link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${frAlternate}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/geist.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script id="runtime-copy" type="application/json">${runtimeCopy}</script><script type="module" src="/app.js"></script><noscript><style>.mobile-menu[hidden]{display:block!important}.menu-toggle,[data-enhanced]{display:none!important}.header{position:static}@media(min-width:900px){.mobile-menu[hidden]{display:none!important}}</style></noscript></head><body id="top" data-page="${home?'home':'case'}" data-locale="${locale}" data-route="${currentPath}" ${project?`data-project="${esc(project)}"`:''}><a class="skip-link" href="#main">${esc(t.skip)}</a><header class="header"><div class="header-inner wide"><a class="wordmark" href="${homeUrl}" aria-label="${esc(t.home)}">aa<span>.</span><span class="wordmark-name">ABOUBAKAR<br>ADRAMANE</span></a><nav class="desktop-nav" aria-label="${esc(t.navigation)}">${nav}</nav>${selector}<a class="header-contact" href="${homeUrl}#${anchors.contact}">${esc(t.headerContact)} ${arrow}</a><button class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu">${esc(t.menu)} <span class="menu-lines" aria-hidden="true"></span></button></div><nav class="mobile-menu wide" id="mobile-menu" aria-label="${esc(t.navigation)}" hidden>${nav}<a href="${homeUrl}#${anchors.contact}">${esc(t.contact)} ${arrow}</a>${selector}</nav><div class="reading-progress" aria-hidden="true"></div></header>${body}<footer class="footer wide"><a class="wordmark" href="${homeUrl}" aria-label="${esc(t.home)}">aa<span>.</span></a><p>ABOUBAKAR ADRAMANE<br><span>${esc(t.footerRole)}</span></p><a href="#top">${esc(t.footerTop)} ${icon('up', 'icon inline-icon')}</a></footer><p class="notification" id="notification" role="status"></p></body></html>`;
}
