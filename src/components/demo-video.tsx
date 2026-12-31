"use client";

import Image from "next/image";
import { useState } from "react";
import { FaPlay } from "react-icons/fa6";

/**
 * Click-to-play YouTube player. Until it's clicked only the local thumbnail shows,
 * so nothing loads from YouTube on page load.
 */
export function DemoVideo({ youtubeId, title, image }: { youtubeId: string; title: string; image?: { src: string; alt: string } }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-paper-raised">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer focus-visible:-outline-offset-2"
        >
          {image && <Image src={image.src} alt="" fill preload sizes="(min-width: 640px) 560px, 100vw" className="object-cover" />}
          <span className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-paper transition-colors duration-[120ms] group-hover:bg-signal group-hover:text-on-signal">
            <FaPlay aria-hidden="true" className="size-3" />
            Watch demo
          </span>
        </button>
      )}
    </div>
  );
}
