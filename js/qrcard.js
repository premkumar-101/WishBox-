/* WishBox — QR Card Generator & Share Module (Step 3)
 * Renders a 1080x1920 vertical luxury QR card on HTML5 Canvas with
 * high-contrast dark modules on pure white + 4-module quiet zone for reliable scanning.
 */
(function (global) {
  'use strict';

  const CARD_W = 1080;
  const CARD_H = 1920;

  function getOccasionMeta(template) {
    const data = global.WishBoxData;
    if (data && data.getOccasionForTemplate && template) {
      const occ = data.getOccasionForTemplate(template);
      if (occ) return occ;
    }
    return {
      id: 'newyear',
      name: 'New Year 2027',
      badge: 'NEW YEAR 2027',
      qrSubtitle: 'A Sealed New Year Wish For',
      effectMode: 'fireworks'
    };
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawFittedCenteredText(ctx, text, x, y, maxWidth, startSize, minSize, fontFamily, weight) {
    let size = startSize;
    while (size >= minSize) {
      ctx.font = (weight || '700') + ' ' + size + 'px ' + fontFamily;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    ctx.fillText(text, x, y, maxWidth);
  }

  function drawQRMatrix(ctx, qr, boxX, boxY, boxSize) {
    const quietModules = 4;
    const totalModules = qr.size + quietModules * 2;
    const cell = Math.floor(boxSize / totalModules);
    const actualSize = cell * totalModules;
    const offsetX = boxX + Math.floor((boxSize - actualSize) / 2);
    const offsetY = boxY + Math.floor((boxSize - actualSize) / 2);

    // Pure white quiet zone background
    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, boxX, boxY, boxSize, boxSize, 36);
    ctx.fill();

    // High-contrast deep midnight ink for reliable camera scanning
    ctx.fillStyle = '#090e1c';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect(
            offsetX + (c + quietModules) * cell,
            offsetY + (r + quietModules) * cell,
            cell,
            cell
          );
        }
      }
    }
  }

  async function renderCardCanvas(options) {
    const encoder = global.WishBoxQREncoder;
    if (!encoder) throw new Error('QR encoder not loaded');

    const { template, to, from, url } = options;
    const ecLevel = url.length > 340 ? 'L' : 'M';
    const qr = encoder.encode(url, ecLevel);

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }

    const canvas = document.createElement('canvas');
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext('2d');

    // 1. Base background
    const isDark = !template || template.tone !== 'light';
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    if (isDark) {
      bgGrad.addColorStop(0, '#070c18');
      bgGrad.addColorStop(0.5, '#121b33');
      bgGrad.addColorStop(1, '#070b15');
    } else {
      bgGrad.addColorStop(0, '#f8f2e8');
      bgGrad.addColorStop(0.5, '#efe4d4');
      bgGrad.addColorStop(1, '#f4eadc');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // 2. Template artwork cover
    if (template && template.bgImage) {
      const bgImg = await loadImage(template.bgImage);
      if (bgImg) {
        const scale = Math.max(CARD_W / bgImg.width, CARD_H / bgImg.height);
        const dw = bgImg.width * scale;
        const dh = bgImg.height * scale;
        ctx.drawImage(bgImg, (CARD_W - dw) / 2, (CARD_H - dh) / 2, dw, dh);
      }
    }

    // 3. Soft readability veil over center
    const veil = ctx.createRadialGradient(
      CARD_W / 2, CARD_H * 0.5, 120,
      CARD_W / 2, CARD_H * 0.5, CARD_H * 0.62
    );
    if (isDark) {
      veil.addColorStop(0, 'rgba(6, 10, 20, 0.72)');
      veil.addColorStop(1, 'rgba(6, 10, 20, 0.48)');
    } else {
      veil.addColorStop(0, 'rgba(255, 251, 245, 0.84)');
      veil.addColorStop(1, 'rgba(255, 251, 245, 0.52)');
    }
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // 4. Fine champagne-gold double frame
    const accent = (template && template.accentColor) || '#e8c474';
    const primaryInk = isDark ? '#fdf6e7' : '#261e18';
    const mutedInk = isDark ? 'rgba(253, 246, 231, 0.82)' : 'rgba(38, 30, 24, 0.76)';

    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 56, 56, CARD_W - 112, CARD_H - 112, 44);
    ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 74, 74, CARD_W - 148, CARD_H - 148, 34);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 5. Top Eyebrow & Recipient Title
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const occ = getOccasionMeta(template);
    ctx.fillStyle = accent;
    drawFittedCenteredText(
      ctx,
      'WISHBOX  •  ' + occ.badge,
      CARD_W / 2,
      230,
      CARD_W - 180,
      28,
      20,
      '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif',
      '700'
    );

    ctx.fillStyle = mutedInk;
    drawFittedCenteredText(
      ctx,
      occ.qrSubtitle,
      CARD_W / 2,
      325,
      CARD_W - 180,
      38,
      26,
      '"Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif',
      '400'
    );

    ctx.fillStyle = primaryInk;
    drawFittedCenteredText(
      ctx,
      to || 'You',
      CARD_W / 2,
      425,
      CARD_W - 190,
      86,
      46,
      '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
      '700'
    );

    // Subtle divider line
    ctx.fillStyle = accent;
    ctx.fillRect(CARD_W / 2 - 70, 495, 140, 3);

    // 6. Pure White QR Container with soft drop shadow
    const qrBoxSize = 680;
    const qrBoxX = (CARD_W - qrBoxSize) / 2;
    const qrBoxY = 585;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 36);
    ctx.fill();
    ctx.restore();

    drawQRMatrix(ctx, qr, qrBoxX, qrBoxY, qrBoxSize);

    // 7. Scan Prompt & Sender Credit
    ctx.fillStyle = accent;
    drawFittedCenteredText(
      ctx,
      'Scan to Unseal Your Wish',
      CARD_W / 2,
      1375,
      CARD_W - 180,
      48,
      32,
      '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
      '700'
    );

    ctx.fillStyle = mutedInk;
    ctx.font = '400 32px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText('Point your phone camera at the QR code', CARD_W / 2, 1445);

    if (from) {
      ctx.fillStyle = primaryInk;
      drawFittedCenteredText(
        ctx,
        'From ' + from,
        CARD_W / 2,
        1585,
        CARD_W - 200,
        44,
        28,
        '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
        '700'
      );
    }

    ctx.fillStyle = mutedInk;
    ctx.globalAlpha = 0.72;
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Powered by Rudra', CARD_W / 2, 1775);
    ctx.globalAlpha = 1;

    return {
      canvas: canvas,
      qrVersion: qr.version,
      ecLevel: ecLevel
    };
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas export failed'));
      }, 'image/png');
    });
  }

  function safeFilename(name, occasionId) {
    const cleaned = String(name || 'Wish')
      .replace(/[^A-Za-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 24);
    const tagMap = {
      newyear: '2027',
      birthday: 'Birthday',
      anniversary: 'Anniversary',
      congrats: 'Congrats',
      loveletters: 'LoveLetter',
      thankyou: 'ThankYou',
      festivals: 'Festival'
    };
    const tag = tagMap[occasionId] || '2027';
    return 'WishBox-' + tag + '-' + (cleaned || 'Card') + '.png';
  }

  async function downloadCard(canvas, recipientName, occasionId) {
    const blob = await canvasToBlob(canvas);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeFilename(recipientName, occasionId);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function shareCard(canvas, recipientName, shareUrl, occasionMeta) {
    const occId = (occasionMeta && occasionMeta.id) || 'newyear';
    const occName = (occasionMeta && occasionMeta.name) || 'New Year 2027';
    const filename = safeFilename(recipientName, occId);
    const text = occId === 'newyear'
      ? 'I sealed a New Year 2027 wish for you! Open the link or scan the QR card:'
      : 'I sealed a special ' + occName + ' wish for you! Open the link or scan the QR card:';
    const shareTitle = occName + ' Wish — WishBox';

    if (navigator.share) {
      try {
        const blob = await canvasToBlob(canvas);
        const file = new File([blob], filename, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: shareTitle,
            text: text,
            files: [file]
          });
          return 'shared_file';
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
      }

      try {
        await navigator.share({
          title: shareTitle,
          text: text,
          url: shareUrl
        });
        return 'shared_url';
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
      }
    }

    await downloadCard(canvas, recipientName, occId);
    return 'downloaded_fallback';
  }

  function buildWhatsAppUrl(shareUrl, occasionMeta) {
    const occId = (occasionMeta && occasionMeta.id) || 'newyear';
    const occName = (occasionMeta && occasionMeta.name) || 'New Year 2027';
    const msg = occId === 'newyear'
      ? 'I sent you a sealed New Year 2027 wish! Tap to open:\n' + shareUrl
      : 'I sent you a sealed ' + occName + ' wish on WishBox! Tap to open:\n' + shareUrl;
    return 'https://wa.me/?text=' + encodeURIComponent(msg);
  }


  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];
    for (let p = 0; p < paragraphs.length; p++) {
      const words = paragraphs[p].trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        if (lines.length > 0) lines.push('');
        continue;
      }
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = line + ' ' + words[i];
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          lines.push(line);
          line = words[i];
        }
      }
      lines.push(line);
    }
    return lines;
  }

  function getCardFonts(fontStyle) {
    if (fontStyle === 'script') {
      return {
        title: '"Dancing Script", "Noto Serif Devanagari", Georgia, serif',
        body: '"Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif',
        ending: '"Dancing Script", "Noto Serif Devanagari", Georgia, serif'
      };
    }
    if (fontStyle === 'editorial') {
      return {
        title: '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
        body: '"Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif',
        ending: '"Playfair Display", "Noto Serif Devanagari", Georgia, serif'
      };
    }
    return {
      title: '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
      body: '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif',
      ending: '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif'
    };
  }

  async function renderWishCardCanvas(wish) {
    const template = wish.template;
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }

    const canvas = document.createElement('canvas');
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext('2d');

    const isDark = !template || template.tone !== 'light';
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    if (isDark) {
      bgGrad.addColorStop(0, '#070c18');
      bgGrad.addColorStop(0.5, '#121b33');
      bgGrad.addColorStop(1, '#070b15');
    } else {
      bgGrad.addColorStop(0, '#f8f2e8');
      bgGrad.addColorStop(0.5, '#efe4d4');
      bgGrad.addColorStop(1, '#f4eadc');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    if (template && template.bgImage) {
      const bgImg = await loadImage(template.bgImage);
      if (bgImg) {
        const scale = Math.max(CARD_W / bgImg.width, CARD_H / bgImg.height);
        const dw = bgImg.width * scale;
        const dh = bgImg.height * scale;
        ctx.drawImage(bgImg, (CARD_W - dw) / 2, (CARD_H - dh) / 2, dw, dh);
      }
    }

    // Center readability veil
    const veil = ctx.createRadialGradient(
      CARD_W / 2, CARD_H * 0.5, 100,
      CARD_W / 2, CARD_H * 0.5, CARD_H * 0.58
    );
    if (isDark) {
      veil.addColorStop(0, 'rgba(6, 10, 20, 0.72)');
      veil.addColorStop(1, 'rgba(6, 10, 20, 0.28)');
    } else {
      veil.addColorStop(0, 'rgba(255, 251, 245, 0.84)');
      veil.addColorStop(1, 'rgba(255, 251, 245, 0.36)');
    }
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    const accent = (template && template.accentColor) || '#e8c474';
    const primaryInk = (template && template.textColor) || (isDark ? '#fdf6e7' : '#261e18');
    const mutedInk = (template && template.mutedColor) || (isDark ? 'rgba(253,246,231,0.82)' : 'rgba(38,30,24,0.76)');

    // Luxury double hairline frame
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.52;
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 56, 56, CARD_W - 112, CARD_H - 112, 44);
    ctx.stroke();
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 74, 74, CARD_W - 148, CARD_H - 148, 34);
    ctx.stroke();
    ctx.globalAlpha = 1;

    const fonts = getCardFonts(template && template.fontStyle);
    const maxTextW = CARD_W - 200;

    // Auto-fit title, message, ending into safe center band (max ~980px tall)
    let scale = 1.0;
    let titleSize, bodySize, endSize, titleLines, bodyLines, endLines, totalH;
    while (scale >= 0.56) {
      titleSize = Math.round(74 * scale);
      bodySize = Math.round(46 * scale);
      endSize = Math.round(42 * scale);

      ctx.font = '700 ' + titleSize + 'px ' + fonts.title;
      titleLines = wrapLines(ctx, wish.title, maxTextW);

      ctx.font = '400 ' + bodySize + 'px ' + fonts.body;
      bodyLines = wrapLines(ctx, wish.message, maxTextW);

      ctx.font = '700 ' + endSize + 'px ' + fonts.ending;
      endLines = wrapLines(ctx, wish.ending, maxTextW);

      totalH =
        40 +
        titleLines.length * (titleSize * 1.24) +
        48 +
        bodyLines.length * (bodySize * 1.48) +
        48 +
        endLines.length * (endSize * 1.3) +
        40;

      if (totalH <= 980) break;
      scale -= 0.06;
    }

    let y = Math.round((CARD_H - totalH) / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top ornament bar
    ctx.fillStyle = accent;
    ctx.fillRect(CARD_W / 2 - 58, y, 116, 4);
    y += 58;

    // Title
    ctx.fillStyle = accent;
    ctx.font = '700 ' + titleSize + 'px ' + fonts.title;
    for (let i = 0; i < titleLines.length; i++) {
      ctx.fillText(titleLines[i], CARD_W / 2, y, maxTextW);
      y += Math.round(titleSize * 1.24);
    }
    y += 38;

    // Message
    ctx.fillStyle = primaryInk;
    ctx.font = '400 ' + bodySize + 'px ' + fonts.body;
    for (let i = 0; i < bodyLines.length; i++) {
      ctx.fillText(bodyLines[i], CARD_W / 2, y, maxTextW);
      y += Math.round(bodySize * 1.48);
    }
    y += 40;

    // Ending
    ctx.fillStyle = mutedInk;
    ctx.font = '700 ' + endSize + 'px ' + fonts.ending;
    for (let i = 0; i < endLines.length; i++) {
      ctx.fillText(endLines[i], CARD_W / 2, y, maxTextW);
      y += Math.round(endSize * 1.3);
    }
    y += 28;

    // Optional Gift Coupon pill
    if (wish && wish.coupon) {
      const pillW = Math.min(CARD_W - 220, 760);
      const pillH = 104;
      const pillX = (CARD_W - pillW) / 2;
      const pillY = y + 8;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(212, 166, 74, 0.14)' : 'rgba(138, 98, 28, 0.08)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 7]);
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 24);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = accent;
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('GIFT COUPON', CARD_W / 2, pillY + 34);

      ctx.fillStyle = primaryInk;
      drawFittedCenteredText(
        ctx,
        wish.coupon,
        CARD_W / 2,
        pillY + 72,
        pillW - 56,
        30,
        20,
        '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif',
        '700'
      );

      y = pillY + pillH + 34;
    }

    // Bottom ornament bar
    ctx.fillStyle = accent;
    ctx.fillRect(CARD_W / 2 - 58, y, 116, 4);

    // Subtle top & bottom brand marks
    const wishOcc = getOccasionMeta(tpl);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.85;
    drawFittedCenteredText(
      ctx,
      'WISHBOX  •  ' + wishOcc.badge,
      CARD_W / 2,
      160,
      CARD_W - 180,
      24,
      18,
      '"Plus Jakarta Sans", sans-serif',
      '700'
    );

    ctx.fillStyle = mutedInk;
    ctx.globalAlpha = 0.7;
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Powered by Rudra', CARD_W / 2, CARD_H - 130);
    ctx.globalAlpha = 1;

    return canvas;
  }

  async function downloadWishCard(wish) {
    const canvas = await renderWishCardCanvas(wish);
    const wishOcc = getOccasionMeta(wish && wish.template);
    await downloadCard(canvas, (wish && wish.to ? wish.to + '-Wish' : 'Wish-Card'), wishOcc.id);
  }

  global.WishBoxQR = Object.freeze({
    renderWishCardCanvas,
    downloadWishCard,
    ready: true,
    renderCardCanvas,
    canvasToBlob,
    downloadCard,
    shareCard,
    buildWhatsAppUrl
  });
})(window);
