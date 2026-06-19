# NexaChain API Documentation

Base URL: `http://localhost:3000/api`

All protected endpoints require an `Authorization: Bearer <token>` header.

---

## Authentication

### Register

Creates a new user account and returns a JWT token.

**Endpoint:** `POST /api/auth/register`

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210",
  "password": "securepass123",
  "referralCode": ""
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "664a1b2c3d4e5f6a7b8c9d0e",
      "fullName": "John Doe",
      "email": "john@example.com",
      "mobile": "9876543210",
      "referralCode": "A7X2K9M1",
      "walletBalance": 0
    }
  }
}
```

**Error Responses:**

`409 Conflict` — Email already registered:
```json
{ "success": false, "error": "Email already registered" }
```

`400 Bad Request` — Invalid referral code:
```json
{ "success": false, "error": "Invalid referral code" }
```

`400 Bad Request` — Validation errors:
```json
{ "success": false, "error": "Full name is required; Email is required" }
```

---

### Login

Authenticates an existing user and returns a JWT token.

**Endpoint:** `POST /api/auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "664a1b2c3d4e5f6a7b8c9d0e",
      "fullName": "John Doe",
      "email": "john@example.com",
      "mobile": "9876543210",
      "referralCode": "A7X2K9M1",
      "walletBalance": 150.50
    }
  }
}
```

**Error Responses:**

`401 Unauthorized`:
```json
{ "success": false, "error": "Invalid email or password" }
```

---

## Investments

All investment endpoints require authentication.

### Create Investment

Creates a new investment and triggers referral commission distribution.

**Endpoint:** `POST /api/investments`

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "planName": "Starter",
  "amount": 200
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "664a1b2c3d4e5f6a7b8c9d1e",
    "userId": "664a1b2c3d4e5f6a7b8c9d0e",
    "amount": 200,
    "planName": "Starter",
    "dailyROIPercentage": 1,
    "startDate": "2025-06-19T00:00:00.000Z",
    "endDate": "2025-07-19T00:00:00.000Z",
    "status": "active",
    "createdAt": "2025-06-19T12:00:00.000Z",
    "updatedAt": "2025-06-19T12:00:00.000Z"
  }
}
```

**Available Plans:**

| Plan | Amount Range | Daily ROI | Duration |
|------|-------------|-----------|----------|
| Starter | $100 – $499 | 1% | 30 days |
| Growth | $500 – $999 | 1.2% | 60 days |
| Premium | $1,000 – $4,999 | 1.5% | 90 days |
| Elite | $5,000 – $99,999 | 2% | 120 days |

**Error Responses:**

`400 Bad Request` — Invalid plan:
```json
{ "success": false, "error": "Invalid plan. Available plans: Starter, Growth, Premium, Elite" }
```

`400 Bad Request` — Amount out of range:
```json
{ "success": false, "error": "Amount for Starter plan must be between $100 and $499" }
```

`400 Bad Request` — Insufficient wallet balance:
```json
{ "success": false, "error": "Insufficient wallet balance. Required: $200, Available: $50" }
```

`401 Unauthorized` — No token:
```json
{ "success": false, "error": "Access denied. No token provided." }
```

---

### Get My Investments

Returns a paginated list of the authenticated user's investments.

**Endpoint:** `GET /api/investments?page=1&limit=10`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "investments": [
      {
        "_id": "664a1b2c3d4e5f6a7b8c9d1e",
        "userId": "664a1b2c3d4e5f6a7b8c9d0e",
        "amount": 200,
        "planName": "Starter",
        "dailyROIPercentage": 1,
        "startDate": "2025-06-19T00:00:00.000Z",
        "endDate": "2025-07-19T00:00:00.000Z",
        "status": "active",
        "createdAt": "2025-06-19T12:00:00.000Z",
        "updatedAt": "2025-06-19T12:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "pages": 1
    }
  }
}
```

---

### Get Investment By ID

Returns a single investment by its ID.

**Endpoint:** `GET /api/investments/:id`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "664a1b2c3d4e5f6a7b8c9d1e",
    "userId": "664a1b2c3d4e5f6a7b8c9d0e",
    "amount": 200,
    "planName": "Starter",
    "dailyROIPercentage": 1,
    "startDate": "2025-06-19T00:00:00.000Z",
    "endDate": "2025-07-19T00:00:00.000Z",
    "status": "active"
  }
}
```

