// ─────────────────────────────────────────────────────────────
// All the text on the site lives here (from John_Minard_Viterbo_Resume.pdf).
// Automation workflows live in config/automation-projects.ts.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Minard Viterbo",
  initials: "MV",
  role: "AI Automation Specialist | AI-Powered Video Editor (Claude Code)",
  location: "Nueva Ecija, Philippines",
  email: "viterbominard03@gmail.com",
  pitch:
    "I design and build workflow automations, AI agents and API integrations that cut manual work — plus AI-assisted web apps and video edits made with Claude Code.",
  now: "Currently open to full-time roles and freelance projects.",
  resumeUrl: "/resume.pdf", // drop your resume into /public/resume.pdf
  socials: [
    { label: "GitHub", href: "https://github.com/viterbominard" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/john-minard-viterbo" },
  ],
  stats: [
    { value: "50+", label: "Automations built" },
    { value: "1,000+", label: "Part numbers routed" },
    { value: "3", label: "Apps shipped" },
  ],
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "Web" | "Mobile" | "AI" | "3D";
  tags: string[];
  year?: string;
  href?: string;
  image?: string; // screenshot in /public
  tint: [string, string]; // fallback preview colors when there is no image
};

export const projects: Project[] = [
  {
    slug: "fertilyze",
    title: "Fertilyze",
    summary:
      "Flutter app that turns soil pH, NPK and organic matter readings into fertilizer recommendations, with GPS-tagged field records and yield tracking.",
    category: "Mobile",
    tags: ["Agriculture & Soil Analysis", "Flutter", "Firebase"],
    href: "https://www.fertilyze.site/",
    image: "/projects/fertilyze-preview.png",
    tint: ["#183c28", "#183c28"],
  },
  {
    slug: "new-sky-forwarders",
    title: "New Sky Forwarders",
    summary:
      "Logistics web app on Hostinger with shipment tracking by bill number, service and rate pages, Pasabuy, Pabayad, FAQs and a staff login portal.",
    category: "Web",
    tags: ["Logistics", "Laravel", "Blade", "SQL"],
    href: "https://newskyforwarders.com/login",
    image: "/projects/new-sky-preview.png",
    tint: ["#152f4b", "#152f4b"],
  },
];

export const experience = [
  {
    period: "May 2026 — Now",
    role: "Software Developer | Automation Specialist",
    company: "Freelance, Remote",
    points: [
      "Developed and deployed a logistics web app (Laravel, Blade, JavaScript, SQL on Hostinger) with shipment tracking by bill number, service and rate pages, Pasabuy, Pabayad, FAQs and a staff login portal.",
      "Built an n8n forum monitoring and SLA tracker that scrapes 5 product forums, routes questions to owners across 1,000+ part numbers, flags 72-hour SLA risks, and sends daily digests and monthly reports via Gmail.",
    ],
  },
  {
    period: "Jan 2026 — Apr 2026",
    role: "Automation Specialist Intern",
    company: "CRRDC, CLSU · Muñoz, Philippines",
    points: [
      "Deployed a self-hosted n8n automation server with Docker, giving the team a secure, cost-free platform for internal workflows.",
      "Automated seed inventory reporting with Google Forms, Sheets and Gmail in n8n, plus a Claude-powered report script; validated API requests in Postman.",
      "Developed a seed stock inventory web app with React, TypeScript, Supabase and Vercel for real-time stock visibility.",
      "Built a customer inquiry workflow in n8n that captures Google Forms requests, logs them in Sheets and replies via Gmail.",
      "Created a personal AI assistant for the supervisor with n8n, Telegram, OpenAI, Google Sheets and Pinecone.",
      "Prototyped a RAG pipeline and AI chatbot with n8n, Google Drive, Pinecone and OpenAI to answer questions from internal documents.",
    ],
  },
  {
    period: "Sept 2025 — Now",
    role: "Personal Automation Projects",
    company: "Self-directed",
    points: [
      "WhatsApp AI booking agent (OpenAI, Google Calendar) with memory, availability checks, conflict detection and automatic booking.",
      "Multi-agent AI job application assistant: a lead agent coordinates 5 tool workflows to track jobs, write copy, generate diagrams and create proposals in Google Docs.",
      "Invoice data extraction from Google Drive with OpenAI, logging to Google Sheets and sending summaries via Gmail.",
      "AI ticket classifier that checks for duplicates, creates categorized Jira tickets and alerts the team in Slack.",
    ],
  },
  {
    period: "Graduated 2026",
    role: "BS Information Technology",
    company: "Central Luzon State University · Muñoz, Philippines",
    points: [],
  },
];

export const skills = [
  {
    group: "Automation & AI",
    items: ["n8n", "Make", "Zapier", "GHL", "Trigger.dev", "OpenAI", "Anthropic (Claude)", "Claude Code", "Gemini", "MCP", "AI Agents", "RAG", "Pinecone"],
  },
  {
    group: "Development",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Laravel", "Blade", "React", "Next.js", "Node.js", "Flutter", "Tailwind CSS"],
  },
  {
    group: "Data & Infrastructure",
    items: ["SQL", "MySQL", "PostgreSQL", "Supabase", "Firebase", "Docker", "Vercel", "Hostinger", "REST APIs", "Webhooks", "Postman"],
  },
  {
    group: "Business Platforms",
    items: ["Gmail", "Google Sheets", "Drive", "Calendar", "Airtable", "HubSpot", "Jira", "Slack", "ClickUp", "Stripe", "WhatsApp"],
  },
];

// Short-form edits. Files in /public/videos are 720p web copies (with sound; previews play muted).
export const videos = [
  { slug: "devin", title: "Example 1" },
  { slug: "chatgpt", title: "Example 2" },
  { slug: "imangadzhi", title: "Example 3" },
  { slug: "lukeraw", title: "Example 4" },
];

// Animated shorts made with Claude Code. Same treatment as above. A fourth one is still to come.
export const animations = [
  { slug: "sold-winter", title: "Example 1" },
  { slug: "qr-code-scan", title: "Example 2" },
  { slug: "capture-1217", title: "Example 3" },
];
