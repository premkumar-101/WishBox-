/* WishBox — Codec Module (Step 3)
 * Encodes/decodes wish payloads into URL fragment (#d=...) with automatic
 * shortest-form selection: plain base64url (p.) vs deflate-raw (z.).
 * Zero server communication — everything stays inside the # fragment.
 */
(function (global) {
  'use strict';

  const VERSION = 1;
  const MAX_ENCODED_LEN = 1200;
  const QR_RECOMMENDED_MAX = 360;

  function cleanStr(val, maxLen) {
    return String(val == null ? '' : val)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function bytesToBase64Url(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(b64url) {
    if (!/^[A-Za-z0-9\-_]+$/.test(b64url)) {
      throw new Error('Invalid base64url characters');
    }
    let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4 !== 0) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function deflateBytes(bytes) {
    if (typeof CompressionStream === 'undefined' || typeof Blob === 'undefined') return null;
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
      const buf = await new Response(stream).arrayBuffer();
      return new Uint8Array(buf);
    } catch (_) {
      return null;
    }
  }

  async function inflateBytes(bytes) {
    if (typeof DecompressionStream === 'undefined' || typeof Blob === 'undefined') {
      throw new Error('DecompressionStream not supported');
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
    const buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }

  function getLimits() {
    const d = global.WishBoxData;
    return (d && d.LIMIT) || { name: 30, title: 40, message: 280, ending: 80 };
  }

  /**
   * Builds compact payload storing ONLY template ID, names, and changed text blocks.
   */
  function buildCompactPayload(input) {
    const lim = getLimits();
    const data = global.WishBoxData;
    const tpl = data ? data.getTemplateById(input.templateId) : null;
    if (!tpl) throw new Error('Invalid template ID');

    const to = cleanStr(input.to, lim.name);
    const from = cleanStr(input.from, lim.name);
    if (!to) throw new Error('Recipient name is required');

    const payload = {
      v: VERSION,
      t: tpl.id,
      to: to
    };
    if (from) payload.fr = from;

    const defaultTitle = data.formatTemplateText(tpl.title, to, from);
    const defaultMessage = data.formatTemplateText(tpl.message, to, from);
    const defaultEnding = data.formatTemplateText(tpl.ending, to, from);

    const customTitle = input.title != null ? cleanStr(input.title, lim.title) : '';
    const customMessage = input.message != null ? cleanStr(input.message, lim.message) : '';
    const customEnding = input.ending != null ? cleanStr(input.ending, lim.ending) : '';

    if (customTitle && customTitle !== defaultTitle) payload.ti = customTitle;
    if (customMessage && customMessage !== defaultMessage) payload.ms = customMessage;
    if (customEnding && customEnding !== defaultEnding) payload.en = customEnding;
    if (input.style === 'giftbox') payload.st = 'g';
    else if (input.style === 'scratch') payload.st = 's';

    const coupon = cleanStr(input.coupon || '', 60);
    const question = cleanStr(input.question || '', 70);
    if (coupon) payload.cp = coupon;
    if (question) payload.qn = question;

    return payload;
  }

  async function encode(input) {
    const payload = buildCompactPayload(input);
    const json = JSON.stringify(payload);
    const utf8 = new TextEncoder().encode(json);

    const plainToken = 'p.' + bytesToBase64Url(utf8);
    let bestToken = plainToken;

    const compressed = await deflateBytes(utf8);
    if (compressed && compressed.length > 0) {
      const zipToken = 'z.' + bytesToBase64Url(compressed);
      if (zipToken.length < plainToken.length) {
        bestToken = zipToken;
      }
    }

    return {
      token: bestToken,
      length: bestToken.length,
      denseWarning: bestToken.length > QR_RECOMMENDED_MAX,
      payload: payload
    };
  }

  function extractTokenFromHash(hashStr) {
    const raw = String(hashStr || '').replace(/^#/, '');
    if (!raw) return null;
    const params = new URLSearchParams(raw);
    const d = params.get('d');
    if (!d || d.length > MAX_ENCODED_LEN) return null;
    return d.trim();
  }

  async function decode(hashOrToken) {
    try {
      const data = global.WishBoxData;
      const lim = getLimits();
      const raw = String(hashOrToken || '').trim();
      const token = raw.startsWith('#') || raw.includes('d=')
        ? extractTokenFromHash(raw)
        : raw;

      if (!token || token.length < 4 || token.length > MAX_ENCODED_LEN) {
        return { ok: false, reason: 'missing_or_invalid_token' };
      }

      const dotIdx = token.indexOf('.');
      if (dotIdx !== 1) return { ok: false, reason: 'unknown_format' };

      const mode = token.slice(0, 1);
      const body = token.slice(2);
      const rawBytes = base64UrlToBytes(body);

      let jsonBytes;
      if (mode === 'p') {
        jsonBytes = rawBytes;
      } else if (mode === 'z') {
        jsonBytes = await inflateBytes(rawBytes);
      } else {
        return { ok: false, reason: 'unsupported_mode' };
      }

      const jsonStr = new TextDecoder('utf-8', { fatal: true }).decode(jsonBytes);
      const parsed = JSON.parse(jsonStr);

      if (!parsed || typeof parsed !== 'object' || parsed.v !== VERSION) {
        return { ok: false, reason: 'unsupported_version' };
      }

      const tpl = data ? data.getTemplateById(parsed.t) : null;
      if (!tpl) return { ok: false, reason: 'unknown_template' };

      const to = cleanStr(parsed.to, lim.name);
      const from = cleanStr(parsed.fr || '', lim.name);
      if (!to) return { ok: false, reason: 'missing_recipient' };

      const title = parsed.ti
        ? cleanStr(parsed.ti, lim.title)
        : data.formatTemplateText(tpl.title, to, from);
      const message = parsed.ms
        ? cleanStr(parsed.ms, lim.message)
        : data.formatTemplateText(tpl.message, to, from);
      const ending = parsed.en
        ? cleanStr(parsed.en, lim.ending)
        : data.formatTemplateText(tpl.ending, to, from);

      return {
        ok: true,
        wish: {
          version: VERSION,
          template: tpl,
          to: to,
          from: from,
          title: title,
          message: message,
          ending: ending,
          style: parsed.st === 'g' ? 'giftbox' : (parsed.st === 's' ? 'scratch' : 'envelope'),
          coupon: parsed.cp ? cleanStr(parsed.cp, 60) : '',
          question: parsed.qn ? cleanStr(parsed.qn, 70) : ''
        }
      };
    } catch (err) {
      return { ok: false, reason: 'decode_failed' };
    }
  }

  function buildShareUrl(token) {
    if (typeof location === 'undefined') return 'https://wishbox.pages.dev/w#d=' + token;
    if (location.protocol === 'file:') {
      const base = location.href.replace(/[^/]*$/, '');
      return base + 'w.html#d=' + token;
    }
    const basePath = location.pathname.replace(/\/(index\.html)?$/, '');
    return location.origin + basePath + '/w#d=' + token;
  }

  global.WishBoxCodec = Object.freeze({
    VERSION,
    QR_RECOMMENDED_MAX,
    ready: true,
    encode,
    decode,
    buildShareUrl
  });
})(typeof window !== 'undefined' ? window : globalThis);
