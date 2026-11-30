// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone writings";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/writings",
    title: "Writings",
    subtitle: "Notes on music, software and the business between them.",
    family: "amber",
  });
}
