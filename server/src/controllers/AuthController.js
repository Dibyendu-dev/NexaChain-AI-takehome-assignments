import * as authService from '../services/AuthService.js';
import { validateRegisterInput, validateLoginInput } from '../validators/auth.js';

export async function register(req, res) {
  try {
    const errors = validateRegisterInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }

    const { fullName, email, mobile, password, referralCode } = req.body;
    const result = await authService.registerUser({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      mobile: mobile.trim(),
      password,
      referralCode: referralCode ? referralCode.trim().toUpperCase() : null,
    });

    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, error: error.message });
  }
}

export async function login(req, res) {
  try {
    const errors = validateLoginInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }

    const { email, password } = req.body;
    const result = await authService.loginUser({ email: email.trim().toLowerCase(), password });

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, error: error.message });
  }
}
