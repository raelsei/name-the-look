---
name: Normal map
chapter: Surface
cost: Low
sees: 'Bricks look like printed wallpaper.'
before: 'A brick wall that looks like a flat printed photo'
after: 'The same bricks under torch light from the side, with bright edges and dark gaps between them'
---

A normal map is an image that bends the light at each pixel, so a flat wall seems to have bumps and grooves. It adds almost no cost, but the outline stays flat.

## Say this

```text
Add a normal map for the bricks and mortar at strength 1. Make sure light from the left brightens the left side of each brick, and flip the green channel if it looks inside out.
```

## Where to find it

- **Godot:** `normal_enabled` and `normal_texture`. Godot expects the OpenGL format.
- **three.js:** `normalMap` and `normalScale`. OpenGL format as well.
- **Blender:** Image Texture set to Non-Color, into a Normal Map node.

## Watch out

DirectX maps in an OpenGL engine. Bumps turn into dents.
