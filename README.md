# NexaChain — Investment & Referral Platform

A full-stack MERN application that enables users to invest in predefined plans, earn daily ROI, and earn referral commissions through a multi-level referral network.

---

## Project Setup

### Prerequisites

- Node.js >= 18
- MongoDB >= 6.0 (running locally or via cloud)
- npm

### 1. Clone and Install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment

Create `server/.env` (or edit the existing one):

```env
MONGODB_URI=mongodb://localhost:27017/investment
JWT_SECRET=your-secret-key-change-in-production
PORT=3000
```

### 3. Start MongoDB

Ensure MongoDB is running locally:

```bash
mongod
```

Or set `MONGODB_URI` to a MongoDB Atlas / cloud connection string.

### 4. Start the Server

```bash
cd server
npm run dev
```

Server starts on `http://localhost:3000` with cron scheduled for daily ROI at midnight.

### 5. Start the Frontend

```bash
cd client
npm run dev
```

Frontend starts on `http://localhost:5173`.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGODB_URI` | `mongodb://localhost:27017/investment` | MongoDB connection string |
| `JWT_SECRET` | (required) | Secret key for signing JWT tokens |
| `PORT` | `3000` | Server port |

---

## API Overview

Base URL: `http://localhost:3000/api`

All protected endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register a new user |
| POST | `/api/auth/login` | No | Login and get JWT |
| POST | `/api/investments` | Yes | Create an investment |
| GET | `/api/investments` | Yes | List user's investments (paginated) |
| GET | `/api/investments/:id` | Yes | Get investment by ID |
| GET | `/api/dashboard` | Yes | Get aggregated dashboard stats |
| GET | `/api/referrals/direct` | Yes | List direct referrals |
| GET | `/api/referrals/tree` | Yes | Get referral hierarchy tree |
| GET | `/api/history/roi` | Yes | Get ROI credit history (paginated) |
| GET | `/api/history/referral` | Yes | Get referral income history (paginated) |

Full API documentation with request/response examples is available at `server/api-docs.md`.

---

## Investment Plans

| Plan | Amount | Daily ROI | Duration |
|------|--------|-----------|----------|
| Starter | $100 – $499 | 1% | 30 days |
| Growth | $500 – $999 | 1.2% | 60 days |
| Premium | $1,000 – $4,999 | 1.5% | 90 days |
| Elite | $5,000 – $99,999 | 2% | 120 days |

---

## Referral Commission Structure

| Level | Commission |
|-------|-----------|
| 1 | 10% |
| 2 | 5% |
| 3 | 2% |

Commissions are distributed automatically when a downline user creates an investment. The system walks up to 3 levels of the referral chain.

---

## Daily ROI Process

A cron job runs every midnight (`0 0 * * *`) and:

1. Fetches all active, non-expired investments
2. Checks if ROI was already generated for today (idempotency check)
3. Calculates ROI = `investment amount x daily ROI %`
4. Credits each user's wallet and total ROI counter
5. Creates ROI history and transaction records

Duplicate credit is prevented by a compound unique index on `(investmentId, roiDate)` in the ROIHistory collection.

---

## Running Tests

```bash
cd server
npm test
```

33 tests across 5 test files covering:
- Auth (register, login, referral linking, protected routes)
- Investments (CRUD, validation, pagination, insufficient balance)
- Dashboard (aggregation stats)
- Referrals (direct list, tree, commission distribution)
- ROI engine (processing, idempotency, transactions)

---

## Project Structure

```
├── server/                    # Express + MongoDB backend
│   ├── src/
│   │   ├── config/            # Database connection
│   │   ├── constants/         # Plans, percentages, enums
│   │   ├── controllers/       # Request handlers
│   │   ├── jobs/              # Cron scheduler
│   │   ├── middlewares/       # JWT auth middleware
│   │   ├── models/            # Mongoose schemas
│   │   ├── repositories/      # Data access layer
│   │   ├── routes/            # Route definitions
│   │   ├── services/          # Business logic
│   │   ├── test/              # Vitest test files
│   │   ├── utils/             # Helpers
│   │   ├── validators/        # Input validation
│   │   ├── app.js             # Express app setup
│   │   └── index.js           # Entry point
│   ├── postman/               # Postman collection
│   └── api-docs.md            # Full API docs with examples
│
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── api/               # Axios API modules
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # Auth context
│   │   ├── layouts/           # Main layout + navbar
│   │   ├── pages/             # Route pages
│   │   └── App.jsx            # Route definitions
│   └── vite.config.js
│
├── context/                   # Project context files
└── README.md
```

---

## Assumptions Made During Development

1. **Wallet is debited on investment** — The wallet balance represents earnings (ROI + referral commissions) minus amounts spent on investments. Users must have sufficient wallet balance before creating an investment. A withdrawal module would be needed to handle payouts.

2. **Investment plans as constants** — Plans (Starter, Growth, Premium, Elite) are defined as code constants rather than stored in the database. They can be changed by updating `constants/index.js` and restarting.

3. **Referral code is 8-character alphanumeric** — Codes are generated randomly using uppercase letters and digits. Collisions are handled with a retry loop.

4. **Referral depth is fixed at 3 levels** — Commission percentages are defined for levels 1, 2, and 3. Going deeper than 3 levels does not earn commissions.

5. **ROI is calculated daily via cron** — The cron runs at midnight. ROI is calculated based on `investment amount x dailyROI%`. If the cron misses a day, ROI for that day is not retroactively credited (the compound index prevents the same date from being processed twice).

6. **JWT tokens expire in 7 days** — The session duration is fixed. Users must re-authenticate after expiration.

7. **Single-user ownership** — Every resource (investments, referrals, transactions) belongs to exactly one user. There are no team or shared account concepts.

8. **Account status is passive** — The `accountStatus` field on User is stored and returned but not actively enforced by middleware. Suspending a user would require additional logic.

9. **Test database is separate** — Tests use `nexachain_test` database which is dropped and recreated between test runs. All 33 tests pass with Vitest.

10. **No file/blob storage needed** — All application data fits within MongoDB document size limits. No external storage is required for the MVP.
