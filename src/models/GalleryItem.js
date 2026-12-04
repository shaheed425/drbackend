import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Conferences', 'Workshops', 'Awards', 'Academic', 'Clinical'],
    default: 'Conferences',
  },
  imageUrl: {
    type: String,
    required: true,
  },
  altText: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    default: '',
  },
  year: {
    type: String,
    default: '2026',
  },
  order: {
    type: Number,
    default: 0,
  },
  isVisible: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

galleryItemSchema.index({ isVisible: 1, order: 1 });
galleryItemSchema.index({ category: 1, isVisible: 1 });

export default mongoose.model('GalleryItem', galleryItemSchema);

