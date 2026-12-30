import test from 'node:test';
import assert from 'node:assert/strict';
import { inOrder, prompt } from './src/prompt.js';
import { live, looks } from './src/live/list.js';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const dir = 'src/content/', terms = readdirSync(`${dir}terms`).sort((a, b) => parseInt(a) - parseInt(b));

test('every technique has all its parts and both pictures', () => {
  terms.forEach((file, i) => {
    assert.equal(parseInt(file), i + 1, `${file} is out of order`);
    const body = readFileSync(`${dir}terms/${file}`, 'utf8');
    for (const part of ['sees:', '## Say this', '**Godot:**', '**three.js:**', '**Blender:**', '## Watch out']) assert.ok(body.includes(part), `${file}: ${part}`);
    for (const side of ['before', 'after']) assert.ok(existsSync(`src/pictures/${file.replace(/^\d+-|\.md$/g, '')}-${side}.webp`), `${file}: ${side} picture`);
  });
});

test('links between pages lead somewhere', () => {
  for (const file of [...readdirSync(`${dir}guide`).map(f => `${dir}guide/${f}`), 'README.md'])
    for (const [, link] of readFileSync(file, 'utf8').matchAll(/\]\((?!https?:)([^)#]+)\)/g))
      assert.ok(existsSync(new URL(link, new URL(file, import.meta.url))), `${file}: ${link}`);
});

test('the request for an AI is complete and in working order', () => {
  const t = (slug, chapter, cost) => ({ slug, chapter, cost, name: slug, sees: 's', ask: 'a', watch: 'w', engines: { Godot: 'here' } });
  const list = [t('draw-calls', 'Speed', 'Saves time'), t('bloom', 'Camera', 'High'), t('tone-mapping', 'Camera', 'Low'), t('bevel', 'Shape', 'Low')];
  assert.deepEqual(inOrder(list).map(x => x.slug), ['tone-mapping', 'bevel', 'bloom', 'draw-calls']);
  const text = prompt(list, 'Godot', 60);
  for (const part of ['made with Godot', '60 frames', 'these 4 steps', '1. tone-mapping', 'In Godot: here', 'switch it off: bloom.']) assert.ok(text.includes(part), part);
  assert.ok(!prompt([list[0]], '', 30).includes('In :'));
});

test('the live scene only names techniques that exist', () => {
  const known = terms.map(f => f.replace(/^\d+-|\.md$/g, ''));
  for (const { slug } of live) assert.ok(known.includes(slug), slug);
  for (const [name, look] of Object.entries(looks)) for (const slug of look.on) assert.ok(live.some(l => l.slug === slug), `${name}: ${slug}`);
});
