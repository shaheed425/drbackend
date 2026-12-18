import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  brandName: {
    type: String,
    default: 'STRIDE',
  },
  tagline: {
    type: String,
    default: 'Guided care for every step forward.',
  },
  doctorName: {
    type: String,
    default: 'Dr. George Joseph',
  },
  logoUrl: {
    type: String,
    default: '/stride-logo.webp',
  },
  faviconUrl: {
    type: String,
    default: '/favicon.webp',
  },
  contactEmail: {
    type: String,
    default: 'contact@strideortho.com',
  },
  contactPhone: {
    type: String,
    default: '+91 97787 71606',
  },
  whatsappNumber: {
    type: String,
    default: '+919778771606',
  },
  whatsappPrefillMessage: {
    type: String,
    default: 'Hello, I would like to enquire about an orthopaedic consultation with Dr. George Joseph.',
  },
  clinicAddress: {
    type: String,
    default: 'Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli',
  },
  clinicLocationMapUrl: {
    type: String,
    default: 'https://maps.app.goo.gl/8MfH8VMUzmCRJ88F6?g_st=iw',
  },
  clinicEmbedMapUrl: {
    type: String,
    default: 'https://maps.google.com/maps?q=Father%20Muller%20Medical%20College%20Hospital%2C%20Mangalore&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  clinicHours: {
    type: String,
    default: 'Monday – Saturday: 9:00 AM – 4:00 PM (OPD by consultation)',
  },
  footerText: {
    type: String,
    default: '© 2026 STRIDE — Dr. George Joseph. All rights reserved. Professional healthcare portfolio & educational insights.',
  },
  seoTitle: {
    type: String,
    default: 'Dr. George Joseph | STRIDE Orthopaedics & Sports Surgery',
  },
  seoDescription: {
    type: String,
    default: 'Dr. George Joseph — Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement at Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli.',
  },
  seoKeywords: {
    type: [String],
    default: [
      'Dr George Joseph',
      'Orthopaedic Surgeon Kochi',
      'Arthroscopy Specialist',
      'Sports Surgery Kerala',
      'ACL Reconstruction',
      'Shoulder Arthroscopy',
      'Joint Replacement',
      'MOSC Medical College Orthopaedics'
    ],
  },
  medicalDisclaimer: {
    type: String,
    default: 'Disclaimer: The information provided on this website is for general educational and informational purposes only and does not constitute medical advice, diagnosis, or treatment. Submitting an enquiry does not create a doctor-patient relationship. In case of an emergency, please visit your nearest hospital emergency room.',
  },
  privacyPolicy: {
    type: String,
    default: 'We value your privacy. Patient and enquiry information submitted through this website is held strictly confidential and used solely for consultation coordination. No identifiable medical records are requested or stored without direct clinical consultation.',
  },
  conditionGuides: {
    type: [mongoose.Schema.Types.Mixed],
    default: [],
  },
  clinicLocations: {
    type: [mongoose.Schema.Types.Mixed],
    default: [],
  },
}, {
  timestamps: true,
});

export default mongoose.model('SiteSettings', siteSettingsSchema);

