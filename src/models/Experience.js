import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true,
    trim: true,
  },
  institution: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
  },
  period: {
    type: String,
    required: true, // e.g., "January 2026 – Present"
  },
  startDate: {
    type: String,
  },
  endDate: {
    type: String,
  },
  isCurrent: {
    type: Boolean,
    default: false,
  },
  description: {
    type: String,
    default: '',
  },
  highlights: {
    type: [String],
    default: [],
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Experience', experienceSchema);

