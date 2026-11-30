"use client";

// ** React Imports
import { useSyncExternalStore } from "react";

const unsubscribe = () => undefined;
const noop = () => unsubscribe;

/** false during SSR and hydration, true once running in the browser */
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}

/** Subscribes to a CSS media query; false on the server */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** Current time rounded down to `ms`, re-rendering each tick; null on the server */
export function useNow(ms = 15_000) {
  const tick = useSyncExternalStore(
    (cb) => {
      const id = setInterval(cb, ms);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / ms),
    () => null
  );
  return tick === null ? null : new Date(tick * ms);
}

/**
 * True when the device should skip the WebGL background: reduced motion,
 * data saver, a genuinely weak device, or a small touch screen. Browsers
 * often under-report cores for privacy, so only very low values count.
 * The answer doesn't change during a visit, so there's nothing to subscribe to.
 */
export function useLowPower() {
  return useSyncExternalStore(
    noop,
    () => {
      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean };
        deviceMemory?: number;
      };
      const mq = (q: string) => window.matchMedia(q).matches;
      return (
        mq("(prefers-reduced-motion: reduce)") ||
        Boolean(nav.connection?.saveData) ||
        nav.hardwareConcurrency <= 2 ||
        (nav.deviceMemory ?? 8) <= 2 ||
        mq("(pointer: coarse) and (max-width: 768px)")
      );
    },
    () => true
  );
}
