import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { getDashboard } from '../controllers/DashboardController.js';

const router = Router();

router.use(authenticate);

router.get('/', getDashboard);

export default router;
