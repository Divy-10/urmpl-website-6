# URMPL Demo 6 — Final QA & Performance Report

## 1. Test Environment & Scope

- **Tooling**: TypeScript (`tsc --noEmit`), Vite 7 production bundler, and automated Chromium Playwright Core (`scripts/qa.mjs` + `verify-contact.mjs` + `verify-voyage.mjs`) running against `vite preview`.
- **Target Viewports Tested (6)**: `1920px` desktop, `1440px` desktop, `1024px` laptop, `768px` tablet, `390px` mobile, `360px` mobile.
- **Routes Audited (23)**: `/`, `/about`, `/products`, `/products/textile-yarns`, `/products/petrochemicals`, `/products/chemicals`, `/products/minerals`, `/products/agro`, `/products/packaging`, `/products/petrochemicals/pta`, `/products/textile-yarns/cotton-yarn`, `/industries`, `/industries/synthetic-fibres`, `/industries/weaving-texturising`, `/global-network`, `/how-we-work`, `/insights`, `/careers`, `/contact`, `/request-quote`, `/request-quote?type=callback`, `/privacy-policy`, `/terms`.
- **Total Viewport × Route Matrix Sweeps**: `6 × 23 = 138` full page audits plus targeted `6 × 2 = 12` `ContainerVoyage` verification sweeps across `/` and `/how-we-work`.

---

## 2. Build & Bundle Metrics

- **TypeScript (`tsc -p tsconfig.json --noEmit`)**: **Passed** (0 errors).
- **Production Build (`vite build`)**: **Passed** in `19.27s` (2,677 modules transformed).
  - `dist/index.html`: `1.35 kB` (gzip `0.63 kB`)
  - `dist/assets/index-*.css`: `89.09 kB` (gzip `23.69 kB`)
  - `dist/assets/vendor-*.js`: `51.52 kB` (gzip `18.22 kB`)
  - `dist/assets/motion-*.js`: `135.98 kB` (gzip `45.06 kB`)
  - `dist/assets/index-*.js`: `443.35 kB` (gzip `133.17 kB`)
- **Desktop (`1440×900`) Homepage Load Timing (`networkidle` in local preview)**: `1406 ms` (`height: 9399px`).

---

## 3. Automated & Visual QA Results

| Verification Check | Result | Notes |
|---|---|---|
| **Horizontal Overflow Across 138 Sweeps** | **Passed (0 overflows)** | Fixed earlier CSS layer precedence (`.btn` overriding `.hidden` at 390px), `1024px` `<select>` min-width, `360px` `exp-graphic` arc padding, and `/industries` table `.sr-only` positioning. |
| **1 `<h1>` Per Page & SEO Metadata** | **Passed (23/23 routes)** | Verified unique `<title>` containing `URMPL` and populated `<meta name="description">`. |
| **Image Loading & Decoding** | **Passed (0 broken images)** | All WebP studio and industrial images decoded with `naturalWidth > 0`. |
| **Scroll Reveals Visibility (`opacity >= 0.9`)** | **Passed (0 invisible blocks)** | Verified programmatically across all 138 sweeps and visually in full-page screenshots. |
| **Internal Links Audit** | **Passed (71/71 resolved)** | `deadLinks: []` — zero 404s across all internal routes. |
| **External Links Check** | **Verified (3 targets)** | `tel:+6563231721`, Google Maps Singapore Vertex link, `https://www.linkedin.com/company/urmpl` (`rel="noopener noreferrer"`). |
| **Desktop Mega Menu** | **Passed** | Opens cleanly on hover/click, displays all 6 verticals & 8 key commodities, closes on `Escape` or outside click. |
| **Mobile Drawer (`390px` & `360px`)** | **Passed** | Full-height fixed drawer (`z-[120]`), zero clipping, working `Products` accordion and `Escape` key close. |
| **Product Search & Category Filters** | **Passed** | Searching `"viscose"` matches all 3 viscose commodities (`VFY`, `VSY`, `PV`); vertical filter tabs update cleanly. |
| **Product Detail → Auto-Quote Selection** | **Passed** | Clicking `Request a Quote for PTA` on `/products/petrochemicals/pta` opens `/request-quote?product=petrochemicals%2Fpta` and pre-selects `petrochemicals` + `pta`. |
| **Form Validation & Honest Demo Mode** | **Passed** | Empty submit displays accessible `role="alert"` summary; valid submit displays `Validated — Not Transmitted (Demo Mode)` (verified on both `/request-quote` and `/contact`). |
| **Direct Route Reload (`/products/petrochemicals/pta`)** | **Passed** | `page.reload()` renders full page cleanly; `vercel.json` includes SPA rewrite for Vercel deployments. |
| **Reduced Motion (`reducedMotion: 'reduce'`)** | **Passed** | Verified immediate visibility (`opacity: 1`) without motion delay; `ContainerVoyage` switches to its calm docked visual state. |
| **`ContainerVoyage` Quayside Timeline (`/` & `/how-we-work`)** | **Passed (12 sweeps)** | Verified `0` overflows and `0` console errors across all 6 viewports (`1920`, `1440`, `1024`, `768`, `390`, `360`), interactive Stage 03 (`Commercial Coordination`) `aria-current="step"` activation, and SVG layer order (carried containers render cleanly in front of crane frame). |
| **Console / Network Errors** | **Passed (Verified)** | Zero runtime or console errors on `/` and `/how-we-work` across all 6 viewports and across the `verify-contact.mjs` re-check. |

---

## 4. Untested / Demo-Only Limitations

1. **Live CRM Webhook Submission**: Forms operate in demo mode (`VITE_DEMO_MODE !== 'false'`) and do not POST to a live backend. Live transmission requires setting `VITE_DEMO_MODE=false` and `VITE_CRM_WEBHOOK_URL=https://...` in production environment variables.
2. **Walkthrough Video Recording**: Automated `.webm` video recording was skipped because Playwright's local `ffmpeg` binary (`ffmpeg-1013`) is not installed on this workstation; high-resolution PNG screenshots were captured and visually inspected instead.
3. **Vercel Production Deployment**: Configured via `vercel.json`, not deployed so existing reference deployments remain untouched.
