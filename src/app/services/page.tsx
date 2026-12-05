// ** React Imports
import type { Metadata } from "next";
import Link from "next/link";

// ** Third-Party Imports
import { FiArrowRight, FiCheck, FiMail } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { site } from "@/config/site";
import {
  audiences,
  intro,
  path,
  reasons,
  steps,
  unsure,
} from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "AI & product consulting and product development for artists, labels and music-tech teams. You own what we build.",
  path: "/services",
});

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
    {children}
  </h2>
);

const StartButton = ({ ghost = false }: { ghost?: boolean }) => (
  <a
    href={site.links.consulting}
    className={ghost ? "btn-ghost" : "btn-primary"}
  >
    <FiMail /> Let&apos;s have a conversation
  </a>
);

export default function Services() {
  return (
    <Window dir='services' path='~/everyone/services.md'>
      <div className='flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
        <WindowHeader
          eyebrow='# consulting'
          title={intro.title}
          highlight={intro.highlight}
        >
          {intro.text}
        </WindowHeader>
        <div className='mb-8 shrink-0 self-start lg:self-auto'>
          <StartButton />
        </div>
      </div>

      <section aria-labelledby='path'>
        <H2>
          <span id='path'>## the path</span>
        </H2>
        <ol className='mt-4 divide-y divide-line/10 border-y border-line/10'>
          {path.map((s, i) => (
            <li
              key={s.name}
              className='grid gap-3 py-6 md:grid-cols-[180px_1fr] md:gap-8'
            >
              <div className='flex items-center gap-3 md:flex-col md:items-start md:gap-2'>
                <span className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
                  0{i + 1} · {s.stage}
                </span>
                <span className='chip'>{s.length}</span>
              </div>
              <div>
                <h3 className='text-xl font-semibold'>{s.name}</h3>
                <p className='mt-1 text-fg/80'>{s.promise}</p>
                <ul className='mt-4 grid gap-2 sm:grid-cols-2'>
                  {s.included.map((item) => (
                    <li key={item} className='flex gap-2.5 text-sm text-muted'>
                      <FiCheck className='mt-0.5 shrink-0 text-accent' />
                      {item}
                    </li>
                  ))}
                </ul>
                {s.example && (
                  <p className='mt-4 text-sm'>
                    <span className='font-mono text-[10px] tracking-widest text-muted uppercase'>
                      Example work
                    </span>{" "}
                    <Link
                      href={s.example.href}
                      className='underline decoration-line/30 underline-offset-4 hover:decoration-accent'
                    >
                      {s.example.text}
                    </Link>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className='mt-6 flex flex-col gap-4 rounded-2xl border border-line/10 bg-fg/2 p-6 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold'>{unsure.title}</p>
            <p className='mt-1 text-sm text-muted'>{unsure.text}</p>
          </div>
          <div className='shrink-0'>
            <StartButton ghost />
          </div>
        </div>
      </section>

      <div className='mt-14 grid gap-10 lg:grid-cols-2'>
        <section aria-labelledby='who'>
          <H2>
            <span id='who'>## who it&apos;s for</span>
          </H2>
          <dl className='mt-4 divide-y divide-line/10 border-y border-line/10'>
            {audiences.map((a) => (
              <div
                key={a.name}
                className='grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-4'
              >
                <dt className='font-semibold'>{a.name}</dt>
                <dd className='text-muted'>{a.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby='how'>
          <H2>
            <span id='how'>## how it works</span>
          </H2>
          <ol className='mt-4 space-y-3'>
            {steps.map((s, i) => (
              <li key={s.name} className='flex gap-4'>
                <span className='grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line/20 font-mono text-[11px] text-muted'>
                  {i + 1}
                </span>
                <div>
                  <p className='font-semibold'>{s.name}</p>
                  <p className='text-sm text-muted'>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section
        className='mt-14 rounded-2xl border border-line/10 bg-fg/2 p-6 sm:p-8'
        aria-labelledby='why'
      >
        <h2 id='why' className='text-2xl font-semibold tracking-tight'>
          Why work with us
        </h2>
        <ul className='mt-4 grid gap-4 text-sm sm:grid-cols-3'>
          {reasons.map((r) => (
            <li key={r.name}>
              <p className='font-semibold'>{r.name}</p>
              <p className='mt-1 text-muted'>{r.text}</p>
            </li>
          ))}
        </ul>
        <div className='mt-6 flex flex-wrap gap-3'>
          <StartButton />
          <Link href='/products' className='btn-ghost'>
            See what we&apos;ve built <FiArrowRight />
          </Link>
        </div>
      </section>
    </Window>
  );
}
