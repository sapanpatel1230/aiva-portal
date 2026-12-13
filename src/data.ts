export type Autonomy = "ask" | "review" | "auto";

export const AUTONOMY_LABELS: Record<Autonomy, string> = {
  ask: "Ask me first",
  review: "Do it, review after",
  auto: "Fully autonomous",
};

export const AUTONOMY_STYLES: Record<Autonomy, string> = {
  ask: "bg-slate-500/15 text-slate-300 border-slate-400/30",
  review: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  auto: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
};

export interface Skill {
  id: string;
  name: string;
  icon: string;
  desc: string;
  category: "Work" | "Code" | "Meetings" | "Documents";
  enabled: boolean;
  autonomy: Autonomy;
}

export interface Approval {
  id: string;
  icon: string;
  title: string;
  detail: string;
  skill: string;
  urgency: "now" | "today";
  createdAt: string;
}

export type ActivityStatus = "done" | "running" | "awaiting";

export interface Activity {
  id: string;
  icon: string;
  title: string;
  detail: string;
  status: ActivityStatus;
  time: string;
}

export interface Connector {
  id: string;
  name: string;
  icon: string;
  desc: string;
  category: "Microsoft" | "Dev tools" | "Enterprise" | "AI models";
  connected: boolean;
}

export interface WorkerTemplate {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  desc: string;
  skillIds: string[];
  gradient: string;
}

export interface Toast {
  id: number;
  icon: string;
  text: string;
}

export const SKILLS: Skill[] = [
  { id: "daily-brief", name: "Daily Brief", icon: "☀️", desc: "Every morning: inbox triage, calendar prep, top priorities in your portal feed.", category: "Work", enabled: true, autonomy: "auto" },
  { id: "follow-ups", name: "Follow-up Chaser", icon: "📬", desc: "Tracks unanswered emails and pings, drafts and sends follow-ups on schedule.", category: "Work", enabled: true, autonomy: "review" },
  { id: "meeting-triage", name: "Meeting Triage", icon: "🗓️", desc: "Accepts, declines and reschedules invites against your rules and priorities.", category: "Meetings", enabled: true, autonomy: "ask" },
  { id: "meeting-notes", name: "Meeting Notes & Recap", icon: "📝", desc: "Joins calls, transcribes, extracts decisions and action items, files the recap.", category: "Meetings", enabled: true, autonomy: "auto" },
  { id: "docs", name: "Doc & Spreadsheet Builder", icon: "📊", desc: "Creates Excel models with live formulas, Word docs and reports from your data.", category: "Documents", enabled: true, autonomy: "review" },
  { id: "ppt", name: "Presentation Studio", icon: "🖥️", desc: "Builds decks from briefs or data, ready to present in PowerPoint Live.", category: "Documents", enabled: false, autonomy: "ask" },
  { id: "code-review", name: "Code Reviewer", icon: "🔍", desc: "Reviews every PR you're assigned, comments with findings, approves the safe ones.", category: "Code", enabled: true, autonomy: "review" },
  { id: "code-write", name: "Feature Coder", icon: "⌨️", desc: "Takes a ticket, writes the code, opens a PR with tests and a summary.", category: "Code", enabled: true, autonomy: "ask" },
  { id: "test-runner", name: "Test & Verify", icon: "🧪", desc: "Runs test suites, reproduces failures, verifies fixes before you look.", category: "Code", enabled: true, autonomy: "auto" },
  { id: "research", name: "Research Analyst", icon: "🧠", desc: "Digs through SharePoint, OneDrive and the web, returns sourced answers.", category: "Work", enabled: true, autonomy: "auto" },
  { id: "weekly-review", name: "Weekly Review", icon: "📆", desc: "Friday recap: what shipped, what slipped, next week's plan, written for you.", category: "Work", enabled: true, autonomy: "auto" },
  { id: "file-organizer", name: "File Keeper", icon: "🗂️", desc: "Keeps OneDrive and SharePoint tidy: naming, versions, archive policies.", category: "Documents", enabled: false, autonomy: "ask" },
];

