/**
 * closing-cta — navy closing band: centered heading, supporting line and a single
 * accent CTA. Reused as the end-of-page CTA across pages.
 *
 * Authoring rows (one cell each; classified by content):
 *   - heading   <h2>
 *   - paragraph supporting copy
 *   - cta       <em><strong><a> → decorated as .btn.btn-accent (white on navy)
 */

export default async function decorate(block) {
  // Classify by CELL, not by <p> (#79).
  let heading = null;
  let copyText = '';
  let ctaCell = null;
  [...block.children].forEach((row) => {
    const cell = row.firstElementChild || row;
    const h = cell.querySelector('h2, h3');
    if (h) heading = h;
    else if (cell.querySelector('a')) ctaCell = cell;
    else if (cell.textContent.trim()) copyText = cell.textContent.trim();
  });

  const wrap = document.createElement('div');
  wrap.className = 'wrap';

  if (heading) {
    const h = document.createElement('h2');
    h.innerHTML = heading.innerHTML;
    wrap.append(h);
  }
  if (copyText) {
    const p = document.createElement('p');
    p.textContent = copyText;
    wrap.append(p);
  }
  if (ctaCell && ctaCell.querySelector('a')) {
    const actions = document.createElement('div');
    actions.className = 'actions';
    [...ctaCell.childNodes].forEach((n) => actions.append(n.cloneNode(true)));
    wrap.append(actions);
  }

  block.replaceChildren(wrap);
}
