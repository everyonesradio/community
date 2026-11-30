/**
 * CSS-only stand-in for the WebGL orbs: same palette and placement, no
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
        backgroundImage: [
          "radial-gradient(38vmax 38vmax at 72% 62%, rgb(37 88 252 / 0.9), transparent 70%)",
          "radial-gradient(30vmax 30vmax at 86% 40%, rgb(140 46 250 / 0.75), transparent 70%)",
          "radial-gradient(34vmax 34vmax at 60% 92%, rgb(98 54 250 / 0.8), transparent 70%)",
        ].join(","),
      }}
    />
  );
}
