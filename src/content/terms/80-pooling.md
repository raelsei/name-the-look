---
name: Object pooling
chapter: Speed
cost: Saves time
sees: 'Small hiccups whenever many bullets fly.'
before: 'A spaceship game where bullets are scattered with uneven gaps and missing chunks in the stream, debris of discarded bullet shells piled everywhere'
after: 'The same spaceship with a perfectly even flowing stream of bullets that curves around in a closed loop back to the ship'
---

Creating and deleting hundreds of objects a second causes short pauses. A pool makes them once, hides the ones not in use and hands them out again.

## Say this

```text
Make a pool of 200 bullets at the start of the level. Reuse the oldest one when all are in use, reset its state fully, and create nothing during play.
```

## Where to find it

- **Godot:** Hide and stop unused nodes with `process_mode`. For thousands of bullets use `MultiMesh` instead of nodes.
- **three.js:** Reuse objects with `visible`, or change `count` on an `InstancedMesh`.
- **Blender:** Does not carry over to a game.

## Watch out

Forgetting to reset something. A reused enemy that is still on fire is a classic bug.
