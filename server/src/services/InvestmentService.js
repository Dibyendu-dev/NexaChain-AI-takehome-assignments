import { Investment, Transaction } from '../models/index.js';
import { INVESTMENT_PLANS, TRANSACTION_TYPES } from '../constants/index.js';
import { distributeReferralIncome } from './ReferralService.js';

export async function createInvestment(userId, { planName, amount }) {
  const plan = INVESTMENT_PLANS.find(
    (p) => p.name.toLowerCase() === planName.trim().toLowerCase()
  );

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + plan.durationDays);

  const investment = await Investment.create({
    userId,
    amount,
    planName: plan.name,
    dailyROIPercentage: plan.dailyROIPercentage,
    endDate,
  });

  await Transaction.create({
    userId,
    type: TRANSACTION_TYPES.INVESTMENT,
    amount,
    referenceId: investment._id,
    remarks: `${plan.name} plan investment`,
  });

  await distributeReferralIncome(userId, amount);

  return investment;
}

export async function getUserInvestments(userId, { page = 1, limit = 10 } = {}) {
  const skip = (page - 1) * limit;

  const [investments, total] = await Promise.all([
    Investment.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Investment.countDocuments({ userId }),
  ]);

  return {
    investments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getInvestmentById(userId, investmentId) {
  const investment = await Investment.findOne({ _id: investmentId, userId }).lean();

  if (!investment) {
    const error = new Error('Investment not found');
    error.statusCode = 404;
    throw error;
  }

  return investment;
}
