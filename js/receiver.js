/* WishBox — Receiver View Controller (Step 4 Complete)
 * Decodes #d=... client-side, drives 3D wax-seal envelope opening,
 * triggers confetti/fireworks/chime, and renders text strictly via textContent.
 */
(function () {
  'use strict';

  const codec = window.WishBoxCodec;
  const envelope = window.WishBoxEnvelope;
  const effects = window.WishBoxEffects;

  const sealedView = document.getElementById('receiver-sealed');
  const cardView = document.getElementById('receiver-card-view');
  const errorView = document.getElementById('receiver-error');
  const sealedForEl = document.getElementById('sealed-for');
  const envStageEl = document.getElementById('env-3d-stage');
  const envPeekTitleEl = document.getElementById('env-peek-title');
  const openEnvBtn = document.getElementById('open-envelope-btn');
  const replayBtn = document.getElementById('replay-btn');
  const muteBtn = document.getElementById('mute-toggle-btn');
  const cardSlot = document.getElementById('receiver-card-slot');

  let currentWish = null;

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
    const scales = [1, 0.92, 0.84, 0.76, 0.68];
    for (let i = 0; i < scales.length; i++) {
      cardEl.style.setProperty('--card-scale', String(scales[i]));
      if (cardEl.scrollHeight <= cardEl.clientHeight + 2) break;
    }
  }

  function syncMuteButton() {
    if (!muteBtn || !effects) return;
    const muted = effects.getMuted();
    muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
    muteBtn.setAttribute('aria-pressed', String(muted));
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
    if (openEnvBtn) openEnvBtn.disabled = true;

    const finishReveal = () => {
      renderWishCard(currentWish);
      showOnly(cardView);
      if (effects && effects.celebrate) {
        effects.celebrate({ mode: 'full' });
      }
      if (openEnvBtn) openEnvBtn.disabled = false;
    };

    if (envelope && envelope.open) {
      envelope.open(envStageEl, finishReveal);
    } else {
      finishReveal();
    }
  }

  function handleReplay() {
    if (!currentWish) return;
    if (effects && effects.stop) effects.stop();
    if (envelope && envelope.reset) envelope.reset(envStageEl);
    if (openEnvBtn) openEnvBtn.disabled = false;
    showOnly(sealedView);
  }

  async function initReceiver() {
    if (effects && effects.stop) effects.stop();
    if (envelope && envelope.reset) envelope.reset(envStageEl);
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
    if (sealedForEl) {
      sealedForEl.textContent = 'For ' + currentWish.to;
    }
    if (envPeekTitleEl) {
      envPeekTitleEl.textContent = currentWish.title;
    }
    showOnly(sealedView);
  }

  if (openEnvBtn) openEnvBtn.addEventListener('click', handleOpenEnvelope);
  if (replayBtn) replayBtn.addEventListener('click', handleReplay);
  if (muteBtn && effects) {
    muteBtn.addEventListener('click', () => {
      effects.toggleMute();
      syncMuteButton();
    });
  }
  window.addEventListener('hashchange', initReceiver);

  // Register PWA Service Worker on https / localhost
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  initReceiver();
})();
