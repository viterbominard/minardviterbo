import graphs from "./automation-graphs.json"

export type WorkflowNode = { name: string; type: string; x: number; y: number }
export type WorkflowEdge = { from: string; to: string; type: string; output: number }
export type WorkflowGraph = { nodes: WorkflowNode[]; edges: WorkflowEdge[] }
export type WorkflowStage = { title: string; tool: string; x: number; y: number; members: string[] }
export type AutomationProject = {
  slug: keyof typeof graphs
  title: string
  category: string
  tagline: string
  description: string
  tools: string[]
  challenge: string
  outcome: string
  steps: { title: string; body: string }[]
  stages: WorkflowStage[]
}

export const automationProjects: AutomationProject[] = [
  {
    slug: "customer-support",
    title: "Customer support",
    category: "AI & KNOWLEDGE",
    tagline: "Give every support email a useful answer.",
    description: "An AI support workflow that classifies incoming email, retrieves relevant knowledge, and replies in the original Gmail thread.",
    tools: ["n8n", "Gmail", "OpenAI", "Pinecone"],
    challenge:
      "Support questions arrive alongside unrelated email. Answering them requires both identifying the request and finding the right product or policy information.",
    outcome:
      "Support messages follow a knowledge-assisted reply path, while unrelated messages stop without a response. The exported workflow sends replies directly through Gmail.",
    steps: [
      {
        title: "Receive and classify",
        body: "The Gmail trigger passes incoming messages through field preparation. An OpenAI-backed text classifier separates Customer Support from Other email.",
      },
      {
        title: "Retrieve relevant knowledge",
        body: "Support email reaches an AI agent connected to an OpenAI chat model. The agent can query a Pinecone vector store, using OpenAI embeddings to retrieve relevant information.",
      },
      {
        title: "Reply in context",
        body: "The generated answer is sent as a Gmail reply. The Other branch ends at a no-operation node, without contacting the sender.",
      },
    ],
    stages: [
      { title: "Incoming email", tool: "Gmail", x: 90, y: 170, members: ["Gmail Trigger1", "Edit Fields"] },
      { title: "Classify message", tool: "Classifier", x: 285, y: 170, members: ["Text Classifier"] },
      { title: "Support agent", tool: "AI agent", x: 485, y: 170, members: ["AI Agent"] },
      { title: "Reply in thread", tool: "Gmail", x: 690, y: 170, members: ["Reply to a message"] },
      { title: "Other · stop", tool: "No operation", x: 285, y: 330, members: ["No Operation, do nothing"] },
      { title: "Chat model", tool: "OpenAI", x: 285, y: 40, members: ["OpenAI Chat Model"] },
      { title: "Chat model", tool: "OpenAI", x: 485, y: 330, members: ["OpenAI Chat Model1"] },
      { title: "Knowledge base", tool: "Pinecone + OpenAI", x: 690, y: 330, members: ["Pinecone Vector Store", "Embeddings OpenAI"] },
    ],
  },
  {
    slug: "lead-qualification",
    title: "Lead qualification",
    category: "SALES OPERATIONS",
    tagline: "Turn incoming interest into the next action.",
    description: "Validate new leads, check for duplicates, and use AI intent scoring to route each inquiry to the right follow-up.",
    tools: ["n8n", "OpenAI", "Airtable", "Slack", "Gmail"],
    challenge:
      "A shared inbox or contact form gives every inquiry the same priority. Sales teams need a way to distinguish high-intent leads, avoid duplicates, and time follow-ups.",
    outcome:
      "High-intent leads alert sales and receive an email. Medium-intent leads receive a follow-up after 24 hours. Low-intent leads are logged in Airtable.",
    steps: [
      {
        title: "Validate and check duplicates",
        body: "A webhook receives lead data, which is formatted and checked for a valid email and a sufficiently long message. Invalid requests receive an error response. Airtable checks for existing leads before AI scoring.",
      },
      {
        title: "Score the inquiry",
        body: "OpenAI evaluates lead intent. The response is parsed, the webhook is acknowledged, and a switch routes the score into high, medium, or low intent.",
      },
      {
        title: "Follow up by priority",
        body: "High-intent leads trigger a Slack alert, an Airtable record, and a Gmail follow-up. Medium-intent leads are saved before a 24-hour wait and email. Low-intent leads are logged without an email branch.",
      },
    ],
    stages: [
      { title: "Receive & validate", tool: "Webhook", x: 90, y: 180, members: ["Webhook: Receive Lead1", "Set: Format Lead Data1", "IF: Validate Email1"] },
      { title: "Check duplicates", tool: "Airtable", x: 285, y: 180, members: ["Airtable: Check", "IF: Is"] },
      {
        title: "Score & route",
        tool: "OpenAI",
        x: 485,
        y: 180,
        members: ["AI: Score Lead Intent", "Set: Parse AI Response1", "Respond: Lead Accepted", "Switch: Route by Score"],
      },
      {
        title: "High · alert & email",
        tool: "Slack · Airtable · Gmail",
        x: 690,
        y: 40,
        members: ["Slack: Alert Sales Team", "Airtable: Save High Lead", "Email: High Intent Follow-Up"],
      },
      {
        title: "Medium · wait 24h",
        tool: "Airtable · Wait · Gmail",
        x: 690,
        y: 180,
        members: ["Airtable: Save Medium Lead1", "Wait: 24 Hour Delay", "Email: Medium Intent Follow-Up"],
      },
      { title: "Low · log lead", tool: "Airtable", x: 690, y: 330, members: ["Airtable: Log Low Lead"] },
      { title: "Invalid · respond", tool: "Webhook response", x: 90, y: 330, members: ["Respond: Webhook Error1"] },
      { title: "Existing · respond", tool: "Webhook response", x: 285, y: 330, members: ["Respond: Lead"] },
    ],
  },
  {
    slug: "client-onboarding",
    title: "Client onboarding",
    category: "CLIENT OPERATIONS",
    tagline: "Start each client relationship with a clear plan.",
    description: "Turn client details into a service-specific Jira checklist and Gmail welcome draft, with a human approval step in Slack.",
    tools: ["n8n", "Jira", "Gmail", "Slack"],
    challenge:
      "Onboarding involves repeating the same setup across project tracking, email, and team communication, while adapting the checklist to the service a client needs.",
    outcome:
      "A validated client gets a Jira issue, a tailored checklist, and a welcome email draft. Slack requests approval and records an approved or pending result; the workflow does not automatically send the draft.",
    steps: [
      {
        title: "Start with validated client details",
        body: "A manual trigger starts onboarding. Client input is validated before processing; invalid input follows a separate result branch. Valid details are normalized and used to create a Jira issue.",
      },
      {
        title: "Build the right checklist",
        body: "A service switch selects Automation, AI Integration, or CRM. The selected checklist is merged into a shared path and saved to the client’s Jira issue.",
      },
      {
        title: "Prepare the welcome and request approval",
        body: "Gmail creates a welcome draft. Slack sends an approval request and waits for a response. A final condition produces an approved or pending onboarding result.",
      },
    ],
    stages: [
      {
        title: "Start & validate",
        tool: "Manual trigger",
        x: 90,
        y: 60,
        members: ["Start onboarding", "Client input", "Validate onboarding", "Is onboarding valid?"],
      },
      { title: "Create client issue", tool: "Jira", x: 285, y: 60, members: ["Normalize client profile", "Create client issue in Jira"] },
      { title: "Select service", tool: "Switch", x: 485, y: 60, members: ["Route by service"] },
      {
        title: "Service checklists",
        tool: "Automation · AI · CRM",
        x: 690,
        y: 60,
        members: ["Generate Automation checklist", "Generate AI Integration checklist", "Generate CRM checklist", "Selected checklist"],
      },
      { title: "Invalid · stop", tool: "Validation result", x: 90, y: 210, members: ["Invalid onboarding result"] },
      { title: "Save & draft", tool: "Jira + Gmail", x: 690, y: 240, members: ["Save checklist in Jira", "Create welcome draft in Gmail"] },
      { title: "Request approval", tool: "Slack", x: 485, y: 240, members: ["Request approval in Slack", "Is human approval granted?"] },
      { title: "Approved", tool: "Onboarding result", x: 260, y: 240, members: ["Approved onboarding result"] },
      { title: "Pending", tool: "Onboarding result", x: 485, y: 385, members: ["Pending approval result"] },
    ],
  },
  {
    slug: "forum-monitoring",
    title: "Forum monitoring",
    category: "MONITORING & REPORTING",
    tagline: "Keep unanswered questions on the radar.",
    description: "Scheduled forum monitoring that parses threads, calculates SLA status, and delivers daily summaries and monthly analytics by email.",
    tools: ["n8n", "JavaScript", "Gmail"],
    challenge:
      "Following technical forum discussions manually makes it difficult to track active questions and maintain a consistent view of response performance over time.",
    outcome:
      "Daily runs filter active threads into email summaries. Monthly runs generate a separate analytics report, using the same scraping, parsing, and SLA calculation pipeline.",
    steps: [
      { title: "Run on two schedules", body: "Separate daily and monthly triggers set the run mode, then converge on the same forum scraping step." },
      {
        title: "Parse and evaluate",
        body: "JavaScript nodes scrape forums, parse threads, and calculate SLA status. A condition checks the run mode to choose the daily or monthly path.",
      },
      {
        title: "Deliver the relevant report",
        body: "The daily path filters active threads, builds a summary, prepares emails, and sends through Gmail. The monthly path calculates analytics, builds a monthly report, and emails it separately.",
      },
    ],
    stages: [
      { title: "Daily schedule", tool: "Schedule", x: 90, y: 70, members: ["Daily Trigger", "Set Daily"] },
      { title: "Monthly schedule", tool: "Schedule", x: 90, y: 270, members: ["Monthly Trigger", "Set Monthly"] },
      { title: "Scrape & parse", tool: "JavaScript", x: 285, y: 170, members: ["Scrape Forums", "Parse Threads"] },
      { title: "SLA & run mode", tool: "JavaScript + condition", x: 485, y: 170, members: ["Calculate SLA", "Daily or Monthly"] },
      { title: "Daily summary", tool: "Filter + JavaScript", x: 690, y: 70, members: ["Filter Active", "Build Summary", "Prepare Emails"] },
      { title: "Monthly analytics", tool: "JavaScript", x: 690, y: 270, members: ["Monthly Analytics", "Monthly Report"] },
      { title: "Send daily email", tool: "Gmail", x: 690, y: 170, members: ["Send Gmail"] },
      { title: "Send monthly email", tool: "Gmail", x: 690, y: 385, members: ["Send Monthly Gmail"] },
    ],
  },
]

export function getWorkflowGraph(slug: AutomationProject["slug"]): WorkflowGraph {
  return graphs[slug]
}