**Error Response (404):**
```json
{ "success": false, "error": "Investment not found" }
```

---

## Dashboard

### Get Dashboard

Returns aggregated statistics for the authenticated user.

**Endpoint:** `GET /api/dashboard`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalInvestments": 1200,
    "totalROI": 45.50,
    "totalLevelIncome": 30.00,
    "walletBalance": 75.50
  }
}
```

> `walletBalance` is the user's actual available balance (ROI + referral earnings minus investments debited).

---

## Referrals

All referral endpoints require authentication.

### Get Direct Referrals

Returns a list of users who registered using the authenticated user's referral code.

**Endpoint:** `GET /api/referrals/direct`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "664a1b2c3d4e5f6a7b8c9d2e",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "mobile": "9123456780",
      "referralCode": "B3X5K8P2",
      "walletBalance": 10,
      "totalROIEarned": 0,
      "totalLevelIncomeEarned": 0,
      "accountStatus": "active",
      "createdAt": "2025-06-18T10:00:00.000Z"
    }
  ]
}
```

---

### Get Referral Tree

Returns the full referral hierarchy as a nested tree structure.

**Endpoint:** `GET /api/referrals/tree`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": "John Doe",
    "referralCode": "A7X2K9M1",
    "children": [
      {
        "user": "Jane Smith",
        "referralCode": "B3X5K8P2",
        "children": [
          {
            "user": "Bob Wilson",
            "referralCode": "C9M4N7R5",
            "children": []
          }
        ]
      },
      {
        "user": "Alice Brown",
        "referralCode": "D1F6G2H8",
        "children": []
      }
    ]
  }
}
```

---

## History

All history endpoints require authentication.

### Get ROI History

Returns paginated ROI credit history.

**Endpoint:** `GET /api/history/roi?page=1&limit=10`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "history": [
      {
        "_id": "664a1b2c3d4e5f6a7b8c9d3e",
        "userId": "664a1b2c3d4e5f6a7b8c9d0e",
        "investmentId": {
          "_id": "664a1b2c3d4e5f6a7b8c9d1e",
          "planName": "Starter",
          "amount": 200
        },
        "roiAmount": 2,
        "roiDate": "2025-06-19",
        "status": "paid",
        "createdAt": "2025-06-19T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "pages": 1
    }
  }
}
```

---

### Get Referral Income History

Returns paginated referral commission history.

**Endpoint:** `GET /api/history/referral?page=1&limit=10`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "history": [
      {
        "_id": "664a1b2c3d4e5f6a7b8c9d4e",
        "receiverUserId": "664a1b2c3d4e5f6a7b8c9d0e",
        "sourceUserId": {
          "_id": "664a1b2c3d4e5f6a7b8c9d2e",
          "fullName": "Jane Smith",
          "email": "jane@example.com"
        },
        "level": 1,
        "incomeAmount": 10,
        "createdAt": "2025-06-19T12:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "pages": 1
    }
  }
}
```

---

## Referral Commission Rules

| Level | Commission |
|-------|-----------|
| 1 | 10% of investment amount |
| 2 | 5% of investment amount |
| 3 | 2% of investment amount |

Commissions are distributed automatically when a downline user creates an investment. The system walks up the referral chain up to 3 levels and credits each referrer's wallet.

---

## Transaction Types

| Type | Description |
|------|------------|
| `ROI` | Daily ROI credit |
| `REFERRAL` | Referral commission credit |
| `INVESTMENT` | Investment creation record |
| `WITHDRAWAL` | Future withdrawal |

---

## Common Error Codes

| Status | Meaning |
|--------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request (validation error) |
| 401 | Unauthorized (missing or invalid token) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email) |
| 500 | Internal server error |
