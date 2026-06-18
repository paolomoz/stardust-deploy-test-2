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

## Fonts — DECISION (self-host + licensing alert)
The prototype names **proprietary, commercial** faces: **PP Formula** (Pangram Pangram) and **Univers for Fiserv** (Monotype custom cut). Per the project's standing preference, these are **self-hosted for brand-faithful fidelity** rather than degraded to Arial — the `.otf` were converted to latin `woff2` (28–45 KB) into `styles/fonts/` and declared via `@font-face` in `styles.css`; the `--*-font-family` tokens point at them.

**⚠️ Licensing obligation:** self-hosting commercial fonts on a public domain requires a webfont/embedding license. The page **must not be published to production (`aem.live`) until Fiserv confirms the license**. The alert lives in three places: a banner comment atop `styles/styles.css`, `styles/fonts/LICENSING.md`, and this log. If licensing can't be confirmed, delete the `.woff2` + `@font-face` rules and the stacks fall back to `"Arial Narrow"` (headings) / metric-matched `Arial` (body).

**Fallbacks (when webfonts absent):** display/heading stack falls back to **`Arial Narrow`** (condensed — preserves PP Formula's narrow proportions; plain Arial was a width-class mismatch, ~16% wider). Body falls back to a **metric-matched `Arial`** (`size-adjust:121.2%; ascent:81.6%; descent:20.63%` computed from Univers Light vs Arial) so the `body.session` swap is shiftless. `head.html` stays untouched; no font preloads. Headings use `font-display:swap` (direct token reference, not session-gated — minor swap accepted per skill #12).

## Images
`img/cardvalet/hero-home.png` and `img/cardvalet/cv-card.jpg` committed as authored content images, referenced fully-qualified to the branch preview host. Hero bg uses `object-fit: cover` (Step-10 `STRETCHED IMAGE` is justified, #45a).

## Step-10 diff verdict
content-diff: symmetric counts (13 headings / 3 eyebrows / 6 CTAs / 14 body both sides). The 2 🔴 `MISSING CTA "Google Play"` are a text-matcher artifact — the prototype's `▶` glyph was replaced by a proper SVG play icon; the link + labels are present. No real dropped/mis-slotted content.

## Chrome
Header (sticky nav + brand + "Get the App") and footer (navy 4-col + legal) are static fragments. Mobile menu re-implemented CSS-only (checkbox hack) since fragment `<script>` is inert. Nav/footer links rewritten root-relative (`/benefits`, `/how-it-works`, `/about-us`, `/privacy-notice`) — those pages are not yet converted, so those links 404 until deployed.
