// ** React Imports
import type { Metadata } from "next";

// ** Third-Party Imports
import { FiGitPullRequest } from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { ApiIndex } from "@/components/api-index";
import { Window, WindowHeader } from "@/components/window";
import { site } from "@/config/site";
import { musicApis } from "@/data/music-apis";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Music API Index",
  description:
    "An open index of music APIs for developers: streaming, live, AI & audio, analytics, metadata and more.",
  path: "/music-apis",
});

const submitUrl = `${site.links.repo}/issues/new?${new URLSearchParams({
  title: "API Index: add <name>",
  body: "**Name:**\n**Docs URL:**\n**What it does (one line):**\n**Category:**\n**Free tier?**",
  labels: "api-index",
})}`;

export default function MusicAPIs() {
  return (
    <Window
      dir='music-apis'
      path='~/everyone/music-apis'
      status={
        <>
          <span>{musicApis.length} APIs</span>
          <span>community maintained</span>
        </>
      }
    >
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
        <WindowHeader eyebrow='./music-apis' title='The Music API Index'>
          Everything you can build on, in one place. Streaming catalogues, live
          events, AI audio tools, analytics and open metadata, for your next
          hack or your next company.
        </WindowHeader>
        <a
          href={submitUrl}
          target='_blank'
          rel='noreferrer'
          className='btn-ghost mb-8 shrink-0 self-start sm:self-auto'
        >
          <FiGitPullRequest /> Submit an API
        </a>
      </div>
      <ApiIndex />
    </Window>
  );
}
