/* Santa's CAD Lab Designs — a buildless, browser-only product catalogue. */
(() => {
  'use strict';

  const catalogue = window.CAD_LAB_CATALOGUE;
  const byId = (id) => document.getElementById(id);
  const homeView = byId('home-view');
  const viewerView = byId('viewer-view');
  const grid = byId('collection-grid');
  if (!catalogue || !Array.isArray(catalogue.categories) || !catalogue.categories.length) {
    const message = document.createElement('p');
    message.className = 'noscript-message';
    message.textContent = 'The collection could not load. Please refresh the page.';
    grid.append(message);
    return;
  }

  const categories = catalogue.categories;
  const finishes = catalogue.finishes;
  const categoryMap = new Map(categories.map((category) => [category.id, category]));
  const finishMap = new Map(finishes.map((finish) => [finish.id, finish]));
  const imageElement = byId('product-image');
  const photoFrame = byId('photo-frame');
  const enlargeButton = byId('enlarge-image');
  const zoomDialog = byId('zoom-dialog');
  const designStrip = byId('design-strip');
  const state = { category: null, index: 0, finish: 'clear' };
  let preferredFinish = null;
  let lastCategory = categories[0].id;
  let imageRequest = 0;
  let pointerStart = null;
  let suppressImageClick = false;
  const warmedImages = new Set();
  const categoryDetails = {
    'keychains': { kicker: 'PERSONALISED GIFTS', description: 'A little character for your keys.' },
    'ball-ornaments': { kicker: 'THE CLASSIC SHAPE', description: 'A round of festive favourites.' },
    'ellipse-ornaments': { kicker: 'SOMETHING DIFFERENT', description: 'Tall shapes. Playful details.' },
    'gourd-ornaments': { kicker: 'FULL OF CHARACTER', description: 'Two rounded shapes, one lovely gift.' }
  };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function currentDesign() {
    return state.category ? state.category.designs[state.index] : null;
  }

  function buildHome() {
    categories.forEach((category, index) => {
      const details = categoryDetails[category.id] || { kicker: 'THE COLLECTION', description: category.description };
      const card = element('button', 'collection-card');
      card.type = 'button';
      card.dataset.category = category.id;
      card.setAttribute('aria-label', `${category.label}, explore ${category.designs.length} designs`);
      const copy = element('span', 'card-copy');
      copy.append(element('span', 'card-kicker', details.kicker));
      copy.append(element('span', 'card-title', category.label));
      copy.append(element('span', 'card-description', details.description));
      copy.append(element('span', 'card-code-range', `${category.designs[0].code} – ${category.designs[category.designs.length - 1].code}`));
      copy.append(element('span', 'card-action', `View ${category.designs.length} designs`));
      const media = element('span', 'card-media');
      const cover = category.designs.find((design) => design.code === category.cover.code) || category.designs[0];
      const picture = element('img');
      picture.src = cover.images[category.cover.finish];
      picture.alt = '';
      picture.width = 1254;
      picture.height = 1254;
      picture.decoding = 'async';
      picture.loading = index < 2 ? 'eager' : 'lazy';
      media.append(picture);
      card.append(copy, media);
      card.addEventListener('click', () => openCategory(category.id));
      grid.append(card);

      const tab = element('button', 'category-tab', category.label);
      tab.type = 'button';
      tab.dataset.category = category.id;
      tab.addEventListener('click', () => openCategory(category.id));
      byId('category-nav').append(tab);
    });

    finishes.forEach((finish) => {
      const button = element('button', 'finish-button');
      button.type = 'button';
      button.dataset.finish = finish.id;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-label', `Show ${finish.label.toLowerCase()} acrylic`);
      const swatch = element('span', `swatch ${finish.id}`);
      swatch.setAttribute('aria-hidden', 'true');
      button.append(swatch, element('span', '', finish.label));
      button.addEventListener('click', () => {
        if (!state.category) return;
        preferredFinish = finish.id;
        navigate(state.category.id, state.index, finish.id, { replace: true });
      });
      byId('finish-controls').append(button);
    });
  }

  function routeFor(category, index, finish) {
    return `#${category.id}/${category.designs[index].code}/${finish}`;
  }

  function parseRoute() {
    let hash;
    try { hash = decodeURIComponent(window.location.hash.slice(1)); }
    catch { return null; }
    if (!hash || hash === 'home' || hash === 'main') return null;
    const [categoryId, code = '', requestedFinish = ''] = hash.split('/');
    const category = categoryMap.get(categoryId.toLowerCase());
    if (!category) return null;
    const found = category.designs.findIndex((design) => design.code === code.toUpperCase());
    const finish = finishMap.has(requestedFinish.toLowerCase()) ? requestedFinish.toLowerCase() : category.cover.finish;
    return { category, index: found >= 0 ? found : 0, finish };
  }

  function setHash(hash, replace) {
    if (window.location.hash === hash) return;
    try {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', hash);
    } catch {
      window.location.hash = hash;
    }
  }

  function navigate(categoryId, index, finish, { replace = false, focus = false } = {}) {
    const category = categoryMap.get(categoryId);
    if (!category) return;
    const safeIndex = ((index % category.designs.length) + category.designs.length) % category.designs.length;
    const safeFinish = finishMap.has(finish) ? finish : category.cover.finish;
    setHash(routeFor(category, safeIndex, safeFinish), replace);
    renderRoute(focus);
  }

  function openCategory(categoryId) {
    const category = categoryMap.get(categoryId);
    if (!category) return;
    if (state.category && state.category.id === categoryId) return;
    navigate(categoryId, 0, preferredFinish || category.cover.finish, { focus: true });
  }

  function goHome() {
    setHash('#home', false);
    renderRoute(true);
  }

  function moveDesign(direction) {
    if (!state.category) return;
    navigate(state.category.id, state.index + direction, state.finish, { replace: true });
  }

  function buildDesignStrip(category) {
    designStrip.replaceChildren();
    category.designs.forEach((design, index) => {
      const button = element('button', 'design-pill', design.code);
      button.type = 'button';
      button.dataset.code = design.code;
      button.setAttribute('aria-label', `Show design ${design.code}`);
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => navigate(category.id, index, state.finish, { replace: true }));
      designStrip.append(button);
    });
    byId('design-range').textContent = `${category.designs[0].code} – ${category.designs[category.designs.length - 1].code}`;
  }

  function renderRoute(focus = false) {
    const route = parseRoute();
    const previousCategory = state.category;
    if (zoomDialog.open) zoomDialog.close();
    if (!route) {
      imageRequest += 1;
      if (previousCategory) lastCategory = previousCategory.id;
      state.category = null;
      homeView.hidden = false;
      viewerView.hidden = true;
      document.body.classList.remove('is-viewer');
      document.title = "Santa's CAD Lab Designs";
      if (window.location.hash && window.location.hash !== '#home') setHash('#home', true);
      if (previousCategory) {
        const card = grid.querySelector(`[data-category="${lastCategory}"]`);
        card?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    const changedCategory = previousCategory?.id !== route.category.id;
    state.category = route.category;
    state.index = route.index;
    state.finish = route.finish;
    lastCategory = route.category.id;
    setHash(routeFor(route.category, route.index, route.finish), true);
    homeView.hidden = true;
    viewerView.hidden = false;
    document.body.classList.add('is-viewer');
    const design = currentDesign();
    const finish = finishMap.get(state.finish);
    document.title = `${design.code} · ${state.category.label} | Santa's CAD Lab Designs`;
    byId('viewer-heading').textContent = state.category.label;
    byId('collection-eyebrow').textContent = `${state.category.designs.length} ORIGINAL DESIGNS`;
    byId('design-count').textContent = `Design ${state.index + 1} of ${state.category.designs.length}`;
    byId('photo-code').textContent = design.code;
    byId('design-code').textContent = design.code;
    byId('image-finish').textContent = finish.description;
    byId('previous-design').setAttribute('aria-label', `Previous design in ${state.category.label.toLowerCase()}`);
    byId('next-design').setAttribute('aria-label', `Next design in ${state.category.label.toLowerCase()}`);
    for (const tab of byId('category-nav').children) {
      if (tab.dataset.category === state.category.id) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
    for (const button of byId('finish-controls').children) {
      button.setAttribute('aria-pressed', String(button.dataset.finish === state.finish));
    }
    if (changedCategory) buildDesignStrip(state.category);
    for (const button of designStrip.children) {
      const active = button.dataset.code === design.code;
      button.setAttribute('aria-pressed', String(active));
      if (active) {
        const desired = button.offsetLeft - designStrip.offsetLeft - (designStrip.clientWidth - button.offsetWidth) / 2;
        designStrip.scrollLeft = Math.max(0, desired);
      }
    }
    showImage(design.images[state.finish], `${state.category.singular} ${design.code} in ${finish.description.toLowerCase()}`);
    if (changedCategory || focus) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      byId('viewer-heading').focus({ preventScroll: true });
    }
    warmNearbyImages();
  }

  function showImage(path, alt) {
    const request = ++imageRequest;
    photoFrame.classList.add('is-loading');
    photoFrame.setAttribute('aria-busy', 'true');
    byId('image-error').hidden = true;
    enlargeButton.disabled = true;
    const candidate = new Image();
    let finished = false;
    const loaded = () => {
      if (finished || request !== imageRequest || !state.category) return;
      finished = true;
      imageElement.src = path;
      imageElement.alt = alt;
      photoFrame.classList.remove('is-loading');
      photoFrame.setAttribute('aria-busy', 'false');
      enlargeButton.disabled = false;
      enlargeButton.setAttribute('aria-label', `Enlarge ${alt}`);
      byId('gallery-status').textContent = `${alt}. Design ${state.index + 1} of ${state.category.designs.length}.`;
    };
    candidate.onload = loaded;
    candidate.onerror = () => {
      if (request !== imageRequest) return;
      photoFrame.classList.remove('is-loading');
      photoFrame.setAttribute('aria-busy', 'false');
      imageElement.removeAttribute('src');
      imageElement.alt = '';
      byId('image-error').hidden = false;
      byId('gallery-status').textContent = `The image for ${currentDesign().code} could not load.`;
    };
    candidate.src = path;
    if (candidate.complete && candidate.naturalWidth > 0) loaded();
  }

  function warmNearbyImages() {
    const category = state.category;
    if (!category) return;
    const design = currentDesign();
    const paths = Object.values(design.images);
    [-1, 1].forEach((offset) => {
      const index = (state.index + offset + category.designs.length) % category.designs.length;
      paths.push(category.designs[index].images[state.finish]);
    });
    const warm = () => {
      for (const path of paths) {
        if (warmedImages.has(path)) continue;
        warmedImages.add(path);
        const picture = new Image();
        picture.decoding = 'async';
        picture.src = path;
      }
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 800 });
    else window.setTimeout(warm, 200);
  }

  function openZoom() {
    if (suppressImageClick || !state.category || enlargeButton.disabled) return;
    byId('zoom-title').textContent = `${currentDesign().code} · ${finishMap.get(state.finish).description}`;
    byId('zoom-image').src = imageElement.src;
    byId('zoom-image').alt = imageElement.alt;
    if (typeof zoomDialog.showModal === 'function') {
      zoomDialog.showModal();
      document.body.classList.add('zoom-open');
      byId('close-zoom').focus();
    } else {
      window.open(imageElement.src, '_blank', 'noopener');
    }
  }

  buildHome();
  byId('all-collections').addEventListener('click', goHome);
  document.querySelector('.brand').addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goHome();
  });
  document.querySelector('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    const main = byId('main');
    main.setAttribute('tabindex', '-1');
    main.focus();
  });
  byId('previous-design').addEventListener('click', () => moveDesign(-1));
  byId('next-design').addEventListener('click', () => moveDesign(1));
  byId('retry-image').addEventListener('click', () => renderRoute());
  enlargeButton.addEventListener('click', openZoom);
  byId('close-zoom').addEventListener('click', () => zoomDialog.close());
  zoomDialog.addEventListener('click', (event) => {
    if (event.target === zoomDialog) zoomDialog.close();
  });
  zoomDialog.addEventListener('close', () => {
    document.body.classList.remove('zoom-open');
    if (!viewerView.hidden) enlargeButton.focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', () => renderRoute(true));
  document.addEventListener('keydown', (event) => {
    if (!state.category || zoomDialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target instanceof HTMLElement && (event.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName))) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveDesign(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  enlargeButton.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (!event.isPrimary) {
      pointerStart = null;
      return;
    }
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  enlargeButton.addEventListener('pointerup', (event) => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      suppressImageClick = true;
      moveDesign(dx < 0 ? 1 : -1);
      window.setTimeout(() => { suppressImageClick = false; }, 350);
    }
  });
  enlargeButton.addEventListener('pointercancel', () => { pointerStart = null; });
  renderRoute();
})();
