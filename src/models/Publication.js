import mongoose from 'mongoose';

const publicationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  authors: {
    type: String,
    required: true,
    default: 'Dr. George Joseph et al.',
  },
  journalOrConference: {
    type: String,
    required: true,
  },
  year: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Published Paper', 'Under Review', 'Conference Presentation', 'Video Presentation', 'Workshop'],
    default: 'Published Paper',
  },
  doi: {
    type: String,
    default: '',
  },
  externalLink: {
    type: String,
    default: '',
  },
  pdfUrl: {
    type: String,
    default: '',
  },
  abstract: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['published', 'presented', 'under_review'],
    default: 'published',
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Publication', publicationSchema);

