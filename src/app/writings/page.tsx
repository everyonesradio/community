// ** React Imports
import type { Metadata } from "next";

// ** Third-Party Imports
import { FiArrowUpRight, FiFeather } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { gradient, palette } from "@/config/palette";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/substack";

export const metadata: Metadata = pageMetadata({
  title: "Writings",
  description:
    "Notes on music, software and the business between them. Published on Substack.",
  path: "/writings",
});

export const revalidate = 3600;

const fmt = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
};

export default async function Writings() {
  const posts = await getPosts();

  return (
    <Window
      dir='writings'
      path='~/everyone/writings'
      width='prose'
      status={
        <>
          <span>{posts.length} posts</span>
          <span>via Substack</span>
        </>
      }
    >
      <WindowHeader eyebrow='./writings' title='Writings'>
        Notes on music, software and the business between them: what we&apos;re
        building, what we&apos;re learning, and where music tech is heading.
      </WindowHeader>

      {posts.length > 0 ? (
        <ul className='-mx-3 divide-y divide-line/10'>
          {posts.map((p) => (
            <li key={p.link}>
              <a
                href={p.link}
                target='_blank'
                rel='noreferrer'
                className='group block rounded-xl px-3 py-5 transition-colors hover:bg-fg/4'
              >
                <time className='font-mono text-xs text-muted'>
                  {fmt(p.date)}
                </time>
                <h2 className='mt-1 flex items-start justify-between gap-4 text-lg font-semibold'>
                  {p.title}
                  <FiArrowUpRight className='mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent' />
                </h2>
                {p.excerpt && (
                  <p className='mt-1.5 text-sm leading-relaxed text-muted'>
                    {p.excerpt}
                  </p>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className='flex flex-col items-center rounded-2xl border border-dashed border-line/20 px-6 py-14 text-center'>
          <span
            className='grid h-12 w-12 place-items-center rounded-2xl shadow-icon'
            style={{
              backgroundImage: gradient("amber"),
              color: palette.amber.ink,
            }}
          >
            <FiFeather size={20} />
          </span>
          <h2 className='mt-5 text-lg font-semibold'>
            The first post is being written.
          </h2>
          <p className='mt-2 max-w-sm text-sm text-muted'>
            Subscribe on Substack and it&apos;ll land in your inbox. Posts show
            up here automatically once they&apos;re published.
          </p>
          <a
            href={site.links.substackProfile}
            target='_blank'
            rel='noreferrer'
            className='btn-primary mt-6'
          >
            Subscribe on Substack <FiArrowUpRight />
          </a>
        </div>
      )}
    </Window>
  );
}
