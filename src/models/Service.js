import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  category: {
    type: String,
    default: 'Orthopaedics',
  },
  shortDescription: {
    type: String,
    required: true,
  },
  overview: {
    type: String,
    required: true,
  },
  conditionsTreated: {
    type: [mongoose.Schema.Types.Mixed],
    default: [],
  },
  conditionsWriteUp: {
    type: String,
    default: '',
  },
  treatmentApproaches: {
    type: [String],
    default: [],
  },
  patientGuide: {
    type: String,
    default: '',
  },
  faqs: [
    {
      question: { type: String, required: true },
      answer: { type: String, required: true },
    }
  ],
  icon: {
    type: String,
    default: 'Activity',
  },
  imageUrl: {
    type: String,
    default: '',
  },
  order: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

serviceSchema.index({ isActive: 1, order: 1 });

export default mongoose.model('Service', serviceSchema);

