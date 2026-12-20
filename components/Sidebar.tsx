"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";
import { isMuted, setMuted } from "@/lib/sound";

type Item = { label: string; href: string; external?: boolean; badge?: string };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Portfolio",
    items: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/experience" },
      { label: "Skills", href: "/skills" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Contact", href: "/contact" },
      { label: "Resume", href: profile.resumeUrl, external: true },
      ...profile.socials.map((s) => ({ label: s.label, href: s.href, external: true })),
    ],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function Logo() {
  return (
    <Link
      href="/"
      aria-label="Home"
      className="grid size-8 place-items-center rounded-[9px] border border-line bg-[#1a1a1a]"
    >
      {/* Minard's mark, traced from the supplied logo */}
      <svg viewBox="29 46 181 144" className="size-5 fill-ink" aria-hidden>
        <path d="M39 56 121 131 200 56V95L120 177 39 95Z" />
        <path d="M39 140 82 180H39Z" />
        <path d="M200 140 157 180H200Z" />
      </svg>
    </Link>
  );
}

function SoundToggle() {
  const [muted, setState] = useState(false);
  useEffect(() => {
    const sync = () => setState(isMuted());
    sync();
    window.addEventListener("soundchange", sync);
    return () => window.removeEventListener("soundchange", sync);
  }, []);
  return (
    <button
      type="button"
      onClick={() => setMuted(!muted)}
      aria-pressed={!muted}
      className="text-muted transition-colors hover:text-ink"
    >
      Sound {muted ? "off" : "on"}
    </button>
  );
}

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-5">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="mb-1 text-[12px] text-faint">{g.title}</p>
          <ul className="flex flex-col">
            {g.items.map((item) => {
              const active = !item.external && isActive(pathname, item.href);
              const cls = `group flex items-center gap-1.5 py-[3px] text-[14px] leading-[18px] transition-colors ${
                active ? "text-ink" : "text-muted hover:text-ink"
              }`;
              const inner = (
                <>
                  {item.label}
                  {item.badge && (
                    <span className="rounded-[4px] bg-[#2a1f45] px-1 text-[10px] leading-[14px] text-[#c4a8ff]">
                      {item.badge}
                    </span>
                  )}
                  {active && <span aria-hidden className="size-[5px] rounded-full bg-ink" />}
                  {item.external && (
                    <span aria-hidden className="text-[11px] opacity-0 transition-opacity group-hover:opacity-100">
                      ↗
                    </span>
                  )}
                </>
              );
              return (
                <li key={item.label}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cls}
                      onClick={onNavigate}
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Footer() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/minard.jpg"
          alt={profile.name}
          className="mb-3 aspect-[16/10] w-full rounded-[10px] border border-line object-cover object-[50%_28%]"
        />
        <p className="text-[14px] leading-[19px] text-ink">{profile.now}</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-3 inline-flex h-7 items-center rounded-full bg-ink px-3 text-[13px] text-bg transition-opacity hover:opacity-85"
        >
          Say hello
        </a>
      </div>
      <div className="flex items-center justify-between text-[12px] text-faint">
        <span>© {new Date().getFullYear()}</span>
        <SoundToggle />
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Desktop: fixed panel on the left */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[220px] flex-col justify-between bg-bg px-4 py-5 lg:flex">
        <div className="flex flex-col gap-8">
          <Logo />
          <Nav />
        </div>
        <Footer />
      </aside>

      {/* Phone and tablet: top bar with a menu */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between bg-bg/90 px-4 backdrop-blur lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="h-7 rounded-full border border-line px-3 text-[13px]"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 top-14 z-30 flex flex-col justify-between overflow-y-auto bg-bg px-4 py-6 lg:hidden">
          <Nav onNavigate={() => setOpen(false)} />
          <div className="mt-10">
            <Footer />
          </div>
        </div>
      )}
    </>
  );
}
