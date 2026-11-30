"use client";

// ** React Imports
import dynamic from "next/dynamic";
import { useState } from "react";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { useLowPower } from "@/lib/hooks";

// ** Local Imports
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { StaticOrbs } from "./static-orbs";

const Background = dynamic(() => import("./background"), { ssr: false });

export function Shell({ children }: { children: React.ReactNode }) {
  const lowPower = useLowPower();
  const [webglReady, setWebglReady] = useState(false);

  return (
    <>
      <a
        href='#main'
        className='sr-only z-[60] rounded-lg bg-fg px-3 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2'
      >
        Skip to content
      </a>
      <StaticOrbs hidden={webglReady} />
      {!lowPower && <Background onReady={() => setWebglReady(true)} />}
      <div
        className='desktop-grid pointer-events-none fixed inset-0 -z-10'
        aria-hidden
      />
      <MenuBar />
      <main
        id='main'
        tabIndex={-1}
        className='relative min-h-dvh px-4 pt-16 pb-32 outline-none sm:px-6'
      >
        {children}
      </main>
      <Dock />
    </>
  );
}
