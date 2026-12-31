import { cn } from "@/lib/utils";

/**
 * Heading that turns raspberry from left to right as its section is read. The section needs
 * `data-fill`; ScrollProgress sets how far along it is.
 */
export function SectionHeading({ id, children, className }: { id: string; children: string; className?: string }) {
  return (
    <h2 id={id} className={cn("text-[28px] leading-[34px] font-semibold tracking-[-0.02em]", className)}>
      <span className="ak-fill">{children}</span>
    </h2>
  );
}

/** Home page version: stays pinned to the top of the screen until its section is over. */
export function PinnedHeading({ id, children, className }: { id: string; children: string; className?: string }) {
  return (
    <div className={cn("sticky top-0 z-20 bg-paper py-3", className)}>
      <SectionHeading id={id} className="ak-reveal">{children}</SectionHeading>
    </div>
  );
}
