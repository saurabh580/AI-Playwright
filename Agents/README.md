# AI Agents — How This Framework Works

This repo uses agent-assisted QA. AI drafts, I own quality.

Flow:
Jira Ticket → PRD → Test Cases → Playwright Automation → CI Report → Deploy → Post-Deploy Verification

## Agents

| Agent | Input | Output | Human Review |
| :--- | :--- | :--- | :--- |
| 01-prd-agent | Jira ticket | PRD / Test Plan | I check scope, risks, edge cases |
| 02-test-case-agent | PRD | Test cases in Jira format | I add wallet / signing edge cases |
| 03-playwright-generator | Test cases | Playwright + TypeScript code | I fix locators, flaky logic |
| 04-report-analyzer | 【entity-Allure¦canonical_name=Allure】 / CI report | Release gate decision | I decide what ships |

Tools: Claude / Copilot / Cursor + MCP (Jira + GitHub)

## How to Run One Agent

Example — PRD Agent:
1. Copy Jira ticket into `examples/sample-jira-ticket.md`
2. Open `01-prd-agent/prompt.md` in Cursor / Claude
3. Paste ticket + prompt
4. Review output, save as PRD

No API keys needed for samples. Prompts are the logic.