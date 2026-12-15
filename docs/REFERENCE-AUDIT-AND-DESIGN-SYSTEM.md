# URMPL Demo 6 — Reference Website Audit, Feature Matrix & Design System

## 1. Reference Website Audit Summary

All three shortlisted concepts were inspected live in Chromium at desktop (`1440×900`) and mobile (`390×844`) viewports, alongside full source code analysis (`urmpl-1`, `urmpl-4`, `urmpl-5`).

### Reference Feature Comparison Matrix

| Dimension | Demo 1 (`urmpl-website-1.vercel.app`) | Demo 4 (`urmpl-website-4.vercel.app`) | Demo 5 (`urmpl-website-5-ef1l.vercel.app`) | **Demo 6 Decision** |
|---|---|---|---|---|
| **Visual Foundation** | Dark navy (`#06142a`–`#0a1f3c`) + sky blue (`#3ba4f2`), sharp `2px` corners, high-contrast industrial aesthetic | Deep charcoal navy (`#0e1c2a`), pill capsules (`999px`), bright orange (`#f26b1d`), heavy dark blocks | Crisp white (`#ffffff`), cool mist (`#eef4f8`), corporate blue (`#1765d1`), deep navy (`#102b46`), clean `4–6px` radii | **Retain Demo 5 foundation** with selective deep-navy `#102b46` focal bands (Map, Process, Footer) |
| **Typography** | `Archivo Variable` (expanded uppercase display) + `Inter Variable` | `Unbounded Variable` (heavy wide display) + `Inter Tight Variable` | `Manrope` (700/800 clean corporate headings) + `Inter` (body) | **Retain Demo 5 (`Manrope` + `Inter`)** for executive clarity and legibility |
| **Header & Navigation** | Transparent-to-white sticky header, 6 links, `Request a Quote` CTA; **no mega menu**; mobile drawer had clipping bug (`y ≈ 160px`) | Floating dark pill capsule + detached `Request a Quote` pill; **no mega menu**; desktop/mobile resize bug & contrast flicker | Top utility bar (phone, address, UEN, callback) + sticky white header + simple 3-item `Products` dropdown + clean slide-over mobile drawer | **Combine & Upgrade**: Demo 5 utility bar + sticky white header upgraded with a **Products Mega Menu** (all 6 verticals + active product quick-links) + clean mobile drawer |
| **Hero Section** | Full-bleed dark blue-hour port + line-by-line text reveal + scroll parallax + coordinates metadata | Full-bleed grey sea ship + staggered reveal + oversized wordmark marquee | Full-bleed port with left-to-right white gradient veil (`hero__veil`), badge, trust strip, dual CTAs, Ken Burns zoom | **Combine**: Demo 5's editorial gradient veil, badge & trust strip + Demo 1/4's smooth staggered text reveal & subtle parallax |
| **Company Stats** | 4-column verified facts strip (`2006`, `16` products, `11` markets / `5` regions, `2` trade models) | Embedded in pillar proof values (`2006`, `20` years) | Circular `2006` emblem + 3-row definition list in section 5 | **Combine**: Animated 4-metric verified stats strip below Hero + Demo 5's `2006` emblem inside Editorial About section |
| **Business Verticals** | All 6 verticals (2 active large panels + 4 in-preparation rows) | 3D `OrbitCarousel` cylinder (heavy perspective tilt) | 3 wide photo cards (`Textile Yarns`, `Petrochemicals`, `Supply Chain`) | **Redesign**: Clean 6-vertical photo grid (Demo 5 card polish + Demo 1's complete 6-vertical scope) |
| **Featured Products** | 2 static dark panels (8 petrochemical codes) + continuous ticker marquee | Horizontal `CodeRail` (text/code cards only, no product photos) + `Finder` search box | 6-card `3×2` grid with product photography, grade badges & applications | **Combine**: Interactive **Featured Products Slider** with category tabs, Demo 5 product photography, grade tags & direct quote pre-selection |
| **Global Network Map** | Interactive Pacific-centered SVG dotted world map (`TradeMap`) + 5 region filters + 11 verified markets | `HubRadial` radial hub diagram on `/global-network` only (absent from Home) | Not present | **Retain & Refine**: Demo 1's `TradeMap` with animated connection arcs & region filters, styled in Demo 5's `#102b46` navy & `#1765d1` blue |
| **Trading Process** | `440vh` scroll-pinned crane & ship SVG (`ContainerVoyage`) — heavy scroll pinning | `ProcessBranch` 5-stage staggered horizontal timeline (`01 Sourcing` → `05 Delivery`) | 6-step vertical/grid timeline on `/how-we-work` only | **Redesign**: Clean animated 5-stage timeline inspired by Demo 4 (`ProcessBranch`) without scroll hijacking or noisy dot fields |
| **Industries Served** | Interactive numbered list `01–08` with sticky hover image preview | Numbered row list `01–08` on Home + coverage matrix on `/industries` | 6 photo cards (`ind-card`) with icons on `/industries` | **Combine**: Interactive image cards with hover/selection cross-link on Home + full sector detail pages & coverage matrix |
| **Why Choose URMPL** | 4 numbered pillars (`Singapore-grade trust`, `Access to producers`, `Volume & continuity`, `Market knowledge`) | 4 light-grey pillar cards | 6 numbered commercial value points (`01–06`) | **Retain Demo 5's 6-pillar layout** enriched with verified Singapore milestones |
| **Insights** | `/insights` page with 3 editorial stream placeholders ("No articles yet") | Same placeholder streams | `/insights` page with 4 full practical trade notes + topic filter & accordion | **Retain Demo 5's 4 trade insight articles** + surface Insights preview section on Home |
| **Forms & Quote Flow** | 2-step RFQ (`?product=` pre-selection), field validation, honeypot, CRM-ready `submitEnquiry.ts`, honest demo notice | Same as Demo 1 | Single-page Enquiry / Contact / Callback forms with honest "Not sent — demo only" notice | **Combine**: 2-step / structured RFQ with automatic `?product=` pre-selection, CRM-ready `submitEnquiry` architecture & honest demo-mode notice |
| **Routing & Build** | SPA + SSR prerender (`react-router`) | Missing Vercel SPA rewrite (subpage reloads returned 404 status) | `vercel.json` SPA rewrite + clean Vite bundle | **Include `vercel.json` SPA rewrite** + complete TypeScript + SEO metadata |

---

## 2. Demo 6 Design System Specification

### Color Tokens
- **Brand Primary**: `--blue: #1765d1`, `--blue-600: #1257b8`, `--blue-50: #e8f0fb`, `--sky-400: #3ba4f2` (dark-surface accents & map lanes)
- **Corporate Navy**: `--navy: #102b46`, `--navy-900: #0b1f35`, `--navy-950: #081525`
- **Surfaces**: `--white: #ffffff`, `--section: #eef4f8`, `--mist: #f6f9fc`
- **Typography & Borders**: `--text: #171b22`, `--muted: #5c6672` (WCAG AA compliant contrast on `#ffffff` and `#eef4f8`), `--border: #e5e9ee`

### Typography Scale
- **Headings**: `Manrope` (weights 600, 700, 800), tight tracking (`-0.02em` on display, `-0.01em` on section titles)
- **Body**: `Inter` (weights 400, 500, 600), `15px–16px` base, `1.65–1.7` line-height
- **Mono/Spec Tags**: Tabular figures (`font-variant-numeric: tabular-nums`) for years, counts, coordinates, and UEN

### Elevation, Radii & Spacing
- **Radii**: `--radius-sm: 4px`, `--radius: 6px`, `--radius-lg: 8px` (architectural, non-SaaS)
- **Container**: `1200px` max-width (`24px` desktop gutter, `20px` mobile gutter)
- **Vertical Rhythm**: `96px` desktop section padding, `72px` tablet, `56px` mobile
- **Motion System**: Framer Motion (`<MotionConfig reducedMotion="user">`) + CSS transitions (`cubic-bezier(0.22, 0.61, 0.36, 1)`), 350ms–650ms durations, zero scroll hijacking, full `prefers-reduced-motion` compliance.
