import * as roiService from '../services/ROIService.js';
import * as referralService from '../services/ReferralService.js';

export async function getROIHistory(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await roiService.getUserROIHistory(req.user._id, { page, limit });
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export async function getReferralIncomeHistory(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await referralService.getUserReferralIncomeHistory(req.user._id, { page, limit });
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
