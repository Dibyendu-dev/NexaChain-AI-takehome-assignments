import { Investment, ROIHistory, Transaction, User } from '../models/index.js';
import { TRANSACTION_TYPES, INVESTMENT_STATUS, ROI_STATUS } from '../constants/index.js';

function getTodayString() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export async function processDailyROI() {
  const today = getTodayString();

  const activeInvestments = await Investment.find({
    status: INVESTMENT_STATUS.ACTIVE,
    endDate: { $gte: new Date() },
  }).lean();

  const results = { processed: 0, skipped: 0, errors: [] };

  for (const investment of activeInvestments) {
    try {
      const existing = await ROIHistory.findOne({
        investmentId: investment._id,
        roiDate: today,
      });

      if (existing) {
        results.skipped++;
        continue;
      }

      const roiAmount = (investment.amount * investment.dailyROIPercentage) / 100;

      await ROIHistory.create({
        userId: investment.userId,
        investmentId: investment._id,
        roiAmount,
        roiDate: today,
        status: ROI_STATUS.PAID,
      });

      await User.findByIdAndUpdate(investment.userId, {
        $inc: {
          walletBalance: roiAmount,
          totalROIEarned: roiAmount,
        },
      });

      await Transaction.create({
        userId: investment.userId,
        type: TRANSACTION_TYPES.ROI,
        amount: roiAmount,
        referenceId: investment._id,
        remarks: `Daily ROI for ${today}`,
      });

      results.processed++;
    } catch (error) {
      results.errors.push({
        investmentId: investment._id,
        error: error.message,
      });
    }
  }

  return results;
}

export async function getUserROIHistory(userId, { page = 1, limit = 10 } = {}) {
  const skip = (page - 1) * limit;

  const [history, total] = await Promise.all([
    ROIHistory.find({ userId })
      .populate('investmentId', 'planName amount')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    ROIHistory.countDocuments({ userId }),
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
