---
name: Animation blending
chapter: Motion
cost: Low
sees: 'Characters snap from one move to the next.'
before: 'Ghost images of a knight that jump from standing stiffly to a full sprint'
after: 'Ghost images of the same knight that flow from standing to walking to sprinting'
---

Blending mixes two animations for a moment, so a walk grows into a run. A blend space does it all the time: it mixes idle, walk and run by the real speed of the character.

## Say this

```text
Put idle, walk and run in one blend space driven by the character's real speed. Match the steps, so the same foot is down in each clip. Cross-fade every other change in 0.1 to 0.25 seconds, and let attacks start at once.
```

## Where to find it

- **Godot:** `AnimationTree` with `AnimationNodeBlendSpace1D` or `AnimationNodeBlendSpace2D`, and `xfade_time` between states.
- **three.js:** `crossFadeTo` on an `AnimationAction`, with its third value on so the steps stay in time.
- **Blender:** Strips in the NLA editor with Blend In and Blend Out.

## Watch out

Long blends on the player's own actions. A slow start feels like late controls.
