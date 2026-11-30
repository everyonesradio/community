// ** React Imports
import type { Metadata } from "next";
import Link from "next/link";

// ** Third-Party Imports
import { FiArrowRight, FiCheck, FiMail } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { site } from "@/config/site";
import { audiences, packages, practices, steps } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Everyone Studio: AI & product consulting and product development for artists, labels and music-tech teams.",
  path: "/services",
});

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
    {children}
  </h2>
);

export default function Services() {
  return (
    <Window
      dir='services'
      path='~/everyone/services.md'
      status={
        <>
          <span>services.md</span>
          <span>Everyone Studio</span>
        </>
      }
    >
      <div className='flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
        <WindowHeader
          eyebrow='# everyone studio'
          title='AI & product for music.'
        >
          We help artists, labels and music-tech teams figure out what to build,
          and then build it. The same people who run the Everyone community and
          ship its open-source products, working on yours.
        </WindowHeader>
        <a
          href={site.links.studio}
          className='btn-primary mb-8 shrink-0 self-start lg:self-auto'
        >
          <FiMail /> Start a conversation
        </a>
      </div>

      <section aria-labelledby='practices'>
        <H2>
          <span id='practices'>## what we do</span>
        </H2>
        <div className='mt-4 grid gap-4 md:grid-cols-2'>
          {practices.map((p) => (
            <article
              key={p.name}
              className='rounded-2xl border border-line/10 bg-fg/2 p-6'
            >
              <h3 className='text-xl font-semibold'>{p.name}</h3>
              <p className='mt-2 text-muted'>{p.summary}</p>
              <ul className='mt-4 space-y-2'>
                {p.items.map((i) => (
                  <li key={i} className='flex gap-2.5 text-sm'>
                    <FiCheck className='mt-0.5 shrink-0 text-accent' />
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className='mt-14' aria-labelledby='packages'>
        <H2>
          <span id='packages'>## ways to work together</span>
        </H2>
        <ol className='mt-4 grid gap-4 md:grid-cols-3'>
          {packages.map((p, i) => (
            <li
              key={p.name}
              className='flex flex-col rounded-2xl border border-line/10 p-5'
            >
              <div className='flex items-center justify-between'>
                <span className='font-mono text-xs text-muted'>0{i + 1}</span>
                <span className='chip'>{p.length}</span>
              </div>
              <h3 className='mt-3 text-lg font-semibold'>{p.name}</h3>
              <p className='mt-1.5 flex-1 text-sm leading-relaxed text-muted'>
                {p.description}
              </p>
              <p className='mt-4 border-t border-line/10 pt-3 text-sm'>
                <span className='font-mono text-[10px] tracking-widest text-muted uppercase'>
                  You get
                </span>
                <br />
                {p.outcome}
              </p>
            </li>
          ))}
        </ol>
        <p className='mt-3 text-sm text-muted'>
          Pricing is scoped per project. Something else in mind? Ask.
        </p>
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

      <section className='mt-14 rounded-2xl border border-line/10 bg-fg/2 p-6 sm:p-8'>
        <h2 className='text-2xl font-semibold tracking-tight'>
          Why Everyone Studio
        </h2>
        <ul className='mt-4 grid gap-4 text-sm sm:grid-cols-3'>
          <li>
            <p className='font-semibold'>We&apos;re in the industry</p>
            <p className='mt-1 text-muted'>
              Years of building music products, not a generalist agency learning
              on your budget.
            </p>
          </li>
          <li>
            <p className='font-semibold'>Artists on tap</p>
            <p className='mt-1 text-muted'>
              Prototypes get tested by real artists and fans from the Everyone
              community.
            </p>
          </li>
          <li>
            <p className='font-semibold'>You own it</p>
            <p className='mt-1 text-muted'>
              Clear IP terms. Open source only when you want it to be.
            </p>
          </li>
        </ul>
        <div className='mt-6 flex flex-wrap gap-3'>
          <a href={site.links.studio} className='btn-primary'>
            <FiMail /> Start a conversation
          </a>
          <Link href='/products' className='btn-ghost'>
            See what we&apos;ve built <FiArrowRight />
          </Link>
        </div>
      </section>
    </Window>
  );
}
