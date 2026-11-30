// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "The Music API Index";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/music-apis",
    title: "The Music API Index",
    subtitle: "Every API you can build music software on, in one place.",
    family: "indigo",
  });
}
