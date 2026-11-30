"use client";

// ** React Imports
import { useMemo, useState } from "react";

// ** Third-Party Imports
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { apiCategories, musicApis, type ApiCategory } from "@/data/music-apis";

export function ApiIndex() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ApiCategory | null>(null);
  const [openOnly, setOpenOnly] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return musicApis
      .filter((a) => !active || a.categories.includes(active))
      .filter((a) => !openOnly || a.open)
      .filter(
        (a) =>
          !q ||
          `${a.name} ${a.description} ${a.categories.join(" ")}`
            .toLowerCase()
            .includes(q)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query, active, openOnly]);

  const count = (c: ApiCategory) =>
    musicApis.filter((a) => a.categories.includes(c)).length;

  return (
    <div className='grid grid-cols-1 gap-6 lg:grid-cols-[200px_1fr]'>
      {/* Sidebar, Finder-style */}
      <aside className='min-w-0 lg:sticky lg:top-16 lg:self-start'>
        <label className='relative block'>
          <span className='sr-only'>Search APIs</span>
          <FiSearch
            className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted'
            size={14}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search'
            className='w-full rounded-lg border border-line/10 bg-fg/4 py-2 pl-8 pr-3 text-sm outline-hidden placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20'
          />
        </label>
        <p className='mb-1 mt-5 hidden px-2 font-mono text-[10px] uppercase tracking-widest text-muted lg:block'>
          Categories
        </p>
        <div className='mt-3 flex gap-1.5 overflow-x-auto pb-1 lg:mt-0 lg:flex-col lg:gap-0.5 lg:overflow-visible'>
          {[null, ...apiCategories].map((c) => {
            const selected = active === c;
            return (
              <button
                key={c ?? "all"}
                type='button'
                onClick={() => setActive(c)}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors ${
                  selected ? "bg-accent text-white" : "text-fg/80 hover:bg-fg/6"
                }`}
              >
                <span>{c ?? "All APIs"}</span>
                <span
                  className={`font-mono text-[11px] ${selected ? "text-white/80" : "text-muted"}`}
                >
                  {c ? count(c) : musicApis.length}
                </span>
              </button>
            );
          })}
        </div>
        <label className='mt-4 flex cursor-pointer items-center gap-2 px-2 text-sm text-fg/80'>
          <input
            type='checkbox'
            checked={openOnly}
            onChange={(e) => setOpenOnly(e.target.checked)}
            className='accent-[rgb(var(--accent))]'
          />
          Free / open access
        </label>
      </aside>

      {/* List */}
      <div className='min-w-0'>
        <div className='hidden grid-cols-[180px_1fr_160px_24px] gap-4 border-b border-line/10 px-3 pb-2 font-mono text-[10px] uppercase tracking-widest text-muted md:grid'>
          <span>Name</span>
          <span>Description</span>
          <span>Kind</span>
          <span />
        </div>
        <ul>
          <AnimatePresence initial={false}>
            {results.map((a) => (
              <motion.li
                key={a.name}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <a
                  href={a.url}
                  target='_blank'
                  rel='noreferrer'
                  className='group grid grid-cols-[1fr_24px] gap-x-4 gap-y-1 rounded-lg px-3 py-3 transition-colors hover:bg-accent/10 md:grid-cols-[180px_1fr_160px_24px] md:items-center'
                >
                  <span className='flex items-center gap-2 font-medium'>
                    {a.name}
                    {a.open && (
                      <span className='rounded-sm bg-live/15 px-1 font-mono text-[9px] uppercase text-live'>
                        open
                      </span>
                    )}
                  </span>
                  <FiArrowUpRight className='row-span-3 self-center justify-self-end text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:order-last md:row-span-1' />
                  <span className='text-sm text-muted'>{a.description}</span>
                  <span className='flex flex-wrap gap-1'>
                    {a.categories.map((c) => (
                      <span key={c} className='chip py-0.5'>
                        {c}
                      </span>
                    ))}
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {results.length === 0 && (
          <p className='px-3 py-16 text-center text-sm text-muted'>
            Nothing matches &ldquo;{query}&rdquo;. Know an API that should be
            here? Submit it below.
          </p>
        )}
      </div>
    </div>
  );
}
