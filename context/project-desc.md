# Investment & Referral Platform (MERN Stack)

## Project Overview

Build a full-stack Investment and Referral Management Platform using the MERN Stack.

The platform allows users to:

* Register using referral codes
* Invest in predefined investment plans
* Earn daily ROI from active investments
* Earn referral commissions from their referral network
* Track earnings through dashboards
* Visualize referral hierarchy
* Automatically process ROI using scheduled jobs

---

# Tech Stack

## Frontend

* React
* React Router
* Axios
* React Query / TanStack Query
* Tailwind CSS
* Recharts
* React Hook Form

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Bcrypt
* Node Cron

## Optional

* Redis (Job Locking)
* BullMQ
* Docker

---

# System Architecture

Frontend (React)

↓

Backend API (Express)

↓

Business Services

* Auth Service
* Investment Service
* ROI Service
* Referral Service
* Dashboard Service

↓

MongoDB

↓

Cron Scheduler

---

# Core Features

## Authentication

### Registration

User can register with:

* Full Name
* Email
* Mobile Number
* Password
* Referral Code (optional)

System should:

* Generate unique referral code
* Hash password
* Link parent user if referral code exists

### Login

* Email + Password
* JWT token generation

### Protected Routes

Use JWT middleware.

---

# Database Design

---

## User Collection

```js
{
  _id,

  fullName,
  email,
  mobile,

  password,

  referralCode,

  referredBy,

  walletBalance,

  totalROIEarned,

  totalLevelIncomeEarned,

  accountStatus,

  createdAt,
  updatedAt
}
```

Indexes

```js
email
referralCode
referredBy
```

---

## Investment Collection

```js
{
  _id,

  userId,

  amount,

  planName,

  dailyROIPercentage,

  startDate,

  endDate,

  status,

  createdAt
}
```

Indexes

```js
userId
status
```

---

## ReferralIncome Collection

```js
{
  _id,

  receiverUserId,

  sourceUserId,

  level,

  incomeAmount,

  createdAt
}
```

Indexes

```js
receiverUserId
sourceUserId
level
```

---

## ROIHistory Collection

```js
{
  _id,

  userId,

  investmentId,

  roiAmount,

  roiDate,

  status
}
```

Important:

Unique compound index

```js
{
 investmentId:1,
 roiDate:1
}
```

This prevents duplicate ROI credit.

---

## Transaction Collection

Track every wallet movement.

```js
{
 _id,

 userId,

 type,

 amount,

 referenceId,

 remarks,

 createdAt
}
```

Types:

* ROI
* REFERRAL
* INVESTMENT
* WITHDRAWAL

---

# Referral System

## Referral Tree Structure

```text
A

├── B
│   ├── D
│   └── E

└── C
    └── F
```

Parent relationship:

```js
referredBy
```

stores parent user id.

---

# Referral Income Rules

Example:

Level 1 → 10%

Level 2 → 5%

Level 3 → 2%

Config:

```js
const LEVEL_PERCENTAGES = {
  1: 10,
  2: 5,
  3: 2
};
```

---

# ROI Calculation Rules

Formula

ROI = Investment Amount × Daily ROI %

Example

```text
Investment = 1000

Daily ROI = 1%

ROI = 10/day
```

---

# API Design

## Auth APIs

### Register

POST

```http
/api/auth/register
```

### Login

POST

```http
/api/auth/login
```

---

## Investment APIs

### Create Investment

POST

```http
/api/investments
```

### Get My Investments

GET

```http
/api/investments
```

### Get Investment Details

GET

```http
/api/investments/:id
```

---

## Dashboard APIs

GET

```http
/api/dashboard
```

Returns

```json
{
  "totalInvestments": 10000,
  "totalROI": 500,
  "totalLevelIncome": 200,
  "walletBalance": 700
}
```

---

## Referral APIs

### Direct Referrals

GET

```http
/api/referrals/direct
```

### Referral Tree

GET

```http
/api/referrals/tree
```

Response

```json
{
 "user":"A",
 "children":[]
}
```

