import mongoose from 'mongoose';

const roiHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    investmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Investment',
      required: [true, 'Investment ID is required'],
    },
    roiAmount: {
      type: Number,
      required: [true, 'ROI amount is required'],
      min: 0,
    },
    roiDate: {
      type: String,
      required: [true, 'ROI date is required'],
    },
    status: {
      type: String,
      enum: ['paid', 'pending'],
      default: 'paid',
    },
  },
  { timestamps: true }
);

roiHistorySchema.index({ userId: 1 });
roiHistorySchema.index({ investmentId: 1, roiDate: 1 }, { unique: true });

export default mongoose.model('ROIHistory', roiHistorySchema);
