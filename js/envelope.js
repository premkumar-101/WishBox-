/* WishBox — 3D Luxury Envelope & Royal Gift Box Controller (v5)
 * Coordinates 4-beat opening sequence -> haptic pulse -> chime -> card rise -> full reveal.
 * Hides the tap CTA immediately on click and cleans up cleanly on Replay.
 */
(function (global) {
  'use strict';

  let timers = [];
  let running = false;

  function prefersReducedMotion() {
    return Boolean(
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    running = false;
  }

  function reset(stageEl, btnEl) {
    clearTimers();
    if (btnEl) {
      btnEl.classList.remove('is-opening');
      btnEl.disabled = false;
    }
    if (!stageEl) return;
    stageEl.classList.remove('step-seal', 'step-flap', 'step-rise', 'step-done');
  }

  function open(stageEl, onComplete, btnEl) {
    if (running) return;
    running = true;

    if (btnEl) {
      btnEl.classList.add('is-opening');
      btnEl.disabled = true;
    }

    if (global.WishBoxEffects) {
      if (global.WishBoxEffects.haptic) global.WishBoxEffects.haptic([28, 36, 22]);
      if (global.WishBoxEffects.playChime) global.WishBoxEffects.playChime();
    }

    if (!stageEl || prefersReducedMotion()) {
      const t = setTimeout(() => {
        running = false;
        if (typeof onComplete === 'function') onComplete();
      }, 90);
      timers.push(t);
      return;
    }

    // Beat 1: Break wax seal / Lift gift box bow & glow
    stageEl.classList.add('step-seal');

    // Beat 2: Unfold 3D top flap / Lift gift box lid upward
    timers.push(setTimeout(() => {
      stageEl.classList.add('step-flap');
    }, 220));

    // Beat 3: Card rises gracefully from behind pocket / inside gift box
    timers.push(setTimeout(() => {
      stageEl.classList.add('step-rise');
    }, 520));

    // Beat 4: Fade stage and reveal full wish card + confetti/fireworks
    timers.push(setTimeout(() => {
      stageEl.classList.add('step-done');
    }, 980));

    timers.push(setTimeout(() => {
      running = false;
      if (typeof onComplete === 'function') onComplete();
    }, 1220));
  }

  global.WishBoxEnvelope = Object.freeze({
    ready: true,
    open,
    reset
  });
})(window);
