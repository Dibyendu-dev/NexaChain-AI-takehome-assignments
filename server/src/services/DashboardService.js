import mongoose from 'mongoose';
import { Investment, ROIHistory, ReferralIncome } from '../models/index.js';

export async function getDashboard(userId) {
  const objectId = new mongoose.Types.ObjectId(userId);

  const [investmentResult, roiResult, referralResult] = await Promise.all([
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
  ]);

  const totalInvestments = investmentResult[0]?.total || 0;
  const totalROI = roiResult[0]?.total || 0;
  const totalLevelIncome = referralResult[0]?.total || 0;
  const walletBalance = totalROI + totalLevelIncome;

  return {
    totalInvestments,
    totalROI,
    totalLevelIncome,
    walletBalance,
  };
}
