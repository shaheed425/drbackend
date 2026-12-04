import Enquiry from '../models/Enquiry.js';
import { logAdminAction } from '../middleware/audit.js';

// GET /api/admin/enquiries
export const getAllEnquiries = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const [enquiries, total, newCount] = await Promise.all([
      Enquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Enquiry.countDocuments(query),
      Enquiry.countDocuments({ status: 'New' }),
    ]);

    res.status(200).json({
      success: true,
      enquiries,
      total,
      newCount,
      totalPages: Math.ceil(total / limitNum) || 1,
      currentPage: pageNum,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/enquiries/:id
export const updateEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, internalNotes } = req.body;

    const updateFields = {};
    if (status) updateFields.status = status;
    if (internalNotes !== undefined) updateFields.internalNotes = internalNotes;

    const enquiry = await Enquiry.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true,
    });

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    await logAdminAction(req, 'UPDATE_ENQUIRY', 'Enquiry', enquiry._id, { status, hasNotes: !!internalNotes });

    res.status(200).json({ success: true, message: 'Enquiry updated.', enquiry });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/enquiries/:id
export const deleteEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    await logAdminAction(req, 'DELETE_ENQUIRY', 'Enquiry', id);

    res.status(200).json({ success: true, message: 'Enquiry deleted in accordance with data retention policy.' });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/enquiries/export-csv
export const exportEnquiriesCsv = async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();

    const header = ['Enquiry ID', 'Full Name', 'Phone', 'Email', 'Preferred Location', 'Preferred Date', 'Preferred Time', 'Status', 'Message', 'Submission Date'];
    const rows = enquiries.map(e => [
      `"${e._id}"`,
      `"${(e.fullName || '').replace(/"/g, '""')}"`,
      `"${(e.phone || '').replace(/"/g, '""')}"`,
      `"${(e.email || '').replace(/"/g, '""')}"`,
      `"${(e.preferredLocation || '').replace(/"/g, '""')}"`,
      `"${(e.preferredDate || '').replace(/"/g, '""')}"`,
      `"${(e.preferredTime || '').replace(/"/g, '""')}"`,
      `"${e.status}"`,
      `"${(e.message || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`,
      `"${new Date(e.createdAt).toISOString()}"`,
    ]);

    const csvContent = [header.join(','), ...rows.map(r => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="stride-enquiries-${new Date().toISOString().split('T')[0]}.csv"`);
    res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

