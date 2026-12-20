"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Video = { slug: string; title: string };

// Muted looping previews; clicking one opens the full video with sound and controls.
export default function VideoGrid({ group, items }: { group: string; items: Video[] }) {
  const [open, setOpen] = useState<Video | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((v) => (
          <li key={v.slug}>
            <button
              type="button"
              onClick={() => setOpen(v)}
              aria-label={`Play ${group}: ${v.title} with sound`}
              className="group relative block w-full overflow-hidden rounded-[10px] border border-line"
            >
              {/* muted + playsInline are what let browsers autoplay the preview */}
              <video
                src={`/videos/${v.slug}.mp4`}
                poster={`/videos/${v.slug}.jpg`}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
                className="aspect-[9/16] w-full bg-chip object-cover"
              />
              <span className="absolute inset-0 grid place-items-center bg-bg/0 transition group-hover:bg-bg/30">
                <span className="grid size-11 place-items-center rounded-full bg-bg/70 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-ink"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
            </button>
            <p className="mt-2 text-[13px] text-muted">{v.title}</p>
          </li>
        ))}
      </ul>

      {/* portal: the page wrapper's fade-in transform would otherwise pin "fixed" to the page, not the screen */}
      {open && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${group}: ${open.title}`}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-bg/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close video"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-chip text-ink hover:bg-chip-hover"
          >
            <svg viewBox="0 0 24 24" className="size-5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <video
            key={open.slug}
            src={`/videos/${open.slug}.mp4`}
            poster={`/videos/${open.slug}.jpg`}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="fade-in max-h-[88vh] max-w-full rounded-[12px] border border-line bg-black"
          />
        </div>,
        document.body,
      )}
    </>
  );
}
