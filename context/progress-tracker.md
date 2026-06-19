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

## Wallet Debit on Investment

- Implemented: Investment amount is deducted from wallet balance at creation time
- `InvestmentService.createInvestment` now checks `User.walletBalance >= amount` (400 error if insufficient), then `$inc: { walletBalance: -amount }`
- `DashboardService.getDashboard` now reads `walletBalance` from the `User` model (actual balance) instead of computing `totalROI + totalLevelIncome`
- All 33 tests pass (1 new: "rejects investment with insufficient wallet balance")
- Relevant files changed:
  - `server/src/services/InvestmentService.js` — added balance check + debit
  - `server/src/services/DashboardService.js` — reads from User model
  - `server/src/test/investment.test.js` — tops up wallet, adds insufficient-balance test
  - `server/src/test/referral.test.js` — tops up child wallet before investing
  - `server/src/test/roi.test.js` — tops up wallet before investing
  - `server/src/test/dashboard.test.js` — tops up wallet before investing

## Architecture Decisions