export const APPROVALS: Approval[] = [
  { id: "ap1", icon: "🗓️", title: "Decline meeting invite", detail: "'Q3 Budget Sync — Finance' clashes with your client demo. AIVA drafted a polite decline + alternate slot proposal.", skill: "Meeting Triage", urgency: "now", createdAt: "2 min ago" },
  { id: "ap2", icon: "📧", title: "Send follow-up email", detail: "To Priya N. re: 'Invoice #4471 approval' — no reply in 4 days. Draft attached, tone: friendly nudge.", skill: "Follow-up Chaser", urgency: "today", createdAt: "11 min ago" },
  { id: "ap3", icon: "⌨️", title: "Open PR: payment-retry logic", detail: "AIVA implemented PAY-218 (retry with exponential backoff), 12 tests passing. Ready for your review on GitHub.", skill: "Feature Coder", urgency: "today", createdAt: "26 min ago" },
  { id: "ap4", icon: "📊", title: "Share revenue model v3", detail: "Excel model rebuilt with Q4 actuals. AIVA wants to drop it in the Finance SharePoint channel.", skill: "Doc & Spreadsheet Builder", urgency: "today", createdAt: "1 hr ago" },
];

export const INITIAL_ACTIVITY: Activity[] = [
  { id: "ac1", icon: "☀️", title: "Daily brief delivered", detail: "3 urgent emails, 2 meetings need prep, 1 invoice approval blocked on you.", status: "done", time: "8:02 AM" },
  { id: "ac2", icon: "🔍", title: "Reviewed PR #482 (api-gateway)", detail: "2 issues found: missing rate-limit on /tokens, N+1 query in loader. Comments posted.", status: "done", time: "8:41 AM" },
  { id: "ac3", icon: "🧪", title: "Nightly test run — 214 passed, 1 flaky", detail: "checkout.e2e.spec flaked on CI, reproduced locally, logged DEV-931 with repro steps.", status: "done", time: "6:15 AM" },
  { id: "ac4", icon: "📝", title: "Recap: Design sync (9:30)", detail: "4 decisions, 3 action items assigned. Recap filed to Teams + action items tracked.", status: "done", time: "10:02 AM" },
  { id: "ac5", icon: "📬", title: "Follow-up sent to vendor", detail: "3rd reminder for SOW signature, escalated to their account manager as configured.", status: "done", time: "10:31 AM" },
  { id: "ac6", icon: "⌨️", title: "Working on PAY-218", detail: "Writing retry logic with backoff in payments-service. Branch: aiva/pay-218-retry.", status: "running", time: "now" },
  { id: "ac7", icon: "🗓️", title: "Decline draft awaiting approval", detail: "Q3 Budget Sync clashes with client demo. Check your approvals.", status: "awaiting", time: "now" },
];

export const CONNECTORS: Connector[] = [
  { id: "graph", name: "Microsoft 365", icon: "🪟", desc: "Outlook, Calendar, Teams, To Do — via Microsoft Graph", category: "Microsoft", connected: true },
  { id: "onedrive", name: "OneDrive & SharePoint", icon: "☁️", desc: "Files, folders, sites, document libraries", category: "Microsoft", connected: true },
  { id: "copilot-studio", name: "Copilot Studio", icon: "🤖", desc: "Agent runtime, topics, MCP tool registry", category: "Microsoft", connected: true },
  { id: "power-automate", name: "Power Automate", icon: "⚡", desc: "Workflow engine — flows triggered by AIVA", category: "Microsoft", connected: true },
  { id: "github", name: "GitHub", icon: "🐙", desc: "Repos, PRs, reviews, actions, issues", category: "Dev tools", connected: true },
  { id: "claude", name: "Claude", icon: "🎭", desc: "Anthropic model for long-context reasoning", category: "AI models", connected: false },
  { id: "codex", name: "Codex", icon: "🌀", desc: "OpenAI coding agent for deep code tasks", category: "AI models", connected: false },
  { id: "devin", name: "Devin", icon: "🛰️", desc: "Autonomous engineering sessions for big tickets", category: "AI models", connected: false },
  { id: "jira", name: "Jira", icon: "🧩", desc: "Tickets, sprints, transitions, comments", category: "Enterprise", connected: false },
  { id: "servicenow", name: "ServiceNow", icon: "🎫", desc: "Incidents, requests, knowledge base", category: "Enterprise", connected: false },
  { id: "sap", name: "SAP", icon: "🏢", desc: "ERP data, purchase orders, approvals", category: "Enterprise", connected: false },
  { id: "sql", name: "SQL Databases", icon: "🗄️", desc: "Read/write against approved schemas", category: "Enterprise", connected: false },
];

