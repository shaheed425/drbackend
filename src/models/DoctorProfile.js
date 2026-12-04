import mongoose from 'mongoose';

const doctorProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    default: 'Dr. George Joseph',
  },
  title: {
    type: String,
    default: 'Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement',
  },
  qualifications: {
    type: [String],
    default: [
      'MBBS',
      'MS Orthopaedics',
      'Fellowship in Arthroscopy and Sports Surgery (ISAKOS)',
      'Diploma in Football Medicine (FIFA)',
    ],
  },
  registrationNumber: {
    type: String,
    default: 'KMC Registration No. 118857',
  },
  currentRole: {
    type: String,
    default: 'Consultant Orthopaedic Surgeon & Specialist in Sports Injuries, Joint Replacement',
  },
  shortBio: {
    type: String,
    default: 'Internationally trained orthopaedic specialist with dedicated focus in arthroscopic joint reconstruction, complex sports injuries, trauma, and joint preservation.',
  },
  fullBio: {
    type: String,
    default: 'Dr. George Joseph is an orthopaedic surgeon and sports medicine specialist committed to evidence-guided, minimally invasive surgical techniques and comprehensive joint care. Having completed rigorous academic training and fellowship programs recognised by ISAKOS and FIFA, Dr. Joseph integrates contemporary clinical insight with patient-centred rehabilitation principles.',
  },
  philosophy: {
    type: String,
    default: 'Care focused on precision diagnostics, joint preservation, and progressive recovery — guiding patients through every step from diagnosis to athletic return.',
  },
  photoUrl: {
    type: String,
    default: '/placeholder-doctor.jpg',
  },
  cvUrl: {
    type: String,
    default: '',
  },
  email: {
    type: String,
    default: 'contact@strideortho.com',
  },
  phone: {
    type: String,
    default: '+91 97787 71606',
  },
  consultationLocation: {
    type: String,
    default: 'Father Muller Medical College, Mangalore & Concetta Hospital, Kinnigoli',
  },
  socialLinks: {
    linkedin: { type: String, default: '' },
    researchGate: { type: String, default: '' },
    scholar: { type: String, default: '' },
    twitter: { type: String, default: '' },
  },
  expertiseSummary: {
    type: [String],
    default: [
      'Orthopaedic Trauma',
      'Shoulder, Elbow, Wrist, Knee, Hip and Ankle Arthroscopy',
      'Shoulder, Hip and Knee Arthroplasty',
      'Ultrasound-guided orthobiologic injections (PRP, Hyaluronic Acid)',
    ],
  },
}, {
  timestamps: true,
});

export default mongoose.model('DoctorProfile', doctorProfileSchema);

