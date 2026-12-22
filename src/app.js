import { transition } from './workflow.js';

const runtime = JSON.parse(document.querySelector('#runtime-copy')?.textContent || '{}');
const ui = runtime.ui || {};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

if (!reduced.matches) {
  document.documentElement.classList.add('js-motion');
}

// Progressive reveal: items already in or above viewport are visible immediately (zero dead black gaps).
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        reveal.unobserve(entry.target);
      }
    }
  }, { threshold: .04, rootMargin: '80px 0px -2% 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < innerHeight * 1.05) {
      el.classList.add('is-inview');
    } else {
      reveal.observe(el);
    }
  });
} else {
  document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-inview'));
}

/* Global scroll progress bar + Navigation section spy + Sticky-Deck 3D project choreography */
const globalBar = document.querySelector('[data-global-progress]');
const spySections = [...document.querySelectorAll('[data-section-spy]')];
const spyLinks = [...document.querySelectorAll('[data-nav-spy]')];
const projectCards = [...document.querySelectorAll('[data-project-card]')];
const railLinks = [...document.querySelectorAll('[data-rail-link]')];

let scrollTicking = false;
function updateScrollChoreography() {
  scrollTicking = false;
  const docHeight = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const globalProgress = clamp(scrollY / docHeight);
  if (globalBar) {
    globalBar.style.transform = `scaleX(${globalProgress.toFixed(4)})`;
  }

  // Active nav section spy
  if (spySections.length && spyLinks.length) {
    let activeId = '';
    const probeY = innerHeight * 0.36;
    for (const sec of spySections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY) activeId = sec.dataset.sectionSpy;
    }
    spyLinks.forEach(link => {
      link.classList.toggle('is-current', link.dataset.navSpy === activeId);
    });
  }

  // Sticky-Deck Project Depth Stack & Live Rail Progress
  if (projectCards.length) {
    const isDesktopStack = innerWidth >= 960 && !reduced.matches;
    let activeSlug = projectCards[0].dataset.project;

    projectCards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const stickyTop = 162 + idx * 18;

      // Determine active project for the sticky rail
      if (rect.top <= innerHeight * 0.48) {
        activeSlug = card.dataset.project;
      }

      // Per-project progress inside the rail pill
      const cardProgress = clamp((innerHeight * 0.72 - rect.top) / Math.max(1, rect.height));
      const railItem = railLinks[idx];
      if (railItem) {
        railItem.style.setProperty('--rail-p', cardProgress.toFixed(3));
      }

      if (!isDesktopStack) {
        card.style.removeProperty('--stack-scale');
        card.style.removeProperty('--stack-y');
        card.style.removeProperty('--stack-opacity');
        const media = card.querySelector('[data-parallax-media]');
        media?.style.removeProperty('--media-y');
        return;
      }

      // Depth recession driven by the NEXT card rising over this sticky card
      const nextCard = projectCards[idx + 1];
      if (nextCard) {
        const nextRect = nextCard.getBoundingClientRect();
        const distance = nextRect.top - stickyTop;
        const overlap = clamp(1 - distance / Math.max(260, rect.height * 0.92));
        const scale = 1 - overlap * 0.046;
        const shiftY = -overlap * 14;
        const opacity = 1 - overlap * 0.36;
        card.style.setProperty('--stack-scale', scale.toFixed(4));
        card.style.setProperty('--stack-y', `${shiftY.toFixed(1)}px`);
        card.style.setProperty('--stack-opacity', opacity.toFixed(3));
      } else {
        card.style.setProperty('--stack-scale', '1');
        card.style.setProperty('--stack-y', '0px');
        card.style.setProperty('--stack-opacity', '1');
      }

      // Gentle internal media parallax while entering stage
      const media = card.querySelector('[data-parallax-media]');
      if (media) {
        const centerOffset = clamp((rect.top - stickyTop) / innerHeight, -0.5, 1);
        const mediaY = centerOffset * 18;
        media.style.setProperty('--media-y', `${mediaY.toFixed(1)}px`);
      }
    });

    railLinks.forEach(link => {
      link.classList.toggle('is-active', link.dataset.railLink === activeSlug);
    });
  }
}

function scheduleChoreography() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollChoreography);
  }
}
addEventListener('scroll', scheduleChoreography, { passive: true });
addEventListener('resize', scheduleChoreography, { passive: true });
scheduleChoreography();

