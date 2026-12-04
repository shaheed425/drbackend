import express from 'express';
import {
  getProfile,
  getSettings,
  getHome,
  getServices,
  getServiceBySlug,
  getBlogs,
  getBlogBySlug,
  getTestimonials,
  getGallery,
  getPublications,
  getExperienceAndEducation,
  submitEnquiry,
  searchSite,
} from '../controllers/publicController.js';
import { enquiryRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.get('/profile', getProfile);
router.get('/settings', getSettings);
router.get('/home', getHome);
router.get('/search', searchSite);
router.get('/services', getServices);
router.get('/services/:slug', getServiceBySlug);
router.get('/blogs', getBlogs);
router.get('/blogs/:slug', getBlogBySlug);
router.get('/testimonials', getTestimonials);
router.get('/gallery', getGallery);
router.get('/publications', getPublications);
router.get('/experience', getExperienceAndEducation);
router.post('/enquiries', enquiryRateLimiter, submitEnquiry);

export default router;

