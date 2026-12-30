import { copy, getList, setList } from '../list.js';
import { live, looks } from './list.js';

const $ = id => document.getElementById(id), stage = $('stage'), boxes = [...document.querySelectorAll('#switches li input')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 799px)').matches;
const good = live.filter(l => !l.extra).map(l => l.slug);
let world, playing, on = new Set();

const say = slug => { const row = boxes.find(b => b.value === slug)?.closest('li'); if (!row) return; $('sees').textContent = row.dataset.sees; $('name').textContent = row.dataset.name; $('read').href = row.querySelector('a').href; $('words').hidden = false; $('words').classList.remove('new'); void $('words').offsetWidth; $('words').classList.add('new'); };
const clock = h => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.round(h % 1 * 60) % 60).padStart(2, '0')}`;
const showHour = () => { const h = +$('hour').value; $('clock').textContent = clock(h); $('hour').setAttribute('aria-valuetext', clock(h)); };
let saving;
const save = () => { clearTimeout(saving); saving = setTimeout(() => history.replaceState(null, '', `#t=${$('hour').value}&on=${[...on]}`), 250); };
function set(next, keep) {
  on = new Set(next); boxes.forEach(b => { b.checked = on.has(b.value); });
  world?.set(on); $('total').textContent = `${on.size} of ${boxes.length} on`; $('tolist').disabled = !on.size;
  if (!keep) save();
}
const hour = h => { $('hour').value = h; showHour(); world?.setHour(+$('hour').value); };
const stop = () => { clearInterval(playing); playing = 0; $('play').textContent = 'Build it up again'; };
function play() {
  stop(); set([], true); $('play').textContent = 'Stop'; let i = 0;
  const step = () => { if (i >= good.length) { stop(); save(); return; } set([...on, good[i]], true); say(good[i]); i++; };
  playing = setInterval(step, 850);
}
const act = fn => (...a) => { stop(); document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', false)); fn(...a); };

boxes.forEach(b => b.addEventListener('change', act(() => { set(boxes.filter(x => x.checked).map(x => x.value)); say(b.value); })));
document.querySelectorAll('[data-look]').forEach(b => b.addEventListener('click', act(() => { const l = looks[b.dataset.look]; hour(l.hour); set(l.on); b.setAttribute('aria-pressed', true); $('words').hidden = true; })));
$('play').addEventListener('click', () => { if (playing) { stop(); save(); } else play(); });
$('none').addEventListener('click', act(() => set([])));
$('hour').addEventListener('input', () => { hour($('hour').value); save(); });
$('split').addEventListener('input', () => { stage.style.setProperty('--split', `${$('split').value}%`); world?.setSplit($('split').value / 100); });
$('still').addEventListener('change', () => world?.freeze($('still').checked));
$('tolist').addEventListener('click', () => { setList([...getList(), ...on]); location.href = $('tolist').dataset.href; });
$('link').addEventListener('click', () => { clearTimeout(saving); copy($('link'), `${location.origin}${location.pathname}#t=${$('hour').value}&on=${[...on]}`); });
$('photo').addEventListener('click', async () => { const blob = await world?.picture(); if (!blob) return; const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'name-the-look.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });

const known = s => (s ?? '').split(',').filter(x => boxes.some(b => b.value === x));
async function begin() {
  const q = new URLSearchParams(location.hash.slice(1)), only = known(q.get('only'))[0], t = parseFloat(q.get('t'));
  hour(t >= 12 && t <= 24 ? t : 18.2);
  try {
    const { start } = await import('./engine.js');
    await new Promise(r => setTimeout(r, 30));
    world = start($('view'), { small, onFrame: s => { $('fps').textContent = Math.round(s.fps); $('calls').textContent = s.calls; $('tris').textContent = s.triangles > 1e6 ? `${(s.triangles / 1e6).toFixed(1)}M` : `${Math.round(s.triangles / 1e3)}k`; } });
  } catch (e) { console.warn(e); stage.classList.add('broken'); $('loading').textContent = 'This browser cannot draw 3D here. The pictures on every technique page show the same thing.'; return; }
  world.setHour(+$('hour').value); $('loading').hidden = true;
  if (still) { $('still').checked = true; world.freeze(true); }
  if (only) { set(looks['Golden evening'].on.includes(only) ? good : [...good, only], true); say(only); const row = boxes.find(b => b.value === only).closest('li'); row.classList.add('asked'); row.scrollIntoView({ block: 'nearest' }); }
  else if (q.has('on')) set(known(q.get('on')), true);
  else if (still) set(good, true);
  else play();
  new IntersectionObserver(([e]) => world.pause(!e.isIntersecting)).observe(stage);
  if (import.meta.env.DEV) window.world = world;
}
begin();
