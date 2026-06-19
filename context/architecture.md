# Architecture Context

## Stack

| Layer     | Technology                  | Role                                       |
| --------- | --------------------------- | ------------------------------------------ |
| Framework | React + Node.js / Express   | Frontend SPA + Backend REST API            |
| UI        | Tailwind CSS + Recharts     | Utility-first styling + charting library   |
| Forms     | React Hook Form             | Form validation and state management       |
| Auth      | JWT + Bcrypt                | Token-based auth + password hashing        |
| Database  | Mongoose + MongoDB          | ODM + document store                       |
| Scheduler | Node Cron                   | Daily automated ROI processing             |
| HTTP      | Axios + TanStack Query      | API client + server state caching          |

## System Boundaries

- `server/src/config/` — Database connection, environment config
- `server/src/models/` — Mongoose schemas (User, Investment, ReferralIncome, ROIHistory, Transaction)
- `server/src/controllers/` — Request handling and response formatting
- `server/src/services/` — Business logic (Auth, Investment, ROI, Referral, Dashboard)
- `server/src/repositories/` — Database query abstraction
- `server/src/routes/` — Express route definitions
- `server/src/middlewares/` — JWT auth, input validation, error handling
- `server/src/validators/` — Request payload validation
- `server/src/jobs/` — Cron scheduler for daily ROI
- `server/src/utils/` — Helper utilities
- `server/src/constants/` — App-wide constants (level percentages, plan configs)
- `client/src/api/` — Axios API client functions
- `client/src/pages/` — Route-level page components
- `client/src/components/` — Reusable UI components
- `client/src/hooks/` — Custom React hooks
- `client/src/layouts/` — Page layout wrappers
- `client/src/features/` — Feature-specific components and logic
- `client/src/services/` — Business logic helpers
- `client/src/routes/` — React Router configuration
- `client/src/utils/` — Frontend utility functions

## Storage Model

- **MongoDB**: All application data — users, investments, ROI history, referral income, transactions
- **File/Blob Storage**: None for MVP (all data lives in MongoDB)

## Auth and Access Model

- Users sign up with email/password; password is hashed with bcrypt
- Login returns a JWT token
- Protected routes use JWT middleware to verify token before access
- Every user has a unique referral code generated at registration
- Referral relationships are stored via `referredBy` (parent user ID) on the User model
- Users can only access their own data (investments, referrals, dashboard)

## Invariants

1. Cron must not credit the same investment twice on the same day — enforced by compound unique index on (investmentId, roiDate)
2. Password hashing must always use bcrypt before storing in the database
3. Request handlers must validate input before executing any business logic
4. API routes must enforce JWT authentication before returning any protected data
5. Every wallet movement must have a corresponding Transaction record
