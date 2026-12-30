/* WishBox — Receiver View Controller (v5)
 * Decodes #d=... client-side, drives 3D wax-seal envelope or royal gift box opening,
 * triggers haptic + confetti/fireworks/chime, renders text strictly via textContent,
 * and allows 1-tap Save Card (PNG) download.
 */
(function () {
  'use strict';

  const codec = window.WishBoxCodec;
  const envelope = window.WishBoxEnvelope;
  const effects = window.WishBoxEffects;
  const qrCard = window.WishBoxQR;

  const sealedView = document.getElementById('receiver-sealed');
  const cardView = document.getElementById('receiver-card-view');
  const errorView = document.getElementById('receiver-error');
  const sealedForEl = document.getElementById('sealed-for');
  const sealedSubEl = document.getElementById('sealed-sub');
  const envStageEl = document.getElementById('env-3d-stage');
  const giftStageEl = document.getElementById('gift-3d-stage');
  const envPeekTitleEl = document.getElementById('env-peek-title');
  const giftPeekTitleEl = document.getElementById('gift-peek-title');
  const openCtaLabel = document.getElementById('open-cta-label');
  const openEnvBtn = document.getElementById('open-envelope-btn');
  const saveCardBtn = document.getElementById('save-card-btn');
  const replayBtn = document.getElementById('replay-btn');
  const muteBtn = document.getElementById('mute-toggle-btn');
  const cardSlot = document.getElementById('receiver-card-slot');

  let currentWish = null;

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
    inner.appendChild(botLine);
    card.appendChild(inner);

    cardSlot.replaceChildren(card);
    requestAnimationFrame(() => fitCardText(card));
  }

  function handleOpenEnvelope() {
    if (!currentWish) return;
    const stage = activeStageEl();

    const finishReveal = () => {
      renderWishCard(currentWish);
      showOnly(cardView);
      if (effects && effects.celebrate) {
        effects.celebrate({ mode: 'full' });
      }
      if (openEnvBtn) {
        openEnvBtn.classList.remove('is-opening');
        openEnvBtn.disabled = false;
      }
    };

    if (envelope && envelope.open) {
      envelope.open(stage, finishReveal, openEnvBtn);
    } else {
      finishReveal();
    }
  }

  function handleReplay() {
    if (!currentWish) return;
    if (effects && effects.stop) effects.stop();
    if (envelope && envelope.reset) {
      envelope.reset(envStageEl, openEnvBtn);
      envelope.reset(giftStageEl, openEnvBtn);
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

    if (sealedForEl) sealedForEl.textContent = 'For ' + currentWish.to;
    if (sealedSubEl) {
      sealedSubEl.textContent = isGift
        ? 'Someone wrapped a royal New Year gift for you.'
        : 'Someone sealed a special New Year wish for you.';
    }
    if (envPeekTitleEl) envPeekTitleEl.textContent = currentWish.title;
    if (giftPeekTitleEl) giftPeekTitleEl.textContent = currentWish.title;
    if (envStageEl) envStageEl.hidden = isGift;
    if (giftStageEl) giftStageEl.hidden = !isGift;
    if (openCtaLabel) {
      openCtaLabel.textContent = isGift ? 'Tap to Open Gift Box' : 'Tap to Break Seal & Open';
    }

    showOnly(sealedView);
  }

  if (openEnvBtn) openEnvBtn.addEventListener('click', handleOpenEnvelope);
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
