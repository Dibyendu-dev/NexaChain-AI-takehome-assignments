export function validateRegisterInput({ fullName, email, mobile, password, referralCode }) {
  const errors = [];

  if (!fullName || typeof fullName !== 'string' || fullName.trim().length === 0) {
    errors.push('Full name is required');
  }

  if (!email || typeof email !== 'string') {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }

  if (!mobile || typeof mobile !== 'string' || mobile.trim().length === 0) {
    errors.push('Mobile number is required');
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (referralCode !== undefined && referralCode !== null && referralCode !== '') {
    if (typeof referralCode !== 'string' || referralCode.trim().length === 0) {
      errors.push('Referral code must be a valid string');
    }
  }

  return errors;
}

export function validateLoginInput({ email, password }) {
  const errors = [];

  if (!email || typeof email !== 'string') {
    errors.push('Email is required');
  }

  if (!password || typeof password !== 'string') {
    errors.push('Password is required');
  }

  return errors;
}
