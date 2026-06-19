import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { User, Investment } from '../models/index.js';

let token, userId;

beforeEach(async () => {
  await Promise.all([User.deleteMany({}), Investment.deleteMany({})]);

  const res = await request(app).post('/api/auth/register').send({
    fullName: 'Dashboard User',
    email: 'dash@example.com',
    mobile: '1234567890',
    password: 'password123',
  });
  token = res.body.data.token;
  userId = res.body.data.user.id;
});

describe('GET /api/dashboard', () => {
  it('returns zero stats with no activity', async () => {
    const res = await request(app)
      .get('/api/dashboard')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({
      totalInvestments: 0,
      totalROI: 0,
      totalLevelIncome: 0,
      walletBalance: 0,
    });
  });

  it('reflects investments and ROI', async () => {
    await User.findByIdAndUpdate(userId, { walletBalance: 200 });

    await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${token}`)
      .send({ planName: 'Starter', amount: 200 });

    const res = await request(app)
      .get('/api/dashboard')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.totalInvestments).toBe(200);
    expect(res.body.data.totalROI).toBe(0);
  });

  it('requires authentication', async () => {
    const res = await request(app).get('/api/dashboard');
    expect(res.status).toBe(401);
  });
});