export const TEMPLATES: WorkerTemplate[] = [
  { id: "ops", name: "Ops Chief", icon: "🛡️", tagline: "Inbox, calendar, follow-ups", desc: "Runs your day: triages mail, manages the calendar, chases follow-ups, files the daily brief.", skillIds: ["daily-brief", "follow-ups", "meeting-triage", "meeting-notes", "research", "weekly-review"], gradient: "from-indigo-500 to-sky-500" },
  { id: "dev", name: "Dev Buddy", icon: "🧑‍💻", tagline: "Code, test, PR", desc: "An engineering pair: reviews PRs, writes features from tickets, runs and verifies tests.", skillIds: ["code-review", "code-write", "test-runner", "research"], gradient: "from-fuchsia-500 to-purple-500" },
  { id: "analyst", name: "Analyst Pro", icon: "📈", tagline: "Models, decks, reports", desc: "Turns raw data into Excel models, decks and weekly reports — verified calculations only.", skillIds: ["docs", "ppt", "research", "weekly-review"], gradient: "from-emerald-500 to-teal-500" },
  { id: "full", name: "Full-time AIVA", icon: "✨", tagline: "Everything, one worker", desc: "All skills on with your chosen autonomy levels. The complete personal employee.", skillIds: SKILLS.map((s) => s.id), gradient: "from-amber-500 to-rose-500" },
];

export const WEEKLY_REVIEW = {
  shipped: ["PAY-218 retry logic implemented (PR open)", "14 PRs reviewed, 9 approved, 5 changes requested", "Vendor SOW follow-ups — signature received"],
  slipped: ["Reporting migration: blocked on data-team access (escalated)", "2 meetings rescheduled twice — policy change suggested"],
  next: ["Kick off PAY-224 feature branch Monday", "Draft Q4 planning deck skeleton", "Automate invoice-approval reminder flow"],
};

export const LIVE_EVENTS: Omit<Activity, "id" | "time">[] = [
  { icon: "📧", title: "Email triaged", detail: "Classified 'Invoice #4471' as urgent, linked to blocked approval.", status: "done" },
  { icon: "🗓️", title: "Calendar prepped", detail: "Client demo at 2 PM — briefing doc with attendee history generated.", status: "done" },
  { icon: "🔍", title: "PR review posted", detail: "PR #483 (web-dashboard): suggested memoizing the filter predicate, flagged unused import.", status: "done" },
  { icon: "🧪", title: "Tests green on aiva/pay-218-retry", detail: "12/12 unit tests pass, lint clean. PR draft ready for your approval.", status: "done" },
  { icon: "📊", title: "Excel model updated", detail: "Pulled Q4 actuals from SQL, recalculated variance sheet, 0 formula errors.", status: "done" },
  { icon: "📝", title: "Action item extracted", detail: "From 'Infra sync': 'Rotate API keys before Friday' → added to your task list.", status: "done" },
  { icon: "🧠", title: "Research completed", detail: "Summarized 6 SharePoint docs on the renewal policy, sourced citations included.", status: "done" },
  { icon: "📬", title: "Reminder scheduled", detail: "If no reply from Legal by Thursday 3 PM, second-notice will be drafted.", status: "done" },
  { icon: "⌨️", title: "Refactoring payments-service", detail: "Extracting retry policy into config-driven module, running tests as it goes.", status: "running" },
  { icon: "🗂️", title: "Files organized", detail: "Filed 12 loose documents in /Projects/2025 per your naming policy.", status: "done" },
];
