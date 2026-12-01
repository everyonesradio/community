"use client";

// ** React Imports
import { useRouter } from "next/navigation";
import { useRef, type RefObject } from "react";

// ** Third-Party Imports
import { motion } from "framer-motion";

// ** APIs, Custom Components, Hooks, Utils, etc.
import type { Directory } from "@/config/site";

// ** Local Imports
import { directorySwatch, DocGlyph, FolderGlyph } from "./icons";

/**
 * A draggable desktop icon. Click (or Enter) opens the directory; dragging
 * just moves it around, like a real desktop.
 */
export function DesktopIcon({
  dir,
  index,
  constraints,
}: {
  dir: Directory;
  index: number;
  constraints: RefObject<HTMLElement | null>;
}) {
  const router = useRouter();
  const dragged = useRef(false);
  const tint = directorySwatch(dir.key);

  return (
    <motion.button
      type='button'
      drag
      dragConstraints={constraints}
      dragElastic={0.15}
      dragMomentum={false}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={() => setTimeout(() => (dragged.current = false), 0)}
      onClick={() => !dragged.current && router.push(dir.href)}
      onMouseEnter={() => router.prefetch(dir.href)}
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: 0.35 + index * 0.06,
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.94 }}
      whileDrag={{ scale: 1.06, zIndex: 20, cursor: "grabbing" }}
      aria-label={`Open ${dir.label}: ${dir.blurb}`}
      className='group flex w-[82px] cursor-pointer touch-none select-none flex-col items-center gap-1.5 rounded-xl p-2 outline-hidden focus-visible:bg-accent/15 focus-visible:ring-1 focus-visible:ring-accent/50 sm:w-[100px]'
    >
      <span className='block h-12 w-14 transition-transform sm:h-16 sm:w-[72px]'>
        {dir.kind === "folder" ? (
          <FolderGlyph tint={tint} id={dir.key} />
        ) : (
          <span className='mx-auto block h-full w-10 sm:w-[52px]'>
            <DocGlyph tint={tint} id={dir.key} />
          </span>
        )}
      </span>
      <span className='rounded-md px-1.5 py-0.5 whitespace-nowrap font-mono text-[10px] sm:text-[11px] font-medium leading-tight text-fg group-hover:bg-accent group-hover:text-white group-focus-visible:bg-accent group-focus-visible:text-white'>
        {dir.file}
      </span>
    </motion.button>
  );
}
