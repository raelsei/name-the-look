import { getList, setList } from './list.js';
import { looks } from './live/list.js';
import { problems } from './live/problems.js';

// The scene at the top: pick a word, the scene breaks that way, put the techniques back one by one.
const $ = id => document.getElementById(id), hero = $('hero'), words = [...hero.querySelectorAll('[data-word]')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 799px)').matches;
const good = looks['Golden evening'].on, hour = () => document.documentElement.dataset.time === 'night' ? 22.5 : 15;
let world, now = null, on = new Set(good);

function draw() {
  world?.set(on);
  words.forEach(b => b.setAttribute('aria-pressed', b.dataset.word === now?.word));
  hero.querySelectorAll('[data-fixes]').forEach(f => { f.hidden = f.dataset.fixes !== now?.word; });
  hero.querySelectorAll('[data-fix]').forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.fix)));
  const left = now ? now.slugs.filter(s => !on.has(s)).length : 0;
  hero.classList.toggle('fixed', !!now && !left);
  $('word').textContent = !now ? 'wrong' : left ? now.word : 'right';
  $('hint').textContent = !now ? 'Pick a word. The scene breaks that way, and you fix it.' : left ? `Put ${now.slugs.length === left ? 'these' : 'the rest'} back and watch the scene.` : 'That is what the names are for. Now ask your AI for them.';
  $('after').hidden = !now || left > 0;
  $('meter').hidden = now?.word !== 'slow';
}
words.forEach(b => b.addEventListener('click', () => {
  // The same word again puts everything back.
  now = now?.word === b.dataset.word ? null : problems.find(p => p.word === b.dataset.word);
  on = new Set(good.filter(s => !now?.slugs.includes(s)));
  draw();
  // On a phone the bar at the bottom would cover the answers.
  if (now && small) hero.querySelector(`[data-fixes=${now.word}]`).scrollIntoView({ block: 'nearest' });
}));
hero.querySelectorAll('[data-fix]').forEach(b => b.addEventListener('click', () => { on.has(b.dataset.fix) ? on.delete(b.dataset.fix) : on.add(b.dataset.fix); draw(); }));
$('keep').addEventListener('click', () => { setList([...getList(), ...now.slugs]); });
addEventListener('time', () => world?.setHour(hour()));

async function begin() {
  try {
    const { start } = await import('./live/engine.js');
    world = start($('view'), { small, home: true, onFrame: s => { $('calls').textContent = s.calls; $('fps').textContent = Math.round(s.fps); hero.classList.add('ready'); } });
    world.setHour(hour()); world.freeze(still); draw();
    words.forEach(b => { b.disabled = false; });
    new IntersectionObserver(([e]) => world.pause(!e.isIntersecting)).observe(hero);
    if (import.meta.env.DEV) window.world = world;
  } catch (e) { console.warn(e); hero.querySelector('.words').remove(); $('hint').textContent = 'This browser cannot draw the live scene. The pictures below show every technique.'; }
}
// The page and its pictures come first.
if (document.readyState === 'complete') begin(); else addEventListener('load', begin);
