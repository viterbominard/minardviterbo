"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import Link from "next/link"
import { automationProjects, getWorkflowGraph } from "@/config/automation-projects"
import { WorkflowDiagram } from "./WorkflowDiagram"
import styles from "./automation.module.css"

export function AutomationShowcase() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const project = automationProjects[selected]
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % automationProjects.length
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + automationProjects.length - 1) % automationProjects.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = automationProjects.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }
  return (
    <div className={styles.showcase}>
      <div className={styles.sidebar}>
        <p className={styles.eyebrow}>
          SELECTED WORKFLOWS <span> / 04</span>
        </p>
        <div role="tablist" aria-label="Automation projects" className={styles.tabs}>
          {automationProjects.map((item, index) => (
            <button
              key={item.slug}
              ref={(element) => {
                tabs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`tab-${item.slug}`}
              aria-controls={`panel-${item.slug}`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onKeyDown={(event) => onKeyDown(event, index)}
              onClick={() => setSelected(index)}
              className={`${styles.tab} ${index === selected ? styles.selected : ""}`}
            >
              <span className={styles.tabNumber}>0{index + 1}</span>
              <span>
                <span className={styles.tabTitle}>{item.title}</span>
                <span className={styles.tabDescription}>{item.tagline}</span>
              </span>
              <span className={styles.tabArrow} aria-hidden="true">
                ↗
              </span>
            </button>
          ))}
        </div>
        <p className={styles.sidebarNote}>
          <span aria-hidden="true">⑂</span> Built with n8n.
          <br />
          Designed around real work.
        </p>
      </div>
      {automationProjects.map((item, index) => (
        <div
          key={item.slug}
          role="tabpanel"
          id={`panel-${item.slug}`}
          aria-labelledby={`tab-${item.slug}`}
          tabIndex={0}
          hidden={index !== selected}
          className={styles.panel}
        >
          {index === selected && (
            <>
              <div className={styles.panelHeader}>
                <span className={styles.eyebrow}>{project.category}</span>
                <span className={styles.nodeCount}>
                  {getWorkflowGraph(project.slug).nodes.length} nodes <span>·</span> n8n
                </span>
              </div>
              <div className={styles.canvas}>
                <WorkflowDiagram project={project} />
              </div>
              <div className={styles.panelFooter}>
                <div className={styles.caption}>
                  <h3>{project.tagline}</h3>
                  <p>{project.description}</p>
                  <div className={styles.tools}>
                    {project.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.footerBottom}>
                  <span>Complete workflow · drag to explore</span>
                  <Link className={styles.caseLink} href={`/projects/automation/${project.slug}`}>
                    View Full Case Study <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

