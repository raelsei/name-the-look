import { copy, getEngine, getList, load, setEngine, setList } from './list.js';
import { inOrder, prompt } from './prompt.js';

const $ = id => document.getElementById(id);
const { terms } = await load().catch(() => { $('hint').textContent = 'The list could not load. Check your connection and reload the page.'; return { terms: [] }; });
const find = slugs => slugs.map(s => terms.find(t => t.slug === s)).filter(Boolean);
const sent = find(location.hash.slice(1).split(','));
const current = () => sent.length ? sent : find(getList());

function draw() {
  const list = inOrder(current());
  $('steps').replaceChildren(...list.map(t => {
    const li = document.createElement('li'), img = new Image(192, 108), a = document.createElement('a'), see = document.createElement('span');
    img.src = t.image; img.alt = ''; a.href = t.href; a.textContent = t.name; see.textContent = `${t.sees} Cost: ${t.cost === 'Saves time' ? 'none, it saves time' : t.cost.toLowerCase()}.`;
    const text = document.createElement('div'); text.append(a, see); li.append(img, text);
    if (!sent.length) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', `Remove ${t.name}`);
      b.onclick = () => { setList(getList().filter(s => s !== t.slug)); $('steps').querySelector('button')?.focus(); };
      li.append(b);
    }
    return li;
  }));
  $('result').hidden = !list.length;
  $('builder').classList.toggle('full', list.length > 0);
  $('prompt').textContent = prompt(list, $('engine').value, $('fps').value);
}
if (sent.length) { $('shared').hidden = false; $('clear').hidden = true; }
$('engine').value = getEngine();
$('engine').onchange = () => { setEngine($('engine').value); draw(); };
$('fps').onchange = draw;
$('keep').onclick = () => { setList([...getList(), ...sent.map(t => t.slug)]); location.href = location.pathname; };
$('share').onclick = () => copy($('share'), `${location.origin}${location.pathname}#${current().map(t => t.slug)}`);
let undo;
$('clear').onclick = () => { undo = getList(); setList([]); $('hint').innerHTML = 'The list is empty. <button type="button">Bring it back</button>'; $('hint').lastChild.onclick = () => { setList(undo); $('hint').textContent = 'Here it is again.'; }; };
document.querySelectorAll('[data-kit]').forEach(b => { b.onclick = () => { setList([...getList(), ...b.dataset.kit.split(',')]); if (sent.length) location.href = location.pathname; else $('steps').scrollIntoView({ block: 'nearest' }); }; });
addEventListener('list', draw);
addEventListener('hashchange', () => location.reload());
draw();
