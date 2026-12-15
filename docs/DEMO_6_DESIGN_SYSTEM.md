# URMPL Demo 6 — Design System Specification

## 1. Brand Identity & Logo Integrity

- **Entity**: United Raw Material Pte. Ltd. (`URMPL`)
- **UEN**: `200607763E` (Incorporated 30 May 2006, Singapore)
- **Principal Activity**: General wholesale trade (`SSIC 46900`) — International Trading & Indenting
- **Logo Handling**: Implemented via `BrandLogo.tsx` (`BRAND.logoSrc` hook in `src/data/company.ts`). Consistent with Demo 5, no unauthorized logo mark was invented or redesigned; when the official vector/raster asset is placed under `/public/brand/` and referenced in `BRAND.logoSrc`, it swaps in automatically across header, mobile drawer, and footer.

---

## 2. Color Tokens (`src/styles/index.css`)

| Token | Hex Value | Usage |
|---|---|---|
| `--blue` | `#1765d1` | Primary brand actions, active indicators, eyebrows, link arrows |
| `--blue-600` | `#1257b8` | Primary button hover state |
| `--blue-50` | `#e8f0fb` | Pill badges, icon badges, subtle selected product highlights |
| `--sky-400` | `#3ba4f2` | Dark-surface network map lanes, hub pulse, active region pills |
| `--sky-300` | `#9fd3fa` | Eyebrows on dark navy backgrounds |
| `--navy` | `#102b46` | Primary dark anchor sections (Global Network, About dark band), wordmark |
| `--navy-900` | `#0b1f35` | Secondary dark cards |
| `--white` | `#ffffff` | Primary canvas & card backgrounds |
| `--section` | `#eef4f8` | Alternating light cool-mist section backgrounds |
| `--mist` | `#f6f9fc` | Stats strip, form sidebars, subtle card fills |
| `--text` | `#171b22` | Primary headings & body copy |
| `--text-secondary` | `#39424e` | Lead paragraphs & secondary prose |
| `--muted` | `#5c6672` | Captions, metadata, secondary descriptions (WCAG AA compliant) |
| `--border` | `#e5e9ee` | Hairline structural borders |
| `--danger` | `#b42318` | Validation error text & alert borders |

---

## 3. Typography Scale

- **Display & Headings (`--font-head`)**: `'Manrope', 'Inter', system-ui, sans-serif` (weights 600, 700, 800; `-0.015em` tracking)
- **Body (`--font-body`)**: `'Inter', system-ui, sans-serif` (weights 400, 500, 600, 700; `15.5px` base, `1.7` line-height)
- **Fluid Scale**:
  - `h1`: `clamp(32px, 4vw, 48px)`, weight `800`, line-height `1.18`
  - `h2`: `clamp(26px, 2.9vw, 36px)`, weight `800`, line-height `1.18`
  - `h3`: `19px`, weight `700`
  - `.tabular`: `font-variant-numeric: tabular-nums` for UEN, years, coordinates, and counts.

---

## 4. Layout Grid, Radii & Elevation

- **Container (`--container`)**: `1200px` max-width (`24px` desktop gutter, `20px` mobile `<640px` gutter)
- **Section Vertical Spacing**: `96px` desktop, `72px` tablet (`<=1024px`), `56px` mobile (`<=640px`)
- **Border Radii**: `--radius-sm: 4px` (buttons, inputs, badges), `--radius: 6px` (cards, map frame, panels), `--radius-lg: 8px` (conversion container)
- **Shadows**: Hairline `1px solid #e5e9ee` borders as primary separation; soft elevation `--shadow: 0 12px 32px -12px rgba(16, 43, 70, 0.16)` on hover and active sticky cards.
