/**
 * CSS-only stand-in for the WebGL orbs: same placement, a fixed palette, no
 * animation. Rendered on the server for an instant first paint, and kept on
 * low-power devices instead of WebGL.
 */
export function StaticOrbs({ hidden }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden
      className='orb-canvas pointer-events-none fixed inset-0 -z-10 transition-opacity duration-700'
      style={{
        opacity: hidden ? 0 : "var(--orb-alpha)",
        // Full-strength cores with a short falloff, to match the blurred WebGL orbs.
        backgroundImage: [
          "radial-gradient(24vmax 24vmax at 86% 44%, rgb(140 46 250) 0%, rgb(140 46 250 / 0.85) 35%, transparent 100%)",
          "radial-gradient(30vmax 30vmax at 70% 66%, rgb(98 54 250) 0%, rgb(98 54 250 / 0.9) 38%, transparent 100%)",
          "radial-gradient(26vmax 26vmax at 82% 92%, rgb(37 88 252) 0%, rgb(37 88 252 / 0.85) 35%, transparent 100%)",
          "radial-gradient(20vmax 20vmax at 58% 98%, rgb(37 88 252 / 0.9) 0%, transparent 100%)",
        ].join(","),
      }}
    />
  );
}
