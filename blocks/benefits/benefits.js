/**
 * benefits — tinted ("alt") band: eyebrow + section heading and a responsive grid
 * of benefit cards, each a title with a bullet list.
 *
 * Authoring rows (one cell each; classified by content):
 *   - eyebrow      text-only paragraph
 *   - heading      <h2> section title
 *   - card ×N      cell containing an <h3> + a <ul>
 */

export default async function decorate(block) {
  const rows = [...block.children];
  let eyebrow = '';
  let heading = null;
  const cards = [];

  rows.forEach((row) => {
    const cell = row.firstElementChild || row;
    if (cell.querySelector('h3')) {
      cards.push(cell);
    } else if (cell.querySelector('h2')) {
      heading = cell.querySelector('h2');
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
  grid.className = 'cardgrid';
  cards.forEach((cell) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.append(...cell.childNodes);
    grid.append(card);
  });
  wrap.append(grid);

  block.replaceChildren(wrap);
}