---

## History APIs

### ROI History

GET

```http
/api/history/roi
```

### Referral Income History

GET

```http
/api/history/referral
```

---

# Business Logic

## Create Investment Flow

1. Validate user
2. Create investment
3. Save investment
4. Trigger referral income distribution
5. Create transaction record

---

## Daily ROI Flow

1. Fetch active investments
2. Check ROI already generated
3. Calculate ROI
4. Create ROI history
5. Update wallet
6. Update user ROI totals
7. Create transaction

---

## Referral Distribution Flow

When investment created:

```text
User D invests

Level 1 → B gets commission

Level 2 → A gets commission
```

Algorithm

```text
currentUser = investor

while(parent exists){

 calculate commission

 credit wallet

 store history

 move parent

}
```

---

# Idempotency Strategy

Critical Requirement

Cron must not credit ROI twice.

Solution:

Before ROI creation:

Check

```js
ROIHistory.findOne({
 investmentId,
 roiDate
})
```

If exists:

```js
skip
```

Also create compound unique index.

---

# Scheduler

Run every midnight.

```js
0 0 * * *
```

Responsibilities:

* Process active investments
* Calculate ROI
* Store ROI history
* Update wallet balances

---

# Frontend Dashboard

## Dashboard Cards

Display:

* Total Investments
* Wallet Balance
* Total ROI
* Total Referral Income

---

## Tables

### Investment History

Columns

* Amount
* Plan
* Status
* Start Date

### ROI History

* Date
* ROI Amount

### Referral Income

* Level
* Amount
* Source User

---

## Charts

Use Recharts.

Charts:

### Earnings Trend

Line Chart

### Income Distribution

Pie Chart

* ROI Income
* Referral Income

---

## Referral Tree UI

Recursive component

```jsx
<TreeNode>
  <TreeNode />
</TreeNode>
```

Display:

* User Name
* Referral Code
* Children

---

# Folder Structure

## Backend

```text
server/

src/

├── config
├── models
├── controllers
├── services
├── repositories
├── routes
├── middlewares
├── validators
├── jobs
├── utils
├── constants
└── app.js
```

---

## Frontend

```text
client/

src/

├── api
├── pages
├── components
├── hooks
├── layouts
├── features
├── services
├── routes
└── utils
```

---

# Security Requirements

* Hash passwords using bcrypt
* JWT authentication
* Input validation
* Helmet middleware
* Rate limiting
* Environment variables
* Secure Mongo queries

---

# Performance Optimizations

Indexes:

```js
email
referralCode
userId
investmentId
status
roiDate
```

Use:

* lean()
* aggregation pipelines
* pagination
* projection

---

# Development Milestones

## Phase 1

Database Design

* User Model
* Investment Model
* ROIHistory Model
* ReferralIncome Model
* Transaction Model

Estimated:
1 Day

---

## Phase 2

Authentication Module

* Register
* Login
* JWT Middleware

Estimated:
1 Day

---

## Phase 3

Investment Module

* Create Investment
* View Investments

Estimated:
1 Day

---

## Phase 4

Dashboard APIs

* Aggregations
* Statistics

Estimated:
1 Day

---

## Phase 5

Referral System

* Direct referrals
* Referral tree
* Commission distribution

Estimated:
2 Days

---

## Phase 6

ROI Engine

* Daily ROI logic
* Transaction creation
* Duplicate prevention

Estimated:
2 Days

---

## Phase 7

Cron Scheduler

* Midnight execution
* Idempotent processing

Estimated:
1 Day

---

## Phase 8

React Dashboard

* Cards
* Charts
* Tables
* Referral Tree

Estimated:
2–3 Days

---

## Phase 9

Testing

* API Testing
* Edge Cases
* Duplicate Cron Runs

Estimated:
1 Day

---

# Final Deliverables

* GitHub Repository
* Backend Source Code
* React Dashboard
* Postman Collection
* README
* Environment Variable Guide
* API Documentation
* Cron Scheduler
* Sample Seed Data

```
```
