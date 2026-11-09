import { icon } from './icons.mjs';
import { profile, projects, allProjects } from './content.mjs';
import { getLocale, homePath, projectPath, caseHomeAnchor, localizedProject, localHref } from './i18n.mjs';
import { shell, esc, arrow, tags, contactLinks } from './layout.mjs';
import { system, photo, projectMedia, diagram, workflowDemo, interviewPlayer } from './visuals.mjs';
export { esc, contactLinks } from './layout.mjs';


function hero(locale) {
 const t=getLocale(locale).ui;
 return `<section class="hero wide" aria-labelledby="hero-title"><div class="hero-meta"><span>${esc(t.heroRole)}</span><span>${esc(t.heroMeta)}</span></div><h1 id="hero-title" class="hero-name" aria-label="ABOUBAKAR ADRAMANE"><span class="name-line"><span class="name-first">ABOUBAKAR</span></span><span class="name-line"><span class="name-last">ADRAMANE<span>.</span></span></span></h1><div class="hero-body"><div class="hero-copy"><p class="eyebrow">${esc(t.heroEyebrow)}</p><h2>${esc(t.heroTitle)}<br><em>${esc(t.heroTitleAccent)}</em></h2><p class="hero-description">${esc(t.heroDescription)}</p><div class="hero-actions"><a class="button" href="#projets">${esc(t.explore)} ${arrow}</a><a class="text-link" href="#contact">${esc(t.discuss)} ${arrow}</a></div></div>${system(locale)}</div><div class="hero-bottom"><span>${esc(t.heroBackend)}</span><span class="hero-connector" aria-hidden="true"></span><span>${esc(t.heroOrchestration)}</span></div></section>`;
}

const interviewButton=(t)=>`<button class="video-launch" type="button" data-video-launch aria-label="${esc(t.interviewLabel)}">${esc(t.watchInterview)} ${arrow}</button>`;
function caseLink(p,locale, label) {
 return `<a class="text-link" href="${projectPath(p.slug,locale)}" data-case-link="${p.slug}">${esc(label)} ${arrow}</a>`;
}
function projectRow(p,i,locale) {
 const t=getLocale(locale).ui;
 const art=p.kind==='robot'
  ? `${projectMedia(p,false,locale)}<div class="project-media-actions">${interviewButton(t)}${caseLink(p,locale,t.caseStudy)}</div>`
  : `<a class="project-art-link" href="${projectPath(p.slug,locale)}" data-case-link="${p.slug}" aria-label="${esc(t.caseStudy)} ${esc(p.name)}">${projectMedia(p,false,locale)}</a>`;
 return `<article class="project project-${p.kind}" id="projet-${p.slug}" data-project="${p.slug}" data-reveal="project" style="--project-delay:${i*120}ms"><div class="project-heading"><div><span class="eyebrow">${esc(p.category)} · ${esc(p.year)}</span><h3><a href="${projectPath(p.slug,locale)}" data-case-link="${p.slug}">${esc(p.name)} ${arrow}</a></h3></div><span class="project-status">${esc(p.status)}</span></div><div class="project-layout"><div class="project-media-column">${art}</div><div class="project-copy"><span class="project-label">${esc(p.context)}</span><h4>${esc(p.title)}</h4><p>${esc(p.summary)}</p><dl class="project-role"><dt>${esc(t.projectRole)}</dt><dd>${esc(p.role)}</dd></dl>${tags(p.tags,locale)}${caseLink(p,locale,t.caseStudy)}</div></div></article>`;
}

function work(locale) {
 const t=getLocale(locale).ui;
 const visible=projects.map((p,i)=>projectRow(localizedProject(p,locale),i,locale)).join('');
 const lead=localizedProject(allProjects.find(p=>p.slug==='automatisation-prospection'),locale);
 return `<section class="work wide" id="projets"><div class="work-intro" data-reveal="line"><div class="section-kicker"><span class="eyebrow">${esc(t.workEyebrow)}</span><span class="section-rule" aria-hidden="true"></span></div><div class="work-intro-grid"><h2>${esc(t.workTitle)}</h2><p>${esc(t.workLead)}</p></div></div>${visible}${interviewPlayer(locale)}<section class="workflow-section" id="workflow"><div class="supplement-heading"><span class="eyebrow">${esc(t.workflowEyebrow)}</span><h3>${esc(t.workflowTitle)}<br><em>${esc(t.workflowAccent)}</em></h3><div><p>${esc(t.workflowIntro)}</p>${caseLink(lead,locale,t.workflowLink)}</div></div>${workflowDemo(locale)}</section></section>`;
}

