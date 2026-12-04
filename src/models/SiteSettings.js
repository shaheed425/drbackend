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
    default: 'Department of Orthopaedics & Arthroscopy, MOSC Medical College Hospital, Kolenchery, Kochi, Kerala 682311',
  },
  clinicLocationMapUrl: {
    type: String,
    default: 'https://maps.google.com/?q=MOSC+Medical+College+Hospital+Kolenchery+Kochi',
  },
  clinicEmbedMapUrl: {
    type: String,
    default: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.351048638318!2d76.4716768!3d9.9878225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07dfb918db6cb1%3A0x633e8395568fa0db!2sM.O.S.C%20Medical%20College%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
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
    default: 'Dr. George Joseph — Assistant Professor, MOSC Medical College. Specialist in Arthroscopy, Sports Medicine, Joint Reconstruction and Orthopaedic Trauma.',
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
}, {
  timestamps: true,
});

export default mongoose.model('SiteSettings', siteSettingsSchema);

