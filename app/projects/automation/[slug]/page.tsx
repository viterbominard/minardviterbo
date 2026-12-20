import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { automationProjects, getWorkflowGraph } from "@/config/automation-projects"
import { WorkflowDiagram } from "@/components/automation/WorkflowDiagram"
import styles from "@/components/automation/automation.module.css"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return automationProjects.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = automationProjects.find((item) => item.slug === slug)
  return project
    ? {
        title: `${project.title} Automation | Minard Viterbo`,
        description: project.description,
        alternates: { canonical: `/projects/automation/${project.slug}` },
      }
    : { title: "Project not found" }
}
export default async function AutomationCaseStudy({ params }: Props) {
  const { slug } = await params
  const project = automationProjects.find((item) => item.slug === slug)
  if (!project) notFound()
  const graph = getWorkflowGraph(project.slug)
  return (
    <main className="inside-container-large relative z-1">
      <Link href="/projects#automation-projects" className={styles.back}>
        ← Back to automation projects
      </Link>
      <header className={styles.caseHero}>
        <span className={styles.eyebrow}>{project.category} / AUTOMATION CASE STUDY</span>
        <h1>
          {project.title}
          <span className="text-muted">.</span>
        </h1>
        <p>{project.description}</p>
        <div className={styles.tools}>
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
          <span>{graph.nodes.length} workflow nodes</span>
        </div>
      </header>
      <div className={styles.caseColumns}>
        <section>
          <h2>The challenge</h2>
          <p>{project.challenge}</p>
        </section>
        <section>
          <h2>What it delivers</h2>
          <p>{project.outcome}</p>
        </section>
      </div>
      <section className={styles.walkthrough}>
        <h2>How it works</h2>
        <ol>
          {project.steps.map((step, index) => (
            <li key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.fullWorkflow}>
        <h2>Inside the workflow</h2>
        <p>
          All {graph.nodes.length} nodes and {graph.edges.length} connections from the original n8n workflow. Drag the canvas to explore each step, or zoom out
          to see the full workflow.
        </p>
        <div className={styles.graphFrame}>
          <WorkflowDiagram project={project} full />
          <div className={styles.graphLegend}>
            <span>
              <i /> Workflow path
            </span>
            <span>
              <i /> AI model / tool connection
            </span>
          </div>
        </div>
        <details className={styles.nodeList}>
          <summary>View all workflow steps as text</summary>
          <ul>
            {graph.nodes.map((node) => (
              <li key={node.name}>{node.name}</li>
            ))}
          </ul>
        </details>
      </section>
      <Link href="/projects#automation-projects" className={styles.caseLink}>
        Explore more automations <span aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}

