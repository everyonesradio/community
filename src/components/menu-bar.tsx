"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaDiscord, FaGithub } from "react-icons/fa";
import { directories, site } from "@/config/site";
import { ThemeToggle } from "./theme-toggle";

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className='w-28' />;
  return (
    <time className='hidden tabular-nums sm:block' dateTime={now.toISOString()}>
      {now.toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
      })}
      {"  "}
      {now.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      })}
    </time>
  );
}

export function MenuBar() {
  const pathname = usePathname();

  return (
    <header className='glass-strong fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-between border-x-0 border-t-0 px-3 text-[13px] sm:px-4'>
      <nav className='flex min-w-0 items-center gap-1' aria-label='Primary'>
        <Link
          href='/'
          className='mr-2 flex items-center gap-2 rounded-md px-1.5 py-0.5 font-semibold tracking-tight hover:bg-fg/10'
        >
          <span className='h-3.5 w-3.5 rounded-full bg-gradient-to-br from-accent to-accent2 shadow-[0_0_12px_rgb(var(--accent)/0.6)]' />
          {site.name}
        </Link>
        {directories.map((d) => {
          const active = pathname.startsWith(d.href);
          return (
            <Link
              key={d.key}
              href={d.href}
              className={`hidden rounded-md px-2 py-0.5 transition-colors lg:block ${
                active
                  ? "bg-fg/10 text-fg"
                  : "text-fg/70 hover:bg-fg/10 hover:text-fg"
              }`}
            >
              {d.label}
            </Link>
          );
        })}
      </nav>
      <div className='flex items-center gap-1 text-fg/80 sm:gap-2'>
        <a
          href={site.links.github}
          target='_blank'
          rel='noreferrer'
          aria-label='GitHub'
          className='grid h-7 w-7 place-items-center rounded-lg hover:bg-fg/10'
        >
          <FaGithub size={14} />
        </a>
        <a
          href={site.links.discord}
          target='_blank'
          rel='noreferrer'
          aria-label='Discord'
          className='grid h-7 w-7 place-items-center rounded-lg hover:bg-fg/10'
        >
          <FaDiscord size={15} />
        </a>
        <ThemeToggle />
        <span className='font-mono text-[12px]'>
          <Clock />
        </span>
      </div>
    </header>
  );
}
