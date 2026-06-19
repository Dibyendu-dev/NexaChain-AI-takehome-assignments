export const LEVEL_PERCENTAGES = {
  1: 10,
  2: 5,
  3: 2,
};

export const TRANSACTION_TYPES = {
  ROI: 'ROI',
  REFERRAL: 'REFERRAL',
  INVESTMENT: 'INVESTMENT',
  WITHDRAWAL: 'WITHDRAWAL',
};

export const INVESTMENT_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const ACCOUNT_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
};

export const ROI_STATUS = {
  PAID: 'paid',
  PENDING: 'pending',
};

export const INVESTMENT_PLANS = [
  {
    name: 'Starter',
    minAmount: 100,
    maxAmount: 499,
    dailyROIPercentage: 1,
    durationDays: 30,
  },
  {
    name: 'Growth',
    minAmount: 500,
    maxAmount: 999,
    dailyROIPercentage: 1.2,
    durationDays: 60,
  },
  {
    name: 'Premium',
    minAmount: 1000,
    maxAmount: 4999,
    dailyROIPercentage: 1.5,
    durationDays: 90,
  },
  {
    name: 'Elite',
    minAmount: 5000,
    maxAmount: 99999,
    dailyROIPercentage: 2,
    durationDays: 120,
  },
];
