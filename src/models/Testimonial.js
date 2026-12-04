import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true,
    trim: true,
  },
  procedureOrCondition: {
    type: String,
    required: true,
    trim: true,
  },
  testimonialText: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  date: {
    type: String,
    default: '2026',
  },
  consentGiven: {
    type: Boolean,
    required: true,
    default: true,
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  isFeatured: {
    type: Boolean,
    default: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Testimonial', testimonialSchema);

