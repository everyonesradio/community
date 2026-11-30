/**
 * Pointer physics for the orb background. Pure math, no Pixi, so it can be
 * reasoned about (and tested) on its own.
 *
 * Every orb keeps its ambient noise path (the "base" position) and adds
 * offsets on top:
 *   - drifters lean toward the pointer, weighted by distance
 *   - followers (one or two smaller orbs) chase the pointer itself
 *   - a click pushes everything away with a springy wobble
 * When the pointer has been still for IDLE_MS (or leaves the window), the
 * interaction fades out and every orb settles back onto its ambient path.
 */

export const IDLE_MS = 6000;

/** Drifters: share of the pointer offset they follow (0–1), before falloff. */
const PULL_MIN = 0.16;
const PULL_MAX = 0.32;
/** Largest drifter offset in px, so they lean rather than chase. */
const PULL_MAX_PX = 160;
/** Drifter pull fades out by this distance (px). */
const PULL_RADIUS = 900;
/** Per-second smoothing rate for the drifter pull. Higher = snappier. */
const PULL_RATE = 3.2;

/** Interaction weight eases in quickly on input and out slowly when idle. */
const WEIGHT_IN_RATE = 3;
const WEIGHT_OUT_RATE = 0.8;

/** Click spring: stiffness and damping (underdamped, so it wobbles once). */
const SPRING_K = 36;
const SPRING_C = 6.5;
/** Peak outward kick (px/s) at the click point; falls off with distance. */
const KICK_SPEED = 950;
const KICK_RADIUS = 800;
/** Scale "breath" on a click, also sprung. */
const KICK_SCALE = 1.3;
/** Swell when the pointer is near an orb. */
const HOVER_SWELL = 0.1;

export interface Follow {
  /** Per-second chase rate; lower trails further behind */
  rate: number;
  /** Where the orb sits relative to the pointer, so followers don't stack */
  dx: number;
  dy: number;
}

export interface PointerState {
  x: number;
  y: number;
  /** performance.now() of the last move or click; -Infinity before any input */
  lastInput: number;
}

export interface Click {
  x: number;
  y: number;
}

export const createPointer = (): PointerState => ({
  x: 0,
  y: 0,
  lastInput: -Infinity,
});

/** Mark the pointer idle now, e.g. when it leaves the window. */
export const releasePointer = (pointer: PointerState, now: number) => {
  pointer.lastInput = Math.min(pointer.lastInput, now - IDLE_MS);
};

const approach = (current: number, target: number, rate: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-rate * dt));

const falloff = (distance: number, radius: number) =>
  Math.max(0, 1 - distance / radius) ** 2;

/** Ease the global interaction weight toward 1 while active, 0 once idle. */
export function stepWeight(
  weight: number,
  pointer: PointerState,
  now: number,
  dt: number
) {
  const active = now - pointer.lastInput < IDLE_MS;
  return approach(
    weight,
    active ? 1 : 0,
    active ? WEIGHT_IN_RATE : WEIGHT_OUT_RATE,
    dt
  );
}

export class OrbMotion {
  readonly pull: number;
  readonly follow: Follow | null;
  /** Smoothed offset toward the pointer */
  px = 0;
  py = 0;
  /** Click spring offset and velocity */
  ox = 0;
  oy = 0;
  vx = 0;
  vy = 0;
  /** Click scale spring */
  s = 0;
  vs = 0;
  /** Hover swell, smoothed */
  swell = 0;

  constructor(options: { pull?: number; follow?: Follow } = {}) {
    this.pull =
      options.pull ?? PULL_MIN + Math.random() * (PULL_MAX - PULL_MIN);
    this.follow = options.follow ?? null;
  }

  /** Push away from a click, harder the closer the orb is. */
  kick(click: Click, baseX: number, baseY: number) {
    const dx = baseX + this.px + this.ox - click.x;
    const dy = baseY + this.py + this.oy - click.y;
    const d = Math.hypot(dx, dy) || 1;
    const strength = falloff(d, KICK_RADIUS);
    this.vx += (dx / d) * KICK_SPEED * strength;
    this.vy += (dy / d) * KICK_SPEED * strength;
    this.vs += KICK_SCALE * strength;
  }

  /**
   * Advance by dt seconds. Returns the offset and scale multiplier to apply
   * on top of the orb's ambient position and scale.
   */
  step(
    baseX: number,
    baseY: number,
    pointer: PointerState,
    weight: number,
    dt: number
  ) {
    let tx: number;
    let ty: number;
    let rate = PULL_RATE;
    let near: number;

    if (this.follow) {
      // Chase the pointer itself; the weight blends back to the ambient path.
      tx = (pointer.x + this.follow.dx - baseX) * weight;
      ty = (pointer.y + this.follow.dy - baseY) * weight;
      rate = this.follow.rate;
      near = weight;
    } else {
      const dx = pointer.x - baseX;
      const dy = pointer.y - baseY;
      near = Math.max(0, 1 - Math.hypot(dx, dy) / PULL_RADIUS) * weight;
      tx = dx * this.pull * near;
      ty = dy * this.pull * near;
      const len = Math.hypot(tx, ty);
      if (len > PULL_MAX_PX) {
        tx = (tx / len) * PULL_MAX_PX;
        ty = (ty / len) * PULL_MAX_PX;
      }
    }

    this.px = approach(this.px, tx, rate, dt);
    this.py = approach(this.py, ty, rate, dt);
    this.swell = approach(this.swell, near * HOVER_SWELL, PULL_RATE, dt);

    // Semi-implicit Euler keeps the spring stable at low frame rates.
    this.vx += (-SPRING_K * this.ox - SPRING_C * this.vx) * dt;
    this.vy += (-SPRING_K * this.oy - SPRING_C * this.vy) * dt;
    this.ox += this.vx * dt;
    this.oy += this.vy * dt;
    this.vs += (-SPRING_K * this.s - SPRING_C * this.vs) * dt;
    this.s += this.vs * dt;

    return {
      x: this.px + this.ox,
      y: this.py + this.oy,
      scale: 1 + this.swell + this.s,
    };
  }
}
