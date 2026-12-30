const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The slider moves the line. The pointer moves it too, without pressing, on a mouse.
for (const box of document.querySelectorAll('[data-compare]')) {
  const range = box.querySelector('input');
  const move = x => { box.classList.add('held'); box.style.setProperty('--x', `${Math.max(0, Math.min(100, x))}%`); };
  range.addEventListener('input', () => move(+range.value));
  range.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = range.getBoundingClientRect();
    range.value = (e.clientX - r.left) / r.width * 100;
    move(+range.value);
  });
}

// On the home page, tiles wipe with the pointer. Without a pointer, CSS wipes them on scroll.
for (const tile of document.querySelectorAll('.tile')) {
  const frame = tile.querySelector('.frame');
  tile.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = frame.getBoundingClientRect();
    frame.style.animation = 'none';
    frame.style.setProperty('--x', `${Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))}%`);
  });
  tile.addEventListener('pointerleave', () => { frame.style.animation = ''; frame.style.removeProperty('--x'); });
  // The clicked picture grows into the picture at the top of the next page.
  tile.addEventListener('click', () => { if (!still) frame.style.viewTransitionName = 'picture'; });
}
addEventListener('pageshow', () => document.querySelectorAll('.tile .frame').forEach(f => { f.style.viewTransitionName = ''; }));

const find = document.querySelector('#look');
if (find) {
  const tiles = [...document.querySelectorAll('#find .tile')], count = document.querySelector('#count');
  const filter = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const t of tiles) { t.hidden = !words.every(w => t.dataset.words.includes(w)); shown += !t.hidden; }
    document.querySelectorAll('.chapter').forEach(c => { c.hidden = !c.querySelector('.tile:not([hidden])'); });
    document.querySelector('#find').classList.toggle('filtered', words.length > 0);
    count.textContent = !words.length ? '' : shown ? `${shown} of ${tiles.length}` : 'Nothing matches. Try one plain word, such as flat, dark, water or slow.';
  };
  find.addEventListener('input', filter);
  document.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => { find.value = b.dataset.try; filter(); find.focus(); }));
  filter();
}

for (const pre of document.querySelectorAll('.say pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.innerText.trim()); button.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren(pre); button.textContent = 'Selected. Press copy.'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 1800);
  };
  pre.after(button);
}
