"use client";

import { useState } from "react";
import { tx } from "@/lib/sprache";

/**
 * Datenschutzfreundliche YouTube-Einbettung: Erst nach Klick wird
 * youtube-nocookie.com geladen – vorher fließt keine Verbindung zu Google.
 */
export default function VideoEmbed({
  id,
  titel,
  quelle,
}: {
  id: string;
  titel: string;
  quelle: string;
}) {
  const [aktiv, setAktiv] = useState(false);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-[5px] border-2 border-rule bg-flaeche">
        {aktiv ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={titel}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setAktiv(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="font-display text-base font-semibold text-ink">{titel}</span>
            <span className="font-prose text-sm text-ink-2">
              {tx("Klick lädt das Video von YouTube (datensparsam, ohne Cookies)", "Click to load the video from YouTube (privacy-friendly, no cookies)")}
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 font-prose text-sm text-ink-2">
        Video: {quelle}
      </p>
    </div>
  );
}
