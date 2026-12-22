import { icon } from './icons.mjs';
import { profile, projects, allProjects, automation } from './content.mjs';
import { getLocale, homePath, projectPath, caseHomeAnchor, localizedProject } from './i18n.mjs';
import { shell, esc, arrow, tags, contactLinks } from './layout.mjs';
import { photo, projectMedia, caseVisual, diagram, workflowDemo } from './visuals.mjs';
import { competencies, proofs, zennshop } from './data/projects.mjs';
import { getCopy } from './data/copy.mjs';
export { esc, contactLinks } from './layout.mjs';

const text = (value, locale) => typeof value === 'string' ? value : (value?.[locale] || value?.fr || '');
const proof = id => proofs.find(item => item.id === id);

function hero(locale) {
  const c = getCopy(locale).hero;
  const portraitCard = `<aside class="hero-identity-card" data-tilt-card aria-label="${esc(c.portraitCaption)}">
    <div class="hero-portrait-frame">
      <img src="${esc(profile.portrait.src)}" alt="${esc(profile.portrait.alt)}" width="900" height="600" fetchpriority="high" decoding="async">
      <div class="hero-portrait-meta">
        <strong>${esc(c.portraitCaption)}</strong>
        <span>${esc(c.portraitRole)}</span>
      </div>
    </div>
  </aside>`;

  const dnaBand = `<section class="identity-dna" aria-label="${esc(c.dnaLabel)}">
    <div class="identity-dna-inner">
      ${(c.dna || []).map(([head, sub], idx) => `<div class="dna-item"><span class="dna-index">0${idx + 1}</span><strong>${esc(head)}</strong><p>${esc(sub)}</p></div>`).join('')}
    </div>
  </section>`;

  return `<section class="hero" data-hero data-step="1" aria-labelledby="hero-title">
    <div class="hero-sticky">
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-halo"></div>
        <img class="hero-poster" src="/media/hero/hero-poster.webp" width="1280" height="720" alt="" fetchpriority="high">
        <canvas class="hero-canvas" data-hero-canvas width="1280" height="720"></canvas>
      </div>
      <div class="hero-stage-grid">
        <div class="hero-captions">
          <div class="hero-caption hero-caption-1 is-active" data-caption="1">
            <div class="hero-kicker-row">
              <img class="hero-avatar" src="${esc(profile.portrait.src)}" alt="" width="120" height="120" decoding="async">
              <span class="status-badge-ok"><span class="status-dot-ok"></span>${esc(c.badge)}</span>
              <span class="eyebrow">${esc(c.eyebrow)}</span>
            </div>
            <h1 id="hero-title" class="hero-name"><span>Aboubakar</span><span>Adramane</span></h1>
            <p class="hero-title">${esc(c.title)}</p>
            <p class="hero-lead">${esc(c.lead)}</p>
            <div class="hero-actions">
              <a class="btn btn-accent" href="#projets">${esc(c.ctaProofs)} ${arrow}</a>
              <a class="text-link" href="#competences">${esc(c.ctaSecondary)} ${arrow}</a>
              <a class="text-link" href="#a-propos">${esc(locale==='en'?'Who I am':'Qui je suis')} ${arrow}</a>
            </div>
          </div>
          <div class="hero-caption hero-caption-2" data-caption="2">
            <span class="eyebrow">02 · ${esc(locale==='en'?'Systems & Backend':'Systèmes & Backend')}</span>
            <h2>${esc(c.captionTwoTitle)}</h2>
            <p>${esc(c.captionTwoText)}</p>
          </div>
          <div class="hero-caption hero-caption-3" data-caption="3">
            <span class="eyebrow">03 · ${esc(locale==='en'?'Visual Craft & 3D':'Image, Vidéo & 3D')}</span>
            <h2>${esc(c.captionThreeTitle)}</h2>
            <p>${esc(c.captionThreeText)}</p>
            <div class="hero-proof-strip">
              <a class="hero-proof-item" href="#projets" aria-label="${esc(locale === 'en' ? 'Tekbot interview' : 'Interview Tekbot')}"><img src="/media/projects/tekbot/interview-poster.webp" alt="" width="240" height="426" loading="lazy" decoding="async"><span>${esc(locale === 'en' ? 'Interview' : 'Interview')}</span></a>
              <a class="hero-proof-item" href="#projets" aria-label="${esc(locale === 'en' ? 'ZennShop launch film' : 'Film ZennShop')}"><img src="/media/projects/zennshop/launch-16x9-poster.webp" alt="" width="480" height="270" loading="lazy" decoding="async"><span>${esc(locale === 'en' ? 'Launch film' : 'Film')}</span></a>
              <a class="hero-proof-item" href="#projets" aria-label="${esc(locale === 'en' ? '3D turntable' : 'Turntable 3D')}"><img src="/media/blender/turntable-poster.webp" alt="" width="480" height="270" loading="lazy" decoding="async"><span>3D</span></a>
            </div>
            <a class="text-link" href="#projets">${esc(c.ctaProofs)} ${arrow}</a>
          </div>
        </div>
        ${portraitCard}
      </div>
      <div class="hero-playhead"><span>00:00</span><span class="hero-track"><span data-hero-bar></span></span><span>00:03</span></div>
      <div class="hero-scroll"><span>${esc(c.scroll)}</span><i aria-hidden="true"></i></div>
    </div>
  </section>${dnaBand}`;
}

