import { User, ReferralIncome, Transaction } from '../models/index.js';
import { LEVEL_PERCENTAGES, TRANSACTION_TYPES } from '../constants/index.js';

export async function getUserReferralIncomeHistory(userId, { page = 1, limit = 10 } = {}) {
  const skip = (page - 1) * limit;

  const [history, total] = await Promise.all([
    ReferralIncome.find({ receiverUserId: userId })
      .populate('sourceUserId', 'fullName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    ReferralIncome.countDocuments({ receiverUserId: userId }),
  ]);

  return {
    history,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getDirectReferrals(userId) {
  const referrals = await User.find({ referredBy: userId })
    .select('fullName email mobile referralCode walletBalance totalROIEarned totalLevelIncomeEarned accountStatus createdAt')
    .sort({ createdAt: -1 })
    .lean();

  return referrals;
}

export async function getReferralTree(userId) {
  const user = await User.findById(userId).select('fullName referralCode').lean();
  if (!user) return null;

  const children = await User.find({ referredBy: userId })
    .select('fullName referralCode')
    .lean();

  const tree = await Promise.all(
    children.map((child) => getReferralTree(child._id))
  );

  return {
    user: user.fullName,
    referralCode: user.referralCode,
    children: tree.filter(Boolean),
  };
}

export async function distributeReferralIncome(investorUserId, investmentAmount) {
  const maxLevel = Math.max(...Object.keys(LEVEL_PERCENTAGES).map(Number));

  let currentUser = await User.findById(investorUserId).select('referredBy').lean();
  const results = [];

  for (let level = 1; level <= maxLevel; level++) {
    if (!currentUser || !currentUser.referredBy) break;

    const parent = await User.findById(currentUser.referredBy);
    if (!parent) break;

    const commission = (investmentAmount * LEVEL_PERCENTAGES[level]) / 100;

    await User.findByIdAndUpdate(parent._id, {
      $inc: {
        walletBalance: commission,
        totalLevelIncomeEarned: commission,
      },
    });

    const income = await ReferralIncome.create({
      receiverUserId: parent._id,
      sourceUserId: investorUserId,
      level,
      incomeAmount: commission,
    });

    await Transaction.create({
      userId: parent._id,
      type: TRANSACTION_TYPES.REFERRAL,
      amount: commission,
      referenceId: income._id,
      remarks: `Level ${level} commission from investment`,
    });

    results.push({
      receiver: parent._id,
      level,
      commission,
    });

    currentUser = parent;
  }

  return results;
}
