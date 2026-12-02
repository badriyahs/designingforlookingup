// The journal, in reading order: each part has a name and its entries (title, page).
// Numbers (1, 1.1, 1.2 … 2, 2.1 …) are added automatically. To add an entry, add one line under its part.
// The Journal list on every page, the number on each entry and the arrows are all built from this.
const JOURNAL = [
  ['Intro', [
    ['When up changes shape', 'journal/when-up-changes-shape.html'],
    ['A light lid on a heavy base', 'journal/a-light-lid-on-a-heavy-base.html'],
    ['The ring of windows', 'journal/the-ring-of-windows.html'],
    ['Veils and canopies', 'journal/veils-and-canopies.html'],
    ['Weight on top', 'journal/weight-on-top.html'],
  ]],
  ['Chapter 1: Receiving', [
    ['A tent in Ramadan', 'journal/a-tent-in-ramadan.html'],
    ['The ceiling as a sky', 'journal/the-ceiling-as-a-sky.html'],
    ['Dark enough to see', 'journal/dark-enough-to-see.html'],
  ]],
];

(() => {
  const base = document.currentScript.src.replace(/site\.js.*$/, '');
  const left = document.querySelector('.bar .left');
  const link = left && left.querySelector('a');
  if (!link) return;

  // Flatten into numbered entries, in reading order.
  const entries = [];
  JOURNAL.forEach(([, items], p) => items.forEach(([t, href], e) => entries.push([`${p + 1}.${e + 1}`, t, href])));
  link.href = base + entries[0][2]; // "Journal" opens the first entry

  const here = location.href.split('#')[0].split('?')[0];
  const items = JOURNAL.map(([part, list], p) =>
    `<div class="part"><span class="n">${p + 1}</span><span>${part}</span></div>` +
    list.map(([t, href], e) => {
      const cur = here === base + href ? ' aria-current="page"' : '';
      return `<a class="sub" href="${base}${href}"${cur}><span class="n">${p + 1}.${e + 1}</span><span>${t}</span></a>`;
    }).join('')
  ).join('');

  const drop = document.createElement('div');
  drop.className = 'drop';
  drop.innerHTML = items;
  left.appendChild(drop);

  // On a journal entry the list stays open. On narrower screens it sits above the entry instead.
  if (location.pathname.includes('/journal/')) {
    left.classList.add('pinned');
    const inline = document.createElement('nav');
    inline.className = 'entry-list';
    inline.setAttribute('aria-label', 'Journal');
    inline.innerHTML = items;
    const article = document.querySelector('.entry');
    if (article) article.prepend(inline);

    const i = entries.findIndex(([, , href]) => here === base + href);
    if (i < 0) return;
    const no = document.querySelector('.entry .no');
    if (no) no.textContent = entries[i][0];

    // Back and forth arrows at the foot of each entry.
    const pager = document.querySelector('.pager');
    if (pager) {
      const arrow = d => `<svg class="arrow" viewBox="0 0 38 12" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
      const back = arrow('M37 6H2M7.5 1.2L2 6l5.5 4.8'), fwd = arrow('M1 6h35M30.5 1.2L36 6l-5.5 4.8');
      const prev = entries[i - 1], next = entries[i + 1];
      pager.innerHTML =
        (prev ? `<a class="prev" href="${base}${prev[2]}">${back}<span>${prev[1]}</span></a>` : `<a class="prev" href="${base}">${back}<span>Home</span></a>`) +
        `<span class="here">${entries[i][0]}</span>` +
        (next ? `<a class="next" href="${base}${next[2]}"><span>${next[1]}</span>${fwd}</a>` : '<span></span>');
    }
    return;
  }

  // On touch screens there is no hover: the first tap on "Journal" opens the list, a tap elsewhere closes it.
  if (matchMedia('(hover: none)').matches) {
    link.addEventListener('click', e => { e.preventDefault(); left.classList.toggle('open'); });
    document.addEventListener('click', e => { if (!left.contains(e.target)) left.classList.remove('open'); });
  }
})();
