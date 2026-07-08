# Real Guard Safe — Marketing Site

Production-ready React + Tailwind landing page for **Real Guard Safe & Security System**, Mumbai. Mobile-first, conversion-focused (WhatsApp-first), SEO ready.

---

## Quick start

```bash
cd realguard-site
npm install
npm run dev          # http://localhost:5173
npm run build        # outputs to dist/
npm run preview      # preview the production build at :4173
```

Requires Node 18 or newer.

---

## What you should change before launching

All "TODO" markers are clearly commented in code. Search the project for `TODO` to find each one. The important ones, in priority order:

### 1. Phone numbers — `src/data/products.js`

The brief specified `+91 98202 57899` as the WhatsApp number. The catalogue/marketing material shows a different pair (`+91 80805 55580`, `+91 98929 57899`). Both are surfaced on the site:

```js
export const WHATSAPP_NUMBER = "919820257899";    // primary, for wa.me/<n>
export const PHONE_DISPLAY = "+91 98202 57899";    // shown in header / cards

export const SECONDARY_PHONES = [
  { display: "+91 80805 55580", tel: "+918080555580" },
  { display: "+91 98929 57899", tel: "+919892957899" },
];
```

**Confirm with the client which number is the active WhatsApp** and put it in `WHATSAPP_NUMBER` (digits only, country code first). The contact card on the page lists all three so nothing is lost.

### 2. Contact form backend — `src/components/ContactForm.jsx`

```js
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

Sign up at [formspree.io](https://formspree.io) (free tier = 50 submissions/month) and replace `YOUR_FORM_ID`. Or use Make/Zapier — just paste the webhook URL here.

The static fallback at `public/static-fallback.html` has the same `YOUR_FORM_ID` placeholder.

### 3. Google Analytics 4 — `index.html`

Find the `TODO: Replace G-XXXXXXXXXX with your real GA4 measurement ID` comment in `index.html` and uncomment the snippet. The site already fires the following GA4 events automatically once GA is wired up:

| Event | Where |
|---|---|
| `whatsapp_click` (with `source` and `model` labels) | every WhatsApp CTA |
| `catalogue_download` (with `source` label) | every "Download Catalogue" CTA |
| `contact_form_submit` | on successful form submission |

### 4. Microsoft Clarity (optional heatmaps) — `index.html`

Same file — uncomment the Clarity snippet and paste your `YOUR_CLARITY_ID`. Free for all sites at [clarity.microsoft.com](https://clarity.microsoft.com).

### 5. Brochure PDF

The full catalogue is already in place at `public/catalogue/Real-Guard-Catalogue.pdf`. To swap it (e.g. once a newer version is supplied), drop the new file in that folder and keep the same filename — every "Download Catalogue" link in the site points to that path.

### 6. RG05 and RG10 photos

`rg 05/` and `rg mechanical/` folders in the source assets were empty. The cards are using the closest-matching photos as placeholders, marked with a small "Image pending" badge in the UI:

- **RG05 (Fire Resistant)** — currently using `rg 04/rg 04.png`
- **RG10 (Mechanical Lock)** — currently using `rg 06/rg g06.jpg`

To swap: drop a new photo into `public/images/` named `RG05.jpg` (or `RG10.jpg`) and remove the `imageNote` field for that model in `src/data/products.js`. The "Image pending" badge will disappear automatically.

### 7. Reviews

`src/components/Reviews.jsx` contains three placeholder testimonials. They are clearly commented at the top of the file. Replace with real client quotes when collected.

---

## Project layout

```
realguard-site/
├── public/
│   ├── images/                    Optimized product photos (1280w JPEG)
│   │   ├── RG01.jpg … RG10.jpg
│   │   └── CUSTOM-*.jpg
│   ├── catalogue/
│   │   └── Real-Guard-Catalogue.pdf
│   ├── logo.jpg
│   ├── favicon.png
│   └── static-fallback.html       Single-file no-JS version
├── src/
│   ├── components/                12 React components
│   ├── data/
│   │   └── products.js            Single source of truth — edit prices here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  Tailwind + brand tokens
├── index.html                     Meta tags + JSON-LD schemas
├── tailwind.config.js             Brand color palette
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Design tokens

Open `tailwind.config.js` to retune. Current values:

| Token | Hex | Usage |
|---|---|---|
| `brand-navy` | `#003F72` | Headings, structural elements |
| `brand-orange` | `#E67E22` | Primary CTA, price highlight (used <5% of surface) |
| `brand-green` | `#16A34A` | Trust pills, WhatsApp FAB |
| `brand-ink` | `#1B1B1B` | Body text |
| `brand-night` | `#0F172A` | Footer background |
| `brand-mist` | `#FAFAFB` | Alternating section background |
| `brand-line` | `#E5E7EB` | Hairline borders |

Fonts: **Poppins** (display, 600/700) + **Inter** (body, 400/500) — loaded from Google Fonts in `index.html`.

---

## Deploying

The site is a fully-static SPA after `npm run build`. Deploy `dist/` to any static host:

- **Netlify** — drag-drop `dist/` into the dashboard or `netlify deploy --prod --dir=dist`
- **Vercel** — `vercel deploy --prod` from the project root
- **Cloudflare Pages** — connect the repo, build command `npm run build`, output dir `dist`
- **Hostinger / shared hosting** — upload contents of `dist/` to `public_html/`

For the static fallback only (no build step needed), upload the contents of `public/` and rename `static-fallback.html` to `index.html`.

---

## SEO checklist (already wired)

- ✅ `<title>` and `<meta description>` (in `index.html`)
- ✅ Open Graph + Twitter Card tags
- ✅ JSON-LD `LocalBusiness` schema (address, phone, email)
- ✅ JSON-LD `Product` schema for all 6 models (with SKU = model code, price, INR currency)
- ✅ Canonical URL
- ✅ Semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ✅ Alt text on every image
- ✅ ARIA labels on accordions, form, buttons

After deploy, submit the URL to **Google Search Console** and run **Lighthouse** — you should see 95+ on Performance / Accessibility / SEO with no further changes.

---

## Performance notes

- All product images are pre-optimized to ≤100 KB JPEG, max 1280 w
- Page weight target: < 1.2 MB
- LCP target: < 2.5 s
- Fonts are preconnected and use `display=swap`
- Below-the-fold images use `loading="lazy"`
- Animations respect `prefers-reduced-motion`
- Tailwind's JIT keeps the CSS bundle tiny (~12 KB gzipped)

---

## Editing copy

Almost all user-visible text lives in three places:

1. **Hero / section headlines** — directly in each component file in `src/components/`
2. **Product names, prices, capacities, specs** — `src/data/products.js`
3. **Why-Us bullets, client list, addresses, phones** — `src/data/products.js`

Search the codebase for any phrase you want to change — there are no string duplicates.

---

## Questions / handoff

If anything is unclear, the file you want to read first is `src/data/products.js` — it's the single source of truth for product data, contact info, and the WhatsApp link template. Everything else is presentation.
