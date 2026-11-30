"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiPause, FiPlay, FiSkipForward } from "react-icons/fi";
import { products, statusLabel } from "@/data/products";
import { phases } from "@/data/roadmap";

const playable = products.filter((p) => p.status !== "archived");

function Equalizer({ playing }: { playing: boolean }) {
  return (
    <span className='flex h-3 items-end gap-[2px]' aria-hidden>
      {[0.6, 1, 0.4, 0.8].map((h, i) => (
        <motion.span
          key={i}
          className='w-[3px] rounded-full bg-accent'
          animate={
            playing
              ? { height: ["30%", "100%", "45%", "85%", "30%"] }
              : { height: `${h * 40}%` }
          }
          transition={
            playing
              ? {
                  duration: 1.1 + i * 0.17,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </span>
  );
}

/** A "now playing" widget that cycles through the product catalogue */
export function NowPlaying() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const p = playable[i];

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setI((n) => (n + 1) % playable.length), 6000);
    return () => clearTimeout(id);
  }, [i, playing]);

  return (
    <div className='glass w-full rounded-2xl p-4 shadow-window'>
      <div className='mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted'>
        <span className='flex items-center gap-2'>
          <Equalizer playing={playing} /> Now playing
        </span>
        <span>
          {String(i + 1).padStart(2, "0")}/
          {String(playable.length).padStart(2, "0")}
        </span>
      </div>
      <div className='flex items-center gap-3'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 40, scale: 0.8 }}
            transition={{ duration: 0.35 }}
            className='relative grid h-14 w-14 shrink-0 place-items-center rounded-full font-mono text-xs font-bold text-white shadow-icon'
            style={{
              backgroundImage: `conic-gradient(from 0deg, ${p.icon[0]}, ${p.icon[1]}, ${p.icon[0]})`,
            }}
          >
            <motion.span
              className='absolute inset-0 rounded-full'
              style={{
                backgroundImage:
                  "repeating-radial-gradient(circle, transparent 0 3px, rgb(0 0 0 / 0.12) 3px 4px)",
              }}
              animate={playing ? { rotate: 360 } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            <span className='relative grid h-5 w-5 place-items-center rounded-full bg-bg text-[8px] text-fg'>
              {p.glyph}
            </span>
          </motion.div>
        </AnimatePresence>
        <div className='min-w-0 flex-1'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <p className='truncate font-semibold'>{p.name}</p>
              <p className='truncate text-sm text-muted'>{p.tagline}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className='mt-4 h-1 overflow-hidden rounded-full bg-fg/10'>
        <motion.div
          key={`${p.slug}-${playing}`}
          className='h-full rounded-full bg-gradient-to-r from-accent to-accent2'
          initial={{ width: "0%" }}
          animate={{ width: playing ? "100%" : "35%" }}
          transition={{ duration: playing ? 6 : 0.3, ease: "linear" }}
        />
      </div>
      <div className='mt-3 flex items-center justify-between'>
        <span className='chip'>{statusLabel[p.status]}</span>
        <div className='flex items-center gap-1'>
          <button
            type='button'
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause" : "Play"}
            className='grid h-8 w-8 place-items-center rounded-full hover:bg-fg/10'
          >
            {playing ? <FiPause size={14} /> : <FiPlay size={14} />}
          </button>
          <button
            type='button'
            onClick={() => setI((n) => (n + 1) % playable.length)}
            aria-label='Next product'
            className='grid h-8 w-8 place-items-center rounded-full hover:bg-fg/10'
          >
            <FiSkipForward size={14} />
          </button>
          <a
            href={p.url ?? p.repo}
            target='_blank'
            rel='noreferrer'
            aria-label={`Open ${p.name}`}
            className='grid h-8 w-8 place-items-center rounded-full bg-fg text-bg hover:opacity-90'
          >
            <FiArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

/** Compact roadmap status: what phase we're in */
export function PhaseWidget() {
  const current = phases.find((p) => p.status === "now")!;
  return (
    <Link
      href='/roadmap'
      className='glass group block w-full rounded-2xl p-4 shadow-window transition-transform hover:-translate-y-0.5'
    >
      <div className='mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted'>
        <span className='flex items-center gap-2'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-live' />
          </span>
          Phase {current.id}
        </span>
        <span className='transition-transform group-hover:translate-x-0.5'>
          roadmap.md →
        </span>
      </div>
      <p className='font-semibold'>{current.name}</p>
      <p className='mt-1 text-sm text-muted'>{current.goal}</p>
      <div className='mt-3 flex gap-1'>
        {phases.map((ph) => (
          <span
            key={ph.id}
            className={`h-1 flex-1 rounded-full ${ph.status === "now" ? "bg-live" : "bg-fg/15"}`}
          />
        ))}
      </div>
    </Link>
  );
}
