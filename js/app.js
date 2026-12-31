/* WishBox — Step 2 & Step 3 App Controller
 * Strictly uses DOM APIs + textContent only for complete XSS safety.
 */
(function () {
  'use strict';

  const data = window.WishBoxData;
  const codec = window.WishBoxCodec;
  const qrMod = window.WishBoxQR;
  if (!data) return;

  const DRAFT_KEY = 'wishbox_2027_draft_v1';
  const COUNTDOWN_TARGET_MS = new Date(2027, 0, 1, 0, 0, 0).getTime();
  const COUNTDOWN_HIDE_AFTER_MS = new Date(2027, 0, 2, 0, 0, 0).getTime();

  const state = {
    view: 'browse', // 'browse' | 'editor' | 'result'
    activeOccasion: 'newyear',
    activeCategory: 'all',
    previewTemplateId: null,
    previewHindiSample: false,
    editor: {
      templateId: 'F1',
      to: '',
      from: '',
      style: 'envelope',
      coupon: '',
      question: '',
      custom: { title: null, message: null, ending: null },
      openBlocks: { title: false, message: false, ending: false }
    },
    result: {
      url: '',
      canvas: null,
      to: '',
      from: '',
      occasion: null,
      denseWarning: false
    }
  };

  const els = {
    browseView: document.getElementById('browse-view'),
    editorView: document.getElementById('editor-view'),
    resultView: document.getElementById('result-view'),
    brandHomeLink: document.getElementById('brand-home-link'),
    headerBrowseBtn: document.getElementById('header-browse-btn'),
    heroStartBtn: document.getElementById('hero-start-btn'),
    occasionBar: document.getElementById('occasion-bar'),
    categoriesSection: document.getElementById('categories-section'),
    categoriesGrid: document.getElementById('categories-grid'),
    filterBar: document.getElementById('filter-bar'),
    galleryKicker: document.getElementById('gallery-kicker'),
    galleryGrid: document.getElementById('gallery-grid'),
    galleryCount: document.getElementById('gallery-count'),
    countdownStrip: document.getElementById('countdown-strip'),
    // Modal
    modalBackdrop: document.getElementById('preview-modal'),
    modalClose: document.getElementById('modal-close'),
    modalTitle: document.getElementById('modal-title'),
    modalCat: document.getElementById('modal-cat'),
    modalCardWrap: document.getElementById('modal-card-wrap'),
    modalLangToggle: document.getElementById('modal-lang-toggle'),
    modalCustomizeBtn: document.getElementById('modal-customize-btn'),
    // Editor
    editorBackBtn: document.getElementById('editor-back-btn'),
    btnClearDraft: document.getElementById('btn-clear-draft'),
    editorTplBadge: document.getElementById('editor-tpl-badge'),
    editorTplName: document.getElementById('editor-tpl-name'),
    editorCardSlot: document.getElementById('editor-card-slot'),
    inputTo: document.getElementById('input-to'),
    inputFrom: document.getElementById('input-from'),
    countTo: document.getElementById('count-to'),
    countFrom: document.getElementById('count-from'),
    btnRestoreOriginal: document.getElementById('btn-restore-original'),
    quickRewriteRow: document.getElementById('quick-rewrite-row'),
    cdClock: document.getElementById('countdown-clock'),
    cdDays: document.getElementById('cd-days'),
    cdHours: document.getElementById('cd-hours'),
    cdMins: document.getElementById('cd-mins'),
    cdSecs: document.getElementById('cd-secs'),
    cdLiveMsg: document.getElementById('countdown-live-msg'),
    previewTextTitle: document.getElementById('preview-text-title'),
    previewTextMessage: document.getElementById('preview-text-message'),
    previewTextEnding: document.getElementById('preview-text-ending'),
    inputTitle: document.getElementById('input-title'),
    inputMessage: document.getElementById('input-message'),
    inputEnding: document.getElementById('input-ending'),
    countTitle: document.getElementById('count-title'),
    countMessage: document.getElementById('count-message'),
    countEnding: document.getElementById('count-ending'),
    inputCoupon: document.getElementById('input-coupon'),
    countCoupon: document.getElementById('count-coupon'),
    inputQuestion: document.getElementById('input-question'),
    countQuestion: document.getElementById('count-question'),
    editWrapTitle: document.getElementById('edit-wrap-title'),
    editWrapMessage: document.getElementById('edit-wrap-message'),
    editWrapEnding: document.getElementById('edit-wrap-ending'),
    editorError: document.getElementById('editor-error'),
    btnGenerate: document.getElementById('btn-generate'),
    // Result
    resultEditBtn: document.getElementById('result-edit-btn'),
    resultNewBtn: document.getElementById('result-new-btn'),
    resultHeading: document.getElementById('result-heading'),
    qrDensityWarning: document.getElementById('qr-density-warning'),
    qrPreviewImg: document.getElementById('qr-preview-img'),
    resultLinkInput: document.getElementById('result-link-input'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    resultStatus: document.getElementById('result-status'),
    btnWhatsApp: document.getElementById('btn-whatsapp'),
    btnDownloadQR: document.getElementById('btn-download-qr'),
    btnShareQR: document.getElementById('btn-share-qr'),
    btnTestReceiver: document.getElementById('btn-test-receiver')
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function showView(viewName) {
    state.view = viewName;
    if (els.browseView) els.browseView.hidden = viewName !== 'browse';
    if (els.editorView) els.editorView.hidden = viewName !== 'editor';
    if (els.resultView) els.resultView.hidden = viewName !== 'result';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function fitCardText(cardEl) {
    const inner = cardEl.querySelector('.wish-card-inner');
    if (!inner) return;
    const scales = [1, 0.94, 0.88, 0.82, 0.76, 0.70, 0.64, 0.58, 0.52];
    for (let i = 0; i < scales.length; i++) {
      cardEl.style.setProperty('--card-scale', String(scales[i]));
      if (cardEl.scrollHeight <= cardEl.clientHeight + 2) break;
    }
  }

  function buildWishCard(template, options) {
    const opts = options || {};
    const sizeClass = opts.sizeClass || 'is-thumb';

    const card = el(
      'div',
      'wish-card tone-' + template.tone + ' font-' + template.fontStyle + ' ' + sizeClass
    );

    card.style.backgroundImage = 'url("' + template.bgImage + '"), ' + template.fallbackGradient;
    card.style.color = template.textColor;

    const inner = el('div', 'wish-card-inner');

    const topLine = el('span', 'wish-ornament');
    topLine.style.backgroundColor = template.accentColor;

    const titleText = opts.title != null
      ? opts.title
      : data.formatTemplateText(template.title, opts.toName, opts.fromName);
    const msgText = opts.message != null
      ? opts.message
      : data.formatTemplateText(template.message, opts.toName, opts.fromName);
    const endText = opts.ending != null
      ? opts.ending
      : data.formatTemplateText(template.ending, opts.toName, opts.fromName);

    const titleEl = el('h3', 'wish-title', titleText);
    titleEl.style.color = template.accentColor;

    const msgEl = el('p', 'wish-message', msgText);
    msgEl.style.color = template.textColor;

    const endEl = el('p', 'wish-ending', endText);
    endEl.style.color = template.mutedColor;

    const botLine = el('span', 'wish-ornament');
    botLine.style.backgroundColor = template.accentColor;

    inner.appendChild(topLine);
    inner.appendChild(titleEl);
    inner.appendChild(msgEl);
    inner.appendChild(endEl);

    if (opts.coupon) {
      const couponBox = el('div', 'wish-coupon-badge');
      couponBox.style.borderColor = template.accentColor;
      const couponTag = el('span', 'wish-coupon-tag', 'GIFT COUPON');
      couponTag.style.color = template.accentColor;
      const couponTxt = el('span', 'wish-coupon-text', opts.coupon);
      couponTxt.style.color = template.textColor;
      couponBox.appendChild(couponTag);
      couponBox.appendChild(couponTxt);
      inner.appendChild(couponBox);
    }

    inner.appendChild(botLine);
    card.appendChild(inner);

    return card;
  }

  /* ==================== HOME & GALLERY ==================== */
  function renderCategories() {
    if (!els.categoriesGrid) return;
    els.categoriesGrid.replaceChildren();

    data.CATEGORIES.forEach((cat) => {
      const count = data.getTemplatesByCategory(cat.id).length;
      const btn = el('button', 'cat-card' + (state.activeCategory === cat.id ? ' is-active' : ''));
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Explore ' + cat.name + ' templates');

      const bg = el('div', 'cat-bg');
      bg.style.backgroundImage = 'url("' + cat.cover + '"), ' + cat.fallbackGradient;

      const scrim = el('div', 'cat-scrim');
      const body = el('div', 'cat-body');
      const badge = el('span', 'cat-badge', count + ' Designs');
      const name = el('h3', 'cat-name', cat.name);
      const sub = el('p', 'cat-sub', cat.subtitle);

      body.appendChild(badge);
      body.appendChild(name);
      body.appendChild(sub);

      btn.appendChild(bg);
      btn.appendChild(scrim);
      btn.appendChild(body);

      btn.addEventListener('click', () => setCategory(cat.id, true));
      els.categoriesGrid.appendChild(btn);
    });
  }

  function renderOccasionBar() {
    if (!els.occasionBar || !data.OCCASIONS) return;
    els.occasionBar.replaceChildren();

    data.OCCASIONS.forEach((occ) => {
      const isActive = state.activeOccasion === occ.id;
      const count = data.getTemplatesByOccasion ? data.getTemplatesByOccasion(occ.id).length : 0;
      const btn = el('button', 'occasion-pill' + (isActive ? ' is-active' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(isActive));

      const label = el('span', 'occasion-pill-name', occ.name);
      const badge = el('span', 'occasion-pill-count', String(count));
      btn.appendChild(label);
      btn.appendChild(badge);

      btn.addEventListener('click', () => setOccasion(occ.id, true));
      els.occasionBar.appendChild(btn);
    });

    const isNewYear = state.activeOccasion === 'newyear';
    if (els.categoriesSection) els.categoriesSection.hidden = !isNewYear;
    if (els.filterBar) els.filterBar.hidden = !isNewYear;
    syncCountdownVisibility();
  }

  function setOccasion(occasionId, scrollToGallery) {
    state.activeOccasion = occasionId;
    state.activeCategory = 'all';
    renderOccasionBar();
    renderCategories();
    renderFilterBar();
    renderGallery();

    if (scrollToGallery && occasionId !== 'newyear') {
      const target = document.getElementById('gallery-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderFilterBar() {
    if (!els.filterBar) return;
    els.filterBar.replaceChildren();

    if (state.activeOccasion !== 'newyear') {
      els.filterBar.hidden = true;
      return;
    }
    els.filterBar.hidden = false;

    const nyTotal = data.getTemplatesByOccasion ? data.getTemplatesByOccasion('newyear').length : 24;
    const items = [{ id: 'all', name: 'All (' + nyTotal + ')' }].concat(
      data.CATEGORIES.map((c) => ({ id: c.id, name: c.name }))
    );

    items.forEach((item) => {
      const pill = el('button', 'filter-pill' + (state.activeCategory === item.id ? ' is-active' : ''), item.name);
      pill.type = 'button';
      pill.setAttribute('aria-pressed', String(state.activeCategory === item.id));
      pill.addEventListener('click', () => setCategory(item.id, false));
      els.filterBar.appendChild(pill);
    });
  }

  function renderGallery() {
    if (!els.galleryGrid) return;
    els.galleryGrid.replaceChildren();

    let list;
    if (state.activeOccasion === 'newyear') {
      const nyAll = data.getTemplatesByOccasion ? data.getTemplatesByOccasion('newyear') : data.TEMPLATES;
      list = state.activeCategory === 'all'
        ? nyAll
        : nyAll.filter((t) => t.category === state.activeCategory);
    } else {
      list = data.getTemplatesByOccasion ? data.getTemplatesByOccasion(state.activeOccasion) : [];
    }

    if (els.galleryKicker) {
      const activeOcc = data.getOccasionById ? data.getOccasionById(state.activeOccasion) : null;
      els.galleryKicker.textContent = activeOcc
        ? list.length + ' ' + activeOcc.name + ' Designs'
        : list.length + ' Handcrafted Designs';
    }

    if (els.galleryCount) {
      if (state.activeOccasion === 'newyear') {
        const activeCat = data.getCategoryById(state.activeCategory);
        els.galleryCount.textContent = activeCat
          ? activeCat.name + ' — ' + list.length + ' ready designs'
          : 'New Year 2027 — ' + list.length + ' designs across 6 categories';
      } else {
        const activeOcc = data.getOccasionById ? data.getOccasionById(state.activeOccasion) : null;
        els.galleryCount.textContent = activeOcc
          ? activeOcc.subtitle
          : list.length + ' ready designs';
      }
    }

    list.forEach((tpl) => {
      const item = el('article', 'tpl-item');
      const trigger = el('button', 'tpl-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-label', 'Preview ' + tpl.name + ' template');

      const card = buildWishCard(tpl, {
        sizeClass: 'is-thumb',
        toName: tpl.sample.to,
        fromName: tpl.sample.from
      });
      trigger.appendChild(card);
      trigger.addEventListener('click', () => openPreview(tpl.id));

      const meta = el('div', 'tpl-meta');
      const name = el('span', 'tpl-name', tpl.name);
      const useBtn = el('button', 'tpl-use-chip', 'Use');
      useBtn.type = 'button';
      useBtn.setAttribute('aria-label', 'Customize ' + tpl.name);
      useBtn.addEventListener('click', () => openEditor(tpl.id));

      meta.appendChild(name);
      meta.appendChild(useBtn);

      item.appendChild(trigger);
      item.appendChild(meta);
      els.galleryGrid.appendChild(item);
      requestAnimationFrame(() => fitCardText(card));
    });
  }

  function setCategory(catId, scrollToGallery) {
    state.activeCategory = catId;
    renderCategories();
    renderFilterBar();
    renderGallery();

    if (scrollToGallery) {
      const target = document.getElementById('gallery-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ==================== PREVIEW MODAL ==================== */
  function renderPreviewCard() {
    const tpl = data.getTemplateById(state.previewTemplateId);
    if (!tpl || !els.modalCardWrap) return;

    const cat = data.getCategoryById(tpl.category);
    const occ = data.getOccasionForTemplate ? data.getOccasionForTemplate(tpl) : null;
    const catLabel = cat ? cat.name : (occ ? occ.name : '');
    if (els.modalTitle) els.modalTitle.textContent = tpl.name;
    if (els.modalCat) els.modalCat.textContent = (catLabel ? catLabel + ' • ' : '') + 'Template ' + tpl.id;
    if (els.modalLangToggle) {
      els.modalLangToggle.textContent = state.previewHindiSample ? 'Show English Names' : 'Test Hindi Names (हिन्दी)';
    }

    const card = buildWishCard(tpl, {
      sizeClass: 'is-full',
      toName: state.previewHindiSample ? tpl.sample.hiTo : tpl.sample.to,
      fromName: state.previewHindiSample ? tpl.sample.hiFrom : tpl.sample.from
    });
    els.modalCardWrap.replaceChildren(card);
    requestAnimationFrame(() => fitCardText(card));
  }

  function openPreview(templateId) {
    state.previewTemplateId = templateId;
    state.previewHindiSample = false;
    renderPreviewCard();

    if (els.modalBackdrop) {
      els.modalBackdrop.classList.add('is-open');
      els.modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closePreview() {
    if (els.modalBackdrop) {
      els.modalBackdrop.classList.remove('is-open');
      els.modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  /* ==================== STEP 2: EDITOR ==================== */
  function saveDraft() {
    try {
      const draft = {
        templateId: state.editor.templateId,
        to: state.editor.to,
        from: state.editor.from,
        style: state.editor.style,
        coupon: state.editor.coupon,
        question: state.editor.question,
        custom: state.editor.custom
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (_) {}
  }

  function loadDraftForTemplate(templateId) {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return;
      if (typeof saved.to === 'string') state.editor.to = saved.to.slice(0, data.LIMIT.name);
      if (typeof saved.from === 'string') state.editor.from = saved.from.slice(0, data.LIMIT.name);
      state.editor.style = saved.style === 'giftbox' ? 'giftbox' : (saved.style === 'scratch' ? 'scratch' : 'envelope');
      state.editor.coupon = typeof saved.coupon === 'string' ? saved.coupon.slice(0, 60) : '';
      state.editor.question = typeof saved.question === 'string' ? saved.question.slice(0, 70) : '';
      if (saved.templateId === templateId && saved.custom) {
        state.editor.custom = {
          title: typeof saved.custom.title === 'string' ? saved.custom.title.slice(0, data.LIMIT.title) : null,
          message: typeof saved.custom.message === 'string' ? saved.custom.message.slice(0, data.LIMIT.message) : null,
          ending: typeof saved.custom.ending === 'string' ? saved.custom.ending.slice(0, data.LIMIT.ending) : null
        };
      } else {
        state.editor.custom = { title: null, message: null, ending: null };
      }
    } catch (_) {}
  }

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (_) {}
    state.editor.to = '';
    state.editor.from = '';
    state.editor.style = 'envelope';
    state.editor.coupon = '';
    state.editor.question = '';
    state.editor.custom = { title: null, message: null, ending: null };
    state.editor.openBlocks = { title: false, message: false, ending: false };
    syncEditorUI();
  }

  function getResolvedEditorTexts() {
    const tpl = data.getTemplateById(state.editor.templateId);
    const toDisplay = state.editor.to.trim() || tpl.sample.to;
    const fromDisplay = state.editor.from.trim() || tpl.sample.from;

    const title = state.editor.custom.title !== null
      ? state.editor.custom.title
      : data.formatTemplateText(tpl.title, toDisplay, fromDisplay);
    const message = state.editor.custom.message !== null
      ? state.editor.custom.message
      : data.formatTemplateText(tpl.message, toDisplay, fromDisplay);
    const ending = state.editor.custom.ending !== null
      ? state.editor.custom.ending
      : data.formatTemplateText(tpl.ending, toDisplay, fromDisplay);

    return { tpl, title, message, ending };
  }

  function renderEditorLiveCard() {
    const { tpl, title, message, ending } = getResolvedEditorTexts();
    if (!tpl || !els.editorCardSlot) return;

    const card = buildWishCard(tpl, {
      sizeClass: 'is-editor',
      title: title,
      message: message,
      ending: ending,
      coupon: state.editor.coupon.trim()
    });

    els.editorCardSlot.replaceChildren(card);
    requestAnimationFrame(() => fitCardText(card));
  }

  function syncEditorUI() {
    const { tpl, title, message, ending } = getResolvedEditorTexts();
    if (!tpl) return;

    if (els.editorTplBadge) els.editorTplBadge.textContent = tpl.id;
    if (els.editorTplName) els.editorTplName.textContent = tpl.name;

    if (els.inputTo && els.inputTo.value !== state.editor.to) els.inputTo.value = state.editor.to;
    if (els.inputFrom && els.inputFrom.value !== state.editor.from) els.inputFrom.value = state.editor.from;

    if (els.countTo) els.countTo.textContent = state.editor.to.length + ' / ' + data.LIMIT.name;
    if (els.countFrom) els.countFrom.textContent = state.editor.from.length + ' / ' + data.LIMIT.name;

    if (els.previewTextTitle) els.previewTextTitle.textContent = title;
    if (els.previewTextMessage) els.previewTextMessage.textContent = message;
    if (els.previewTextEnding) els.previewTextEnding.textContent = ending;

    if (els.inputTitle && document.activeElement !== els.inputTitle) els.inputTitle.value = title;
    if (els.inputMessage && document.activeElement !== els.inputMessage) els.inputMessage.value = message;
    if (els.inputEnding && document.activeElement !== els.inputEnding) els.inputEnding.value = ending;

    if (els.countTitle) els.countTitle.textContent = title.length + ' / ' + data.LIMIT.title;
    if (els.countMessage) els.countMessage.textContent = message.length + ' / ' + data.LIMIT.message;
    if (els.countEnding) els.countEnding.textContent = ending.length + ' / ' + data.LIMIT.ending;

    if (els.inputCoupon && document.activeElement !== els.inputCoupon) els.inputCoupon.value = state.editor.coupon;
    if (els.countCoupon) els.countCoupon.textContent = state.editor.coupon.length + ' / 60';
    if (els.inputQuestion && document.activeElement !== els.inputQuestion) els.inputQuestion.value = state.editor.question;
    if (els.countQuestion) els.countQuestion.textContent = state.editor.question.length + ' / 70';

    const wraps = {
      title: els.editWrapTitle,
      message: els.editWrapMessage,
      ending: els.editWrapEnding
    };
    ['title', 'message', 'ending'].forEach((key) => {
      const isOpen = Boolean(state.editor.openBlocks[key]);
      if (wraps[key]) wraps[key].hidden = !isOpen;
      const btn = document.querySelector('[data-edit-toggle="' + key + '"]');
      if (btn) btn.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('[data-style-choice]').forEach((btn) => {
      const active = btn.getAttribute('data-style-choice') === state.editor.style;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (els.quickRewriteRow && data.getQuickRewrites) {
      const presets = data.getQuickRewrites(tpl.category);
      els.quickRewriteRow.replaceChildren();
      presets.forEach((preset) => {
        const chip = el('button', 'rewrite-chip', preset.label);
        chip.type = 'button';
        chip.classList.toggle('is-active', state.editor.custom.message === preset.text);
        chip.addEventListener('click', () => {
          state.editor.custom.message = preset.text.slice(0, data.LIMIT.message);
          saveDraft();
          syncEditorUI();
        });
        els.quickRewriteRow.appendChild(chip);
      });
    }

    if (els.editorError) els.editorError.textContent = '';
    renderEditorLiveCard();
  }

  function openEditor(templateId) {
    closePreview();
    state.editor.templateId = templateId;
    state.editor.openBlocks = { title: false, message: false, ending: false };
    loadDraftForTemplate(templateId);
    syncEditorUI();
    showView('editor');
  }

  function restoreOriginalTexts() {
    state.editor.custom = { title: null, message: null, ending: null };
    saveDraft();
    syncEditorUI();
  }

  /* ==================== STEP 3: GENERATE & RESULT ==================== */
  async function handleGenerate() {
    const to = state.editor.to.trim();
    const from = state.editor.from.trim();

    if (!to) {
      if (els.editorError) {
        els.editorError.textContent = 'Please enter who this wish is for before generating.';
      }
      if (els.inputTo) els.inputTo.focus();
      return;
    }

    if (!codec || !qrMod) {
      if (els.editorError) els.editorError.textContent = 'Generator modules are still loading. Please try again.';
      return;
    }

    const tpl = data.getTemplateById(state.editor.templateId);
    if (els.btnGenerate) {
      els.btnGenerate.disabled = true;
      els.btnGenerate.textContent = 'Sealing Your Envelope...';
    }

    try {
      const encoded = await codec.encode({
        templateId: tpl.id,
        to: to,
        from: from,
        title: state.editor.custom.title,
        message: state.editor.custom.message,
        ending: state.editor.custom.ending,
        style: state.editor.style,
        coupon: state.editor.coupon.trim(),
        question: state.editor.question.trim()
      });

      const shareUrl = codec.buildShareUrl(encoded.token);
      const rendered = await qrMod.renderCardCanvas({
        template: tpl,
        to: to,
        from: from,
        url: shareUrl
      });

      const occ = data.getOccasionForTemplate ? data.getOccasionForTemplate(tpl) : null;
      state.result = {
        url: shareUrl,
        canvas: rendered.canvas,
        to: to,
        from: from,
        occasion: occ,
        denseWarning: encoded.denseWarning
      };

      if (els.resultHeading) els.resultHeading.textContent = 'Wish for ' + to + ' is Sealed!';
      if (els.qrDensityWarning) els.qrDensityWarning.hidden = !encoded.denseWarning;
      if (els.resultLinkInput) els.resultLinkInput.value = shareUrl;
      if (els.btnWhatsApp) els.btnWhatsApp.href = qrMod.buildWhatsAppUrl(shareUrl, occ);
      if (els.btnTestReceiver) els.btnTestReceiver.href = shareUrl;
      if (els.qrPreviewImg) els.qrPreviewImg.src = rendered.canvas.toDataURL('image/png');
      if (els.resultStatus) els.resultStatus.textContent = '';

      showView('result');
      if (window.WishBoxEffects && window.WishBoxEffects.celebrate) {
        window.WishBoxEffects.celebrate({
          mode: 'light',
          effectMode: occ ? occ.effectMode : 'fireworks'
        });
      }
    } catch (err) {
      if (els.editorError) {
        els.editorError.textContent = 'Could not generate QR card. Try shortening custom text slightly.';
      }
    } finally {
      if (els.btnGenerate) {
        els.btnGenerate.disabled = false;
        els.btnGenerate.textContent = 'Generate Wish Link & QR Card';
      }
    }
  }

  async function copyShareLink() {
    if (!state.result.url) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(state.result.url);
      } else if (els.resultLinkInput) {
        els.resultLinkInput.select();
        document.execCommand('copy');
      }
      if (els.resultStatus) els.resultStatus.textContent = 'Link copied! Paste it anywhere to share.';
    } catch (_) {
      if (els.resultStatus) els.resultStatus.textContent = 'Select and copy the link above.';
    }
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    if (els.brandHomeLink) {
      els.brandHomeLink.addEventListener('click', (e) => {
        if (state.view !== 'browse') {
          e.preventDefault();
          showView('browse');
        }
      });
    }

    if (els.headerBrowseBtn) {
      els.headerBrowseBtn.addEventListener('click', () => {
        showView('browse');
        const target = document.getElementById('gallery-section');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (els.heroStartBtn) {
      els.heroStartBtn.addEventListener('click', () => {
        const target = document.getElementById('categories-section');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (els.modalClose) els.modalClose.addEventListener('click', closePreview);
    if (els.modalBackdrop) {
      els.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === els.modalBackdrop) closePreview();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.modalBackdrop && els.modalBackdrop.classList.contains('is-open')) {
        closePreview();
      }
    });

    if (els.modalLangToggle) {
      els.modalLangToggle.addEventListener('click', () => {
        state.previewHindiSample = !state.previewHindiSample;
        renderPreviewCard();
      });
    }

    if (els.modalCustomizeBtn) {
      els.modalCustomizeBtn.addEventListener('click', () => {
        if (state.previewTemplateId) openEditor(state.previewTemplateId);
      });
    }

    // Editor navigation & inputs
    if (els.editorBackBtn) els.editorBackBtn.addEventListener('click', () => showView('browse'));
    if (els.btnClearDraft) els.btnClearDraft.addEventListener('click', clearDraft);
    if (els.btnRestoreOriginal) els.btnRestoreOriginal.addEventListener('click', restoreOriginalTexts);

    document.querySelectorAll('[data-style-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-style-choice');
        state.editor.style = choice === 'giftbox' ? 'giftbox' : (choice === 'scratch' ? 'scratch' : 'envelope');
        saveDraft();
        syncEditorUI();
      });
    });

    if (els.inputTo) {
      els.inputTo.addEventListener('input', (e) => {
        state.editor.to = e.target.value.slice(0, data.LIMIT.name);
        saveDraft();
        syncEditorUI();
      });
    }

    if (els.inputFrom) {
      els.inputFrom.addEventListener('input', (e) => {
        state.editor.from = e.target.value.slice(0, data.LIMIT.name);
        saveDraft();
        syncEditorUI();
      });
    }

    document.querySelectorAll('[data-edit-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-edit-toggle');
        if (!key) return;
        state.editor.openBlocks[key] = !state.editor.openBlocks[key];
        syncEditorUI();
        if (state.editor.openBlocks[key]) {
          const field = document.getElementById('input-' + key);
          if (field) field.focus();
        }
      });
    });

    if (els.inputTitle) {
      els.inputTitle.addEventListener('input', (e) => {
        state.editor.custom.title = e.target.value.slice(0, data.LIMIT.title);
        saveDraft();
        syncEditorUI();
      });
    }

    if (els.inputMessage) {
      els.inputMessage.addEventListener('input', (e) => {
        state.editor.custom.message = e.target.value.slice(0, data.LIMIT.message);
        saveDraft();
        syncEditorUI();
      });
    }

    if (els.inputEnding) {
      els.inputEnding.addEventListener('input', (e) => {
        state.editor.custom.ending = e.target.value.slice(0, data.LIMIT.ending);
        saveDraft();
        syncEditorUI();
      });
    }

    if (els.inputCoupon) {
      els.inputCoupon.addEventListener('input', (e) => {
        state.editor.coupon = e.target.value.slice(0, 60);
        saveDraft();
        syncEditorUI();
      });
    }

    if (els.inputQuestion) {
      els.inputQuestion.addEventListener('input', (e) => {
        state.editor.question = e.target.value.slice(0, 70);
        saveDraft();
        syncEditorUI();
      });
    }

    document.querySelectorAll('[data-coupon-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editor.coupon = (btn.getAttribute('data-coupon-preset') || '').slice(0, 60);
        saveDraft();
        syncEditorUI();
      });
    });

    document.querySelectorAll('[data-question-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editor.question = (btn.getAttribute('data-question-preset') || '').slice(0, 70);
        saveDraft();
        syncEditorUI();
      });
    });

    if (els.btnGenerate) els.btnGenerate.addEventListener('click', handleGenerate);

    // Result actions
    if (els.resultEditBtn) els.resultEditBtn.addEventListener('click', () => showView('editor'));
    if (els.resultNewBtn) els.resultNewBtn.addEventListener('click', () => showView('browse'));
    if (els.btnCopyLink) els.btnCopyLink.addEventListener('click', copyShareLink);

    if (els.btnDownloadQR) {
      els.btnDownloadQR.addEventListener('click', async () => {
        if (!state.result.canvas || !qrMod) return;
        const occId = state.result.occasion ? state.result.occasion.id : 'newyear';
        await qrMod.downloadCard(state.result.canvas, state.result.to, occId);
        if (els.resultStatus) els.resultStatus.textContent = 'QR Card PNG downloaded!';
      });
    }

    if (els.btnShareQR) {
      els.btnShareQR.addEventListener('click', async () => {
        if (!state.result.canvas || !qrMod) return;
        const outcome = await qrMod.shareCard(state.result.canvas, state.result.to, state.result.url, state.result.occasion);
        if (els.resultStatus) {
          if (outcome === 'shared_file') els.resultStatus.textContent = 'QR Card shared!';
          else if (outcome === 'shared_url') els.resultStatus.textContent = 'Wish link shared!';
          else if (outcome === 'downloaded_fallback') els.resultStatus.textContent = 'QR Card downloaded — ready to share!';
        }
      });
    }
  }

  renderOccasionBar();
  renderCategories();
  renderFilterBar();
  renderGallery();
  bindEvents();

  function syncCountdownVisibility() {
    if (!els.countdownStrip) return;
    const expired = Date.now() >= COUNTDOWN_HIDE_AFTER_MS;
    const isNewYear = state.activeOccasion === 'newyear';
    els.countdownStrip.hidden = expired || !isNewYear;
  }

  function startCountdown() {
    syncCountdownVisibility();
    if (!els.cdClock || !els.cdLiveMsg) return;
    const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

    const tick = () => {
      const now = Date.now();
      if (now >= COUNTDOWN_HIDE_AFTER_MS) {
        syncCountdownVisibility();
        return false;
      }
      const diff = COUNTDOWN_TARGET_MS - now;
      if (diff <= 0) {
        els.cdClock.hidden = true;
        els.cdLiveMsg.hidden = false;
        syncCountdownVisibility();
        return true;
      }
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hrs = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      if (els.cdDays) els.cdDays.textContent = pad2(days);
      if (els.cdHours) els.cdHours.textContent = pad2(hrs);
      if (els.cdMins) els.cdMins.textContent = pad2(mins);
      if (els.cdSecs) els.cdSecs.textContent = pad2(secs);
      return true;
    };

    if (tick()) {
      const timerId = setInterval(() => {
        if (!tick()) clearInterval(timerId);
      }, 1000);
    }
  }

  startCountdown();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
})();
