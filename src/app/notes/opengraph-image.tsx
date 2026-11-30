// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone notes";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/notes",
    title: "Notes",
    subtitle: "Notes on music, software and the business between them.",
    family: "amber",
  });
}
