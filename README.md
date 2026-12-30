# WishBox — New Year 2027 Wish PWA

Create and share private, luxury New Year 2027 wishes inside an interactive 3D wax-sealed envelope with a scannable 1080x1920 QR card. Includes all 24 handcrafted templates across 6 categories. Zero login, zero database, zero tracking.

## Deployment (GitHub -> Cloudflare Pages)
1. Upload all files inside `WishBox/` to the root of your GitHub repository (`WishBox`).
2. Open **Cloudflare Dashboard -> Workers & Pages -> Pages -> Connect to Git**.
3. Select the `WishBox` repository:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. Cloudflare Pages automatically applies `_headers` and serves clean URLs (`/w` -> `w.html`).
5. Before public launch, replace the contact email placeholder inside `privacy.html` and bump `CACHE_VERSION` inside `sw.js` whenever you push updates.

## 5-Step Build Progress
- [x] **Step 1 (Foundation):** Repo structure, self-hosted WOFF2 fonts (with Devanagari fallbacks), original WebP backgrounds (< 200 KB each), 5 SVG envelope parts, Home screen, 6 Categories, Template Gallery & Preview Modal, Privacy & Terms pages, `_headers`, `manifest.json`.
- [x] **Step 2 (Templates + Editor):** All 24 templates (6 categories x 4), recipient & sender name inputs (max 30), per-block inline pencil Edit (40 / 280 / 80 limits), Restore Original, live auto-fit typography preview, local browser draft with Clear Draft button.
- [x] **Step 3 (Link + QR + Receiver):** Shortest-form `#d=` URL codec (plain base64url vs universal deflate), self-hosted MIT QR encoder (`lib/qrcode.js`), 1080x1920 QR card PNG generator, Download / Web Share / Copy Link / WhatsApp Share, live `w.html` receiver view with Replay & friendly error page.
- [x] **Step 4 (Premium Feel):** 4-beat 3D wax-seal envelope opening animation, device-adaptive canvas confetti, fireworks & gold dust, original tap-triggered Web Audio celebration chime + mute toggle, `prefers-reduced-motion` support, PWA service worker registration.
- [x] **Step 5 (Final Polish, 24 Templates & Launch QA):** All 24 original WebP templates complete, real-phone mobile header & result banner fixes, end-to-end 24-template codec/QR scan verification, cache bumped to `wishbox-v4`.

---
Powered by Rudra
