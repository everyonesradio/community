import { getProduct, products } from "@/data/products";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Everyone product";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug)!;
  return renderOg({
    path: `~/everyone/products/${p.slug}`,
    title: p.name,
    subtitle: p.tagline,
    family: p.family,
    glyph: p.glyph,
  });
}
