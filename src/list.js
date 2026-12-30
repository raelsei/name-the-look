// The list and the chosen engine stay in this browser.
const read = (key, other) => { try { return JSON.parse(localStorage.getItem(key)) ?? other; } catch { return other; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private window: lasts until you leave the page */ } };
let list = [].concat(read('look-list', [])).filter(s => typeof s === 'string');
export const getList = () => list;
export const setList = slugs => { list = [...new Set(slugs)]; write('look-list', list); dispatchEvent(new Event('list')); };
export const toggle = slug => setList(list.includes(slug) ? list.filter(s => s !== slug) : [...list, slug]);
export const getEngine = () => read('look-engine', '');
export const setEngine = name => write('look-engine', name);
addEventListener('storage', e => { if (e.key === 'look-list') { list = read('look-list', []); dispatchEvent(new Event('list')); } });

let data;
export const load = () => data ??= fetch(`${import.meta.env.BASE_URL}terms.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { data = undefined; throw e; });
export async function copy(button, text) {
  const label = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; } catch { button.textContent = 'Your browser blocked copying'; }
  setTimeout(() => { button.textContent = label; }, 1800);
}
