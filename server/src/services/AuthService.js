import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';
const REFERRAL_CODE_LENGTH = 8;

function generateReferralCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < REFERRAL_CODE_LENGTH; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

export async function registerUser({ fullName, email, mobile, password, referralCode }) {
  const existing = await User.findOne({ email });
  if (existing) {
    const error = new Error('Email already registered');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  let referredBy = null;
  if (referralCode) {
    const parent = await User.findOne({ referralCode: referralCode.trim().toUpperCase() });
    if (!parent) {
      const error = new Error('Invalid referral code');
      error.statusCode = 400;
      throw error;
    }
    referredBy = parent._id;
  }

  let code = generateReferralCode();
  while (await User.findOne({ referralCode: code })) {
    code = generateReferralCode();
  }

  const user = await User.create({
    fullName,
    email,
    mobile,
    password: hashedPassword,
    referralCode: code,
    referredBy,
  });

  const token = generateToken(user._id);

  return {
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      mobile: user.mobile,
      referralCode: user.referralCode,
      walletBalance: user.walletBalance,
    },
  };
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user._id);

  return {
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      mobile: user.mobile,
      referralCode: user.referralCode,
      walletBalance: user.walletBalance,
    },
  };
}
