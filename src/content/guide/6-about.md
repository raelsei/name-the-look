---
title: About this guide
line: What is real here, and what is only a picture.
---

**The pictures are illustrations.** Gemini drew most pairs as one image with two halves. Eight are real image operations on such a picture: dithering, 3D pixel art, colour banding, anti-aliasing, motion blur, texel density, render scale and heat haze. The differences are exaggerated so you can see them. None of the pairs is a screenshot from an engine, and yours will look different.

**The [live scene](https://koray.dev/name-the-look/live/) is real.** It is drawn by your own device with three.js, from code, without any model or picture file. A few techniques there are light versions of the real thing, so that they also run on a phone.

**The setting names are real.** Names in `code style` for Godot and three.js were checked against Godot 4.8 and three.js r188. Shader names such as `VERTEX` come from Godot's shader language. Blender names are from version 5.3. Names change between versions, so ask your AI to check them against the version you use.

**The numbers are starting points** from common practice, not measurements.

**Cost** is a rough guide to how much time a technique takes per frame on a normal computer. "Saves time" means it makes the game faster.

## Use it with an AI

The project is also a skill for Claude Code. Install it once:

```bash
git clone https://github.com/raelsei/name-the-look ~/.claude/skills/name-the-look
```

Then describe what looks wrong in your game. Claude finds the technique, reads its page and follows the loop from [How to ask](1-how-to-ask.md).

## Change it

Each technique is one Markdown file. Correct it, add to it and send a pull request. Text and code are under the MIT licence. The fonts, Gabarito and Atkinson Hyperlegible Next, are under the SIL Open Font License.
