# Investment & Referral Platform (MERN Stack)

## Overview

A full-stack Investment and Referral Management Platform built with the MERN stack. Users can register using referral codes, invest in predefined plans, earn daily ROI, earn referral commissions from their network, track earnings through dashboards, and visualize the referral hierarchy. A cron scheduler automatically processes daily ROI.

## Goals

1. Enable user registration with optional referral code linking
2. Allow users to invest in predefined plans and earn daily ROI
3. Automate referral commission distribution up to 3 levels
4. Provide a real-time dashboard with earnings stats, charts, and referral tree
5. Ensure idempotent daily ROI processing via cron scheduler

## Core User Flow

1. User registers with email, password, and optional referral code
2. User logs in and receives a JWT
3. User views dashboard with wallet balance and stats
4. User creates an investment from available plans
5. Daily cron credits ROI to the user's wallet
6. Referral commissions are distributed when downline invests
7. User tracks ROI history, referral income, and referral tree

## Features

### Authentication

- Register with full name, email, mobile, password, and optional referral code
- Login with email and password
- JWT-based protected routes

### Investments

- Create investments with predefined plan amounts
- View active and past investments
- Track ROI per investment

### Dashboard

- Stats cards: Total Investments, Wallet Balance, Total ROI, Total Level Income
- Investment history table
- ROI history table
- Referral income history table
- Earnings trend line chart (Recharts)
- Income distribution pie chart (ROI vs Referral)

### Referral System

- Direct referrals list
- Recursive referral tree visualization
- Multi-level commission distribution (Level 1: 10%, Level 2: 5%, Level 3: 2%)

### ROI Engine

- Daily cron scheduler runs at midnight
- Calculates ROI as Investment Amount x Daily ROI %
- Idempotent credit via compound unique index

## Scope

### In Scope

- Full MERN stack implementation (MongoDB, Express, React, Node.js)
- JWT authentication with bcrypt password hashing
- Investment creation and management
- Daily ROI processing via Node Cron
- Multi-level referral commission distribution
- Dashboard with cards, charts, and tables
- Referral tree visualization
- Transaction history for all wallet movements

### Out of Scope

- Redis / BullMQ for job locking (optional future enhancement)
- Docker containerization (optional future enhancement)
- Payment gateway integration (manual investment for MVP)
- Admin panel or user management dashboard
- Email notifications
- Two-factor authentication

## Success Criteria

1. A new user can register with a referral code and be linked to the referrer
2. A signed-in user can create an investment and see it listed
3. Daily ROI is credited to the user's wallet without duplicates
4. Referral commissions are distributed correctly when a downline user invests
5. The dashboard displays accurate aggregated stats (total investments, ROI, referral income, wallet balance)
6. The referral tree renders the full hierarchy recursively
7. API routes enforce JWT authentication and return consistent JSON shapes
