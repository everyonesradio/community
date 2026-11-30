// ** React Imports
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// ** Third-Party Imports
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGithub,
  FiMessageCircle,
  FiTag,
} from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { StatusBadge } from "@/components/status-badge";
import { Window } from "@/components/window";
import { gradient, palette } from "@/config/palette";
import { site } from "@/config/site";
import { getProduct, typeLabel, products, repoPath } from "@/data/products";
import { getContributors, getReleases, getRepo } from "@/lib/github";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const revalidate = 21600;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.name,
    description: `${p.tagline} ${p.description}`,
    path: `/products/${p.slug}`,
  });
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const path = repoPath(p);
  const [repo, releases, contributors] = await Promise.all([
    getRepo(path),
    getReleases(path),
    getContributors(path),
  ]);

  const details: [string, React.ReactNode][] = [
    ["Type", typeLabel[p.type]],
    ["Status", <StatusBadge key='s' status={p.status} />],
    ["Language", repo?.language ?? "—"],
    ["Licence", repo?.license ?? "Not set yet"],
    ["Last updated", repo ? fmt(repo.pushedAt) : "—"],
    ["Stars", repo ? String(repo.stars) : "—"],
  ];

  return (
    <Window
      dir='products'
      path={`~/everyone/products/${p.slug}`}
      status={
        <>
          <Link href='/products' className='hover:text-fg'>
            ← products
          </Link>
          <span>{path}</span>
        </>
      }
    >
      <Link
        href='/products'
        className='mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-fg'
      >
        <FiArrowLeft /> ./products
      </Link>

      <header className='flex flex-col gap-6 sm:flex-row sm:items-start'>
        <span
          className='grid h-20 w-20 shrink-0 place-items-center rounded-[28%] font-mono text-2xl font-bold shadow-icon ring-1 ring-white/20 ring-inset'
          style={{
            backgroundImage: gradient(p.family),
            color: palette[p.family].ink,
          }}
          aria-hidden
        >
          {p.glyph}
        </span>
        <div className='min-w-0 flex-1'>
          <p className='font-mono text-xs tracking-[0.2em] text-accent uppercase'>
            {typeLabel[p.type]}
          </p>
          <h1 className='mt-1 text-3xl font-semibold tracking-tight sm:text-4xl'>
            {p.name}
          </h1>
          <p className='mt-2 text-lg text-fg/80'>{p.tagline}</p>
          <div className='mt-5 flex flex-wrap gap-2'>
            {p.url && (
              <a
                href={p.url}
                target='_blank'
                rel='noreferrer'
                className='btn-primary'
              >
                Open {p.name} <FiArrowUpRight />
              </a>
            )}
            <a
              href={p.repo}
              target='_blank'
              rel='noreferrer'
              className='btn-ghost'
            >
              <FiGithub /> Source
            </a>
            <a
              href={`${p.repo}/issues/new`}
              target='_blank'
              rel='noreferrer'
              className='btn-ghost'
            >
              <FiMessageCircle /> Suggest a feature
            </a>
          </div>
        </div>
      </header>

      <div className='mt-10 grid gap-10 lg:grid-cols-[1fr_280px]'>
        <div className='min-w-0'>
          <section>
            <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
              ## about
            </h2>
            <p className='mt-3 text-lg leading-relaxed text-fg/80'>
              {p.description}
            </p>
            <ul className='mt-4 flex flex-wrap gap-1.5' aria-label='Tags'>
              {p.tags.map((t) => (
                <li key={t} className='chip'>
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {p.screenshots && p.screenshots.length > 0 && (
            <section className='mt-10'>
              <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
                ## screenshots
              </h2>
              <div className='mt-3 grid gap-4 sm:grid-cols-2'>
                {p.screenshots.map((s) => (
                  <Image
                    key={s.src}
                    src={s.src}
                    alt={s.alt}
                    width={1200}
                    height={750}
                    className='rounded-xl border border-line/10'
                  />
                ))}
              </div>
            </section>
          )}

          <section className='mt-10'>
            <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
              ## releases
            </h2>
            {releases.length > 0 ? (
              <ol className='mt-3 divide-y divide-line/10 border-y border-line/10'>
                {releases.map((r) => (
                  <li key={r.tag}>
                    <a
                      href={r.url}
                      target='_blank'
                      rel='noreferrer'
                      className='group block py-4'
                    >
                      <div className='flex items-baseline justify-between gap-4'>
                        <span className='flex items-center gap-2 font-semibold group-hover:text-accent'>
                          <FiTag className='text-muted' size={14} />
                          {r.name}
                        </span>
                        <time className='shrink-0 font-mono text-xs text-muted'>
                          {fmt(r.publishedAt)}
                        </time>
                      </div>
                      {r.body && (
                        <p className='mt-1 line-clamp-2 text-sm text-muted'>
                          {r.body}
                        </p>
                      )}
                    </a>
                  </li>
                ))}
              </ol>
            ) : (
              <p className='mt-3 text-sm text-muted'>
                No tagged releases yet. Follow along on{" "}
                <a href={p.repo} className='text-accent hover:underline'>
                  GitHub
                </a>
                .
              </p>
            )}
          </section>
        </div>

        <aside className='space-y-8'>
          <dl className='divide-y divide-line/10 rounded-2xl border border-line/10 bg-fg/2 px-4'>
            {details.map(([k, v]) => (
              <div
                key={k}
                className='flex items-center justify-between gap-4 py-3 text-sm'
              >
                <dt className='text-muted'>{k}</dt>
                <dd className='text-right font-medium'>{v}</dd>
              </div>
            ))}
          </dl>

          {contributors.length > 0 && (
            <section>
              <h2 className='font-mono text-xs tracking-[0.2em] text-muted uppercase'>
                ## contributors
              </h2>
              <ul className='mt-3 flex flex-wrap gap-2'>
                {contributors.map((c) => (
                  <li key={c.login}>
                    <a
                      href={c.url}
                      target='_blank'
                      rel='noreferrer'
                      title={c.login}
                    >
                      <Image
                        src={c.avatar}
                        alt={c.login}
                        width={36}
                        height={36}
                        className='rounded-full ring-1 ring-line/10'
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className='rounded-2xl border border-dashed border-line/20 p-4'>
            <h2 className='font-semibold'>Contribute</h2>
            <p className='mt-1 text-sm text-muted'>
              Artists and developers shape every Everyone product. Open an
              issue, pick up a good first issue, or say hi on Discord.
            </p>
            <div className='mt-3 flex flex-col gap-1.5 text-sm'>
              <a
                href={`${p.repo}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`}
                target='_blank'
                rel='noreferrer'
                className='text-accent hover:underline'
              >
                Good first issues →
              </a>
              <a
                href={site.links.discord}
                target='_blank'
                rel='noreferrer'
                className='text-accent hover:underline'
              >
                Discord →
              </a>
            </div>
          </section>
        </aside>
      </div>
    </Window>
  );
}
