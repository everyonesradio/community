// ** React Imports
import type { Metadata } from "next";
import Link from "next/link";

// ** Third-Party Imports
import { FiArrowUpRight, FiGithub, FiPlus } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { StatusBadge } from "@/components/status-badge";
import { Window, WindowHeader } from "@/components/window";
import { gradient, palette } from "@/config/palette";
import { site } from "@/config/site";
import { typeLabel, products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "Open-source music apps built by Everyone, tried and tested with artists.",
  path: "/products",
});

export default function Products() {
  return (
    <Window
      dir='products'
      path='~/everyone/products'
      status={
        <>
          <span>{products.length} items</span>
          <span>github.com/everyonesradio</span>
        </>
      }
    >
      <WindowHeader
        eyebrow='./products'
        title='Software, tried and tested by artists.'
      >
        Every product we build is open source. Try it, fork it, break it, and
        tell us what it should do next. The best ideas usually come from the
        artists using them.
      </WindowHeader>

      <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {products.map((p) => (
          <li
            key={p.slug}
            className='group relative flex flex-col rounded-2xl focus-within:ring-2 focus-within:ring-accent/50 border border-line/10 bg-fg/2 p-5 transition-all hover:-translate-y-0.5 hover:border-line/20 hover:bg-fg/4'
          >
            <div className='flex items-start justify-between'>
              <span
                className='grid h-12 w-12 place-items-center rounded-[28%] font-mono text-sm font-bold shadow-icon ring-1 ring-inset ring-white/20'
                style={{
                  backgroundImage: gradient(p.family),
                  color: palette[p.family].ink,
                }}
                aria-hidden
              >
                {p.glyph}
              </span>
              <StatusBadge status={p.status} />
            </div>
            <p className='mt-4 font-mono text-[10px] uppercase tracking-widest text-muted'>
              {typeLabel[p.type]}
            </p>
            <h2 className='text-lg font-semibold'>
              <Link
                href={`/products/${p.slug}`}
                className='after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none'
              >
                {p.name}
              </Link>
            </h2>
            <p className='text-sm font-medium text-fg/80'>{p.tagline}</p>
            <p className='mt-2 flex-1 text-sm leading-relaxed text-muted'>
              {p.description}
            </p>
            <div className='mt-4 flex flex-wrap gap-1.5'>
              {p.tags.map((t) => (
                <span key={t} className='chip'>
                  {t}
                </span>
              ))}
            </div>
            <div className='relative z-10 mt-5 flex gap-2'>
              {p.url && (
                <a
                  href={p.url}
                  target='_blank'
                  rel='noreferrer'
                  className='btn-primary flex-1 py-2 text-xs'
                >
                  Open <FiArrowUpRight />
                </a>
              )}
              <a
                href={p.repo}
                target='_blank'
                rel='noreferrer'
                className='btn-ghost flex-1 py-2 text-xs'
              >
                <FiGithub /> Source
              </a>
            </div>
          </li>
        ))}
        <li>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Building with Everyone")}`}
            className='flex h-full min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line/25 p-6 text-center text-muted transition-colors hover:border-accent/60 hover:text-fg'
          >
            <span className='grid h-12 w-12 place-items-center rounded-full border border-current'>
              <FiPlus size={20} />
            </span>
            <span className='font-semibold text-fg'>
              Building something for artists?
            </span>
            <span className='max-w-[22ch] text-sm'>
              Launch it with the community, or build it with us.
            </span>
          </a>
        </li>
      </ul>
    </Window>
  );
}