function proofCard(item, locale) {
  if (!item) return '';
  const c = getCopy(locale).proof;
  const cat = text(item.category, locale);
  const title = text(item.title, locale);
  const summary = text(item.summary, locale);
  const placeholder = item.isPlaceholder || !item.preview;
  const media = placeholder
    ? `<div class="proof-placeholder"><span>${esc(c.placeholderTitle)}</span><p>${esc(c.placeholderText)}</p></div>`
    : `<video class="proof-preview" muted loop playsinline preload="none" poster="${esc(item.poster)}" data-preview data-src="${esc(item.preview)}" aria-hidden="true"></video><button class="proof-play" type="button" data-proof-open="${esc(item.id)}" aria-label="${esc(c.viewSound)}">${icon('play')}<span>${esc(c.viewSound)}</span></button>`;
  const frame = item.aspect === '9:16'
    ? `<div class="proof-frame phone-frame-9-16">${media}</div>`
    : `<div class="proof-frame ratio-${item.aspect.replace(':', '-')}">${media}</div>`;
  return `<article class="proof-card${placeholder?' is-placeholder':''}${item.aspect==='9:16'?' proof-card-vertical':''}" data-proof-card data-proof-id="${esc(item.id)}" data-spotlight data-reveal="proof"><div class="proof-media">${frame}<span class="proof-category">${esc(cat)}</span>${item.duration && item.duration !== '00:00' ? `<span class="proof-duration">${esc(item.duration)}</span>` : ''}</div><div class="proof-body"><h3>${esc(title)}</h3><p>${esc(summary)}</p>${item.tools?.length?`<ul class="tags">${item.tools.map(tool=>`<li class="tech-badge">${esc(tool)}</li>`).join('')}</ul>`:''}<button class="text-link proof-open-link" type="button" data-proof-open="${esc(item.id)}">${placeholder?esc(c.placeholderTitle):esc(c.viewSound)} ${icon('upRight', 'icon arrow')}</button></div></article>`;
}

function proofGrid(ids, locale, extra='') {
  return `<div class="proof-grid ${extra}">${ids.map(id => proofCard(proof(id), locale)).join('')}</div>`;
}

function miniProject(p, locale, href, label) {
  const isSaas = p.slug === 'zennshop';
  return `<article class="proof-card mini-project${isSaas?' mini-saas':''}" data-spotlight data-reveal="proof"><a class="mini-media" href="${esc(href)}" aria-label="${esc(label)} ${esc(p.name)}">${projectMedia(p, false, locale, false)}</a><div class="proof-body"><span class="eyebrow">${esc(p.category)} · ${esc(p.year)}</span><h3><a href="${esc(href)}">${esc(p.name)} ${arrow}</a></h3><p>${esc(p.summary)}</p>${isSaas?`<span class="status-badge-ok"><span class="status-dot-ok"></span>${esc(p.status)}</span>`:''}</div></article>`;
}

