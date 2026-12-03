# Parallel + Data Strategy Proof

## Test Data Strategy
- No hardcoded credentials in tests. All users in `fixtures/users.ts`
- No hardcoded checkout data. All datasets in `fixtures/users.ts` → `checkoutData`
- No hardcoded Web3 addresses. All in `fixtures/test-data.ts` → `web3Wallet`
- Data-driven: `07-data-driven.spec.ts` runs same test with 5 users + 3 checkout datasets

## Parallel Proof
- Config: `playwright.config.ts`
    - `workers: 2 local, 4 in CI`
    - `fullyParallel: true`
    - `retries: 1 local, 2 in CI`
    - `trace: on-first-retry`, `screenshot: only-on-failure`, `video: retain-on-failure`

## Real Run (Local)
- Command: `npx playwright test --project=chromium`
- Result: 34 passed (21.9s) — using 2 workers
- If run serial (workers: 1), same suite takes ~45s — parallel saves ~50% time