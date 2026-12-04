import Publication from '../models/Publication.js';
import Achievement from '../models/Achievement.js';
import { logAdminAction } from '../middleware/audit.js';

// Publications CRUD
export const getAllPublications = async (req, res, next) => {
  try {
    const publications = await Publication.find().sort({ order: 1, year: -1 });
    const achievements = await Achievement.find().sort({ order: 1, year: -1 });
    res.status(200).json({ success: true, publications, achievements });
  } catch (error) {
    next(error);
  }
};

export const createPublication = async (req, res, next) => {
  try {
    const { title, authors, journalOrConference, year, category, doi, externalLink, pdfUrl, abstract, status, order } = req.body;

    if (!title || !journalOrConference || !year) {
      return res.status(400).json({
        success: false,
        message: 'Title, journal/conference, and year are required.',
      });
    }

    const publication = await Publication.create({
      title,
      authors: authors || 'Dr. George Joseph et al.',
      journalOrConference,
      year,
      category: category || 'Published Paper',
      doi: doi || '',
      externalLink: externalLink || '',
      pdfUrl: pdfUrl || '',
      abstract: abstract || '',
      status: status || 'published',
      order: order !== undefined ? Number(order) : 0,
    });

    await logAdminAction(req, 'CREATE_PUBLICATION', 'Publication', publication._id, { title });

    res.status(201).json({ success: true, message: 'Publication created.', publication });
  } catch (error) {
    next(error);
  }
};

export const updatePublication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publication = await Publication.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication not found.' });
    }

    await logAdminAction(req, 'UPDATE_PUBLICATION', 'Publication', publication._id);

    res.status(200).json({ success: true, message: 'Publication updated.', publication });
  } catch (error) {
    next(error);
  }
};

export const deletePublication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publication = await Publication.findByIdAndDelete(id);

    if (!publication) {
      return res.status(404).json({ success: false, message: 'Publication not found.' });
    }

    await logAdminAction(req, 'DELETE_PUBLICATION', 'Publication', id);

    res.status(200).json({ success: true, message: 'Publication deleted.' });
  } catch (error) {
    next(error);
  }
};

// Achievements CRUD
export const createAchievement = async (req, res, next) => {
  try {
    const { title, organizationOrConference, year, awardType, location, description, order } = req.body;

    if (!title || !organizationOrConference || !year) {
      return res.status(400).json({
        success: false,
        message: 'Title, organization/conference, and year are required.',
      });
    }

    const achievement = await Achievement.create({
      title,
      organizationOrConference,
      year,
      awardType: awardType || 'Award',
      location: location || '',
      description: description || '',
      order: order !== undefined ? Number(order) : 0,
    });

    await logAdminAction(req, 'CREATE_ACHIEVEMENT', 'Achievement', achievement._id, { title });

    res.status(201).json({ success: true, message: 'Achievement created.', achievement });
  } catch (error) {
    next(error);
  }
};

export const updateAchievement = async (req, res, next) => {
  try {
    const { id } = req.params;
    const achievement = await Achievement.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!achievement) {
      return res.status(404).json({ success: false, message: 'Achievement not found.' });
    }

    await logAdminAction(req, 'UPDATE_ACHIEVEMENT', 'Achievement', achievement._id);

    res.status(200).json({ success: true, message: 'Achievement updated.', achievement });
  } catch (error) {
    next(error);
  }
};

export const deleteAchievement = async (req, res, next) => {
  try {
    const { id } = req.params;
    const achievement = await Achievement.findByIdAndDelete(id);

    if (!achievement) {
      return res.status(404).json({ success: false, message: 'Achievement not found.' });
    }

    await logAdminAction(req, 'DELETE_ACHIEVEMENT', 'Achievement', id);

    res.status(200).json({ success: true, message: 'Achievement deleted.' });
  } catch (error) {
    next(error);
  }
};