function briefComparator(locale) {
  const c = getCopy(locale).motion;
  const t = proof('zennshop-launch-16x9');
  return `<div class="brief-compare" data-brief-compare data-state="brief"><div class="compare-head"><span class="eyebrow">${esc(c.eyebrow)}</span><div class="segmented" role="group" aria-label="${esc(c.eyebrow)}"><button type="button" class="is-active" data-brief-state="brief">${esc(c.briefLabel)}</button><button type="button" data-brief-state="render">${esc(c.renderLabel)}</button></div></div><div class="brief-panel is-active" data-brief-panel="brief"><span class="eyebrow">${esc(c.briefLabel)}</span><h3>${esc(c.briefTitle)}</h3><ul>${c.briefItems.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></div><div class="brief-panel brief-render" data-brief-panel="render"><span class="eyebrow">${esc(c.renderLabel)}</span><h3>${esc(c.renderTitle)}</h3><p>${esc(c.renderText)}</p><video muted loop playsinline preload="none" poster="${esc(t.poster)}" data-preview data-src="${esc(t.preview)}" aria-hidden="true"></video><button class="btn btn-accent" type="button" data-proof-open="zennshop-launch-16x9">${esc(getCopy(locale).proof.film)} ${arrow}</button></div></div>`;
}

function rushComparator(locale) {
  const c = getCopy(locale).video;
  const t = proof('video-edit-cars');
  return `<div class="rush-compare" data-rush-compare data-state="rush"><div class="compare-head"><span class="eyebrow">${esc(c.eyebrow)}</span><div class="segmented" role="group" aria-label="${esc(c.eyebrow)}"><button type="button" class="is-active" data-rush-state="rush">${esc(c.rushLabel)}</button><button type="button" data-rush-state="final">${esc(c.finalLabel)}</button></div></div><div class="rush-panel is-active" data-rush-panel="rush"><span class="eyebrow">${esc(c.rushLabel)}</span><h3>${esc(c.rushTitle)}</h3><p>${esc(c.rushText)}</p><div class="rush-placeholder"><span>${esc(getCopy(locale).proof.placeholderTitle)}</span></div></div><div class="rush-panel rush-final" data-rush-panel="final"><span class="eyebrow">${esc(c.finalLabel)}</span><h3>${esc(c.finalTitle)}</h3><p>${esc(c.finalText)}</p><video muted loop playsinline preload="none" poster="${esc(t.poster)}" data-preview data-src="${esc(t.preview)}" aria-hidden="true"></video><button class="btn btn-accent" type="button" data-proof-open="video-edit-cars">${esc(getCopy(locale).proof.viewSound)} ${arrow}</button></div></div>`;
}

function passComparator(locale) {
  const c = getCopy(locale).blender;
  const passes = [
    ['wire', '/media/blender/pass-wireframe.webp', c.wire],
    ['clay', '/media/blender/pass-clay.webp', c.clay],
    ['beauty', '/media/blender/pass-beauty.webp', c.beauty],
  ];
  return `<div class="pass-compare" data-pass-compare data-pass="beauty"><div class="compare-head"><span class="eyebrow">${esc(c.eyebrow)}</span><div class="segmented" role="group" aria-label="${esc(c.label)}">${passes.map(([id,,label],i)=>`<button type="button" class="${i===2?'is-active':''}" data-pass-state="${id}">${esc(label)}</button>`).join('')}</div></div><div class="pass-stage"><div class="pass-stack">${passes.map(([id,src,label],i)=>`<img src="${esc(src)}" alt="${esc(label)}" width="1280" height="720" loading="lazy" decoding="async" data-pass-img="${id}" class="${i===2?'is-active':''}">`).join('')}</div><div class="pass-caption"><span>${esc(c.caption)}</span><span class="pass-counter" data-pass-counter>03 / 03</span></div></div><label class="pass-range"><span>${esc(c.wire)}</span><input type="range" min="0" max="2" step="1" value="2" aria-label="${esc(c.label)}"><span>${esc(c.beauty)}</span></label></div>`;
}