/* Smooth exact flow navigation when clicking Sticky Rail items */
const projectDeck = document.querySelector('[data-project-deck]');
if (projectDeck && railLinks.length === projectCards.length) {
  railLinks.forEach((link, targetIdx) => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const deckDocTop = projectDeck.getBoundingClientRect().top + scrollY;
      const gap = parseFloat(getComputedStyle(projectDeck).rowGap || '34') || 34;
      let offsetInsideDeck = 0;
      for (let k = 0; k < targetIdx; k += 1) {
        offsetInsideDeck += projectCards[k].offsetHeight + gap;
      }
      const stickyTop = 162 + targetIdx * 18;
      const targetScrollY = Math.max(0, deckDocTop + offsetInsideDeck - stickyTop);
      history.replaceState(null, '', link.getAttribute('href'));
      scrollTo({ top: targetScrollY, behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  });
}

/* Subtle 2.5D pointer tilt on portraits & cursor spotlight on cards */
if (finePointer.matches && !reduced.matches) {
  document.querySelectorAll('[data-tilt-card]').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const b = card.getBoundingClientRect();
      const x = clamp((e.clientX - b.left) / b.width, 0, 1) - 0.5;
      const y = clamp((e.clientY - b.top) / b.height, 0, 1) - 0.5;
      card.style.setProperty('--mx', `${(x * 10).toFixed(1)}px`);
      card.style.setProperty('--my', `${(y * 8).toFixed(1)}px`);
      card.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--mx', '0px');
      card.style.setProperty('--my', '0px');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  document.querySelectorAll('[data-spotlight]').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const b = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${Math.round(e.clientX - b.left)}px`);
      card.style.setProperty('--spot-y', `${Math.round(e.clientY - b.top)}px`);
    });
  });
}

/* Interactive Multi-Screen SaaS Switcher on ZennShop */
document.querySelectorAll('[data-saas-showcase]').forEach(showcase => {
  const tabs = [...showcase.querySelectorAll('[data-saas-tab]')];
  const imgs = [...showcase.querySelectorAll('[data-saas-img]')];
  const activate = index => {
    tabs.forEach((t, i) => {
      t.classList.toggle('is-active', i === index);
      t.setAttribute('aria-pressed', String(i === index));
    });
    imgs.forEach((img, i) => img.classList.toggle('is-active', i === index));
  };
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', e => {
      e.stopPropagation();
      activate(idx);
    });
  });
});

/* Hero: native scroll drives a pre-rendered 2D canvas. */
const hero = document.querySelector('[data-hero]');
if (hero) {
  const canvas = hero.querySelector('[data-hero-canvas]');
  const bar = hero.querySelector('[data-hero-bar]');
  const captions = [...hero.querySelectorAll('.hero-caption')];
  const mobile = () => innerWidth < 720;
  let images = [];
  let count = 0;
  let frame = 0;
  let queued = false;
  let lastStep = 0;

  const pad = n => String(n).padStart(4, '0');
  const source = (index, isMobile) => isMobile
    ? `/media/hero/mobile/frame_${pad(index)}.webp`
    : `/media/hero/desktop/frame_${pad(index)}.webp`;

  function loadFrames() {
    const isMobile = mobile();
    count = isMobile ? 45 : 90;
    images = new Array(count + 1);
    for (let i = 1; i <= count; i += 1) {
      const image = new Image();
      image.decoding = 'async';
      image.src = source(i, isMobile);
      if (i === 1) image.onload = () => { canvas?.classList.add('is-ready'); const poster = document.querySelector('.hero-poster'); if (poster) poster.style.opacity = '0'; };
      images[i] = image;
    }
    frame = 0;
    draw(1);
  }

  function draw(index) {
    if (!canvas || !images[index]?.complete || !images[index].naturalWidth) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    const image = images[index];
    const isMobile = mobile();
    const maxW = rect.width * (isMobile ? .96 : .58);
    const maxH = rect.height * (isMobile ? .48 : .84);
    const scale = Math.min(maxW / image.naturalWidth, maxH / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    const x = isMobile ? rect.width * .5 : rect.width * .68;
    const y = isMobile ? rect.height * .27 : rect.height * .5;
    ctx.drawImage(image, x - w / 2, y - h / 2, w, h);
  }

  function updateHero() {
    queued = false;
    if (reduced.matches) return;
    const rect = hero.getBoundingClientRect();
    const span = Math.max(1, rect.height - innerHeight);
    const progress = clamp(-rect.top / span);
    if (bar) bar.style.transform = `scaleX(${progress})`;
    hero.classList.toggle('is-done', progress > .9);
    const step = progress < .34 ? 1 : progress < .67 ? 2 : 3;
    if (step !== lastStep) {
      lastStep = step;
      hero.dataset.step = String(step);
      captions.forEach(caption => caption.classList.toggle('is-active', Number(caption.dataset.caption) === step));
    }
    const nextFrame = 1 + Math.round(progress * (count - 1));
    if (nextFrame !== frame) {
      frame = nextFrame;
      draw(frame);
    }
  }
  function scheduleHero() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateHero);
    }
  }
  if (!reduced.matches) {
    loadFrames();
    addEventListener('scroll', scheduleHero, { passive: true });
    addEventListener('resize', () => { loadFrames(); scheduleHero(); }, { passive: true });
    reduced.addEventListener('change', () => { if (!reduced.matches) { loadFrames(); scheduleHero(); } });
    scheduleHero();
  }
}

/* Tabs */
document.querySelectorAll('[role="tablist"]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = tab => {
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      }
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let target = null;
      if (event.key === 'ArrowRight') target = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') target = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') target = tabs[0];
      if (event.key === 'End') target = tabs[tabs.length - 1];
      if (target) { event.preventDefault(); target.focus(); select(target); }
    });
  });
});

/* Muted previews play only while their card is visible. */
const previews = [...document.querySelectorAll('video[data-preview]')];
const previewObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    const video = entry.target;
    if (entry.isIntersecting && !reduced.matches) {
      if (!video.src && video.dataset.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }
}, { threshold: .35 }) : null;
previews.forEach(video => previewObserver?.observe(video));

/* Comparators */
document.querySelectorAll('[data-brief-compare]').forEach(root => {
  const buttons = [...root.querySelectorAll('[data-brief-state]')];
  const panels = [...root.querySelectorAll('[data-brief-panel]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const state = button.dataset.briefState;
    root.dataset.state = state;
    buttons.forEach(item => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    panels.forEach(panel => panel.classList.toggle('is-active', panel.dataset.briefPanel === state));
  }));
});
document.querySelectorAll('[data-rush-compare]').forEach(root => {
  const buttons = [...root.querySelectorAll('[data-rush-state]')];
  const panels = [...root.querySelectorAll('[data-rush-panel]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const state = button.dataset.rushState;
    root.dataset.state = state;
    buttons.forEach(item => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    panels.forEach(panel => panel.classList.toggle('is-active', panel.dataset.rushPanel === state));
  }));
});
document.querySelectorAll('[data-pass-compare]').forEach(root => {
  const order = ['wire', 'clay', 'beauty'];
  const buttons = [...root.querySelectorAll('[data-pass-state]')];
  const images = [...root.querySelectorAll('[data-pass-img]')];
  const range = root.querySelector('input[type="range"]');
  const counter = root.querySelector('[data-pass-counter]');
  const set = index => {
    const id = order[index];
    root.dataset.pass = id;
    buttons.forEach((button, i) => { button.classList.toggle('is-active', i === index); button.setAttribute('aria-pressed', String(i === index)); });
    images.forEach(image => image.classList.toggle('is-active', image.dataset.passImg === id));
    if (range) range.value = String(index);
    if (counter) counter.textContent = `0${index + 1} / 03`;
  };
  buttons.forEach((button, index) => button.addEventListener('click', () => set(index)));
  range?.addEventListener('input', () => set(Number(range.value)));
});

/* Proof theater */
const theater = document.querySelector('[data-proof-theater]');
if (theater) {
  const video = theater.querySelector('[data-proof-video]');
  const fallback = theater.querySelector('[data-proof-fallback]');
  const category = theater.querySelector('[data-proof-category]');
  const title = theater.querySelector('[data-proof-title]');
  const objective = theater.querySelector('[data-proof-objective]');
  const execution = theater.querySelector('[data-proof-execution]');
  const tools = theater.querySelector('[data-proof-tools]');
  const disclaimer = theater.querySelector('[data-proof-disclaimer]');
  const disclaimerText = theater.querySelector('[data-proof-disclaimer-text]');
  const progress = theater.querySelector('[data-proof-progress]');
  const progressBar = progress?.querySelector('span');
  const time = theater.querySelector('[data-proof-time]');
  const error = theater.querySelector('[data-proof-error]');
  const playButton = theater.querySelector('[data-proof-play]');
  const muteButton = theater.querySelector('[data-proof-mute]');
  const fullscreenButton = theater.querySelector('[data-proof-fullscreen]');
  const closeButton = theater.querySelector('[data-proof-close]');
  const prevButton = theater.querySelector('[data-proof-prev]');
  const nextButton = theater.querySelector('[data-proof-next]');
  const proofs = runtime.proofs || {};
  const order = (runtime.proofOrder || Object.keys(proofs)).filter(id => proofs[id]);
  let current = null;
  let trigger = null;

  const icon = (name, className = 'icon') => {
    const paths = {
      play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
      pause: '<path d="M8 5v14M16 5v14"/>',
      volume: '<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
      volumeX: '<path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/>',
    };
    return `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name] || ''}</svg>`;
  };
  const format = seconds => {
    if (!Number.isFinite(seconds)) return '00:00';
    const value = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  };
  const pausePreviews = () => previews.forEach(item => item.pause());
  const setButton = (button, name, label) => {
    if (!button) return;
    button.innerHTML = icon(name);
    button.setAttribute('aria-label', label);
    button.title = label;
  };
  function renderProof(id) {
    const item = proofs[id];
    if (!item) return;
    current = id;
    category.textContent = item.category;
    title.textContent = item.title;
    objective.textContent = item.objective;
    execution.textContent = item.execution;
    tools.innerHTML = (item.tools || []).map(tool => `<li class="tech-badge">${tool.replace(/[<>&"]/g, '')}</li>`).join('');
    disclaimer.hidden = !item.disclaimer;
    disclaimerText.textContent = item.disclaimer || '';
    error.hidden = true;
    progressBar.style.width = '0%';
    time.textContent = '00:00';
    video.pause();
    video.removeAttribute('src');
    video.innerHTML = '';
    video.classList.toggle('is-vertical', item.aspect === '9:16');
    theater.dataset.aspect = item.aspect;
    const unavailable = item.isPlaceholder || !item.full;
    fallback.hidden = !unavailable;
    video.hidden = unavailable;
    if (!unavailable) {
      video.poster = item.poster || '';
      if (item.full) {
        const mp4 = document.createElement('source');
        mp4.src = item.full;
        mp4.type = 'video/mp4';
        video.append(mp4);
      }
      if (item.webm) {
        const webm = document.createElement('source');
        webm.src = item.webm;
        webm.type = 'video/webm';
        video.append(webm);
      }
      video.load();
      video.muted = false;
      setButton(muteButton, 'volume', ui.mute);
      setButton(playButton, 'pause', ui.pause);
      video.play().catch(() => {});
    } else {
      setButton(playButton, 'play', ui.play);
    }
    const index = order.indexOf(id);
    prevButton.disabled = index <= 0;
    nextButton.disabled = index < 0 || index >= order.length - 1;
  }
  function openProof(id, source) {
    if (!proofs[id]) return;
    trigger = source || null;
    pausePreviews();
    renderProof(id);
    if (!theater.open) theater.showModal();
    closeButton.focus({ preventScroll: true });
  }
  function closeProof() {
    video.pause();
    video.removeAttribute('src');
    video.innerHTML = '';
    if (theater.open) theater.close();
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-proof-open]').forEach(button => button.addEventListener('click', () => openProof(button.dataset.proofOpen, button)));
  closeButton?.addEventListener('click', closeProof);
  theater.addEventListener('click', event => { if (event.target === theater) closeProof(); });
  theater.addEventListener('close', () => { video.pause(); trigger?.focus?.({ preventScroll: true }); });
  playButton?.addEventListener('click', () => {
    if (video.hidden) return;
    if (video.paused) { video.play().catch(() => {}); setButton(playButton, 'pause', ui.pause); }
    else { video.pause(); setButton(playButton, 'play', ui.play); }
  });
  muteButton?.addEventListener('click', () => {
    video.muted = !video.muted;
    setButton(muteButton, video.muted ? 'volumeX' : 'volume', video.muted ? ui.unmute : ui.mute);
  });
  fullscreenButton?.addEventListener('click', () => {
    const target = video.hidden ? theater : video;
    if (target.requestFullscreen) target.requestFullscreen().catch(() => {});
  });
  const renderTime = () => {
    const duration = video.duration || 0;
    const ratio = duration ? video.currentTime / duration : 0;
    if (progressBar) progressBar.style.width = `${ratio * 100}%`;
    time.textContent = `${format(video.currentTime)} / ${format(duration)}`;
    if (progress) progress.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
  };
  video.addEventListener('timeupdate', renderTime);
  video.addEventListener('loadedmetadata', renderTime);
  video.addEventListener('playing', () => { error.hidden = true; setButton(playButton, 'pause', ui.pause); });
  video.addEventListener('pause', () => setButton(playButton, 'play', ui.play));
  video.addEventListener('error', () => { if (!video.hidden) error.hidden = false; });
  video.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => {}); else video.pause();
  });
  progress?.addEventListener('click', event => {
    if (video.hidden || !video.duration) return;
    const rect = progress.getBoundingClientRect();
    video.currentTime = clamp((event.clientX - rect.left) / rect.width) * video.duration;
  });
  progress?.addEventListener('keydown', event => {
    if (video.hidden || !video.duration) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); video.currentTime = Math.min(video.duration, video.currentTime + 5); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); video.currentTime = Math.max(0, video.currentTime - 5); }
  });
  const step = direction => {
    const index = order.indexOf(current);
    const next = order[index + direction];
    if (next) renderProof(next);
  };
  prevButton?.addEventListener('click', () => step(-1));
  nextButton?.addEventListener('click', () => step(1));
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
}

