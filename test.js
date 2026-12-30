import test from 'node:test';
import assert from 'node:assert/strict';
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
