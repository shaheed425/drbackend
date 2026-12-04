import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  organizationOrConference: {
    type: String,
    required: true,
  },
  year: {
    type: String,
    required: true,
  },
  awardType: {
    type: String,
    enum: ['Gold Medal', 'Best Paper', 'Best Video Presentation', 'Fellowship', 'Academic Honor'],
    default: 'Award',
  },
  location: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Achievement', achievementSchema);

