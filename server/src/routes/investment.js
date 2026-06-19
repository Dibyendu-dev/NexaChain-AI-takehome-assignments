import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import {
  createInvestment,
  getInvestments,
  getInvestmentById,
} from '../controllers/InvestmentController.js';

const router = Router();

router.use(authenticate);

router.post('/', createInvestment);
router.get('/', getInvestments);
router.get('/:id', getInvestmentById);

export default router;
