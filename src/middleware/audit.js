import AuditLog from '../models/AuditLog.js';

export const logAdminAction = async (req, action, targetResource, targetId = '', details = {}) => {
  try {
    const adminUser = req.user ? `${req.user.name} (${req.user.email})` : 'System';
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    
    await AuditLog.create({
      adminUser,
      action,
      targetResource,
      targetId: String(targetId),
      details,
      ipAddress,
    });
  } catch (err) {
    console.error('[AuditLog] Error recording audit trail:', err.message);
  }
};

