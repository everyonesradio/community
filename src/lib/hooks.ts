"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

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
