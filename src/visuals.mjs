import { icon } from './icons.mjs';
import { getLocale } from './i18n.mjs';
import { esc } from './layout.mjs';

export function photo(media, className='', eager=false) {
  return `<img class="${className}" src="${esc(media.src)}" alt="${esc(media.alt)}" width="${Number(media.width)||1000}" height="${Number(media.height)||1200}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" style="object-position:${esc(media.position||'center')};object-fit:${media.fit==='cover'?'cover':'contain'}">`;
}

export function architectureVisual(locale='fr', large=false) {
  const en = locale === 'en';
  return `<div class="architecture-visual${large?' is-large':''}" role="img" aria-label="${en?'Documented architecture: React web and Flutter mobile clients, a Django REST Framework API and PostgreSQL':'Architecture documentée : React web et Flutter mobile, une API Django REST Framework et PostgreSQL'}">
    <div class="stage-topbar">
      <span class="stage-dot-group"><i></i><i></i><i></i></span>
      <span class="stage-uri">hopitel.architecture · Soutenance 2026</span>
      <span class="stage-pill">${en?'Multi-role API':'API Multi-rôles'}</span>
    </div>
    <div class="hopitel-cockpit">
      <div class="arch-clients">
        <div class="arch-node arch-client-node">
          <small>${en?'Web Portal':'Portail Web'}</small>
          <strong>React</strong>
          <span>${en?'Hospitals & doctors':'Hôpitaux & médecins'}</span>
        </div>
        <div class="arch-node arch-client-node">
          <small>${en?'Mobile App':'App Mobile'}</small>
          <strong>Flutter</strong>
          <span>${en?'Patient care journey':'Suivi parcours patient'}</span>
        </div>
      </div>
      <div class="arch-bus" aria-hidden="true">
        <svg viewBox="0 0 320 36" class="arch-svg" fill="none">
          <path d="M78 2 V18 H242 V2" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
          <path d="M160 18 V34" stroke="#FF6B2C" stroke-width="2"/>
          <circle cx="160" cy="18" r="3.5" fill="#FF6B2C"/>
        </svg>
      </div>
      <div class="arch-node arch-core">
        <div class="arch-core-head">
          <small>BACKEND CORE</small>
          <span class="arch-jwt">JWT · RBAC</span>
        </div>
        <strong>Django REST Framework</strong>
        <span>${en?'Permissions · appointments · consultations · PDF results':'Permissions · rendez-vous · consultations · résultats PDF'}</span>
      </div>
      <span class="arch-wire" aria-hidden="true"></span>
      <div class="arch-node arch-data">
        <small>${en?'Relational storage':'Socle relationnel'}</small>
        <strong>PostgreSQL</strong>
        <span>${en?'Shared rules & patient records':'Règles partagées & dossiers'}</span>
      </div>
    </div>
  </div>`;
}

export function climateVisual(locale='fr', large=false) {
  const en = locale === 'en';
  const steps = en
    ? [['Observe','Satellite & climate inputs'],['Interpret','Backend processing'],['Inform','Readable indicators'],['Support','Farmers & communities']]
    : [['Observer','Flux climat & satellite'],['Interpréter','Traitement backend'],['Informer','Indicateurs lisibles'],['Accompagner','Populations & agriculteurs']];
  return `<div class="climate-visual${large?' is-large':''}" role="img" aria-label="${en?'Climate observation, interpretation and information flow':'Chaîne observation, interprétation et information climatique'}">
    <div class="stage-topbar">
      <span class="stage-uri">climate-insight · GAIAthon 2025</span>
      <span class="stage-pill stage-pill-ok">${en?'2nd Place Nationally':'2ᵉ Place Nationale'}</span>
    </div>
    <div class="climate-radar-wrap" aria-hidden="true">
      <svg viewBox="0 0 240 240" class="climate-radar-svg" fill="none">
        <circle cx="120" cy="120" r="96" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
        <circle cx="120" cy="120" r="66" stroke="rgba(46,230,166,0.22)" stroke-dasharray="4 4" stroke-width="1"/>
        <circle cx="120" cy="120" r="34" stroke="rgba(255,107,44,0.45)" stroke-width="1.2"/>
        <line x1="24" y1="120" x2="216" y2="120" stroke="rgba(255,255,255,0.06)"/>
        <line x1="120" y1="24" x2="120" y2="216" stroke="rgba(255,255,255,0.06)"/>
        <path d="M120 120 L188 54" stroke="#2EE6A6" stroke-width="1.5"/>
        <circle cx="188" cy="54" r="4" fill="#2EE6A6"/>
        <circle cx="120" cy="120" r="5" fill="#FF6B2C"/>
      </svg>
    </div>
    <ol class="climate-steps">${steps.map(([title,text],i)=>`<li style="--i:${i}"><small>0${i+1}</small><strong>${esc(title)}</strong><span>${esc(text)}</span></li>`).join('')}</ol>
  </div>`;
}

