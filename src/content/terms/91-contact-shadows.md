---
name: Contact shadows
chapter: Light
cost: Medium
sees: 'Small things hover above the table.'
before: 'Chess pieces, a mug and a ball on a white table without any shadow, as if they float'
after: 'The same things with a soft dark shadow where each one touches the table'
---

Normal shadow maps lose the last few centimetres where an object touches the ground. Contact shadows follow a short ray through the depth image to fill in that thin dark line.

## Say this

```text
Add contact shadows from the main light with a length of about 10 centimetres. Fade them out with distance, and compare a close-up of a cup on a table with and without them.
```

## Where to find it

- **Godot:** Turn on `contact_shadow/enabled` in project settings and tune `contact_shadow/shadow_length`. `shadow_contact_shadows_allow` switches it per light.
- **three.js:** `SSSNode` in the WebGPU renderer.
- **Blender:** Cycles does this by itself.

## Watch out

A long ray. It draws dark smears behind thin things.
