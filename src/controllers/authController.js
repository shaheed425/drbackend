import AdminUser from '../models/AdminUser.js';
import { signToken, setTokenCookie, clearTokenCookie } from '../utils/jwt.js';
import { logAdminAction } from '../middleware/audit.js';

// POST /api/admin/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const user = await AdminUser.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account has been disabled. Please contact the administrator.',
      });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = signToken({ id: user._id, role: user.role });
    setTokenCookie(res, token);

    await logAdminAction(req, 'LOGIN', 'AdminUser', user._id, { email: user.email });

    res.status(200).json({
      success: true,
      message: 'Authentication successful.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
      token, // Also return token for clients using Authorization header
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/auth/logout
export const logout = async (req, res) => {
  if (req.user) {
    await logAdminAction(req, 'LOGOUT', 'AdminUser', req.user._id);
  }
  clearTokenCookie(res);
  res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};

// GET /api/admin/auth/me
export const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

// PATCH /api/admin/auth/update-password
export const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both current and new passwords.',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.',
      });
    }

    const user = await AdminUser.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({
        success: false,
        message: 'Current password does not match.',
      });
    }

    user.password = newPassword;
    await user.save();

    await logAdminAction(req, 'PASSWORD_UPDATE', 'AdminUser', user._id);

    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/auth/update-credentials
export const updateCredentials = async (req, res, next) => {
  try {
    const { currentPassword, newEmail, newPassword } = req.body;

    if (!currentPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password is required to update login credentials.',
      });
    }

    if (!newEmail && !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a new email or a new password.',
      });
    }

    const user = await AdminUser.findById(req.user._id).select('+password');
    if (!user || !(await user.comparePassword(currentPassword))) {
      return res.status(400).json({
        success: false,
        message: 'Current password does not match.',
      });
    }

    if (newEmail && newEmail.trim().toLowerCase() !== user.email) {
      const normalizedEmail = newEmail.trim().toLowerCase();
      const existing = await AdminUser.findOne({ email: normalizedEmail, _id: { $ne: user._id } });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'That email address is already in use.',
        });
      }
      user.email = normalizedEmail;
    }

    if (newPassword) {
      if (newPassword.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 8 characters long.',
        });
      }
      user.password = newPassword;
    }

    await user.save();
    await logAdminAction(req, 'CREDENTIALS_UPDATE', 'AdminUser', user._id, { email: user.email });

    res.status(200).json({
      success: true,
      message: 'Login credentials updated successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
    });
  } catch (error) {
    next(error);
  }
};

