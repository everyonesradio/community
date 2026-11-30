"use client";

// ** Third-Party Imports
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { useMounted } from "@/lib/hooks";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type='button'
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className='relative grid h-7 w-7 place-items-center rounded-lg text-fg/80 transition-colors hover:bg-fg/10 hover:text-fg'
    >
      <AnimatePresence mode='wait' initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <FiMoon size={14} /> : <FiSun size={14} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
