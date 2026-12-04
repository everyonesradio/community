// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone consulting";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/services.md",
    title: "Music software, built with you and owned by you.",
    subtitle: "AI & product consulting and product development for music.",
    family: "violet",
  });
}
