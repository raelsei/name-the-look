---
name: Outlines
chapter: Style
cost: Medium
sees: 'Cartoon objects blend into each other.'
before: 'A cartoon kitchen with pots, fruit and a cat in flat colours, no lines, shapes merge into each other'
after: 'Add clean dark ink outlines around every object, thicker on the outside'
---

A dark line around shapes, found either by drawing a slightly larger back side in black or by comparing depth and direction between pixels.

## Say this

```text
Add outlines of even width on screen: thick around the outside and thin on inner creases. Use a darker version of the object's colour instead of pure black.
```

## Where to find it

- **Godot:** `grow` with front faces culled in a `next_pass`, or the `stencil_mode` outline.
- **three.js:** `OutlineNode`, `OutlinePass`, or a scaled back side with `BackSide`.
- **Blender:** Line Art modifier or Freestyle.

## Watch out

The same line everywhere. Distant objects turn into black blobs.
