import { getEngine, getList, load, setEngine, toggle } from './list.js';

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
  tile.querySelector('a').addEventListener('click', () => { if (!still) frame.style.viewTransitionName = 'picture'; });
}
addEventListener('pageshow', () => document.querySelectorAll('.tile .frame').forEach(f => { f.style.viewTransitionName = ''; }));

const find = document.querySelector('#look');
if (find) {
  const tiles = [...document.querySelectorAll('#find .tile')], count = document.querySelector('#count');
  const filter = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
    const cost = document.querySelector('[name=cost]:checked').value, on = words.length > 0 || cost !== '';
    let shown = 0;
    for (const t of tiles) { t.hidden = !words.every(w => t.dataset.words.includes(w)) || (cost !== '' && t.dataset.cost !== cost); shown += !t.hidden; }
    document.querySelectorAll('.chapter').forEach(c => { c.hidden = !c.querySelector('.tile:not([hidden])'); });
    document.querySelector('#find').classList.toggle('filtered', on);
    count.textContent = !on ? '' : shown ? `${shown} of ${tiles.length}` : 'Nothing matches. Try one plain word, such as flat, dark, water or slow.';
  };
  find.addEventListener('input', filter);
  document.querySelectorAll('[name=cost]').forEach(r => r.addEventListener('change', filter));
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

// A plus on every picture and every technique page puts it on the list.
const adds = [...document.querySelectorAll('[data-slug]')].map(box => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = box.matches('.tile') ? 'add' : 'solid add-wide';
  b.addEventListener('click', () => toggle(box.dataset.slug));
  box.append(b);
  return [b, box];
});
const drawList = () => {
  const list = getList(), amount = document.querySelector('#amount');
  amount.hidden = !list.length;
  amount.textContent = list.length;
  for (const [b, box] of adds) {
    const on = list.includes(box.dataset.slug);
    b.setAttribute('aria-pressed', on);
    if (b.className === 'add') b.setAttribute('aria-label', `${box.dataset.name}: on my list`);
    else b.textContent = on ? 'On my list. Remove it' : 'Add to my list';
  }
};
addEventListener('list', drawList);
drawList();

// Choose your engine once, and every page shows only that one.
const places = [...document.querySelectorAll('.term li')].filter(li => /^(Godot|three\.js|Blender):/.test(li.textContent));
if (places.length) {
  const box = document.createElement('fieldset');
  box.className = 'filter';
  box.innerHTML = '<legend class="sr">Show</legend>' + ['', 'Godot', 'three.js', 'Blender'].map(e => `<label><input type="radio" name="engine" value="${e}"><span>${e || 'All'}</span></label>`).join('');
  const show = () => places.forEach(li => { li.hidden = getEngine() !== '' && !li.textContent.startsWith(getEngine()); });
  box.addEventListener('change', e => { setEngine(e.target.value); show(); });
  box.querySelector(`[value="${CSS.escape(getEngine())}"]`)?.click();
  places[0].parentNode.before(box);
  show();
}

// Search from any page with / or Ctrl K.
const finder = document.querySelector('#finder'), field = finder.querySelector('input'), hits = finder.querySelector('#hits'), none = finder.querySelector('#nothing');
const opener = document.querySelector('#search');
opener.hidden = false;
let all = [], at = 0;
const mark = i => {
  const rows = [...hits.children];
  if (!rows.length) return field.removeAttribute('aria-activedescendant');
  at = (i + rows.length) % rows.length;
  rows.forEach((r, n) => r.setAttribute('aria-selected', n === at));
  rows[at].scrollIntoView({ block: 'nearest' });
  field.setAttribute('aria-activedescendant', rows[at].id);
};
const search = () => {
  const words = field.value.toLowerCase().split(/\s+/).filter(Boolean);
  const score = t => words.reduce((sum, w) => {
    const n = t.name.toLowerCase();
    const s = n.startsWith(w) ? 9 : n.includes(w) ? 6 : t.sees.toLowerCase().includes(w) ? 4 : (t.about ?? '').toLowerCase().includes(w) ? 1 : -99;
    return sum + s;
  }, 0);
  const found = all.map(t => [score(t), t]).filter(([s]) => s >= 0).sort((a, b) => b[0] - a[0]).slice(0, 12);
  hits.replaceChildren(...found.map(([, t], i) => {
    const li = document.createElement('li'), a = document.createElement('a'), name = document.createElement('strong'), see = document.createElement('span');
    li.role = 'option'; li.id = `hit-${i}`; a.href = t.href; a.tabIndex = -1; name.textContent = t.name; see.textContent = t.sees;
    if (t.image) { const img = new Image(96, 54); img.src = t.image; img.alt = ''; a.append(img); } else a.append(document.createElement('i'));
    const text = document.createElement('div'); text.append(name, see); a.append(text); li.append(a);
    return li;
  }));
  none.textContent = found.length || !all.length ? '' : 'Nothing matches. Try one plain word, such as flat, dark or slow.';
  mark(0);
};
const openFinder = async () => {
  if (finder.open) return;
  finder.showModal(); field.select();
  if (all.length) return;
  try { const d = await load(); all = [...d.terms, ...d.pages]; search(); } catch { none.textContent = 'The search could not load. Check your connection.'; }
};
opener.addEventListener('click', openFinder);
field.addEventListener('input', search);
finder.addEventListener('click', e => { if (e.target === finder) finder.close(); });
field.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === 'Enter') { e.preventDefault(); hits.children[at]?.querySelector('a').click(); }
});
addEventListener('keydown', e => {
  const typing = e.target.closest?.('input:not([type=range], [type=checkbox], [type=radio]), textarea, select');
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openFinder(); }
});
