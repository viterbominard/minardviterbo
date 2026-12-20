import type { ReactNode } from "react"

export function WorkflowIcon({ type }: { type: string }) {
  let icon: ReactNode
  let color = "#ddd"
  if (/gmail/i.test(type))
    icon = (
      <>
        <path d="M4 10v19h6V15l8 6 8-6v14h6V10l-5-3-9 7-9-7Z" fill="#4285f4" />
        <path d="M4 10l6 5 8 6 8-6 6-5-5-3-9 7-9-7Z" fill="#ea4335" />
        <path d="M26 15v14h6V10Z" fill="#34a853" />
        <path d="M26 8v7l6-5-5-3Z" fill="#fbbc04" />
      </>
    )
  else if (/airtable/i.test(type))
    icon = (
      <>
        <path d="m3 12 14-6 16 6-15 6Z" fill="#ffbf00" />
        <path d="m3 14 13 6v11L3 25Z" fill="#24b7ee" />
        <path d="m19 20 14-6v11l-14 6Z" fill="#f82b60" />
      </>
    )
  else if (/slack/i.test(type))
    icon = (
      <g strokeWidth="6" strokeLinecap="round">
        <path d="M15 5v10M5 15h3" stroke="#36c5f0" />
        <path d="M31 15H21M21 5v3" stroke="#2eb67d" />
        <path d="M21 31V21M31 21h-3" stroke="#ecb22e" />
        <path d="M5 21h10M15 31v-3" stroke="#e01e5a" />
      </g>
    )
  else if (/jira/i.test(type))
    icon = (
      <>
        <path d="m18 3 15 15-15 15L3 18Z" fill="#2684ff" />
        <path d="m18 12 6 6-6 6-6-6Z" fill="#143b72" />
      </>
    )
  else if (/openAi|lmChat|embeddings/i.test(type))
    icon = (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} transform={`rotate(${a} 18 18)`} d="M18 6c9-4 17 7 10 14l-10 6-8-5V11l8-5 8 5v10" />
        ))}
      </g>
    )
  else if (/Pinecone/i.test(type))
    icon = (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {[8, 16, 24].map((y) => (
          <path key={y} d={`M18 ${y - 4}l9 7-9 7-9-7Z`} />
        ))}
      </g>
    )
  else {
    if (type === "set") {
      color = "#9392ff"
      icon = (
        <>
          <path d="M17 8H7v22h22V19M13 23l2-7L27 4l5 5-12 12-7 2ZM24 7l5 5" />
        </>
      )
    } else if (type === "if" || type === "switch") {
      color = type === "if" ? "#00ce68" : "#5babef"
      icon = (
        <>
          <path d="M4 9h10l8 18h10M4 27h10l8-18h10M27 4l5 5-5 5M27 22l5 5-5 5" />
        </>
      )
    } else if (/webhook/i.test(type)) {
      color = "#fa538c"
      icon = (
        <>
          <circle cx="18" cy="8" r="5" />
          <circle cx="7" cy="27" r="5" />
          <circle cx="29" cy="27" r="5" />
          <path d="m16 12-7 11m3 4h12M20 12l7 11" />
        </>
      )
    } else if (type === "code") {
      color = "#ffb65b"
      icon = (
        <>
          <path d="M13 4H9v10l-5 4 5 4v10h4M23 4h4v10l5 4-5 4v10h-4" />
        </>
      )
    } else if (/schedule|Trigger/i.test(type))
      icon = (
        <>
          <circle cx="18" cy="18" r="13" />
          <path d="M18 8v11l-6 4" />
        </>
      )
    else if (type === "wait") {
      color = "#ea80aa"
      icon = (
        <>
          <path d="M9 4h18v6l-7 8 7 8v6H9v-6l7-8-7-8Z" />
        </>
      )
    } else if (type === "filter") {
      color = "#60b2ff"
      icon = <path d="M3 8h30M9 18h18M14 28h8" />
    } else if (type === "agent")
      icon = (
        <>
          <rect x="5" y="10" width="26" height="20" rx="7" />
          <path d="M18 4v6M11 19h2m10 0h2M12 25h12" />
        </>
      )
    else if (type === "textClassifier") icon = <path d="M12 8h18v20H12L3 18Zm1 10h1" />
    else icon = <path d="m9 8 10 10L9 28m9-20 10 10-10 10M4 18h24" />
    icon = (
      <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </g>
    )
  }
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" color={color} aria-hidden="true">
      {icon}
    </svg>
  )
}