function lab(locale) {
 const t=getLocale(locale).ui;
 return `<section class="lab" id="laboratoire" aria-labelledby="lab-title" data-reveal="lab"><div class="lab-heading"><span class="eyebrow">${esc(t.labEyebrow)}</span><h3 id="lab-title">${esc(t.labTitle)}<br><span>${esc(t.labSubtitle)}</span></h3><p>${esc(t.labIntro)}</p></div><div class="lab-workbench"><div class="lab-workflows"><section class="lab-flow"><h4>Video Studio</h4><ol class="lab-pipeline" aria-label="${locale==='en'?'Video Studio workflow':'Workflow Video Studio'}"><li><strong>${esc(t.labSource)}</strong><span>${esc(t.labSourceDetail)}</span></li><li><strong>${esc(t.labAnalyse)}</strong><span>${esc(t.labAnalyseDetail)}</span></li><li><strong>${esc(t.labPrepare)}</strong><span>${esc(t.labPrepareDetail)}</span></li><li><strong>${esc(t.labRender)}</strong><span>${esc(t.labRenderDetail)}</span></li></ol></section><section class="lab-flow"><h4>Remotion Lab</h4><ol class="lab-pipeline" aria-label="${locale==='en'?'Remotion Lab workflow':'Workflow Remotion Lab'}"><li><strong>${esc(t.labStory)}</strong><span>${esc(t.labStoryDetail)}</span></li><li><strong>${esc(t.labPrepare)}</strong><span>${esc(t.labAnalyseDetail)}</span></li><li><strong>${esc(t.labBuild)}</strong><span>${esc(t.labBuildDetail)}</span></li><li><strong>${esc(t.labRender)}</strong><span>${esc(t.labRenderDetail)}</span></li></ol></section></div><div class="lab-attribution"><div><h4>${esc(t.labAttributionTitle)}</h4><p>${esc(t.labAttribution)}</p></div></div><div class="lab-result"><strong>${esc(t.labResult)}</strong><p>${esc(t.videoNote)}</p></div></div></section>`;
}

function expertise(locale) {
 const t=getLocale(locale).ui;
 const services=getLocale(locale).services || [];
 const titles=[t.serviceBackend,t.serviceOrchestration,t.serviceAutomation];
 const frServices=(awaitServicesFallback(locale));
 return `<section class="expertise dark" id="expertises" data-reveal="surface"><div class="wide"><div class="expertise-heading" data-reveal="heading"><span class="eyebrow">${esc(t.expertiseEyebrow)}</span><h2>${esc(t.expertiseTitle)}<br><em>${esc(t.expertiseAccent)}</em></h2><p>${esc(t.expertiseLead)}</p></div><div class="services">${frServices.map((s,i)=>`<details class="service" ${i<2?'open':''}><summary><span><strong>${esc(titles[i])}</strong><small>${esc(s.intro)}</small></span>${icon('plus', 'icon service-toggle')}</summary><div class="service-body"><p>${esc(s.body)}</p><div>${tags(s.tags,locale)}<a class="text-link" href="${esc(localHref(s.href,locale))}">${esc(s.label)} ${arrow}</a></div></div></details>`).join('')}</div>${lab(locale)}</div></section>`;
}
function awaitServicesFallback(locale) {
 const data=getLocale(locale);
 if(data.services) return data.services;
 return [
  {intro:'De l’interface aux fondations de l’application.',body:'Je construis des interfaces web et les relie à la logique métier, aux API, aux données et aux permissions. Je peux organiser des agents IA et des outils spécialisés pour aider à développer et intégrer les composants, puis je relis et teste le résultat.',tags:['Frontend','Backend','API & données','Intégration'],href:'project:hopitel',label:'Voir le socle de HOPITEL'},
  {intro:'Un objectif décomposé. Des contributions vérifiées.',body:'Je traduis le besoin en tâches, organise le travail des agents et des outils, et les connecte aux ressources existantes. Je guide les implémentations, relis les résultats et les soumets à des tests. L’objectif est un travail cohérent et vérifiable, sous contrôle humain.',tags:['Décomposition','Agents & outils','Revue & validation'],href:'#laboratoire',label:'Dans Video Studio / Remotion Lab'},
  {intro:'Les bons outils, dans le bon ordre.',body:'Je construis des workflows qui font circuler l’information entre vos services. Collecte, synthèse, analyse et déclenchement : chaque étape a une fonction précise, avec une validation humaine lorsqu’une décision ou un contact l’exige.',tags:['Services connectés','Workflows','Validation humaine'],href:'project:automatisation-prospection',label:'Explorer le workflow de prospection'},
 ];
}