export function robotStageVisual(locale='fr') {
  const en = locale === 'en';
  const t = getLocale(locale).ui;
  const nodes = en
    ? [['01 · Perception', 'Camera & dataset prep'], ['02 · Vision AI', 'Object classification'], ['03 · ROS Bus', 'System integration'], ['04 · Field Test', 'Quarter-finals · Team IT Lead']]
    : [['01 · Perception', 'Caméra & préparation données'], ['02 · Vision IA', 'Classification d’objets'], ['03 · Bus ROS', 'Intégration logicielle'], ['04 · Terrain', 'Quarts de finale · Chef pôle IT']];
  return `<div class="robot-stage">
    <div class="robot-phone-col">
      <div class="robot-phone-shell">
        <img src="/media/projects/tekbot/interview-poster.webp" width="478" height="850" alt="${esc(t.interviewAlt)}" loading="lazy" decoding="async">
        <span class="video-play">${icon('play')}</span>
        <span class="video-duration">00:43</span>
      </div>
    </div>
    <div class="robot-hud-col" aria-hidden="true">
      <div class="stage-topbar">
        <span class="stage-uri">tekbot.ros · 2025</span>
        <span class="stage-pill">${en?'Quarter-finals':'Quarts de finale'}</span>
      </div>
      <div class="robot-hud-list">
        ${nodes.map(([head, sub]) => `<div class="robot-hud-item"><strong>${esc(head)}</strong><span>${esc(sub)}</span></div>`).join('')}
      </div>
      <p class="robot-hud-caption">${en?'On-site human context · 9:16 video':'Contexte humain sur place · vidéo 9:16'}</p>
    </div>
  </div>`;
}

export function saasVisual(p, large=false, locale='fr', interactive=true) {
  const en = locale === 'en';
  const shots = p.media?.screenshots || [];
  const desktop = shots.filter(s => s.width > 500).slice(0, 4);
  const mobile = shots.find(s => s.width < 500);
  const labels = en
    ? ['Home', 'Marketplace', 'Seller shop', 'Product']
    : ['Accueil', 'Marketplace', 'Boutique', 'Produit'];
  const tabsMarkup = interactive
    ? `<div class="saas-screen-tabs" role="group" aria-label="${en?'ZennShop screens':'Écrans ZennShop'}">
          ${desktop.map((shot, i) => `<button type="button" class="saas-tab${i===0?' is-active':''}" data-saas-tab="${i}" data-saas-src="${esc(shot.src)}">${esc(labels[i] || shot.label || `#${i+1}`)}</button>`).join('')}
        </div>`
    : `<span class="stage-uri">zennshop.saas · XOF / Mobile Money</span>`;
  return `<div class="saas-visual${large?' is-large':''}" ${interactive?'data-saas-showcase':''}>
    <div class="saas-browser">
      <div class="saas-browser-bar">
        <span class="stage-dot-group"><i></i><i></i><i></i></span>
        ${tabsMarkup}
        <span class="saas-badge">${en?'Local v1':'v1 locale'}</span>
      </div>
      <div class="saas-viewport">
        ${(interactive ? desktop : desktop.slice(0, 1)).map((shot, i) => `<img src="${esc(shot.src)}" alt="${en?'ZennShop screen':'Écran ZennShop'} · ${esc(labels[i] || shot.label || String(i+1))}" width="${shot.width||1440}" height="${shot.height||844}" loading="${large && i===0 ? 'eager' : 'lazy'}" decoding="async" data-saas-img="${i}" class="${i===0?'is-active':''}">`).join('')}
      </div>
    </div>
    ${mobile && interactive ? `<div class="saas-phone-float"><img src="${esc(mobile.src)}" alt="${en?'ZennShop mobile':'ZennShop mobile'}" width="${mobile.width}" height="${mobile.height}" loading="lazy" decoding="async"></div>` : ''}
  </div>`;
}

