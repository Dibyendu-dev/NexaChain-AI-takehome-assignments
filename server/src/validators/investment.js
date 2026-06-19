import { INVESTMENT_PLANS } from '../constants/index.js';

export function validateCreateInvestment({ planName, amount }) {
  const errors = [];

  if (!planName || typeof planName !== 'string') {
    errors.push('Plan name is required');
    return errors;
  }

  const plan = INVESTMENT_PLANS.find(
    (p) => p.name.toLowerCase() === planName.trim().toLowerCase()
  );
  if (!plan) {
    errors.push(
      `Invalid plan. Available plans: ${INVESTMENT_PLANS.map((p) => p.name).join(', ')}`
    );
    return errors;
  }

  if (!amount || typeof amount !== 'number' || amount <= 0) {
    errors.push('Amount must be a positive number');
    return errors;
  }

  if (amount < plan.minAmount || amount > plan.maxAmount) {
    errors.push(
      `Amount for ${plan.name} plan must be between $${plan.minAmount} and $${plan.maxAmount}`
    );
  }

  return errors;
}
