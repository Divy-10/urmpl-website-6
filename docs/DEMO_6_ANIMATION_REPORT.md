# URMPL Demo 6 — Animation Implementation Report

## 1. Motion Philosophy

Following the Demo 5 design direction and senior management guidelines, animations in Demo 6 are subtle, fast (`180ms–550ms`), purposeful, and completely free of scroll hijacking, heavy 3D transforms, or custom cursor gimmicks.

All Framer Motion primitives are wrapped in `<MotionConfig reducedMotion="user">` inside `src/components/Layout.tsx`, and CSS animations/transitions are explicitly disabled under `@media (prefers-reduced-motion: reduce)` in `src/styles/index.css`.

---

## 2. Implemented Animations & Interactive Transitions

| Component / Section | Mechanism | Behavior & Purpose |
|---|---|---|
| **Hero Entrance (`HeroTextReveal`)** | Framer Motion (`opacity: 0 → 1`, `y: 14 → 0`, `480ms`) | Staggered `0.04s–0.36s` entrance for badge, H1, lead copy, CTAs, and trust strip. |
| **Hero Background Depth (`.hero-zoom`)** | CSS `@keyframes heroZoom` (`scale(1.06) → scale(1)`, `14s`) | Subtle slow settle on the Singapore maritime terminal visual. |
| **Editorial Image Parallax (`ParallaxFrame`)** | Framer Motion `useScroll` + `useTransform` (`-28px` to `+28px`) | Gentle depth shift on the About section aerial container yard image without scroll pinning. |
| **Company Statistics (`CountUp`)** | `IntersectionObserver` + eased `requestAnimationFrame` (`900ms`) | Counts verified metrics (`2006`, `20+`, `16`, `11`) when entering viewport. |
| **Scroll Reveals (`Reveal`)** | `IntersectionObserver` + passive `scroll` fallback + Framer Motion | Smooth `14px` upward reveal (`420ms`, capped `160ms` stagger). Passive scroll guard guarantees no section remains stuck invisible during rapid scrolling or anchor jumps. |
| **Product Mega Menu & Mobile Drawer** | Framer Motion `AnimatePresence` | `180ms` vertical slide/fade for desktop mega menu; `280ms` right-to-left slide for mobile drawer with backdrop fade. |
| **Featured Product Slider & Cards** | CSS smooth scroll + `group-hover:scale-105` + card lift | Smooth horizontal snap scrolling (`scroll-smooth`) with prev/next buttons, category tabs, and subtle image zoom on hover. |
| **Global Network Map (`TradeMap`)** | SVG `pathLength={1}` `stroke-dashoffset` draw + CSS `@keyframes hubPulse` | Connection arcs draw outward from Singapore Hub on scroll entry; hub emits a subtle radar ring; region filter pills dim non-matching lanes smoothly. |
| **5-Stage Trading Process (`ContainerVoyage`)** | Scroll-driven SVG transforms + sticky stage (`>=960px`) | Adapted from Demo 1: quay crane loads five color-coded stage containers (`01 Sourcing` → `05 Delivery`) onto the vessel as you scroll, then the vessel sails along the trade lane. Clicking any stage smoothly scrolls to its loading step; mobile and reduced-motion render the clean completed scene. |
| **Route Page Transitions (`Layout.tsx`)** | Framer Motion (`opacity: 0 → 1`, `y: 6 → 0`, `320ms`) | Clean, brisk fade-in transition across page navigation. |
| **Button Micro-Interactions (`.btn`, `.link-arrow`)** | CSS `cubic-bezier(0.22, 0.61, 0.36, 1)` | Arrow icon shifts `3px` right on hover; primary button adds subtle elevation shadow; active press gives `1px` tactile feedback. |

---

## 3. Verification Under Reduced Motion

Automated Playwright testing with `reducedMotion: 'reduce'` confirmed:
- Hero title renders immediately at `opacity: 1` (`reducedMotionPassed: true`).
- Slider, route changes, and map interactions snap cleanly without motion delay.
