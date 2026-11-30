"use client";

// ** React Imports
import Link from "next/link";

// ** Third-Party Imports
import { FiChevronRight } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { gradient, palette } from "@/config/palette";
import { products, statusLabel } from "@/data/products";
import { phases } from "@/data/roadmap";

const featured = products.filter((p) => p.type === "product").slice(0, 3);

/** A compact list of the main products, linking out to each one */
export function ProductsWidget() {
  return (
    <div className='glass w-full rounded-2xl border border-line/10 p-4 shadow-window'>
      <div className='mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted'>
        <span>Products</span>
        <Link href='/products' className='hover:text-fg'>
          all {products.length} →
        </Link>
      </div>
      <ul className='-mx-2'>
        {featured.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/products/${p.slug}`}
              className='group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-fg/6'
            >
              <span
                className='grid h-9 w-9 shrink-0 place-items-center rounded-[28%] font-mono text-[11px] font-bold shadow-icon ring-1 ring-inset ring-white/20'
                style={{
                  backgroundImage: gradient(p.family),
                  color: palette[p.family].ink,
                }}
                aria-hidden
              >
                {p.glyph}
              </span>
              <span className='min-w-0 flex-1'>
                <span className='block truncate text-sm font-semibold'>
                  {p.name}
                </span>
                <span className='block truncate text-xs text-muted'>
                  {p.tagline}
                </span>
              </span>
              <span className='font-mono text-[10px] uppercase tracking-wider text-muted'>
                {statusLabel[p.status]}
              </span>
              <FiChevronRight
                className='shrink-0 text-muted transition-colors group-hover:text-accent'
                size={14}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Compact roadmap status: what phase we're in. Links to About while the roadmap page is hidden. */
export function PhaseWidget() {
  const current = phases.find((p) => p.status === "now") ?? phases[0];
  return (
    <Link
      href='/about#headed'
      className='glass group block w-full rounded-2xl border border-line/10 p-4 shadow-window transition-transform hover:-translate-y-0.5'
    >
      <div className='mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted'>
        <span className='flex items-center gap-2'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-live' />
          </span>
          Phase {current.id}
        </span>
        <span className='transition-transform group-hover:translate-x-0.5'>
          about.md →
        </span>
      </div>
      <p className='font-semibold'>{current.name}</p>
      <p className='mt-1 text-sm text-muted'>{current.goal}</p>
      <div className='mt-3 flex gap-1'>
        {phases.map((ph) => (
          <span
            key={ph.id}
            className={`h-1 flex-1 rounded-full ${ph.status === "now" ? "bg-live" : "bg-fg/15"}`}
          />
        ))}
      </div>
    </Link>
  );
}
