---
title: How to ask
line: Name the technique, give it a number, and show the result.
---

"Make it look better" leaves the choice to the AI. It will change ten things at once, and you cannot tell which one helped. A technique has a name, a place in the engine and a value. That is something it can build and you can check.

## The loop

1. **Fix the camera.** Save one view of the game and use the same one every time.
2. **Take a screenshot.** Give it to the AI. Without a picture it is guessing.
3. **Say what looks wrong**, in plain words. Then name the technique.
4. **Ask for one change.** Two at once hide each other's mistakes.
5. **Compare the same view, before and after.** Keep it or undo it.
6. **Measure the frame time.** A picture that drops the game to 20 frames per second is not finished.

## A request that works

```text
Look at the attached screenshot. The crates seem to float above the floor.

Add ambient occlusion. Radius 0.5 metres, subtle strength.
Do not change the lights, the materials or the camera.
Put it behind a setting so I can switch it on and off.

When you are done, take a screenshot from the same camera and compare it with the first one. Tell me the frame time before and after.
```

It has five parts: what is wrong, the technique, the numbers, what must stay the same, and how to check it.

## When it still looks wrong

- **Nothing changed.** Ask for the effect at ten times the strength. If you still see nothing, it is not connected.
- **It is too much.** Halve the number. Repeat until you only notice the effect when it is switched off.
- **Something else broke.** Undo, and repeat the request with a list of what must not change.
- **It says it is done, but it is not.** Ask for the screenshot, not for a summary.

The numbers in this guide are starting points from common practice. Every scene needs its own.