function about(locale) {
 const t=getLocale(locale).ui;
 const method=getLocale(locale).method || [];
 return `<section class="about wide" id="a-propos"><div class="about-heading" data-reveal="heading"><span class="eyebrow">${esc(t.aboutEyebrow)}</span><h2>${esc(t.aboutTitle)}<br><em>${esc(t.aboutAccent)}</em></h2></div><div class="about-grid"><figure class="about-portrait">${profile.aboutPhoto?photo(profile.aboutPhoto):'<div class="about-monogram" aria-hidden="true">a<span>a.</span></div><div class="about-outline" aria-hidden="true"></div>'}<figcaption>ABOUBAKAR ADRAMANE<span>${esc(t.aboutPortraitRole)}</span></figcaption></figure><div class="about-copy"><p class="lead">${esc(t.aboutLead)}</p><p>${esc(t.aboutText1)}</p><p>${esc(t.aboutText2)}</p><p>${esc(t.aboutText3)}</p><dl class="milestones"><div><dt>2026</dt><dd><strong>${esc(t.milestoneDegree)}</strong><span>${esc(t.milestoneDegreeDetail)}</span></dd></div><div><dt>2025</dt><dd><strong>${esc(t.milestoneGaia)}</strong><span>${esc(t.milestoneGaiaDetail)}</span></dd></div><div><dt>2025</dt><dd><strong>${esc(t.milestoneTekbot)}</strong><span>${esc(t.milestoneTekbotDetail)}</span></dd></div></dl></div></div><section class="method" aria-labelledby="method-title"><div class="method-intro"><span class="eyebrow">${esc(t.methodEyebrow)}</span><h3 id="method-title">${esc(t.methodTitle)}</h3></div><ol class="method-steps">${method.map(([label,title,text],i)=>`<li data-reveal="step" style="--step:${i}"><span class="method-label">${esc(label)}</span><div><h4>${esc(title)}</h4><p>${esc(text)}</p></div></li>`).join('')}</ol></section></section>`;
}

function contact(locale) {
 const t=getLocale(locale).ui;
 return `<section class="contact dark" id="contact" data-reveal="surface"><div class="wide"><div class="contact-top"><span class="eyebrow">${esc(t.contactEyebrow)}</span><p>${esc(t.contactIntro)}</p></div><div class="contact-title-row"><h2>${esc(t.contactTitle)}<br><em>${esc(t.contactAccent)}</em></h2>${profile.email?`<a class="contact-orbit" href="mailto:${esc(profile.email)}" aria-label="${esc(t.contactAction)}">${arrow}</a>`:''}</div><div class="contact-bottom"><p>${esc(t.contactPrompt)}</p><div class="contact-links">${contactLinks(locale)}</div></div></div></section>`;
}

export function homePage(locale='fr') {
 const t=getLocale(locale).ui;
 return shell(getLocale(locale).meta.homeTitle,getLocale(locale).meta.homeDescription,`<main id="main">${hero(locale)}${work(locale)}${expertise(locale)}${about(locale)}${contact(locale)}</main>`,{home:true,locale,profilePage:true});
}

