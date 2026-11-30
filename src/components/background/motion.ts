/**
 * Pointer physics for the orb background. Pure math, no Pixi, so it can be
 * reasoned about (and tested) on its own.
 *
 * Each orb keeps its ambient noise path (the "base" position) and adds two
 * small offsets on top:
 *   - a gentle pull toward the pointer while it moves, weighted by distance
 *   - a springy push away from a click, which wobbles back to rest
 * When the pointer has been still for IDLE_MS, the pull fades out and the
 * orbs drift back to the ambient animation alone.
 */

export const IDLE_MS = 6000;

/** How much of the pointer offset an orb follows (0–1), before falloff. */
const PULL_MIN = 0.1;
const PULL_MAX = 0.22;
/** Largest pull offset in px, so orbs drift rather than chase. */
const PULL_MAX_PX = 90;
/** Pull fades with distance: full strength inside this radius (px)… */
const PULL_RADIUS = 700;
/** Per-second smoothing rate for the pull offset. Higher = snappier. */
const PULL_RATE = 3.2;

/** Weight eases in quickly when the pointer moves and out slowly when idle. */
const WEIGHT_IN_RATE = 2.5;
const WEIGHT_OUT_RATE = 0.7;

/** Click spring: stiffness and damping (underdamped, so it wobbles once). */
const SPRING_K = 38;
const SPRING_C = 7.5;
/** Peak outward kick (px/s) for an orb at the click point; falls off with distance. */
const KICK_SPEED = 620;
const KICK_RADIUS = 700;
/** Scale "breath" on a click, also sprung. */
const KICK_SCALE = 0.9;
/** Gentle swell when the pointer hovers near an orb. */
const HOVER_SWELL = 0.07;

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
  /** Smoothed pull toward the pointer */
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

  readonly pull: number;

  constructor(pull = PULL_MIN + Math.random() * (PULL_MAX - PULL_MIN)) {
    this.pull = pull;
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
    const dx = pointer.x - baseX;
    const dy = pointer.y - baseY;
    const d = Math.hypot(dx, dy);
    const near = falloff(d, PULL_RADIUS) * weight;

    let tx = dx * this.pull * near;
    let ty = dy * this.pull * near;
    const len = Math.hypot(tx, ty);
    if (len > PULL_MAX_PX) {
      tx = (tx / len) * PULL_MAX_PX;
      ty = (ty / len) * PULL_MAX_PX;
    }
    this.px = approach(this.px, tx, PULL_RATE, dt);
    this.py = approach(this.py, ty, PULL_RATE, dt);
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
