"use client";

// ** React Imports
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

// ** Third-Party Imports
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { gradient } from "@/config/palette";
import { navDirectories } from "@/config/site";
import { useMediaQuery } from "@/lib/hooks";

// ** Local Imports
import { directoryFamily, directoryIcons, directorySwatch } from "./icons";

const items = [
  { key: "home" as const, href: "/", label: "Home" },
  ...navDirectories.map((d) => ({ key: d.key, href: d.href, label: d.label })),
];

function DockItem({
  mouseX,
  item,
  active,
  compact,
}: {
  mouseX: MotionValue<number>;
  item: (typeof items)[number];
  active: boolean;
  compact: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? x - (b.x + b.width / 2) : Infinity;
  });
  const size = useSpring(
    useTransform(
      distance,
      [-120, 0, 120],
      compact ? [34, 34, 34] : [46, 66, 46]
    ),
    {
      mass: 0.15,
      stiffness: 180,
      damping: 14,
    }
  );
  const Icon = directoryIcons[item.key];
  const family = directoryFamily[item.key];
  const swatch = directorySwatch(item.key);

  return (
    <Link
      ref={ref}
      href={item.href}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      className='group relative flex flex-col items-center outline-none'
    >
      <span className='pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-fg px-2 py-1 font-mono text-[11px] text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100'>
        ./{item.key === "home" ? "" : item.key}
      </span>
      <motion.span
        style={{
          width: size,
          height: size,
          backgroundImage: gradient(family),
          color: swatch.ink,
        }}
        whileTap={{ scale: 0.9 }}
        className='grid aspect-square place-items-center rounded-[28%] shadow-icon ring-1 ring-white/20 ring-inset group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-bg'
      >
        <Icon className='h-[42%] w-[42%]' />
      </motion.span>
      <span
        className={`mt-1 h-1 w-1 rounded-full bg-fg transition-opacity ${active ? "opacity-70" : "opacity-0"}`}
      />
    </Link>
  );
}

export function Dock() {
  const pathname = usePathname();
  const mouseX = useMotionValue(Infinity);
  const compact = useMediaQuery("(max-width: 640px), (hover: none)");

  return (
    <div className='pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center'>
      <motion.nav
        aria-label='Dock'
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.2 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className='glass border border-line/10 pointer-events-auto flex h-[54px] items-end gap-1 rounded-2xl px-2 pb-1 shadow-window sm:h-[66px] sm:gap-2.5 sm:px-3'
      >
        {items.map((item) => (
          <DockItem
            key={item.key}
            item={item}
            mouseX={mouseX}
            compact={compact}
            active={
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            }
          />
        ))}
      </motion.nav>
    </div>
  );
}
