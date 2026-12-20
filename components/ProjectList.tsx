"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/content/site";

const FILTERS = ["All", "Web", "Mobile", "AI", "3D"] as const;

function Preview({ p, large = false }: { p: Project; large?: boolean }) {
  // Placeholder until real screenshots: a gradient card with the project's initial.
  return (
    <div
      className={`grid place-items-center overflow-hidden rounded-[10px] text-white ${
        large ? "aspect-[16/10] w-full text-5xl" : "aspect-[4/3] w-full text-xl"
      }`}
      style={{ background: `linear-gradient(135deg, ${p.tint[0]}, ${p.tint[1]})` }}
    >
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.title} preview`} className="h-full w-full object-cover object-top" />
      ) : (
        <span className="font-semibold tracking-tight opacity-90">{p.title.charAt(0)}</span>
      )}
    </div>
  );
}

export default function ProjectList({ projects, showFilters = true }: { projects: Project[]; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [zoomed, setZoomed] = useState<Project | null>(null);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoomed(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  return (
    <div>
      {showFilters && (
        <div className="mb-5 flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`h-7 rounded-full px-3 text-[13px] transition-colors ${
                filter === f ? "bg-ink text-bg" : "bg-chip text-muted hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <ul className="divide-y divide-line border-y border-line bg-bg/70 backdrop-blur-[2px]">
        {shown.map((p) => (
          <li key={p.slug} className="grid grid-cols-[96px_1fr] items-center gap-4 px-3 py-4 sm:px-4 sm:grid-cols-[140px_1fr_auto]">
            <button
              type="button"
              onClick={() => setZoomed(p)}
              aria-label={`Enlarge ${p.title} preview`}
              className="cursor-zoom-in transition-transform hover:scale-[1.02]"
            >
              <Preview p={p} />
            </button>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <h2 className="text-[15px] font-medium text-ink">{p.title}</h2>
                <span className="text-[12px] text-faint">{p.year}</span>
              </div>
              <p className="mt-0.5 text-muted">{p.summary}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-chip px-2 py-0.5 text-[12px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="col-start-2 text-[13px] text-muted hover:text-ink sm:col-start-3"
              >
                Visit ↗
              </a>
            )}
          </li>
        ))}
        {shown.length === 0 && <li className="py-8 text-muted">No projects in this category yet.</li>}
      </ul>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-bg/80 p-4 backdrop-blur-sm"
          data-sound
        >
          <div className="fade-in w-full max-w-3xl">
            <Preview p={zoomed} large />
            <p className="mt-3 text-[14px] text-ink">
              {zoomed.title} <span className="text-muted">— {zoomed.summary}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
