# AI-Playwright — AI-Driven E2E Testing Framework

Playwright + TypeScript framework built by Saurabh Gaur, Principal SDET.
7+ years QA Automation + Web3 | Remote-first | Working with US / Global clients

This is not a tutorial project. This is how I actually work:
Jira Ticket → PRD → Test Cases → Automation → CI Report → Deploy → Post-Deploy Verification

## What This Proves

**1. Framework Design**
- Page Object Model (POM) — `pages/LoginPage.ts`
- Fixtures, data-driven tests, reusable helpers
- Self-healing locators & AI resilience patterns

**2. Test Coverage**
- UI: Login, Search, Add to Cart, E2E Checkout (`@smoke @regression @e2e`)
- API: `api-products.spec.ts` — Products, Brands, Search APIs
- Web3: `web3-wallet-mock.spec.ts` — WalletConnect / MetaMask mocked flows
- Visual: Screenshot comparison baselines
- Accessibility: Alt text, labels, ARIA checks
- Performance: Page load time assertions

**3. AI-Driven Workflow**
- Agent picks up ticket moved to QA in Jira
- Agent drafts PRD + test cases mapped to ticket
- Agent + I generate Playwright scripts from those cases
- I review locators, fix flaky logic, own final code
- CI runs → 【entity-Allure¦canonical_name=Allure】 report becomes release gate
- Same suite re-runs post-deploy for verification

AI drafts. I own quality.

**4. CI/CD**
- Jenkinsfile — declarative pipeline
- Parallel execution, retries, artifact archiving
- JUnit + HTML + 【entity-Allure¦canonical_name=Allure】 reporting
- 【entity-GitHub¦canonical_name=GitHub】 Webhook auto-trigger on push
- Trace on retry, Screenshot + Video on failure

## Project Structure

AI-Playwright/
├── pages/
│   └── LoginPage.ts
├── tests/
│   ├── login-success.spec.ts
│   ├── search-tshirts.spec.ts
│   ├── add-to-cart.spec.ts
│   ├── e2e-checkout.spec.ts
│   ├── api-products.spec.ts
│   ├── ai-visual-accessibility.spec.ts
│   └── web3-wallet-mock.spec.ts  # NEW - Web3 wallet flows
├── testcontexts/
├── playwright.config.ts
├── Jenkinsfile
└── .env.example

## Run Locally

npm ci
npx playwright install --with-deps chromium
npx playwright test --project=chromium
npx playwright show-report

## Reporting

HTML: npx playwright show-report
【entity-Allure¦canonical_name=Allure】: 【entity-allure¦canonical_name=Allure】 serve 【entity-allure¦canonical_name=Allure】-results
JUnit: test-results/junit-results.xml

## Author

Saurabh Gaur — Principal SDET | Playwright + TypeScript | AI-Driven QA | Web3 Testing
GitHub: github.com/saurabh580
Open to: Remote SDET / QA Automation roles for US / Global clients