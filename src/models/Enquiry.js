import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    default: '',
  },
  preferredLocation: {
    type: String,
    required: [true, 'Preferred location is required'],
    default: 'MOSC Medical College Hospital, Kolenchery',
  },
  preferredDate: {
    type: String,
    required: [true, 'Preferred date is required'],
  },
  preferredTime: {
    type: String,
    default: 'Morning (09:00 AM - 01:00 PM)',
  },
  message: {
    type: String,
    trim: true,
    default: '',
  },
  privacyConsent: {
    type: Boolean,
    required: [true, 'Privacy consent is required'],
    default: false,
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Scheduled', 'Completed', 'Cancelled'],
    default: 'New',
  },
  internalNotes: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Enquiry', enquirySchema);

