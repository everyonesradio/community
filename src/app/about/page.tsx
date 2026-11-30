// ** React Imports
import type { Metadata } from "next";

// ** Third-Party Imports
import { FaDiscord } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiRotateCw } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { gradient, palette } from "@/config/palette";
import { site } from "@/config/site";
import { phases, type PhaseStatus } from "@/data/roadmap";
import { divisions, flywheel, team } from "@/data/team";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "The company behind Everyone: a community, a product studio and, in time, a venture arm for music and technology. Founded by George Arubi.",
  path: "/about",
});

const H2 = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <h2
    id={id}
    className='mt-14 scroll-mt-20 font-mono text-xs uppercase tracking-[0.2em] text-muted'
  >
    {children}
  </h2>
);

const divisionStatus: Record<(typeof divisions)[number]["status"], string> = {
  Now: "text-accent border-accent/30 bg-accent/10",
  Next: "text-fg/80 border-line/20 bg-fg/5",
  Later: "text-muted border-dashed border-line/25",
};

const phaseStatus: Record<PhaseStatus, string> = {
  now: "border-live bg-live text-white",
  next: "border-accent/40 text-accent",
  later: "border-line/20 text-muted",
};

export default function About() {
  return (
    <Window
      dir='about'
      path='~/everyone/about.md'
      width='prose'
      status={
        <>
          <span>about.md</span>
          <span>
            {team.length} {team.length === 1 ? "person" : "people"} · open to
            more
          </span>
        </>
      }
    >
      <WindowHeader eyebrow='# about' title='The company behind Everyone.'>
        Everyone is an open ecosystem for music and technology: a community, a
        product studio, and in time a venture arm. One idea holds it together.
        Artists should be able to influence, build, own and improve the
        technology that powers their work.
      </WindowHeader>

      <H2>## the company</H2>
      <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
        {divisions.map((d) => (
          <li
            key={d.name}
            className='rounded-2xl border border-line/10 bg-fg/2 p-5'
          >
            <div className='flex items-center justify-between gap-3'>
              <h3 className='text-lg font-semibold'>{d.name}</h3>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${divisionStatus[d.status]}`}
              >
                {d.status}
              </span>
            </div>
            <p className='mt-1.5 text-sm leading-relaxed text-muted'>
              {d.text}
            </p>
          </li>
        ))}
      </ul>

      <H2>## how it fits together</H2>
      <ol className='mt-4 divide-y divide-line/10 border-y border-line/10'>
        {flywheel.map((f, i) => (
          <li
            key={f.step}
            className='grid grid-cols-[2rem_1fr] gap-3 py-3 sm:grid-cols-[2rem_9rem_1fr]'
          >
            <span className='font-mono text-xs leading-6 text-muted'>
              0{i + 1}
            </span>
            <span className='font-semibold'>{f.step}</span>
            <span className='col-start-2 text-muted sm:col-start-auto'>
              {f.text}
            </span>
          </li>
        ))}
      </ol>
      <p className='mt-3 flex items-center gap-2 text-sm text-muted'>
        <FiRotateCw size={14} aria-hidden />
        More products bring more people, more ideas and more to build.
      </p>

      <H2>## team</H2>
      <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
        {team.map((m) => (
          <li
            key={m.name}
            className='flex flex-col rounded-2xl border border-line/10 bg-fg/2 p-5'
          >
            <div className='flex items-center gap-4'>
              <span
                className='grid h-14 w-14 shrink-0 place-items-center rounded-full font-mono text-sm font-bold shadow-icon ring-1 ring-inset ring-white/20'
                style={{
                  backgroundImage: gradient("rose"),
                  color: palette.rose.ink,
                }}
                aria-hidden
              >
                {m.initials}
              </span>
              <div>
                <h3 className='text-lg font-semibold'>{m.name}</h3>
                <p className='font-mono text-xs uppercase tracking-widest text-accent'>
                  {m.role}
                </p>
              </div>
            </div>
            <p className='mt-4 flex-1 text-sm leading-relaxed text-muted'>
              {m.bio}
            </p>
            <div className='mt-4 flex flex-wrap gap-3 text-sm'>
              {m.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1 font-medium text-accent hover:underline'
                >
                  {l.label} <FiArrowUpRight size={14} aria-hidden />
                </a>
              ))}
            </div>
          </li>
        ))}
        <li className='flex flex-col justify-center rounded-2xl border border-dashed border-line/25 p-5'>
          <h3 className='font-semibold'>Build with us</h3>
          <p className='mt-1.5 text-sm leading-relaxed text-muted'>
            Everyone grows through the people who show up: artists who test,
            developers who contribute, operators who share what they know. Start
            in the Discord or on GitHub.
          </p>
          <div className='mt-4 flex flex-wrap gap-3 text-sm'>
            <a
              href={site.links.github}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1 font-medium text-accent hover:underline'
            >
              GitHub <FiArrowUpRight size={14} aria-hidden />
            </a>
            <a
              href={site.links.discord}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1 font-medium text-accent hover:underline'
            >
              Discord <FiArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </li>
      </ul>

      <H2 id='headed'>## where we&apos;re headed</H2>
      <ol className='mt-4 space-y-3'>
        {phases.map((p) => (
          <li key={p.id} className='flex gap-4'>
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[11px] ${phaseStatus[p.status]}`}
            >
              {p.id}
            </span>
            <div className='min-w-0 flex-1 border-b border-line/10 pb-3'>
              <div className='flex flex-wrap items-baseline justify-between gap-x-3'>
                <p className='font-semibold'>
                  {p.name}
                  {p.status === "now" && (
                    <span className='ml-2 font-mono text-[10px] uppercase tracking-wider text-live'>
                      now
                    </span>
                  )}
                </p>
                <span className='font-mono text-xs text-muted'>{p.window}</span>
              </div>
              <p className='mt-0.5 text-sm text-muted'>{p.goal}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className='mt-12 flex flex-wrap gap-3'>
        <a
          href={site.links.discord}
          target='_blank'
          rel='noreferrer'
          className='btn-primary'
        >
          <FaDiscord /> Join the community
        </a>
        <a href={site.links.studio} className='btn-ghost'>
          <FiMail /> Start a conversation
        </a>
      </div>
    </Window>
  );
}
