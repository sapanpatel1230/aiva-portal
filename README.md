# AIVA Portal — One Portal, One Personal AI Worker per Associate

A working Phase-1 prototype of the custom portal concept: employees never touch the
Copilot UI — this portal **is** the front-end. Each associate provisions and governs
their own personal AI worker ("AIVA") built on the Microsoft AI ecosystem
(Microsoft Graph, Copilot Studio, Power Automate, MCP connectors).

## What's in this prototype

- **Command center** — worker status, KPIs, and a live-streaming activity feed
  (simulated agent events every few seconds)
- **Skills & autonomy** — 12 skills (daily brief, follow-ups, meeting triage, code
  review, feature coding, test & verify, docs/decks, weekly review…) each with a
  per-skill autonomy dial: *Ask me* → *Act + review* → *Autopilot*
- **Approvals inbox** — irreversible actions (decline meeting, send email, open PR)
  queue for human approval; approving/declining writes to the audit timeline
- **Connections** — Microsoft 365, OneDrive/SharePoint, Copilot Studio, Power
  Automate, GitHub, plus AI models (Claude, Codex, Devin) and enterprise systems
  (Jira, ServiceNow, SAP, SQL) as an MCP connector gallery
- **Worker builder** — 3-step wizard: blueprint → skills → name & default autonomy

## Tech

Vite + React 18 + TypeScript + Tailwind CSS v4. All agent behavior is currently
simulated client-side; the data model in `src/data.ts` mirrors the real backend
shapes (Graph API, Copilot Studio agents, Power Automate flows, Entra ID OBO auth)
so wiring real integrations is a swap, not a rewrite.

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # typecheck + production build
```

## Phase-2+ roadmap

1. Real Microsoft Graph integration (mail, calendar, files, Excel) via Entra ID OBO
2. Copilot Studio agent runtime + Power Automate flow triggers
3. GitHub App for code skills; MCP servers for external tools
4. Agent 365 registry for observability and audit export
