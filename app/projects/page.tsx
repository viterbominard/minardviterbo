import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PageIntro from "@/components/PageIntro";
import ProjectList from "@/components/ProjectList";
import { AutomationShowcase } from "@/components/automation/AutomationShowcase";
import { animations, projects, videos } from "@/content/site";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="fade-in max-w-3xl">
      <PageHeader title="Projects" description="Apps and automations I&apos;ve built." />
      <PageIntro title="Selected projects." text="Web and mobile apps I&apos;ve shipped, and the automations that connect tools and remove repetitive work." />

      <h2 className="mb-3 text-[15px] font-semibold text-ink">Apps</h2>
      <ProjectList projects={projects} showFilters={false} />

      {[
        { id: "video-editing", title: "Claude Code Video Editing", text: "Short-form edits made with Claude Code.", items: videos },
        { id: "animated-videos", title: "Claude Code Animated Videos", text: "Animated shorts I built and rendered with Claude Code.", items: animations },
      ].map((group) => (
      <section key={group.id} id={group.id} className="mt-16 scroll-mt-20">
        <h2 className="text-[15px] font-semibold text-ink">{group.title}</h2>
        <p className="mt-1 mb-5 text-muted">{group.text}</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {group.items.map((v) => (
            <li key={v.slug}>
              {/* muted + playsInline are what let browsers autoplay; the files have no audio track anyway */}
              <video
                src={`/videos/${v.slug}.mp4`}
                poster={`/videos/${v.slug}.jpg`}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${group.title}: ${v.title} (no sound)`}
                className="aspect-[9/16] w-full rounded-[10px] border border-line bg-chip object-cover"
              />
              <p className="mt-2 text-[13px] text-muted">{v.title}</p>
            </li>
          ))}
        </ul>
      </section>
      ))}

      <section id="automation-projects" className="mt-16 scroll-mt-20">
        <h2 className="text-[15px] font-semibold text-ink">Automation</h2>
        <p className="mt-1 mb-5 text-muted">Connecting tools and simplifying the repetitive work between them.</p>
        <AutomationShowcase />
      </section>
    </div>
  );
}