function caseMedia(p,locale) {
 const t=getLocale(locale).ui;
 const main=projectMedia(p,true,locale);
 if(p.kind!=='robot') return main;
 const langNote=locale==='en'?`<span class="interview-language">${esc(t.interviewLanguage)} audio</span>`:'';
 return `${main}<div class="case-video-actions">${interviewButton(t)}<a class="text-link" href="#case-content">${locale==='en'?'Read the case study':'Lire l’étude de cas'} ${icon('down', 'icon inline-icon')}</a>${langNote}</div>`;
}
export function casePage(rawProject,locale='fr') {
 const p=localizedProject(rawProject,locale), t=getLocale(locale).ui;
 const idx=allProjects.findIndex(item=>item.slug===p.slug);
 const next=localizedProject(allProjects[(idx+1)%allProjects.length],locale);
 const home=homePath(locale);
 const roleLabel=locale==='en'?'My contribution':'Ma contribution';
 const outcomeLabel=locale==='en'?'Outcome & status':'Résultat & statut';
 const caseContentLabel=locale==='en'?'Case study content':'Contenu de l’étude de cas';
 const caseMeta=getLocale(locale).meta.caseStudies[p.slug];
 return shell(`${caseMeta.title} · ${getLocale(locale).meta.caseSuffix}`,caseMeta.description,`<main class="case-main" id="main"><section class="case-hero wide"><a class="back-link text-link" href="${caseHomeAnchor(p.slug,locale)}" data-case-return="${p.slug}">${icon('left', 'icon inline-icon')} ${esc(t.caseReturn)}</a><div class="case-intro" data-reveal="case-intro"><div class="case-intro-copy"><div class="case-eyebrow"><span class="eyebrow">${esc(p.category)}</span><span>${esc(p.context)}</span></div><h1>${esc(p.name)}</h1><p class="case-subtitle">${esc(p.title)}</p><dl class="case-facts"><div><dt>${esc(roleLabel)}</dt><dd>${esc(p.role)}</dd></div><div><dt>${esc(outcomeLabel)}</dt><dd>${esc(p.status)}</dd></div></dl></div><div class="case-intro-media">${caseMedia(p,locale)}</div></div></section><div class="case-story wide" id="case-content"><aside class="case-aside"><span class="eyebrow">${esc(t.caseContents)}</span><nav aria-label="${esc(t.caseContents)}">${p.chapters.map(c=>`<a href="#${c.id}">${esc(c.label)}</a>`).join('')}</nav>${tags(p.tags,locale)}<a class="text-link" href="${home}#contact">${esc(t.caseContact)} ${arrow}</a></aside><div class="case-chapters">${p.chapters.map(c=>`<section class="case-chapter" id="${c.id}" data-reveal="chapter"><span class="eyebrow">${esc(c.label)}</span><h2>${esc(c.title)}</h2>${c.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}${c.diagram?(c.diagram==='workflow'?workflowDemo(locale):diagram(c.diagram,locale)):''}${c.highlight?`<div class="result-highlight">${esc(c.highlight)}</div>`:''}</section>`).join('')}<blockquote class="case-takeaway"><p>${esc(p.takeaway)}</p><cite>ABOUBAKAR ADRAMANE</cite></blockquote></div></div><section class="case-next dark"><div class="wide"><span class="eyebrow">${esc(t.nextCase)}</span><a href="${projectPath(next.slug,locale)}" data-case-link="${next.slug}"><h2>${esc(next.name)}</h2>${arrow}</a><a class="text-link" href="${home}#projets">${esc(t.backToSelection)} ${icon('up', 'icon inline-icon')}</a></div></section></main>${interviewPlayer(locale)}`,{project:p.slug,locale});
}

export function notFoundPage(locale='fr') {
 const t=getLocale(locale).ui, meta=getLocale(locale).meta;
 return shell(meta.notFoundTitle,meta.notFoundDescription,`<main id="main" class="not-found wide"><span class="eyebrow">404</span><h1>${esc(t.notFoundTitleText)}</h1><p>${esc(t.notFoundCopy)}</p><a class="button" href="${homePath(locale)}">${esc(t.backHome)} ${arrow}</a></main>`,{locale,home:true});
}
