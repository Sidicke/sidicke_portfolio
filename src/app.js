import { transition } from './workflow.js';
const runtime = JSON.parse(document.querySelector('#runtime-copy')?.textContent || '{}');
const tx = runtime.ui || {};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

// Document content is visible before enhancement and never waits for a renderer.
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-inview');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .08, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('[data-reveal], .lab, .service, .about-grid, .supplement-heading, .workflow-demo, .contact-bottom').forEach(el => reveal.observe(el));
  // Major headings move when they themselves enter, even in tall sections.
  const headingReveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('heading-visible');
      headingReveal.unobserve(entry.target);
    }
  }, { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.work-intro-grid h2, .project-heading h3, .expertise-heading h2, .supplement-heading h3, .lab-heading h3, .about-heading h2, .method-intro h3, .contact-title-row h2').forEach(el => headingReveal.observe(el));
  const active = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      const selector = document.body.dataset.page === 'home' ? '.desktop-nav a' : '.case-aside nav a';
      document.querySelectorAll(selector).forEach(a => {
        if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id], .case-chapter').forEach(el => active.observe(el));
}

// Scroll progress and the hero handoff stay perceptible even where scroll timelines are unsupported.
const progressBar = document.querySelector('.reading-progress');
const heroName = document.querySelector('.hero-name');
let scrollFrame = 0;
function updateScrollMotion() {
  scrollFrame = 0;
  if (progressBar) {
    const span = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${span > 0 ? Math.min(1, Math.max(0, scrollY / span)) : 0})`;
  }
  if (heroName && !reduced.matches) {
    const hero = heroName.closest('.hero');
    const rect = hero.getBoundingClientRect();
    const distance = Math.max(1, hero.offsetHeight * .72);
    const progress = Math.min(1, Math.max(0, -rect.top / distance));
    heroName.style.setProperty('--exit-x', `${-innerWidth * .02 * progress}px`);
    heroName.style.setProperty('--exit-opacity', String(1 - .42 * progress));
  } else if (heroName) {
    heroName.style.removeProperty('--exit-x');
    heroName.style.removeProperty('--exit-opacity');
  }
}
function scheduleScrollMotion() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollMotion);
}
window.addEventListener('scroll', scheduleScrollMotion, { passive: true });
window.addEventListener('resize', scheduleScrollMotion, { passive: true });
reduced.addEventListener('change', scheduleScrollMotion);
scheduleScrollMotion();

const system = document.querySelector('[data-system]');
if (system) {
  const copy = {
    backend: [tx.systemInput, tx.systemProcess, tx.systemResult, tx.systemBackendDescription],
    orchestration: [tx.systemAIInput, tx.systemAIProcess, tx.systemAIResult, tx.systemOrchestrationDescription],
  };
  system.querySelectorAll('[data-system-button]').forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.systemButton;
    system.dataset.system = mode;
    system.querySelectorAll('[data-system-button]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    ['input', 'process', 'result'].forEach((node, i) => { system.querySelector(`[data-node-${node}]`).textContent = copy[mode][i]; });
    system.querySelector('.system-description').textContent = copy[mode][3];
  }));
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    system.style.setProperty('--rx', '0deg');
    system.style.setProperty('--ry', '0deg');
  };
  system.addEventListener('pointermove', event => {
    if (reduced.matches || !finePointer.matches || event.pointerType === 'touch') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = system.getBoundingClientRect();
      const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
      const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5));
      system.style.setProperty('--rx', `${-y * 5}deg`);
      system.style.setProperty('--ry', `${x * 8}deg`);
    });
  });
  system.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
function closeMenu(focus = false) {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  if (focus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  mobileMenu.hidden = open;
  menuButton.setAttribute('aria-expanded', String(!open));
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu(true); });
matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

// Only the selected media shares a view-transition name, in both directions.
function setTransitionMedia(slug) {
  document.querySelectorAll('[data-project-media]').forEach(el => {
    el.style.viewTransitionName = !reduced.matches && el.dataset.projectMedia === slug ? 'selected-project' : 'none';
  });
}
try {
  const incoming = sessionStorage.getItem('portfolio-transition');
  if (incoming) setTransitionMedia(incoming);
} catch { /* Storage access is optional; ordinary links still work. */ }
document.querySelectorAll('[data-case-link], [data-case-return]').forEach(link => link.addEventListener('click', e => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const slug = link.dataset.caseLink || link.dataset.caseReturn;
  setTransitionMedia(slug);
  try {
    sessionStorage.setItem('portfolio-transition', slug);
    if (link.dataset.caseLink && document.body.dataset.page === 'home' && link.closest('.project, #workflow')) {
      sessionStorage.setItem('portfolio-return-position', JSON.stringify({ slug, y: scrollY }));
    }
  } catch { /* Storage is optional; ordinary links and anchors still work. */ }
}));
window.addEventListener('pagereveal', () => {
  try { setTransitionMedia(sessionStorage.getItem('portfolio-transition')); } catch { /* Optional. */ }
});
window.addEventListener('pageshow', () => {
  closeMenu();
  try {
    const languagePosition = JSON.parse(sessionStorage.getItem('portfolio-language-position') || 'null');
    if (languagePosition?.path === location.pathname && Number.isFinite(languagePosition.y)) {
      requestAnimationFrame(() => window.scrollTo(0, languagePosition.y));
      sessionStorage.removeItem('portfolio-language-position');
    }
  } catch { /* The current language URL remains usable without storage. */ }
  if (document.body.dataset.page !== 'home') return;
  try {
    const previous = JSON.parse(sessionStorage.getItem('portfolio-return-position') || 'null');
    const target = previous?.slug === 'automatisation-prospection' ? '#workflow' : `#projet-${previous?.slug}`;
    if (previous && location.hash === target && Number.isFinite(previous.y)) {
      requestAnimationFrame(() => window.scrollTo(0, previous.y));
      sessionStorage.removeItem('portfolio-return-position');
    }
  } catch { /* The anchor remains the fallback when storage is unavailable. */ }
});
reduced.addEventListener('change', () => { if (reduced.matches) setTransitionMedia(null); });

