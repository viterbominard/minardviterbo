import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PageIntro from "@/components/PageIntro";
import { experience } from "@/content/site";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <div className="fade-in max-w-3xl">
      <PageHeader title="Experience" description="Where I've worked and studied." />
      <PageIntro title="Where I have worked." text="Roles, teams and what changed because I was there." />
      <ol className="divide-y divide-line border-y border-line bg-bg/70 backdrop-blur-[2px]">
        {experience.map((e) => (
          <li key={e.role + e.company} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
            <p className="text-[13px] text-faint">{e.period}</p>
            <div>
              <h2 className="text-[15px] font-medium text-ink">
                {e.role} <span className="font-normal text-muted">· {e.company}</span>
              </h2>
              <ul className="mt-2 flex flex-col gap-1 text-muted">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden className="mt-[8px] size-[4px] shrink-0 rounded-full bg-faint" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
