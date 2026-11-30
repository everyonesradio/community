"use client";

// ** React Imports
import Link from "next/link";
import { useRef } from "react";

// ** Third-Party Imports
import { motion } from "framer-motion";
import { FaDiscord } from "react-icons/fa";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { DesktopIcon } from "@/components/desktop-icon";
import { PhaseWidget, ProductsWidget } from "@/components/widgets";
import { navDirectories, site } from "@/config/site";

const pillars = ["community", "products", "studio"];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Desktop() {
  const desktopRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={desktopRef}
      className='mx-auto grid min-h-[calc(100dvh-12rem)] max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-8'
    >
      {/* Hero */}
      <section className='pt-6 lg:pt-0'>
        <motion.p {...rise(0)} className='mb-5 font-mono text-xs text-muted'>
          ~/everyone <span className='text-accent'>$</span> whoami
        </motion.p>
        <motion.h1
          {...rise(0.08)}
          className='text-gradient select-none text-[clamp(4rem,13vw,10rem)] font-semibold leading-[0.85] tracking-tighter'
        >
          Everyone
        </motion.h1>
        <motion.p
          {...rise(0.18)}
          className='mt-6 font-mono text-sm text-fg/80 sm:text-base'
        >
          {site.tagline}
          <motion.span
            className='ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent'
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              times: [0, 0.5, 0.5, 1],
            }}
          />
        </motion.p>
        <motion.p
          {...rise(0.26)}
          className='mt-5 max-w-xl text-lg leading-relaxed text-fg/75 sm:text-xl'
        >
          <span className='font-semibold text-fg'>
            Music is better when everyone builds it.
          </span>{" "}
          We make music software with artists, in public: hackathons and
          keynotes, open-source products to try and fork, and an AI &amp;
          product studio for the teams building what comes next.
        </motion.p>
        <motion.div {...rise(0.34)} className='mt-8 flex flex-wrap gap-3'>
          <a
            href={site.links.discord}
            target='_blank'
            rel='noreferrer'
            className='btn-primary'
          >
            <FaDiscord /> Join the community
          </a>
          <Link href='/mission' className='btn-ghost'>
            Read the mission
          </Link>
        </motion.div>
        <motion.ul
          {...rise(0.42)}
          className='mt-10 flex flex-wrap gap-2'
          aria-label='What we do'
        >
          {pillars.map((p) => (
            <li key={p} className='chip'>
              <span className='h-1.5 w-1.5 rounded-full bg-accent' />
              {p}
            </li>
          ))}
          <li className='chip opacity-60'>
            <span className='h-1.5 w-1.5 rounded-full border border-muted' />
            ventures (later)
          </li>
        </motion.ul>
      </section>

      {/* Desktop: icons + widgets */}
      <section className='flex flex-col gap-6 lg:items-end'>
        <div className='grid grid-cols-4 justify-items-center gap-y-3 lg:gap-x-1'>
          {navDirectories.map((d, i) => (
            <DesktopIcon
              key={d.key}
              dir={d}
              index={i}
              constraints={desktopRef}
            />
          ))}
        </div>
        <motion.div
          {...rise(0.7)}
          className='grid w-full gap-4 sm:grid-cols-2 lg:max-w-sm lg:grid-cols-1'
        >
          <ProductsWidget />
          <PhaseWidget />
        </motion.div>
      </section>
    </div>
  );
}
