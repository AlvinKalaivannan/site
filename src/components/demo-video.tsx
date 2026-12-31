"use client";

import { useId, useState } from "react";

/**
 * "Watch demo" toggle with an inline YouTube player. The iframe only exists while open,
 * so nothing loads from YouTube until it's asked for, and closing stops playback.
 */
export function DemoVideo({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="-mt-3 px-2 pb-6 md:px-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-4 text-sm font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-[background-color,box-shadow,transform] duration-[120ms] hover:bg-paper-raised hover:shadow-[inset_0_0_0_1px_var(--signal)] motion-safe:active:scale-[0.98]"
      >
        {open ? "Close demo" : "Watch demo"}
      </button>
      <div id={panelId} hidden={!open} className="mt-4 max-w-[800px]">
        {open && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block aspect-video w-full rounded-lg border border-line bg-ink"
          />
        )}
      </div>
    </div>
  );
}
