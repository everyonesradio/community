// ** Third-Party Imports
import type { IconType } from "react-icons";
import {
  FiBox,
  FiCalendar,
  FiCompass,
  FiFeather,
  FiHome,
  FiMap,
  FiBriefcase,
  FiRadio,
  FiUsers,
} from "react-icons/fi";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { palette, type PaletteKey, type Swatch } from "@/config/palette";
import type { DirectoryKey } from "@/config/site";

export const directoryIcons: Record<DirectoryKey | "home", IconType> = {
  home: FiHome,
  products: FiBox,
  "music-apis": FiRadio,
  events: FiCalendar,
  writings: FiFeather,
  mission: FiCompass,
  services: FiBriefcase,
  about: FiUsers,
  roadmap: FiMap,
};

/** Palette family per directory. See src/config/palette.ts for the rules. */
export const directoryFamily: Record<DirectoryKey | "home", PaletteKey> = {
  home: "graphite",
  products: "blue",
  "music-apis": "indigo",
  about: "rose",
  roadmap: "teal",
  events: "coral",
  writings: "amber",
  mission: "violet",
  services: "violet",
};

export const directorySwatch = (key: DirectoryKey | "home"): Swatch =>
  palette[directoryFamily[key]];

/** A Finder-style folder, tinted per directory */
export function FolderGlyph({ tint, id }: { tint: Swatch; id: string }) {
  return (
    <svg
      viewBox='0 0 64 52'
      className='h-full w-full drop-shadow-md'
      aria-hidden
    >
      <defs>
        <linearGradient id={`f-back-${id}`} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor={tint.deep} />
          <stop offset='1' stopColor={tint.deep} stopOpacity='0.8' />
        </linearGradient>
        <linearGradient id={`f-front-${id}`} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor={tint.light} />
          <stop offset='1' stopColor={tint.deep} />
        </linearGradient>
      </defs>
      <path
        d='M4 8a4 4 0 0 1 4-4h15l5 5h28a4 4 0 0 1 4 4v31a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z'
        fill={`url(#f-back-${id})`}
      />
      <path
        d='M4 17a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z'
        fill={`url(#f-front-${id})`}
      />
      <path
        d='M4 17a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v1H4z'
        fill='white'
        opacity='0.22'
      />
    </svg>
  );
}

/** A text document with a folded corner */
export function DocGlyph({ tint, id }: { tint: Swatch; id: string }) {
  return (
    <svg
      viewBox='0 0 52 64'
      className='h-full w-full drop-shadow-md'
      aria-hidden
    >
      <defs>
        <linearGradient id={`d-${id}`} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor={tint.light} />
          <stop offset='1' stopColor={tint.deep} />
        </linearGradient>
      </defs>
      <path
        d='M6 2h28l14 14v42a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z'
        fill='#fbfbfd'
      />
      <path d='M34 2l14 14H38a4 4 0 0 1-4-4z' fill='#dcdce4' />
      <rect
        x='10'
        y='26'
        width='26'
        height='3'
        rx='1.5'
        fill={`url(#d-${id})`}
      />
      <rect x='10' y='34' width='32' height='3' rx='1.5' fill='#c9c9d3' />
      <rect x='10' y='41' width='28' height='3' rx='1.5' fill='#c9c9d3' />
      <rect x='10' y='48' width='20' height='3' rx='1.5' fill='#c9c9d3' />
      <text
        x='10'
        y='19'
        fontFamily='ui-monospace, monospace'
        fontSize='8'
        fontWeight='700'
        fill={tint.deep}
      >
        .md
      </text>
    </svg>
  );
}
