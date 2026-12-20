import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { profile } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="fade-in max-w-3xl">
      <PageHeader title="Contact" description="Work, collabs or just a hello." />
      <section className="pt-8">
        <p className="text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
          Let&apos;s build something together.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex h-9 items-center rounded-full bg-ink px-4 text-bg transition-opacity hover:opacity-85"
        >
          {profile.email}
        </a>
        <ul className="mt-10 divide-y divide-line border-y border-line bg-bg/70 backdrop-blur-[2px]">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-3 text-muted transition-colors hover:text-ink"
              >
                {s.label} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between py-3 text-muted transition-colors hover:text-ink"
            >
              Resume (PDF) <span aria-hidden>↗</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
