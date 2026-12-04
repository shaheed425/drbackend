import SiteSettings from '../models/SiteSettings.js';
import HomepageContent from '../models/HomepageContent.js';
import { logAdminAction } from '../middleware/audit.js';

// GET /api/admin/settings
export const getAdminSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({});
    }
    res.status(200).json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/settings
export const updateAdminSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings(req.body);
    } else {
      Object.assign(settings, req.body);
    }

    await settings.save();
    await logAdminAction(req, 'UPDATE_SETTINGS', 'SiteSettings', settings._id);

    res.status(200).json({ success: true, message: 'Settings updated successfully.', settings });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/home-content
export const getAdminHomepageContent = async (req, res, next) => {
  try {
    let content = await HomepageContent.findOne();
    if (!content) {
      content = await HomepageContent.create({});
    }
    res.status(200).json({ success: true, content });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/home-content
export const updateAdminHomepageContent = async (req, res, next) => {
  try {
    let content = await HomepageContent.findOne();
    if (!content) {
      content = new HomepageContent(req.body);
    } else {
      Object.assign(content, req.body);
    }

    await content.save();
    await logAdminAction(req, 'UPDATE_HOMEPAGE_CONTENT', 'HomepageContent', content._id);

    res.status(200).json({ success: true, message: 'Homepage CMS content updated.', content });
  } catch (error) {
    next(error);
  }
};

