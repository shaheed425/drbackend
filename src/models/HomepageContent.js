import mongoose from 'mongoose';

const homepageContentSchema = new mongoose.Schema({
  heroHeadline: {
    type: String,
    default: 'Expert Orthopaedic Care. Every Step Forward.',
  },
  heroSubheadline: {
    type: String,
    default: 'Specialised orthopaedic, arthroscopy and sports surgery care with an evidence-guided, patient-centred approach.',
  },
  heroDoctorImage: {
    type: String,
    default: '/placeholder-doctor.jpg',
  },
  heroVideoUrl: {
    type: String,
    default: '/videos/stride-steps-forward.mp4',
  },
  primaryCtaText: {
    type: String,
    default: 'Request Consultation',
  },
  primaryCtaLink: {
    type: String,
    default: '#consultation',
  },
  secondaryCtaText: {
    type: String,
    default: 'Explore Expertise',
  },
  secondaryCtaLink: {
    type: String,
    default: '/services',
  },
  highlights: [
    {
      title: { type: String, required: true },
      subtitle: { type: String, required: true },
      badge: { type: String, default: '' },
      icon: { type: String, default: 'Award' },
      order: { type: Number, default: 0 },
    }
  ],
  sectionsVisibility: {
    about: { type: Boolean, default: true },
    highlights: { type: Boolean, default: true },
    services: { type: Boolean, default: true },
    timeline: { type: Boolean, default: true },
    research: { type: Boolean, default: true },
    testimonials: { type: Boolean, default: true },
    blog: { type: Boolean, default: true },
    gallery: { type: Boolean, default: true },
    contact: { type: Boolean, default: true },
  },
}, {
  timestamps: true,
});

export default mongoose.model('HomepageContent', homepageContentSchema);

