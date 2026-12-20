import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PageIntro from "@/components/PageIntro";
import { skills } from "@/content/site";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <div className="fade-in max-w-3xl">
      <PageHeader title="Skills" description="The tools I reach for every day." />
      <PageIntro title="What I work with." text="Languages, frameworks and tools I use to ship." />
      <div className="divide-y divide-line border-y border-line bg-bg/70 backdrop-blur-[2px]">
        {skills.map((s) => (
          <section key={s.group} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
            <h2 className="text-[13px] text-faint">{s.group}</h2>
            <ul className="flex flex-wrap gap-1.5">
              {s.items.map((i) => (
                <li key={i} className="rounded-full bg-chip px-3 py-1 text-[13px] text-ink">
                  {i}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
