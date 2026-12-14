# Tulasi Healthcare — Reusable Landing Page Template

Fast, accessible, zero-framework HTML5/CSS/JS landing page template built for Google Ads traffic.
Current instance: **Psychiatrist in Bangalore – Dr Anu Yadav – JP Nagar Clinic**.

---

## Folder Structure

```text
/index.html                     Semantic HTML5 (Vivara-inspired bento & editorial sections)
/css/styles.css                 Single stylesheet: tokens, base, components, utilities
/js/main.js                     Single deferred vanilla JS file (<6KB unminified)
/assets/img/                    Optimized WebP + JPG/SVG clinic & portrait assets
  dr-anu-yadav.webp / .jpg      Hero & doctor profile portrait (4:5; swap with real portrait before launch)
  care-consultation.webp / .jpg Expanding care panel 01 (clinic consultation room)
  care-calm-sleep.webp / .jpg   Expanding care panel 02 (mood, anxiety & sleep relief)
  care-online.webp / .jpg       Expanding care panel 03 (online video consultations)
  care-family.webp / .jpg       Expanding care panel 04 (family & caregiver lounge)
  doctor-placeholder-2.webp/.svg Second doctor template portrait placeholder (4:5)
  jp-nagar-map.webp / .svg      Clinic location map placeholder (16:10)
/README.md                      Configuration, reuse, tracking, and launch checklist
```

No build tools, frameworks, or third-party scripts are required to host these files on any static host (Netlify, Cloudflare Pages, S3, Apache, or Nginx).

---

## 1. Quick Configuration (Headline, Fee, Phone, WhatsApp, Form Endpoint)

Open `/js/main.js` and edit the `FORM_ENDPOINT`, `DEMO_MODE`, and `PAGE_CONFIG` block at the top of the file:

```js
const FORM_ENDPOINT = 'https://your-crm-or-webhook-url.example/callback';
const DEMO_MODE = false; // Set to false once FORM_ENDPOINT is live

const PAGE_CONFIG = {
  headline: 'Psychiatrist in Bangalore – Dr Anu Yadav, JP Nagar',
  fee: '1,500',
  subline: 'Consult in clinic or online · First visit ₹[FEE] · 100% confidential',
  phoneDisplay: '+91 98XXX XXXXX',
  phoneHref: 'tel:+9198XXXXXXXX',
  whatsappNumber: '9198XXXXXXXX',
  whatsappMessage:
    'Hello, I would like to book a confidential consultation with Dr Anu Yadav at Tulasi Healthcare, JP Nagar.'
};
```

For optimal SEO and zero layout shift before JavaScript runs, also update the matching fallback text inside `/index.html` (`<title>`, `<meta name="description">`, `<h1>`, and `[FEE]` / `+91 [PHONE]` placeholders).

---

## 2. Reusing This Template for Other Pages

Every section in `/index.html` is a self-contained, commented HTML block with a dedicated CSS prefix (`.topbar`, `.hero`, `.form-card`, `.trust-strip`, `.doctor-grid`, `.doctor-card`, `.conditions`, `.steps`, `.testimonials`, `.location`, `.faq`, `.cta-final`, `.site-footer`, `.sticky-bar`).

### A. City & Clinic Pages (Gurgaon, Delhi, Noida, Bangalore)
1. Duplicate `/index.html` and update `PAGE_CONFIG` in `js/main.js`.
2. Update the doctor photo, bio, qualifications, medical registration number, address, map, hours, and verified Google reviews.
3. Keep the outpatient `.conditions` grid relevant to the clinic's outpatient services.

### B. Multi-Doctor Pages (ADHD, Autism, Dementia, Psychologist, Counsellor)
1. In Section 5 (`#doctor-heading`), add `doctor-grid--multi` to the wrapper:
   ```html
   <div class="doctor-grid doctor-grid--multi">
   ```
2. Copy the `<article class="doctor-card">` markup inside `<template id="doctor-card-second-example">` and paste one card per specialist inside `.doctor-grid`.
3. Update Section 6 (`.conditions`) to focus on the specific sub-concerns for that page (e.g. assessment, therapy, caregiver guidance).

### C. Admission / Inpatient Helpline Pages (`theme-urgent`)
1. Add `class="theme-urgent"` to the `<body>` tag in `/index.html`:
   ```html
   <body class="theme-urgent">
   ```
