"use client";

// ** React Imports
import Link from "next/link";
import { useRef } from "react";

// ** Third-Party Imports
import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { DesktopIcon } from "@/components/desktop-icon";
import { Typewriter } from "@/components/typewriter";
import { PhaseWidget, ProductsWidget } from "@/components/widgets";
import { navDirectories, site } from "@/config/site";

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
        <motion.h1
          {...rise(0.08)}
          className='text-gradient mb-[-0.15em] select-none pb-[0.15em] text-[clamp(4rem,13vw,10rem)] font-semibold leading-[0.85] tracking-tighter'
        >
          Everyone
        </motion.h1>
        <motion.p
          {...rise(0.18)}
          className='mt-12 font-mono text-sm text-fg/80 sm:text-base'
        >
          <Typewriter text={site.tagline} delay={0.6} />
        </motion.p>
        <motion.p
          {...rise(0.26)}
          className='mt-5 max-w-xl text-lg leading-relaxed text-fg/75 sm:text-xl'
        >
          <span className='font-semibold text-fg'>
            Music is better when everyone&apos;s involved.
          </span>{" "}
          We build for artists, labels and music teams building what&apos;s
          next: open-source music software made with the people who use it, and
          AI &amp; product consulting from people who&apos;ve shipped in music.
        </motion.p>
        <motion.div {...rise(0.34)} className='mt-8 flex flex-wrap gap-3'>
          <a href={`mailto:${site.email}`} className='btn-primary'>
            <FiMail /> Work with us
          </a>
          <Link href='/mission' className='btn-ghost'>
            Our mission
          </Link>
        </motion.div>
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
