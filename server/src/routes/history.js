import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { getROIHistory, getReferralIncomeHistory } from '../controllers/HistoryController.js';

const router = Router();

router.use(authenticate);

router.get('/roi', getROIHistory);
router.get('/referral', getReferralIncomeHistory);

export default router;
