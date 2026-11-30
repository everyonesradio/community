// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone mission";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/mission.md",
    title: "Music has a software problem.",
    subtitle: "Everyone is where artists and builders fix it, together.",
    family: "violet",
  });
}
