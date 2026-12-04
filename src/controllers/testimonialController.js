import Testimonial from '../models/Testimonial.js';
import { logAdminAction } from '../middleware/audit.js';

// GET /api/admin/testimonials
export const getAllTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: testimonials.length, testimonials });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/testimonials
export const createTestimonial = async (req, res, next) => {
  try {
    const { patientName, procedureOrCondition, testimonialText, rating, date, consentGiven, isApproved, isFeatured, order } = req.body;

    if (!patientName || !procedureOrCondition || !testimonialText) {
      return res.status(400).json({
        success: false,
        message: 'Patient name, procedure/condition, and testimonial text are required.',
      });
    }

    if (!consentGiven) {
      return res.status(400).json({
        success: false,
        message: 'Explicit patient consent is required before recording any testimonial.',
      });
    }

    const testimonial = await Testimonial.create({
      patientName,
      procedureOrCondition,
      testimonialText,
      rating: rating ? Number(rating) : 5,
      date: date || '2026',
      consentGiven: Boolean(consentGiven),
      isApproved: isApproved !== undefined ? Boolean(isApproved) : false,
      isFeatured: isFeatured !== undefined ? Boolean(isFeatured) : true,
      order: order !== undefined ? Number(order) : 0,
    });

    await logAdminAction(req, 'CREATE_TESTIMONIAL', 'Testimonial', testimonial._id, { patientName });

    res.status(201).json({ success: true, message: 'Testimonial created.', testimonial });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/testimonials/:id
export const updateTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }

    await logAdminAction(req, 'UPDATE_TESTIMONIAL', 'Testimonial', testimonial._id);

    res.status(200).json({ success: true, message: 'Testimonial updated.', testimonial });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/testimonials/:id/approval
export const toggleApproval = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }

    testimonial.isApproved = !testimonial.isApproved;
    await testimonial.save();

    await logAdminAction(req, 'TOGGLE_TESTIMONIAL_APPROVAL', 'Testimonial', testimonial._id, { isApproved: testimonial.isApproved });

    res.status(200).json({ success: true, message: `Testimonial ${testimonial.isApproved ? 'approved' : 'unapproved'}.`, testimonial });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/testimonials/:id
export const deleteTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findByIdAndDelete(id);

    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }

    await logAdminAction(req, 'DELETE_TESTIMONIAL', 'Testimonial', id);

    res.status(200).json({ success: true, message: 'Testimonial deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

