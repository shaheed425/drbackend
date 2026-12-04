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
import { sendEnquiryNotification } from '../config/email.js';

// GET /api/public/profile
export const getProfile = async (req, res, next) => {
  try {
    const profile = await DoctorProfile.findOne().lean();
    res.status(200).json({ success: true, profile: profile || {} });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/settings
export const getSettings = async (req, res, next) => {
  try {
    const settings = await SiteSettings.findOne().lean();
    res.status(200).json({ success: true, settings: settings || {} });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/home
export const getHome = async (req, res, next) => {
  try {
    const [homeContent, profile, services, latestBlogs, testimonials, achievements, experiences] = await Promise.all([
      HomepageContent.findOne().lean(),
      DoctorProfile.findOne().lean(),
      Service.find({ isActive: true }).sort({ order: 1 }).limit(8).lean(),
      BlogPost.find({ isPublished: true }).sort({ publishedAt: -1 }).limit(3).lean(),
      Testimonial.find({ isApproved: true, isFeatured: true }).sort({ order: 1 }).limit(6).lean(),
      Achievement.find().sort({ order: 1 }).limit(4).lean(),
      Experience.find().sort({ order: 1 }).limit(4).lean(),
    ]);

    res.status(200).json({
      success: true,
      home: homeContent || {},
      profile: profile || {},
      services: services || [],
      latestBlogs: latestBlogs || [],
      testimonials: testimonials || [],
      achievements: achievements || [],
      experiences: experiences || [],
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/services
export const getServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1 }).lean();
    res.status(200).json({ success: true, count: services.length, services });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/services/:slug
export const getServiceBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const service = await Service.findOne({ slug: slug.toLowerCase(), isActive: true }).lean();

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found or currently inactive.',
      });
    }

    // Related services
    const relatedServices = await Service.find({
      _id: { $ne: service._id },
      isActive: true,
    }).limit(3).select('title slug shortDescription icon').lean();

    res.status(200).json({ success: true, service, relatedServices });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/blogs
export const getBlogs = async (req, res, next) => {
  try {
    const { category, page = 1, limit = 9, search } = req.query;
    const query = { isPublished: true };

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [blogs, total, categories] = await Promise.all([
      BlogPost.find(query).sort({ publishedAt: -1 }).skip(skip).limit(limitNum).lean(),
      BlogPost.countDocuments(query),
      BlogCategory.find().sort({ name: 1 }).lean(),
    ]);

    res.status(200).json({
      success: true,
      count: blogs.length,
      total,
      totalPages: Math.ceil(total / limitNum) || 1,
      currentPage: pageNum,
      categories,
      blogs,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/blogs/:slug
export const getBlogBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const blog = await BlogPost.findOne({ slug: slug.toLowerCase(), isPublished: true }).lean();

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog article not found or unpublished.',
      });
    }

    const relatedBlogs = await BlogPost.find({
      _id: { $ne: blog._id },
      isPublished: true,
      category: blog.category,
    }).limit(3).select('title slug summary featuredImage publishedAt readTime').lean();

    res.status(200).json({ success: true, blog, relatedBlogs });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/testimonials
export const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ isApproved: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    res.status(200).json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/gallery
export const getGallery = async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = { isVisible: true };
    if (category && category !== 'All') {
      query.category = category;
    }

    const items = await GalleryItem.find(query).sort({ order: 1, year: -1 }).lean();
    res.status(200).json({ success: true, count: items.length, items });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/publications
export const getPublications = async (req, res, next) => {
  try {
    const { category, year } = req.query;
    const query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (year) {
      query.year = year;
    }

    const [publications, achievements] = await Promise.all([
      Publication.find(query).sort({ order: 1, year: -1 }).lean(),
      Achievement.find().sort({ order: 1, year: -1 }).lean(),
    ]);

    res.status(200).json({ success: true, publications, achievements });
  } catch (error) {
    next(error);
  }
};

// GET /api/public/experience
export const getExperienceAndEducation = async (req, res, next) => {
  try {
    const [experience, education] = await Promise.all([
      Experience.find().sort({ order: 1 }).lean(),
      Education.find().sort({ order: 1 }).lean(),
    ]);

    res.status(200).json({ success: true, experience, education });
  } catch (error) {
    next(error);
  }
};

// POST /api/public/enquiries
export const submitEnquiry = async (req, res, next) => {
  try {
    const { fullName, phone, email, preferredLocation, preferredDate, preferredTime, message, privacyConsent } = req.body;

    if (!fullName || !phone || !preferredDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, phone number, and preferred date.',
      });
    }

    if (!privacyConsent) {
      return res.status(400).json({
        success: false,
        message: 'Please accept the privacy policy to submit a consultation enquiry.',
      });
    }

    const newEnquiry = await Enquiry.create({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email ? email.trim().toLowerCase() : '',
      preferredLocation: preferredLocation || 'Father Muller Medical College, Mangalore',
      preferredDate,
      preferredTime: preferredTime || 'Morning (09:00 AM - 01:00 PM)',
      message: message ? message.trim() : '',
      privacyConsent: Boolean(privacyConsent),
      status: 'New',
    });

    // Send email notification safely to admin
    const settings = await SiteSettings.findOne().lean();
    const adminEmail = settings?.contactEmail || process.env.ADMIN_NOTIFY_EMAIL;
    await sendEnquiryNotification(newEnquiry, adminEmail);

    res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully. Our team will contact you shortly to confirm timings.',
      enquiryId: newEnquiry._id,
    });
  } catch (error) {
    next(error);
  }
};

