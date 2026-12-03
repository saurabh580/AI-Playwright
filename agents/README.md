# AI Agents — How This Framework Works

Flow:
Jira Ticket → PRD → Test Cases → Playwright → CI Report → Deploy → Post-Deploy Verify

AI drafts. I own quality. Human approval required at every gate.

## Agents

| Agent | Type | Input | Output |
| :--- | :--- | :--- | :--- |
| 01-prd-agent | CODE — runs | Jira ticket | PRD.md |
| 02-test-case-agent | PROMPT | PRD | Test cases |
| 03-playwright-generator | PROMPT | Test cases | Draft Playwright code |

Tools: Claude / Copilot / Cursor + MCP

## How To Run (30s Demo)

```bash
cd agents
npm install
npm run prd
# Output: output/QA-124-PRD.md