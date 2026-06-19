# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Phase 9: Testing — Complete

## Current Goal

- Project Complete (all 9 phases delivered)

## Completed

### Phase 1 — Database Design
- Models, indexes, config, app entry point

### Phase 2 — Authentication Module
- Register/login with JWT + bcrypt

### Phase 3 — Investment Module
- Investment plans, CRUD operations

### Phase 4 — Dashboard APIs
- Aggregation pipelines for stats

### Phase 5 — Referral System
- Direct referrals, referral tree, commission distribution

### Phase 6 — ROI Engine
- processDailyROI service, ROI history endpoint

### Phase 7 — Cron Scheduler
- Midnight daily ROI cron via node-cron

### Phase 8 — React Dashboard
- Vite + React 19 + Tailwind v4, all pages and components

### Phase 9 — Testing
- **Test framework**: Vitest + Supertest + MongoDB (test database `nexachain_test`)
- **Test config**: Sequential file execution, global setup with DB connection and cleanup
- **App refactored**: Extracted `startServer()` from `app.js`; created `src/index.js` entry point — app exports cleanly without auto-listening for tests
- **32 tests across 5 files — all passing**:
  - `auth.test.js` (10 tests): register success, duplicate email, missing fields, referral linking, invalid referral code, login success, wrong password, non-existent email, protected routes (no token, invalid token)
  - `investment.test.js` (10 tests): create success, transaction record, invalid plan, amount out of range, no auth, empty list, user investments, pagination, get by ID, 404
  - `dashboard.test.js` (3 tests): zero stats, reflects investments, requires auth
  - `referral.test.js` (5 tests): empty direct referrals, lists referred users, tree structure, single-level commission, multi-level commission
  - `roi.test.js` (4 tests): processes active investments, correct ROI amount (1% of 100 = 1), idempotency (second run skips), creates transaction record
- Test script: `npm test` runs `vitest run`

## Open Questions

- Wallet debit on investment — currently investment is recorded without reducing wallet balance; wallet tracks earnings only

## Architecture Decisions

- Vitest configured with `fileParallelism: false` to prevent test files from stepping on shared test database state
- Test setup connects to `nexachain_test` database and drops all collections after each test file
- `app.js` exports the Express app without auto-listening; `src/index.js` calls `startServer()` for production
- Tests use `NODE_ENV=test` (set by vitest) to skip cron and server listening
