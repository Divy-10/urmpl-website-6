# URMPL Demo 6 — Minimal Corporate Redesign Deliverables

**Branch**: `redesign/minimal-corporate` (branched from verified `main` checkpoint `28ecf99` / `8036a07`, without modifying remote `main` or reference demos `urmpl-1`, `urmpl-4`, `urmpl-5`)  
**Codebase**: `d:\urmpl-websites\urmpl-6`  
**Routes Preserved**: All **23 routes** preserved cleanly with zero broken links.

---

## 1. Visual Design System Transformation

| Token / Element | Previous Design (`8036a07`) | Redesigned Minimal Corporate System |
|---|---|---|
| **Palette & Surface Rhythm** | Alternating heavy `#102b46` dark slabs, bright `#eef4f8` blue washes, hero dark photo overlays, and boxed white cards. | **90% Pure White (`#ffffff`) & Paper Slate (`#f8fafc`)** separated by subtle hairlines (`#e6eaef`), **Institutional Navy (`#0d2238`)** footer/ink, and **1 controlled Cobalt accent (`#175cd3`)**. |
| **Header / TopBar** | Black `TopBar` strip + sticky header (`76px`) + 7 top-level links + 12-col Products Mega Menu with 6 photo thumbnails and promotional banner. | Single crisp `72px` white navbar (`border-b border-[#e6eaef]`): **Home · About Us · Products · Global Presence · Contact** + **`Request a Quote`** primary button. Compact 270–300px text dropdowns only. |
| **Typography & Weight** | Heavy `font-extrabold` display headings + pill badges + uppercase sub-cards on every grid item. | Disciplined `700` `Manrope` headings (`h1` `clamp(30px, 3.3vw, 44px)`), `text-wrap: balance`, plain small eyebrows without pill clutter, `Inter` `15.5px / 1.7` body copy. |
| **Motion** | Ken Burns hero zoom, parallax image wrappers, animated ticker counters, 360vh sticky quayside animation, hover float shadows. | Static hero clarity, static dignified credibility numbers, calm `0.32s` entrance reveals with generous `280px` trigger margin, `0.2s` CSS color/image transitions, full `reduced-motion` compliance. |

---

## 2. Existing vs. Redesigned Navigation Comparison

| Navigation Area | Previous Navbar (`7 links + CTA + TopBar`) | Redesigned Navbar (`5 links + CTA, No TopBar`) | Route Preservation |
|---|---|---|---|
| **Home** | Implicit via wordmark only | **Explicit `Home` link (`/`)** in both desktop bar & mobile drawer | `/` |
| **About & Capability** | Separate `About Us`, `Industries`, `How We Work` links | **`About Us` (`/about`)** compact dropdown: *Company Overview* (`/about`), *How We Work* (`/how-we-work`), *Industries Served* (`/industries`), *Careers* (`/careers`) | All 4 routes directly accessible |
| **Products** | Giant 12-column image Mega Menu | **`Products` (`/products`)** compact dropdown: *All Products & Search* + all **6 verticals** (`Textile Fibres & Yarns`, `Petrochemicals & Polymers`, `Chemicals`, `Minerals`, `Agro & Forest Products`, `Paper & Packaging`) | `/products`, `/products/:category`, `/products/:category/:slug` |
| **Global & Insights** | Separate `Global Network` + `Insights` top-level items | **`Global Presence` (`/global-network`)** compact dropdown: *Global Network & Map* (`/global-network`), *Insights & Trade Notes* (`/insights`) | Both routes + footer links |
| **Contact & Quote** | `Contact` + `Request a Quote` + TopBar `Request a Callback` | **`Contact` (`/contact`)** + **`Request a Quote` (`/request-quote`)** primary CTA | `/contact`, `/request-quote`, `?type=callback` |

---

## 3. Summary of Removed Visual Clutter

1. Removed the extra top utility strip (`TopBar`) and large image-heavy 12-column Products Mega Menu.
2. Replaced full-bleed dark gradient hero overlays (`PageHero`) across internal pages with clean, readable `#f8fafc` institutional headers and unobstructed photography inside content sections.
3. Consolidated Homepage from 11 dense/dark sections into **8 balanced, predominantly light sections**: Minimal Architectural Hero (unobstructed image split, zero overlay pills) → Company Introduction → 3×2 Product Portfolio (clean photos without corner badges) + Traded Codes row → Light Global Presence Map & Region Table → Hairline-divided Why URMPL → Static Business Credibility Strip → Request a Quote CTA → Minimal Footer.
4. Replaced the heavy 360vh sticky scroll-hijack block (`ContainerVoyage`) and prev/next carousel switcher on `How We Work` with a clean interactive 5-stage sequence + side-by-side Principal Trading vs Indenting layout.
5. Removed the spinning circular counter emblem (`2006 Established` widget on `About`), slider horizontal-card clutter on Homepage, metric pills inside feature cards, duplicated vertical photo grids on `Products`, and decorative `Demo 6` footer badge.

---

## 4. Production Build & Responsive Verification (`23 routes × 8 viewports = 184 checks`)

- **Build (`tsc -p tsconfig.json --noEmit && vite build`)**: Passed in `46.17s` (`2,675` modules):
  - `dist/assets/index-WhoE3Q66.css`: `77.06 kB` (`gzip: 21.83 kB`) — trimmed from `89.60 kB`
  - `dist/assets/index-T5pDmQxM.js`: `412.49 kB` (`gzip: 124.32 kB`) — trimmed from `444.50 kB`
  - `dist/assets/motion-BOR2r2Cb.js`: `127.57 kB` (`gzip: 42.00 kB`)
- **Playwright 8-Viewport Matrix (`1920`, `1440`, `1280`, `1024`, `768`, `430`, `390`, `360`)**: Verified in `docs/screenshots/redesign/redesign-audit.json` (`0` horizontal overflows, `0` console/page errors, `0` broken images, `0` heading defects, `0` invisible sections, `0` touch targets `< 36px`).
- **Interactive Checks Verified**: Explicit `Home` link visible (desktop & mobile drawer), `About Us` & `Products` compact dropdowns open on hover/click and close on `Escape`, `/products` live search (`"viscose"` → `Showing 3 commodities`), `/products/petrochemicals/pta` → `/request-quote` auto-populates `#f-product="pta"`, empty submit triggers `[role="alert"]`, `How We Work` Stage 03 interactive step activation.

---

## 5. Screenshots & Remaining Limitations

- **Before (`8036a07`) Screenshots**: `d:\urmpl-websites\urmpl-6\docs\screenshots\baseline\` and `docs\screenshots\after\`
- **Redesigned Screenshots**: `d:\urmpl-websites\urmpl-6\docs\screenshots\redesign\` (`1440px` Home, Nav Dropdown, About, Products, Product Detail, Industries, Global Network, How We Work, Contact, Request Quote; `768px` Home; `390px` Home, Mobile Drawer, Products, Product Detail)
- **Demo-Only Limitations**: Enquiry/callback forms validate inputs and display `Validated — Not Transmitted (Demo Mode)`. Live submission remains disabled until approved (`VITE_DEMO_MODE=false` + `VITE_CRM_WEBHOOK_URL`). Reference demos (`urmpl-1`, `urmpl-4`, `urmpl-5`) and remote Git `main` were left untouched.
