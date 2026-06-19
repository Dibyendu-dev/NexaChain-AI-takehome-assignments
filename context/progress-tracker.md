# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Phase 7: Cron Scheduler — Complete

## Current Goal

- Phase 8: React Dashboard (next)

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
- Installed node-cron
- Created jobs/roiCron.js — scheduled at `0 0 * * *` (midnight daily), calls processDailyROI(), logs processed/skipped/errors summary
- Updated app.js — starts cron after DB connection is established
- Server verified: `[ROI Cron] Scheduled for 00:00 daily` logged on startup

## In Progress

- None

## Next Up

- Phase 8: React Dashboard — Frontend UI (Cards, Charts, Tables, Referral Tree)

## Open Questions

- Wallet debit on investment — currently investment is recorded without reducing wallet balance; wallet tracks earnings only

## Architecture Decisions

- node-cron schedules the ROI job at midnight using standard cron expression `0 0 * * *`
- Cron runs after DB connection to ensure MongoDB is available
- processDailyROI is isolated and testable independently of the cron schedule
- Errors per investment are caught and collected (do not block other investments)
- All route groups protect endpoints with JWT `authenticate` middleware

## Session Notes

- Phase 7 is lightweight — wraps existing ROIService.processDailyROI in a cron schedule
- Next session should start Phase 8: React Dashboard (frontend client)