function competenciesSection(locale) {
  const c = getCopy(locale).competencies;
  const hopitel = localizedProject(projects.find(p => p.slug === 'hopitel'), locale);
  const climate = localizedProject(projects.find(p => p.slug === 'climate-insight'), locale);
  const zenn = localizedProject(projects.find(p => p.slug === 'zennshop'), locale);
  const automationLocal = localizedProject(automation, locale);
  const panels = [
    {
      id: 'agentic',
      content: `<div class="panel-intro"><h3><span class="tab-index">01</span> ${esc(text(competencies[0].title, locale))}</h3><p>${esc(competencies[0].promise[locale])}</p></div><div class="proof-grid grid-01">${miniProject(hopitel, locale, projectPath('hopitel', locale), c.eyebrow)}${miniProject(climate, locale, projectPath('climate-insight', locale), c.eyebrow)}${proofCard(proof('tekbot-interview'), locale)}${miniProject(zenn, locale, projectPath('zennshop', locale), c.eyebrow)}${miniProject(automationLocal, locale, `${homePath(locale)}#workflow`, c.eyebrow)}</div>`,
    },
    {
      id: 'motion_ai',
      content: `<div class="panel-intro"><h3><span class="tab-index">02</span> ${esc(text(competencies[1].title, locale))}</h3><p>${esc(competencies[1].promise[locale])}</p></div>${proofGrid(['zennshop-launch-16x9','zennshop-launch-9x16'], locale)}${briefComparator(locale)}`,
    },
    {
      id: 'video_edit',
      content: `<div class="panel-intro"><h3><span class="tab-index">03</span> ${esc(text(competencies[2].title, locale))}</h3><p>${esc(competencies[2].promise[locale])}</p></div>${proofGrid(['video-edit-cars','video-edit-cles'], locale)}${rushComparator(locale)}`,
    },
    {
      id: 'blender_3d',
      content: `<div class="panel-intro"><h3><span class="tab-index">04</span> ${esc(text(competencies[3].title, locale))}</h3><p>${esc(competencies[3].promise[locale])}</p></div>${passComparator(locale)}${proofGrid(['blender-turntable'], locale, 'single')}`,
    },
  ];
  return `<section class="competencies" id="competences" data-section-spy="competences" aria-labelledby="competencies-title"><div class="section-head"><span class="eyebrow">${esc(c.eyebrow)}</span><h2 id="competencies-title">${esc(c.title)}<br><em>${esc(c.titleAccent)}</em></h2><p>${esc(c.lead)}</p></div><div class="tabs" role="tablist" aria-label="${esc(c.tabs)}">${competencies.map((item,i)=>`<button class="tab${i===0?' is-active':''}" type="button" role="tab" id="tab-${item.id}" aria-selected="${i===0}" aria-controls="panel-${item.id}" tabindex="${i===0?0:-1}"><span class="tab-number">${esc(item.number)}</span><span class="tab-title">${esc(text(item.title, locale))}</span><span class="tab-badges">${item.badges.slice(0,3).map(b=>`<span>${esc(b)}</span>`).join('')}</span></button>`).join('')}</div><div class="tab-panels">${panels.map((panel,i)=>`<div class="tab-panel${i===0?' is-active':''}" id="panel-${panel.id}" role="tabpanel" aria-labelledby="tab-${panel.id}" ${i===0?'':'hidden'}>${panel.content}</div>`).join('')}</div><div class="relay"><span class="eyebrow">${esc(c.relayTitle)}</span><ol>${c.relay.map(([title,label],i)=>`<li><small>0${i+1}</small><strong>${esc(title)}</strong><span>${esc(label)}</span></li>`).join('')}</ol></div></section>`;
}

