import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema({
  degree: {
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
  year: {
    type: String,
    required: true, // e.g., "2018–2021"
  },
  type: {
    type: String,
    enum: ['Degree', 'Fellowship', 'Diploma', 'Certification'],
    default: 'Degree',
  },
  credentialId: {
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

export default mongoose.model('Education', educationSchema);

