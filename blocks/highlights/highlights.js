/**
 * highlights — value-proposition band: eyebrow + section heading, a 3-up grid of
 * icon features (icon + title + copy), and a secondary CTA.
 *
 * Authoring rows (one cell each; classified by content):
 *   - eyebrow         text-only paragraph (no heading, no link)
 *   - heading         <h2> section title
 *   - feature ×3      cell containing an <h3> + a paragraph
 *   - cta             <em><a> → decorated as .btn.btn-secondary by the runtime
 *
 * Icons are fixed decorative chrome, inlined here and assigned by feature order.
 */

const ICONS = [
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/></svg>',
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
];

export default async function decorate(block) {
  const rows = [...block.children];
  let eyebrow = '';
  let heading = null;
  const features = [];
  let ctaCell = null;

  rows.forEach((row) => {
    const cell = row.firstElementChild || row;
    const h2 = cell.querySelector('h2');
    const h3 = cell.querySelector('h3');
    const link = cell.querySelector('a');
    if (h3) {
      features.push(cell);
    } else if (h2) {
      heading = h2;
    } else if (link) {
      ctaCell = cell;
    } else if (cell.textContent.trim()) {
      eyebrow = cell.textContent.trim();
    }
  });

  const wrap = document.createElement('div');
  wrap.className = 'wrap';

  const head = document.createElement('div');
  head.className = 'section-head';
  if (eyebrow) {
    const eb = document.createElement('p');
    eb.className = 'eyebrow';
    eb.textContent = eyebrow;
    head.append(eb);
  }
  if (heading) {
    const h = document.createElement('h2');
    h.innerHTML = heading.innerHTML;
    head.append(h);
  }
  wrap.append(head);

  const grid = document.createElement('div');
  grid.className = 'feat3';
  features.forEach((cell, i) => {
    const feat = document.createElement('div');
    feat.className = 'feat';
    const ic = document.createElement('div');
    ic.className = 'ic';
    ic.innerHTML = ICONS[i % ICONS.length];
    feat.append(ic, ...cell.childNodes);
    grid.append(feat);
  });
  wrap.append(grid);

  if (ctaCell && ctaCell.querySelector('a')) {
    const actions = document.createElement('div');
    actions.className = 'actions';
    [...ctaCell.childNodes].forEach((n) => actions.append(n.cloneNode(true)));
    wrap.append(actions);
  }

  block.replaceChildren(wrap);
}