function projectCard(p, i, total, locale) {
  const c = getCopy(locale).work;
  const isZenn = p.slug === 'zennshop';
  const isTekbot = p.slug === 'tekbot-robotics';
  const demo = isZenn ? `mailto:${profile.email}?subject=${encodeURIComponent(locale==='en'?'ZennShop v1 demo':'Démo ZennShop v1')}&body=${encodeURIComponent(zennshop.demoMessage[locale])}` : '';
  const whatsapp = `https://wa.me/${profile.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(zennshop.demoMessage[locale])}`;
  const chapterNum = `0${i + 1}`;
  const totalNum = `0${total}`;

  // ZennShop uses an interactive div wrapper for screen switching so tab clicks don't trigger navigation, while offering explicit case study links.
  const mediaSlot = isZenn
    ? `<div class="project-media-stage" data-parallax-media>${projectMedia(p, false, locale)}</div>`
    : `<a class="project-media-link" data-parallax-media href="${projectPath(p.slug, locale)}" aria-label="${esc(c.caseStudy)} ${esc(p.name)}">${projectMedia(p, false, locale)}</a>`;

  return `<article class="project-card project-${p.kind}${isZenn?' project-zennshop':''}" id="projet-${esc(p.slug)}" data-project-card data-card-index="${i}" data-spotlight data-project="${esc(p.slug)}" style="--card-i:${i}">
    <div class="project-card-topline">
      <span class="project-index-pill"><b>${chapterNum}</b> / ${totalNum}</span>
      <span class="eyebrow">${esc(p.category)}${p.year ? ` · ${esc(p.year)}` : ''}</span>
      ${isZenn ? `<span class="status-badge-ok"><span class="status-dot-ok"></span>${esc(p.status)}</span>` : `<span class="project-status">${esc(p.status)}</span>`}
    </div>
    <div class="project-card-grid">
      ${mediaSlot}
      <div class="project-content">
        <span class="project-watermark" aria-hidden="true">${chapterNum}</span>
        <h3><a href="${projectPath(p.slug, locale)}">${esc(p.name)} ${arrow}</a></h3>
        <p class="project-headline">${esc(p.title)}</p>
        <p class="project-summary">${esc(p.summary)}</p>
        <dl class="project-role"><dt>${esc(c.role)}</dt><dd>${esc(p.role)}</dd></dl>
        ${tags(p.tags, locale)}
        <div class="project-actions">
          ${isTekbot?`<button class="btn btn-accent" type="button" data-proof-open="tekbot-interview">${icon('play')} ${esc(locale==='en'?'Watch the interview':'Regarder l’interview')}</button>`:''}
          ${isZenn?`<a class="btn btn-accent" href="${demo}">${esc(c.zennshopDemo)} ${arrow}</a><a class="text-link" href="${whatsapp}" target="_blank" rel="noopener noreferrer">${esc(locale==='en'?'WhatsApp demo':'Démo WhatsApp')} ${arrow}</a><button class="text-link" type="button" data-proof-open="zennshop-launch-16x9">${esc(c.zennshopFilm)} ${arrow}</button>`:''}
          <a class="${!isTekbot && !isZenn ? 'btn btn-surface' : 'text-link'}" href="${projectPath(p.slug, locale)}">${esc(c.caseStudy)} ${arrow}</a>
        </div>
        ${isZenn?`<p class="project-note">${esc(c.zennshopNote)}</p>`:''}
      </div>
    </div>
  </article>`;
}

