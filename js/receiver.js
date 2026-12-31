/* WishBox — Receiver View Controller (v5)
 * Decodes #d=... client-side, drives 3D wax-seal envelope or royal gift box opening,
 * triggers haptic + confetti/fireworks/chime, renders text strictly via textContent,
 * and allows 1-tap Save Card (PNG) download.
 */
(function () {
  'use strict';

  const data = window.WishBoxData;
  const codec = window.WishBoxCodec;
  const envelope = window.WishBoxEnvelope;
  const effects = window.WishBoxEffects;
  const qrCard = window.WishBoxQR;

  const sealedView = document.getElementById('receiver-sealed');
  const cardView = document.getElementById('receiver-card-view');
  const errorView = document.getElementById('receiver-error');
  const brandBadgeEl = document.getElementById('receiver-brand-badge');
  const sealedEyebrowEl = document.getElementById('sealed-eyebrow');
  const sealedForEl = document.getElementById('sealed-for');
  const sealedSubEl = document.getElementById('sealed-sub');
  const envStageEl = document.getElementById('env-3d-stage');
  const giftStageEl = document.getElementById('gift-3d-stage');
  const envPeekKickerEl = document.getElementById('env-peek-kicker');
  const giftPeekKickerEl = document.getElementById('gift-peek-kicker');
  const envPeekTitleEl = document.getElementById('env-peek-title');
  const giftPeekTitleEl = document.getElementById('gift-peek-title');
  const openCtaLabel = document.getElementById('open-cta-label');
  const openEnvBtn = document.getElementById('open-envelope-btn');
  const scratchStageEl = document.getElementById('scratch-stage');
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchUnderKicker = document.getElementById('scratch-under-kicker');
  const scratchUnderTitle = document.getElementById('scratch-under-title');
  const scratchProgressText = document.getElementById('scratch-progress-text');
  const scratchRevealBtn = document.getElementById('scratch-reveal-btn');
  const questionBoxEl = document.getElementById('receiver-question-box');
  const questionTextEl = document.getElementById('receiver-question-text');
  const questionBtnArea = document.getElementById('question-btn-area');
  const questionYesBtn = document.getElementById('question-yes-btn');
  const questionNoBtn = document.getElementById('question-no-btn');
  const questionAnswerMsg = document.getElementById('question-answer-msg');
  const saveCardBtn = document.getElementById('save-card-btn');
  const replayBtn = document.getElementById('replay-btn');
  const muteBtn = document.getElementById('mute-toggle-btn');
  const cardSlot = document.getElementById('receiver-card-slot');

  let currentWish = null;
  let scratchState = { drawing: false, revealed: false, cells: null, hitCount: 0, totalCells: 0, hapticFired: false };
  let noDodgeCount = 0;

  function activeStageEl() {
    if (currentWish && currentWish.style === 'giftbox') return giftStageEl;
    return envStageEl;
  }

  function showOnly(target) {
    [sealedView, cardView, errorView].forEach((node) => {
      if (!node) return;
      node.hidden = node !== target;
    });
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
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

  function syncMuteButton() {
    if (!muteBtn || !effects) return;
    const muted = effects.getMuted();
    muteBtn.classList.toggle('is-muted', muted);
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? 'Unmute celebration sound' : 'Mute celebration sound');
  }

  function renderWishCard(wish) {
    if (!cardSlot) return;
    const tpl = wish.template;

    const card = el(
      'div',
      'wish-card is-receiver tone-' + tpl.tone + ' font-' + tpl.fontStyle
    );
    card.style.backgroundImage = 'url("' + tpl.bgImage + '"), ' + tpl.fallbackGradient;
    card.style.color = tpl.textColor;

    const inner = el('div', 'wish-card-inner');

    const topLine = el('span', 'wish-ornament reveal-line reveal-1');
    topLine.style.backgroundColor = tpl.accentColor;

    const titleEl = el('h1', 'wish-title reveal-line reveal-2', wish.title);
    titleEl.style.color = tpl.accentColor;

    const msgEl = el('p', 'wish-message reveal-line reveal-3', wish.message);
    msgEl.style.color = tpl.textColor;

    const endEl = el('p', 'wish-ending reveal-line reveal-4', wish.ending);
    endEl.style.color = tpl.mutedColor;

    const botLine = el('span', 'wish-ornament reveal-line reveal-5');
    botLine.style.backgroundColor = tpl.accentColor;

    inner.appendChild(topLine);
    inner.appendChild(titleEl);
    inner.appendChild(msgEl);
    inner.appendChild(endEl);

    if (wish.coupon) {
      const couponBox = el('div', 'wish-coupon-badge reveal-line reveal-4');
      couponBox.style.borderColor = tpl.accentColor;
      const couponTag = el('span', 'wish-coupon-tag', 'GIFT COUPON');
      couponTag.style.color = tpl.accentColor;
      const couponTxt = el('span', 'wish-coupon-text', wish.coupon);
      couponTxt.style.color = tpl.textColor;
      couponBox.appendChild(couponTag);
      couponBox.appendChild(couponTxt);
      inner.appendChild(couponBox);
    }

    inner.appendChild(botLine);
    card.appendChild(inner);

    cardSlot.replaceChildren(card);
    requestAnimationFrame(() => fitCardText(card));
  }

  function setupQuestionBox(wish) {
    if (!questionBoxEl) return;
    noDodgeCount = 0;
    if (!wish || !wish.question) {
      questionBoxEl.hidden = true;
      return;
    }
    questionBoxEl.hidden = false;
    if (questionTextEl) questionTextEl.textContent = wish.question;
    if (questionBtnArea) questionBtnArea.hidden = false;
    if (questionAnswerMsg) {
      questionAnswerMsg.hidden = true;
      questionAnswerMsg.textContent = '';
    }
    if (questionYesBtn) {
      questionYesBtn.style.transform = '';
      questionYesBtn.textContent = 'Yes!';
    }
    if (questionNoBtn) {
      questionNoBtn.style.transform = '';
      questionNoBtn.textContent = 'No';
    }
  }

  function revealFullWishCard() {
    if (!currentWish) return;
    renderWishCard(currentWish);
    setupQuestionBox(currentWish);
    showOnly(cardView);
    if (effects && effects.celebrate) {
      const occ = (data && data.getOccasionForTemplate) ? data.getOccasionForTemplate(currentWish.template) : null;
      effects.celebrate({ mode: 'full', effectMode: occ ? occ.effectMode : 'fireworks' });
    }
    if (openEnvBtn) {
      openEnvBtn.classList.remove('is-opening');
      openEnvBtn.disabled = false;
    }
  }

  /* --- Golden Foil Scratch Card Engine --- */
  function initScratchCanvas() {
    if (!scratchCanvas) return;
    const ctx = scratchCanvas.getContext('2d');
    if (!ctx) return;

    const w = scratchCanvas.width;
    const h = scratchCanvas.height;
    const cols = 16;
    const rows = 11;
    scratchState = {
      drawing: false,
      revealed: false,
      cols: cols,
      rows: rows,
      cells: new Uint8Array(cols * rows),
      hitCount: 0,
      totalCells: cols * rows,
      hapticFired: false
    };

    scratchCanvas.classList.remove('is-cleared');
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Metallic champagne-gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c89432');
    grad.addColorStop(0.28, '#f5d98e');
    grad.addColorStop(0.55, '#d29e3c');
    grad.addColorStop(0.82, '#fae2a0');
    grad.addColorStop(1, '#b88324');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed foil sheen lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - h * 0.6, h);
      ctx.stroke();
    }

    // Inner foil border
    ctx.strokeStyle = 'rgba(72, 46, 8, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Stamped foil text
    ctx.fillStyle = 'rgba(66, 42, 6, 0.82)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 18px "Playfair Display", Georgia, serif';
    ctx.fillText('SCRATCH GOLD FOIL', w / 2, h / 2 - 10);
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('RUB TO UNSEAL YOUR WISH', w / 2, h / 2 + 16);

    if (scratchProgressText) {
      scratchProgressText.textContent = 'Rub the golden foil with your finger to reveal';
    }
  }

  function completeScratchReveal() {
    if (scratchState.revealed) return;
    scratchState.revealed = true;
    if (scratchCanvas) scratchCanvas.classList.add('is-cleared');
    if (effects && effects.playChime) effects.playChime();
    if (navigator.vibrate) {
      try { navigator.vibrate([18, 35, 24]); } catch (_) {}
    }
    setTimeout(revealFullWishCard, 420);
  }

  function scratchAtPoint(clientX, clientY) {
    if (!scratchCanvas || scratchState.revealed) return;
    const ctx = scratchCanvas.getContext('2d');
    if (!ctx) return;
    const rect = scratchCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = ((clientX - rect.left) / rect.width) * scratchCanvas.width;
    const y = ((clientY - rect.top) / rect.height) * scratchCanvas.height;
    const radius = 26;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (!scratchState.hapticFired) {
      scratchState.hapticFired = true;
      if (navigator.vibrate) {
        try { navigator.vibrate(12); } catch (_) {}
      }
    }

    const cMin = Math.max(0, Math.floor(((x - radius) / scratchCanvas.width) * scratchState.cols));
    const cMax = Math.min(scratchState.cols - 1, Math.floor(((x + radius) / scratchCanvas.width) * scratchState.cols));
    const rMin = Math.max(0, Math.floor(((y - radius) / scratchCanvas.height) * scratchState.rows));
    const rMax = Math.min(scratchState.rows - 1, Math.floor(((y + radius) / scratchCanvas.height) * scratchState.rows));

    for (let r = rMin; r <= rMax; r++) {
      for (let c = cMin; c <= cMax; c++) {
        const idx = r * scratchState.cols + c;
        if (!scratchState.cells[idx]) {
          scratchState.cells[idx] = 1;
          scratchState.hitCount++;
        }
      }
    }

    const ratio = scratchState.hitCount / scratchState.totalCells;
    if (scratchProgressText && ratio < 0.42) {
      const pct = Math.min(99, Math.round((ratio / 0.42) * 100));
      scratchProgressText.textContent = 'Scratching... ' + pct + '%';
    }
    if (ratio >= 0.42) {
      completeScratchReveal();
    }
  }

  function handleOpenEnvelope() {
    if (!currentWish) return;
    const stage = activeStageEl();
    if (envelope && envelope.open) {
      envelope.open(stage, revealFullWishCard, openEnvBtn);
    } else {
      revealFullWishCard();
    }
  }

  function handleReplay() {
    if (!currentWish) return;
    if (effects && effects.stop) effects.stop();
    if (envelope && envelope.reset) {
      envelope.reset(envStageEl, openEnvBtn);
      envelope.reset(giftStageEl, openEnvBtn);
    }
    if (currentWish.style === 'scratch') {
      initScratchCanvas();
    }
    showOnly(sealedView);
  }

  async function handleSaveCard() {
    if (!currentWish || !qrCard || !qrCard.downloadWishCard || !saveCardBtn) return;
    const original = saveCardBtn.textContent;
    saveCardBtn.disabled = true;
    saveCardBtn.textContent = 'Saving...';
    try {
      await qrCard.downloadWishCard(currentWish);
      saveCardBtn.textContent = 'Saved!';
    } catch (_) {
      saveCardBtn.textContent = 'Try Again';
    }
    setTimeout(() => {
      saveCardBtn.textContent = original;
      saveCardBtn.disabled = false;
    }, 1800);
  }

  async function initReceiver() {
    if (effects && effects.stop) effects.stop();
    if (envelope && envelope.reset) {
      envelope.reset(envStageEl, openEnvBtn);
      envelope.reset(giftStageEl, openEnvBtn);
    }
    syncMuteButton();

    if (!codec || !codec.ready) {
      showOnly(errorView);
      return;
    }

    const result = await codec.decode(window.location.hash);
    if (!result.ok || !result.wish) {
      showOnly(errorView);
      return;
    }

    currentWish = result.wish;
    const isGift = currentWish.style === 'giftbox';
    const isScratch = currentWish.style === 'scratch';
    const occ = (data && data.getOccasionForTemplate) ? data.getOccasionForTemplate(currentWish.template) : null;
    const occId = occ ? occ.id : 'newyear';
    const occName = occ ? occ.name : 'New Year 2027';
    const occBadge = occ ? occ.badge : 'NEW YEAR 2027';

    const compactBadgeMap = {
      newyear: '2027',
      birthday: 'BDAY',
      anniversary: 'LOVE',
      congrats: 'WIN',
      loveletters: 'LOVE',
      thankyou: 'WISH',
      festivals: 'FEST'
    };
    const peekKickerMap = {
      newyear: '2027',
      birthday: 'BIRTHDAY',
      anniversary: 'ANNIVERSARY',
      congrats: 'CONGRATS',
      loveletters: 'FOR YOU',
      thankyou: 'THANK YOU',
      festivals: 'FESTIVE'
    };

    if (brandBadgeEl) brandBadgeEl.textContent = compactBadgeMap[occId] || '2027';
    if (sealedEyebrowEl) sealedEyebrowEl.textContent = occBadge;
    if (envPeekKickerEl) envPeekKickerEl.textContent = peekKickerMap[occId] || '2027';
    if (giftPeekKickerEl) giftPeekKickerEl.textContent = peekKickerMap[occId] || '2027';
    document.title = 'For ' + currentWish.to + ' — ' + occBadge + ' | WishBox';

    if (sealedForEl) sealedForEl.textContent = 'For ' + currentWish.to;
    if (sealedSubEl) {
      if (isScratch) {
        sealedSubEl.textContent = occId === 'newyear'
          ? 'Someone hid a golden New Year surprise for you. Scratch to reveal!'
          : 'Someone hid a golden ' + occName + ' surprise for you. Scratch to reveal!';
      } else if (occId === 'newyear') {
        sealedSubEl.textContent = isGift
          ? 'Someone wrapped a royal New Year gift for you.'
          : 'Someone sealed a special New Year wish for you.';
      } else {
        sealedSubEl.textContent = isGift
          ? 'Someone wrapped a special ' + occName + ' gift for you.'
          : 'Someone sealed a special ' + occName + ' wish for you.';
      }
    }
    if (envPeekTitleEl) envPeekTitleEl.textContent = currentWish.title;
    if (giftPeekTitleEl) giftPeekTitleEl.textContent = currentWish.title;
    if (scratchUnderKicker) scratchUnderKicker.textContent = occBadge;
    if (scratchUnderTitle) scratchUnderTitle.textContent = currentWish.title;

    if (openEnvBtn) openEnvBtn.hidden = isScratch;
    if (scratchStageEl) scratchStageEl.hidden = !isScratch;
    if (envStageEl) envStageEl.hidden = isGift || isScratch;
    if (giftStageEl) giftStageEl.hidden = !isGift || isScratch;
    if (openCtaLabel) {
      openCtaLabel.textContent = isGift ? 'Tap to Open Gift Box' : 'Tap to Break Seal & Open';
    }
    if (isScratch) {
      initScratchCanvas();
    }

    showOnly(sealedView);
  }

  if (openEnvBtn) openEnvBtn.addEventListener('click', handleOpenEnvelope);
  if (scratchRevealBtn) scratchRevealBtn.addEventListener('click', completeScratchReveal);

  if (scratchCanvas) {
    scratchCanvas.addEventListener('pointerdown', (e) => {
      if (scratchState.revealed) return;
      scratchState.drawing = true;
      if (scratchCanvas.setPointerCapture) {
        try { scratchCanvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      scratchAtPoint(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener('pointermove', (e) => {
      if (!scratchState.drawing || scratchState.revealed) return;
      scratchAtPoint(e.clientX, e.clientY);
    });
    const endDraw = () => { scratchState.drawing = false; };
    scratchCanvas.addEventListener('pointerup', endDraw);
    scratchCanvas.addEventListener('pointercancel', endDraw);
  }

  if (questionYesBtn) {
    questionYesBtn.addEventListener('click', () => {
      if (questionBtnArea) questionBtnArea.hidden = true;
      if (questionAnswerMsg) {
        questionAnswerMsg.textContent = 'Yay! Screenshot this and send it back!';
        questionAnswerMsg.hidden = false;
      }
      if (effects && effects.playChime) effects.playChime();
      if (effects && effects.celebrate) {
        const occ = (data && data.getOccasionForTemplate && currentWish)
          ? data.getOccasionForTemplate(currentWish.template)
          : null;
        effects.celebrate({ mode: 'full', effectMode: occ ? occ.effectMode : 'confetti' });
      }
      if (navigator.vibrate) {
        try { navigator.vibrate([20, 40, 25]); } catch (_) {}
      }
    });
  }

  if (questionNoBtn) {
    const dodgeLabels = ['Are you sure?', 'Think again!', 'Last chance...'];
    const dodgeOffsets = [
      'translate(38px, -14px)',
      'translate(-46px, 12px)',
      'translate(34px, 14px)'
    ];
    const tryDodge = (e) => {
      if (noDodgeCount < 3) {
        if (e) e.preventDefault();
        questionNoBtn.style.transform = dodgeOffsets[noDodgeCount];
        questionNoBtn.textContent = dodgeLabels[noDodgeCount];
        noDodgeCount++;
        if (questionYesBtn) {
          const scale = 1 + noDodgeCount * 0.06;
          questionYesBtn.style.transform = 'scale(' + scale.toFixed(2) + ')';
        }
        return true;
      }
      return false;
    };
    questionNoBtn.addEventListener('click', (e) => {
      if (tryDodge(e)) return;
      if (questionBtnArea) questionBtnArea.hidden = true;
      if (questionAnswerMsg) {
        questionAnswerMsg.textContent = 'Haha, fair enough! Still sending you the best vibes.';
        questionAnswerMsg.hidden = false;
      }
    });
  }

  if (replayBtn) replayBtn.addEventListener('click', handleReplay);
  if (saveCardBtn) saveCardBtn.addEventListener('click', handleSaveCard);
  if (muteBtn && effects) {
    muteBtn.addEventListener('click', () => {
      effects.toggleMute();
      syncMuteButton();
    });
  }
  window.addEventListener('hashchange', initReceiver);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  initReceiver();
})();