/* Atelier Horizon simulator */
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
    const done = state === 'complete';
    steps.forEach((step, i) => {
      const active = !done && i === index;
      step.classList.toggle('is-active', active);
      step.classList.toggle('is-complete', done || i < index);
      if (active) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current');
    });
    status.textContent = runtime.workflow?.[state] || '';
    root.dataset.state = state;
    if (!reduced.matches && status.animate) status.animate([{ opacity: .5, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
    launch.hidden = state !== 'idle' && state !== 'complete';
    launch.querySelector('[data-workflow-launch-label]').textContent = state === 'complete' ? ui.replaySimulation : ui.launchSimulation;
    approve.querySelector('[data-workflow-approve-label]').textContent = ui.approveContact;
    reset.textContent = ui.resetSimulation;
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
  approve.addEventListener('click', () => { send('APPROVE'); launch.focus({ preventScroll: true }); });
  reset.addEventListener('click', () => { clearTimeout(timer); send('RESET'); launch.focus({ preventScroll: true }); });
  window.addEventListener('pagehide', () => { clearTimeout(timer); send('RESET'); });
});

/* Mobile menu */
const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
if (menuButton && mobileMenu) {
  const closeMenu = (focus = false) => {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    if (focus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    mobileMenu.hidden = open;
    menuButton.setAttribute('aria-expanded', String(!open));
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu(true); });
  matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
}

/* Copy email */
let notificationTimer;
function notify(message) {
  const el = document.querySelector('#notification');
  if (!el) return;
  clearTimeout(notificationTimer);
  el.textContent = message;
  el.classList.add('visible');
  notificationTimer = setTimeout(() => el.classList.remove('visible'), 4000);
}
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    notify(ui.copiedEmail);
  } catch {
    notify(ui.copyUnavailable);
  }
}));

