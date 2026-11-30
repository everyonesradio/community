// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone products";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone/products",
    title: "Products",
    subtitle: "Open-source music software, tried and tested by artists.",
    family: "blue",
  });
}
