import { getCollection } from 'astro:content';
import { chapters } from './chapters.js';

export const base = import.meta.env.BASE_URL;
export const repo = 'https://github.com/raelsei/name-the-look';

// File names carry the order and the address: 04-scatter.md is at /terms/scatter/.
const read = async (name, path) => (await getCollection(name))
  .map(entry => { const slug = entry.id.replace(/^\d+-/, ''); return { ...entry.data, entry, slug, href: `${base}${path}${slug}/`, order: parseInt(entry.id) }; })
  .sort((a, b) => a.order - b.order);
const chapterOrder = Object.keys(chapters);
export const terms = (await read('terms', 'terms/')).sort((a, b) => chapterOrder.indexOf(a.chapter) - chapterOrder.indexOf(b.chapter));
export const styles = await read('styles', 'styles/#');
export const pages = [...await read('guide', ''), { title: 'Art styles', line: `One scene, drawn in ${styles.length} styles.`, slug: 'styles', href: `${base}styles/`, order: 4.5 }]
  .sort((a, b) => a.order - b.order);

const files = import.meta.glob('./pictures/*.webp', { eager: true, import: 'default' });
export const picture = (slug, side) => files[`./pictures/${slug}-${side}.webp`];
export const stylePicture = slug => files[`./pictures/style-${slug}.webp`];

// Links between Markdown files work on GitHub. On the site they need the page address.
export const fixLinks = html => html.replace(/href="(?:\.\.\/)?(terms\/)?\d+-([a-z0-9-]+)\.md"/g, (_, t = '', slug) => `href="${base}${t}${slug}/"`);
