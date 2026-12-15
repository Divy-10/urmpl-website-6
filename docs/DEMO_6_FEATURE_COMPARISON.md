# URMPL Demo 6 — Feature Comparison & Selection Matrix

## 1. Reference Audit Scope

All three shortlisted reference concepts were audited live in Chromium at desktop (`1440×900`) and mobile (`390×844`), paired with complete source code review:

- **Demo 1**: https://urmpl-website-1.vercel.app/ (`d:\urmpl-websites\urmpl-1`)
- **Demo 4**: https://urmpl-website-4.vercel.app/ (`d:\urmpl-websites\urmpl-4`)
- **Demo 5**: https://urmpl-website-5-ef1l.vercel.app/ (`d:\urmpl-websites\urmpl-5`)

---

## 2. Feature Comparison Matrix

| Feature Area | Demo 1 | Demo 4 | Demo 5 (Foundation) | Demo 6 Resolution |
|---|---|---|---|---|
| **Visual Language & Palette** | Dark navy (`#06142a`), sky blue (`#3ba4f2`), sharp `2px` corners | Charcoal ink (`#0e1c2a`), orange (`#f26b1d`), pill radii (`999px`) | White (`#ffffff`), cool mist (`#eef4f8`), corporate blue (`#1765d1`), deep navy (`#102b46`), `4–6px` radii | **Retained Demo 5** with `#102b46` navy anchor bands for Network Map & Footer |
| **Typography** | `Archivo Variable` (expanded uppercase) + `Inter Variable` | `Unbounded Variable` + `Inter Tight Variable` | `Manrope` (600–800) + `Inter` (400–700) | **Retained Demo 5** (`Manrope` + `Inter` bundled locally via `@fontsource`) |
| **Top Utility Bar** | Demo banner only | Demo banner only | Dark bar with `+65 6323 1721`, Vertex address, `UEN 200607763E`, `Request a Callback` | **Retained Demo 5** utility bar |
| **Sticky Navigation & Mega Menu** | Solid-on-scroll header, 6 links, no mega menu | Floating dark capsule, 7 links, no mega menu | Sticky white header with 3-link `Products` dropdown | **Upgraded**: Sticky white header + **Products Mega Menu** (all 6 verticals + 8 key commodities + quote CTA) |
| **Mobile Navigation Drawer** | Numbered full-screen drawer (clipped below `y ≈ 160px` on live site) | Full-screen dark drawer (had resize mismatch defect) | Clean slide-over right drawer with `Products` accordion | **Retained & Fixed** Demo 5 drawer (`fixed inset-0 z-[120]`, body scroll lock, Escape support) |
| **Hero Section** | Blue-hour port + line reveal + parallax + coordinates | Grey sea ship + wordmark marquee | Blue-hour port + editorial white gradient veil + badge + trust strip + dual CTAs | **Combined**: Demo 5 editorial veil & trust strip + Demo 1/4 staggered line reveal & Ken Burns depth |
| **Company Statistics** | 4-column verified metrics (`2006`, `16`, `11`, `2`) | Inline proof counters (`2006`, `20`) | `2006` circular emblem + 3-row fact list | **Combined**: Animated 4-metric count-up strip (`2006`, `20+`, `16`, `11`) + `2006` emblem on About |
| **About URMPL** | Split editorial + yard aerial + UEN table + timeline + Vision/Mission | Statement block + 4 pillars + register table | Split editorial + `2006` graphic + 3 principles | **Combined**: Editorial split + parallax yard photo + ACRA registry + Vision/Mission + documented timeline |
| **Business Verticals** | All 6 verticals (2 active, 4 in preparation) | 3D cylinder `OrbitCarousel` of 6 verticals | 3 wide photo cards (`Textile`, `Petrochemicals`, `Supply Chain`) | **Redesigned**: 6-vertical photo card grid (`Published Range` vs `On Enquiry`) |
| **Featured Products** | 2 dark panels (8 codes) + marquee ticker | Horizontal `CodeRail` (text/code only) + glass `Finder` | 6-card `3×2` grid with product photography | **Combined**: Interactive **Product Slider** with filter tabs, prev/next controls, studio renders & direct Quote links |
| **Global Network Map** | Interactive Pacific-centred SVG dotted map (`TradeMap`) + 5 region filters | Radial `HubRadial` on `/global-network` only | Absent | **Retained & Refined**: Demo 1 `TradeMap` with animated curved lanes, Singapore hub pulse, 5 region filters & market hover |
| **Trading Process** | `440vh` scroll-pinned quay crane SVG (`ContainerVoyage`) | 5-stage staggered timeline (`ProcessBranch`) | 6-step vertical/grid timeline on `/how-we-work` | **Retained & Refined**: Demo 1's `ContainerVoyage` quay crane loading animation (`01 Sourcing` → `05 Delivery`), styled in Demo 6 typography with interactive clickable stages and accessible static fallback on mobile/reduced-motion |
| **Industries Served** | 8 numbered rows with sticky hover preview + 9 sector pages + coverage matrix | Numbered row list + coverage matrix | 6 photo cards (`ind-card`) | **Combined**: Interactive 8-sector selector + sticky image preview card on Home + 9 sector detail pages + coverage matrix on `/industries` |
| **Why Choose URMPL** | 4 pillars | 4 light-grey cards | 6 numbered commercial value points | **Retained & Enriched**: 6-pillar grid with verified metric pills |
| **Insights** | 3 placeholder stream cards ("No articles yet") | Same placeholder streams | 4 full trade notes with topic filters & accordion | **Retained Demo 5**: 4 trade articles surfaced on Home & `/insights` + 3 editorial streams |
| **Quote / Enquiry Flow** | 2-step RFQ with `?product=` auto-selection, validation, CRM-ready payload | Same as Demo 1 | Single-page Enquiry/Contact/Callback with honest "Not sent — demo only" notice | **Combined**: Unified `EnquiryForm` with automatic `?product=` & `?vertical=` pre-selection, CRM payload contract, validation & honest Demo Mode notice |
| **Hosting & SPA Routing** | Static + SSR prerender | Missing Vercel SPA rewrite (subpage reloads returned 404) | `vercel.json` SPA rewrite | **Included `vercel.json`** with catch-all rewrite & immutable `/images/*` cache headers |

---

## 3. Removed Anti-Patterns

- Demo 1's `440vh` scroll-pinned crane (`ContainerVoyage`) to avoid scroll hijacking.
- Demo 4's `Unbounded` display typography, bright orange accents (`#f26b1d`), floating dark header capsule, oversized background wordmark marquees, and 3D `OrbitCarousel` tilt.
- Placeholder-only copy on `/insights` (replaced by Demo 5's verified trade notes while keeping Demo 1's 3 editorial streams).
- Demo 1's clipped mobile drawer and Demo 4's missing Vercel SPA fallback.
