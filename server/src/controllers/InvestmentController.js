import * as investmentService from '../services/InvestmentService.js';
import { validateCreateInvestment } from '../validators/investment.js';

export async function createInvestment(req, res) {
  try {
    const errors = validateCreateInvestment(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }

    const { planName, amount } = req.body;
    const investment = await investmentService.createInvestment(req.user._id, {
      planName,
      amount,
    });

    return res.status(201).json({ success: true, data: investment });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, error: error.message });
  }
}

export async function getInvestments(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await investmentService.getUserInvestments(req.user._id, {
      page,
      limit,
    });

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export async function getInvestmentById(req, res) {
  try {
    const investment = await investmentService.getInvestmentById(
      req.user._id,
      req.params.id
    );

    return res.status(200).json({ success: true, data: investment });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, error: error.message });
  }
}
