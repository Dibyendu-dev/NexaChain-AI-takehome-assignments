import { describe, it, expect, beforeEach } from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../app.js';
import { User } from '../models/index.js';

beforeEach(async () => {
  await User.deleteMany({});
});

describe('POST /api/auth/register', () => {
  const validUser = {
    fullName: 'Test User',
    email: 'test@example.com',
    mobile: '1234567890',
    password: 'password123',
  };

  it('registers a new user and returns a token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(validUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('test@example.com');
    expect(res.body.data.user.referralCode).toBeDefined();
  });

  it('rejects duplicate email', async () => {
    await request(app).post('/api/auth/register').send(validUser);

    const res = await request(app)
      .post('/api/auth/register')
      .send(validUser);

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toMatch(/already registered/i);
  });

  it('rejects missing required fields', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@example.com' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('registers with a referral code and links parent', async () => {
    const parentRes = await request(app)
      .post('/api/auth/register')
      .send({ ...validUser, email: 'parent@example.com' });

    const referralCode = parentRes.body.data.user.referralCode;

    const childRes = await request(app)
      .post('/api/auth/register')
      .send({
        fullName: 'Child User',
        email: 'child@example.com',
        mobile: '9876543210',
        password: 'password123',
        referralCode,
      });

    expect(childRes.status).toBe(201);

    const child = await User.findOne({ email: 'child@example.com' }).populate('referredBy');
    expect(child.referredBy.email).toBe('parent@example.com');
  });

  it('rejects invalid referral code', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ ...validUser, referralCode: 'INVALID123' });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/invalid referral code/i);
  });
});

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await request(app).post('/api/auth/register').send({
      fullName: 'Test User',
      email: 'test@example.com',
      mobile: '1234567890',
      password: 'password123',
    });
  });

  it('logs in with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  it('rejects wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'wrongpass' });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('rejects non-existent email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nobody@example.com', password: 'password123' });

    expect(res.status).toBe(401);
  });
});

describe('Protected routes', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).get('/api/investments');
    expect(res.status).toBe(401);
  });

  it('returns 401 with invalid token', async () => {
    const res = await request(app)
      .get('/api/investments')
      .set('Authorization', 'Bearer invalidtoken123');

    expect(res.status).toBe(401);
  });
});
