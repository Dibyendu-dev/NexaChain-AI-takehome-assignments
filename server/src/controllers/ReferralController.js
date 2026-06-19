import * as referralService from '../services/ReferralService.js';

export async function getDirectReferrals(req, res) {
  try {
    const referrals = await referralService.getDirectReferrals(req.user._id);
    return res.status(200).json({ success: true, data: referrals });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export async function getReferralTree(req, res) {
  try {
    const tree = await referralService.getReferralTree(req.user._id);
    return res.status(200).json({ success: true, data: tree });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
