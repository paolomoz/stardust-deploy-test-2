/**
 * app-download — split-media band: eyebrow + heading + lead + app-store badges on
 * the left, a product image on the right.
 *
 * Authoring rows (one cell each; classified by content):
 *   - eyebrow      text-only paragraph (first link-free, picture-free)
 *   - heading      <h2>
 *   - lead         paragraph
 *   - links        App Store + Google Play (plain <a>; rendered as badges)
 *   - <picture>    product image
 *
 * Badges are plain anchors styled per block, not EDS buttons.
 */

function badge(a) {
  const href = a.getAttribute('href') || '';
  const isApple = /itunes|apple/i.test(href);
  const small = isApple ? 'Download on the' : 'GET IT ON';
  const name = a.textContent.trim() || (isApple ? 'App Store' : 'Google Play');
  const icon = isApple
    ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.1 1-.3 2-1 2.8-.7.8-1.7 1.4-2.7 1.3-.1-1 .4-2 1-2.7.7-.8 1.8-1.4 2.7-1.4zM19 17.3c-.4 1-.6 1.4-1.1 2.3-.8 1.2-1.8 2.7-3.1 2.7-1.2 0-1.5-.8-3.1-.8-1.6 0-2 .8-3.1.8-1.3 0-2.3-1.4-3-2.6-2-3-2.2-6.6-1-8.5.9-1.4 2.3-2.2 3.6-2.2 1.3 0 2.2.8 3.3.8 1 0 1.7-.8 3.3-.8 1.1 0 2.3.6 3.2 1.7-2.8 1.5-2.4 5.5.7 6.6z"/></svg>'
    : '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2 14 12 3.6 21.8c-.4-.2-.6-.6-.6-1.1V3.3c0-.5.2-.9.6-1.1zM15.4 13.4l2.6 2.5-3.3 1.9-2-1.9 2.7-2.5zM16.7 12l3-2.8c.7.4.7 1.5 0 1.9l-1.4 1.3-1.6-1.4zM12.7 7.2l3.3 1.9-2.6 2.5-2.7-2.5 2-1.9z"/></svg>';
  const out = document.createElement('a');
  out.className = 'appbadge';
  out.href = a.href;
  out.innerHTML = `${icon}<span><small>${small}</small>${name}</span>`;
  return out;
}

export default async function decorate(block) {
  // Classify by CELL, not by <p> (#79).
  let media = null;
  let heading = null;
  const links = [];
  const textCells = [];
  [...block.children].forEach((row) => {
    const cell = row.firstElementChild || row;
    const pic = cell.querySelector('picture, img');
    const h = cell.querySelector('h2, h3');
    const cellLinks = cell.querySelectorAll('a');
    if (pic) media = pic;
    else if (h) heading = h;
    else if (cellLinks.length) links.push(...cellLinks);
    else if (cell.textContent.trim()) textCells.push(cell.textContent.trim());
  });
  const eyebrowText = textCells[0] || '';
  const leadText = textCells[1] || '';

  const split = document.createElement('div');
  split.className = 'split';

  const left = document.createElement('div');
  if (eyebrowText) {
    const eb = document.createElement('p');
    eb.className = 'eyebrow';
    eb.textContent = eyebrowText;
    left.append(eb);
  }
  if (heading) {
    const h = document.createElement('h2');
    h.innerHTML = heading.innerHTML;
    left.append(h);
  }
  if (leadText) {
    const lead = document.createElement('p');
    lead.className = 'lead';
    lead.textContent = leadText;
    left.append(lead);
  }
  if (links.length) {
    const badges = document.createElement('div');
    badges.className = 'appbadges';
    links.forEach((a) => badges.append(badge(a)));
    left.append(badges);
  }

  const right = document.createElement('div');
  right.className = 'media';
  if (media) right.append(media.closest('picture') || media);

  split.append(left, right);

  const wrap = document.createElement('div');
  wrap.className = 'wrap';
  wrap.append(split);
  block.replaceChildren(wrap);
}
