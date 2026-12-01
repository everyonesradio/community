"use client";

// ** React Imports
import { useEffect, useState } from "react";

// ** Third-Party Imports
import { motion, useReducedMotion } from "framer-motion";

// Typed once per page load; navigating back to a page shows the text at once.
const typed = new Set<string>();

interface TypewriterProps {
  text: string;
  /** Seconds before the first character appears */
  delay?: number;
  /** Milliseconds per character */
  speed?: number;
}

/**
 * Types `text` in behind a blinking block caret. The untyped remainder is
 * rendered invisibly so the line never reflows, and screen readers get the
 * whole string up front.
 */
export function Typewriter({ text, delay = 0.5, speed = 35 }: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(() => (typed.has(text) ? text.length : 0));
  const shown = reduceMotion ? text.length : count;

  useEffect(() => {
    if (reduceMotion || typed.has(text)) return;
    // Count from elapsed time, not ticks, so a busy first load catches up
    // instead of typing slower.
    const startAt = performance.now() + delay * 1000;
    let frame = requestAnimationFrame(function step(now) {
      const n = Math.max(
        0,
        Math.min(text.length, Math.floor((now - startAt) / speed))
      );
      setCount(n);
      if (n < text.length) frame = requestAnimationFrame(step);
      else typed.add(text);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, delay, speed, reduceMotion]);

  return (
    <>
      <span className='sr-only'>{text}</span>
      <span aria-hidden>
        {text.slice(0, shown)}
        <motion.span
          className='ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent'
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            times: [0, 0.5, 0.5, 1],
          }}
        />
        <span className='invisible'>{text.slice(shown)}</span>
      </span>
    </>
  );
}
