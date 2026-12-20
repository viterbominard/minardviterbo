"use client"

import { useEffect, useId, useRef, useState, type PointerEvent, type KeyboardEvent } from "react"
import { getWorkflowGraph, type AutomationProject } from "@/config/automation-projects"
import { WorkflowIcon } from "./WorkflowIcon"
import styles from "./automation.module.css"

type View = { x: number; y: number; zoom: number }
const initial: View = { x: 0, y: 0, zoom: 1 }
const clamp = (value: number) => Math.max(0.2, Math.min(2, value))
function wrap(text: string) {
  return text.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.length - 1
    if (last >= 0 && `${lines[last]} ${word}`.length <= 23) lines[last] += ` ${word}`
    else lines.push(word)
    return lines
  }, [])
}
export function WorkflowDiagram({ project, full = false }: { project: AutomationProject; full?: boolean }) {
  return <WorkflowCanvas key={project.slug} project={project} full={full} />
}
function WorkflowCanvas({ project, full }: { project: AutomationProject; full: boolean }) {
  const graph = getWorkflowGraph(project.slug)
  const viewport = useRef<HTMLDivElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const [view, setView] = useState(initial)
  const [dragging, setDragging] = useState(false)
  const marker = useId().replace(/:/g, "")
  const minX = Math.min(...graph.nodes.map((n) => n.x))
  const minY = Math.min(...graph.nodes.map((n) => n.y))
  const nodes = graph.nodes.map((n) => {
    const wide = /^(agent|textClassifier|openAi|vectorStorePinecone)$/.test(n.type)
    const round = /lmChat|embeddings/.test(n.type)
    return { ...n, x: (n.x - minX) * 0.85 + 110, y: (n.y - minY) * 0.85 + 125, w: wide ? 166 : 72, h: round ? 60 : 72, wide, round }
  })
  const width = Math.max(...nodes.map((n) => n.x + n.w / 2)) + 110
  const height = Math.max(...nodes.map((n) => n.y)) + 130
  const byName = new Map(nodes.map((n) => [n.name, n]))
  function zoomAt(factor: number, x: number, y: number) {
    setView((old) => {
      const zoom = clamp(old.zoom * factor)
      return { x: x - ((x - old.x) * zoom) / old.zoom, y: y - ((y - old.y) * zoom) / old.zoom, zoom }
    })
  }
  useEffect(() => {
    const el = viewport.current
    if (!el) return
    function wheel(e: WheelEvent) {
      if (!el || !(e.ctrlKey || e.metaKey || document.activeElement === el)) return
      e.preventDefault()
      const rect = el.getBoundingClientRect()
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.008), e.clientX - rect.left, e.clientY - rect.top)
      else setView((old) => ({ ...old, x: old.x - e.deltaX, y: old.y - e.deltaY }))
    }
    el.addEventListener("wheel", wheel, { passive: false })
    return () => el.removeEventListener("wheel", wheel)
  }, [])
  function down(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 && e.button !== 1) return
    e.preventDefault()
    e.currentTarget.focus({ preventScroll: true })
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setDragging(true)
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(e.pointerId)
    if (!previous) return
    const before = [...pointers.current.values()]
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const after = [...pointers.current.values()]
    if (before.length === 2) {
      const distance = (p: typeof before) => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)
      const rect = e.currentTarget.getBoundingClientRect()
      const bx = (before[0].x + before[1].x) / 2 - rect.left
      const by = (before[0].y + before[1].y) / 2 - rect.top
      const ax = (after[0].x + after[1].x) / 2 - rect.left
      const ay = (after[0].y + after[1].y) / 2 - rect.top
      setView((old) => {
        const zoom = clamp((old.zoom * distance(after)) / Math.max(1, distance(before)))
        return { zoom, x: ax - ((bx - old.x) * zoom) / old.zoom, y: ay - ((by - old.y) * zoom) / old.zoom }
      })
    } else setView((old) => ({ ...old, x: old.x + e.clientX - previous.x, y: old.y + e.clientY - previous.y }))
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId)
    setDragging(pointers.current.size > 0)
  }
  function zoomCenter(factor: number) {
    const el = viewport.current
    if (el) zoomAt(factor, el.clientWidth / 2, el.clientHeight / 2)
  }
  function fit() {
    const el = viewport.current
    if (!el) return
    const zoom = Math.min(1, (el.clientWidth - 32) / width, (el.clientHeight - 32) / height)
    setView({ zoom, x: (el.clientWidth - width * zoom) / 2, y: (el.clientHeight - height * zoom) / 2 })
  }
  function keyDown(e: KeyboardEvent<HTMLDivElement>) {
    const delta: Record<string, [number, number]> = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }
    if (delta[e.key]) {
      e.preventDefault()
      const [x, y] = delta[e.key]
      setView((old) => ({ ...old, x: old.x + x, y: old.y + y }))
    } else if (["+", "=", "-", "0", "Home"].includes(e.key)) {
      e.preventDefault()
      if (e.key === "0" || e.key === "Home") setView(initial)
      else zoomCenter(e.key === "-" ? 1 / 1.2 : 1.2)
    }
  }
  return (
    <div className={`${styles.workflowCanvas} ${full ? styles.expandedCanvas : ""}`}>
      <div className={styles.canvasHint} aria-hidden="true">
        <span>WORKFLOW PREVIEW</span>
        <span>Drag to explore · Pinch to zoom</span>
      </div>
      <div
        ref={viewport}
        className={styles.canvasViewport}
        data-dragging={dragging}
        tabIndex={0}
        role="region"
        aria-label={`${project.title} interactive workflow. Drag or use arrow keys to pan. Plus and minus to zoom. Home to reset.`}
        style={{ backgroundSize: `${18 * view.zoom}px ${18 * view.zoom}px`, backgroundPosition: `${view.x}px ${view.y}px` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
        onKeyDown={keyDown}
      >
        <svg
          width={width}
          height={height}
          className={styles.workflowDiagram}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
          role="img"
          aria-label={`${project.title}: all ${nodes.length} nodes and ${graph.edges.length} connections`}
        >
          <defs>
            <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 10 5 0 10Z" fill="#777" />
            </marker>
          </defs>
          {graph.edges.map((edge, index) => {
            const from = byName.get(edge.from)!
            const to = byName.get(edge.to)!
            const main = edge.type === "main"
            const outputs = Math.max(...graph.edges.filter((e) => e.from === edge.from && e.type === "main").map((e) => e.output), 0) + 1
            const sx = main ? from.x + from.w / 2 : from.x
            const sy = main ? from.y + (edge.output - (outputs - 1) / 2) * 20 : from.y - from.h / 2
            const tx = main ? to.x - to.w / 2 : to.x + (edge.type === "ai_tool" ? 52 : to.wide ? -48 : 0)
            const ty = main ? to.y : to.y + to.h / 2
            const d = main
              ? `M${sx},${sy} C${(sx + tx) / 2},${sy} ${(sx + tx) / 2},${ty} ${tx},${ty}`
              : `M${sx},${sy} C${sx},${(sy + ty) / 2} ${tx},${(sy + ty) / 2} ${tx},${ty}`
            const label =
              from.type === "if"
                ? ["true", "false"][edge.output]
                : from.type === "textClassifier"
                  ? ["Support", "Other"][edge.output]
                  : from.type === "switch" && project.slug === "lead-qualification"
                    ? ["HIGH", "MEDIUM", "LOW"][edge.output]
                    : ""
            return (
              <g key={index}>
                <path
                  d={d}
                  fill="none"
                  stroke="#666"
                  strokeWidth="1.3"
                  strokeDasharray={main ? undefined : "5 5"}
                  markerEnd={main ? `url(#${marker})` : undefined}
                />
                {!main && (
                  <>
                    <path d={`M${tx},${ty - 5} l5,5 -5,5 -5,-5Z`} fill="#292929" stroke="#666" />
                    <text x={tx} y={ty + 17} textAnchor="middle" fill="#aaa" fontSize="9">
                      {edge.type === "ai_tool" ? "Tool" : edge.type === "ai_embedding" ? "Embedding" : "Model"}
                    </text>
                  </>
                )}
                {label && (
                  <text x={sx + 9} y={sy - 5} fill="#aaa" fontSize="9">
                    {label}
                  </text>
                )}
              </g>
            )
          })}
          {nodes.map((node) => {
            const lines = wrap(node.name)
            const outputs = [...new Set(graph.edges.filter((e) => e.from === node.name && e.type === "main").map((e) => e.output))]
            return (
              <g key={node.name} transform={`translate(${node.x},${node.y})`}>
                <title>{node.name}</title>
                <rect
                  x={-node.w / 2}
                  y={-node.h / 2}
                  width={node.w}
                  height={node.h}
                  rx={node.round ? 30 : /Trigger/.test(node.type) ? 22 : 7}
                  fill="#292929"
                  stroke="#515151"
                />
                <g transform={`translate(${node.wide ? -65 : -18},-18)`}>
                  <WorkflowIcon type={node.type} />
                </g>
                {node.wide && (
                  <text x="-20" y="4" fontSize="11" fontWeight="600" fill="#f0f0f0">
                    {node.type === "agent"
                      ? "AI Agent"
                      : node.type === "textClassifier"
                        ? "Text Classifier"
                        : node.type === "openAi"
                          ? "Score Lead Intent"
                          : "Pinecone"}
                  </text>
                )}
                {graph.edges.some((e) => e.to === node.name && e.type === "main") && <circle cx={-node.w / 2} cy="0" r="4.5" fill="#292929" stroke="#666" />}
                {outputs.map((output) => (
                  <circle key={output} cx={node.w / 2} cy={(output - Math.max(...outputs) / 2) * 20} r="4.5" fill="#292929" stroke="#666" />
                ))}
                {/Trigger|^webhook$/.test(node.type) && (
                  <text x={-node.w / 2 - 19} y="5" fill="#ff8c38" fontSize="19">
                    ϟ
                  </text>
                )}
                <text textAnchor="middle" fill="#f1f1f1" fontSize="12" fontWeight="500">
                  {lines.map((line, index) => (
                    <tspan key={index} x="0" y={node.h / 2 + 20 + index * 15}>
                      {line}
                    </tspan>
                  ))}
                </text>
                {node.type === "set" && (
                  <text textAnchor="middle" y={node.h / 2 + 24 + lines.length * 15} fill="#a2a2a2" fontSize="10">
                    manual
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <div className={styles.canvasToolbar} role="group" aria-label="Workflow canvas controls">
        <button type="button" onClick={() => zoomCenter(1 / 1.2)} disabled={view.zoom <= 0.2} aria-label="Zoom out">
          −
        </button>
        <span className={styles.zoomValue}>{Math.round(view.zoom * 100)}%</span>
        <button type="button" onClick={() => zoomCenter(1.2)} disabled={view.zoom >= 2} aria-label="Zoom in">
          +
        </button>
        <span className={styles.toolbarDivider} />
        <button type="button" onClick={fit} aria-label="Fit entire workflow" title="Fit entire workflow">
          ⛶
        </button>
        <button type="button" onClick={() => setView(initial)} aria-label="Reset workflow view" title="Reset to start at 100%">
          ↺
        </button>
      </div>
      <span className={styles.canvasReadOnly}>Read-only · {nodes.length} nodes</span>
    </div>
  )
}
