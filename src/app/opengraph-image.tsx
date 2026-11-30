// ** APIs, Custom Components, Hooks, Utils, etc.
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone — an open-source community for music & technology";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    path: "~/everyone",
    title: "Everyone",
    subtitle: "An open-source community for music & technology.",
    family: "violet",
  });
}
