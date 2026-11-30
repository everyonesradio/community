// ** React Imports
import type { Metadata } from "next";

// ** Third-Party Imports
import { FaDiscord } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Window, WindowHeader } from "@/components/window";
import { site } from "@/config/site";
import { eventFormats } from "@/data/events";
import { pageMetadata } from "@/lib/metadata";

// Hidden from navigation and search for now (see site.ts); the page still works by URL.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Events",
    description:
      "Hackathons, keynotes and listening sessions for artists and builders.",
    path: "/events",
  }),
  robots: { index: false, follow: true },
};

export default function Events() {
  return (
    <Window
      dir='events'
      path='~/everyone/events'
      status={
        <>
          <span>{eventFormats.length} formats</span>
          <span>first dates announced on Discord</span>
        </>
      }
    >
      <WindowHeader eyebrow='./events' title='Get in the room.'>
        Software gets better when the people who make it and the people who use
        it share a room. The first calendar is being set now. Join the Discord
        to hear first, or get in touch to host or sponsor.
      </WindowHeader>

      <ul className='grid gap-4 sm:grid-cols-2'>
        {eventFormats.map((e) => (
          <li
            key={e.name}
            className='rounded-2xl border border-line/10 bg-fg/2 p-5'
          >
            <div className='flex items-center justify-between gap-3'>
              <h2 className='text-lg font-semibold'>{e.name}</h2>
              <span className='chip'>{e.cadence}</span>
            </div>
            <p className='mt-2 text-sm leading-relaxed text-muted'>
              {e.description}
            </p>
            <p className='mt-4 font-mono text-[11px] uppercase tracking-widest text-warn'>
              ● Planning
            </p>
          </li>
        ))}
      </ul>

      <div className='mt-8 flex flex-wrap gap-3'>
        <a
          href={site.links.discord}
          target='_blank'
          rel='noreferrer'
          className='btn-primary'
        >
          <FaDiscord /> Hear about the first one
        </a>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("Hosting / sponsoring an Everyone event")}`}
          className='btn-ghost'
        >
          <FiMail /> Host or sponsor
        </a>
      </div>
    </Window>
  );
}