function work(locale) {
  const c = getCopy(locale).work;
  const t = getLocale(locale).ui;
  const automationLocal = localizedProject(automation, locale);
  const localizedList = projects.map(p => localizedProject(p, locale));
  const rail = `<nav class="project-rail liquid-glass" data-project-rail aria-label="${esc(c.railLabel)}">
    ${localizedList.map((p, i) => `<a class="project-rail-item${i===0?' is-active':''}" data-rail-link="${esc(p.slug)}" href="#projet-${esc(p.slug)}"><span class="rail-num">0${i + 1}</span><span class="rail-name">${esc(p.name)}</span><span class="rail-meta">${esc(p.status)}</span><i class="rail-bar" aria-hidden="true"></i></a>`).join('')}
  </nav>`;
  const cards = localizedList.map((p, i) => projectCard(p, i, localizedList.length, locale)).join('');
  return `<section class="work" id="projets" data-section-spy="projets" aria-labelledby="work-title">
    <div class="section-head">
      <span class="eyebrow">${esc(c.eyebrow)}</span>
      <h2 id="work-title">${esc(c.title)}</h2>
      <p>${esc(c.lead)}</p>
    </div>
    ${rail}
    <div class="project-deck" data-project-deck>${cards}</div>
    <section class="workflow-section" id="workflow" aria-labelledby="workflow-title">
      <div class="section-head compact">
        <span class="eyebrow">${esc(t.workflowEyebrow)}</span>
        <h2 id="workflow-title">${esc(t.workflowTitle)} <em>${esc(t.workflowAccent)}</em></h2>
        <p>${esc(t.workflowIntro)}</p>
        <a class="text-link" href="${projectPath(automationLocal.slug, locale)}">${esc(t.workflowLink)} ${arrow}</a>
      </div>
      ${workflowDemo(locale)}
    </section>
  </section>`;
}

function lab(locale) {
  const t = getLocale(locale).ui;
  const c = getCopy(locale).lab;
  return `<section class="lab" id="laboratoire" data-section-spy="laboratoire" aria-labelledby="lab-title"><div class="section-head"><span class="eyebrow">${esc(c.eyebrow)}</span><h2 id="lab-title">${esc(c.title)} <span>${esc(c.subtitle)}</span></h2><p>${esc(c.lead)}</p></div><div class="lab-workbench"><div class="lab-flows"><section class="lab-flow"><h3>Video Studio</h3><ol class="lab-pipeline" aria-label="${locale==='en'?'Video Studio workflow':'Workflow Video Studio'}"><li><strong>${esc(t.labSource)}</strong><span>${esc(t.labSourceDetail)}</span></li><li><strong>${esc(t.labAnalyse)}</strong><span>${esc(t.labAnalyseDetail)}</span></li><li><strong>${esc(t.labPrepare)}</strong><span>${esc(t.labPrepareDetail)}</span></li><li><strong>${esc(t.labRender)}</strong><span>${esc(t.labRenderDetail)}</span></li></ol></section><section class="lab-flow"><h3>Remotion Lab</h3><ol class="lab-pipeline" aria-label="${locale==='en'?'Remotion Lab workflow':'Workflow Remotion Lab'}"><li><strong>${esc(t.labStory)}</strong><span>${esc(t.labStoryDetail)}</span></li><li><strong>${esc(t.labPrepare)}</strong><span>${esc(t.labAnalyseDetail)}</span></li><li><strong>${esc(t.labBuild)}</strong><span>${esc(t.labBuildDetail)}</span></li><li><strong>${esc(t.labRender)}</strong><span>${esc(t.labRenderDetail)}</span></li></ol></section></div><div class="lab-attribution"><span class="eyebrow">${esc(t.labAttributionTitle)}</span><p>${esc(t.labAttribution)}</p></div><div class="lab-result"><strong>${esc(t.labResult)}</strong><p>${esc(t.videoNote)}</p></div></div></section>`;
}

