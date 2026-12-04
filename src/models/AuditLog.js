import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  adminUser: {
    type: String,
    required: true,
  },
  action: {
    type: String,
    required: true, // e.g. 'UPDATE_SERVICE', 'DELETE_BLOG', 'CHANGE_ENQUIRY_STATUS'
  },
  targetResource: {
    type: String,
    required: true, // e.g. 'Service', 'BlogPost', 'Enquiry'
  },
  targetId: {
    type: String,
    default: '',
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  ipAddress: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

export default mongoose.model('AuditLog', auditLogSchema);

