import mongoose from 'mongoose';

const blogPostSchema = new mongoose.Schema({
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
    required: true,
    default: 'Sports Injury Prevention',
  },
  summary: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  featuredImage: {
    type: String,
    default: '',
  },
  images: {
    type: [String],
    default: [],
  },
  author: {
    type: String,
    default: 'Dr. George Joseph',
  },
  reviewedBy: {
    type: String,
    default: 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy',
  },
  readTime: {
    type: String,
    default: '4 min read',
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
  seoTitle: {
    type: String,
  },
  seoDescription: {
    type: String,
  },
  tags: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true,
});

blogPostSchema.index({ isPublished: 1, publishedAt: -1 });
blogPostSchema.index({ category: 1, isPublished: 1 });

export default mongoose.model('BlogPost', blogPostSchema);

