# Motion

Framer Motion everywhere; never CSS keyframes for interaction.

## Rules

- **Motion marks a change of state:** a window opening, a selection, a theme switch, an item entering a list. Not decoration.
- **Animate `opacity` and `transform` only.** Never width/height/top/left (the dock's magnification animates size through a spring on purpose; don't copy it elsewhere).
- **Reduced motion is global** (`<MotionConfig reducedMotion="user">` in `theme-provider.tsx`). Don't re-implement it per component. The WebGL orbs freeze under reduced motion and hide under `prefers-contrast: more`.
- **WebGL is the default on desktop.** `useLowPower()` only turns it off for small touch screens, reduced motion, data saver, or ≤2 cores / ≤2GB (browsers under-report hardware, so don't raise these). Don't add a second canvas.

## The vocabulary

| Moment                      | Motion                                                                                                                                                                                                                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Orb color                   | Base hue turns the full wheel every 240s from a random start; groups at +0/+30/+60°; OKLCH lightness 0.58, chroma 0.26, lifted through yellow-green. Tinted each frame, no redraw. The wordmark and caret follow via `--orb-1`/`--orb-3` (text-safe OKLCH, updated every 250ms). Fixed under reduced motion |
| Orbs follow the pointer     | Three follower orbs (radius h/6, h/7.5, h/8.5) chase the cursor (lead at rate 3.4, middle at 2.3, trail at 1.2, offset ±70px so they don't stack); the 8 drifters lean up to 160px toward it (pull 0.16–0.32, linear falloff to 900px) and swell slightly                                                   |
| Orbs on click               | Outward kick up to 950px/s with distance falloff, spring `k 36, c 6.5` (one soft wobble), scale pulse                                                                                                                                                                                                       |
| Orbs when idle              | 3s with no input, or the pointer leaves the window: interaction weight eases to 0 and every orb (followers too) returns to its ambient path                                                                                                                                                                 |
| Window opens                | Spring `stiffness: 260, damping: 26`, from `opacity 0, y 24, scale 0.97`                                                                                                                                                                                                                                    |
| Hero entrance               | `opacity 0, y 20` → rest, `duration 0.6`, ease `[0.22, 1, 0.36, 1]`, staggered ~0.08s                                                                                                                                                                                                                       |
| Desktop icons appear        | Spring, staggered `0.06s` per icon after `0.35s`                                                                                                                                                                                                                                                            |
| Dock magnification          | Spring `mass 0.15, stiffness 180, damping 14`, 46 → 66px, pointer devices only                                                                                                                                                                                                                              |
| Hover lift on cards/widgets | `-translate-y-0.5`, CSS transition                                                                                                                                                                                                                                                                          |
| List filtering              | `layout` + fade `0.15s`                                                                                                                                                                                                                                                                                     |
| Theme icon swap             | rotate ±90° + fade, `0.2s`                                                                                                                                                                                                                                                                                  |

## Never

- Ambient loops (pulsing, shimmering, marquee) except the live-status ping, the hero cursor blink and the orbs.
- A second interactive canvas, or pointer effects that move UI the user is trying to click.
- Animating on scroll for its own sake.
- Anything over ~0.6s for UI feedback.
