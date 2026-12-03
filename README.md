# AI-Playwright — AI-Driven E2E Testing Framework

Playwright + TypeScript framework built by Saurabh Gaur..., Principal SDET.
7+ years QA Automation + Web3 | Remote-first | Working with US / Global clients

This is not a tutorial project. This is how I actually work:
Jira Ticket → PRD → Test Cases → Automation → CI Report → Deploy → Post-Deploy Verification

## What This Proves

**1. Framework Design**
- Page Object Model (POM) — `pages/LoginPage.ts`, `InventoryPage.ts`, `CartPage.ts`, `CheckoutPage.ts`
- BasePage, Fixtures, Data-Driven tests

**2. Test Coverage — 12 Specs, 34 Tests, 1 App**
- Primary App: SauceDemo (E2E) — Login → Inventory → Cart → Checkout → Finish
- API: JSONPlaceholder — GET/POST, 404, data validation
- Web3: Simulated dApp UI — Connect, Sign, Disconnect during pending tx
- Visual, Accessibility, Performance, AI Workflow coverage

**3. AI-Driven Workflow**
- Jira Ticket → PRD → Test Cases → Playwright → CI Report → Deploy → Post-Deploy Verify
- AI drafts. I own quality.

**4. CI/CD**
- ![Jenkins Green - Build #13, 34 tests passed](docs/jenkins-green.png)
- > Real Jenkins run: Build #13 — 34 passed, 0 failed — SauceDemo + API + Web3
  ![【entity-Allure¦canonical_name=Allure】 Report - 34 passed](docs/allure-report.png)
- Jenkinsfile — Clean → Install → Test (Chromium, 2 workers local / 4 CI) → JUnit + Allure
- Allure Report is generated in Jenkins every build — see Build #13 → Allure Report

## Project Structure

AI-Playwright/
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   ├── users.ts
│   └── test-data.ts
├── tests/
│   ├── 01-login.spec.ts
│   ├── 02-inventory.spec.ts
│   ├── 03-cart.spec.ts
│   ├── 04-checkout-e2e.spec.ts
│   ├── 05-checkout-negative.spec.ts
│   ├── 06-api.spec.ts
│   ├── 07-data-driven.spec.ts
│   ├── 08-visual.spec.ts
│   ├── 09-accessibility.spec.ts
│   ├── 10-performance.spec.ts
│   ├── 11-web3-wallet.spec.ts
│   └── 12-ai-workflow.spec.ts
├── agents/
│   ├── ARCHITECTURE.md
│   ├── prompts/
│   ├── src/01-prd-agent.ts
│   └── evals/prd-eval.json
├── playwright.config.ts
├── Jenkinsfile
└── .env.example

## Run Locally

npm ci
npx playwright install --with-deps chromium
npx playwright test --project=chromium
npx playwright show-report

## Test Data & Parallel

- Data-driven: All users + checkout data in `fixtures/`, no hardcoding in tests
- Parallel: `workers: 2 local / 4 CI`, `fullyParallel: true` — 34 tests in 21.9s
- See `docs/parallel-proof.md` for full proof

## Reporting
![CI Green - 34 tests passed](docs/ci-green.png)
> Real run: 34 tests passed in 21.9s — SauceDemo + API + Web3

HTML: npx playwright show-report
Allure: npx allure serve allure-results
JUnit: test-results/junit-results.xml

## Author

Saurabh Gaur — Principal SDET | Playwright + TypeScript | AI-Driven QA | Web3 Testing
GitHub: github.com/saurabh580
Open to: Remote SDET / QA Automation roles for US / Global clients