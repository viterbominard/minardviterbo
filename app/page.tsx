import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
import { profile, projects } from "@/content/site";

export default function Home() {
  return (
    <div className="fade-in max-w-3xl">
      <PageHeader title="Home" description={`Based in ${profile.location}.`} />

      <section className="pt-10 pb-14 sm:pt-20">
        <h2 className="text-[clamp(2.2rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          Hi, I&apos;m {profile.name}.
        </h2>
        <p className="mt-3 text-[15px] font-medium text-ink">{profile.role}</p>
        <p className="mt-4 max-w-xl text-[clamp(1.05rem,2vw,1.3rem)] leading-snug tracking-[-0.01em] text-muted">
          {profile.pitch}
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <Link
            href="/projects"
            className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-bg transition-opacity hover:opacity-85"
          >
            View projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center rounded-full bg-chip px-4 text-ink transition-colors hover:bg-chip-hover"
          >
            Get in touch
          </Link>
        </div>

        <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[12px] text-muted">{s.label}</dt>
              <dd className="mt-0.5 text-2xl font-semibold tracking-tight text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] font-semibold text-ink">Selected work</h2>
          <Link href="/projects" className="text-[13px] text-muted hover:text-ink">
            All projects →
          </Link>
        </div>
        <ProjectList projects={projects.slice(0, 3)} showFilters={false} />
      </section>
    </div>
  );
}
