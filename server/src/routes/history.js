import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { getROIHistory } from '../controllers/ROIController.js';

const router = Router();

router.use(authenticate);

router.get('/roi', getROIHistory);

export default router;
