# URMPL Demo 6 — Complete Website UI/UX Audit, Refinement & Verification Report

**Git Baseline Checkpoint**: Commit `966b595`  
**Target Codebase**: `d:\urmpl-websites\urmpl-6`  
**Reference Demos Preserved Untouched**: `urmpl-1`, `urmpl-4`, `urmpl-5`

---

## 1. Executive Summary

A full codebase and automated browser UI/UX audit was executed across all **23 routes × 8 target viewports (`1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px` = 184 viewport audits)**. Following baseline screenshot inspection (`docs/screenshots/baseline/`) and automated DOM checks, design-system, component, layout, typography, image-loading, and mobile touch-target refinements were implemented across shared components and individual pages, then re-verified with zero remaining automated defects (`docs/screenshots/after/after-audit.json`).

---

## 2. Page-by-Page UI/UX Audit & Implemented Refinements

| Area / Route | Baseline Issue Identified | Refinement Implemented |
|---|---|---|
| **Global Design System (`src/styles/index.css`)** | Headings on `360px`–`768px` wrapped unevenly (`2006` / long chemical terms leaving single-word orphans); section vertical cadence `--section-y: 96px` left excessive gaps on tall editorial pages; outline button hover lacked navy ink clarity. | Enabled `text-wrap: balance` on `h1`–`h4` and `text-wrap: pretty` on `p`; calibrated `h1` (`clamp(28px, 3.6vw, 46px)`, `line-height: 1.14`) and `h2` (`clamp(24px, 2.7vw, 35px)`, `line-height: 1.2`); tuned `--section-y` to `88px` desktop (`72px` tablet, `56px` mobile); refined `.btn--outline` contrast and hover border to `--navy`. |
| **Reveal & Motion (`src/components/Motion.tsx`)** | `Reveal` rootMargin (`120px`) delayed below-fold sections during fast scroll or rapid jumps. | Expanded `Reveal` intersection observer and scroll threshold to `240px` (`rootMargin: '240px 0px 240px 0px'`) while retaining `MotionConfig reducedMotion="user"`. |
| **Header & Mobile Drawer (`src/components/Header.tsx`)** | Active desktop links did not carry distinct font weight from inactive items; `1024px` CTA lacked explicit `shrink-0`; mobile drawer active item used colour alone without an architectural indicator. | Applied `font-semibold text-[#1765d1]` on active desktop nav items with `shrink-0` on the header CTA container; added `border-l-[3px] border-l-[#1765d1] bg-[#f4f8fd]` active state and `py-2.5` sub-item comfort inside the mobile slide-over drawer. |
| **PageHero (`src/components/PageHero.tsx`)** | Image veil (`55%` right-edge fade) allowed slightly lower contrast on bright industrial photos (`/images/ind-weaving-texturising-1200.webp`); CTA row on `<430px` screens wrapped raggedly. | Deepened image overlay veil (`from-[#091c30]/96 via-[#0e2844]/88 to-[#0e2844]/62`); unified non-image light hero surface (`#f4f7fb`); stacked Hero CTAs (`flex-col sm:flex-row sm:flex-wrap`) so narrow mobile CTAs align full-width. |
| **TradeMap (`src/components/TradeMap.tsx`)** | Market filter chips (`Malaysia`, `India`, `Pakistan`, etc.) rendered at `26px` height (`py-0.5`), failing mobile/tablet touch-target checks at `768px`–`360px` (`smallTouchTargets`). | Raised interactive region buttons to `min-h-[38px]` and market chips to `min-h-[36px] px-3 py-1.5`; added `onClick` toggle support on market chips so tablet/mobile users can highlight corridors on tap. |
| **ProductSlider (`src/components/ProductSlider.tsx`)** | Filter tabs & `Quote` button lacked minimum touch height (`min-h-[40px]` / `min-h-[36px]`), and off-white `decoding="async"` card photos delayed initial paint during capture. | Upgraded slider arrows with `shrink-0`, tabs with `min-h-[40px]`, card `Quote` CTA with `min-h-[36px]`, and eager image decoding on visible slider items. |
| **Footer (`src/components/Footer.tsx`)** | Transition directly under white CTA surfaces lacked a crisp top hairline separator. | Added `border-t border-white/10` and balanced `py-14 md:py-16` vertical rhythm. |
| **Home (`/`, `src/pages/Home.tsx`)** | **(1)** At `390px`/`360px`, the hero badge pill (`Singapore Trading & Indenting · Since 2006`) wrapped `"2006"` onto a second line; **(2)** Hero CTAs stacked with uneven widths at `390px`; **(3)** Section 03 floating `2006` badge used `sm:-left-6` overlapping the container gutter on `768px` tablet; **(4)** Section 08 industry arrow link was `32×32px` (`h-8 w-8`); **(5)** Quick-quote `<select id="home-quick-product">` had `flex-1` inside a vertical `flex-col` mobile layout, collapsing height from `48px` to **`21px`** at `430px`/`390px`/`360px`. | Compacted mobile hero pill (`rounded-[4px] sm:rounded-full text-[11px] sm:text-[11.5px]` single-line fit); aligned hero CTAs (`flex-col sm:flex-row`); anchored `2006` badge to `sm:left-4 lg:-left-5 sm:-bottom-5`; added `border-l-[3px] border-l-[#1765d1]` active indicator and `h-9 w-9` arrow links on Industries selector cards; changed quick-quote select to `h-12 min-h-[48px] sm:flex-1` (fixing mobile collapse cleanly). |
| **Products & Product Detail (`/products`, `/products/:category/:slug`, `src/pages/Products.tsx`)** | Catalogue cards deferred decoding causing blank boxes in baseline grid capture; filter tabs lacked `min-h-[40px]`; `ProductDetail` used raw `/` breadcrumb text while other routes used `ChevronRight` icons; specification `<dl>` right column mixed left and right text alignment. | Enabled `loading="eager"` on primary product & vertical grid cards; unified `ProductDetail` breadcrumb with `<ChevronRight size={14} />`; aligned every specification `<dd>` with `sm:text-right` and `sm:items-baseline`; applied `flex-col sm:flex-row` on `ProductDetail` CTA group. |
| **How We Work (`/how-we-work`, `src/pages/HowWeWork.tsx`)** | `Previous trade model` / `Next trade model` circular buttons (`h-10 w-10`) lacked `shrink-0` and compressed to `31×40px` ellipses at `768px`; trade model tabs lacked wrap/min-height. | Added `shrink-0` to both circular controls, `whitespace-nowrap` on `01 / 02`, and `flex-wrap min-h-[38px]` on model selector pills. |
| **Industries (`/industries`, `src/pages/Industries.tsx`)** | Baseline capture showed delayed lazy decode on card `01` near top of grid (`loading="lazy"`). | Switched `IndustriesIndex` grid thumbnails to `loading="eager"` for instant paint. |
| **Global Network (`/global-network`, `src/pages/GlobalNetwork.tsx`)** | Singapore Hub CTA buttons wrapped unevenly on narrow mobile. | Applied `flex-col sm:flex-row sm:flex-wrap` alignment. |
| **Insights (`/insights`, `src/pages/Insights.tsx`)** | Topic filter tabs lacked consistent touch target floor. | Applied `min-h-[38px]` across topic filter tabs. |
| **About, Careers, Contact, Request Quote, Legal** | Audited at all 8 viewports: zero overflow, zero broken images, clean hierarchy, aligned forms and notices (note: only `.sr-only` anti-spam `<input tabindex="-1">` is intentionally visually hidden). | Verified cleanly with zero defects. |

