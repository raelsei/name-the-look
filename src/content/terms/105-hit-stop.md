---
name: Hit stop
chapter: Motion
cost: Low
sees: 'Hits have no weight.'
before: 'A warrior swings a hammer at a stone golem, blurred and without contact'
after: 'The same two frozen at the moment of contact, with a flash and flying chips'
---

At the moment of contact both fighters freeze for a few frames. The eye gets time to see the hit, and the pause reads as force. It is one of the cheapest ways to make a fight feel strong.

## Say this

```text
On every hit, freeze the attacker and the target for 0.05 seconds, and for 0.12 seconds on a heavy hit. Keep the camera, particles and sound running. Shake the target a little during the pause, and remember the buttons pressed in that time.
```

## Where to find it

- **Godot:** Set `speed_scale` to 0 on the two `AnimationPlayer` nodes. `Engine.time_scale` stops the whole game.
- **three.js:** `timeScale` on the `AnimationMixer` of each fighter.
- **Blender:** Hold the contact pose for three to six frames.

## Watch out

Freezing on every small hit of a fast weapon, or stopping the whole game in multiplayer.