function about(locale) {
  const t = getLocale(locale).ui;
  const c = getCopy(locale).about;
  const method = getLocale(locale).method || [];
  return `<section class="about" id="a-propos" data-section-spy="a-propos" aria-labelledby="about-title">
    <div class="about-intro">
      <span class="eyebrow">${esc(t.aboutEyebrow)}</span>
      <h2 id="about-title">${esc(t.aboutTitle)}<br><em>${esc(t.aboutAccent)}</em></h2>
      <p class="lead">${esc(t.aboutLead)}</p>
    </div>
    <div class="about-grid">
      <figure class="about-portrait" data-tilt-card>
        <span class="about-monogram" aria-hidden="true">AS.</span>
        ${profile.aboutPhoto?photo(profile.aboutPhoto):''}
        <figcaption>
          <div>
            <strong>Aboubakar Adramane</strong>
            <span>${esc(t.aboutPortraitRole)} · @Sidicke</span>
          </div>
          <span class="about-loc-tag">${esc(c.location)}</span>
        </figcaption>
        <span class="status-badge-ok about-availability"><span class="status-dot-ok"></span>${esc(c.availability)} · ${esc(c.location)}</span>
      </figure>
      <div class="about-copy">
        <blockquote class="about-manifesto">${esc(c.signatureQuote)}</blockquote>
        <p>${esc(t.aboutText1)}</p>
        <p>${esc(t.aboutText2)}</p>
        <p>${esc(t.aboutText3)}</p>
        <div class="about-facets">
          ${(c.facets || []).map(([head, body]) => `<div class="about-facet"><strong>${esc(head)}</strong><p>${esc(body)}</p></div>`).join('')}
        </div>
      </div>
    </div>
    <dl class="milestones-cards">
      <div class="milestone-card"><dt>2026</dt><dd><strong>${esc(t.milestoneDegree)}</strong><span>${esc(t.milestoneDegreeDetail)}</span></dd></div>
      <div class="milestone-card"><dt>2025</dt><dd><strong>${esc(t.milestoneGaia)}</strong><span>${esc(t.milestoneGaiaDetail)}</span></dd></div>
      <div class="milestone-card"><dt>2025</dt><dd><strong>${esc(t.milestoneTekbot)}</strong><span>${esc(t.milestoneTekbotDetail)}</span></dd></div>
    </dl>
    <div class="method">
      <div class="method-intro">
        <span class="eyebrow">${esc(t.methodEyebrow)}</span>
        <h3>${esc(c.method)}</h3>
      </div>
      <ol class="method-steps">${method.map(([label,title,copyText],i)=>`<li style="--step:${i}"><span class="method-label">0${i + 1} · ${esc(label)}</span><div><h4>${esc(title)}</h4><p>${esc(copyText)}</p></div></li>`).join('')}</ol>
    </div>
  </section>`;
}

function contact(locale) {
  const t = getLocale(locale).ui;
  const c = getCopy(locale).contact;
  return `<section class="contact" id="contact" data-section-spy="contact" aria-labelledby="contact-title"><div class="contact-top"><span class="eyebrow">${esc(c.eyebrow)}</span><p>${esc(c.intro)}</p></div><div class="contact-title-row"><h2 id="contact-title">${esc(c.title)}<br><em>${esc(c.accent)}</em></h2><span class="status-badge-ok"><span class="status-dot-ok"></span>${esc(c.availability)}</span></div><div class="contact-bottom"><div><p class="contact-prompt">${esc(t.contactPrompt)}</p><div class="contact-links">${contactLinks(locale)}</div></div><a class="contact-orbit" href="mailto:${esc(profile.email)}" aria-label="${esc(c.email)}">${arrow}</a></div></section>`;
}

export function homePage(locale='fr') {
  const meta = getLocale(locale).meta;
  return shell(meta.homeTitle,meta.homeDescription,`<main id="main">${hero(locale)}${competenciesSection(locale)}${work(locale)}${lab(locale)}${about(locale)}${contact(locale)}</main>`,{home:true,locale,profilePage:true});
}

