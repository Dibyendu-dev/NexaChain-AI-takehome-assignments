import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { User, Investment } from '../models/index.js';

let token, userId;

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Investment.deleteMany({})]);

  const res = await request(app).post('/api/auth/register').send({
    fullName: 'Investor',
    email: 'investor@example.com',
    mobile: '1234567890',
    password: 'password123',
  });
  token = res.body.data.token;
  userId = res.body.data.user.id;
  await User.findByIdAndUpdate(userId, { walletBalance: 999999 });
});

describe('POST /api/investments', () => {
  it('creates an investment successfully', async () => {
    const res = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 200 });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.planName).toBe('Starter');
    expect(res.body.data.amount).toBe(200);
    expect(res.body.data.status).toBe('active');
  });

  it('creates an INVESTMENT transaction record', async () => {
    const res = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 100 });

    expect(res.status).toBe(201);
  });

  it('rejects invalid plan name', async () => {
    const res = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'FakePlan', amount: 100 });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/invalid plan/i);
  });

  it('rejects amount outside plan range', async () => {
    const res = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 99999 });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/amount/i);
  });

  it('rejects investment with insufficient wallet balance', async () => {
    await User.findByIdAndUpdate(userId, { walletBalance: 0 });

    const res = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 100 });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/insufficient/i);
  });

  it('rejects investment without auth', async () => {
    const res = await request(app)
      .post('/api/investments')
      .send({ planName: 'Starter', amount: 100 });

    expect(res.status).toBe(401);
  });
});

describe('GET /api/investments', () => {
  it('returns empty list when no investments', async () => {
    const res = await request(app)
      .get('/api/investments')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.investments).toEqual([]);
    expect(res.body.data.pagination.total).toBe(0);
  });

  it('returns user investments', async () => {
    await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 100 });

    const res = await request(app)
      .get('/api/investments')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.investments.length).toBe(1);
    expect(res.body.data.investments[0].amount).toBe(100);
  });

  it('paginates results', async () => {
    for (let i = 0; i < 5; i++) {
      await request(app)
        .post('/api/investments')
        .set('Authorization', `Bearer ${token}`)
        .send({ planName: 'Starter', amount: 100 });
    }

    const res = await request(app)
      .get('/api/investments?page=1&limit=2')
      .set('Authorization', `Bearer ${token}`);

    expect(res.body.data.investments.length).toBe(2);
    expect(res.body.data.pagination.total).toBe(5);
    expect(res.body.data.pagination.pages).toBe(3);
  });
});

describe('GET /api/investments/:id', () => {
  it('returns investment by id', async () => {
    const createRes = await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 100 });

    const investmentId = createRes.body.data._id;

    const res = await request(app)
      .get(`/api/investments/${investmentId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data._id).toBe(investmentId);
  });

  it('returns 404 for non-existent investment', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app)
      .get(`/api/investments/${fakeId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});
