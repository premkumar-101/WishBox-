# WishBox — New Year 2027 Wish PWA (v5 Final)

Create and share private, luxury New Year 2027 wishes inside an interactive **3D Wax-Sealed Envelope** or **Royal Gift Box** with a scannable 1080×1920 QR card and 1-tap Save Card (PNG) for receivers. Includes all 24 handcrafted templates across 6 categories, Live 2027 Countdown, Quick Message Ideas, and Haptic Touch Feedback. Zero login, zero database, zero tracking.

## Deployment (GitHub -> Cloudflare Pages)
1. Upload all files inside `WishBox/` to the root of your GitHub repository (`WishBox`).
2. Cloudflare Pages settings: **Framework preset:** `None`, **Build command:** *(empty)*, **Build output directory:** `/`.
3. After updating, uninstall any previously installed PWA copy, clear site data once, and reinstall to pick up the `wishbox-v5` redirect-safe Service Worker (`start_url: "/"`).
4. Before public launch, replace the contact email placeholder inside `privacy.html`.

---
Powered by Rudra
