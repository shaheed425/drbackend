import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import { logAdminAction } from '../middleware/audit.js';

// GET /api/admin/timeline
export const getTimeline = async (req, res, next) => {
  try {
    const [experiences, educations] = await Promise.all([
      Experience.find().sort({ order: 1 }),
      Education.find().sort({ order: 1 }),
    ]);
    res.status(200).json({ success: true, experiences, educations });
  } catch (error) {
    next(error);
  }
};

// Experience CRUD
export const createExperience = async (req, res, next) => {
  try {
    const { role, institution, location, period, startDate, endDate, isCurrent, description, highlights, order } = req.body;

    if (!role || !institution || !location || !period) {
      return res.status(400).json({
        success: false,
        message: 'Role, institution, location, and period are required.',
      });
    }

    const experience = await Experience.create({
      role,
      institution,
      location,
      period,
      startDate: startDate || '',
      endDate: endDate || '',
      isCurrent: Boolean(isCurrent),
      description: description || '',
      highlights: Array.isArray(highlights) ? highlights : [],
      order: order !== undefined ? Number(order) : 0,
    });

    await logAdminAction(req, 'CREATE_EXPERIENCE', 'Experience', experience._id, { role, institution });

    res.status(201).json({ success: true, message: 'Experience record created.', experience });
  } catch (error) {
    next(error);
  }
};

export const updateExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!experience) {
      return res.status(404).json({ success: false, message: 'Experience record not found.' });
    }

    await logAdminAction(req, 'UPDATE_EXPERIENCE', 'Experience', experience._id);

    res.status(200).json({ success: true, message: 'Experience record updated.', experience });
  } catch (error) {
    next(error);
  }
};

export const deleteExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndDelete(id);

    if (!experience) {
      return res.status(404).json({ success: false, message: 'Experience record not found.' });
    }

    await logAdminAction(req, 'DELETE_EXPERIENCE', 'Experience', id);

    res.status(200).json({ success: true, message: 'Experience record deleted.' });
  } catch (error) {
    next(error);
  }
};

// Education CRUD
export const createEducation = async (req, res, next) => {
  try {
    const { degree, institution, location, year, type, credentialId, description, order } = req.body;

    if (!degree || !institution || !location || !year) {
      return res.status(400).json({
        success: false,
        message: 'Degree/Fellowship, institution, location, and year are required.',
      });
    }

    const education = await Education.create({
      degree,
      institution,
      location,
      year,
      type: type || 'Degree',
      credentialId: credentialId || '',
      description: description || '',
      order: order !== undefined ? Number(order) : 0,
    });

    await logAdminAction(req, 'CREATE_EDUCATION', 'Education', education._id, { degree });

    res.status(201).json({ success: true, message: 'Education record created.', education });
  } catch (error) {
    next(error);
  }
};

export const updateEducation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const education = await Education.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!education) {
      return res.status(404).json({ success: false, message: 'Education record not found.' });
    }

    await logAdminAction(req, 'UPDATE_EDUCATION', 'Education', education._id);

    res.status(200).json({ success: true, message: 'Education record updated.', education });
  } catch (error) {
    next(error);
  }
};

export const deleteEducation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const education = await Education.findByIdAndDelete(id);

    if (!education) {
      return res.status(404).json({ success: false, message: 'Education record not found.' });
    }

    await logAdminAction(req, 'DELETE_EDUCATION', 'Education', id);

    res.status(200).json({ success: true, message: 'Education record deleted.' });
  } catch (error) {
    next(error);
  }
};