export function projectMedia(p, large=false, locale='fr', interactive=true) {
  if (p.kind === 'health') return `<figure class="project-media media-health" data-project-media="${p.slug}">${architectureVisual(locale, large)}</figure>`;
  if (p.kind === 'climate') return `<figure class="project-media media-climate" data-project-media="${p.slug}">${climateVisual(locale, large)}</figure>`;
  if (p.kind === 'saas') return `<figure class="project-media media-saas" data-project-media="${p.slug}">${saasVisual(p, large, locale, interactive)}</figure>`;
  if (p.kind === 'robot') return `<figure class="project-media media-robot" data-project-media="${p.slug}">${robotStageVisual(locale)}</figure>`;
  return `<figure class="project-media media-workflow" data-project-media="${p.slug}"><div class="workflow-art"><span>${locale==='en'?'Find':'Rechercher'}</span><i></i><span>${locale==='en'?'Summarise':'Synthétiser'}</span><i></i><span>${locale==='en'?'Decide':'Décider'}</span><i></i><span>${locale==='en'?'Contact':'Contacter'}</span></div></figure>`;
}

export function caseVisual(p, locale='fr') {
  if (p.kind === 'robot') {
    return `<div class="case-robot"><img src="/media/projects/tekbot/interview-poster.webp" width="478" height="850" alt="${esc(getLocale(locale).ui.interviewAlt)}" loading="eager" decoding="async"><button class="btn btn-accent" type="button" data-proof-open="tekbot-interview">${icon('play')} ${esc(locale==='en'?'Watch the interview':'Regarder l’interview')}</button></div>`;
  }
  if (p.kind === 'saas') {
    return `<div class="case-saas">${saasVisual(p, true, locale)}<a class="btn btn-accent" href="#captures">${esc(locale==='en'?'See the screenshots':'Voir les captures')} ${icon('down')}</a></div>`;
  }
  if (p.kind === 'health') return architectureVisual(locale, true);
  if (p.kind === 'climate') return climateVisual(locale, true);
  return projectMedia(p, true, locale);
}

export function diagram(kind, locale='fr') {
  const ui = getLocale(locale).ui;
  const content = kind === 'architecture' ? ui.diagramArchitecture : kind === 'climate' ? ui.diagramClimate : ui.diagramRobot;
  const label = kind === 'architecture' ? ui.diagramArchitectureLabel : kind === 'climate' ? ui.diagramClimateLabel : ui.diagramRobotLabel;
  const caption = kind === 'architecture' ? ui.architectureCaption : ui.schemaCaption;
  return `<figure class="explanation-diagram flow-${kind}"><ol aria-label="${esc(label)}">${content.map(([title,body],i)=>`<li style="--node:${i}"><strong>${esc(title)}</strong><span>${esc(body)}</span></li>`).join('')}</ol><figcaption>${esc(caption)}</figcaption></figure>`;
}

export function workflowDemo(locale='fr') {
  const t = getLocale(locale).ui;
  return `<div class="workflow-demo liquid-glass" data-workflow data-state="idle"><div class="workflow-demo-head"><div><span class="eyebrow">${esc(t.workflowHead)}</span><h3>Atelier Horizon</h3></div><span class="demo-badge">${esc(t.simulation)}</span></div><ol class="workflow-steps" aria-label="${esc(t.workflowStepsLabel)}"><li data-step="0"><span class="step-mark">${icon('search')}</span><strong>${esc(t.stepSearch)}</strong><p>${esc(t.stepSearchText)}</p></li><li data-step="1"><span class="step-mark">${icon('list')}</span><strong>${esc(t.stepAnalyze)}</strong><p>${esc(t.stepAnalyzeText)}</p></li><li data-step="2"><span class="step-mark">${icon('check')}</span><strong>${esc(t.stepReview)}</strong><p>${esc(t.stepReviewText)}</p></li><li data-step="3"><span class="step-mark">${icon('upRight')}</span><strong>${esc(t.stepContact)}</strong><p>${esc(t.stepContactText)}</p></li></ol><div class="workflow-console"><div><span class="console-label">${esc(t.fictiveExample)}</span><p data-workflow-status role="status">${esc(t.workflowIdle)}</p></div><div class="workflow-actions" data-enhanced><button class="btn btn-accent" type="button" data-workflow-launch><span data-workflow-launch-label>${esc(t.launchSimulation)}</span> ${icon('upRight', 'icon arrow')}</button><button class="btn btn-ok" type="button" data-workflow-approve hidden><span data-workflow-approve-label>${esc(t.approveContact)}</span> ${icon('right', 'icon arrow')}</button><button class="text-button" type="button" data-workflow-reset hidden>${esc(t.resetSimulation)}</button></div></div><p class="demo-disclaimer">${esc(t.workflowDisclaimer)}</p></div>`;
}