document.querySelectorAll('[data-locale-switch]').forEach(link => link.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const target = new URL(link.href, location.href);
  if (location.hash) target.hash = location.hash;
  try {
    localStorage.setItem('portfolio-locale', link.dataset.localeSwitch);
    sessionStorage.setItem('portfolio-language-position', JSON.stringify({ path: target.pathname, y: scrollY }));
  } catch { /* Language URLs remain directly navigable. */ }
  location.href = target.href;
}));

let notificationTimer;
function notify(message) {
  const el = document.querySelector('#notification');
  clearTimeout(notificationTimer);
  el.textContent = message;
  el.classList.add('visible');
  notificationTimer = setTimeout(() => el.classList.remove('visible'), 5000);
}
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    notify(tx.copiedEmail);
  } catch {
    notify(tx.copyUnavailable);
  }
}));

document.querySelectorAll('[data-workflow]').forEach(root => {
  let state = 'idle';
  let timer;
  const steps = [...root.querySelectorAll('[data-step]')];
  const status = root.querySelector('[data-workflow-status]');
  const launch = root.querySelector('[data-workflow-launch]');
  const approve = root.querySelector('[data-workflow-approve]');
  const reset = root.querySelector('[data-workflow-reset]');
  const render = () => {
    const index = ['collect', 'analyze', 'review', 'complete'].indexOf(state);
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === index);
      step.classList.toggle('is-complete', i < index);
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    status.textContent = runtime.workflow?.[state] || '';
    root.dataset.state = state;
    if (!reduced.matches && status.animate) status.animate([{ opacity: .5, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
    launch.hidden = state !== 'idle' && state !== 'complete';
    launch.querySelector('[data-workflow-launch-label]').textContent = state === 'complete' ? tx.replaySimulation : tx.launchSimulation;
    approve.querySelector('[data-workflow-approve-label]').textContent = tx.approveContact;
    reset.textContent = tx.resetSimulation;
    approve.hidden = state !== 'review';
    reset.hidden = state === 'idle';
  };
  const send = event => { state = transition(state, event); render(); };
  launch.addEventListener('click', () => {
    clearTimeout(timer);
    send('START');
    reset.focus({ preventScroll: true });
    timer = setTimeout(() => {
      send('NEXT');
      timer = setTimeout(() => {
        send('NEXT');
        if (document.activeElement === reset) approve.focus({ preventScroll: true });
      }, reduced.matches ? 0 : 520);
    }, reduced.matches ? 0 : 480);
  });
  approve.addEventListener('click', () => {
    send('APPROVE');
    launch.focus({ preventScroll: true });
  });
  reset.addEventListener('click', () => {
    clearTimeout(timer);
    send('RESET');
    launch.focus({ preventScroll: true });
  });
  window.addEventListener('pagehide', () => { clearTimeout(timer); send('RESET'); });
});

document.querySelectorAll('img').forEach(image => {
  const fallback = () => {
    if (!image.isConnected) return;
    const note = document.createElement('div');
    note.className = 'media-fallback';
    note.textContent = tx.imageUnavailable || 'Visuel temporairement indisponible';
    note.setAttribute('role', 'img');
    note.setAttribute('aria-label', image.alt || note.textContent);
    image.replaceWith(note);
  };
  image.addEventListener('error', fallback, { once: true });
  if (image.complete && image.naturalWidth === 0) fallback();
});

// The interview dialog exists on the home page and its case page.
const interview = document.querySelector('[data-interview]');
if (interview) {
  const video = interview.querySelector('video');
  const source = interview.querySelector('[data-video-source]');
  const error = interview.querySelector('[data-video-error]');
  let trigger = null;
  document.querySelectorAll('[data-video-launch]').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    error.hidden = true;
    interview.showModal();
    source.src = '/assets/tekbot-interview-web.mp4';
    video.load();
    video.focus();
  }));
  video.addEventListener('error', () => { error.hidden = false; });
  video.addEventListener('playing', () => { error.hidden = true; });
  const closeVideo = () => {
    video.pause();
    source.removeAttribute('src');
    video.load();
    error.hidden = true;
    if (trigger?.isConnected) trigger.focus();
  };
  interview.querySelector('[data-video-close]').addEventListener('click', () => interview.close());
  interview.addEventListener('close', closeVideo);
  interview.addEventListener('click', event => { if (event.target === interview) interview.close(); });
  window.addEventListener('pagehide', () => { video.pause(); source.removeAttribute('src'); });
}