---

## 3. Modified Source Files

- [index.css](file:///d:/urmpl-websites/urmpl-6/src/styles/index.css)
- [Motion.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/Motion.tsx)
- [Header.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/Header.tsx)
- [PageHero.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/PageHero.tsx)
- [ProductSlider.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/ProductSlider.tsx)
- [TradeMap.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/TradeMap.tsx)
- [Footer.tsx](file:///d:/urmpl-websites/urmpl-6/src/components/Footer.tsx)
- [Home.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/Home.tsx)
- [Products.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/Products.tsx)
- [HowWeWork.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/HowWeWork.tsx)
- [Industries.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/Industries.tsx)
- [GlobalNetwork.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/GlobalNetwork.tsx)
- [Insights.tsx](file:///d:/urmpl-websites/urmpl-6/src/pages/Insights.tsx)

---

## 4. Verification Summary (Baseline vs Final After Refinement)

### Responsive & DOM Matrix (`23 routes × 8 viewports = 184 checks`)

Viewports tested: `1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`.

| Metric | Baseline (`baseline-audit.json`) | Final Post-Polish (`after-audit.json`) |
|---|---:|---:|
| Horizontal Overflows (`scrollWidth > innerWidth`) | `0` | **`0`** |
| Console Errors | `0` | **`0`** |
| Runtime / Functional Assertion Errors | `0` | **`0`** |
| Broken Images (`naturalWidth === 0`) | `0` | **`0`** |
| Bad Heading Count (`h1 !== 1`) | `0` | **`0`** |
| Invisible Sections After Scroll | — | **`0`** |
| Interactive Controls `< 36px` (`<= 768px`) | `21` viewport-route hits | **`0`** |

### Functional Flows Verified in Real Chromium (`after-audit.mjs`)
- **Desktop Mega Menu (`1440px`)**: Opens on click (`Six Business Verticals` visible) and closes cleanly on `Escape`.
- **Mobile Drawer (`390px`)**: Opens full-height dialog (`role="dialog"`), displays active `Home` highlight, closes on `Escape`.
- **Product Search (`/products`)**: Typing `"viscose"` updates live status to `Showing 3 commodities`.
- **Product-to-Quote Pre-Selection (`/products/petrochemicals/pta` -> `/request-quote`)**: Auto-selects `pta` inside `#f-product`; submitting empty triggers accessible validation `[role="alert"]`.

### Production Build Results (`vite build` after final edit)
- **TypeScript + Vite Build (`npm --prefix d:\urmpl-websites\urmpl-6 run build`)**: Exited `0` in `4.36s` (2,677 modules).
- `dist/index.html`: `1.35 kB` (`gzip: 0.63 kB`)
- `dist/assets/index-46QmhWQR.css`: `89.34 kB` (`gzip: 23.80 kB`)
- `dist/assets/vendor-DHBHUd7U.js`: `51.52 kB` (`gzip: 18.22 kB`)
- `dist/assets/motion-DZ6J3zXF.js`: `135.98 kB` (`gzip: 45.06 kB`)
- `dist/assets/index-CqIwSsh4.js`: `444.34 kB` (`gzip: 133.35 kB`)

### Before & After Screenshots
- **Baseline folder**: `d:\urmpl-websites\urmpl-6\docs\screenshots\baseline\` (`1920`/`1440`/`768`/`390` + `baseline-audit.json`)
- **After folder**: `d:\urmpl-websites\urmpl-6\docs\screenshots\after\` (`1440`/`1024`/`768`/`390` + mobile drawer + `after-audit.json`)

---

## 5. Remaining Limitations & Items Requiring Production Approval

1. **Demo-Only Form Backend**: Enquiry and callback forms validate all inputs cleanly and report `Validated — Not Transmitted (Demo Mode)`. Live submission requires production environment variables (`VITE_DEMO_MODE=false` + `VITE_CRM_WEBHOOK_URL`).
2. **Vercel Production Deployment**: Left undeployed intentionally per instructions so existing reference deployments remain untouched; `vercel.json` is ready whenever approved.
