// The journal list, oldest first. Add one line per new entry: the Journal list on every page is built from it,
// and clicking "Journal" opens the newest one.
const ENTRIES = [
  ['01', 'When up changes shape', 'journal/01-when-up-changes-shape.html'],
  ['02', 'A light lid on a heavy base', 'journal/02-a-light-lid-on-a-heavy-base.html'],
  ['03', 'The ring of windows', 'journal/03-the-ring-of-windows.html'],
  ['04', 'Veils and canopies', 'journal/04-veils-and-canopies.html'],
  ['05', 'Weight on top', 'journal/05-weight-on-top.html'],
  ['06', 'A tent in Ramadan', 'journal/06-a-tent-in-ramadan.html'],
  ['07', 'The ceiling as a sky', 'journal/07-the-ceiling-as-a-sky.html'],
  ['08', 'Dark enough to see', 'journal/08-dark-enough-to-see.html'],
];

(() => {
  const base = document.currentScript.src.replace(/site\.js.*$/, '');
  const left = document.querySelector('.bar .left');
  const link = left && left.querySelector('a');
  if (!link) return;

  build();

  function build() {
    const list = ENTRIES;
    link.href = base + list[list.length - 1][2]; // "Journal" opens the newest entry

    const here = location.href.split('#')[0];
    const items = list.map(([n, t, href]) => {
      const cur = here === base + href ? ' aria-current="page"' : '';
      return `<a href="${base}${href}"${cur}><span class="n">${n}</span><span>${t}</span></a>`;
    }).join('');

    const drop = document.createElement('div');
    drop.className = 'drop';
    drop.innerHTML = items;
    left.appendChild(drop);

    // On a journal entry the list stays open. On narrower screens it sits above the entry instead.
    if (location.pathname.includes('/journal/')) {
      left.classList.add('pinned');
      const inline = document.createElement('nav');
      inline.className = 'entry-list';
      inline.setAttribute('aria-label', 'Journal entries');
      inline.innerHTML = items;
      const article = document.querySelector('.entry');
      if (article) article.prepend(inline);

      // Back and forth arrows at the foot of each entry, from the same list.
      const i = list.findIndex(([, , href]) => here === base + href);
      const pager = document.querySelector('.pager');
      if (pager && i > -1) {
        const arrow = d => `<svg class="arrow" viewBox="0 0 38 12" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
        const back = arrow('M37 6H2M7.5 1.2L2 6l5.5 4.8'), fwd = arrow('M1 6h35M30.5 1.2L36 6l-5.5 4.8');
        const prev = list[i - 1], next = list[i + 1];
        pager.innerHTML =
          (prev ? `<a class="prev" href="${base}${prev[2]}">${back}<span>${prev[1]}</span></a>` : `<a class="prev" href="${base}">${back}<span>Home</span></a>`) +
          `<span class="here">${list[i][0]}</span>` +
          (next ? `<a class="next" href="${base}${next[2]}"><span>${next[1]}</span>${fwd}</a>` : '<span></span>');
      }
      return;
    }

    // On touch screens there is no hover: the first tap on "Journal" opens the list, a tap elsewhere closes it.
    if (matchMedia('(hover: none)').matches) {
      link.addEventListener('click', e => { e.preventDefault(); left.classList.toggle('open'); });
      document.addEventListener('click', e => { if (!left.contains(e.target)) left.classList.remove('open'); });
    }
  }
})();
