// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone roadmap";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/roadmap.md",
    title: "Roadmap",
    subtitle: "What we're building, phase by phase.",
    family: "teal",
  });
}