// Dynamic Sitemap XML
export const getSitemap = async (req, res) => {
  try {
    const baseUrl = process.env.CLIENT_URL || 'https://strideortho.com';
    const [services, blogs] = await Promise.all([
      Service.find({ isActive: true }).select('slug updatedAt').lean(),
      BlogPost.find({ isPublished: true }).select('slug updatedAt').lean(),
    ]);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${baseUrl}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${baseUrl}/about</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${baseUrl}/services</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${baseUrl}/experience</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/research</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/blog</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>${baseUrl}/gallery</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>${baseUrl}/contact</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
`;

    services.forEach(s => {
      xml += `  <url><loc>${baseUrl}/services/${s.slug}</loc><lastmod>${s.updatedAt ? new Date(s.updatedAt).toISOString().split('T')[0] : ''}</lastmod><priority>0.8</priority></url>\n`;
    });

    blogs.forEach(b => {
      xml += `  <url><loc>${baseUrl}/blog/${b.slug}</loc><lastmod>${b.updatedAt ? new Date(b.updatedAt).toISOString().split('T')[0] : ''}</lastmod><priority>0.7</priority></url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    res.status(500).send('Error generating sitemap');
  }
};

// Dynamic Robots.txt
export const getRobots = (req, res) => {
  const baseUrl = process.env.CLIENT_URL || 'https://strideortho.com';
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/public/search?q=...
export const searchSite = async (req, res, next) => {
  try {
    const rawQuery = (req.query.q || '').toString().trim();
    if (rawQuery.length < 2) {
      return res.status(200).json({
        success: true,
        query: rawQuery,
        total: 0,
        results: {
          services: [],
          blogs: [],
          publications: [],
          achievements: [],
          gallery: [],
        },
      });
    }

    const safePattern = escapeRegex(rawQuery.slice(0, 80));
    const regex = new RegExp(safePattern, 'i');

    const [services, blogs, publications, achievements, gallery] = await Promise.all([
      Service.find({
        isActive: true,
        $or: [
          { title: regex },
          { category: regex },
          { shortDescription: regex },
          { overview: regex },
          { conditionsTreated: regex },
          { 'conditionsTreated.name': regex },
          { 'conditionsTreated.description': regex },
          { treatmentApproaches: regex },
        ],
      })
        .sort({ order: 1 })
        .limit(6)
        .select('title slug category shortDescription')
        .lean(),
      BlogPost.find({
        isPublished: true,
        $or: [
          { title: regex },
          { category: regex },
          { summary: regex },
          { tags: regex },
        ],
      })
        .sort({ publishedAt: -1 })
        .limit(6)
        .select('title slug category summary readTime')
        .lean(),
      Publication.find({
        $or: [
          { title: regex },
          { journalOrConference: regex },
          { authors: regex },
          { category: regex },
          { abstract: regex },
        ],
      })
        .sort({ order: 1 })
        .limit(5)
        .select('title journalOrConference year category')
        .lean(),
      Achievement.find({
        $or: [
          { title: regex },
          { organizationOrConference: regex },
          { awardType: regex },
          { description: regex },
        ],
      })
        .sort({ order: 1 })
        .limit(5)
        .select('title organizationOrConference year awardType')
        .lean(),
      GalleryItem.find({
        isVisible: true,
        $or: [
          { title: regex },
          { category: regex },
          { caption: regex },
          { altText: regex },
        ],
      })
        .sort({ order: 1 })
        .limit(5)
        .select('title category year imageUrl')
        .lean(),
    ]);

    const total =
      services.length +
      blogs.length +
      publications.length +
      achievements.length +
      gallery.length;

    res.status(200).json({
      success: true,
      query: rawQuery,
      total,
      results: {
        services,
        blogs,
        publications,
        achievements,
        gallery,
      },
    });
  } catch (error) {
    next(error);
  }
};

