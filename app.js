// Fare sheet: switch the labels between the original Japanese and the translation.
const sheet = document.getElementById('sheet');
for (const b of document.querySelectorAll('.seg button')) {
  b.addEventListener('click', () => {
    const en = b.dataset.lang === 'en';
    sheet.classList.toggle('is-en', en);
    sheet.classList.toggle('is-ja', !en);
    for (const o of document.querySelectorAll('.seg button')) o.setAttribute('aria-pressed', String(o === b));
  });
}

// Copy email; if the clipboard is refused, select the address so Ctrl+C works.
const copy = document.querySelector('.copy');
const status = document.getElementById('copy-status');
if (copy) copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    copy.textContent = status.textContent = 'Copied';
  } catch {
    getSelection().selectAllChildren(document.getElementById('email'));
    copy.textContent = status.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => { copy.textContent = 'Copy'; status.textContent = ''; }, 2000);
});

// Links to a project (map rows, a shared URL) open its tile before the page scrolls to it.
const openTile = hash => {
  const t = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (t && t.matches('details')) { t.open = true; return t; }
};
openTile(location.hash)?.scrollIntoView();
addEventListener('hashchange', () => openTile(location.hash)?.scrollIntoView());
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) openTile(a.hash); });

// An opened tile moves to a full-width row; bring it back into view if it moved away.
for (const d of document.querySelectorAll('.tile')) d.addEventListener('toggle', () => {
  const top = d.getBoundingClientRect().top;
  // 64 px: the sticky header covers the top of the page
  if (d.open && (top < 64 || top > innerHeight * .5)) d.scrollIntoView({ block: 'start' });
});

// System map: a signal runs through one row at a time while the map is on screen.
// It holds while the pointer or focus is on the map, on Pause, and never runs with reduced motion.
const map = document.querySelector('.map');
const rows = [...map.children];
const pause = document.querySelector('.pause');
let live = -1, onScreen = false, held = false;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const step = () => {
  if (paused || held || !onScreen) return;
  rows[live]?.classList.remove('is-live');
  live = (live + 1) % rows.length;
  rows[live].classList.add('is-live');
};
setInterval(step, 3200);
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (live < 0) step(); }).observe(map);
map.addEventListener('pointerenter', () => { held = true; });
map.addEventListener('pointerleave', () => { held = false; });
map.addEventListener('focusin', () => { held = true; });
map.addEventListener('focusout', () => { held = false; });
pause.addEventListener('click', () => {
  paused = !paused;
  pause.textContent = paused ? 'Play' : 'Pause';
  if (paused) rows[live]?.classList.remove('is-live'); else step();
});
