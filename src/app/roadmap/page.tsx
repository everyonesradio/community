// ** React Imports
import type { Metadata } from "next";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { phases, type PhaseStatus } from "@/data/roadmap";
import { pageMetadata } from "@/lib/metadata";

// Hidden from navigation and search for now (see site.ts); the page still works by URL.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Roadmap",
    description:
      "What Everyone is building, phase by phase: foundation, community, the directory, the agent and partnerships.",
    path: "/roadmap",
  }),
  robots: { index: false, follow: true },
};

const badge: Record<PhaseStatus, string> = {
  now: "bg-live/15 text-live border-live/30",
  next: "bg-accent/10 text-accent border-accent/30",
  later: "bg-fg/5 text-muted border-line/15",
};

export default function Roadmap() {
  return (
    <Window
      dir='roadmap'
      path='~/everyone/roadmap.md'
      width='prose'
      status={
        <>
          <span>{phases.length} phases</span>
          <span>built in public</span>
        </>
      }
    >
      <WindowHeader eyebrow='# roadmap' title='Phase by phase.'>
        Everything at once is nothing at all. Here&apos;s the order we&apos;re
        building in, and why each step earns the next.
      </WindowHeader>
      <ol className='relative space-y-4 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-line/15'>
        {phases.map((p) => (
          <li key={p.id} className='relative pl-12'>
            <span
              className={`absolute left-0 top-5 grid h-8 w-8 place-items-center rounded-full border font-mono text-[11px] ${
                p.status === "now"
                  ? "border-live bg-live text-white shadow-[0_0_0_6px_rgb(var(--live)/0.15)]"
                  : "border-line/20 bg-bg text-muted"
              }`}
            >
              {p.id}
            </span>
            <div
              className={`rounded-2xl border p-5 ${p.status === "now" ? "border-live/30 bg-live/4" : "border-line/10 bg-fg/2"}`}
            >
              <div className='flex flex-wrap items-center gap-2'>
                <h2 className='text-lg font-semibold'>{p.name}</h2>
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badge[p.status]}`}
                >
                  {p.status}
                </span>
                <span className='ml-auto font-mono text-xs text-muted'>
                  {p.window}
                </span>
              </div>
              <p className='mt-1.5 text-fg/80'>{p.goal}</p>
              <div className='mt-4 grid gap-4 sm:grid-cols-2'>
                {p.tracks.map((t) => (
                  <div key={t.label}>
                    <p className='font-mono text-[10px] uppercase tracking-widest text-muted'>
                      {t.label}
                    </p>
                    <ul className='mt-1.5 space-y-1 text-sm text-fg/80'>
                      {t.items.map((i) => (
                        <li key={i} className='flex gap-2'>
                          <span className='mt-2 h-1 w-1 shrink-0 rounded-full bg-fg/40' />
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Window>
  );
}
