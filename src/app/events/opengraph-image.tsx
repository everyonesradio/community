// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone events";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/events",
    title: "Events",
    subtitle: "Hackathons, keynotes and listening sessions.",
    family: "coral",
  });
}