export function casePage(rawProject,locale='fr') {
  const p = localizedProject(rawProject,locale), t = getLocale(locale).ui, c = getCopy(locale).case;
  const idx = allProjects.findIndex(item=>item.slug===p.slug);
  const next = localizedProject(allProjects[(idx+1)%allProjects.length],locale);
  const home = homePath(locale);
  const meta = getLocale(locale).meta.caseStudies[p.slug] || { title: p.name, description: p.summary };
  const isZenn = p.slug === 'zennshop';
  const demo = `mailto:${profile.email}?subject=${encodeURIComponent(locale==='en'?'ZennShop v1 demo':'Démo ZennShop v1')}&body=${encodeURIComponent(zennshop.demoMessage[locale])}`;
  return shell(`${meta.title} · ${getLocale(locale).meta.caseSuffix}`,meta.description,`<main class="case-main" id="main"><section class="case-hero"><a class="back-link text-link" href="${caseHomeAnchor(p.slug,locale)}" data-case-return="${esc(p.slug)}">${icon('left')} ${esc(c.back)}</a><div class="case-intro" data-reveal="case-intro"><div class="case-intro-copy"><div class="case-eyebrow"><span class="eyebrow">${esc(p.category)}</span><span>${esc(p.context)}</span></div><h1>${esc(p.name)}</h1><p class="case-subtitle">${esc(p.title)}</p><p class="case-summary">${esc(p.summary)}</p><dl class="case-facts"><div><dt>${esc(c.contribution)}</dt><dd>${esc(p.role)}</dd></div><div><dt>${esc(c.outcome)}</dt><dd>${esc(p.status)}</dd></div></dl>${isZenn?`<div class="case-demo-actions"><a class="btn btn-accent" href="${demo}">${esc(c.demo)} ${arrow}</a><span class="status-badge-ok"><span class="status-dot-ok"></span>${esc(c.localOnly)}</span></div>`:''}</div><div class="case-intro-media">${caseVisual(p,locale)}</div></div></section>${isZenn?`<section class="case-screens" id="captures"><div class="section-head compact"><span class="eyebrow">${esc(c.screens)}</span><p>${esc(c.screensNote)}</p></div><div class="screens-grid">${(p.media?.screenshots||[]).map((shot,i)=>`<figure class="screen-shot${shot.width<500?' is-mobile':''}"><img src="${esc(shot.src)}" alt="${esc(p.name)} · ${esc(locale==='en'?`Screenshot ${i+1}`:shot.label)}" width="${shot.width}" height="${shot.height}" loading="${i<2?'eager':'lazy'}" decoding="async"><figcaption>${esc(shot.label)}</figcaption></figure>`).join('')}</div></section>`:''}<div class="case-story"><aside class="case-aside"><span class="eyebrow">${esc(c.contents)}</span><nav aria-label="${esc(c.contents)}">${p.chapters.map(ch=>`<a href="#${ch.id}">${esc(ch.label)}</a>`).join('')}</nav>${tags(p.tags,locale)}<a class="text-link" href="${home}#contact">${esc(c.contact)} ${arrow}</a>${isZenn?`<a class="btn btn-accent" href="${demo}">${esc(c.demo)} ${arrow}</a>`:''}</aside><div class="case-chapters">${p.chapters.map(ch=>`<section class="case-chapter" id="${ch.id}" data-reveal="chapter"><span class="eyebrow">${esc(ch.label)}</span><h2>${esc(ch.title)}</h2>${ch.paragraphs.map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}${ch.diagram?(ch.diagram==='workflow'?workflowDemo(locale):diagram(ch.diagram,locale)):''}${ch.highlight?`<div class="result-highlight">${esc(ch.highlight)}</div>`:''}</section>`).join('')}<blockquote class="case-takeaway"><p>${esc(p.takeaway)}</p><cite>Aboubakar Adramane</cite></blockquote></div></div><section class="case-next"><span class="eyebrow">${esc(c.next)}</span><a href="${projectPath(next.slug,locale)}" data-case-link="${esc(next.slug)}"><h2>${esc(next.name)} ${arrow}</h2></a><a class="text-link" href="${home}#projets">${esc(c.back)} ${icon('up')}</a></section></main>`,{locale,project:p.slug});
}

export function notFoundPage(locale='fr') {
  const t = getLocale(locale).ui, meta = getLocale(locale).meta;
  return shell(meta.notFoundTitle,meta.notFoundDescription,`<main id="main" class="not-found"><span class="eyebrow">404</span><h1>${esc(t.notFoundTitleText)}</h1><p>${esc(t.notFoundCopy)}</p><a class="btn btn-accent" href="${homePath(locale)}">${esc(t.backHome)} ${arrow}</a></main>`,{locale,home:true});
}
