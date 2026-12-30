import { copy, getEngine, getList, load, setEngine, toggle } from './list.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const base = import.meta.env.BASE_URL;
document.querySelector('.tools').hidden = false;

// Day and night: the colours of the page and the hour in the scene.
const root = document.documentElement, time = document.querySelector('#time');
const showTime = () => time.setAttribute('aria-pressed', root.dataset.time === 'night');
time.addEventListener('click', () => {
  const change = () => { root.dataset.time = root.dataset.time === 'night' ? 'day' : 'night'; showTime(); dispatchEvent(new Event('time')); };
  try { localStorage.setItem('look-time', JSON.stringify(root.dataset.time === 'night' ? 'day' : 'night')); } catch { /* private window */ }
  if (document.startViewTransition && !still) document.startViewTransition(change); else change();
});
showTime();
const menu = document.querySelector('.menu');
addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); } });

// The slider moves the line. The pointer moves it too, without pressing, on a mouse.
function compare(box) {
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
document.querySelectorAll('[data-compare]').forEach(compare);

for (const tile of document.querySelectorAll('.tile')) {
  const frame = tile.querySelector('.frame');
  tile.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--x', `${Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))}%`);
  });
  tile.addEventListener('pointerleave', () => frame.style.removeProperty('--x'));
}

const find = document.querySelector('#look');
if (find) {
  const tiles = [...document.querySelectorAll('#find .tile')], count = document.querySelector('#count'), cost = document.querySelector('#cost');
  const filter = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean), chapter = document.querySelector('[name=chapter]:checked').value;
    let shown = 0;
    for (const t of tiles) {
      t.hidden = !words.every(w => t.dataset.words.includes(w)) || (cost.value !== '' && t.dataset.cost !== cost.value) || (chapter !== '' && t.closest('.chapter').dataset.chapter !== chapter);
      shown += !t.hidden;
    }
    document.querySelectorAll('.chapter').forEach(c => { c.hidden = !c.querySelector('.tile:not([hidden])'); });
    count.textContent = shown === tiles.length ? '' : shown ? `${shown} of ${tiles.length}` : 'Nothing matches. Try one plain word, such as flat, dark, water or slow.';
  };
  find.addEventListener('input', filter);
  cost.addEventListener('change', filter);
  document.querySelectorAll('[name=chapter]').forEach(r => r.addEventListener('change', () => { filter(); document.querySelector('#find').scrollIntoView({ block: 'start' }); }));
  filter();
}

const element = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

// Wide screens open a technique next to the wall. Phones go to its page.
const panel = document.querySelector('#panel'), wide = matchMedia('(min-width: 1000px)');
let shownSlug, cameFrom;
function closePanel() { panel.hidden = true; shownSlug = ''; document.querySelectorAll('.tile.open').forEach(t => t.classList.remove('open')); cameFrom?.focus({ preventScroll: true }); }
async function openPanel(slug, from) {
  const { terms } = await load(), t = terms.find(x => x.slug === slug);
  cameFrom = from; shownSlug = slug;
  document.querySelectorAll('.tile').forEach(x => x.classList.toggle('open', x.dataset.slug === slug));
  const [before, after] = t.pair.map((p, i) => element('img', { src: p.src, alt: `${i ? 'With' : 'Without'}: ${p.alt}`, className: i ? 'with' : '' }));
  const range = element('input', { type: 'range', min: 0, max: 100, value: 50 }); range.setAttribute('aria-label', `Compare without and with ${t.name}`);
  const box = element('div', { className: 'compare' }, element('div', { className: 'frame' }, before, after, element('span', { className: 'line' }), range)); compare(box);
  const close = element('button', { type: 'button', className: 'close', textContent: 'Close' }); close.onclick = closePanel;
  const add = element('button', { type: 'button', className: 'btn' }); add.dataset.add = slug; add.onclick = () => toggle(slug);
  const ask = element('pre', { textContent: t.ask }), copyAsk = element('button', { type: 'button', textContent: 'Copy the request' }); copyAsk.onclick = () => copy(copyAsk, t.ask);
  const engine = getEngine(), places = element('ul'); for (const [name, text] of Object.entries(t.engines)) if (!engine || engine === name) places.append(element('li', {}, element('strong', { textContent: `${name}: ` }), text));
  panel.replaceChildren(close, box, element('p', { className: 'sees', textContent: t.sees }), element('h2', { textContent: t.name }), element('p', { textContent: t.about }),
    element('div', { className: 'say' }, ask, copyAsk), places, element('p', {}, element('strong', { textContent: 'Watch out: ' }), t.watch),
    element('p', { className: 'acts' }, add, element('a', { href: t.href, textContent: 'Open the full page' })));
  panel.hidden = false; panel.scrollTop = 0; drawList(); panel.focus({ preventScroll: true });
}
const intercept = (e, slug, link) => { if (!panel || !wide.matches || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); shownSlug === slug ? closePanel() : openPanel(slug, link).catch(() => { location.href = link.href; }); };
if (panel) {
  document.querySelectorAll('#find .tile a').forEach(a => a.addEventListener('click', e => intercept(e, a.parentNode.dataset.slug, a)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden && !finder.open) closePanel(); });
}

