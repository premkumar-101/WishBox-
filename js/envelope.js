/* WishBox — 3D Luxury Envelope Opening Controller (Step 4)
 * Coordinates 4-beat wax-seal break -> 3D flap rotate -> card rise -> full reveal.
 * Respects prefers-reduced-motion and cleans up timers cleanly on Replay.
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

  function reset(stageEl) {
    clearTimers();
    if (!stageEl) return;
    stageEl.classList.remove('step-seal', 'step-flap', 'step-rise', 'step-done');
  }

  function open(stageEl, onComplete) {
    if (running) return;
    running = true;

    if (global.WishBoxEffects && global.WishBoxEffects.playChime) {
      global.WishBoxEffects.playChime();
    }

    if (!stageEl || prefersReducedMotion()) {
      const t = setTimeout(() => {
        running = false;
        if (typeof onComplete === 'function') onComplete();
      }, 90);
      timers.push(t);
      return;
    }

    // Beat 1: Break wax seal + golden burst
    stageEl.classList.add('step-seal');

    // Beat 2: Unfold 3D top flap
    timers.push(setTimeout(() => {
      stageEl.classList.add('step-flap');
    }, 220));

    // Beat 3: Card rises gracefully out of pocket with warm inner glow
    timers.push(setTimeout(() => {
      stageEl.classList.add('step-rise');
    }, 520));

    // Beat 4: Fade envelope stage and reveal full wish card + confetti/fireworks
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
