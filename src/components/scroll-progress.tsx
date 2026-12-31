"use client";

import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Thin bar on the right edge that fills as the page is scrolled. It also drives the section
 * headings: the point reached in the page is scroll progress times page height, and each
 * `data-fill` section gets `--fill` from 0 to 1 as that point passes through it. So one heading
 * finishes before the next starts, and the last one always finishes. Goes inside <main>.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    const main = bar?.closest("main");
    if (!bar || !main) return;
    const sections = main.querySelectorAll<HTMLElement>("[data-fill]");
    let frame = 0;

    const update = () => {
      frame = 0;
      const page = document.documentElement;
      const distance = page.scrollHeight - page.clientHeight;
      const progress = distance > 0 ? clamp(window.scrollY / distance) : 1;
      const reached = progress * page.scrollHeight - window.scrollY;
      const fills = Array.from(sections, (section) => {
        const { top, height } = section.getBoundingClientRect();
        return height > 0 ? clamp((reached - top) / height) : 0;
      });
      bar.style.setProperty("--fill", String(progress));
      sections.forEach((section, i) => section.style.setProperty("--fill", String(fills[i])));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resized = new ResizeObserver(schedule);
    resized.observe(main);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resized.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-1/2 right-1.5 z-30 h-40 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-line md:right-6 md:h-52">
      <div className="size-full origin-top bg-signal [transform:scaleY(var(--fill,0))]" />
    </div>
  );
}
