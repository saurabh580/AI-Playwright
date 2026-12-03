# AI-Playwright — Agents Architecture

## What This Is

AI-driven E2E testing framework. AI drafts, human owns quality.

Jira ticket → PRD → Test Cases → Playwright Code → CI Report → Deploy → Post-Deploy Verify

Tools: Playwright + TypeScript + Claude / 【entity-Copilot¦canonical_name=Copilot】 / Cursor + MCP
Repo: https://github.com/saurabh580/AI-Playwright
Tests: SauceDemo (E2E) + JSONPlaceholder (API) + Simulated dApp (Web3) — 12 specs, 34 tests

## Lean Rule

1 agent in code. 2 agents in prompts. 
agents/
├── README.md
├── ARCHITECTURE.md (this file)
├── package.json
├── .env.example
├── prompts/
│ ├── prd.md
│ └── test-cases.md
├── src/
│ ├── 01-prd-agent.ts
│ └── human-gate.ts
├── evals/
│ └── prd-eval.json
├── examples/
│ └── sample-jira-ticket.md
└── output/
└── QA-124-PRD.md
Total: 10 files

## Full Flow — How It Runs at 2am
Jira Ticket moved to "Ready for QA"
↓
Jira Webhook → GitHub Action / Lambda
↓
01-prd-agent.ts (CODE — runs)

Reads ticket JSON from webhook
Calls Claude API (claude-3-5-sonnet)
Writes PRD.md to output/
Posts PRD as Jira comment
↓
HUMAN APPROVAL GATE (human-gate.ts)
Human reviews PRD in Jira / GitHub
Approve? y/n → If n, pipeline STOPS
↓
02-test-case-agent (PROMPT)
Input: Approved PRD.md
Output: Test cases mapped to acceptance criteria
Format: ID | Title | Steps | Expected | Type | Priority
↓
HUMAN APPROVAL GATE
Human reviews test cases
Approve? y/n → If n, pipeline STOPS
↓
03-playwright-generator (PROMPT)
Input: Approved test cases
Output: draft-*.spec.ts in output/ (NEVER directly in /tests)
Must use: Page Object Model, getByRole, no hardcoded waits, mocked Web3
↓
Human reviews code → Moves draft → /tests
↓
npx playwright test --project=chromium
SauceDemo E2E (12 specs)
API (JSONPlaceholder)
Web3 (Simulated dApp)
↓
04-report-analyzer (PROMPT)
Input: Allure report JSON + Playwright report
Output: 1-page Release Gate: SHIP / HOLD
Groups failures: Locator / Timing / API / Wallet / Data
↓
HUMAN APPROVAL GATE
Human reviews Release Gate
Approve? y/n → If n, NO DEPLOY
↓
Deploy
↓
05-post-deploy-verifier (PROMPT)
Input: Pre-deploy report + Post-deploy report
Output: Diff — What passed before, what fails now, is prod safe?
↓
Final Report → Jira + Slack

## The 5 Agents
### 01-prd-agent — CODE — Runs Now
Input: Jira ticket JSON
Output: `output/QA-124-PRD.md`
Does: Analyse requirements, acceptance criteria, linked docs. Identify impact, dependencies, risks. Define what to test / what NOT to test.
PRD must contain: Feature Summary, User Flow, Edge Cases (network switch, rejected signing, pending tx, disconnect), Risks (stale session, wrong address), Test Scope: Happy / Edge / Negative / Regression
How to run:
```bash
cd agents
npm install
npm run prd
# Output: output/QA-124-PRD.md — awaiting human approval

### Check

After those 2 fixes, press `Cmd + Shift + V` (Preview) in VS Code. You should see:
- Flow in a grey box
- `## The 5 Agents` as a big heading, not inside a box

If preview looks clean, push:

```bash
git add agents/ARCHITECTURE.md
git commit -m "Complete agents ARCHITECTURE.md — full flow + 5 agents + safety + evals"
git push origin main

