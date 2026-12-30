---
name: Interior mapping
chapter: Surface
cost: Medium
sees: 'City windows are flat, with nobody home.'
before: 'A street at dusk where every window is a flat grey-blue mirror'
after: 'The same houses with a different lit room behind each window'
---

The window is one flat face, but its material works out where your line of sight would hit the walls, floor and ceiling of a room behind it. You get hundreds of rooms with depth and no extra models.

## Say this

```text
Give the windows of these buildings interior mapping. Draw a box room behind each window, pick one of eight room pictures and a light colour by chance for each, switch a third of them off, and keep some glass reflection and curtains on top.
```

## Where to find it

- **Godot:** A spatial shader that turns `VIEW` into tangent space and follows it into a box, with a room picture for each side.
- **three.js:** The same calculation in a `ShaderMaterial` or `onBeforeCompile`.
- **Blender:** Model one simple room and render its picture for the shader.

## Watch out

Using it where the player can walk up to the glass. Furniture is only a picture and looks flat from close by.
