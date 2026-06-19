import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { User, Investment, ROIHistory, Transaction } from '../models/index.js';
import { processDailyROI } from '../services/ROIService.js';

let token, userId;

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Investment.deleteMany({}), ROIHistory.deleteMany({}), Transaction.deleteMany({})]);

  const res = await request(app).post('/api/auth/register').send({
    fullName: 'ROI User',
    email: 'roi@example.com',
    mobile: '1234567890',
    password: 'password123',
  });
  token = res.body.data.token;
  userId = res.body.data.user.id;

  await User.findByIdAndUpdate(userId, { walletBalance: 100 });

  await request(app)
    .post('/api/investments')
    .set('Authorization', `Bearer ${token}`)
    .send({ planName: 'Starter', amount: 100 });
});

describe('processDailyROI', () => {
  it('processes active investments and credits ROI', async () => {
    const result = await processDailyROI();

    expect(result.processed).toBe(1);
    expect(result.skipped).toBe(0);

    const user = await User.findById(userId);
    expect(user.walletBalance).toBeGreaterThan(0);
    expect(user.totalROIEarned).toBeGreaterThan(0);
  });

  it('returns correct ROI amount for Starter plan (1% of 100 = 1)', async () => {
    await processDailyROI();

    const user = await User.findById(userId);
    expect(user.walletBalance).toBe(1);
    expect(user.totalROIEarned).toBe(1);

    const roiRecord = await ROIHistory.findOne({ userId });
    expect(roiRecord.roiAmount).toBe(1);
  });

  it('is idempotent — second run skips already processed', async () => {
    await processDailyROI();
    const result = await processDailyROI();

    expect(result.processed).toBe(0);
    expect(result.skipped).toBe(1);

    const roiCount = await ROIHistory.countDocuments({ userId });
    expect(roiCount).toBe(1);

    const user = await User.findById(userId);
    expect(user.walletBalance).toBe(1);
  });

  it('creates a transaction record per ROI credit', async () => {
    await processDailyROI();

    const transactions = await Transaction.find({ userId, type: 'ROI' });
    expect(transactions.length).toBe(1);
    expect(transactions[0].amount).toBe(1);
  });
});
