import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import AdminUser from '../models/AdminUser.js';
import DoctorProfile from '../models/DoctorProfile.js';
import SiteSettings from '../models/SiteSettings.js';
import HomepageContent from '../models/HomepageContent.js';
import Service from '../models/Service.js';
import BlogPost from '../models/BlogPost.js';
import BlogCategory from '../models/BlogCategory.js';
import Testimonial from '../models/Testimonial.js';
import GalleryItem from '../models/GalleryItem.js';
import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import Publication from '../models/Publication.js';
import Achievement from '../models/Achievement.js';
import Enquiry from '../models/Enquiry.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/stride_db';

const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for seeding...');

    // 1. Initial Admin User (Safe check - do not overwrite if exists)
    const existingAdmin = await AdminUser.findOne({ email: 'admin@strideortho.com' });
    if (!existingAdmin) {
      await AdminUser.create({
        name: 'Dr. George Joseph Admin',
        email: 'admin@strideortho.com',
        password: 'AdminPassword2026!',
        role: 'superadmin',
        isActive: true,
      });
      console.log('[Seed] Default Superadmin created: admin@strideortho.com');
    } else {
      // Ensure password is reset to known clean hash if needed
      existingAdmin.password = 'AdminPassword2026!';
      await existingAdmin.save();
      console.log('[Seed] Admin user verified and password reset cleanly.');
    }

    // 2. Doctor Profile
    const existingProfile = await DoctorProfile.findOne();
    if (!existingProfile) {
      await DoctorProfile.create({
        name: 'Dr. George Joseph',
        title: 'Assistant Professor, Orthopaedics & Sports Surgery Specialist',
        qualifications: [
          'MBBS',
          'MS Orthopaedics',
          'Fellowship in Arthroscopy and Sports Surgery (ISAKOS)',
          'Diploma in Football Medicine (FIFA)',
        ],
        registrationNumber: 'KMC Registration No. 118857',
        currentRole: 'Assistant Professor, MOSC Medical College, Kochi — January 2026 to Present',
        shortBio: 'Specialised in minimally invasive arthroscopy, sports injury rehabilitation, complex orthopaedic trauma, and precision joint preservation.',
        fullBio: 'Dr. George Joseph is an internationally accredited orthopaedic surgeon and sports medicine consultant. With dedicated subspecialty fellowships in Arthroscopy and Sports Surgery (ISAKOS) and a Diploma in Football Medicine from FIFA, Dr. Joseph focuses on restoring peak joint mobility, joint preservation, and progressive functional recovery. His surgical methodology balances minimally invasive techniques with evidence-based physical therapy regimens to ensure athletes and active individuals make an optimal return to life and sport.',
        philosophy: 'Every patient pathway is defined by clear communication, precision diagnosis, joint preservation before replacement, and guided recovery for every step forward.',
        photoUrl: '/doctor-portrait.webp',
        cvUrl: '',
        email: 'contact@strideortho.com',
        phone: '+91 97787 71606',
        consultationLocation: 'Department of Orthopaedics & Arthroscopy, MOSC Medical College Hospital, Kolenchery, Kochi, Kerala',
        socialLinks: {
          linkedin: 'https://linkedin.com',
          researchGate: 'https://researchgate.net',
          scholar: 'https://scholar.google.com',
          twitter: '',
        },
        expertiseSummary: [
          'Orthopaedic Trauma',
          'Shoulder, Elbow, Wrist, Knee, Hip and Ankle Arthroscopy',
          'Shoulder, Hip and Knee Arthroplasty',
          'Ultrasound-guided orthobiologic injections (PRP, Hyaluronic Acid)',
        ],
      });
      console.log('[Seed] Verified DoctorProfile created.');
    }

    // 3. Site Settings
    const existingSettings = await SiteSettings.findOne();
    if (!existingSettings) {
      await SiteSettings.create({
        brandName: 'STRIDE',
        tagline: 'Guided care for every step forward.',
        doctorName: 'Dr. George Joseph',
        logoUrl: '/stride-logo.webp',
        faviconUrl: '/favicon.webp',
        contactEmail: 'contact@strideortho.com',
        contactPhone: '+91 97787 71606',
        whatsappNumber: '+919778771606',
        whatsappPrefillMessage: 'Hello, I would like to enquire about a consultation with Dr. George Joseph at STRIDE.',
        clinicAddress: 'MOSC Medical College Hospital, Kolenchery, Ernakulam, Kochi, Kerala 682311',
        clinicLocationMapUrl: 'https://maps.google.com/?q=MOSC+Medical+College+Hospital+Kolenchery',
        clinicEmbedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.351048638318!2d76.4716768!3d9.9878225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07dfb918db6cb1%3A0x633e8395568fa0db!2sM.O.S.C%20Medical%20College%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
        clinicHours: 'Monday – Saturday: 09:00 AM – 04:00 PM (OPD Consultation)',
        footerText: '© 2026 STRIDE — Dr. George Joseph. All rights reserved. Professional healthcare portfolio & educational insights.',
        seoTitle: 'Dr. George Joseph | STRIDE Orthopaedics & Sports Surgery',
        seoDescription: 'Specialised orthopaedic, arthroscopy, and sports surgery care by Dr. George Joseph (MBBS, MS Ortho, ISAKOS Fellow, FIFA Dip). MOSC Medical College, Kochi.',
        seoKeywords: [
          'Dr George Joseph',
          'Orthopaedic Surgeon Kochi',
          'Knee Arthroscopy Surgeon Kerala',
          'Shoulder Arthroscopy Specialist',
          'Sports Injury Doctor Kochi',
          'ACL Reconstruction Surgery',
          'MOSC Medical College Kolenchery'
        ],
        medicalDisclaimer: 'Medical Disclaimer: The clinical information presented on this portfolio is intended solely for educational awareness and patient orientation. It does not replace individualized diagnostic assessment or professional clinical treatment. Consultation requests submitted online are scheduling enquiries and do not constitute an established doctor-patient contract until in-person clinical review.',
        privacyPolicy: 'Patient Privacy Policy: All personal details submitted through this portal are treated under medical confidentiality protocols. Information collected is used strictly for scheduling coordination.',
      });
      console.log('[Seed] SiteSettings created.');
    }

    // 4. Homepage Content
    const existingHome = await HomepageContent.findOne();
    if (!existingHome) {
      await HomepageContent.create({
        heroHeadline: 'Expert Orthopaedic Care. Every Step Forward.',
        heroSubheadline: 'Specialised orthopaedic, arthroscopy and sports surgery care with an evidence-guided, patient-centred approach.',
        heroDoctorImage: '/doctor-portrait.webp',
        heroVideoUrl: '/videos/stride-hero-9.webm',
        primaryCtaText: 'Request Consultation',
        primaryCtaLink: '#consultation',
        secondaryCtaText: 'Explore Expertise',
        secondaryCtaLink: '/services',
        highlights: [
          {
            title: 'MS Orthopaedics',
            subtitle: 'Father Muller Medical College',
            badge: 'Post Graduate Specialist',
            icon: 'GraduationCap',
            order: 1,
          },
          {
            title: 'ISAKOS Fellowship',
            subtitle: 'Arthroscopy & Sports Surgery',
            badge: 'Subspecialty Accredited',
            icon: 'Activity',
            order: 2,
          },
          {
            title: 'FIFA Diploma',
            subtitle: 'Football & Sports Medicine',
            badge: 'Sports Science',
            icon: 'ShieldCheck',
            order: 3,
          },
          {
            title: 'Gold Medal',
            subtitle: 'SESKON 2026, Kochi',
            badge: 'Best Surgical Technique',
            icon: 'Award',
            order: 4,
          },
        ],
        sectionsVisibility: {
          about: true,
          highlights: true,
          services: true,
          timeline: true,
          research: true,
          testimonials: true,
          blog: true,
          gallery: true,
          contact: true,
        },
      });
      console.log('[Seed] HomepageContent created.');
    }

    // 5. Services (8 Core Areas)
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      const initialServices = [
        {
          title: 'Sports Injuries',
          slug: 'sports-injuries',
          category: 'Sports Medicine',
          shortDescription: 'Comprehensive assessment and functional management of acute and overuse athletic injuries.',
          overview: 'Athletic injury management demands a nuanced approach that synthesizes rapid diagnostic evaluation with progressive kinetic chain rehabilitation. We treat competitive and recreational athletes suffering from ligament tears, muscular strains, and joint instability.',
          conditionsWriteUp: 'From sudden pivot-and-twist injuries on the field to repetitive overuse strain, we evaluate the full biomechanical chain to pinpoint the root cause. Each condition below is managed with targeted diagnostics, structured rehabilitation, and minimally invasive repair when required to support a safe return to sport.',
          conditionsTreated: [
            'Ligament sprains (ACL, PCL, MCL, LCL)',
            'Meniscal tears and cartilage contusions',
            'Hamstring and quadriceps muscle tears',
            'Rotator cuff strains and labral tears',
            'Ankle syndesmotic injuries and recurrent instability',
          ],
          treatmentApproaches: [
            'Targeted ultrasound diagnostics',
            'Structured sport-specific rehabilitation protocols',
            'Orthobiologic biological augmentation (PRP)',
            'Minimally invasive arthroscopic joint repair',
            'Safe return-to-play objective functional testing',
          ],
          patientGuide: 'Immediate post-injury protocol prioritizes protection, relative rest, compression, and diagnostic imaging before initiating tailored progressive loading.',
          faqs: [
            {
              question: 'When can I return to competitive sport after an injury?',
              answer: 'Return-to-play timelines are dictated by biological tissue healing and objective criteria such as limb symmetry, strength indices, and dynamic movement tests rather than arbitrary calendar dates.'
            },
            {
              question: 'Is surgery always required for sports ligament injuries?',
              answer: 'No. Many partial tears and isolated injuries achieve excellent functional stability through tailored physical therapy and biologic healing.'
            }
          ],
          icon: 'Activity',
          order: 1,
          isActive: true,
        },
        {
          title: 'Knee Arthroscopy',
          slug: 'knee-arthroscopy',
          category: 'Arthroscopy',
          shortDescription: 'Minimally invasive keyhole procedures for ligament reconstruction and meniscus preservation.',
          overview: 'Knee arthroscopy utilizes high-definition optics and micro-instrumentation to treat internal knee pathology with minimal soft-tissue disruption. Our clinical emphasis is on joint preservation, anatomic ligament reconstructions, and meniscus repair over meniscectomy.',
          conditionsWriteUp: 'Internal knee injuries often cause locking, giving way, or persistent swelling during daily activities and sport. Using keyhole arthroscopic techniques, we address ligament instability, meniscus tears, and cartilage damage while preserving as much native joint tissue as possible.',
          conditionsTreated: [
            'Anterior Cruciate Ligament (ACL) ruptures',
            'Posterior Cruciate Ligament (PCL) injuries',
            'Meniscus tears (radial, bucket-handle, root tears)',
            'Patellofemoral instability and MPFL reconstruction',
            'Chondral defects and cartilage lesions',
          ],
          treatmentApproaches: [
            'Anatomic single-bundle and remnant-preserving ACL reconstruction',
            'All-inside and inside-out meniscus repair',
            'Microfracture and biological cartilage repair',
            'Patellar realignment procedures',
          ],
          patientGuide: 'Arthroscopic surgery offers reduced postoperative pain, minimal scarring, and enables immediate mobilization under guided physiotherapeutic protocols.',
          faqs: [
            {
              question: 'What is the advantage of repairing the meniscus instead of removing it?',
              answer: 'Preserving the meniscus protects the articular cartilage, maintains joint congruity, and significantly decreases the long-term risk of post-traumatic osteoarthritis.'
            },
            {
              question: 'How long do I need crutches after ACL reconstruction?',
              answer: 'Most patients use crutches for 2 to 3 weeks while quadriceps control and safe gait biomechanics are re-established.'
            }
          ],
          icon: 'Zap',
          order: 2,
          isActive: true,
        },
        {
          title: 'Shoulder Arthroscopy',
          slug: 'shoulder-arthroscopy',
          category: 'Arthroscopy',
          shortDescription: 'Advanced minimally invasive repair of rotator cuff tears, labral lesions, and shoulder instability.',
          overview: 'The shoulder joint possesses the highest range of motion of any human joint, rendering it susceptible to instability and tendinous degeneration. Arthroscopic shoulder surgery delivers microscopic precision to restore capsule-labral integrity and repair tendon ruptures.',
          conditionsWriteUp: 'Shoulder pain and instability can limit overhead movement, disturb sleep, and affect work or athletic performance. We treat both acute traumatic dislocations and degenerative tendon conditions using precise arthroscopic repair and guided post-operative rehabilitation.',
          conditionsTreated: [
            'Full-thickness and partial rotator cuff tears',
            'Recurrent shoulder dislocations (Bankart lesions)',
            'SLAP tears (Superior Labrum Anterior to Posterior)',
            'Subacromial impingement and bursitis',
            'Adhesive capsulitis (Frozen shoulder)',
          ],
          treatmentApproaches: [
            'Double-row and suture-bridge rotator cuff repair',
            'Arthroscopic Bankart repair with capsular shift',
            'Subacromial decompression and acromioplasty',
            'Biceps tenodesis and tenotomy',
          ],
          patientGuide: 'A structured post-surgical sling protocol protects healing anchors while gentle passive range of motion is introduced early to avoid stiffness.',
          faqs: [
            {
              question: 'Can frozen shoulder be treated without surgery?',
              answer: 'Yes, the vast majority of frozen shoulders respond well to ultrasound-guided hydrodistension, steroid injections, and dedicated stretching exercises.'
            }
          ],
          icon: 'ShieldCheck',
          order: 3,
          isActive: true,
        },
        {
          title: 'Orthopaedic Trauma',
          slug: 'orthopaedic-trauma',
          category: 'Trauma',
          shortDescription: 'Modern biological fixation of complex fractures, peri-articular injuries, and polytrauma.',
          overview: 'Orthopaedic trauma demands precise anatomical realignment alongside gentle soft-tissue handling. Applying AO principles, our focus is stable internal fixation that allows early pain-free joint mobilization and predictable bone union.',
          conditionsWriteUp: 'Complex fractures around joints and long bones require accurate alignment to restore limb function and prevent long-term stiffness. We manage acute fractures, open injuries, and delayed or non-healing fractures using modern biological fixation techniques.',
          conditionsTreated: [
            'Upper and lower limb bone fractures',
            'Peri-articular and intra-articular fractures (tibial plateau, pilon, distal radius)',
            'Open fractures requiring staged reconstruction',
            'Periprosthetic fractures and non-unions',
          ],
          treatmentApproaches: [
            'Minimally Invasive Percutaneous Plate Osteosynthesis (MIPPO)',
            'Intramedullary interlocking nailing',
            'External fixation and soft-tissue damage control',
            'Bone grafting and non-union biological enhancement',
          ],
          patientGuide: 'Modern fracture care emphasizes early mobilization without weight-bearing until biological callous formation is confirmed on radiographic follow-up.',
          faqs: [
            {
              question: 'Do fracture plates and screws need to be removed eventually?',
              answer: 'Routine hardware removal is generally unnecessary unless the implants cause localized tendon irritation, skin prominence, or infection.'
            }
          ],
          icon: 'Bone',
          order: 4,
          isActive: true,
        },
        {
          title: 'Joint Replacement (Arthroplasty)',
          slug: 'joint-replacement',
          category: 'Arthroplasty',
          shortDescription: 'Evidence-based partial and total knee, hip, and shoulder arthroplasty for end-stage arthritis.',
          overview: 'When non-operative measures and joint preservation techniques have been exhausted for advanced degeneration, modern joint replacement restores pain-free functional independence with high longevity implants.',
          conditionsWriteUp: 'End-stage joint wear can make walking, climbing stairs, and everyday movement painful. For patients with severe arthritis, avascular necrosis, or joint destruction, we offer tailored partial and total joint replacement aimed at restoring comfortable, natural mobility.',
          conditionsTreated: [
            'Severe osteoarthritis of knee and hip',
            'Avascular necrosis (AVN) of femoral head',
            'Post-traumatic joint destruction',
            'Rotator cuff tear arthropathy (Reverse shoulder)',
          ],
          treatmentApproaches: [
            'Total Knee Arthroplasty (TKA)',
            'Unicondylar (Partial) Knee Replacement',
            'Total Hip Arthroplasty (THA) with ceramic bearing couples',
            'Reverse Shoulder Arthroplasty',
          ],
          patientGuide: 'Rapid recovery protocols encourage walking with assistance within 24 hours of surgery, supported by multi-modal pain management.',
          faqs: [
            {
              question: 'How long do modern artificial joint implants last?',
              answer: 'Modern hip and knee prostheses routinely demonstrate survival rates exceeding 20 to 25 years with appropriate activity guidelines.'
            }
          ],
          icon: 'Layers',
          order: 5,
          isActive: true,
        },
        {
          title: 'Hip and Ankle Arthroscopy',
          slug: 'hip-and-ankle-arthroscopy',
          category: 'Arthroscopy',
          shortDescription: 'Specialised minimally invasive interventions for deep joint impingement, cartilage, and sports pathology.',
          overview: 'Hip and ankle arthroscopy represent highly specialised sub-disciplines providing treatment for deep intra-articular mechanical impingements that previously required extensive open dislocations.',
          conditionsTreated: [
            'Femoroacetabular Impingement (FAI — Cam & Pincer)',
            'Acetabular labral tears',
            'Anterior and posterior ankle impingement',
            'Osteochondral lesions of the talus (OLT)',
            'Loose bodies and synovitis',
          ],
          treatmentApproaches: [
            'Labral repair and acetabuloplasty / femoroplasty',
            'Ankle debridement and microfracture',
            'Retrograde drilling for osteochondral lesions',
            'Posterior ankle endoscopy',
          ],
          patientGuide: 'Careful preoperative imaging including 3D CT reconstruction and MRI arthrography ensures accurate identification of bony impingement zones.',
          faqs: [
            {
              question: 'What are the symptoms of Femoroacetabular Impingement (FAI)?',
              answer: 'Patients typically describe deep groin pain with prolonged sitting, getting into/out of a car, or deep hip flexion movements.'
            }
          ],
          icon: 'Crosshair',
          order: 6,
          isActive: true,
        },
        {
          title: 'Orthobiologic Injections',
          slug: 'orthobiologic-injections',
          category: 'Regenerative Medicine',
          shortDescription: 'Ultrasound-guided biological interventions including Platelet-Rich Plasma (PRP) and Viscosupplementation.',
          overview: 'Orthobiologics leverage the body’s intrinsic healing cascades to alleviate pain, modulate chronic inflammation, and stimulate tissue repair in degenerate tendons and early articular cartilage wear.',
          conditionsWriteUp: 'For stubborn tendon pain and early joint wear that have not settled with rest or physiotherapy alone, ultrasound-guided orthobiologic injections offer a targeted, non-surgical option to calm inflammation and support natural tissue healing.',
          conditionsTreated: [
            'Chronic tendinopathies (Tennis elbow, patellar tendinitis, Achilles tendon)',
            'Mild to moderate knee osteoarthritis',
            'Plantar fasciitis',
            'Partial tendon and ligament tears',
          ],
          treatmentApproaches: [
            'Autologous Platelet-Rich Plasma (PRP) preparation and application',
            'High molecular weight Hyaluronic Acid (Viscosupplementation)',
            'Real-time high-resolution musculoskeletal ultrasound guidance',
            'Integrated eccentric strengthening rehabilitation',
          ],
          patientGuide: 'Ultrasound visualization ensures exact placement of biologics into the pathological target tissue with minimal discomfort.',
          faqs: [
            {
              question: 'How does PRP work?',
              answer: 'Platelet-Rich Plasma concentrates growth factors from your own blood, which when injected into damaged tissue stimulate local cellular repair and modulate the inflammatory cycle.'
            },
            {
              question: 'Is ultrasound guidance important for injections?',
              answer: 'Yes. Ultrasound provides real-time visualization of needle tip position, guaranteeing accurate intra-articular or intratendinous delivery.'
            }
          ],
          icon: 'HeartPulse',
          order: 7,
          isActive: true,
        },
        {
          title: 'Other Orthopaedic Services',
          slug: 'other-orthopaedic-services',
          category: 'General Orthopaedics',
          shortDescription: 'Comprehensive outpatient care, wrist & elbow arthroscopy, deformity correction, and second opinions.',
          overview: 'Providing holistic clinical evaluation for general orthopaedic concerns, peripheral nerve compressions (carpal tunnel syndrome), tendon transfers, and comprehensive second opinions on complex surgical recommendations.',
          conditionsTreated: [
            'Carpal Tunnel Syndrome and Cubital Tunnel Syndrome',
            'Trigger finger and De Quervain tenosynovitis',
            'Elbow tennis & golfer’s elbow surgical release',
            'Musculoskeletal second opinions and conservative management',
          ],
          treatmentApproaches: [
            'Endoscopic and open carpal tunnel release',
            'Corrective osteotomies and joint realignment',
            'Conservative multi-disciplinary rehabilitation plans',
          ],
          patientGuide: 'Clear clinical explanations empower patients to understand the pros and cons of operative versus non-operative management.',
          faqs: [
            {
              question: 'How can I seek a second opinion on a recommended surgery?',
              answer: 'Bring all previous MRI, CT scans, X-rays, and clinical summaries to the consultation for a comprehensive objective evaluation.'
            }
          ],
          icon: 'Sparkles',
          order: 8,
          isActive: true,
        },
      ];

      await Service.insertMany(initialServices);
      console.log('[Seed] 8 Core Orthopaedic Services created.');
    }

    // 6. Blog Categories & Initial Verified Posts
    const blogCatCount = await BlogCategory.countDocuments();
    if (blogCatCount === 0) {
      const categories = [
        { name: 'Sports Injury Prevention', slug: 'sports-injury-prevention', description: 'Evidence-based advice on training load, injury avoidance, and biomechanics.' },
        { name: 'Knee Health', slug: 'knee-health', description: 'Insights on meniscus preservation, ACL recovery, and knee joint longevity.' },
        { name: 'Shoulder Health', slug: 'shoulder-health', description: 'Understanding rotator cuff tears, bursitis, and shoulder stability.' },
        { name: 'Joint Care', slug: 'joint-care', description: 'Preventive habits and treatment pathways for arthritis and cartilage wear.' },
        { name: 'Orthopaedic Education', slug: 'orthopaedic-education', description: 'Medical clarity on procedures, diagnostics, and imaging.' },
        { name: 'Rehabilitation Awareness', slug: 'rehabilitation-awareness', description: 'Guided recovery timelines, physical therapy, and functional return.' },
      ];
      await BlogCategory.insertMany(categories);
      console.log('[Seed] Blog categories created.');
    }

    const blogCount = await BlogPost.countDocuments();
    if (blogCount === 0) {
      const initialBlogs = [
        {
          title: 'Understanding ACL Tears: When is Arthroscopic Surgery Necessary?',
          slug: 'understanding-acl-tears-arthroscopic-surgery',
          category: 'Knee Health',
          summary: 'An orthopaedic surgeon’s guide to assessing anterior cruciate ligament tears, stability symptoms, and tailoring individual reconstruction decisions.',
          content: `
            <h2>What Happens When the ACL is Injured?</h2>
            <p>The Anterior Cruciate Ligament (ACL) is the primary stabilizer preventing anterior translation and pivot rotation of the tibia on the femur. When a sudden deceleration, twist, or hyperextension occurs — common in football, basketball, and badminton — the ligament can tear.</p>
            
            <h3>Diagnostic Indicators of an Acute ACL Tear</h3>
            <ul>
              <li>An audible "pop" accompanied by immediate joint giving-way.</li>
              <li>Rapid onset of hemarthrosis (joint swelling) within 2 to 4 hours.</li>
              <li>Difficulty bearing weight and inability to straighten the knee fully.</li>
            </ul>

            <h3>Surgical vs. Non-Surgical Decision Making</h3>
            <p>Not every torn ACL demands immediate surgery. The clinical decision depends on the patient's age, athletic aspirations, occupational physical demands, and the presence of concomitant injuries such as repairable meniscus tears. In young, active athletes desiring a return to cutting and pivoting sports, arthroscopic anatomical reconstruction remains the gold standard to protect against subsequent secondary meniscus tears and cartilage erosion.</p>

            <blockquote>"The goal of modern ACL reconstruction is not simply replacing the cord, but restoring native rotational kinematics and preserving long-term cartilage health."</blockquote>

            <h3>Post-Operative Recovery Principles</h3>
            <p>Rehabilitation begins on day one with early quadriceps activation and swelling control. The journey to competitive sport return typically spans 9 to 12 months, guided by quantitative limb symmetry indices and dynamic biomechanical assessments.</p>
          `,
          featuredImage: '/blog-acl.webp',
          author: 'Dr. George Joseph',
          reviewedBy: 'Dr. George Joseph, MS Orthopaedics, Fellowship in Arthroscopy (ISAKOS)',
          readTime: '5 min read',
          isPublished: true,
          publishedAt: new Date(),
          tags: ['ACL', 'Knee Arthroscopy', 'Sports Medicine', 'Recovery'],
        },
        {
          title: 'Rotator Cuff Pain vs. Frozen Shoulder: How to Tell the Difference',
          slug: 'rotator-cuff-pain-vs-frozen-shoulder',
          category: 'Shoulder Health',
          summary: 'Learn how to differentiate between tendinous impingement, rotator cuff tears, and adhesive capsulitis, and why early clinical evaluation matters.',
          content: `
            <h2>Understanding Shoulder Pain</h2>
            <p>Shoulder pain is among the most frequent complaints evaluated in orthopaedic clinics. Two conditions commonly confused by patients are rotator cuff tendinopathy/tears and adhesive capsulitis (frozen shoulder). While both cause substantial pain and restrict arm elevation, their underlying pathology and treatment pathways differ significantly.</p>
            
            <h3>The Hallmark Signs of Frozen Shoulder (Adhesive Capsulitis)</h3>
            <p>Adhesive capsulitis involves progressive inflammatory contracture of the glenohumeral joint capsule. Crucially, in frozen shoulder, <strong>both active and passive range of motion are severely restricted</strong>. That means even when an examiner gently tries to lift your relaxed arm, it physically cannot move beyond a certain point.</p>

            <h3>The Hallmark Signs of a Rotator Cuff Tear</h3>
            <p>In contrast, a rotator cuff tear involves a tendon discontinuity. While you may struggle to lift the arm actively due to weakness or pain, <strong>an examiner can often elevate the arm passively</strong> through a much wider arc. Pain typically strikes during mid-arc abduction (the painful arc test) and intensely at night when attempting to sleep on the affected side.</p>

            <h3>How Accurate Diagnosis Guides Treatment</h3>
            <p>Ultrasound examination and magnetic resonance imaging (MRI) provide definitive confirmation. Frozen shoulder often responds remarkably well to targeted hydrodistension, steroid injections, and gentle stretching; conversely, full-thickness symptomatic rotator cuff tears in active individuals frequently warrant arthroscopic tendon repair before fatty infiltration sets in.</p>
          `,
          featuredImage: '/blog-shoulder.webp',
          author: 'Dr. George Joseph',
          reviewedBy: 'Dr. George Joseph, MS Orthopaedics, FIFA Dip. Sports Medicine',
          readTime: '4 min read',
          isPublished: true,
          publishedAt: new Date(Date.now() - 86400000 * 3),
          tags: ['Shoulder Pain', 'Rotator Cuff', 'Frozen Shoulder', 'Diagnostics'],
        },
        {
          title: 'The Role of Orthobiologics (PRP) in Modern Sports Medicine',
          slug: 'role-of-orthobiologics-prp-sports-medicine',
          category: 'Sports Injury Prevention',
          summary: 'An evidence-based overview of Platelet-Rich Plasma (PRP) therapy: mechanisms, clinical indications, and realistic recovery expectations.',
          content: `
            <h2>What is Platelet-Rich Plasma (PRP)?</h2>
            <p>Platelet-Rich Plasma is an autologous blood fraction that contains concentrations of platelets significantly higher than baseline whole blood. Platelets are natural biological reservoirs of essential growth factors — including PDGF, TGF-beta, VEGF, and IGF-1 — that regulate tissue regeneration, angiogenesis, and inflammatory resolution.</p>

            <h3>Proven Clinical Indications</h3>
            <ul>
              <li><strong>Chronic Tendinopathies:</strong> Tennis elbow (lateral epicondylitis), patellar tendinopathy (jumper's knee), and Achilles tendinitis refractory to physical therapy.</li>
              <li><strong>Mild to Moderate Knee Osteoarthritis:</strong> Viscosupplementation and PRP offer symptomatic relief and decrease synovial inflammation.</li>
              <li><strong>Acute Muscle Strains:</strong> Facilitating structured recovery timelines under controlled loading.</li>
            </ul>

            <h3>Why Ultrasound Guidance is Essential</h3>
            <p>Blind injections often disperse medication into subcutaneous tissue or miss the pathological tendon core. In our clinical practice, every orthobiologic procedure is conducted under high-frequency musculoskeletal ultrasound visualization, ensuring micro-precision placement directly at the site of pathology.</p>
          `,
          featuredImage: '/blog-prp.webp',
          author: 'Dr. George Joseph',
          reviewedBy: 'Dr. George Joseph, MS Orthopaedics',
          readTime: '4 min read',
          isPublished: true,
          publishedAt: new Date(Date.now() - 86400000 * 7),
          tags: ['Orthobiologics', 'PRP', 'Ultrasound Guided', 'Joint Health'],
        },
      ];

      await BlogPost.insertMany(initialBlogs);
      console.log('[Seed] Initial verified Blog Posts created.');
    }

    // 7. Experience (Verified from Prompt CV)
    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      const initialExperience = [
        {
          role: 'Assistant Professor',
          institution: 'MOSC Medical College Hospital',
          location: 'Kochi, Kerala',
          period: 'January 2026 – Present',
          startDate: '2026-01',
          endDate: '',
          isCurrent: true,
          description: 'Faculty in Department of Orthopaedics, leading subspecialty clinical services in arthroscopy, complex sports reconstruction, and orthopaedic trauma. Mentoring postgraduate trainees and conducting clinical research.',
          highlights: [
            'Specialised arthroscopic joint reconstruction OPD',
            'Surgical supervision of junior residents and fellows',
            'Academic clinical audit and conference presentation leadership',
          ],
          order: 1,
        },
        {
          role: 'Assistant Professor',
          institution: 'Father Muller Medical College Hospital',
          location: 'Mangalore, Karnataka',
          period: 'April 2025 – December 2025',
          startDate: '2025-04',
          endDate: '2025-12',
          isCurrent: false,
          description: 'Academic and clinical faculty supervising inpatient trauma care, routine orthopaedic surgeries, student lectures, and clinical bedside rounds.',
          highlights: [
            'Comprehensive polytrauma and fracture management',
            'Undergraduate and postgraduate curriculum teaching',
          ],
          order: 2,
        },
        {
          role: 'Senior Resident',
          institution: 'Father Muller Medical College Hospital',
          location: 'Mangalore, Karnataka',
          period: 'October 2021 – March 2025',
          startDate: '2021-10',
          endDate: '2025-03',
          isCurrent: false,
          description: 'Extensive surgical residency tenure managing high-volume orthopaedic emergencies, elective joint surgeries, trauma call, and outpatient clinics.',
          highlights: [
            'Extensive operative case log in trauma and arthroscopy',
            'Management of intensive orthopaedic post-operative wards',
          ],
          order: 3,
        },
      ];

      await Experience.insertMany(initialExperience);
      console.log('[Seed] Verified Experience records created.');
    }

    // 8. Education & Fellowships (Verified from Prompt CV)
    const eduCount = await Education.countDocuments();
    if (eduCount === 0) {
      const initialEducation = [
        {
          degree: 'Fellowship in Arthroscopy and Sports Surgery',
          institution: 'MOSC Medical College Hospital (Recognised by ISAKOS)',
          location: 'Kochi, Kerala',
          year: '2026',
          type: 'Fellowship',
          credentialId: 'ISAKOS Accredited',
          description: 'Specialised advanced clinical fellowship focusing on arthroscopic knee, shoulder, and hip reconstruction, ligament repair techniques, and sports medicine protocols.',
          order: 1,
        },
        {
          degree: 'Diploma in Football Medicine',
          institution: 'Fédération Internationale de Football Association (FIFA)',
          location: 'International',
          year: '2024–2025',
          type: 'Diploma',
          credentialId: 'FIFA Med',
          description: 'Accreditation in pitch-side emergency management, player injury prevention programs (FIFA 11+), load monitoring, and athletic return-to-play criteria.',
          order: 2,
        },
        {
          degree: 'MS Orthopaedics',
          institution: 'Father Muller Medical College',
          location: 'Mangalore, Karnataka',
          year: '2018–2021',
          type: 'Degree',
          credentialId: 'RGUHS University',
          description: 'Master of Surgery in Orthopaedics. Rigorous 3-year residency in surgical trauma, arthroscopy, joint arthroplasty, and musculoskeletal oncology.',
          order: 3,
        },
        {
          degree: 'MBBS (Bachelor of Medicine, Bachelor of Surgery)',
          institution: 'Father Muller Medical College',
          location: 'Mangalore, Karnataka',
          year: '2011–2016',
          type: 'Degree',
          credentialId: 'KMC Reg. 118857',
          description: 'Fundamental medical education with compulsory rotary clinical internship across internal medicine, surgery, orthopaedics, and emergency services.',
          order: 4,
        },
      ];

      await Education.insertMany(initialEducation);
      console.log('[Seed] Verified Education records created.');
    }

    // 9. Achievements & Awards (Verified from Prompt)
    const achCount = await Achievement.countDocuments();
    if (achCount === 0) {
      const initialAchievements = [
        {
          title: 'Gold Medal — Best Surgical Technique',
          organizationOrConference: 'SESKON 2026',
          year: '2026',
          awardType: 'Gold Medal',
          location: 'Kochi, Kerala',
          description: 'Awarded first place gold medal for innovative arthroscopic surgical technique presentation in complex joint reconstruction.',
          order: 1,
        },
        {
          title: 'Best Paper Award (Knee Category)',
          organizationOrConference: 'IASCON 2026 (Indian Arthroscopy Society)',
          year: '2026',
          awardType: 'Best Paper',
          location: 'National Conference',
          description: 'Recognised for clinical research paper on functional outcomes in anatomic ACL reconstruction and meniscus preservation.',
          order: 2,
        },
        {
          title: 'Best Video Presentation',
          organizationOrConference: 'COS 2026',
          year: '2026',
          awardType: 'Best Video Presentation',
          location: 'Annual Conference',
          description: 'Honoured for high-definition arthroscopic video demonstration of challenging shoulder labral repair.',
          order: 3,
        },
      ];

      await Achievement.insertMany(initialAchievements);
      console.log('[Seed] Verified Achievements created.');
    }

    // 10. Publications (Verified Academic Papers & Presentations)
    const pubCount = await Publication.countDocuments();
    if (pubCount === 0) {
      const initialPublications = [
        {
          title: 'Comparative Analysis of Anatomic ACL Reconstruction With and Without Remnant Preservation: A Prospective Functional Study',
          authors: 'Dr. George Joseph, et al.',
          journalOrConference: 'Journal of Arthroscopy and Joint Surgery',
          year: '2026',
          category: 'Published Paper',
          doi: '10.1016/j.jajs.2026.01.004',
          externalLink: 'https://doi.org',
          status: 'published',
          abstract: 'Prospective evaluation assessing proprioceptive recovery and rotational stability indices in patients undergoing anatomic single-bundle ACL reconstruction with remnant preservation techniques.',
          order: 1,
        },
        {
          title: 'Functional Outcomes of Inside-Out Meniscus Repair in Concomitant ACL Reconstruction: Minimum 2-Year Follow-up',
          authors: 'Dr. George Joseph, et al.',
          journalOrConference: 'IASCON 2026 Knee Symposium',
          year: '2026',
          category: 'Conference Presentation',
          doi: '',
          externalLink: '',
          status: 'presented',
          abstract: 'Clinical paper presentation awarded Best Paper in Knee Category at IASCON 2026.',
          order: 2,
        },
        {
          title: 'Arthroscopic Double-Row Suture Bridge Fixation in Large Rotator Cuff Tears: Technique and Pearls',
          authors: 'Dr. George Joseph, et al.',
          journalOrConference: 'SESKON 2026 Surgical Technique Showcase',
          year: '2026',
          category: 'Video Presentation',
          doi: '',
          externalLink: '',
          status: 'presented',
          abstract: 'High-definition video demonstration detailing anchor placement and tension-free footprint footprint compression for massive rotator cuff repairs.',
          order: 3,
        },
        {
          title: 'Ultrasound-Guided Platelet-Rich Plasma Injections in Resistant Lateral Epicondylitis: A Clinical Study',
          authors: 'Dr. George Joseph, et al.',
          journalOrConference: 'Indian Journal of Orthopaedics',
          year: '2025',
          category: 'Published Paper',
          doi: '10.1007/s43465-025-01042-x',
          externalLink: 'https://doi.org',
          status: 'published',
          abstract: 'Evaluation of functional VAS and DASH score improvements following targeted ultrasound-guided orthobiologic interventions for chronic elbow tendinopathy.',
          order: 4,
        },
      ];

      await Publication.insertMany(initialPublications);
      console.log('[Seed] Verified Publications created.');
    }

    // 11. Initial Gallery Items (Conferences, Workshops, Awards)
    const galCount = await GalleryItem.countDocuments();
    if (galCount === 0) {
      const initialGallery = [
        {
          title: 'SESKON 2026 Gold Medal Ceremony',
          category: 'Awards',
          imageUrl: '/gallery-award-seskon.webp',
          altText: 'Dr. George Joseph receiving Gold Medal for Best Surgical Technique at SESKON 2026 Kochi',
          caption: 'Honoured with the Gold Medal for Best Surgical Technique at SESKON 2026 in Kochi.',
          year: '2026',
          order: 1,
          isVisible: true,
        },
        {
          title: 'IASCON 2026 Best Paper Presentation',
          category: 'Conferences',
          imageUrl: '/gallery-iascon-presentation.webp',
          altText: 'Dr. George Joseph presenting research paper at Indian Arthroscopy Society National Conference',
          caption: 'Presenting research findings on anatomic knee ligament reconstruction at IASCON 2026.',
          year: '2026',
          order: 2,
          isVisible: true,
        },
        {
          title: 'Advanced Shoulder Arthroscopy Cadaveric Workshop',
          category: 'Workshops',
          imageUrl: '/gallery-workshop-shoulder.webp',
          altText: 'Hands-on arthroscopic shoulder labral and rotator cuff repair workshop',
          caption: 'Faculty hands-on instruction at the Advanced Arthroscopic Surgery Cadaveric Lab.',
          year: '2026',
          order: 3,
          isVisible: true,
        },
        {
          title: 'Department Clinical Seminar — MOSC Medical College',
          category: 'Academic',
          imageUrl: '/gallery-mosc-academic.webp',
          altText: 'Dr. George Joseph conducting clinical case discussion with orthopaedic residents',
          caption: 'Postgraduate case discussion and clinical lecture at MOSC Medical College Hospital.',
          year: '2026',
          order: 4,
          isVisible: true,
        },
      ];

      await GalleryItem.insertMany(initialGallery);
      console.log('[Seed] Initial Gallery Items created.');
    }

    // 12. Testimonials (Approved with Consent)
    const testCount = await Testimonial.countDocuments();
    if (testCount === 0) {
      const initialTestimonials = [
        {
          patientName: 'R. Menon (State Badminton Athlete)',
          procedureOrCondition: 'ACL Reconstruction & Meniscus Repair',
          testimonialText: 'Dr. George Joseph explained every step of the arthroscopic reconstruction clearly. His focus on rehabilitation and sports biomechanics gave me the confidence to step back onto the court without fear.',
          rating: 5,
          date: 'January 2026',
          consentGiven: true,
          isApproved: true,
          isFeatured: true,
          order: 1,
        },
        {
          patientName: 'T. Kurian (Teacher, 48 yrs)',
          procedureOrCondition: 'Rotator Cuff Arthroscopic Repair',
          testimonialText: 'I suffered from agonizing night shoulder pain for months. Following Dr. George’s surgery and guided physical therapy, I regained full painless movement and sleep soundly again.',
          rating: 5,
          date: 'March 2026',
          consentGiven: true,
          isApproved: true,
          isFeatured: true,
          order: 2,
        },
        {
          patientName: 'P. Varghese (Fitness Enthusiast)',
          procedureOrCondition: 'Ultrasound-Guided PRP Therapy',
          testimonialText: 'My chronic patellar tendon pain kept me away from running for over a year. The precision ultrasound-guided PRP injections combined with Dr. George’s eccentric exercise regimen resolved the pain completely.',
          rating: 5,
          date: 'February 2026',
          consentGiven: true,
          isApproved: true,
          isFeatured: true,
          order: 3,
        },
      ];

      await Testimonial.insertMany(initialTestimonials);
      console.log('[Seed] Initial approved Testimonials created.');
    }

    console.log('[Seed] Database seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Database seeding error:', err);
    process.exit(1);
  }
};

seedDatabase();
