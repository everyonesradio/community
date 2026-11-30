"use client";
// Generative orb background. Originally adapted from George Francis:
// https://georgefrancis.dev/writing/create-a-generative-landing-page-and-webgl-powered-background/

// ** React Imports
import { useEffect, useRef } from "react";

// ** Third-Party Imports
import { useTheme } from "next-themes";
import { KawaseBlurFilter } from "pixi-filters";
import { Application, Container, Graphics } from "pixi.js";
import { createNoise2D } from "simplex-noise";

const random = (min: number, max: number) => Math.random() * (max - min) + min;
const map = (n: number, a1: number, b1: number, a2: number, b2: number) =>
  ((n - a1) / (b1 - a1)) * (b2 - a2) + a2;

/** hsl(h, s%, l%) → 0xRRGGBB */
const hslToInt = (h: number, s: number, l: number) => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    Math.round(
      255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))
    );
  return (f(0) << 16) + (f(8) << 8) + f(4);
};

// The original Everyone palette: base hue 222 with two complements.
const PALETTE = [222, 252, 282].map((h) => hslToInt(h, 95, 50));

const ORB_ALPHA = { light: 0.72, dark: 0.5 } as const;

type Bounds = { x: [number, number]; y: [number, number] };

const getBounds = (): Bounds => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const mobile = w < 768;
  const spread = mobile ? w / 2.5 : w / 5;
  const ox = mobile ? w / 2 : w * 0.7;
  const oy = mobile ? h * 0.85 : h * 0.6;
  return { x: [ox - spread, ox + spread], y: [oy - spread, oy + spread] };
};

class Orb {
  graphics = new Graphics();
  radius = random(window.innerHeight / 6, window.innerHeight / 3);
  xOff = random(0, 1000);
  yOff = random(0, 1000);
  inc = 0.0018;

  constructor(
    fill: number,
    private noise: (x: number, y: number) => number
  ) {
    // Draw once; each frame only moves and scales the shape.
    this.graphics.circle(0, 0, this.radius).fill(fill);
  }

  step(bounds: Bounds) {
    const n = this.noise;
    const x = map(n(this.xOff, this.xOff), -1, 1, ...bounds.x);
    const y = map(n(this.yOff, this.yOff), -1, 1, ...bounds.y);
    const scale = map(n(this.xOff, this.yOff), -1, 1, 0.5, 1);
    this.xOff += this.inc;
    this.yOff += this.inc;

    this.graphics.position.set(x, y);
    this.graphics.scale.set(scale);
  }
}

export default function Background({ onReady }: { onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<Container | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const app = new Application();
    let ready = false;
    let disposed = false;
    let onResize: (() => void) | undefined;

    // Pixi 8 initializes asynchronously; the effect may be cleaned up
    // (React Strict Mode, fast navigation) before init resolves.
    app
      .init({ canvas, resizeTo: window, backgroundAlpha: 0, resolution: 1 })
      .then(() => {
        ready = true;
        if (disposed) {
          app.destroy({ removeView: false }, { children: true });
          return;
        }

        const noise = createNoise2D();
        const layer = new Container();
        layer.filters = [
          new KawaseBlurFilter({ strength: 30, quality: 10, clamp: true }),
        ];
        layer.alpha = document.documentElement.classList.contains("dark")
          ? ORB_ALPHA.dark
          : ORB_ALPHA.light;
        app.stage.addChild(layer);
        layerRef.current = layer;
        onReady?.();

        let bounds = getBounds();
        onResize = () => (bounds = getBounds());
        window.addEventListener("resize", onResize);

        const orbs = Array.from(
          { length: 9 },
          (_, i) => new Orb(PALETTE[i % PALETTE.length], noise)
        );
        orbs.forEach((orb) => layer.addChild(orb.graphics));

        const tick = () => orbs.forEach((orb) => orb.step(bounds));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          tick();
        } else {
          app.ticker.add(tick);
        }
      });

    return () => {
      disposed = true;
      layerRef.current = null;
      if (onResize) window.removeEventListener("resize", onResize);
      if (ready) app.destroy({ removeView: false }, { children: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- init once
  }, []);

  useEffect(() => {
    if (layerRef.current) {
      layerRef.current.alpha =
        resolvedTheme === "dark" ? ORB_ALPHA.dark : ORB_ALPHA.light;
    }
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className='orb-canvas pointer-events-none fixed inset-0 -z-10 h-full w-full'
    />
  );
}
