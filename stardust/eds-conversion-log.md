# EDS conversion log — CardValet (home)

Source prototype: `migrate-cardvalet/stardust/prototypes/home-proposed.html`
Target: DA `paolomoz/stardust-deploy-test-2`, code branch `cardvalet-home`, content path `/` (`index`).

## Runtime
Project arrived as **vanilla aem-boilerplate**; ran the **AuthorKit runtime bootstrap**:
- Ported `scripts/{ak,scripts,lazy,postlcp}.js`, `scripts/utils/*`, `tools/**`, `deps/**`, `head.html`, `blocks/fragment`, `blocks/section-metadata`, `.hlxignore` from `aemsites/author-kit@main`.
- Removed `scripts/{aem,delayed}.js`, `blocks/{header,footer,cards,columns,widget,hero}`, `styles/{fonts,lazy-styles}.css`, orphaned `fonts/roboto-*`.
- **Static-fragment chrome**: rewrote `postlcp.js` to fetch `fragments/{header,footer}.html` and inject verbatim, setting `el.className` before `innerHTML` (#21). Removed the `utils/footer.js` block-load from `lazy.js` (#4) and deleted the file.
- `.eslintignore` covers the vendored runtime (airbnb vs helix mismatch, #6); `.stylelintignore` covers vendored blocks. `npm run lint` is clean for authored code.

## Blocks (one per prototype `<section>`)
| Block | Prototype section | Notes |
|---|---|---|
| `hero` | `hero` | full-bleed image bg + navy gradient overlay, page `<h1>`, lead, app badges |
| `highlights` | `highlights` | eyebrow + h2, 3 icon features (inline SVG), secondary CTA |
| `benefits` | `benefits` (`.alt`) | grey surface, eyebrow + h2, 5 bullet cards |
| `app-download` | `app-download` | split: eyebrow/h2/lead/badges + product image |
| `closing-cta` | `closing-cta` (`.ctaband`) | navy band, h2 + copy + accent CTA (reusable end-of-page CTA) |

All blocks **classify fields by CELL/`textContent`, never `querySelectorAll('p')`** (#79) — the off-pipeline harness has bare text in cells. Buttons use the EDS strong/em convention (primary/secondary/accent); app-store badges are plain anchors styled per block (not buttons). Each block recreates the prototype's `.wrap` max-width container (#13).

## Fonts — DECISION
The prototype names **proprietary, non-redistributable** faces: **PP Formula** (Pangram Pangram, commercial) and **Univers for Fiserv** (Monotype custom cut). Per the skill (principle 2 / anti-pattern 10) these are NOT self-hosted. Stacks fall back to **Arial** (sans brand). No brand woff2 is shipped, so there is **zero CLS** (no font swap) and `head.html` is untouched. Consequence: headings render in Arial in EDS where the prototype shows the brand display face — this is the single intentional visual divergence (the Step-10 `FONT MISMATCH`/`FONT FORK` flags are expected and justified). If Fiserv provides a webfont license, drop the woff2 into `styles/fonts/`, add `@font-face` + a metric-matched fallback, and point the `--*-font-family` tokens at them.

## Images
`img/cardvalet/hero-home.png` and `img/cardvalet/cv-card.jpg` committed as authored content images, referenced fully-qualified to the branch preview host. Hero bg uses `object-fit: cover` (Step-10 `STRETCHED IMAGE` is justified, #45a).

## Step-10 diff verdict
content-diff: symmetric counts (13 headings / 3 eyebrows / 6 CTAs / 14 body both sides). The 2 🔴 `MISSING CTA "Google Play"` are a text-matcher artifact — the prototype's `▶` glyph was replaced by a proper SVG play icon; the link + labels are present. No real dropped/mis-slotted content.

## Chrome
Header (sticky nav + brand + "Get the App") and footer (navy 4-col + legal) are static fragments. Mobile menu re-implemented CSS-only (checkbox hack) since fragment `<script>` is inert. Nav/footer links rewritten root-relative (`/benefits`, `/how-it-works`, `/about-us`, `/privacy-notice`) — those pages are not yet converted, so those links 404 until deployed.
