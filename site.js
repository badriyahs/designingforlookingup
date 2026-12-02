// The journal list, oldest first. Add one line per new entry: the Journal dropdown on every page is built from it,
// and clicking "Journal" opens the newest one.
const ENTRIES = [
  ['01', 'When up changes shape', 'journal/01-when-up-changes-shape.html'],
];

(() => {
  const base = document.currentScript.src.replace(/site\.js.*$/, '');
  const left = document.querySelector('.bar .left');
  const link = left && left.querySelector('a');
  if (!link) return;
  link.href = base + ENTRIES[ENTRIES.length - 1][2]; // "Journal" opens the newest entry

  const drop = document.createElement('div');
  drop.className = 'drop';
  drop.innerHTML = ENTRIES.map(([n, t, href]) => {
    const here = location.href.split('#')[0] === base + href ? ' aria-current="page"' : '';
    return `<a href="${base}${href}"${here}><span class="n">${n}</span><span>${t}</span></a>`;
  }).join('');
  left.appendChild(drop);

  // On touch screens there is no hover: the first tap on "Journal" opens the list, a tap elsewhere closes it.
  if (matchMedia('(hover: none)').matches) {
    link.addEventListener('click', e => { e.preventDefault(); left.classList.toggle('open'); });
    document.addEventListener('click', e => { if (!left.contains(e.target)) left.classList.remove('open'); });
  }
})();
