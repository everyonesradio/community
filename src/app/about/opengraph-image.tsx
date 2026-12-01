// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "About Everyone";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/about.md",
    title: "The company behind Everyone.",
    subtitle: "A community, open-source products and AI & product consulting.",
    family: "rose",
  });
}
