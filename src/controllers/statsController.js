import Enquiry from '../models/Enquiry.js';
import Service from '../models/Service.js';
import BlogPost from '../models/BlogPost.js';
import Testimonial from '../models/Testimonial.js';
import GalleryItem from '../models/GalleryItem.js';
import AuditLog from '../models/AuditLog.js';

// GET /api/admin/dashboard/stats
export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalEnquiries,
      newEnquiries,
      scheduledEnquiries,
      completedEnquiries,
      publishedServices,
      totalBlogs,
      pendingTestimonials,
      totalGalleryItems,
      recentEnquiries,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'New' }),
      Enquiry.countDocuments({ status: 'Scheduled' }),
      Enquiry.countDocuments({ status: 'Completed' }),
      Service.countDocuments({ isActive: true }),
      BlogPost.countDocuments({ isPublished: true }),
      Testimonial.countDocuments({ isApproved: false }),
      GalleryItem.countDocuments({ isVisible: true }),
      Enquiry.find().sort({ createdAt: -1 }).limit(5),
    ]);

    // Breakdown for status chart
    const statusCounts = {
      New: newEnquiries,
      Contacted: await Enquiry.countDocuments({ status: 'Contacted' }),
      Scheduled: scheduledEnquiries,
      Completed: completedEnquiries,
      Cancelled: await Enquiry.countDocuments({ status: 'Cancelled' }),
    };

    res.status(200).json({
      success: true,
      stats: {
        totalEnquiries,
        newEnquiries,
        scheduledEnquiries,
        completedEnquiries,
        publishedServices,
        totalBlogs,
        pendingTestimonials,
        totalGalleryItems,
        statusCounts,
      },
      recentEnquiries,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/dashboard/audit-logs
export const getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(50);
    res.status(200).json({ success: true, count: logs.length, logs });
  } catch (error) {
    next(error);
  }
};

