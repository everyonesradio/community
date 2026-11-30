// ** APIs, Custom Components, Hooks, Utils, etc.
import { statusLabel, type ProductStatus } from "@/data/products";

const style: Record<ProductStatus, string> = {
  live: "text-live border-live/30 bg-live/10",
  beta: "text-accent border-accent/30 bg-accent/10",
  building: "text-warn border-warn/30 bg-warn/10",
  archived: "text-muted border-line/15 bg-fg/5",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={`inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase ${style[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}
