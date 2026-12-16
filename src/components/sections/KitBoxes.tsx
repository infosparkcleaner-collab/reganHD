import Image from "next/image";
import { kitBoxes } from "@/content/site";

/** The two new-kit boxes side by side, in matching 16:9 frames. */
export function KitBoxes({ priority = false, sizes = "(min-width: 1024px) 340px, 50vw", className = "" }: { priority?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {kitBoxes.map((b) => (
        <figure key={b.src} className="min-w-0">
          <div className="zoom relative aspect-[16/9] overflow-hidden rounded-[4px] bg-steel-100 shadow-[var(--shadow-1)]">
            <Image src={b.src} alt={b.alt} fill sizes={sizes} loading={priority ? "eager" : undefined} fetchPriority={priority ? "high" : undefined} className="object-cover" />
          </div>
          <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-steel-500 sm:text-[12px]">{b.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
