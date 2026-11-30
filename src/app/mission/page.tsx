// ** React Imports
import type { Metadata } from "next";
import Link from "next/link";

// ** Third-Party Imports
import { FaDiscord } from "react-icons/fa";
import { FiArrowRight, FiMail } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window } from "@/components/window";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Mission",
  description:
    "Music has a software problem. Everyone is an open-source community where artists and builders fix it together.",
  path: "/mission",
});

const offering = [
  {
    n: "01",
    title: "Community",
    body: "Hackathons, keynotes and listening sessions that put artists, developers and music companies in the same room, and give them something to build.",
    link: { href: site.links.discord, label: "Join the Discord" },
  },
  {
    n: "02",
    title: "Artists",
    body: "Artists aren't users here, they're contributors. They write the briefs, test the builds and shape the software until it fits how they actually work.",
    link: {
      href: `mailto:${site.email}?subject=${encodeURIComponent("Artist brief")}`,
      label: "Send us a brief",
    },
  },
  {
    n: "03",
    title: "Products",
    body: "We build and ship open-source music apps, and help the community launch theirs. Everything is public, forkable and tested by the people it's for.",
    link: { href: "/products", label: "Products" },
  },
  {
    n: "04",
    title: "Studio",
    body: "AI and product consulting for artists, labels and music-tech teams: opportunity assessments, product strategy, prototypes and engineering.",
    link: { href: "/services", label: "Services" },
  },
];

const principles = [
  [
    "Shared over solitary",
    "Music is communal. The software around it should be too.",
  ],
  [
    "Built in public",
    "Open source by default. Ideas get better when more people can touch them.",
  ],
  [
    "Tried & tested",
    "Nothing is finished until artists have used it for real.",
  ],
  [
    "Artists own it",
    "Their fans, their data, their tools. We build to give control back.",
  ],
];

export default function Mission() {
  return (
    <Window
      dir='mission'
      path='~/everyone/mission.md'
      width='prose'
      status={
        <>
          <span>mission.md</span>
          <span>last edited Nov 2026</span>
        </>
      }
    >
      <article>
        <p className='font-mono text-xs uppercase tracking-[0.2em] text-accent'>
          # mission
        </p>
        <h1 className='mt-3 text-4xl font-semibold tracking-tight sm:text-5xl'>
          Music has a <span className='text-gradient'>software problem.</span>
        </h1>
        <div className='prose-os mt-6 text-lg'>
          <p>
            Technology made music easier to reach and harder to share. Listening
            drifted toward isolation, and artists became tenants on platforms
            they have no say in.
          </p>
          <p>
            <strong className='font-semibold text-fg'>Everyone</strong> is an
            open-source community where artists, developers and music companies
            build the tools together, and put them in front of real fans before
            anyone calls them finished.
          </p>
        </div>

        <h2 className='mt-14 font-mono text-xs uppercase tracking-[0.2em] text-muted'>
          ## what we do
        </h2>
        <ol className='mt-4 grid gap-3 sm:grid-cols-2'>
          {offering.map((o) => {
            const external = !o.link.href.startsWith("/");
            const cls =
              "mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:gap-2 transition-all";
            return (
              <li
                key={o.n}
                className='flex flex-col rounded-2xl border border-line/10 bg-fg/2 p-5'
              >
                <span className='font-mono text-xs text-muted'>{o.n}</span>
                <h3 className='mt-1 text-lg font-semibold'>{o.title}</h3>
                <p className='mt-1.5 flex-1 text-sm leading-relaxed text-muted'>
                  {o.body}
                </p>
                {external ? (
                  <a
                    href={o.link.href}
                    target='_blank'
                    rel='noreferrer'
                    className={cls}
                  >
                    {o.link.label} <FiArrowRight />
                  </a>
                ) : (
                  <Link href={o.link.href} className={cls}>
                    {o.link.label} <FiArrowRight />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        <h2 className='mt-14 font-mono text-xs uppercase tracking-[0.2em] text-muted'>
          ## what we believe
        </h2>
        <dl className='mt-4 divide-y divide-line/10 border-y border-line/10'>
          {principles.map(([t, d]) => (
            <div
              key={t}
              className='grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6'
            >
              <dt className='font-semibold'>{t}</dt>
              <dd className='text-muted'>{d}</dd>
            </div>
          ))}
        </dl>

        <h2 className='mt-14 font-mono text-xs uppercase tracking-[0.2em] text-muted'>
          ## where it&apos;s going
        </h2>
        <div className='prose-os mt-4'>
          <p>
            Over time, Everyone becomes a marketplace of music software that
            artists have actually tried, and an AI layer that lets any artist
            say &ldquo;I wish this app did&hellip;&rdquo; and see it built. As
            products find their footing, we&apos;ll back the teams behind them.{" "}
            <Link
              href='/about#headed'
              className='font-medium text-accent hover:underline'
            >
              See where we&apos;re headed
            </Link>
            .
          </p>
        </div>

        <p className='mt-12 text-xl font-semibold tracking-tight'>
          Everyone means everyone.
        </p>
        <p className='mt-2 text-fg/70'>
          Artist with an idea, developer with a tool, founder with a question,
          or just curious about where music is going: there&apos;s a place for
          you here.
        </p>

        <div className='mt-6 flex flex-wrap gap-3'>
          <a
            href={site.links.discord}
            target='_blank'
            rel='noreferrer'
            className='btn-primary'
          >
            <FaDiscord /> Join the community
          </a>
          <a href={`mailto:${site.email}`} className='btn-ghost'>
            <FiMail /> {site.email}
          </a>
        </div>
      </article>
    </Window>
  );
}