for (const pre of document.querySelectorAll('.say pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy the request';
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.innerText.trim()); button.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren(pre); button.textContent = 'Selected. Press copy.'; }
    setTimeout(() => { button.textContent = 'Copy the request'; }, 1800);
  };
  pre.after(button);
}

// A plus on every picture and every technique page puts it on the list. The list is the bar at the bottom.
for (const box of document.querySelectorAll('[data-slug]')) {
  const b = element('button', { type: 'button', className: box.matches('.tile') ? 'add' : 'btn' });
  b.dataset.add = box.dataset.slug; b.dataset.name = box.dataset.name;
  b.addEventListener('click', () => toggle(b.dataset.add));
  box.matches('.tile') ? box.append(b) : box.prepend(b);
}
const dock = document.querySelector('#dock'), slots = document.querySelector('#slots');
let had = getList();
async function drawDock(list) {
  if (!dock) return;
  dock.hidden = false; dock.classList.toggle('empty', !list.length);
  document.querySelector('#dock-hint').hidden = list.length > 0;
  const go = document.querySelector('#dock-go'); go.hidden = !list.length; go.textContent = `Get the request (${list.length})`;
  const items = list.length ? (await load().catch(() => ({ terms: [] }))).terms : [], room = matchMedia('(max-width: 799px)').matches ? 3 : 8;
  const chosen = list.map(s => items.find(t => t.slug === s)).filter(Boolean), over = chosen.length - room;
  slots.replaceChildren(...chosen.slice(over > 0 ? over + 1 : 0).map(t => {
    const a = element('a', { href: t.href, title: t.name }, element('img', { src: t.image, alt: t.name }));
    a.addEventListener('click', e => intercept(e, t.slug, a));
    return element('li', { className: had.includes(t.slug) ? '' : 'new' }, a);
  }));
  if (over > 0) slots.prepend(element('li', { className: 'more', textContent: `+${over + 1}` }));
  while (slots.children.length < Math.min(room, 6)) slots.append(element('li', { className: 'free' }));
  had = list;
}
const drawList = () => {
  const list = getList();
  for (const b of document.querySelectorAll('[data-add]')) {
    const on = list.includes(b.dataset.add);
    b.setAttribute('aria-pressed', on);
    if (b.className === 'add') b.setAttribute('aria-label', `${b.dataset.name}: on my list`);
    else b.textContent = on ? 'On my list. Remove it' : 'Add to my list';
  }
  drawDock(list);
};
addEventListener('list', drawList);
drawList();

// Choose your engine once, and every page shows only that one.
const places = [...document.querySelectorAll('.term li')].filter(li => /^(Godot|three\.js|Blender):/.test(li.textContent));
if (places.length) {
  const box = document.createElement('fieldset');
  box.className = 'tabs';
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