/* Language switch keeps the current position. */
document.querySelectorAll('[data-locale-switch]').forEach(link => link.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const target = new URL(link.href, location.href);
  if (location.hash) target.hash = location.hash;
  try {
    localStorage.setItem('portfolio-locale', link.dataset.localeSwitch);
    sessionStorage.setItem('portfolio-language-position', JSON.stringify({ path: target.pathname, y: scrollY }));
  } catch { /* Direct URLs still work. */ }
  location.href = target.href;
}));
window.addEventListener('pageshow', () => {
  try {
    const position = JSON.parse(sessionStorage.getItem('portfolio-language-position') || 'null');
    if (position?.path === location.pathname && Number.isFinite(position.y)) {
      requestAnimationFrame(() => scrollTo(0, position.y));
      sessionStorage.removeItem('portfolio-language-position');
    }
  } catch { /* Optional. */ }
});

/* Missing images get a clean text fallback. */
document.querySelectorAll('img').forEach(image => {
  const fallback = () => {
    if (!image.isConnected) return;
    const note = document.createElement('div');
    note.className = 'media-fallback';
    note.textContent = ui.imageUnavailable || 'Visuel temporairement indisponible';
    note.setAttribute('role', 'img');
    note.setAttribute('aria-label', image.alt || note.textContent);
    image.replaceWith(note);
  };
  image.addEventListener('error', fallback, { once: true });
  if (image.complete && image.naturalWidth === 0) fallback();
});
