import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { getDirectReferrals, getReferralTree } from '../controllers/ReferralController.js';

const router = Router();

router.use(authenticate);

router.get('/direct', getDirectReferrals);
router.get('/tree', getReferralTree);

export default router;
