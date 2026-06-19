import mongoose from 'mongoose';
import { Investment, ROIHistory, ReferralIncome, User } from '../models/index.js';

export async function getDashboard(userId) {
  const objectId = new mongoose.Types.ObjectId(userId);

  const [investmentResult, roiResult, referralResult, user] = await Promise.all([
    Investment.aggregate([
      { $match: { userId: objectId } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    ROIHistory.aggregate([
      { $match: { userId: objectId } },
      { $group: { _id: null, total: { $sum: '$roiAmount' } } },
    ]),
    ReferralIncome.aggregate([
      { $match: { receiverUserId: objectId } },
      { $group: { _id: null, total: { $sum: '$incomeAmount' } } },
    ]),
    User.findById(userId).select('walletBalance').lean(),
  ]);

  const totalInvestments = investmentResult[0]?.total || 0;
  const totalROI = roiResult[0]?.total || 0;
  const totalLevelIncome = referralResult[0]?.total || 0;
  const walletBalance = user?.walletBalance ?? 0;

  return {
    totalInvestments,
    totalROI,
    totalLevelIncome,
    walletBalance,
  };
}
