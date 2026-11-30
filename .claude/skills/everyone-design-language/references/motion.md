# Motion

Framer Motion everywhere; never CSS keyframes for interaction.

## Rules

- **Motion marks a change of state:** a window opening, a selection, a theme switch, an item entering a list. Not decoration.
- **Animate `opacity` and `transform` only.** Never width/height/top/left (the dock's magnification animates size through a spring on purpose; don't copy it elsewhere).
- **Reduced motion is global** (`<MotionConfig reducedMotion="user">` in `theme-provider.tsx`). Don't re-implement it per component. The WebGL orbs freeze under reduced motion and hide under `prefers-contrast: more`.
- **WebGL is a luxury.** `useLowPower()` keeps it off on phones, data saver, ≤4 cores or ≤4GB memory. Don't add a second canvas.

## The vocabulary

| Moment                      | Motion                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------- |
| Window opens                | Spring `stiffness: 260, damping: 26`, from `opacity 0, y 24, scale 0.97`              |
| Hero entrance               | `opacity 0, y 20` → rest, `duration 0.6`, ease `[0.22, 1, 0.36, 1]`, staggered ~0.08s |
| Desktop icons appear        | Spring, staggered `0.06s` per icon after `0.35s`                                      |
| Dock magnification          | Spring `mass 0.15, stiffness 180, damping 14`, 46 → 66px, pointer devices only        |
| Hover lift on cards/widgets | `-translate-y-0.5`, CSS transition                                                    |
| List filtering              | `layout` + fade `0.15s`                                                               |
| Theme icon swap             | rotate ±90° + fade, `0.2s`                                                            |

## Never

- Ambient loops (pulsing, shimmering, marquee) except the live-status ping and the hero cursor blink.
- Animating on scroll for its own sake.
- Anything over ~0.6s for UI feedback.
