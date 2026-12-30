import { getImage } from 'astro:assets';
import { pages, picture, terms } from '../guide.js';

// Everything the search and the list need, in one file. Markdown marks are removed: this text goes into prompts.
const plain = s => s.replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
export const GET = async () => Response.json({
  terms: await Promise.all(terms.map(async t => {
    const b = t.entry.body, part = name => b.match(new RegExp(`## ${name}\\n+([\\s\\S]*?)(?=\\n## |$)`))[1];
    return {
      slug: t.slug, name: t.name, sees: t.sees, chapter: t.chapter, cost: t.cost, href: t.href,
      image: (await getImage({ src: picture(t.slug, 'after'), width: 192, height: 108 })).src,
      pair: await Promise.all(['before', 'after'].map(async side => ({ alt: t[side], src: (await getImage({ src: picture(t.slug, side), width: 750 })).src }))),
      about: plain(b.split('\n## ')[0]), ask: part('Say this').replace(/```(text)?/g, '').trim(), watch: plain(part('Watch out').split('\n\n')[0]),
      engines: Object.fromEntries([...b.matchAll(/^- \*\*(Godot|three\.js|Blender):\*\* (.*)$/gm)].map(m => [m[1], plain(m[2])])),
    };
  })),
  pages: pages.map(p => ({ name: p.title, sees: p.line, href: p.href })),
});
