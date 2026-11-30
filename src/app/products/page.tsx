import type { Metadata } from "next";
import { FiArrowUpRight, FiGithub, FiPlus } from "react-icons/fi";
import { Window, WindowHeader } from "@/components/window";
import {
  kindLabel,
  products,
  statusLabel,
  type ProductStatus,
} from "@/data/products";
import { gradient, palette } from "@/config/palette";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Open-source music apps built by Everyone, tried and tested with artists.",
};

const statusStyle: Record<ProductStatus, string> = {
  live: "text-live border-live/30 bg-live/10",
  beta: "text-accent border-accent/30 bg-accent/10",
  building: "text-warn border-warn/30 bg-warn/10",
  archived: "text-muted border-line/15 bg-fg/5",
};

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
            className='group flex flex-col rounded-2xl border border-line/10 bg-fg/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-line/20 hover:bg-fg/[0.04]'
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
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusStyle[p.status]}`}
              >
                {statusLabel[p.status]}
              </span>
            </div>
            <p className='mt-4 font-mono text-[10px] uppercase tracking-widest text-muted'>
              {kindLabel[p.kind]}
            </p>
            <h2 className='text-lg font-semibold'>{p.name}</h2>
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
            <div className='mt-5 flex gap-2'>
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
