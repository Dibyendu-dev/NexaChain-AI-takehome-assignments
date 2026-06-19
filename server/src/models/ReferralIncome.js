import mongoose from 'mongoose';

const referralIncomeSchema = new mongoose.Schema(
  {
    receiverUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Receiver user ID is required'],
    },
    sourceUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Source user ID is required'],
    },
    level: {
      type: Number,
      required: [true, 'Level is required'],
      min: 1,
    },
    incomeAmount: {
      type: Number,
      required: [true, 'Income amount is required'],
      min: 0,
    },
  },
  { timestamps: true }
);

referralIncomeSchema.index({ receiverUserId: 1 });
referralIncomeSchema.index({ sourceUserId: 1 });
referralIncomeSchema.index({ level: 1 });

export default mongoose.model('ReferralIncome', referralIncomeSchema);
