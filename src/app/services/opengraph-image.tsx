// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone consulting";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/services.md",
    title: "AI & product for music.",
    subtitle: "Consulting for artists, labels and music-tech teams.",
    family: "violet",
  });
}