2. This automatically:
   - Displays the top 24×7 Admission Helpline ribbon in `--urgent` (`#B3452F`).
   - Switches primary Call buttons to `--urgent` so the 24×7 helpline is the dominant action.
   - Steps the `.form-card` back to a secondary visual style (`--offwhite` surface and outlined submit button).
3. Update the headline, conditions, and FAQs to cover inpatient admission, family counselling, and 24×7 care coordination.

---

## 3. Self-Hosting Fonts (Fraunces & Inter)

Google Fonts with `display=swap` is included as a ready fallback. To self-host WOFF2 files for maximum speed and privacy:
1. Place `fraunces-600.woff2` (or variable WOFF2 covering 600–700) and `inter-var.woff2` (400–600) in `/assets/fonts/`.
2. Uncomment the two `<link rel="preload" as="font" type="font/woff2" crossorigin>` lines in `/index.html`.
3. Uncomment the `@font-face` declarations in `/css/styles.css`.
4. Remove the Google Fonts `<link>` tags from `/index.html`.

---

## 4. Conversion Tracking Hooks

No third-party analytics or ad vendor scripts are bundled in this codebase.
- All Call buttons/links carry `data-conversion="call"`.
- All WhatsApp buttons/links carry `data-conversion="whatsapp"`.
- The callback form carries `data-conversion="form"`.
- On click (Call / WhatsApp) and on successful form submission, `/js/main.js` executes:
  ```js
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'conversion',
    type: 'call' | 'whatsapp' | 'form',
    page: location.pathname
  });
  ```
- Paste Mentdoc's Google Ads / GTM snippet at the clearly marked `TRACKING PLACEHOLDER` comment in `<head>` of `/index.html`.
- **Important:** Tracking events and GTM triggers **must be confirmed with Rajneesh** before launching paid Google Ads campaigns.

---

## 5. Content to Confirm Before Launch

Do not launch with placeholders. Confirm and replace every item below with verified information from the clinic team:

- [ ] **First-visit fee** (`[FEE]`) — confirm one single consistent fee across hero, location, FAQ, and `PAGE_CONFIG`
- [ ] **Follow-up consultation fee** (`[FOLLOW-UP FEE]`) in FAQ
- [ ] **Clinic phone number** (`+91 [PHONE]` and `tel:+91XXXXXXXXXX`)
- [ ] **Clinic WhatsApp number** (`91XXXXXXXXXX`) and pre-filled greeting message
- [ ] **Doctor qualifications** (`[QUALIFICATIONS]`) for Dr Anu Yadav
- [ ] **Medical registration number** (`[REG. NO.]`) — verify this is an official KMC/NMC medical registration number, **never** the clinic phone number
- [ ] **Years of experience** (`[X]+`) — verify one consistent number across trust strip and doctor profile
- [ ] **Languages spoken** (`[LANGUAGES]`)
- [ ] **Google rating & review count** (`[4.x]` / `[RATING]` and `[N]`) — verify from the JP Nagar Google Business Profile
- [ ] **Award & issuing organisation** (`[AWARD]`, `[ORGANISATION]`) in trust strip
- [ ] **Consultation durations** (`[DURATION]`) in Steps 2 and 4
- [ ] **3 verified patient/family reviews** (initials only: `R.S.`, `M.K.`, `A.P.`, plus `[MONTH YEAR]`) — remove `[Placeholder: replace with verified review]` tags
- [ ] **Full JP Nagar clinic address, pincode, hours, landmark, and parking note**
- [ ] **Google Maps Directions link & static clinic map image (or lazy iframe)** replacing `/assets/img/jp-nagar-map.*`
- [ ] **Real portrait photo of Dr Anu Yadav** (800 × 1000 px WebP + fallback) replacing `/assets/img/dr-anu-yadav.*`
- [ ] **Canonical URL & Open Graph image URL** (`[CANONICAL-SLUG]`) and verify `robots` meta is not blocking indexing in production
- [ ] **Live callback webhook URL** (`FORM_ENDPOINT`) in `/js/main.js` and set `DEMO_MODE = false`
- [ ] **Legal footer URLs** (`/privacy-policy`, `/terms-of-use`, `/medical-disclaimer`)
- [ ] **GTM / Google Ads snippet pasted and conversion tracking confirmed with Rajneesh**
