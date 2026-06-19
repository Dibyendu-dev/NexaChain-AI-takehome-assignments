import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import mongoose from 'mongoose';
import { User, Investment, ReferralIncome } from '../models/index.js';

async function registerAndGetToken(user) {
  const res = await request(app).post('/api/auth/register').send(user);
  return { token: res.body.data.token, user: res.body.data.user, id: res.body.data.user.id };
}

describe('Referral System', () => {
  let parentToken, parentUser;

  beforeEach(async () => {
    await Promise.all([User.deleteMany({}), ReferralIncome.deleteMany({}), Investment.deleteMany({})]);

    const p = await registerAndGetToken({
      fullName: 'Parent',
      email: 'parent@example.com',
      mobile: '1111111111',
      password: 'password123',
    });
    parentToken = p.token;
    parentUser = p.user;
  });

  it('GET /api/referrals/direct returns empty for new user', async () => {
    const res = await request(app)
      .get('/api/referrals/direct')
      .set('Authorization', `Bearer ${parentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });

  it('GET /api/referrals/direct lists referred users', async () => {
    const child = await registerAndGetToken({
      fullName: 'Child',
      email: 'child@example.com',
      mobile: '2222222222',
      password: 'password123',
      referralCode: parentUser.referralCode,
    });

    const res = await request(app)
      .get('/api/referrals/direct')
      .set('Authorization', `Bearer ${parentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].email).toBe('child@example.com');
  });

  it('GET /api/referrals/tree returns nested structure', async () => {
    const child = await registerAndGetToken({
      fullName: 'Child',
      email: 'child@example.com',
      mobile: '2222222222',
      password: 'password123',
      referralCode: parentUser.referralCode,
    });

    const res = await request(app)
      .get('/api/referrals/tree')
      .set('Authorization', `Bearer ${parentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.user).toBe('Parent');
    expect(res.body.data.children.length).toBe(1);
    expect(res.body.data.children[0].user).toBe('Child');
  });

  it('distributes commission when child invests', async () => {
    const child = await registerAndGetToken({
      fullName: 'Child',
      email: 'child@example.com',
      mobile: '2222222222',
      password: 'password123',
      referralCode: parentUser.referralCode,
    });
    await User.findByIdAndUpdate(child.id, { walletBalance: 100 });

    await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${child.token}`)
      .send({ planName: 'Starter', amount: 100 });

    const parent = await User.findById(parentUser.id);
    expect(parent.walletBalance).toBe(10);
    expect(parent.totalLevelIncomeEarned).toBe(10);
  });

  it('distributes multi-level commissions', async () => {
    const grandparent = await registerAndGetToken({
      fullName: 'Grandparent',
      email: 'gp@example.com',
      mobile: '3333333333',
      password: 'password123',
    });

    const parent = await registerAndGetToken({
      fullName: 'Parent',
      email: 'parent2@example.com',
      mobile: '1111111111',
      password: 'password123',
      referralCode: grandparent.user.referralCode,
    });

    const child = await registerAndGetToken({
      fullName: 'Child',
      email: 'child2@example.com',
      mobile: '2222222222',
      password: 'password123',
      referralCode: parent.user.referralCode,
    });
    await User.findByIdAndUpdate(child.id, { walletBalance: 100 });

    await request(app)
      .post('/api/investments')
      .set('Authorization', `Bearer ${child.token}`)
      .send({ planName: 'Starter', amount: 100 });

    const gpUser = await User.findById(grandparent.id);
    const parentUserDoc = await User.findById(parent.id);

    expect(parentUserDoc.walletBalance).toBe(10);
    expect(gpUser.walletBalance).toBe(5);
  });
});
