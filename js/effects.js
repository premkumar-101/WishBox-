/* WishBox — Canvas Effects & Web Audio Chime Module (Step 4)
 * Device-adaptive confetti, fireworks, floating gold particles, and
 * original tap-triggered Web Audio chime with mute toggle.
 * Respects prefers-reduced-motion and weak-device performance limits.
 */
(function (global) {
  'use strict';

  const MUTE_KEY = 'wishbox_sound_muted';
  const COLORS = ['#f6dfa5', '#d8a94c', '#fff4d6', '#e8a0b2', '#64c89b', '#ffd166'];

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let particles = [];
  let sparks = [];
  let dust = [];
  let fireworkTimers = [];
  let stopTimer = null;
  let audioCtx = null;
  let isMuted = false;

  try {
    isMuted = localStorage.getItem(MUTE_KEY) === '1';
  } catch (_) {}

  function prefersReducedMotion() {
    return Boolean(
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function isLowPowerDevice() {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    return cores <= 4 || mem <= 4 || window.innerWidth < 400;
  }

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.getElementById('fx-canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'fx-canvas';
        canvas.className = 'fx-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
      }
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
    }
    return canvas && ctx;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPowerDevice() ? 1.5 : 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnConfetti(count) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w * 0.5;
    const cy = h * 0.42;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = 3.5 + Math.random() * 7.5;
      particles.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2.5,
        vy: Math.sin(angle) * speed - Math.random() * 3.5,
        size: 5 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: 0.0055 + Math.random() * 0.0045
      });
    }
  }

  function spawnFireworkBurst(xRatio, yRatio) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = w * xRatio;
    const y = h * yRatio;
    const count = isLowPowerDevice() ? 22 : 38;
    const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = 1.6 + Math.random() * 3.8;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.6 + Math.random() * 1.8,
        color: i % 3 === 0 ? '#fff6dc' : baseColor,
        life: 1,
        decay: 0.015 + Math.random() * 0.012
      });
    }
  }

  function spawnGoldDust(count) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      dust.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.45,
        r: 1.2 + Math.random() * 2.2,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function tick() {
    if (!ctx || !canvas) return;
    if (document.hidden) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    // 1. Ambient gold stardust
    for (let i = dust.length - 1; i >= 0; i--) {
      const d = dust[i];
      d.x += d.vx;
      d.y += d.vy;
      d.phase += 0.04;
      if (d.y < -10) d.y = h + 10;
      const twinkle = d.alpha * (0.65 + 0.35 * Math.sin(d.phase));
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = '#f6dfa5';
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Confetti ribbons
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > h + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56);
      ctx.restore();
    }

    // 3. Firework sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.975;
      s.vy *= 0.975;
      s.life -= s.decay;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;

    if (particles.length > 0 || sparks.length > 0 || dust.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    fireworkTimers.forEach((id) => clearTimeout(id));
    fireworkTimers = [];
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    particles = [];
    sparks = [];
    dust = [];
    if (ctx && canvas) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function celebrate(options) {
    if (prefersReducedMotion()) return;
    if (!ensureCanvas()) return;

    const opts = options || {};
    const lowPower = isLowPowerDevice();
    const full = opts.mode !== 'light';

    stop();
    spawnConfetti(full ? (lowPower ? 44 : 88) : (lowPower ? 26 : 48));

    if (full) {
      spawnGoldDust(lowPower ? 14 : 26);
      const bursts = lowPower
        ? [[0.24, 0.22, 320], [0.76, 0.2, 950]]
        : [[0.22, 0.22, 240], [0.78, 0.18, 720], [0.3, 0.16, 1380], [0.72, 0.24, 2050]];

      bursts.forEach(([xr, yr, delay]) => {
        const tid = setTimeout(() => {
          spawnFireworkBurst(xr, yr);
          startLoop();
        }, delay);
        fireworkTimers.push(tid);
      });
    }

    startLoop();

    // Auto-fade dust after 9.5 seconds to protect phone battery
    stopTimer = setTimeout(() => {
      dust = [];
    }, full ? 9500 : 4500);
  }

  /* --- Original Web Audio Celebration Chime (No external files) --- */
  function playChime() {
    if (isMuted) return;
    const AudioCtor = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtor) return;

    try {
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      // Warm champagne-gold music-box arpeggio (C5, E5, G5, B5, C6)
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];

      notes.forEach((freq, idx) => {
        const start = now + idx * 0.095;
        const osc = audioCtx.createOscillator();
        const overtone = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, start);

        const overtoneGain = audioCtx.createGain();
        overtoneGain.gain.setValueAtTime(0.08, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.11, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + 1.0);
        overtone.stop(start + 1.0);
      });
    } catch (_) {}
  }

  function getMuted() {
    return isMuted;
  }

  function toggleMute() {
    isMuted = !isMuted;
    try {
      localStorage.setItem(MUTE_KEY, isMuted ? '1' : '0');
    } catch (_) {}
    return isMuted;
  }

  function haptic(pattern) {
    if (prefersReducedMotion()) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern || [25, 35, 20]);
      }
    } catch (_) {}
  }

  global.WishBoxEffects = Object.freeze({
    haptic,
    ready: true,
    celebrate,
    stop,
    playChime,
    getMuted,
    toggleMute
  });
})(window);
