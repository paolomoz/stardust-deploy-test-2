# ⚠️ FONT LICENSING REQUIRED BEFORE GOING LIVE

The webfonts in this folder are **proprietary, commercial typefaces** self-hosted
for brand-faithful fidelity during conversion/presales. **They are NOT cleared for
public production use as shipped.**

| File | Family | Foundry / owner | License status |
|---|---|---|---|
| `pp-formula-narrow-semibold.woff2` | PP Formula (Narrow Semibold) | Pangram Pangram Foundry | **Commercial — webfont license REQUIRED** |
| `univers-fiserv-light.woff2` | Univers for Fiserv (45 Light) | Monotype (custom Fiserv cut) | **Commercial — webfont license REQUIRED** |
| `univers-fiserv-regular.woff2` | Univers for Fiserv (55 Regular) | Monotype (custom Fiserv cut) | **Commercial — webfont license REQUIRED** |
| `univers-fiserv-bold.woff2` | Univers for Fiserv (65 Bold) | Monotype (custom Fiserv cut) | **Commercial — webfont license REQUIRED** |

## Before publishing to production (`*.aem.live`)

1. **Confirm a self-hosting / webfont-embedding license** exists for the served
   domain (with Fiserv brand/legal).
2. If confirmed → publish as-is.
3. If **not** confirmed → delete these `.woff2` files and the matching
   `@font-face` rules in `styles/styles.css`. The stacks then fall back to
   `"Arial Narrow"` (headings, condensed) and metric-matched `Arial` (body),
   which preserve the layout with no licensing exposure.

Self-hosting was an explicit project choice to keep the EDS page visually
identical to the prototype; this file is the standing reminder that the choice
carries a licensing obligation.
