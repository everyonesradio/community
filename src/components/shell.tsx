"use client";
import dynamic from "next/dynamic";
import { MenuBar } from "./menu-bar";
import { Dock } from "./dock";

const Background = dynamic(() => import("./background"), { ssr: false });

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Background />
      <div
        className='desktop-grid pointer-events-none fixed inset-0 -z-10'
        aria-hidden
      />
      <MenuBar />
      <main className='relative min-h-dvh px-4 pb-32 pt-16 sm:px-6'>
        {children}
      </main>
      <Dock />
    </>
  );
}
