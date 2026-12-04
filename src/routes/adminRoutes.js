import express from 'express';
import { protectAdmin } from '../middleware/auth.js';
import { loginRateLimiter } from '../middleware/rateLimiter.js';
import { upload } from '../middleware/upload.js';

import { login, logout, getMe, updatePassword, updateCredentials } from '../controllers/authController.js';
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import {
  getAllBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogCategories,
  createBlogCategory,
  deleteBlogCategory,
} from '../controllers/blogController.js';
import {
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  toggleApproval,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import {
  getAllGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';
import {
  getAllPublications,
  createPublication,
  updatePublication,
  deletePublication,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/researchController.js';
import {
  getTimeline,
  createExperience,
  updateExperience,
  deleteExperience,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controllers/timelineController.js';
import {
  getAllEnquiries,
  updateEnquiry,
  deleteEnquiry,
  exportEnquiriesCsv,
} from '../controllers/enquiryController.js';
import { getAdminProfile, updateAdminProfile } from '../controllers/profileController.js';
import {
  getAdminSettings,
  updateAdminSettings,
  getAdminHomepageContent,
  updateAdminHomepageContent,
} from '../controllers/settingsController.js';
import { getDashboardStats, getAuditLogs } from '../controllers/statsController.js';
import { uploadFile, deleteFile } from '../controllers/uploadController.js';

const router = express.Router();

// --- Auth Routes ---
router.post('/auth/login', loginRateLimiter, login);
router.post('/auth/logout', protectAdmin, logout);
router.get('/auth/me', protectAdmin, getMe);
router.patch('/auth/update-password', protectAdmin, updatePassword);
router.patch('/auth/update-credentials', protectAdmin, updateCredentials);

// --- All Subsequent Routes are Protected by Admin Authentication ---
router.use(protectAdmin);

// Dashboard Stats & Audit Logs
router.get('/dashboard/stats', getDashboardStats);
router.get('/dashboard/audit-logs', getAuditLogs);

// Services CRUD
router.get('/services', getAllServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Blog CRUD
router.get('/blogs', getAllBlogs);
router.post('/blogs', createBlog);
router.put('/blogs/:id', updateBlog);
router.delete('/blogs/:id', deleteBlog);
router.get('/blog-categories', getBlogCategories);
router.post('/blog-categories', createBlogCategory);
router.delete('/blog-categories/:id', deleteBlogCategory);

// Testimonials CRUD & Approval
router.get('/testimonials', getAllTestimonials);
router.post('/testimonials', createTestimonial);
router.put('/testimonials/:id', updateTestimonial);
router.patch('/testimonials/:id/approval', toggleApproval);
router.delete('/testimonials/:id', deleteTestimonial);

// Gallery CRUD
router.get('/gallery', getAllGalleryItems);
router.post('/gallery', createGalleryItem);
router.put('/gallery/:id', updateGalleryItem);
router.delete('/gallery/:id', deleteGalleryItem);

// Research & Achievements
router.get('/publications', getAllPublications);
router.post('/publications', createPublication);
router.put('/publications/:id', updatePublication);
router.delete('/publications/:id', deletePublication);
router.post('/achievements', createAchievement);
router.put('/achievements/:id', updateAchievement);
router.delete('/achievements/:id', deleteAchievement);

// Experience & Education Timeline
router.get('/timeline', getTimeline);
router.post('/experience', createExperience);
router.put('/experience/:id', updateExperience);
router.delete('/experience/:id', deleteExperience);
router.post('/education', createEducation);
router.put('/education/:id', updateEducation);
router.delete('/education/:id', deleteEducation);

// Enquiry CRM
router.get('/enquiries', getAllEnquiries);
router.get('/enquiries/export-csv', exportEnquiriesCsv);
router.patch('/enquiries/:id', updateEnquiry);
router.delete('/enquiries/:id', deleteEnquiry);

// Doctor Profile
router.get('/profile', getAdminProfile);
router.patch('/profile', updateAdminProfile);

// Site Settings
router.get('/settings', getAdminSettings);
router.patch('/settings', updateAdminSettings);

// Homepage CMS Content
router.get('/home-content', getAdminHomepageContent);
router.patch('/home-content', updateAdminHomepageContent);

// Media Uploads
router.post('/uploads', upload.single('file'), uploadFile);
router.delete('/uploads', deleteFile);

export default router;

