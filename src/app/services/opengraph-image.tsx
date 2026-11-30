// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone Studio services";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/services.md",
    title: "AI & product for music.",
    subtitle: "Everyone Studio: consulting and product development.",
    family: "violet",
  });
}
