# Livora

A premium, responsive SaaS-style homepage for **Livora**, a fictional platform concept that helps people discover compatible roommates, cooks, and household help based on location, budget, and lifestyle fit.

Built for the Acdyon Technologies Frontend Challenge — Part 2: The Premium Home Page.

> **Note on content:** Livora is a fictional product concept. All profiles, match percentages, prices, and interface data on this page are example data used to demonstrate the interface — not real users, real testimonials, or real statistics.

---

## Features

- Sticky navigation bar that blurs on scroll, with an animated mobile hamburger menu
- Hero section with a floating, interactive **3D-style product mockup** built with CSS 3D transforms (`perspective`, `rotateX`, `rotateY`)
- **Mouse-follow parallax** on the hero mockup (desktop only — automatically disabled on touch devices and when `prefers-reduced-motion` is set)
- A working **micro-interaction**: clicking "Find Your Match" runs a short front-end "searching → match found" sequence on the mockup
- Floating compatibility/budget/location cards around the hero mockup
- Product showcase section with overlapping cards and a scroll-reveal entrance
- Four-card features grid with restrained hover animation
- Three-step "How It Works" timeline
- A fully **interactive filter demo** (location, service type, budget slider) that re-renders example profile cards live with vanilla JavaScript — no backend
- Final CTA section with an animated gradient background
- Minimal footer with product/company/legal link groups
- Hidden easter egg (click the "Livora" logo five times)
- Scroll-reveal animations throughout, respecting `prefers-reduced-motion`
- No fake testimonials, no fake user counts, no fake company logos — see [DECISIONS.md](./DECISIONS.md) for more on this

---

## Technology used

- **HTML5** — semantic structure, ARIA attributes for the mobile menu and live regions
- **CSS3** — custom properties (design tokens), Grid, Flexbox, `clamp()`, `backdrop-filter`, gradients, keyframe animations, media queries
- **Vanilla JavaScript** — no frameworks, no build step, no dependencies

Fonts are loaded from Google Fonts (Fraunces for display type, Inter for body/UI text) via a standard `<link>` tag.

---

## Project structure

```
/livora
  index.html
  style.css
  script.js
  README.md
  DECISIONS.md
  /assets
    /images
    /icons
```

The `/assets` folder is included for structure but is currently empty — every visual in this build is produced with CSS/SVG rather than raster images, to keep the page lightweight.

---

## How to run locally

No build step or server is required.

1. Download or clone the project folder.
2. Open `index.html` directly in a browser, **or** serve it locally for the most accurate experience (recommended, since some browsers restrict certain features on `file://` URLs):

   ```bash
   cd livora
   python3 -m http.server 8080
   ```

   Then visit `http://localhost:8080` in your browser.

---

## Responsive breakpoints

Tested at 390px, 768px, 1024px, and 1440px with no horizontal scrolling.

| Breakpoint | Behavior |
|---|---|
| **≤ 400px** (e.g. 390px) | Single-column hero, stacked CTAs, hamburger nav, one-column feature/showcase/timeline grids, scaled-down mockup |
| **≤ 768px** | Hamburger navigation, single-column sections, floating hero cards hidden to avoid clutter, reduced 3D tilt |
| **≤ 1024px** | Two-column grids where they still fit, hero collapses to a single centered column |
| **≥ 1440px** | Full two-column hero, four-column feature grid, three-column showcase/timeline, floating cards visible |

---

## Interactive features

- **Sticky nav scroll state** — adds a blurred background once the page scrolls
- **Mobile menu** — opens/closes with a smooth height transition
- **3D mockup parallax** — the dashboard tilts gently toward the cursor on desktop
- **"Find Your Match" micro-interaction** — both the hero button and the mockup's own button trigger a short searching → match-found sequence
- **Filter demo** — changing location, service type, or the budget slider re-renders a set of example profile cards instantly
- **Scroll reveal** — sections fade/slide into view once scrolled into the viewport, using `IntersectionObserver`
- **Easter egg** — click the "Livora" wordmark five times

---

## Deployment instructions

This is a static site with no server-side dependencies, so it can be deployed to any static host:

- **Netlify / Vercel** — drag and drop the `livora` folder (or connect the repo) and deploy; no build command is needed.
- **GitHub Pages** — push the folder to a repository and enable Pages on the branch/root directory.
- **Any static file host** (S3 + CloudFront, Cloudflare Pages, etc.) — upload `index.html`, `style.css`, `script.js`, and `/assets` as-is.

No environment variables, API keys, or backend services are required.
