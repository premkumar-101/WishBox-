# WishBox — New Year 2027 Wish PWA

Create and share private, luxury New Year 2027 wishes inside an interactive sealed envelope with a scannable 1080x1920 QR card. Zero login, zero database, zero tracking.

## Deployment (GitHub -> Cloudflare Pages)
1. Upload all files inside `WishBox/` to the root of your GitHub repository (`WishBox`).
2. Open **Cloudflare Dashboard -> Workers & Pages -> Pages -> Connect to Git**.
3. Select the `WishBox` repository:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. Cloudflare Pages automatically applies `_headers` and serves clean URLs (`/w` -> `w.html`).
5. On every future release, bump `CACHE_VERSION` inside `sw.js`.

## 5-Step Build Progress
- [x] **Step 1 (Foundation):** Repo structure, self-hosted WOFF2 fonts (with Devanagari fallbacks), 12 original launch WebP backgrounds (< 200 KB each), 5 SVG envelope parts, Home screen, 6 Categories, Template Gallery & Preview Modal, Privacy & Terms pages, `_headers`, `manifest.json`.
- [x] **Step 2 (Templates + Editor):** All 12 launch templates, recipient & sender name inputs (max 30), per-block inline pencil Edit (40 / 280 / 80 limits), Restore Original, live auto-fit typography preview, local browser draft with Clear Draft button.
- [x] **Step 3 (Link + QR + Receiver):** Shortest-form `#d=` URL codec (plain base64url vs deflate-raw), self-hosted MIT QR encoder (`lib/qrcode.js`), 1080x1920 QR card PNG generator, Download / Web Share / Copy Link / WhatsApp Share, live `w.html` receiver view with Replay & friendly error page.
- [ ] **Step 4 (Premium Feel):** Full 3D wax-seal envelope opening animation, canvas confetti & fireworks, optional tap-triggered Web Audio chime + mute.
- [ ] **Step 5 (Test & Launch):** Multi-device QA, WhatsApp/Instagram in-app browser check, service worker activation & launch.

---
Powered by Rudra
