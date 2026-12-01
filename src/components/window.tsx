"use client";

// ** React Imports
import Link from "next/link";

// ** Third-Party Imports
import { motion } from "framer-motion";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { gradient } from "@/config/palette";
import type { DirectoryKey } from "@/config/site";

// ** Local Imports
import { directoryFamily, directoryIcons, directorySwatch } from "./icons";

interface WindowProps {
  /** Directory this window belongs to; drives the title icon */
  dir: DirectoryKey;
  /** Path shown in the title bar, e.g. `~/everyone/products` */
  path: string;
  children: React.ReactNode;
  width?: "prose" | "wide";
}

export function Window({ dir, path, children, width = "wide" }: WindowProps) {
  const Icon = directoryIcons[dir];
  const swatch = directorySwatch(dir);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`glass-strong mx-auto w-full overflow-hidden rounded-2xl border border-line/10 shadow-window ${
        width === "prose" ? "max-w-3xl" : "max-w-6xl"
      }`}
    >
      <div className='relative flex h-11 items-center border-b border-line/10 px-4'>
        <div className='group flex items-center gap-2'>
          <Link
            href='/'
            aria-label='Close window'
            className='relative grid h-3 w-3 place-items-center rounded-full bg-[#ff5f57] text-[9px] leading-none text-black/60 outline-none before:absolute before:-inset-2 before:content-[""] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-transparent'
          >
            <span
              className='opacity-0 group-focus-within:opacity-100 group-hover:opacity-100'
              aria-hidden
            >
              ×
            </span>
          </Link>
          <span className='h-3 w-3 rounded-full bg-[#febc2e]' aria-hidden />
          <span className='h-3 w-3 rounded-full bg-[#28c840]' aria-hidden />
        </div>
        <div className='pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2 font-mono text-[12px] text-muted'>
          <span
            className='grid h-4 w-4 place-items-center rounded-sm'
            style={{
              backgroundImage: gradient(directoryFamily[dir]),
              color: swatch.ink,
            }}
          >
            <Icon size={10} />
          </span>
          <span className='truncate'>{path}</span>
        </div>
      </div>
      <div className='px-5 py-8 sm:px-10 sm:py-10'>{children}</div>
    </motion.section>
  );
}

/** Large page heading used inside windows. `highlight` is the phrase that takes the orb gradient; without it, the whole title does. */
export function WindowHeader({
  eyebrow,
  title,
  highlight = title,
  children,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  children?: React.ReactNode;
}) {
  const at = title.lastIndexOf(highlight);
  const [before, phrase, after] =
    at === -1
      ? ["", title, ""]
      : [title.slice(0, at), highlight, title.slice(at + highlight.length)];

  return (
    <header className='mb-8 max-w-2xl'>
      {eyebrow && (
        <p className='mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent'>
          {eyebrow}
        </p>
      )}
      <h1 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
        {before}
        <span className='text-gradient'>{phrase}</span>
        {after}
      </h1>
      {children && (
        <div className='mt-3 text-base leading-relaxed text-fg/70'>
          {children}
        </div>
      )}
    </header>
  );
}
